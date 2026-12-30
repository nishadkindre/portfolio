// Turns the Markdown files in src/content/blogs into the site's blog.
//
//   import meta from './post.md?meta';  → frontmatter + reading time (used by the cards)
//   import html from './post.md?body';  → the article rendered to HTML (loaded on demand)
//
// At build time it also writes dist/blog/<slug>/index.html with that post's own meta tags
// (link previews on LinkedIn, X etc. don't run JavaScript) and adds the post to sitemap.xml.
// Files starting with "_" are ignored.

import fs from 'node:fs';
import path from 'node:path';
import { Marked } from 'marked';
import { parse as parseYaml } from 'yaml';

const REQUIRED_FIELDS = ['title', 'description', 'date', 'topics', 'banner', 'bannerAlt'];
const WORDS_PER_MINUTE = 200;
const SLUG_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;
// The YAML block between the two "---" lines, then the article
const FRONTMATTER_PATTERN = /^\uFEFF?---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/;

const escapeHtml = value => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const markdown = new Marked({
  gfm: true,
  renderer: {
    // External links open in a new tab, like the rest of the site
    link({ href, title, tokens }) {
      const external = /^https?:\/\//.test(href);
      const titleAttr = title ? ` title="${escapeHtml(title)}"` : '';
      const targetAttr = external ? ' target="_blank" rel="noopener noreferrer"' : '';
      return `<a href="${escapeHtml(href)}"${titleAttr}${targetAttr}>${this.parser.parseInline(tokens)}</a>`;
    }
  }
});

const parsePost = (source, file, publicDir) => {
  const slug = path.basename(file, '.md');
  const fail = reason => {
    throw new Error(`[blog] ${path.basename(file)}: ${reason}`);
  };

  if (!SLUG_PATTERN.test(slug)) fail('the file name becomes the URL, so use lowercase letters, numbers and hyphens only');

  const match = source.match(FRONTMATTER_PATTERN);
  if (!match) fail('the file must start with a frontmatter block between two "---" lines');

  const [, frontmatter, content] = match;
  const data = parseYaml(frontmatter) ?? {};
  const missing = REQUIRED_FIELDS.filter(field => !data[field]);
  if (missing.length) fail(`missing frontmatter: ${missing.join(', ')}`);
  if (!Array.isArray(data.topics)) fail('"topics" must be a list, e.g. [Productivity, Focus]');

  const date = new Date(data.date);
  if (Number.isNaN(date.getTime())) fail('"date" must look like 2026-12-29');

  if (!data.banner.startsWith('/')) fail('"banner" must start with "/", e.g. /blog-banners/my-post.jpg');
  if (!fs.existsSync(path.join(publicDir, data.banner))) fail(`banner not found: public${data.banner}`);

  const words = content.split(/\s+/).filter(Boolean).length;

  return {
    meta: {
      slug,
      title: data.title,
      subtitle: data.subtitle,
      description: data.description,
      date: date.toISOString().slice(0, 10),
      topics: data.topics,
      banner: encodeURI(data.banner),
      bannerAlt: data.bannerAlt,
      readingMinutes: Math.max(1, Math.ceil(words / WORDS_PER_MINUTE))
    },
    html: markdown.parse(content)
  };
};

// Replaces the content of an existing <meta> tag in index.html
const setMeta = (html, key, value) => {
  const pattern = new RegExp(`(<meta\\s+(?:name|property)="${key}"\\s+content=")[^"]*(")`);
  if (!pattern.test(html)) throw new Error(`[blog] index.html has no <meta> tag for "${key}"`);
  return html.replace(pattern, (_, start, end) => `${start}${escapeHtml(value)}${end}`);
};

const renderPostPage = (indexHtml, post, siteUrl) => {
  const url = `${siteUrl}/blog/${post.slug}`;
  const image = `${siteUrl}${post.banner}`;
  const pageTitle = `${post.title} — Nishad Kindre`;

  const tags = {
    description: post.description,
    'og:type': 'article',
    'og:url': url,
    'og:title': post.title,
    'og:description': post.description,
    'og:image': image,
    'twitter:url': url,
    'twitter:title': post.title,
    'twitter:description': post.description,
    'twitter:image': image
  };

  const html = Object.entries(tags).reduce((page, [key, value]) => setMeta(page, key, value), indexHtml);

  return html.replace(/<title>[^<]*<\/title>/, () => `<title>${escapeHtml(pageTitle)}</title>`).replace(/(<link rel="canonical" href=")[^"]*(")/, (_, start, end) => `${start}${url}${end}`);
};

export default function blog({ siteUrl, contentDir = 'src/content/blogs' }) {
  let postsDir;
  let publicDir;
  let outDir;

  const readPosts = () =>
    fs
      .readdirSync(postsDir)
      .filter(name => name.endsWith('.md') && !name.startsWith('_'))
      .map(name => {
        const file = path.join(postsDir, name);
        return parsePost(fs.readFileSync(file, 'utf8'), file, publicDir).meta;
      });

  const configResolved = config => {
    postsDir = path.resolve(config.root, contentDir);
    publicDir = config.publicDir;
    outDir = path.resolve(config.root, config.build.outDir);
  };

  return [
    {
      name: 'blog:markdown',
      enforce: 'pre',
      configResolved,
      transform(source, id) {
        const [file, query] = id.split('?');
        // path.relative ignores letter case on Windows, where the drive can arrive as "c:" or "C:"
        if (!file.endsWith('.md') || path.relative(postsDir, path.resolve(file)) !== path.basename(file)) return null;

        const post = parsePost(source, file, publicDir);
        const value = new URLSearchParams(query).has('meta') ? post.meta : post.html;

        return { code: `export default ${JSON.stringify(value)};`, map: null };
      }
    },
    {
      name: 'blog:seo',
      enforce: 'post',
      apply: 'build',
      generateBundle(_, bundle) {
        const index = bundle['index.html'];
        if (!index) return;

        for (const post of readPosts()) {
          this.emitFile({ type: 'asset', fileName: `blog/${post.slug}/index.html`, source: renderPostPage(String(index.source), post, siteUrl) });
        }
      },
      closeBundle() {
        const sitemap = path.join(outDir, 'sitemap.xml');
        if (!fs.existsSync(sitemap)) return;

        const entries = readPosts()
          .map(post => `    <url>\n        <loc>${siteUrl}/blog/${post.slug}</loc>\n        <lastmod>${post.date}</lastmod>\n    </url>\n`)
          .join('');

        fs.writeFileSync(
          sitemap,
          fs.readFileSync(sitemap, 'utf8').replace('</urlset>', () => `${entries}</urlset>`)
        );
      }
    }
  ];
}
