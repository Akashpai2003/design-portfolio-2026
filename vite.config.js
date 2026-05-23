import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  base: './',
  server: {
    port: 3000,
    open: true
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        contentAggregation: resolve(__dirname, 'pages/content-aggregation.html'),
        audiosphere: resolve(__dirname, 'pages/audiosphere.html'),
        noa: resolve(__dirname, 'pages/noa.html'),
        lenskart: resolve(__dirname, 'pages/lenskart.html')
      }
    }
  }
});
