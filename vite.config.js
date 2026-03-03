import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    host: '0.0.0.0',
    port: 5000,
    allowedHosts: [
      '6664f4e9-51d6-42d3-859a-30cf86d40939-00-1ahr2pdibqlhx.riker.replit.dev',
      '.replit.dev',
      '.replit.app'
    ],
  },
});
