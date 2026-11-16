import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Hash navigation and relative assets work on GitHub Pages under any repo path.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { target: 'es2022', cssCodeSplit: true },
});
