import { defineConfig } from 'astro/config';

export default defineConfig({
  base: process.env.PORTFOLIO_BASE ?? '/',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  server: {
    host: '127.0.0.1',
    allowedHosts: ['lenovo.tail688db3.ts.net'],
  },
});
