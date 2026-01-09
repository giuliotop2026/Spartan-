import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Ensure we don't try to polyfill process if not needed, 
  // but let Vite handle VITE_ variables automatically.
});