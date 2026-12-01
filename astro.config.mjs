// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.fronteracp.com',
  integrations: [react(), sitemap()],
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },

  // ── Local dev behind a VPN / proxy ──────────────────────────────
  // Bind to IPv4 loopback explicitly: with a VPN/proxy active, "localhost"
  // can resolve to IPv6 (::1) or be routed through the proxy and fail.
  // Open http://127.0.0.1:4321 instead of http://localhost:4321.
  server: { host: '127.0.0.1', port: 4321 },
  devToolbar: { enabled: false }, // avoids extra background requests in dev
  telemetry: false,

  vite: {
    plugins: [tailwindcss()],
    server: {
      host: '127.0.0.1',
      strictPort: false,
      allowedHosts: ['127.0.0.1', 'localhost'],
      // Hot-reload websocket must connect straight to loopback, not via the proxy.
      hmr: { host: '127.0.0.1', protocol: 'ws' },
    },
    preview: { host: '127.0.0.1', allowedHosts: ['127.0.0.1', 'localhost'] },
  },
});
