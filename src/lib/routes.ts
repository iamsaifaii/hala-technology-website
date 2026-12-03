/**
 * Canonical public URLs for every service page.
 *
 * Why this exists: the app directory still uses the original folder names
 * (/seo, /ppc, /branding, …), but next.config.mjs 308-redirects each of those
 * to a keyword-rich public URL and rewrites the public URL back to the folder.
 *
 * The Navbar, Footer and Services grid were linking to the *folder* paths, so
 * every internal link on every page cost a redirect hop:
 *
 *     /seo  ->(308)  /best-seo-services-in-dubai
 *
 * Googlebot follows those hops, which wastes crawl budget, dilutes internal
 * link signals and shows up as "indexing issues detected" during live tests.
 * Links in CMS content made it worse by also using the www host, producing a
 * two-hop chain: www.../seo -> .../seo -> /best-seo-services-in-dubai
 *
 * Always link to ROUTES.* — never to the folder path. The redirects stay in
 * place for old external backlinks, but nothing we control should rely on them.
 */
import { SITE_REDIRECTS } from './redirects.mjs';

export const ROUTES = {
  home: '/',
  about: '/about',
  contact: '/contact',
  blogs: '/blogs',
  caseStudies: '/case-studies',
  careers: '/careers',
  faqs: '/faqs',

  // Service pages — canonical, keyword-rich public URLs.
  branding: '/branding-services',
  graphicDesign: '/graphic-design-services-in-dubai',
  videoEditing: '/video-editing-services-dubai',
  contentCreation: '/content-creation-services',
  websiteDevelopment: '/website-design-company-in-dubai',
  digitalMarketing: '/best-digital-marketing-services-in-dubai',
  seo: '/best-seo-services-in-dubai',
  smm: '/social-media-marketing-services-in-dubai',
  ppc: '/ppc-service-in-dubai',
  aiAgent: '/ai-agent-services',
  whatsappAutomation: '/whatsapp-automation-services',

  privacyPolicy: '/privacy-policy',
  termsAndConditions: '/terms-and-conditions',
  cookiePolicy: '/cookie-policy',
} as const;

/**
 * Every alias path -> its canonical URL (keys lowercased).
 *
 * Built from SITE_REDIRECTS in redirects.mjs — the SAME list next.config.mjs
 * turns into 308 redirects — so the site's redirects and the links we render
 * can never disagree. Rename a page by editing redirects.mjs only.
 */
export const LEGACY_PATH_TO_CANONICAL: Readonly<Record<string, string>> = Object.freeze(
  Object.fromEntries(SITE_REDIRECTS.map(([from, to]) => [from.toLowerCase(), to])),
);

/**
 * Map an internal href to its canonical form, keeping any ?query or #hash.
 *
 * Used when rendering links we do not control the text of — chiefly links
 * typed into Sanity blog posts, which point at legacy paths (/seo,
 * /website-development, /web-development-services-in-dubai, …). Without this
 * every one of them costs Googlebot a redirect hop; with it they render
 * straight to the canonical URL.
 */
export function toCanonicalHref(href: string): string {
  const match = href.match(/^([^?#]*)(.*)$/);
  if (!match) return href;
  const [, rawPath, suffix] = match;
  // Ignore a trailing slash so "/seo/" maps the same as "/seo".
  const path = rawPath.length > 1 ? rawPath.replace(/\/+$/, '') : rawPath;
  const canonical = LEGACY_PATH_TO_CANONICAL[path.toLowerCase()];
  return canonical ? `${canonical}${suffix}` : href;
}

/** Canonical origin. No `www` — the www host 301s to the apex domain. */
export const SITE_ORIGIN = 'https://halatechnology.ae';

/** Absolute canonical URL for a blog post. Posts live under /blogs/<slug>. */
export function blogUrl(slug: string): string {
  return `${SITE_ORIGIN}/blogs/${slug}`;
}
