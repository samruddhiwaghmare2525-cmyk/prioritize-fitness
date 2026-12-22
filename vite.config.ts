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

interface RouteSnapshot {
  path: string;
  title: string;
  description: string;
  h1: string;
  summary: string;
  ogType?: 'website' | 'article';
  schemaType?: 'WebPage' | 'CollectionPage' | 'Article';
  author?: string;
}

const ROUTE_SNAPSHOTS: RouteSnapshot[] = [
  {
    path: '/outfits',
    title: 'Shop 12 Aesthetic Gym Outfits & Sets | Prioritize Fit',
    description:
      'Browse 12 aesthetic workout outfits for women and men. Compare GSM fabric weights, colors, and sizes to prioritize fitness without compromising on aesthetics.',
    h1: 'Shop 12 Aesthetic Gym Outfits & Sets',
    summary:
      'Browse Drop 01 workout outfits with colorway swatches, XS–XXL sizing, GSM fabric specs, and transparent direct inquiry pricing ($28–$78 USD).',
    schemaType: 'CollectionPage',
  },
  {
    path: '/lookbook',
    title: 'Drop 01 Editorial Athletic Lookbook | Prioritize Fit',
    description:
      'Explore the hazy, vibrant Drop 01 athletic lookbook. Click any portrait to inspect fabrics and fits built to prioritize fitness without compromising on aesthetics.',
    h1: 'Drop 01 Editorial Athletic Lookbook',
    summary:
      'Explore hazy, vibrant movement photography from Drop 01 and inspect every styled piece directly.',
  },
  {
    path: '/journal',
    title: 'Prioritize Journal: Gym Style, Color & Fabric Guides',
    description:
      'Read in-depth guides on workout color psychology, activewear GSM fabric weights, and building a six-piece gym-to-street rotation without compromising style.',
    h1: 'Prioritize Journal: Style, Color & Fabric Guides',
    summary:
      'In-depth editorial guides covering workout color psychology, GSM knit comparisons, and six-piece gym-to-street capsule planning.',
  },
  {
    path: '/journal/why-color-changes-how-you-train',
    title: 'How Bright Gym Wear Colors Boost Focus | Prioritize',
    description:
      'Discover how bright gym wear colors help you prioritize fitness without compromising on aesthetics, backed by psychology, real styling ratios, and studio tests.',
    h1: 'Why Color Changes How You Train: Inside the Bright & Hazy Aesthetic',
    summary:
      'Informational guide on enclothed cognition, matte vs. glossy activewear dyes, and the 70/20/10 workout color rule.',
    ogType: 'article',
    schemaType: 'Article',
    author: 'Maya Kulkarni',
  },
  {
    path: '/journal/fabric-anatomy-gsm-knit-guide',
    title: 'Best GSM Fabric Weight for Gym Sets | Prioritize Fit',
    description:
      'Compare 125 GSM aero mesh, 245 GSM interlock, and 260 GSM washed cotton. Find the best activewear fabric weight before buying or sending a studio inquiry.',
    h1: 'Fabric Anatomy: Ribbed Knits, Micro-Interlock, Mesh & Heavyweight GSM',
    summary:
      'Commercial comparison guide covering Nylon 6,6 vs. polyester, squat-proof GSM ranges, flatlock seams, and cold-wash care.',
    ogType: 'article',
    schemaType: 'Article',
    author: 'Rohan Deshmukh',
  },
  {
    path: '/journal/one-bag-six-sessions-gym-to-street',
    title: '6-Piece Gym-to-Street Outfit Rotation | Prioritize',
    description:
      'Build a smart six-piece gym-to-street outfit capsule with exact Drop 01 pricing notes, sizing advice, and mix-and-match tips to inquire cleanly with zero fluff.',
    h1: 'One Bag, Six Sessions: Building a Versatile Gym-to-Street Rotation',
    summary:
      'Actionable six-day capsule rotation guide with Drop 01 pricing ranges ($54–$78 USD) and direct sizing inquiry tips.',
    ogType: 'article',
    schemaType: 'Article',
    author: 'Tara Nair',
  },
  {
    path: '/size-guide',
    title: 'Gym Wear Size & Compression Fit Guide | Prioritize',
    description:
      'Compare XS to XXL chest, waist, and hip measurements in inches and cm so your compression sets and relaxed tees fit right on the very first try.',
    h1: 'Gym Wear Size & Compression Fit Guide',
    summary:
      'Compare XS–XXL chest, waist, and hip measurements in inches and cm across compression sets and relaxed cotton layers.',
  },
  {
    path: '/inquiry',
    title: 'Send a Direct Gym Outfit Inquiry | Prioritize Studio',
    description:
      'No rushed checkout or payment gateway. Send your saved outfit list directly to our studio for personal sizing advice, Drop 01 pricing, and availability.',
    h1: 'Send a Direct Gym Outfit Inquiry',
    summary:
      'Share your preferred pieces, sizes, and reply channel for personalized Drop 01 pricing, sizing checks, and stock updates.',
  },
  {
    path: '/our-story',
    title: 'Our Story: Fitness Meets Aesthetics | Prioritize Fit',
    description:
      'Learn why we founded Prioritize in 2026 to help athletes prioritize fitness without compromising on aesthetics, tactile knit quality, or honest pricing.',
    h1: 'Our Story: Prioritize Fitness Without Compromising on Aesthetics',
    summary:
      'Founded in 2026 to craft vibrant, matte-finished athletic apparel with transparent GSM fabric specs and direct studio care.',
  },
  {
    path: '/shipping-tracking',
    title: 'Shipping & Order Tracking Status | Prioritize Studio',
    description:
      'Check live dispatch milestones and estimated courier arrival windows for your Prioritize Drop 01 athletic apparel shipment using your order number.',
    h1: 'Shipping & Order Tracking Status',
    summary:
      'Track Drop 01 dispatch steps, courier timelines, and delivery updates with your order reference.',
  },
  {
    path: '/returns-exchanges',
    title: '14-Day Returns & Size Exchange Policy | Prioritize',
    description:
      'Request a complimentary size exchange or return on unworn Prioritize activewear within 14 days of delivery with original tags and pouch attached.',
    h1: '14-Day Returns & Size Exchange Policy',
    summary:
      'Complimentary size exchanges and returns on unworn Drop 01 pieces within 14 days of delivery.',
  },
  {
    path: '/faq',
    title: 'Frequently Asked Questions & Help | Prioritize Fit',
    description:
      'Get direct answers on inquiry-only ordering, Drop 01 pricing ranges, compression fit sizing, fabric care, shipping windows, and 14-day size exchanges.',
    h1: 'Frequently Asked Questions & Help',
    summary:
      'Quick answers covering inquiry-only ordering, Drop 01 pricing ($28–$78 USD), fit guidance, wash care, and exchanges.',
  },
  {
    path: '/contact',
    title: 'Contact Prioritize Support & Sizing Team | Get Help',
    description:
      'Message Prioritize on WhatsApp, Instagram DM, or email for fast sizing checks, fabric questions, group drop inquiries, and direct order assistance.',
    h1: 'Contact Prioritize Support & Sizing Team',
    summary:
      'Reach our studio directly via form, email, WhatsApp, or Instagram DM for sizing checks and Drop 01 assistance.',
  },
  {
    path: '/privacy-policy',
    title: 'Privacy Policy & Data Protection Guide | Prioritize',
    description:
      'Read how Prioritize handles your local inquiry list data and voluntary contact messages cleanly without third-party payment tracking or ad reselling.',
    h1: 'Privacy Policy & Data Protection Guide',
    summary:
      'How Prioritize handles saved inquiry lists and contact messages with zero payment tracking or ad reselling.',
  },
  {
    path: '/terms-conditions',
    title: 'Terms & Conditions for Direct Inquiries | Prioritize',
    description:
      'Review Drop 01 availability, transparent inquiry pricing notes, exchange eligibility, and delivery terms for Prioritize athletic apparel orders.',
    h1: 'Terms & Conditions for Direct Inquiries',
    summary:
      'Terms covering Drop 01 availability, transparent inquiry pricing, size exchanges, and dispatch timelines.',
  },
];

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function buildRouteHtml(
  template: string,
  route: RouteSnapshot,
  siteOrigin: string
): string {
  const canonicalUrl = `${siteOrigin}${route.path}`;
  const ogImageUrl = `${siteOrigin}/og-cover.jpg`;
  const logoImageUrl = `${siteOrigin}/assets/aistudio/WhatsApp_Image_2026-12-22_at_7.42.05_AM_11629a9b.jpeg`;
  const safeTitle = escapeHtml(route.title);
  const safeDesc = escapeHtml(route.description);

  const jsonLd =
    route.schemaType === 'Article'
      ? {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: route.h1,
          description: route.description,
          image: [ogImageUrl],
          author: [
            {
              '@type': 'Person',
              name: route.author || 'Prioritize Editorial Team',
              url: `${siteOrigin}/our-story`,
            },
          ],
          publisher: {
            '@type': 'Organization',
            name: 'Prioritize Apparel',
            logo: {
              '@type': 'ImageObject',
              url: logoImageUrl,
              width: 1600,
              height: 1600,
            },
          },
          datePublished: '2026-12-21T00:00:00+00:00',
          dateModified: '2026-12-21T00:00:00+00:00',
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': canonicalUrl,
          },
        }
      : {
          '@context': 'https://schema.org',
          '@type': route.schemaType || 'WebPage',
          name: route.title,
          description: route.description,
          url: canonicalUrl,
          isPartOf: {
            '@type': 'WebSite',
            name: 'Prioritize Apparel',
            url: `${siteOrigin}/`,
          },
        };

  return template
    .replace(/<title>[^<]*<\/title>/, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
      `<meta name="description" content="${safeDesc}" />`
    )
    .replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="${canonicalUrl}" />`
    )
    .replace(
      /<meta\s+property="og:type"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:type" content="${route.ogType || 'website'}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:url" content="${canonicalUrl}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:description" content="${safeDesc}" />`
    )
    .replace(
      /<script id="dynamic-jsonld" type="application\/ld\+json">[\s\S]*?<\/script>/,
      `<script id="dynamic-jsonld" type="application/ld+json">${JSON.stringify(jsonLd)}</script>`
    )
    .replace(
      /<h1>[^<]*<\/h1>\s*<p>[\s\S]*?<\/p>/,
      `<h1>${escapeHtml(route.h1)}</h1>\n        <p>${escapeHtml(route.summary)}</p>`
    );
}

export default defineConfig(() => {
  const siteOrigin = resolveSiteOrigin();

  return {
    plugins: [
      react(),
      tailwindcss(),
      // Rewrite hardcoded preview origin in built HTML, sitemap.xml, and robots.txt
      // and pre-generate static route .html files so every sitemap URL returns HTTP 200
      // with unique SEO tags, complete OpenGraph cards, and valid JSON-LD.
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
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          if (siteOrigin !== DEFAULT_SITE_ORIGIN) {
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
          }

          const indexHtmlPath = path.join(distDir, 'index.html');
          if (fs.existsSync(indexHtmlPath)) {
            const template = fs.readFileSync(indexHtmlPath, 'utf8');
            for (const route of ROUTE_SNAPSHOTS) {
              const outFile = path.join(distDir, `${route.path.slice(1)}.html`);
              fs.mkdirSync(path.dirname(outFile), {recursive: true});
              fs.writeFileSync(
                outFile,
                buildRouteHtml(template, route, siteOrigin),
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
