# SEO audit: before and after

December 2026. "Before" is commit `89d49fb`, "after" is this branch. Both were built and crawled on the same machine with the same script, so the figures compare like with like. Nothing has been deployed.

## Decide first

1. **Agency authorisation.** The site calls itself an "agence", as it did before and as the brief asked. [Law 19-12](https://adala.justice.gov.ma/api/uploads/2024/03/01/Conditions%20de%20travail%20et%20d'mploi%20des%20travailleuses%20et%20travail-1709304131036.pdf), article 4, reserves paid placement of household workers for authorised agencies. The owner confirmed on 27 December 2026 that Darfiamane is authorised, so the word stays. The document itself has not been seen. Still to do: enter the number and date in `company.authorisation` (`src/config.ts`). The legal notice then shows them in the three languages; until then it shows nothing.
2. **Missing business information.** See the list further down. Publishing it is the strongest trust signal still available.
3. **www.** `www.darfinamane.com` is not attached to the Vercel project.

## Results

| Metric | Before | After | How it was checked | Status |
| --- | --- | --- | --- | --- |
| Critical findings | 21 | 0 | `npm run seo:audit` | Done |
| Warnings | 100 | 1 | Same | `/ar/journal` is short: only 3 Arabic articles |
| Public pages (all indexable) | 114 | 152 | Same | Done |
| French / Arabic / English | 54 / 31 / 29 | 60 / 46 / 46 | Same | Arabic needs a native review |
| City and service pages | 36 | 60 (20 per language) | Same | Done |
| Words on those pages, median | 213 | 592 | Same | Done |
| Closest pair of city pages | 0.27 | 0.25 | Similarity of text, limit 0.5 | Distinct |
| Pages with a brand written twice in the title | 13 | 0 | Same | Done |
| Pages sharing a title | 14 | 0 | Same | Done |
| Titles or text in the wrong language | 16 findings on 9 pages | 0 | Same | Done |
| Pages without organisation and website data | 111 of 114 | 0 | Same | Done |
| Fewest internal links to a page | 1 | 3 | Same | Done |
| Automated tests | 0 | 18, all passing | `npm test` | Done |
| Page renders with overflow, clipping or console errors | Not measured | 0 of 238 | 34 pages at 7 widths, 360 to 1920 px | Done |
| Search Console impressions | 0 in 28 days | Not measurable yet | OpenSEO | After deployment |
| Field Core Web Vitals | No data | No data | Needs real visitors | After deployment |

Lighthouse figures are in [TECHNICAL-SEO.md](TECHNICAL-SEO.md). Every URL, before and after, is in [data/urls-before.csv](data/urls-before.csv) and [data/urls-after.csv](data/urls-after.csv).

## Internal readiness score

This is our own checklist, not a Google score, and it predicts no ranking.

| Area | Before | After | What is still missing |
| --- | --- | --- | --- |
| Crawling and indexing | 9 | 9.5 | www attached |
| Titles, descriptions, headings | 5 | 10 | |
| Commercial and city pages | 6 | 9.5 | Real local evidence, such as clients or photos |
| Internal links | 7 | 10 | |
| Structured data | 5 | 9.5 | Address, before LocalBusiness is possible |
| Languages | 6 | 9 | Native review of the Arabic |
| Performance (lab) | 8.5 | 9.5 | Field data |
| Forms, contact and measurement | 7 | 9.5 | Analytics must be switched on |
| Editorial content | 6 | 9 | Fee structure, legal article |
| Trust and business identity | 4 | 5 | Everything in the list below |

The average is **9.0** (9.05), or **9.5 without the last row**. The 9.5 target is therefore met on what code and content can change, and not met overall. The gap is the business information only you can provide.

## Missing business information

The first seven are blank in `src/config.ts`; fill them in there. The site hides a blank value rather than showing something invented.

- [ ] Registered company name
- [ ] Address, or confirmation that there is no public office
- [ ] Trade register number (RC) and ICE
- [ ] Placement agency authorisation: number and date (status confirmed by the owner)
- [ ] CNDP declaration or authorisation, for clients' and candidates' personal data
- [ ] Contact e-mail
- [ ] Name of the person responsible for the publication, and the host
- [ ] Opening hours
- [ ] Fee structure: how fees work, what they include, what happens if a placement fails
- [ ] Name and role of at least one adviser, with a real photo and their consent
- [ ] Client reviews, with written consent

## What was wrong, and what changed

| Problem found | Change |
| --- | --- |
| Home page H1 was only the slogan | H1 is now "Agence de personnel de maison au Maroc". The slogan keeps its size and place |
| English titles such as "The Darfiamane Standard" on French and Arabic pages | All titles and descriptions are now in one typed file, checked by tests |
| 11 Arabic and 13 English city and service pages did not exist, and many French ones were short | 60 city and service pages, each with its own text, neighbourhoods, schedule, budget advice and questions |
| Price article did not link to the page that sells the service | Every article links to its service and city, with descriptive text |
| Structured data differed from page to page | One graph with stable identifiers |
| Arabic pages shifted while loading (0.151) and loaded slowly on phones | The Arabic font is loaded first |
| Phones downloaded the desktop hero photo | Each device now loads only its own photo |
| Share previews all used one picture | One picture per profession |
| Forms could be sent twice by a fast double click | Only one request is saved, checked against a real database |
| Clicks and enquiries were not measured | Optional, cookie-free measurement, off by default |
| No check before publishing | Audit script and tests |

## What was tested

- **Forms**, on a local throwaway database: enquiry in three languages, application with a CV, empty fields, triple click, server failure with the text kept. No real request was sent.
- **WhatsApp:** all 60 messages are understood by the site's own assistant (city, service and language).
- **Keyboard:** skip link, questions, mobile menu and Escape.
- **Private areas:** redirect to sign-in, `noindex`, no cache.
- **Not tested:** a real phone, Safari and Firefox, screen readers, the live site, and the WhatsApp Business connection.

## Files changed

| Files | Purpose |
| --- | --- |
| `src/content/meta.ts` | All titles, descriptions and H1s of fixed pages, home and cities |
| `src/content/city-details/{fr,ar,en}.ts`, `cities.ts`, `city-faq.ts` | Text of the 60 city and service pages |
| `src/content/local.ts` | Labels and questions for city, services and About pages |
| `src/content/journal.ts`, `journal-fr.ts`, `journal-intl.ts`, `sources.ts` | Articles, links and sources |
| `src/content/texts.ts`, `ui.ts`, `services.ts`, `privacy.ts` | Only the page's language is sent to the browser; clearer texts; privacy wording |
| `src/lib/seo.ts` | Canonical, hreflang, share previews, structured data |
| `src/lib/domain.ts`, `public-data.ts`, `typo.ts` | Address translation, article data, French punctuation spacing |
| `src/lib/wa.ts` | Natural WhatsApp messages |
| `src/lib/track.ts`, `src/components/site/Track.tsx` | Optional measurement |
| `src/components/site/{Header,WhatsApp,parts}.tsx` | Language links, WhatsApp by context, breadcrumbs, related articles |
| `src/components/forms/*.tsx` | Double-send protection, measurement |
| `src/app/(site)/[locale]/**` | Pages use the central metadata and new sections |
| `src/app/{robots,sitemap,fonts}.ts`, `globals.css`, `public/fonts/` | Indexing rules, font loading |
| `next.config.ts` | `noindex` headers, font cache, www redirect |
| `public/og/`, `public/logo.png`, `scripts/build-og.mjs` | Share pictures and logo |
| `scripts/seo-audit.mjs`, `tests/`, `package.json` | Audit and tests, with no new dependency |
| `.env.example`, `README.md`, `docs/seo/` | Settings and documentation |
