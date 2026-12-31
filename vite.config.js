import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import blog from './plugins/vite-plugin-blog';
import { BLOG_PAGE } from './src/content/blog-page.js';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), blog({ siteUrl: 'https://nishadkindre.vercel.app', listPage: BLOG_PAGE })]
});
