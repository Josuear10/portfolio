import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import contributions from './api/contributions.js';

// Expone en desarrollo la misma función que Vercel sirve en producción.
const localApi = {
  name: 'local-api',
  configureServer(server) {
    server.middlewares.use('/api/contributions', contributions);
  },
};

export default defineConfig({
  plugins: [react(), localApi],
});
