// Posts live in src/content/blogs/*.md (see _template.md there). Parsed by plugins/vite-plugin-blog.js.

// Card details are bundled with the app; each article body is a separate chunk loaded when opened
const metaModules = import.meta.glob(['../content/blogs/*.md', '!../content/blogs/_*.md'], { eager: true, query: '?meta', import: 'default' });
const bodyModules = import.meta.glob(['../content/blogs/*.md', '!../content/blogs/_*.md'], { query: '?body', import: 'default' });

export const blogPosts = Object.entries(metaModules)
  .map(([sourcePath, meta]) => ({ ...meta, sourcePath }))
  .sort((a, b) => b.date.localeCompare(a.date));

export const getBlogPost = slug => blogPosts.find(post => post.slug === slug);

export const loadBlogBody = post => bodyModules[post.sourcePath]();

// Dates are plain YYYY-MM-DD, so format in UTC to avoid showing the previous day
export const formatPostDate = date => new Date(date).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
