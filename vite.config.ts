import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { DEFAULT_SEO, NOINDEX_PREFIXES, SEO_BY_PATH, type SeoData } from './src/seo/seoConfig';

const SITE_URL = 'https://wedlock.com.au';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// Writes the page's own title/description/keywords/robots/canonical/OG/Twitter tags into the HTML itself,
// so "view-source", Google's first pass and link previews see them without running JS.
function renderHtml(template: string, route: string, seo: SeoData): string {
  const noindex = NOINDEX_PREFIXES.some((p) => route === p || route.startsWith(p + '/'));
  const url = SITE_URL + (route === '/' ? '/' : route);
  const ogImage = seo.ogImage ?? DEFAULT_SEO.ogImage!;
  const siteName = seo.siteName ?? DEFAULT_SEO.siteName!;

  const tags = [
    `<meta name="description" content="${esc(seo.description)}" />`,
    seo.keywords ? `<meta name="keywords" content="${esc(seo.keywords)}" />` : '',
    `<meta name="robots" content="${noindex ? 'noindex, nofollow' : 'index, follow'}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<!-- Open Graph Tags -->`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(seo.title)}" />`,
    `<meta property="og:description" content="${esc(seo.description)}" />`,
    `<meta property="og:image" content="${esc(ogImage)}" />`,
    `<meta property="og:site_name" content="${esc(siteName)}" />`,
    `<!-- Twitter Card Tags -->`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:url" content="${url}" />`,
    `<meta name="twitter:title" content="${esc(seo.title)}" />`,
    `<meta name="twitter:description" content="${esc(seo.description)}" />`,
    `<meta name="twitter:image" content="${esc(ogImage)}" />`,
  ].filter(Boolean).join('\n  ');

  return template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(seo.title)}</title>`)
    .replace(/\s*<meta name="description"[^>]*>/, '')
    .replace('</head>', `  ${tags}\n</head>`);
}

function prerenderSeo(): Plugin {
  let outDir = 'dist';
  return {
    name: 'prerender-seo',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const indexPath = path.join(outDir, 'index.html');
      const template = fs.readFileSync(indexPath, 'utf-8');
      // one file per page: /about-us -> dist/about-us.html (the `serve` package serves it for /about-us)
      for (const [route, seo] of Object.entries(SEO_BY_PATH)) {
        if (route === '/') continue;
        fs.writeFileSync(path.join(outDir, route.slice(1) + '.html'), renderHtml(template, route, seo));
      }
      fs.writeFileSync(indexPath, renderHtml(template, '/', DEFAULT_SEO));

      // Served with `serve dist` (NOT `serve -s`): its catch-all rewrite would send every URL back to index.html.
      // Pages above resolve through serve's cleanUrls (/about-us -> about-us.html). The remaining app-only
      // routes (dashboard, profile/:name/:userId ...) are read from App.tsx and sent to index.html.
      const appSrc = fs.readFileSync(path.resolve('src/App.tsx'), 'utf-8');
      const appRoutes = [...new Set([...appSrc.matchAll(/path="(\/[^"]*)"/g)].map((m) => m[1]))]
        .filter((r) => r !== '/' && !(r in SEO_BY_PATH));
      fs.writeFileSync(
        path.join(outDir, 'serve.json'),
        JSON.stringify({ rewrites: appRoutes.map((source) => ({ source, destination: '/index.html' })) }, null, 2),
      );
      // unknown URLs: the app's own "not found" screen (served with a 404 status)
      fs.writeFileSync(path.join(outDir, '404.html'), renderHtml(template, '/', DEFAULT_SEO));
    },
  };
}

// `npm run dev`: same idea, rendered per request so view-source shows the page's own tags locally too.
function devSeo(): Plugin {
  return {
    name: 'dev-seo',
    apply: 'serve',
    transformIndexHtml: {
      order: 'pre',
      handler(html, ctx) {
        const raw = ctx.originalUrl ?? '/';
        const pathname = new URL(raw, 'http://localhost').pathname;
        const route = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
        return renderHtml(html, route, SEO_BY_PATH[route] ?? DEFAULT_SEO);
      },
    },
  };
}

export default defineConfig({
  plugins: [react(), devSeo(), prerenderSeo()],
  optimizeDeps: {
    exclude: ['firebase-admin', 'google-auth-library'],
  },
  server: {
    host: '0.0.0.0',
    port: 5174,
  },
});
