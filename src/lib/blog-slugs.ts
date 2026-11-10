import { unstable_cache } from 'next/cache';

import { client } from '@/sanity/lib/client';
import { allPostSlugsQuery } from '@/sanity/lib/queries';

/**
 * Shared, cached index of every published post slug.
 *
 * One cache, one tag, used by:
 *   - app/blogs/[slug]/page.tsx  (fallback lookup for irregular slugs)
 *   - app/[slug]/page.tsx        (root-level URL -> /blogs/<slug> redirect)
 *
 * Both of these run on paths that do not match a post, i.e. on 404 traffic, so
 * the lookup must never hit Sanity per request — a bot walking random URLs
 * would otherwise turn every miss into a full-collection query.
 *
 * The POSTS_TAG is invalidated by /api/revalidate when Sanity publishes, so a
 * newly published slug is known immediately rather than up to an hour later.
 */
export const POSTS_TAG = 'posts';

/** Normalise a slug the same way everywhere: lowercase, trimmed, hyphenated. */
export function normalizeSlug(raw: string): string {
  return (raw || '').toLowerCase().trim().replace(/[\s_]+/g, '-');
}

export const getSlugIndex = unstable_cache(
  async (): Promise<Record<string, string>> => {
    const all = (await client.fetch(allPostSlugsQuery)) as Array<{
      _id: string;
      slug: string;
    }>;

    const index: Record<string, string> = {};
    for (const p of all || []) {
      const norm = normalizeSlug(p.slug);
      if (norm) index[norm] = p._id;
    }
    return index;
  },
  ['blog-slug-index'],
  { revalidate: 3600, tags: [POSTS_TAG] },
);

/** True when a published post exists for this slug (after normalisation). */
export async function postExistsForSlug(rawSlug: string): Promise<boolean> {
  try {
    const index = await getSlugIndex();
    return Boolean(index[normalizeSlug(rawSlug)]);
  } catch (err) {
    console.error('[blog-slugs] Slug index lookup failed:', err);
    return false;
  }
}
