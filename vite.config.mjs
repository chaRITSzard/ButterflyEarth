import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Preserve the existing production output directory on Vercel.
  build: { outDir: 'build' },
});
