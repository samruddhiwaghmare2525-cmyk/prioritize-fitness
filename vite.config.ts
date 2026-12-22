import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

const DEFAULT_SITE_ORIGIN =
  'https://ais-pre-kk4ot5ysdmagcqyprpmccu-974150443092.asia-southeast1.run.app';

function resolveSiteOrigin(): string {
  const raw =
    process.env.VITE_SITE_URL ||
    process.env.SITE_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    process.env.URL ||
    process.env.CF_PAGES_URL ||
    process.env.VERCEL_URL ||
    '';
  const trimmed = raw.trim().replace(/\/+$/, '');
  if (!trimmed) {
    return DEFAULT_SITE_ORIGIN;
  }
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

export default defineConfig(() => {
  const siteOrigin = resolveSiteOrigin();

  return {
    plugins: [
      react(),
      tailwindcss(),
      // Rewrite hardcoded preview origin in built HTML, sitemap.xml, and robots.txt
      // so Google Search Console sees URLs matching the live hosting domain.
      {
        name: 'sync-seo-site-origin',
        apply: 'build',
        transformIndexHtml(html: string): string {
          if (siteOrigin === DEFAULT_SITE_ORIGIN) {
            return html;
          }
          return html.replaceAll(DEFAULT_SITE_ORIGIN, siteOrigin);
        },
        closeBundle(error?: Error): void {
          if (error || siteOrigin === DEFAULT_SITE_ORIGIN) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          for (const filename of ['sitemap.xml', 'robots.txt']) {
            const target = path.join(distDir, filename);
            if (fs.existsSync(target)) {
              const content = fs.readFileSync(target, 'utf8');
              fs.writeFileSync(
                target,
                content.replaceAll(DEFAULT_SITE_ORIGIN, siteOrigin),
                'utf8'
              );
            }
          }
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
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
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
