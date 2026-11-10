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
  websiteDevelopment: '/web-development-services-in-dubai',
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
 * Legacy folder path -> canonical URL. Kept so the mapping is auditable in one
 * place and so a lint/test can assert no component links to a legacy path.
 */
export const LEGACY_PATH_TO_CANONICAL: Record<string, string> = {
  '/branding': ROUTES.branding,
  '/branding/graphic-design': ROUTES.graphicDesign,
  '/branding/video-editing': ROUTES.videoEditing,
  '/branding/content-creation': ROUTES.contentCreation,
  '/website-development': ROUTES.websiteDevelopment,
  '/digital-marketing': ROUTES.digitalMarketing,
  '/seo': ROUTES.seo,
  '/smm': ROUTES.smm,
  '/ppc': ROUTES.ppc,
  '/ai-agent': ROUTES.aiAgent,
  '/whatsapp-automation': ROUTES.whatsappAutomation,
};

/** Canonical origin. No `www` — the www host 301s to the apex domain. */
export const SITE_ORIGIN = 'https://halatechnology.ae';

/** Absolute canonical URL for a blog post. Posts live under /blogs/<slug>. */
export function blogUrl(slug: string): string {
  return `${SITE_ORIGIN}/blogs/${slug}`;
}
