import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  // Vercel and local development serve the app from the domain root.
  // HashRouter keeps client-side routes compatible with static hosting.
  base: '/',
});
