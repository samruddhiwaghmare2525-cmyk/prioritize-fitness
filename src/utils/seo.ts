import type { BlogArticle, PageRoute } from '../types/store';

export interface RouteMeta {
  path: string;
  title: string; // strictly 50–60 characters
  description: string; // ~130–160 characters
  ogType?: 'website' | 'article';
}

export const SITE_BRAND = 'Prioritize';
export const DEFAULT_CANONICAL_ORIGIN =
  'https://ais-pre-kk4ot5ysdmagcqyprpmccu-974150443092.asia-southeast1.run.app';

export const ROUTE_TO_PATH: Record<PageRoute, string> = {
  landing: '/welcome',
  home: '/',
  shop: '/outfits',
  compression: '/compression-sets',
  product: '/outfit-detail',
  inquiry: '/inquiry',
  lookbook: '/lookbook',
  blog: '/journal',
  'size-guide': '/size-guide',
  story: '/our-story',
  shipping: '/shipping-tracking',
  'delivery-charges': '/delivery-charges',
  returns: '/returns-exchanges',
  faq: '/faq',
  contact: '/contact',
  privacy: '/privacy-policy',
  terms: '/terms-conditions',
};

export const PAGE_META: Record<PageRoute, RouteMeta> = {
  home: {
    path: '/',
    title: 'Prioritize Fitness Outfits Without Losing Aesthetics',
    description:
      'Prioritize fitness without compromising on aesthetics. Explore vibrant gym outfits with color, size, and fabric details, then send a direct studio inquiry.',
  },
  landing: {
    path: '/welcome',
    title: 'Prioritize Fitness Outfits Without Losing Aesthetics',
    description:
      'Prioritize fitness without compromising on aesthetics. Discover vibrant Drop 01 gym sets, lookbook stories, and personalized direct sizing inquiries.',
  },
  shop: {
    path: '/outfits',
    title: 'Shop 12 Aesthetic Gym Outfits & Sets | Prioritize Fit',
    description:
      'Browse 12 aesthetic workout outfits for women and men. Compare GSM fabric weights, colors, and sizes to prioritize fitness without compromising on aesthetics.',
  },
  compression: {
    path: '/compression-sets',
    title: 'Compression Workout Sets & High Hold | Prioritize Fit',
    description:
      'Inspect squat-proof compression gym sets and ribbed sports bras engineered for bold color, locked-in support, and effortless studio-to-street style.',
  },
  product: {
    path: '/outfit-detail',
    title: 'Inspect Gym Outfit Fabric, Size & Fit | Prioritize',
    description:
      'Check exact colorway swatches, GSM fabric weight, sizing notes, and standout features before adding your favorite look to a direct studio inquiry.',
  },
  lookbook: {
    path: '/lookbook',
    title: 'Drop 01 Editorial Athletic Lookbook | Prioritize Fit',
    description:
      'Explore the hazy, vibrant Drop 01 athletic lookbook. Click any portrait to inspect fabrics and fits built to prioritize fitness without compromising on aesthetics.',
  },
  blog: {
    path: '/journal',
    title: 'Prioritize Journal: Gym Style, Color & Fabric Guides',
    description:
      'Read in-depth guides on workout color psychology, activewear GSM fabric weights, and building a six-piece gym-to-street rotation without compromising style.',
  },
  inquiry: {
    path: '/inquiry',
    title: 'Send a Direct Gym Outfit Inquiry | Prioritize Studio',
    description:
      'No rushed checkout or payment gateway. Send your saved outfit list directly to our studio for personal sizing advice, Drop 01 pricing, and availability.',
  },
  'size-guide': {
    path: '/size-guide',
    title: 'Gym Wear Size & Compression Fit Guide | Prioritize',
    description:
      'Compare XS to XXL chest, waist, and hip measurements in inches and cm so your compression sets and relaxed tees fit right on the very first try.',
  },
  story: {
    path: '/our-story',
    title: 'Our Story: Fitness Meets Aesthetics | Prioritize Fit',
    description:
      'Learn why we founded Prioritize in 2026 to help athletes prioritize fitness without compromising on aesthetics, tactile knit quality, or honest pricing.',
  },
  shipping: {
    path: '/shipping-tracking',
    title: 'Shipping & Order Tracking Status | Prioritize Studio',
    description:
      'Check live dispatch milestones and estimated courier arrival windows for your Prioritize Drop 01 athletic apparel shipment using your order number.',
  },
  'delivery-charges': {
    path: '/delivery-charges',
    title: 'Delivery Charges & Shipping Rates | Prioritize Fit',
    description:
      'Review transparent standard and express courier rates, delivery timelines, and free shipping thresholds on all confirmed Prioritize Drop 01 orders.',
  },
  returns: {
    path: '/returns-exchanges',
    title: '14-Day Returns & Size Exchange Policy | Prioritize',
    description:
      'Request a complimentary size exchange or return on unworn Prioritize activewear within 14 days of delivery with original tags and pouch attached.',
  },
  faq: {
    path: '/faq',
    title: 'Frequently Asked Questions & Help | Prioritize Fit',
    description:
      'Get direct answers on inquiry-only ordering, Drop 01 pricing ranges, compression fit sizing, fabric care, shipping windows, and 14-day size exchanges.',
  },
  contact: {
    path: '/contact',
    title: 'Contact Prioritize Support & Sizing Team | Get Help',
    description:
      'Message Prioritize on WhatsApp, Instagram DM, or email for fast sizing checks, fabric questions, group drop inquiries, and direct order assistance.',
  },
  privacy: {
    path: '/privacy-policy',
    title: 'Privacy Policy & Data Protection Guide | Prioritize',
    description:
      'Read how Prioritize handles your local inquiry list data and voluntary contact messages cleanly without third-party payment tracking or ad reselling.',
  },
  terms: {
    path: '/terms-conditions',
    title: 'Terms & Conditions for Direct Inquiries | Prioritize',
    description:
      'Review Drop 01 availability, transparent inquiry pricing notes, exchange eligibility, and delivery terms for Prioritize athletic apparel orders.',
  },
};

