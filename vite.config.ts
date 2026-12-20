import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';
import { VitePWA } from 'vite-plugin-pwa';
import fs from 'fs';
import path from 'path';
import type { IncomingMessage, ServerResponse } from 'http';
import { defineConfig } from 'vite';

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function injectOriginMetaBeforeScript(html: string, rawOrigin: string): string {
  let validOrigin = '';
  try {
    const parsed = new URL(rawOrigin);
    if (parsed.protocol === 'https:') {
      validOrigin = `${parsed.origin}/`;
    }
  } catch {
    return html;
  }
  if (!validOrigin) return html;

  const scriptIdx = html.search(/<script\b/i);
  const headPrefix = scriptIdx > 0 ? html.slice(0, scriptIdx) : html.slice(0, 4000);
  const tail = scriptIdx > 0 ? html.slice(scriptIdx) : html.slice(4000);
  const metaTag = `<meta name="triggeratlas-web-url" content="${escapeHtmlAttr(validOrigin)}" />`;

  if (/<meta\s+name="triggeratlas-web-url"[^>]*>/i.test(headPrefix)) {
    return (
      headPrefix.replace(
        /<meta\s+name="triggeratlas-web-url"[^>]*>/i,
        metaTag,
      ) + tail
    );
  }
  if (/<meta\s+charset=[^>]*>/i.test(headPrefix)) {
    return (
      headPrefix.replace(
        /<meta\s+charset=[^>]*>/i,
        (match) => `${match}\n    ${metaTag}`,
      ) + tail
    );
  }
  if (/<head\b[^>]*>/i.test(headPrefix)) {
    return (
      headPrefix.replace(
        /<head\b[^>]*>/i,
        (match) => `${match}\n    ${metaTag}`,
      ) + tail
    );
  }
  return html;
}

function serveStandaloneMiddleware(
  req: IncomingMessage,
  res: ServerResponse,
  next: () => void,
) {
  const reqUrl = req.url || '';
  const [pathname, queryString = ''] = reqUrl.split('?');
  if (pathname === '/api/download-standalone') {
    const distHtml = path.resolve(__dirname, 'dist/index.html');
    if (!fs.existsSync(distHtml)) {
      res.statusCode = 404;
      res.setHeader('Content-Type', 'application/json');
      res.end(
        JSON.stringify({
          error: 'Standalone HTML build not found yet.',
        }),
      );
      return;
    }

    const params = new URLSearchParams(queryString);
    const originParam = params.get('origin') || '';

    if (req.method === 'HEAD') {
      const stat = fs.statSync(distHtml);
      res.statusCode = 200;
      res.setHeader('Content-Type', 'text/html');
      res.setHeader(
        'Content-Disposition',
        'attachment; filename="TriggerAtlas-3D-Offline.html"',
      );
      res.setHeader('Content-Length', String(stat.size));
      res.setHeader('Cache-Control', 'no-store');
      res.end();
      return;
    }

    if (originParam.startsWith('https://')) {
      const rawHtml = fs.readFileSync(distHtml, 'utf8');
      const finalHtml = injectOriginMetaBeforeScript(rawHtml, originParam);
      const buf = Buffer.from(finalHtml, 'utf8');
      res.statusCode = 200;
      res.setHeader('Content-Type', 'text/html');
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader(
        'Content-Disposition',
        'attachment; filename="TriggerAtlas-3D-Offline.html"',
      );
      res.setHeader('Content-Length', String(buf.length));
      res.setHeader('Cache-Control', 'no-store');
      res.end(buf);
      return;
    }

    const stat = fs.statSync(distHtml);
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/html');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader(
      'Content-Disposition',
      'attachment; filename="TriggerAtlas-3D-Offline.html"',
    );
    res.setHeader('Content-Length', String(stat.size));
    res.setHeader('Cache-Control', 'no-store');
    fs.createReadStream(distHtml).pipe(res);
    return;
  }
  next();
}

function normalizeBasePath(raw?: string): string {
  const trimmed = (raw || '').trim();
  if (!trimmed || trimmed === '/' || trimmed === './') return '/';
  const withLeading = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return withLeading.endsWith('/') ? withLeading : `${withLeading}/`;
}

export default defineConfig(() => {
  const pwaBase = normalizeBasePath(process.env.VITE_BASE_PATH);

  return {
    assetsInclude: ['**/*.glb'],
    build: {
      assetsInlineLimit: 100_000_000,
    },
    plugins: [
      react(),
      tailwindcss(),
      viteSingleFile(),
      VitePWA({
        registerType: 'autoUpdate',
        injectRegister: false,
        useCredentials: true,
        base: pwaBase,
        scope: pwaBase,
        includeAssets: [
          'icon.svg',
          'apple-touch-icon.png',
          'pwa-192x192.png',
          'pwa-512x512.png',
          'pwa-maskable-512x512.png',
        ],
        manifest: {
          id: pwaBase,
          name: 'TriggerAtlas 3D',
          short_name: 'TriggerAtlas',
          lang: 'de',
          description:
            'Interaktiver 3D-Triggerpunkt-Atlas mit 50 Travell-Simons-Punkten, Massage-Timer, Dehnübungen und Schmerztagebuch.',
          theme_color: '#050A14',
          background_color: '#050A14',
          display: 'standalone',
          start_url: pwaBase,
          scope: pwaBase,
          prefer_related_applications: false,
          icons: [
            {
              src: `${pwaBase}pwa-192x192.png`,
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: `${pwaBase}pwa-512x512.png`,
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: `${pwaBase}pwa-maskable-512x512.png`,
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
        },
        workbox: {
          maximumFileSizeToCacheInBytes: 15 * 1024 * 1024,
          navigateFallbackDenylist: [/^\/api\//],
          globPatterns: ['**/*.{js,css,html,ico,png,svg,woff,woff2}'],
          globIgnores: ['**/src/assets/models/**'],
          runtimeCaching: [
            {
              urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'google-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'gstatic-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
          ],
        },
        devOptions: {
          enabled: true,
          type: 'module',
        },
      }),
      {
        name: 'serve-standalone-offline-html',
        configureServer(server) {
          server.middlewares.use(serveStandaloneMiddleware);
        },
        configurePreviewServer(server) {
          server.middlewares.use(serveStandaloneMiddleware);
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, { recursive: true, force: true });
          }
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
