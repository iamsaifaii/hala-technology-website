# Publishing a blog article — team guide

Read this once. It removes the recurring "my new blog shows 404 in Search Console" problem.

---

## ⚠️ Use ONE Studio

> ## https://halatechnology.ae/studio
>
> Bookmark this. It is the only supported Studio.

An older, separate **"Hala Smart Technologies Studio" / Hala CMS Portal** also
exists on its own URL. **Do not use it.** It is deprecated because:

- it runs **Sanity v3** while this one runs **v6** — three major versions apart;
- it is deployed from a different repo that nobody maintains, so its schema
  drifts out of sync with the website's;
- its URL is a different browser origin, so it needs its own entry in Sanity's
  CORS allowlist and breaks the moment that is missed. That is exactly what
  caused the *"The structure tool crashed"* outage.

Nothing is lost by switching: the website Studio contains **every field** the old
portal had, plus three more. Both edit the **same** Sanity project and dataset
(`gmjjzklq` / `production12`), so all existing content is already there.

**Action for an admin:** delete the old portal's deployment so nobody can open it
by accident, and remove its origin from the CORS list.

---

## The 4-step process

1. **Write the article in Sanity Studio** → `https://halatechnology.ae/studio`
2. **Press Publish.** Not Save. A saved-but-unpublished article is a *draft*, and
   drafts are invisible to the website and to Google. This is the single most
   common cause of a 404.
3. **Copy the URL shown under the article title in Studio.** It looks like
   `halatechnology.ae/blogs/your-article-slug`. Do not type a URL by hand.
4. **Wait about a minute**, open that URL in a browser to confirm it loads, and
   *only then* request indexing in Google Search Console.

---

## Before requesting indexing, check this page

**<https://halatechnology.ae/api/blog-status>**

It answers, in one place:

- `publishWebhookConfigured` — is the publish pipeline wired up?
- `liveArticleCount` — how many articles are actually live
- `liveArticles[].url` — the exact URL of every live article
- `problems[]` — anything currently wrong

**Rule: if an article is not listed there, it does not exist.** Requesting
indexing for it will always fail. If something you just published is missing,
it is still a draft — go back to Studio and press Publish.

---

## URL rules

Articles live under `/blogs/`:

```
correct    https://halatechnology.ae/blogs/why-local-seo-is-essential-for-dubai-businesses
also works https://halatechnology.ae/why-local-seo-is-essential-for-dubai-businesses   (redirects to the above)
```

Root-level article URLs now redirect automatically to the `/blogs/` form, so an
old or hand-written link no longer dies with a 404. Always submit the `/blogs/`
version to Search Console — that is the canonical URL.

The slug in the URL must match the slug in Sanity **exactly**. One different
word is a different page, and it will 404.

---

## Required deployment setting

`SANITY_REVALIDATE_SECRET` must be set in the hosting environment **and** be the
identical value used by the Sanity webhook.

Generate a strong value:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Then:

1. Hosting dashboard → Environment Variables → set `SANITY_REVALIDATE_SECRET` → redeploy.
2. Sanity → **Manage** → **API** → **Webhooks** → the website webhook:
   - URL: `https://halatechnology.ae/api/revalidate`
   - Trigger on: Create, Update, Delete
   - Filter: `_type == "post"`
   - Secret: the **same** value
   - Projection (so the route knows which page to refresh):
     ```
     {_type, "slug": slug.current}
     ```

**If this secret is missing or mismatched, every publish silently fails to
refresh the site** — the article then appears only when the cache happens to
expire, which is what made publishing feel unreliable. Confirm it is correct by
opening `/api/blog-status` and checking `publishWebhookConfigured: true`.

---

## Checking the routing after a deploy

```bash
node scripts/verify-routes.mjs https://halatechnology.ae
```

Asserts that every canonical URL returns 200 with no redirect hop, that legacy
paths still redirect for old backlinks, that unknown URLs still 404, and that
root-level article URLs redirect to `/blogs/`.

---

## Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| Search Console: "Not found (404)" | The article is a draft, or the slug does not match | Check `/api/blog-status`; press Publish in Studio |
| Published, but the site still shows the old version | `SANITY_REVALIDATE_SECRET` missing or mismatched | See "Required deployment setting" above |
| Article is live but missing from the sitemap | Sitemap cache not yet refreshed | The publish webhook now refreshes it; if the webhook is broken it takes up to 1 hour |
| "Indexing request rejected" | You requested indexing for a URL that 404s | Only submit URLs listed in `/api/blog-status` |
| **"The structure tool crashed"** in Studio | The Studio's origin is not in Sanity's CORS allowlist, so it cannot load the signed-in user | Add that exact origin at <https://www.sanity.io/manage/project/gmjjzklq/api> → CORS origins, with **Allow credentials ticked** |
| Studio still crashes right after fixing CORS | The browser cached the *failed* preflight. Sanity sends `Access-Control-Max-Age: 600`, so a rejection sticks for up to 10 minutes | **Ctrl+Shift+R** (hard refresh), or open a new tab / wait 10 minutes. Not a code problem — nothing to deploy |
| Studio fonts look wrong / CSP errors in console | `/studio` CSP is missing a Sanity CDN host | Add the host to `STUDIO_CSP` in `next.config.mjs` |

---

## For developers

- Article URLs: `src/app/blogs/[slug]/page.tsx`
- Root-level redirect safety net: `src/app/[slug]/page.tsx`
- Shared cached slug index: `src/lib/blog-slugs.ts` (tag `posts`)
- Publish webhook: `src/app/api/revalidate/route.ts`
- Team diagnostics: `src/app/api/blog-status/route.ts`
- Canonical service URLs: `src/lib/routes.ts` — **always link via these**, never
  the folder paths (`/seo`, `/ppc`, …), which only exist as redirects for old
  backlinks.
