# Puente Salud

**Bridging Language. Empowering Health.** · *Uniendo idiomas. Fortaleciendo la salud.*

Puente Salud is a bilingual (English/Spanish) public-health education platform. It addresses healthcare translation gaps, medical-terminology barriers, and unequal access to understandable health information.

> *Understanding healthcare should never be a language barrier.*

---

## Contents

- [What's included](#whats-included)
- [Technology stack](#technology-stack)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [Database setup (Supabase)](#database-setup-supabase)
- [Development commands](#development-commands)
- [Deployment (Vercel)](#deployment-vercel)
- [Project structure](#project-structure)
- [Architecture decisions](#architecture-decisions)
- [Internationalization](#internationalization)
- [Accessibility](#accessibility)
- [Content governance & contribution guidelines](#content-governance--contribution-guidelines)
- [Roadmap](#roadmap)

---

## What's included

| Section | Features |
|---|---|
| **Home** | Hero, featured categories, recent articles, live medical-dictionary preview, research statistics and chart, mission section, full footer |
| **Health Library** (`/[locale]/health-library`) | 9 bilingual sample articles (one per category); search, category and language filters (synced to the URL); featured and recent lists. Each article has a plain-language explanation, clinical definition, why it matters, myths vs. facts, a visual aid, key points, references, publication and last-reviewed dates, related terms, and related articles. |
| **Medical Dictionary** (`/[locale]/medical-dictionary`) | 48 English–Spanish terms. Real-time accent-insensitive search in either language, A–Z browsing (alphabetized by English or Spanish), and category filters. Each term has its own page with definitions in both languages, clinical context, pronunciation guidance, regional Spanish notes, related terms, articles that use the term, and sources. |
| **Healthcare Navigation** (`/[locale]/healthcare-navigation`) | 8 step-by-step guides (appointments, insurance terms, interpreters, referrals, prescriptions, questions for providers, screenings, community resources). Each guide lists its key terms and references and can be **downloaded** as a printable PDF (through the browser's print dialog) or a `.txt` handout. |
| **Public Health Research** (`/[locale]/research`) | An interactive dashboard (4 datasets with filters, hover tooltips, a data table for every chart, and population, variables, methodology and limitations for each). Three plain-language study summaries, each covering the research question, design, findings, limitations, implications, a "what this can/can't tell us" causality note, and a DOI citation. Six health-disparity topics. A prominent "correlation is not causation" explainer. |
| **Student Resources** (`/[locale]/student-resources`) | A directory of 18 listings with search, category filter, and verification filter. **Verified** listings link to the official organization; **community-submitted** listings are visibly flagged as unverified. |
| **About** | Mission, principles, the 6-stage content review process, current review status, roadmap |
| **Also** | Site-wide bilingual search (`/[locale]/search`), Sources & References index, medical disclaimer, privacy policy, accessibility statement, and localized 404/error pages |

There are no user accounts, and the site collects no personal medical information.

## Technology stack

| Layer | Choice |
|---|---|
| Framework | **Next.js 15** (App Router), **React 19**, **TypeScript** (strict) |
| Styling | **Tailwind CSS v4** with design tokens in `app/globals.css` |
| Fonts | Fraunces (editorial headings) + Source Sans 3 (body), via `next/font` |
| Charts | **Recharts** |
| Icons | **Lucide React** |
| Data | Version-controlled content in `/content` (default) **or** **Supabase / PostgreSQL** (optional, read-only through RLS) |
| Hosting | **Vercel** |
| Quality | ESLint, `tsc`, content validator, Playwright smoke test, GitHub Actions CI |

## Getting started

**Prerequisite:** Node.js 20.9 or newer (22 recommended).

```bash
git clone https://github.com/kanikamar/puentesalud1.git
```

```bash
cd puentesalud1
```

```bash
npm install
```

```bash
cp .env.example .env.local
```

```bash
npm run dev
```

Open http://localhost:3000. The site redirects to `/en` or `/es` based on your browser language.

**The site runs fully without Supabase.** With no environment variables set, it serves the content in `/content`.

## Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | No | Supabase project URL. When set along with the anon key, content is read from Supabase. |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | No | Supabase **anon** (public) key. It is safe to expose because RLS allows only reads of published rows. |
| `NEXT_PUBLIC_SITE_URL` | Recommended in production | Canonical site URL, used for `hreflang` alternates and Open Graph metadata. |

> ⚠️ **Never** put the Supabase **service-role** key in `.env.local`, in any `NEXT_PUBLIC_*` variable, or anywhere in this codebase. Use it only with the Supabase CLI or dashboard for seeding and administration. `.env*.local` files are git-ignored.

## Database setup (Supabase)

The schema lives in `supabase/migrations/`. It creates five tables (`articles`, `medical_terms`, `navigation_guides`, `research`, `resources`) with:

- bilingual columns (`title_en` / `title_es`, …) plus structured `content_en` / `content_es` JSONB
- `CHECK` constraints on slugs, categories, and URLs (HTTPS only), and on review dates (not earlier than publication)
- indexes for the published-status, category, and featured filters, plus GIN full-text indexes that are **accent-insensitive** (so `riñon` matches `Riñón`)
- `updated_at` triggers
- **Row Level Security:** the `anon` and `authenticated` roles can only `SELECT` rows where `status = 'published'`. Write grants are revoked, and only the service role (server-side tooling) can write.

The migration and seed were tested against PostgreSQL 16: the seed applies idempotently, drafts are hidden from `anon`, and writes from `anon` are denied.

### Steps

1. Create a project at [supabase.com](https://supabase.com) and install the [Supabase CLI](https://supabase.com/docs/guides/cli).
2. Link and apply the migrations:

   ```bash
   supabase link --project-ref <your-project-ref>
   ```

   ```bash
   supabase db push
   ```

3. Generate the seed SQL from the versioned content, then load it:

   ```bash
   npm run db:seed-sql
   ```

   ```bash
   psql "$DATABASE_URL" -f supabase/seed.sql
   ```

   (For local development, `supabase db reset` applies the migrations and `supabase/seed.sql` together.)

4. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` to `.env.local` (or to Vercel), then rebuild.

If a Supabase request fails, the data layer (`lib/data/index.ts`) logs the error and falls back to local content, so the site never shows a blank page. The research **datasets** are deliberately kept in version control only, so every change to a statistic goes through code review.

## Development commands

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build (pre-renders every page in both languages) |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript type check |
| `npm run validate:content` | Content integrity checks (see below) |
| `npm run db:seed-sql` | Regenerate `supabase/seed.sql` from `/content` |
| `npm run check:links` | Check that every external reference URL still resolves (needs internet access) |
| `npm run test:e2e -- http://localhost:3000` | Playwright smoke test (34 checks) against a running server. Set `SHOTS_DIR=…` to also save screenshots. |

`validate:content` fails on duplicate slugs, missing English or Spanish text, mismatched en/es list lengths, broken term cross-references, missing or non-HTTPS references, out-of-range statistics, and lossy database mapping (it round-trips every record through the Supabase row mappers).

## Deployment (Vercel)

1. Import the GitHub repository in Vercel. The framework (Next.js) is detected automatically.
2. Under **Settings → Environment Variables**, set `NEXT_PUBLIC_SITE_URL` (for example `https://puentesalud.org`) and, optionally, the two Supabase variables.
3. Deploy. Every page is statically pre-rendered; only `/[locale]/search` and the language-detection middleware run on demand.

GitHub Actions (`.github/workflows/ci.yml`) runs the type check, lint, content validation, and build on every pull request.

## Project structure

```
app/
  layout.tsx, not-found.tsx       # pass-through root + global 404
  globals.css                     # Tailwind v4 theme tokens & utilities
  [locale]/
    layout.tsx                    # <html lang>, fonts, header/footer, i18n provider
    page.tsx                      # Home
    health-library/ [slug]/
    medical-dictionary/ [slug]/
    healthcare-navigation/ [slug]/
    research/ [slug]/
    student-resources/
    about/  sources/  search/  policies/[slug]/
    not-found.tsx  error.tsx  [...rest]/
components/
  layout/ navigation/ homepage/ articles/ dictionary/ charts/
  search/ resources/ navigation-guides/ illustrations/ shared/
content/                          # ALL educational content (bilingual, typed)
  articles/  dictionary/  guides/  research/  resources/
  references.ts                   # shared registry of cited sources
  policies.ts  helpers.ts
lib/
  translations/                   # locale config + UI dictionaries (en.ts, es.ts)
  data/                           # data-access layer (local ↔ Supabase)
  supabase/                       # read-only client + row mappers
  search/                         # accent-insensitive bilingual search
  utils/  navigation.ts
types/content.ts                  # content model
supabase/migrations/  supabase/seed.sql
scripts/                          # validate-content, generate-seed, check-links
tests/smoke.mjs                   # Playwright end-to-end smoke test
middleware.ts                     # locale detection & redirect
```

## Architecture decisions

- **Content as typed code first, database second.** The MVP ships with content in `/content` as TypeScript, so every medical claim goes through Git review and the type checker. Supabase is an optional, drop-in source behind `lib/data`. UI components never import content directly, so switching sources touches no UI.
- **Static by default.** All content pages use `generateStaticParams` with `dynamicParams = false`. Pages are fast and cheap to serve, and unknown slugs return real HTTP 404s.
- **Filters live in the URL.** Library, dictionary, and resource filters are written to the query string (`?category=nutrition`). Filtered views can be shared and bookmarked, and the language switcher carries them across languages.
- **Search runs in both languages.** A Spanish query finds results on the English site and vice versa. Matching folds accents and `ñ`, so people typing on English keyboards still find what they need.
- **One hue per chart.** Charts are single-series (magnitude by group, or a trend), so they need no legend. Bars are direct-labeled. Each chart has a hover tooltip and an equivalent data table, and is hidden from screen readers in favor of that table.
- **No tracking, no accounts.** The only cookie is `NEXT_LOCALE`, which stores the language choice.

## Internationalization

- `lib/translations/config.ts` is the single list of locales.
- `lib/translations/en.ts` and `es.ts` hold every UI string. `es.ts` is typed against `en.ts`, so a missing Spanish key is a compile error.
- Content uses `LocalizedText = Record<Locale, string>`. The `L(en, es)` and `LL([...], [...])` helpers build localized values, and `LL` throws if the lists differ in length.
- `middleware.ts` redirects `/…` to `/en/…` or `/es/…`, using the saved cookie first, then the browser's `Accept-Language`.
- The **EN | ES** switcher swaps only the locale segment of the URL, keeping the page, query string, and hash.

**Adding a language** (for example Portuguese): add `"pt"` to `locales` and `localeLabels`, create `pt.ts` typed as `UIDictionary`, and register it in `lib/translations/index.ts`. TypeScript then flags every content field that needs a `pt` value. `pickLocale` falls back to English while translations are in progress.

## Accessibility

The site targets WCAG 2.2 AA:

- **Structure and language:** semantic landmarks, a skip link, one `h1` per page, and `lang` attributes on mixed-language text so screen readers switch pronunciation.
- **Keyboard and focus:** a visible 3px focus ring, keyboard-operable menus and filters, an Escape-to-close mobile menu, and minimum target sizes of 44px.
- **Color contrast:** verified ratios are teal on cream 7.1:1, white on teal 7.8:1, body text 12:1, and muted text 5.4:1. Sage is used only for surfaces, never for body text.
- **Reading and motion:** a 17px base font, plain-language copy, and support for `prefers-reduced-motion`.
- **Text alternatives:** every chart has a data table, and every illustration has alt text.

## Content governance & contribution guidelines

Reliability is the product, so these rules are non-negotiable:

1. **Use authoritative sources only:** CDC, NIH (and its institutes), MedlinePlus, WHO, FDA, HHS, AHRQ, USPSTF, USDA, the Census Bureau, and peer-reviewed journals.
2. **Never invent statistics or citations.** Every factual claim must trace to a reference listed on the same item. Add sources to `content/references.ts` and reuse them.
3. **Write in plain language.** Use short sentences, define medical terms, and give practical next steps. Content educates; it **never** diagnoses or recommends individual treatment.
4. **Write Spanish alongside English, not as a machine translation.** Use neutral U.S./Latin American Spanish with "usted," and record regional variants in the dictionary's `regionalNotes`.
5. **Date and label everything.** Set `publishedAt`, `lastReviewedAt`, and `reviewStatus`. New content starts as `"sample-pending-review"`, and the UI shows that label.
6. **Get two-person sign-off for data.** Dataset values (`content/research/datasets.ts`) are transcribed only from the cited publication. A second person must check every value against the source before changing `dataStatus` to `"verified"`.
7. **Describe correlation honestly.** Describe observational findings as associations, and give every study summary a `causalityNote`.

### Review workflow

`draft → medical review (licensed clinician) → linguistic review (qualified medical translator) → published → re-review at least yearly or when guidelines change`

When a reviewer signs off, update `reviewStatus` to `"medically-reviewed"` or `"fully-reviewed"` and set `lastReviewedAt`.

### Adding content

- **Article:** copy a file in `content/articles/`, edit it, and register it in `content/articles/index.ts`.
- **Dictionary term:** add an entry to `content/dictionary/terms-*.ts`. `relatedTerms` must reference existing slugs.
- **Guide, research summary, or resource:** edit the matching file in `content/`.
- Then run `npm run validate:content && npm run build`, and open a pull request describing your sources.

### Current status

**All educational content in this release is sample content, labeled as pending medical and linguistic review.** It was written from the cited sources, but no clinician or medical linguist has reviewed it yet. The dashboard statistics were transcribed from NCHS Data Briefs 360 and 364 and from USDA ERS food-security reports. They are marked as pending second-person verification. Run `npm run check:links` from a machine with internet access during the first review.

## Roadmap

- **V1 (this release):** homepage, EN/ES switching, health library, medical dictionary, navigation guides, About, responsive design. The research dashboard and student resources from V2 are also included.
- **V2:** more articles and datasets, more downloadable materials, and completed clinical and linguistic review of all content.
- **V3:** community partnerships and moderated submissions, a CMS (for example Supabase Studio or a headless CMS on top of the existing schema), more languages, and evaluation of educational effectiveness.

---

*Puente Salud provides general health education. It does not replace advice from a qualified healthcare professional. In an emergency, call 911.*
