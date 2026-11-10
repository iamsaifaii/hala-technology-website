import { NextResponse } from 'next/server';

import { client } from '@/sanity/lib/client';
import { normalizeSlug } from '@/lib/blog-slugs';

/**
 * Publishing health check for the content team.
 *
 * Open https://halatechnology.ae/api/blog-status in a browser to see, in one
 * place: whether the Sanity publish webhook is wired up, every article that is
 * actually live, and its exact URL to paste into Search Console.
 *
 * This exists because the recurring "my new blog 404s" reports had three
 * different causes that were impossible to tell apart from the outside:
 *   - the article was saved as a draft, not published;
 *   - the slug differed from the URL someone was testing;
 *   - the publish webhook was failing, so nothing refreshed.
 *
 * Only non-sensitive data is returned: public article URLs, and booleans for
 * whether env vars are present. No secret value is ever exposed.
 */

export const dynamic = 'force-dynamic';

const SITE = 'https://halatechnology.ae';

export async function GET() {
  const webhookConfigured = Boolean(process.env.SANITY_REVALIDATE_SECRET);

  try {
    const posts = (await client.fetch(
      `*[_type == "post" && !(_id in path("drafts.**"))]{
        _id, title, "slug": slug.current, publishedAt, _updatedAt
      } | order(coalesce(publishedAt, _createdAt) desc)`,
    )) as Array<{
      _id: string;
      title?: string;
      slug?: string;
      publishedAt?: string;
      _updatedAt?: string;
    }>;

    const live = [];
    const problems: string[] = [];

    for (const p of posts || []) {
      if (!p.slug) {
        problems.push(`"${p.title ?? p._id}" has no slug — it cannot be published to a URL.`);
        continue;
      }
      const normalized = normalizeSlug(p.slug);
      if (normalized !== p.slug) {
        problems.push(
          `"${p.title ?? p._id}" has a slug that needs normalising ("${p.slug}" -> "${normalized}"). ` +
            `The article is served at the normalised URL.`,
        );
      }
      live.push({
        title: p.title ?? '(untitled)',
        slug: normalized,
        url: `${SITE}/blogs/${normalized}`,
        publishedAt: p.publishedAt ?? null,
        updatedAt: p._updatedAt ?? null,
      });
    }

    if (!webhookConfigured) {
      problems.push(
        'SANITY_REVALIDATE_SECRET is NOT set on this deployment. Publishing in Sanity ' +
          'will not refresh the site immediately — content appears only when the ISR ' +
          'timer expires. Set it in the hosting environment, use the same value in the ' +
          'Sanity webhook, and redeploy.',
      );
    }

    return NextResponse.json(
      {
        ok: problems.length === 0,
        checkedAt: new Date().toISOString(),
        publishWebhookConfigured: webhookConfigured,
        liveArticleCount: live.length,
        problems,
        howToUse: [
          'Only request indexing in Google Search Console for a URL listed below.',
          'If an article you just published is missing here, it is still a DRAFT in Sanity — press Publish.',
          'Article URLs always include /blogs/. A root-level URL redirects here automatically.',
        ],
        liveArticles: live,
        sitemap: `${SITE}/sitemap.xml`,
      },
      { headers: { 'Cache-Control': 'no-store' } },
    );
  } catch (err) {
    console.error('[blog-status] Failed to query Sanity:', err);
    return NextResponse.json(
      {
        ok: false,
        publishWebhookConfigured: webhookConfigured,
        problems: ['Could not reach the Sanity API to list articles.'],
      },
      { status: 503, headers: { 'Cache-Control': 'no-store' } },
    );
  }
}

export async function POST()   { return methodNotAllowed(); }
export async function PUT()    { return methodNotAllowed(); }
export async function PATCH()  { return methodNotAllowed(); }
export async function DELETE() { return methodNotAllowed(); }
function methodNotAllowed() {
  return NextResponse.json({ error: 'Method not allowed' }, {
    status: 405,
    headers: { Allow: 'GET' },
  });
}
