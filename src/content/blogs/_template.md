---
# How to publish a new blog post
#
# 1. Copy this file in this folder and rename it. The file name becomes the URL:
#    my-new-post.md  →  /blog/my-new-post
#    (lowercase letters, numbers and hyphens only; files starting with "_" are ignored)
# 2. Put the banner in public/blog-banners/ (16:9, about 1600px wide, JPG or PNG, under ~400 KB).
# 3. Fill in every field below, then write the post under the closing "---".
#
# The card, the post page, the sitemap entry and the link preview are generated for you.
# Posts are ordered by date, newest first.
#
# To put an interactive piece inside a post, add this on its own line with a blank line either side:
#    <div data-widget="bill-calculator"></div>
# The available names are listed in src/components/blog/widgets.js.

title: 'Your Post Title'
# subtitle: Optional line shown under the title on the post page.
description: One or two sentences shown on the card and in link previews.
date: 2026-12-31
topics: [First Topic, Second Topic]
banner: /blog-banners/your-banner.jpg
bannerAlt: Short description of the banner image for screen readers
---

Start writing here. Don't repeat the title as a heading; the page already shows it.

## A section heading

Normal Markdown works: **bold**, *italic*, [links](https://example.com), lists, images and code blocks.

> A blockquote is shown as a yellow callout.

- First point
- Second point

```js
const example = true;
```
