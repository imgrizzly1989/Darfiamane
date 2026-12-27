# Technical SEO reference

## Commands

| Command | What it checks |
| --- | --- |
| `npm run build && npm run seo:audit` | Starts the built site, crawls every page and reads the HTML Google receives. Fails if there is a critical finding |
| `npm run seo:audit -- --base https://darfinamane.com` | The same checks on the live site |
| `npm run seo:audit -- --info` | Also shows accepted exceptions |
| `npm test` | 18 tests: titles, descriptions, hreflang, translations of addresses, article links, WhatsApp messages, analytics privacy, JSON-LD escaping |
| `npm run typecheck` | Types |

The project has no ESLint configuration, so there is no lint step. None was added, to avoid new dependencies.

**What the audit treats as critical:** an internal link or sitemap entry that answers an error, an unknown address that does not answer 404, a missing title or description, a brand written twice in a title, a canonical or hreflang mistake, a wrong language or text direction, a page nobody links to, a private page that is reachable or listed, a sitemap mismatch, an image without an `alt` attribute, placeholder text, and invalid JSON-LD, including FAQ markup that differs from the visible questions.

**What it treats as a warning:** lengths, duplicate titles or descriptions, short text, city pages that resemble each other too much, vague link text and links through a redirect.

**Accepted exceptions:** short text on contact, legal notice, enquiry, consultation and partner pages. They are forms or legal information. One warning remains visible on purpose: `/ar/journal` is short because only three Arabic articles exist.

## Addresses and indexing

| Address | Behaviour |
| --- | --- |
| `/` | 307 to `/fr` |
| `/fr/…/` with a final slash | 308 to the same address without it |
| `www.darfinamane.com` | 308 to `darfinamane.com`, **once the owner attaches www to the Vercel project** |
| `/fr/recherche?ville=…&service=…` | 200, form prefilled, canonical to `/fr/recherche` |
| Unknown city, service or article | Real 404 with `noindex` |
| `/operations`, `/espace` | 307 to sign-in, `noindex`, no cache, blocked in robots.txt |
| `/connexion`, `/acces/…` | 200 with `noindex`. Not blocked in robots.txt, because [Google must be able to read a page to see its noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing) |
| `/api/…` | `noindex`, blocked in robots.txt |

`sitemap.xml` lists the 152 public pages with their language versions. Only articles carry a modification date, taken from the article itself, so a deployment never changes it.

An address without a language, such as `/de`, still redirects to `/fr/de` and then gives a 404. This existed before, affects no linked page and was left alone.

## Structured data inventory

One graph per page. Each entity has a stable `@id` on the main domain.

| Type | Pages before | Pages after | Where |
| --- | --- | --- | --- |
| Organization | 18 | 152 | Every page |
| WebSite | 3 | 152 | Every page. No search action, since the site has no search |
| WebPage (or About, Contact, Collection) | 0 | 152 | Every page |
| BreadcrumbList | 74 | 98 | Only where breadcrumbs are visible |
| Service | 51 | 87 | Services, cities, city and service pages |
| FAQPage | 29 | 93 | Only questions shown on the page |
| Article | 11 | 23 | Every article |

Not used, on purpose:

