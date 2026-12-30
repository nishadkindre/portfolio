import { useEffect, useLayoutEffect, useState } from 'react';
import { Link, useNavigationType, useParams } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import ComicNotFound from '../components/common/ComicNotFound';
import { formatPostDate, getBlogPost, loadBlogBody } from '../utils/blogs';
import { personalInfo } from '../utils/constants';

const BackLink = () => (
  <Link to="/#blog" className="inline-flex items-center gap-2 font-mono text-xs text-nb-muted hover:text-nb-black transition-colors duration-150">
    ← Back to all posts
  </Link>
);

const PostNotFound = () => (
  <ComicNotFound title="Post not found" message="This article doesn't exist or has moved.">
    <Link to="/#blog" className="btn-brutal">
      Back to all posts
    </Link>
  </ComicNotFound>
);

const BlogPost = ({ post }) => {
  const [body, setBody] = useState({ html: '', failed: false });

  useEffect(() => {
    let cancelled = false;
    loadBlogBody(post)
      .then(html => !cancelled && setBody({ html, failed: false }))
      .catch(() => !cancelled && setBody({ html: '', failed: true }));
    return () => {
      cancelled = true;
    };
  }, [post]);

  useEffect(() => {
    const siteTitle = 'Nishad Kindre - Full Stack Developer';
    document.title = `${post.title} — Nishad Kindre`;
    return () => {
      document.title = siteTitle;
    };
  }, [post]);

  return (
    <article className="px-6 py-12 md:py-16">
      <div className="max-w-3xl mx-auto">
        <BackLink />

        <header className="mt-8 mb-10">
          <ul className="flex flex-wrap gap-2 mb-5">
            {post.topics.map(topic => (
              <li key={topic} className="tag-brutal">
                {topic}
              </li>
            ))}
          </ul>
          <h1 className="font-display font-black text-nb-black text-clamp-3xl leading-tight mb-6">{post.title}</h1>
          {post.subtitle && <p className="text-nb-muted text-xl leading-relaxed mb-6">{post.subtitle}</p>}
          <p className="font-mono text-xs text-nb-muted uppercase tracking-wide border-l-4 border-nb-yellow pl-4">
            {personalInfo.name} · <time dateTime={post.date}>{formatPostDate(post.date)}</time> · {post.readingMinutes} min read
          </p>
        </header>

        {/* width/height reserve the space so the text doesn't jump when the image loads */}
        <img src={post.banner} alt={post.bannerAlt} width="1600" height="900" className="w-full aspect-video object-cover border-2 border-nb-black shadow-brutal-lg bg-nb-gray mb-12" />

        {body.failed ? (
          <p className="font-mono text-sm text-nb-red">Couldn&apos;t load this article. Please refresh the page.</p>
        ) : (
          // The HTML is generated at build time from Markdown files in this repository
          <div className="prose-brutal min-h-screen" dangerouslySetInnerHTML={{ __html: body.html }} />
        )}

        <footer className="mt-14 pt-6 border-t-2 border-nb-black">
          <BackLink />
        </footer>
      </div>
    </article>
  );
};

const BlogPostPage = () => {
  const { slug } = useParams();
  const navigationType = useNavigationType();
  const post = getBlogPost(slug);

  // Start at the top when arriving from a link; leave the position alone on back/forward
  useLayoutEffect(() => {
    if (navigationType !== 'POP') window.scrollTo({ top: 0, behavior: 'instant' });
  }, [slug, navigationType]);

  return <Layout>{post ? <BlogPost key={post.slug} post={post} /> : <PostNotFound />}</Layout>;
};

export default BlogPostPage;
