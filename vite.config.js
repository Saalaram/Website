import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// In development, /api/... is forwarded to the API (website-api: `npm run dev`,
// port 8080 by default). Set VITE_API_PROXY in .env.local to use another one,
// e.g. the live site: VITE_API_PROXY=https://aramarchitecture.in
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react()],
    server: {
      host: true,
      port: 3000,
      open: false,
      proxy: {
        '/api': { target: env.VITE_API_PROXY || 'http://127.0.0.1:8080', changeOrigin: true },
      },
    },
  };
});
