# PROGRESS.md (single source of truth for build state)

Property: **localcommercialroofing.org** (LCO). Site name: **Local Commercial Roofing**.
UTM source: `localcommercialroofing`. All in `lib/site.ts`, changeable in one place.

Verification gates before any box is checked: `npm run build` succeeds with static export,
all unit tests pass, lint clean, `npm run check:style` clean.

NEXT STEP: everything buildable without James is done. James: cost-range + tool math
sign-off (FLAGGED items 1), review 5 drafts in content/drafts/ (FLAGGED item 11), provide
GHL webhook + analytics IDs, authorize deploy. Build side after that: n8n pipeline clone,
Phase 3 wiring.

## Phase 0: Scaffold + design (this session)

- [x] Design pass per frontend-design skill, documented in DESIGN.md (2026-07-03: tokens, Barlow Semi Condensed / Public Sans / Spline Sans Mono, spec-sheet direction, self-critique recorded)
- [x] Next.js 15 + TS + Tailwind v4 scaffold, static export, trailing slashes (2026-07-03)
- [x] MDX pipeline: gray-matter + @mdx-js evaluate at build; collections blog/guides/systems/drafts (2026-07-03)
- [x] Signature CrossSection SVG component, parameterized by data/systems/<slug>.json layers format + LayerSchedule table (2026-07-03)
- [x] 7 system data files + 7 system pages render with cross-section, layer schedule, datasheet, MDX body (2026-07-03, bodies are marked placeholders for Phase 1)
- [x] All routes live: home, /systems/ + 7, /guides/ (+1 placeholder guide), /blog/ (+1 placeholder post), /tools/ + 3 tools, /request-assessment/, /about/ (ownership disclosed), /contact/, /privacy/, /terms/, /disclaimer/, 404 (2026-07-03)
- [x] Tools: flat roof cost estimator, lifecycle budget calculator, repair/restore/replace decision tree; math in lib/calculators with unit tests; tool pages follow Manual pattern (tool + 800 words + FAQPage + CTA below result) (2026-07-03)
- [x] Assessment form: client-side POST to GHL webhook, env-gated, UTM + context capture, disabled preview state when unset (2026-07-03)
- [x] robots.ts explicitly allows GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-User, PerplexityBot, Google-Extended, Bingbot; sitemap.xml at build; llms.txt route generated from registries (2026-07-03)
- [x] IndexNow key file generation, env-gated (scripts/generate-indexnow.mjs in prebuild) (2026-07-03)
- [x] Style check (em/en dash ban) wired into prebuild; .env.example; .gitignore (2026-07-03)
- [x] Schema: WebSite + Organization + Person sitewide, Article on system/guide/blog pages, WebApplication + FAQPage on tools, BreadcrumbList everywhere (2026-07-03)
- [x] Content QA tests: frontmatter contract, internal links, answer-first structure gates, drafts marker rule (2026-07-03)
- [x] og-default.png generated (2026-07-03, scripts/generate-og.mjs)
- [x] npm run verify passes: style + 105 tests + lint + static export build (2026-07-03)
- [x] Dev server AND served static export render home, /systems/tpo/, /tools/flat-roof-cost-estimator/ (2026-07-03, screenshot-checked; cross-section label spacing and title block fixed from the visual pass)
- [x] git initialized, work committed (2026-07-03; never pushed, no deploy)

## Phase 1: Tools + 7 system guides

