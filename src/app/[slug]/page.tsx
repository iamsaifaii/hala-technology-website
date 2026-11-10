import { notFound, permanentRedirect } from 'next/navigation';

import { postExistsForSlug, normalizeSlug } from '@/lib/blog-slugs';

/**
 * Root-level safety net for article URLs.
 *
 * Articles live at /blogs/<slug>, but the team (and external sites) regularly
 * link to or submit the bare /<slug> form, which used to return a hard 404 —
 * the exact failure that kept appearing in Search Console as
 * "Page is not indexed: Not found (404)".
 *
 * This catch-all runs only for root paths that match no real page. If a
 * published post exists for that slug it issues a permanent redirect to the
 * canonical /blogs/<slug>; otherwise it 404s exactly as before.
 *
 * Routing order note: Next.js resolves static routes and `afterFiles` rewrites
 * before dynamic segments, so this does NOT shadow the service pages whose
 * public URLs are rewrites (e.g. /best-seo-services-in-dubai -> /seo). That
 * ordering is asserted by the route test in scripts/verify-routes.mjs.
 *
 * The slug lookup is served from a shared cached index, so 404 traffic cannot
 * turn into a Sanity query per request.
 */

// Allow slugs published after the last build to resolve without a redeploy.
export const dynamicParams = true;
export const revalidate = 60;

// Nothing is prerendered here; this exists purely as a fallback.
export function generateStaticParams() {
  return [];
}

export default async function RootSlugFallback({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const normalized = normalizeSlug(decodeURIComponent(slug || ''));

  if (normalized && (await postExistsForSlug(normalized))) {
    // 308 permanent — tells Google the article's real home is /blogs/<slug>.
    permanentRedirect(`/blogs/${normalized}`);
  }

  notFound();
}
