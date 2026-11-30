import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import FaqSection from '@/components/FaqSection';
import JsonLd from '@/components/JsonLd';
import RelatedPosts from '@/components/RelatedPosts';
import LifecycleBudgetCalculator from '@/components/tools/LifecycleBudgetCalculator';
import { Explainer, RelatedTools, ToolDisclaimer, ToolHeader } from '@/components/ToolShell';
import { webApplicationSchema } from '@/lib/schema';

const TITLE = 'Roof Lifecycle Budget Calculator: maintain, restore, or replace';
const DESCRIPTION =
  'Turn roof system, age, and condition into a budget plan: remaining life, maintenance spend, restoration window, and the annual replacement reserve.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/tools/roof-lifecycle-budget-calculator/' },
};

const FAQS = [
  {
    q: 'How long do commercial roofs actually last?',
    a: 'Typical service lives: TPO 15 to 25 years, EPDM and PVC 20 to 30, modified bitumen 15 to 25, built-up 20 to 30, standing seam metal 30 to 45. The spread inside each range is mostly maintenance: inspected, drained, and repaired roofs reach the top; ignored roofs exit at the bottom.',
  },
  {
    q: 'How much should I budget for roof maintenance per year?',
    a: 'Plan $0.08 to $0.15 per square foot per year for a real program: two documented inspections, drain clearing, seam and flashing touch-ups, and small repairs done while they are small. On a 50,000 square foot roof that is $4,000 to $7,500 a year protecting a half-million dollar asset.',
  },
  {
    q: 'What is a replacement reserve and why start now?',
    a: 'It is the replacement cost divided by the years remaining, put aside annually so the roof replaces itself on schedule instead of hitting one budget year as an emergency. Starting late is why so many buildings end up coating over problems or financing a roof at the worst possible moment.',
  },
  {
    q: 'When does restoration beat replacement?',
    a: 'When the membrane is aging but the insulation is dry and the substrate is sound, typically in the last third of service life. A coating at $2.50 to $6.00 per square foot buys 10 to 20 years, often as a maintenance expense rather than capital. It cannot rescue wet insulation or a failing membrane.',
  },
  {
    q: 'How accurate is the remaining-life estimate?',
    a: 'It is a planning midpoint adjusted for reported condition, good for budgeting horizons, not a substitute for inspection. A moisture survey and a core cut can move the answer in either direction, which is exactly why the result recommends verification on a real roof.',
  },
];

export default function Page() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <JsonLd
        data={webApplicationSchema({
          name: 'Roof Lifecycle Budget Calculator',
          description: DESCRIPTION,
          path: '/tools/roof-lifecycle-budget-calculator/',
        })}
      />
      <Breadcrumbs items={[{ name: 'Tools', path: '/tools/' }, { name: 'Roof Lifecycle Budget Calculator' }]} />
      <ToolHeader
        title="Roof Lifecycle Budget Calculator"
        dek="System, age, and condition in; remaining life, maintenance budget, restoration window, and annual replacement reserve out. The math capital planning meetings should start from."
      />
      <LifecycleBudgetCalculator />
      <ToolDisclaimer />

      <div className="grid gap-12 lg:grid-cols-[1fr_320px]">
        <div>
          <Explainer>
            <h2>Why budget a roof by lifecycle instead of by crisis?</h2>
            <p>
              Because the crisis version costs two to three times more. A roof managed by
              lifecycle gets inspected twice a year, repaired while repairs are small, restored
              once in the window where coatings genuinely work, and replaced on a year you chose
              in advance. A roof managed by crisis gets replaced the year it fails, at emergency
              mobilization pricing, with interior damage and business interruption stacked on
              top. The spreadsheet difference between those two owners is this calculator.
            </p>

            <h2>How does the calculator decide maintain, restore, or replace?</h2>
            <p>
              It starts from the midpoint service life of your system, shifts it for reported
              condition (good buys about three years, poor costs about six), and subtracts age.
              Eight or more serviceable years means maintain and reserve. Three to eight years
              opens the restoration window, where a coating over a dry substrate resets the clock
              at a third of replacement cost. Under three years, or poor condition past the
              window, means budget replacement now. The full logic, with the same thresholds, is
              written out in the <Link href="/tools/repair-restore-replace/">decision tree tool</Link>{' '}
              if you want the reasoning question by question.
            </p>

            <h2>What do the output numbers mean?</h2>
            <ul>
              <li>
                <strong>Annual preventive maintenance</strong>: the $0.08 to $0.15 per square
                foot per year that keeps warranties valid and catches failures early. This is the
                highest-ROI line in a facilities budget.
              </li>
              <li>
                <strong>Restoration budget</strong>: what a fluid-applied system costs if a
                moisture survey confirms the insulation is dry. See the{' '}
                <Link href="/systems/coatings/">coatings system sheet</Link> for where restorations are
                real and where they are paint.
              </li>
              <li>
                <strong>Replacement budget</strong>: the full tear-off number from the same
                planning ranges as the <Link href="/tools/flat-roof-cost-estimator/">cost estimator</Link>,
                so your numbers agree across tools.
              </li>
              <li>
                <strong>Annual replacement reserve</strong>: replacement cost divided by remaining
                years. Fund it and the roof becomes a scheduled line item forever.
              </li>
            </ul>

            <h2>What should a portfolio owner do with this?</h2>
            <p>
              Run every roof through it once and you have a triage list: which buildings are in
              the maintain bucket, which have a restoration window closing, and which need
              capital this cycle. That single afternoon of data entry is most of what expensive
              roof asset management consultants deliver in month one. Then verify the top of the
              triage list with real assessments, because a calculator cannot see a wet core or a
              rusted deck, and the buildings that matter deserve eyes on the roof.
            </p>
          </Explainer>

          <FaqSection faqs={FAQS} />
        </div>

        <aside className="lg:pt-2">
          <RelatedTools current="roof-lifecycle-budget-calculator" />
          <RelatedPosts
            collection="blog"
            slugs={[
              'maintenance-schedules-that-prevent-six-figure-surprises',
              'commercial-roof-coatings-when-they-work',
              'portfolio-roof-asset-management',
            ]}
          />
        </aside>
      </div>
    </div>
  );
}
