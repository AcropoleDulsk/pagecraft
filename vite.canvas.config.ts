import { defineConfig } from 'vite';

// Builds the in-page canvas runtime as one classic script: dist/__pc_canvas.js
export default defineConfig({
  build: {
    outDir: 'dist',
    emptyOutDir: false,
    lib: {
      entry: 'src/canvas/main.ts',
      formats: ['iife'],
      name: 'PageCraftCanvas',
      fileName: () => '__pc_canvas.js',
    },
    minify: true,
    sourcemap: false,
  },
});
