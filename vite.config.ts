import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative assets retain static subpath support alongside hash navigation.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { target: 'es2022', cssCodeSplit: true },
});
