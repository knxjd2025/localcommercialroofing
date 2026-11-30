// Tool page pattern (all LCO tools follow it):
// 1. WebApplication JSON-LD  2. the tool component  3. disclaimer
// 4. 800+ word explainer with question H2s and answer-first paragraphs
// 5. FAQPage schema via FaqSection  6. assessment CTA below the result
// (inside the tool) and related tools/content in the sidebar.

import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import FaqSection from '@/components/FaqSection';
import JsonLd from '@/components/JsonLd';
import RelatedPosts from '@/components/RelatedPosts';
import FlatRoofCostEstimator from '@/components/tools/FlatRoofCostEstimator';
import { Explainer, RelatedTools, ToolDisclaimer, ToolHeader } from '@/components/ToolShell';
import { webApplicationSchema } from '@/lib/schema';

const TITLE = 'Flat Roof Cost Estimator: commercial pricing per sq ft (2026)';
const DESCRIPTION =
  'Estimate commercial flat roof cost by system, size, tear-off vs recover, and insulation. Transparent per sq ft math, no contact info required.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/tools/flat-roof-cost-estimator/' },
};

const FAQS = [
  {
    q: 'How much does a commercial flat roof cost per square foot in 2026?',
    a: 'Most single ply replacements (TPO, EPDM, PVC) land between $6.50 and $13.50 per square foot installed, including tear-off and code-required insulation. Standing seam metal runs $10 to $18. Small roofs price higher per foot; large simple roofs price lower. Run the estimator with your numbers for a range that fits your building.',
  },
  {
    q: 'Why do commercial roofs cost so much more than residential?',
    a: 'You are buying an engineered assembly, not shingles: insulation to current energy code, cover boards, tapered drainage, terminations, and details around every rooftop unit. Add prevailing safety requirements, larger crews, and warranties with manufacturer inspections, and the unit economics are a different industry from houses.',
  },
  {
    q: 'Is a recover (overlay) really that much cheaper than a tear-off?',
    a: 'Typically $1.00 to $2.50 per square foot cheaper, because demolition and disposal disappear. But code allows a maximum of two roofs, and a recover is only sound over dry insulation. A moisture survey first is non-negotiable; covering wet insulation buries a problem that comes back with interest.',
  },
  {
    q: 'What makes the price land at the top of the range?',
    a: 'Detail density more than anything: dozens of curbs, pipes, and penetrations multiply labor. After that, thick or tapered insulation packages, difficult access or occupied-building staging, deck repairs discovered at tear-off, and premium membranes or warranty tiers push toward the high end.',
  },
  {
    q: 'Does this estimator send my information anywhere?',
    a: 'No. It runs entirely in your browser with numbers you type in, and nothing is transmitted. If you want the range verified against your actual roof, the assessment request after the result is a separate, clearly labeled step.',
  },
];

export default function Page() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <JsonLd
        data={webApplicationSchema({
          name: 'Flat Roof Cost Estimator',
          description: DESCRIPTION,
          path: '/tools/flat-roof-cost-estimator/',
        })}
      />
      <Breadcrumbs items={[{ name: 'Tools', path: '/tools/' }, { name: 'Flat Roof Cost Estimator' }]} />
      <ToolHeader
        title="Flat Roof Cost Estimator"
        dek="A commercial budgeting range from your roof size, system, scope, and insulation. Transparent math you can reproduce by hand, and no contact info to see it."
      />
      <FlatRoofCostEstimator />
      <ToolDisclaimer />

      <div className="grid gap-12 lg:grid-cols-[1fr_320px]">
        <div>
          <Explainer>
            <h2>How this estimator works</h2>
            <p>
              The estimate is simple math on visible numbers, on purpose. Each system carries a
              base installed range per square foot for a recover: membrane, cover board, adhesives
              or fasteners, and standard details. Tear-off adds $1.00 to $2.50 per square foot for
              demolition and disposal. New insulation adds a range by target R-value. A size
              factor adjusts the total: below 10,000 square feet mobilization spreads over fewer
              squares (+15 percent), above 50,000 the job bids tighter (-8 percent). Multiply by
              your area and you get the same numbers this page shows. An estimate you can
              reproduce is an estimate you can defend in a budget meeting.
            </p>

            <h2>What actually drives commercial roof pricing?</h2>
            <p>
              Five things set most of the price: system choice, scope (tear-off versus recover),
              insulation package, detail density, and access. Size matters, but less than owners
              expect, because the per-square-foot rate already assumes commercial scale. The
              expensive surprises hide in the details and the deck, which is why real bids follow
              a roof walk, a core cut, and usually a moisture survey.
            </p>
            <ul>
              <li>
                <strong>System choice sets the tier.</strong> EPDM and TPO anchor the value end,
                PVC carries a chemical-resistance premium, and standing seam metal is a different
                cost class with a different lifespan. The <Link href="/systems/">system sheets</Link>{' '}
                compare all seven families with the same datasheet format.
              </li>
              <li>
                <strong>Tear-off is labor plus landfill.</strong> Demolition, dumpsters, and
                tipping fees are real money, but tearing off also exposes the deck, and deck
                repairs are the most common change order in commercial roofing. Budget emotionally
                for some steel or wood repair on any roof past 20 years.
              </li>
              <li>
                <strong>Insulation is code, not preference.</strong> Most jurisdictions now
                require R-25 to R-30 above deck on replacement. If a bid looks suspiciously cheap,
                check whether it quietly reuses insulation the code says must be upgraded.
              </li>
              <li>
                <strong>Details multiply labor.</strong> A clean 40,000 square foot warehouse
                roof with six penetrations installs fast. A 15,000 square foot restaurant roof
                with two dozen curbs, grease exhaust, and gas lines does not. Same membrane, very
                different bid.
              </li>
            </ul>

            <h2>How should you use this range against real proposals?</h2>
            <p>
              Get the range first, then collect two or three proposals with identical scope. A bid
              inside the range is normal. A bid far below the bottom usually left something out:
              thin insulation, no tear-off, material-only warranty, or an exclusion list doing
              heavy lifting. A bid far above the top needs a reason you can point at, like
              extensive tapered insulation, structural deck work, or premium warranty terms. The
              range does not tell you who to hire; it forces every conversation into specifics,
              which is where good contractors win anyway. Our guide on{' '}
              <Link href="/guides/">reading commercial proposals</Link> goes line by line.
            </p>

            <h2>When is replacement even the right move?</h2>
            <p>
              Sometimes it is not. If the membrane is aging but the insulation is dry, a
              restoration coating can add 10 to 20 years at $2.50 to $6.00 per square foot,
              roughly a third of replacement money. If the roof is mid-life with isolated
              problems, targeted repairs plus a maintenance program is the honest answer. Run the{' '}
              <Link href="/tools/repair-restore-replace/">repair vs restore vs replace decision tree</Link>{' '}
              before you budget replacement, and use the{' '}
              <Link href="/tools/roof-lifecycle-budget-calculator/">lifecycle budget calculator</Link> to
              see the reserve math either way. The cheapest roof you will ever own is the one you
              maintain on schedule.
            </p>
          </Explainer>

          <FaqSection faqs={FAQS} />
        </div>

        <aside className="lg:pt-2">
          <RelatedTools current="flat-roof-cost-estimator" />
          <RelatedPosts
            collection="blog"
            slugs={[
              'commercial-roof-cost-2026',
              'tpo-vs-epdm-vs-pvc',
              'repair-restore-replace-framework',
              'how-to-read-a-commercial-roofing-proposal',
            ]}
          />
        </aside>
      </div>
    </div>
  );
}
