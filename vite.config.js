import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    open: false
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            return 'vendor';
          }
          if (id.includes('allSitemapPages.json') || id.includes('extractedCatalog.json')) {
            return 'sitemap-data';
          }
          if (id.includes('warranty.json') || id.includes('studios.json')) {
            return 'warranty-data';
          }
          if (id.includes('takamasuBlogData.js')) {
            return 'blog-data';
          }
        }
      }
    }
  }
});