- **LocalBusiness:** [Google requires an address](https://developers.google.com/search/docs/appearance/structured-data/local-business), and none is confirmed.
- **AggregateRating and Review:** no verified reviews exist.
- **JobPosting:** the careers page is an open application, not a real vacancy.

**FAQ markup brings no special display.** [Google removed FAQ rich results in May 2026](https://developers.google.com/search/updates#faq-deprecation). The visible questions are there for families. The markup is valid and harmless, but do not expect anything from it in Google.

## Lab performance

Lighthouse 13.9, median of at least three runs per page, both builds on the same machine. This is a laboratory measure. INP can only be measured with real visitors, so the table shows blocking time (TBT) instead and nothing here claims an INP result.

Best practices and SEO score 100 on every page, before and after.

**Mobile** (before → after)

| Page | Performance | Accessibility | LCP, ms | CLS | TBT, ms |
| --- | --- | --- | --- | --- | --- |
| `/ar` | 87 → 98 | 100 → 100 | 2608 → 1809 | 0.151 → 0.000 | 218 → 129 |
| `/en` | 96 → 99 | 100 → 100 | 2593 → 909 | 0.000 → 0.000 | 123 → 129 |
| `/fr` | 97 → 99 | 100 → 100 | 918 → 917 | 0.000 → 0.000 | 202 → 136 |
| `/fr/casablanca` | 100 → 99 | 100 → 100 | 759 → 758 | 0.000 → 0.000 | 83 → 112 |
| `/fr/casablanca/femme-de-menage` | 99 → 98 | 100 → 100 | 1434 → 1435 | 0.000 → 0.000 | 147 → 112 |
| `/fr/contact` | 100 → 100 | 100 → 100 | 758 → 757 | 0.000 → 0.000 | 79 → 90 |
| `/fr/journal/tarif-femme-de-menage-casablanca` | 100 → 98 | 100 → 100 | 758 → 758 | 0.000 → 0.000 | 86 → 163 |
| `/fr/privilege` | 99 → 99 | 100 → 100 | 2092 → 2013 | 0.000 → 0.000 | 82 → 86 |
| `/fr/recherche` | 100 → 99 | 100 → 100 | 758 → 757 | 0.000 → 0.000 | 89 → 136 |
| `/fr/services/nounou` | 99 → 99 | 100 → 100 | 909 → 910 | 0.000 → 0.000 | 93 → 113 |

**Desktop** (before → after)

| Page | Performance | Accessibility | LCP, ms | CLS | TBT, ms |
| --- | --- | --- | --- | --- | --- |
| `/ar` | 100 → 100 | 100 → 100 | 451 → 448 | 0.009 → 0.000 | 1 → 5 |
| `/en` | 100 → 100 | 100 → 100 | 449 → 447 | 0.000 → 0.000 | 2 → 1 |
| `/fr` | 100 → 100 | 100 → 100 | 623 → 447 | 0.000 → 0.000 | 2 → 3 |
| `/fr/casablanca` | 100 → 100 | 96 → 100 | 207 → 205 | 0.000 → 0.000 | 1 → 3 |
| `/fr/casablanca/femme-de-menage` | 100 → 100 | 97 → 100 | 347 → 346 | 0.000 → 0.000 | 12 → 18 |
| `/fr/contact` | 100 → 100 | 96 → 100 | 207 → 205 | 0.000 → 0.000 | 2 → 6 |
| `/fr/journal/tarif-femme-de-menage-casablanca` | 100 → 100 | 96 → 100 | 206 → 206 | 0.000 → 0.000 | 3 → 4 |
| `/fr/privilege` | 100 → 100 | 100 → 100 | 207 → 204 | 0.000 → 0.000 | 26 → 27 |
| `/fr/recherche` | 100 → 100 | 100 → 100 | 207 → 205 | 0.000 → 0.000 | 21 → 2 |
| `/fr/services/nounou` | 100 → 100 | 97 → 100 | 513 → 347 | 0.000 → 0.000 | 12 → 24 |

The clearest gain is the Arabic home page on mobile. `/fr/contact` and `/fr/privilege` on mobile were measured again, five times on each build in alternation, because other work had disturbed the first series; the table shows that second series. The article page shows more blocking time, yet its main script task lasts as long in both builds (about 205 ms). Lighthouse simulates a slow phone and sometimes counts more of that same task. The other small gaps are of the same size as the variation between two runs.

## Analytics

Nothing loads and nothing is sent until `NEXT_PUBLIC_ANALYTICS_SRC` is set. To turn it on:

1. In Vercel, open the project, then Analytics, and choose Enable.
2. Copy the path of the script Vercel shows, such as `/<path>/script.js`, into `NEXT_PUBLIC_ANALYTICS_SRC` (Production).
3. Redeploy. The privacy page changes its wording by itself.

Page views work on every plan. **The events below need [Vercel Pro](https://vercel.com/docs/analytics/limits-and-pricing).**

| Event | When |
| --- | --- |
| `whatsapp_click`, `phone_click`, `language_changed` | A visitor uses the link. One event per click |
| `service_selected`, `city_selected` | A choice in the enquiry form |
| `customer_form_start`, `_submit`, `_success`, `_error` | Success is sent only after the server has saved the request, never on the click |
| `candidate_form_start`, `_submit`, `_success`, `_error` | Same for applications |
| `partner_form_success` | Partner enquiry saved |

Dimensions: service, city, language, page, landing page, button position, form and error type. A fixed list of allowed values lives in `src/lib/track.ts`. Anything else is dropped, so a name, number or message cannot leave by mistake. Address parameters are removed too. No cookie is set.

## Deployment checklist

Before:

- [ ] `npm ci`, `npm run typecheck`, `npm test`, `npm run build`, `npm run seo:audit`
- [ ] Open the Vercel preview on a phone in French and Arabic
- [ ] Owner has read the "Decide first" section of `SEO-AUDIT.md`
- [ ] Note the current production deployment, for a rollback

There is no database change in this work.

After:

- [ ] `npm run seo:audit -- --base https://darfinamane.com`
- [ ] `/robots.txt` and `/sitemap.xml` answer 200
- [ ] `/operations` still asks you to sign in
- [ ] One WhatsApp button and the phone link work on a real phone
- [ ] Send one enquiry yourself, check it reaches Operations, then remove it
- [ ] Submit the sitemap in Search Console
- [ ] Test `/fr/casablanca/femme-de-menage` in the [Rich Results Test](https://search.google.com/test/rich-results)

## Rollback

1. In Vercel, open Deployments, choose the previous production deployment, then Instant Rollback.
2. In Git, revert the merge commit.

Effects to know about: the 38 new addresses would answer 404 again, and Google would drop them over time. No old address was removed or renamed, so nothing else breaks and no data is lost.
