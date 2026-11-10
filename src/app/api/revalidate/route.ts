import { revalidatePath, revalidateTag } from 'next/cache';
import { type NextRequest, NextResponse } from 'next/server';
import { parseBody } from 'next-sanity/webhook';

/**
 * Sanity -> website publish webhook.
 *
 * When an editor presses Publish in Sanity Studio, Sanity POSTs here and the
 * affected pages are refreshed immediately. Without this, new and edited posts
 * only appear when the ISR timer happens to expire — up to 60s for pages and a
 * full hour for the sitemap — which is why freshly published articles appeared
 * to be "missing" or 404 when the team checked them in Search Console.
 *
 * Every cached surface that can show a post is invalidated here. Missing any
 * one of them leaves the site internally inconsistent: for example, if the
 * sitemap is not revalidated, Google fetches a sitemap that does not yet list
 * the new article.
 */

/** Cache tag shared with the blog slug index in app/blogs/[slug]/page.tsx. */
const POSTS_TAG = 'posts';

export async function GET()    { return methodNotAllowed(); }
export async function PUT()    { return methodNotAllowed(); }
export async function PATCH()  { return methodNotAllowed(); }
export async function DELETE() { return methodNotAllowed(); }
function methodNotAllowed() {
  return NextResponse.json({ error: 'Method not allowed' }, {
    status: 405,
    headers: { Allow: 'POST' },
  });
}

export async function POST(req: NextRequest) {
  try {
    const webhookSecret = process.env.SANITY_REVALIDATE_SECRET;

    if (!webhookSecret) {
      // This is a deployment problem, not a request problem. Make it loud:
      // a silently misconfigured secret means every publish fails to refresh
      // the site, with no visible symptom until someone checks a URL.
      console.error(
        '[revalidate] SANITY_REVALIDATE_SECRET is not set on this deployment. ' +
          'Every Sanity publish webhook will fail and content will only refresh ' +
          'on the ISR timer. Set it in the hosting environment and redeploy.',
      );
      return NextResponse.json(
        {
          error: 'Server misconfiguration',
          detail: 'SANITY_REVALIDATE_SECRET is not configured on this deployment.',
        },
        { status: 500 },
      );
    }

    const { isValidSignature, body } = await parseBody<{
      _type: string;
      slug?: string;
    }>(req, webhookSecret);

    if (!isValidSignature) {
      console.warn('[revalidate] Rejected webhook: invalid signature.');
      return NextResponse.json(
        {
          error: 'Unauthorized request',
          detail:
            'Signature did not match. The secret in Sanity must be identical to ' +
            'SANITY_REVALIDATE_SECRET on the deployment.',
        },
        { status: 401 },
      );
    }

    if (!body?._type) {
      return NextResponse.json({ error: 'Bad Request' }, { status: 400 });
    }

    const revalidated: string[] = [];

    // 1. The cached slug index used by the blog route's fallback lookup and by
    //    the root-level slug redirect. Without this a brand-new slug stays
    //    unknown for up to an hour. `expire: 0` because correctness matters
    //    more than latency right after a publish.
    revalidateTag(POSTS_TAG, { expire: 0 });
    revalidated.push(`tag:${POSTS_TAG}`);

    // 2. Listing surfaces.
    revalidatePath('/', 'layout');
    revalidated.push('/ (layout)');

    revalidatePath('/blogs');
    revalidated.push('/blogs');

    // 3. The sitemap. Previously omitted, so Google could be handed a sitemap
    //    that did not contain the article the team had just published.
    revalidatePath('/sitemap.xml');
    revalidated.push('/sitemap.xml');

    // 4. Every blog detail page, so edits to an existing post are picked up
    //    even when the payload carries no slug.
    revalidatePath('/blogs/[slug]', 'page');
    revalidated.push('/blogs/[slug] (all)');

    // 5. The specific post, including the normalised form of its slug.
    if (body.slug) {
      const cleanSlug = body.slug.toLowerCase().trim().replace(/[\s_]+/g, '-');
      revalidatePath(`/blogs/${cleanSlug}`);
      revalidated.push(`/blogs/${cleanSlug}`);

      if (cleanSlug !== body.slug) {
        revalidatePath(`/blogs/${body.slug}`);
        revalidated.push(`/blogs/${body.slug}`);
      }
    }

    console.log(
      `[revalidate] ${body._type}${body.slug ? ` (${body.slug})` : ''} -> refreshed: ${revalidated.join(', ')}`,
    );

    return NextResponse.json({
      success: true,
      type: body._type,
      slug: body.slug ?? null,
      revalidated,
      // Handy when testing the webhook from the Sanity dashboard.
      liveUrl: body.slug
        ? `https://halatechnology.ae/blogs/${body.slug.toLowerCase().trim().replace(/[\s_]+/g, '-')}`
        : null,
    });
  } catch (err: unknown) {
    console.error('[revalidate] Internal error during revalidation:', err);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