- [x] Rewrite 7 system MDX bodies as full guides (900+ words, remove placeholder flag; contract in lib/content.ts) (2026-07-03: all 7 pass the QA contract; each has answer-first H2s, a comparison table, named rules, FAQ frontmatter, 3+ internal links; numbers match data/systems/*.json)
- [ ] James reviews cost ranges in lib/calculators/*.ts and data/systems/*.json
- [x] Lighthouse mobile >= 95 on home, one system page, one tool page (2026-07-03: gzip-served static export, home 98/100/100/100, /systems/tpo/ 98/100/100/100, /tools/flat-roof-cost-estimator/ 98/100/100/100 after contrast fix in components/tools/ui.tsx; earlier uncompressed python http.server run scored 86 and is not representative of Vercel)
- [ ] Tool math sign-off (James). Explainers checked 2026-07-03: 891 to 1151 words in main content per tool page, not thin

## Phase 2: Blog + pipeline

- [ ] Clone Manual n8n blog pipeline, LCO calendar tab (seed 15 topics in property spec) (blocked: James's n8n instance)
- [x] First 5 drafts in /content/drafts/ with [JAMES: ...] markers (2026-07-03: seeds 1, 2, 3, 4, 7 from the property spec; each passes the full publish contract even after markers are stripped, so James can promote by moving the file and deleting markers, nothing else needed)
- [ ] Publish cadence 4/mo after James pass

## Phase 3: Assessment flow + launch readiness

- [ ] GHL webhook configured (NEXT_PUBLIC_GHL_WEBHOOK_URL), test lead verified in GHL with UTM attribution
- [ ] GA4 + GSC + Bing Webmaster verification; sitemap submitted; INDEXNOW_KEY set
- [ ] Legal pages reviewed
- [x] Deploy (2026-07-03, James authorized: Vercel project kynex/localcommercialroofing, production Ready. Domains localcommercialroofing.org + www attached; NOT publicly reachable until James adds the DNS records, FLAGGED item 12)

## FLAGGED FOR JAMES

1. [JAMES DECIDES] Cost ranges sign-off before launch: `lib/calculators/flatRoofCost.ts` (BASE_RECOVER, TEAR_OFF_ADDER, INSULATION_ADDERS, SIZE_FACTORS), `lib/calculators/lifecycleBudget.ts` (SERVICE_LIFE, REPLACEMENT_COST, RESTORE_COST, PM_BUDGET), `data/systems/*.json` installedCostPerSqFt, and outcome budget notes in `data/repair-restore-replace.json`. All are wide 2026 planning ranges pending your review.
2. [JAMES DECIDES] Lead routing: where assessment leads go inside GHL (commercial pipeline, JV partner, or sale). Form posts building type, size, system, issue, timeline, contact, UTM, and page context.
3. [JAMES PROVIDES] GHL inbound webhook URL for the assessment form (NEXT_PUBLIC_GHL_WEBHOOK_URL). Form is in disabled preview mode until set.
4. [JAMES PROVIDES] GA4 property ID and GSC verification token for this domain.
5. [JAMES PROVIDES] Real commercial roof photos over time (site uses styled SVG diagrams until then; no AI photos of real work per ecosystem rule).
6. [JAMES DECIDES] Confirm hello@localcommercialroofing.org mailbox exists (used on /contact/, /privacy/, /terms/, /disclaimer/).
7. [JAMES DECIDES] Display ads stay off at launch per spec; the gate for any future ads is yours, and never near the assessment CTA.
8. [JAMES DECIDES] Consent banner: site currently ships GA4 (env-gated) with no cookie banner, standard for US B2B. Confirm you are comfortable or we add a lightweight notice.
9. [JAMES DECIDES] LCO -> LCR commercial category link: gated until both properties are live (per master orchestration). Nothing built yet on purpose.
10. [JAMES PROVIDES] sameAs profile URLs for the Person schema (currently only bestroofingnow.com, in lib/site.ts AUTHOR.sameAs).
11. [JAMES REVIEWS] 5 pipeline drafts in content/drafts/ (tpo-vs-epdm-vs-pvc, commercial-roof-cost-2026, commercial-vs-residential-roof-insurance-claims, hail-damage-commercial-membrane-roofs, commercial-roof-maintenance-schedule). Each has inline [JAMES: ...] markers at the spots needing your judgment; the insurance claims draft needs your hardest pass. To publish: move to content/blog/, delete the markers, done.
12. [JAMES PROVIDES] DNS at Porkbun for localcommercialroofing.org (site deployed but unreachable until then): delete any parking/forwarding records, add A record host @ answer 76.76.21.21, add A record host www answer 76.76.21.21, leave MX/TXT untouched. Both hostnames already attached to the Vercel project; SSL is automatic after propagation.

## Session log

- 2026-07-03: Phase 0 complete. Design pass (DESIGN.md), full scaffold, all routes, 3 working tools with tested math, 7 system pages with cross-section signature component, SEO/AEO plumbing (robots AI-bot allows, sitemap, llms.txt, IndexNow stub, schema), content contracts + QA tests, initial commits. Not deployed.
- 2026-07-03 (deploy): James authorized deploys. Vercel project kynex/localcommercialroofing created and production deployed (Ready). localcommercialroofing.org + www attached, pending James's Porkbun DNS records (FLAGGED item 12). Deployment URL is behind Vercel team SSO, so the site is public only via the custom domain once DNS lands.
- 2026-07-03 (second session): Phase 1 build side complete. All 7 system guides expanded to full 900+ word guides and placeholder flags removed; FAQ frontmatter added to all systems. Lighthouse mobile gate passed on all 3 template types (98 perf, 100 a11y/bp/seo) with one contrast fix. Tool explainers confirmed not thin. Remaining Phase 1 items are James sign-offs only. Phase 2 drafts also done: 5 drafts (seeds 1, 2, 3, 4, 7) in content/drafts/ with [JAMES: ...] markers, each publish-ready net of markers. Build side is now fully blocked on James items (sign-offs, n8n, GHL, analytics, deploy authorization).
