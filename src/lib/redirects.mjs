/**
 * Every simple path alias on the site: [retired or legacy path, canonical path].
 *
 * Single source of truth, read by BOTH:
 *   - next.config.mjs  → turns each pair into a permanent (308) redirect, so old
 *                         URLs, bookmarks and external backlinks keep working;
 *   - src/lib/routes.ts → toCanonicalHref(), which rewrites links typed into
 *                         Sanity blog posts straight to the canonical URL, so
 *                         crawlers never spend a redirect hop on them.
 *
 * To rename a page: point its old path here at the new one. Nothing else needs
 * to know. Destinations must be FINAL URLs — never another alias — so no chain
 * is ever created (scripts/verify-routes.mjs asserts every alias is one hop).
 *
 * Plain .mjs (not .ts) because next.config.mjs imports it at build time.
 *
 * @type {ReadonlyArray<readonly [string, string]>}
 */
export const SITE_REDIRECTS = [
  ['/our-team', '/about'],
  ['/team', '/about'],
  ['/about-us', '/about'],
  ['/contact-us', '/contact'],
  ['/services', '/digital-marketing-services'],
  ['/marketing-services', '/best-digital-marketing-services-in-dubai'],
  ['/marketing', '/best-digital-marketing-services-in-dubai'],
  ['/branding', '/branding-services'],
  ['/branding/graphic-design', '/graphic-design-services-in-dubai'],
  ['/branding/video-editing', '/video-editing-services-dubai'],
  ['/branding/content-creation', '/content-creation-services'],
  ['/website-development', '/website-design-company-in-dubai'],
  ['/web-development-services-in-dubai', '/website-design-company-in-dubai'],
  ['/digital-marketing', '/best-digital-marketing-services-in-dubai'],
  ['/seo', '/best-seo-services-in-dubai'],
  ['/smm', '/social-media-marketing-services-in-dubai'],
  ['/ppc', '/ppc-service-in-dubai'],
  ['/ai-agent', '/ai-agent-services'],
  ['/whatsapp-automation', '/whatsapp-automation-services'],
  ['/whatsapp-business-automation', '/whatsapp-automation-services'],
  ['/blog', '/blogs'],
  ['/blogs/SEO%20Consulting%20Services', '/blogs/seo-consulting-services'],
  ['/blogs/SEO Consulting Services', '/blogs/seo-consulting-services'],
  ['/blogs/seo%20agency%20dubai', '/blogs/seo-agency-dubai'],
  ['/blogs/seo agency dubai', '/blogs/seo-agency-dubai'],
  ['/case-study', '/case-studies'],
  ['/graphic-design-company-in-dubai', '/graphic-design-services-in-dubai'],
  ['/video-editing-services', '/video-editing-services-dubai'],
  ['/content-creation-marketing-agency', '/content-creation-services'],
  ['/website-development-agency', '/website-design-company-in-dubai'],
  ['/graphic-design', '/graphic-design-services-in-dubai'],
  ['/video-editing', '/video-editing-services-dubai'],
  ['/content-creation', '/content-creation-services'],
  ['/web-development', '/website-design-company-in-dubai'],
  ['/whatsapp', '/whatsapp-automation-services'],
];
