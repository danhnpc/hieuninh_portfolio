import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const here = path.dirname(fileURLToPath(import.meta.url));

// Media is NOT copied: publicDir points at the existing V1 media folder (read-only use).
export default defineConfig({
  // Mounted under /vite by Tailscale Serve (proxy /vite -> http://127.0.0.1:5173/vite).
  base: '/vite/',
  plugins: [react()],
  publicDir: path.resolve(here, '../../../Editable Portfolio Website_files'),
  build: { copyPublicDir: false, target: 'es2022' },
  server: {
    port: 5173,
    strictPort: true,
    host: '127.0.0.1',
    // Tailscale Serve proxies this hostname to localhost:5173.
    allowedHosts: ['lenovo.tail688db3.ts.net'],
  },
});
