import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// In development, /api/... is forwarded to the API. By default that is the
// local Firebase emulator from the website-api repo ("npm run emulators").
// To use the live API instead, put this in .env.local:
//   VITE_API_PROXY=https://aram-2026.web.app
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const target = env.VITE_API_PROXY || 'http://127.0.0.1:5001';
  const isEmulator = !env.VITE_API_PROXY;
  return {
    plugins: [react()],
    server: {
      host: true,
      port: 3000,
      open: false,
      proxy: {
        '/api': {
          target,
          changeOrigin: true,
          rewrite: (path) => (isEmulator ? `/demo-aram/asia-south1/api${path}` : path),
        },
      },
    },
  };
});
