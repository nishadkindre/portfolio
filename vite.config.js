import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
import blog from './plugins/vite-plugin-blog';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), blog({ siteUrl: 'https://nishadkindre.vercel.app' })]
});
