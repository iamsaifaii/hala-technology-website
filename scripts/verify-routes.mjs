#!/usr/bin/env node
/**
 * Route contract check.
 *
 * Guards the two things that have repeatedly broken SEO on this site:
 *
 *   1. Every canonical public URL must return 200 directly, with NO redirect
 *      hop. Internal links and Service schema point at these, so a redirect
 *      here means wasted crawl budget on every page.
 *
 *   2. The root-level catch-all (app/[slug]) must not shadow those URLs.
 *      Next.js resolves `afterFiles` rewrites before dynamic segments, but
 *      that ordering is load-bearing here, so it is asserted rather than
 *      assumed.
 *
 * Also checks that legacy paths still redirect (for old external backlinks)
 * and that a genuinely unknown slug still 404s.
 *
 * Usage:  node scripts/verify-routes.mjs [baseUrl]
 *         default baseUrl = http://localhost:3100
 */

const BASE = process.argv[2] || 'http://localhost:3100';

/** Canonical URLs — must be 200 with zero redirects. */
const CANONICAL = [
  '/',
  '/about',
  '/contact',
  '/blogs',
  '/case-studies',
  '/careers',
  '/faqs',
  '/branding-services',
  '/graphic-design-services-in-dubai',
  '/video-editing-services-dubai',
  '/content-creation-services',
  '/website-design-company-in-dubai',
  '/best-digital-marketing-services-in-dubai',
  '/digital-marketing-services',
  '/best-seo-services-in-dubai',
  '/social-media-marketing-services-in-dubai',
  '/ppc-service-in-dubai',
  '/ai-agent-services',
  '/whatsapp-automation-services',
  '/privacy-policy',
  '/terms-and-conditions',
  '/cookie-policy',
];

/** Legacy folder paths — must still redirect (3xx) for old backlinks. */
const LEGACY_REDIRECTS = [
  '/web-development-services-in-dubai',
  '/web-development',
  '/website-development-agency',
  '/seo',
  '/smm',
  '/ppc',
  '/branding',
  '/digital-marketing',
  '/website-development',
  '/ai-agent',
  '/whatsapp-automation',
  '/branding/graphic-design',
  '/branding/video-editing',
  '/branding/content-creation',
];

async function head(path) {
  const res = await fetch(BASE + path, { redirect: 'manual' });
  return { status: res.status, location: res.headers.get('location') };
}

let failures = 0;
const fail = (msg) => {
  console.log('  FAIL  ' + msg);
  failures++;
};
const pass = (msg) => console.log('  ok    ' + msg);

console.log('Route contract check against ' + BASE + '\n');

console.log('1. Canonical URLs resolve 200 with no redirect hop');
for (const p of CANONICAL) {
  const { status, location } = await head(p);
  if (status === 200) pass(p);
  else fail(`${p} -> ${status}${location ? ' -> ' + location : ''} (expected 200)`);
}

console.log('\n2. Legacy paths still redirect (for existing backlinks)');
for (const p of LEGACY_REDIRECTS) {
  const { status, location } = await head(p);
  if (status >= 300 && status < 400 && location) pass(`${p} -> ${status} -> ${location}`);
  else fail(`${p} -> ${status} (expected a 3xx redirect)`);
}

console.log('\n3. Unknown root slug still 404s');
{
  const { status } = await head('/definitely-not-a-real-page-xyz-123');
  if (status === 404) pass('/definitely-not-a-real-page-xyz-123 -> 404');
  else fail(`unknown slug -> ${status} (expected 404)`);
}

console.log('\n4. Blog URLs');
{
  const res = await fetch(BASE + '/sitemap.xml');
  const xml = await res.text();
  const slugs = [...xml.matchAll(/<loc>[^<]*\/blogs\/([^<]+)<\/loc>/g)].map((m) => m[1]);

  if (slugs.length === 0) fail('sitemap contained no /blogs/ URLs');
  else pass(`sitemap lists ${slugs.length} article(s)`);

  for (const slug of slugs.slice(0, 3)) {
    const { status } = await head(`/blogs/${slug}`);
    if (status === 200) pass(`/blogs/${slug} -> 200`);
    else fail(`/blogs/${slug} -> ${status} (expected 200)`);

    // The root-level form must redirect to the canonical /blogs/ URL.
    const root = await head(`/${slug}`);
    if (root.status >= 300 && root.status < 400 && (root.location || '').includes(`/blogs/${slug}`)) {
      pass(`/${slug} -> ${root.status} -> /blogs/${slug}`);
    } else {
      fail(`/${slug} -> ${root.status} (expected redirect to /blogs/${slug})`);
    }
  }
}

console.log('');
if (failures) {
  console.log(`${failures} check(s) FAILED`);
  process.exit(1);
}
console.log('All route checks passed.');
