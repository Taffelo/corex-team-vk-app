import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist',
    sourcemap: false,
    // Emoji PNGs must stay as files so srcSet keeps valid 1x/2x URLs.
    assetsInlineLimit: 0
  }
});
