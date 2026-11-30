# localcommercialroofing.org (LCO)

Commercial roofing education site for facility managers, property managers, and building
owners. Part of the Turner roofing ecosystem; the property spec lives in
`claude-local-commercial-roofing.md` one directory up, and PROGRESS.md in this repo tracks
build state. Design system documented in DESIGN.md.

## Stack

Next.js 15 (App Router, static export, trailing slashes) + TypeScript + Tailwind v4 + MDX
(gray-matter + @mdx-js/mdx evaluate at build) + vitest. Zero runtime cost: the only network
write anywhere is the assessment form's client-side POST to a GHL webhook, env-gated behind
`NEXT_PUBLIC_GHL_WEBHOOK_URL`.

## Commands

- `npm run dev` dev server
- `npm run build` static export to `out/` (prebuild runs the style check + IndexNow key file)
- `npm test` vitest: calculator math, decision tree JSON, system data, content contract
- `npm run check:style` em/en dash ban across the repo
- `npm run verify` style + test + lint + build
- `npm run og` regenerate `public/og-default.png`

## Content contracts (for content agents)

Full frontmatter contract: header comment in `lib/content.ts` (enforced by
`lib/content.test.ts`). Collections:

- `content/blog/<slug>.mdx` articles, `content/guides/<slug>.mdx` decision guides.
  Frontmatter: `title`, `description` (110 to 180 chars), `date`, optional `updated`,
  `author: james-turner`, `category` (see `lib/taxonomy.ts`), `faq` (3+), optional
  `placeholder: true`. Body: question H2s with 40 to 60 word answer-first paragraphs, 2+
  quotable atoms, real markdown tables for comparisons, 3+ internal links, 900+ words
  (placeholders 250+), no em dashes, no H1 (template owns it).
- `content/systems/<slug>.mdx` long-form body per system; slug must match
  `lib/systems.ts` SYSTEM_SLUGS. Structured data lives in `data/systems/<slug>.json`
  (layers format documented in `lib/systems.ts`).
- `content/drafts/<slug>.mdx` pipeline drafts, never rendered, must contain a
  `[JAMES: ...]` marker. James moves reviewed drafts into blog/ or guides/.

New MDX files auto-appear in index pages, home latest, sitemap.xml, and llms.txt. No code
changes needed to publish content.

## Tool page pattern

See `app/tools/flat-roof-cost-estimator/page.tsx` (pattern comment at top): WebApplication
JSON-LD + client tool component (math in `lib/calculators/`, unit-tested) + disclaimer +
800 word explainer + FAQPage schema + assessment CTA below the result. Register new tools
in `lib/tools.ts` to appear in nav surfaces automatically.

## Deploy notes (James)

Not deployed yet; deployment is a separate authorization. Before launch: set env vars from
`.env.example` in Vercel, run Rich Results test on a system page and a tool page, verify a
test lead lands in GHL with UTM attribution, submit sitemap to GSC and Bing Webmaster Tools.