export function getPathForRoute(
  route: PageRoute,
  articleSlug?: string | null
): string {
  if (route === 'blog' && articleSlug) {
    return `/journal/${articleSlug}`;
  }
  return ROUTE_TO_PATH[route] || '/';
}

export function resolveRouteFromPath(
  pathname: string,
  articles: BlogArticle[]
): { route: PageRoute; articleId: string | null } {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean.startsWith('/journal/')) {
    const slug = clean.replace('/journal/', '');
    const match = articles.find((a) => a.slug === slug);
    if (match) {
      return { route: 'blog', articleId: match.id };
    }
    return { route: 'blog', articleId: null };
  }

  const entry = (Object.entries(ROUTE_TO_PATH) as [PageRoute, string][]).find(
    ([, path]) => path === clean
  );
  if (entry) {
    return { route: entry[0], articleId: null };
  }
  return { route: 'home', articleId: null };
}

function upsertMeta(
  selector: string,
  attrs: Record<string, string>,
  content: string
) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    Object.entries(attrs).forEach(([k, v]) => el!.setAttribute(k, v));
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function applyRouteSeo(
  route: PageRoute,
  article?: BlogArticle | null
) {
  const origin =
    typeof window !== 'undefined' && window.location.origin
      ? window.location.origin
      : DEFAULT_CANONICAL_ORIGIN;

  const meta: RouteMeta = article
    ? {
        path: `/journal/${article.slug}`,
        title: article.seoTitle,
        description: article.seoDescription,
        ogType: 'article',
      }
    : PAGE_META[route];

  const canonicalUrl = `${origin}${meta.path === '/' ? '/' : meta.path}`;
  const ogImageUrl = `${origin}/og-cover.jpg`;
  const logoImageUrl = `${origin}/assets/aistudio/WhatsApp_Image_2026-12-22_at_7.42.05_AM_11629a9b.jpeg`;
  const ogImageAlt = article
    ? article.coverAlt
    : 'Prioritize Apparel ESTD 2026 official logo mark';

  document.title = meta.title;
  upsertMeta('meta[name="description"]', { name: 'description' }, meta.description);
  upsertMeta('meta[property="og:title"]', { property: 'og:title' }, meta.title);
  upsertMeta(
    'meta[property="og:description"]',
    { property: 'og:description' },
    meta.description
  );
  upsertMeta(
    'meta[property="og:type"]',
    { property: 'og:type' },
    meta.ogType || 'website'
  );
  upsertMeta('meta[property="og:url"]', { property: 'og:url' }, canonicalUrl);
  upsertMeta('meta[property="og:image"]', { property: 'og:image' }, ogImageUrl);
  upsertMeta(
    'meta[property="og:image:secure_url"]',
    { property: 'og:image:secure_url' },
    ogImageUrl
  );
  upsertMeta(
    'meta[property="og:image:type"]',
    { property: 'og:image:type' },
    'image/jpeg'
  );
  upsertMeta(
    'meta[property="og:image:width"]',
    { property: 'og:image:width' },
    '1200'
  );
  upsertMeta(
    'meta[property="og:image:height"]',
    { property: 'og:image:height' },
    '630'
  );
  upsertMeta(
    'meta[property="og:image:alt"]',
    { property: 'og:image:alt' },
    ogImageAlt
  );
  upsertMeta(
    'meta[name="twitter:title"]',
    { name: 'twitter:title' },
    meta.title
  );
  upsertMeta(
    'meta[name="twitter:description"]',
    { name: 'twitter:description' },
    meta.description
  );
  upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image' }, ogImageUrl);
  upsertMeta(
    'meta[name="twitter:image:alt"]',
    { name: 'twitter:image:alt' },
    ogImageAlt
  );
  upsertCanonical(canonicalUrl);

  // Update dynamic Schema.org JSON-LD (Google Rich Results compliant)
  let script = document.getElementById('dynamic-jsonld');
  if (!script) {
    script = document.createElement('script');
    script.id = 'dynamic-jsonld';
    script.setAttribute('type', 'application/ld+json');
    document.head.appendChild(script);
  }

  const jsonLd = article
    ? {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: article.title,
        description: article.seoDescription,
        image: [ogImageUrl],
        author: [
          {
            '@type': 'Person',
            name: article.author,
            url: `${origin}/our-story`,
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
        keywords: article.targetKeywords.join(', '),
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': canonicalUrl,
        },
      }
    : route === 'home'
      ? {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'Organization',
              name: 'Prioritize Apparel',
              url: `${origin}/`,
              logo: {
                '@type': 'ImageObject',
                url: logoImageUrl,
                width: 1600,
                height: 1600,
              },
              image: ogImageUrl,
              description: meta.description,
              email: 'samruddhiwaghmare2525@gmail.com',
              foundingDate: '2026',
              sameAs: ['https://www.instagram.com/prioritize_fitness/'],
            },
            {
              '@type': 'WebSite',
              name: 'Prioritize Apparel',
              url: `${origin}/`,
            },
          ],
        }
      : {
          '@context': 'https://schema.org',
          '@type': route === 'shop' ? 'CollectionPage' : 'WebPage',
          name: meta.title,
          description: meta.description,
          url: canonicalUrl,
          isPartOf: {
            '@type': 'WebSite',
            name: 'Prioritize Apparel',
            url: `${origin}/`,
          },
        };

  script.textContent = JSON.stringify(jsonLd);
}
