import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/** In dev, serve the serverless function at /api/contact so the form works with `npm run dev`. */
function apiDev() {
  return {
    name: 'api-dev',
    configureServer(server) {
      server.middlewares.use('/api/contact', async (req, res) => {
        const { default: handler } = await server.ssrLoadModule('/api/contact.js');
        return handler(req, res);
      });
    },
  };
}

export default defineConfig({ plugins: [react(), apiDev()] });
