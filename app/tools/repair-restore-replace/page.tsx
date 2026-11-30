import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import FaqSection from '@/components/FaqSection';
import JsonLd from '@/components/JsonLd';
import RelatedPosts from '@/components/RelatedPosts';
import RepairRestoreReplaceQuiz from '@/components/tools/RepairRestoreReplaceQuiz';
import { Explainer, RelatedTools, ToolDisclaimer, ToolHeader } from '@/components/ToolShell';
import { webApplicationSchema } from '@/lib/schema';

const TITLE = 'Repair, Restore, or Replace? The commercial roof decision tree';
const DESCRIPTION =
  'Answer five questions about leaks, membrane condition, moisture, and age to see whether repair, restoration, or replacement is the honest next step.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/tools/repair-restore-replace/' },
};

const FAQS = [
  {
    q: 'What is the rule of thumb for repair vs restore vs replace?',
    a: 'Isolated problems on a roof under 75 percent of its service life: repair. Aging membrane, dry insulation, and a sound deck: restore with a coating. Chronic leaks with over 25 percent wet insulation, or a membrane at end of life: replace. The wet insulation percentage is the number that decides the hard cases.',
  },
  {
    q: 'Why does wet insulation force replacement?',
    a: 'Because it never dries in place. Wet polyiso loses most of its R-value, feeds corrosion on steel decks, and turns every future repair into a patch over a saturated sponge. Codes and manufacturers both bar recovering or coating over it, which is why moisture surveys exist.',
  },
  {
    q: 'How much does each option cost?',
    a: 'Planning ranges: repairs are usually four figures and immediate; restoration runs $2.50 to $6.00 per square foot; replacement runs $6.50 to $13.00+ per square foot with tear-off. That order of magnitude gap is exactly why the decision deserves ten honest minutes before anyone quotes anything.',
  },
  {
    q: 'What is a moisture survey and do I really need one?',
    a: 'An infrared or capacitance scan that maps wet insulation across the roof, typically costing a few cents per square foot. On any chronically leaking roof, yes: it is the only way to know whether you are buying a restoration or burying a problem, and it keeps every bidder honest about scope.',
  },
  {
    q: 'Can I trust a contractor to make this call for me?',
    a: 'A good one, yes, but incentives vary: some shops only sell replacements, some only sell coatings. Walk in knowing which answer the evidence points to and ask each bidder to justify a different one. This tree gives you that starting position in under a minute.',
  },
];

export default function Page() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <JsonLd
        data={webApplicationSchema({
          name: 'Repair vs Restore vs Replace Decision Tree',
          description: DESCRIPTION,
          path: '/tools/repair-restore-replace/',
        })}
      />
      <Breadcrumbs items={[{ name: 'Tools', path: '/tools/' }, { name: 'Repair vs Restore vs Replace' }]} />
      <ToolHeader
        title="Repair, restore, or replace?"
        dek="Five questions, one honest answer. The same triage logic a good commercial consultant runs on a roof walk, minus the invoice."
      />
      <RepairRestoreReplaceQuiz />
      <ToolDisclaimer>
        The result is a starting position based on your answers, not an inspection. Roofs earn
        their final verdict from a moisture survey and a specialist on the deck.
      </ToolDisclaimer>

      <div className="grid gap-12 lg:grid-cols-[1fr_320px]">
        <div>
          <Explainer>
            <h2>Why do owners get this decision wrong so often?</h2>
            <p>
              Because the failure modes are invisible from the ground and the sales incentives
              point in every direction. A roof that leaks in three places looks the same from the
              parking lot as one with saturated insulation across half the field, but they are
              different decisions with a six-figure gap between them. Owners who decide by gut,
              or by whichever contractor called back first, systematically overpay in one of two
              ways: replacing roofs that had a decade of restorable life, or pouring repair money
              into assemblies that were already dead underneath.
            </p>

            <h2>What evidence does the tree weigh?</h2>
            <p>
              Four things, in order: leak behavior (isolated versus chronic), membrane condition
              (sound, aging, or failing), moisture in the insulation (the decisive number on
              chronic leakers), and position in service life. That last one uses the same ranges
              as the <Link href="/tools/roof-lifecycle-budget-calculator/">lifecycle budget calculator</Link>:
              a membrane at 60 percent of its expected life justifies different money than the
              same symptoms at 95 percent. When the evidence is genuinely incomplete, the tree
              says so and sends you to a moisture survey instead of guessing.
            </p>

            <h2>What does each verdict actually commit you to?</h2>
            <ul>
              <li>
                <strong>Repair</strong>: fix the isolated problems properly and start a
                documented maintenance program. Cheapest verdict by far, but only honest when the
                field of the roof is genuinely sound.
              </li>
              <li>
                <strong>Restore</strong>: a fluid-applied system over a verified-dry substrate,
                $2.50 to $6.00 per square foot, adding 10 to 20 years. Details on the{' '}
                <Link href="/systems/coatings/">coatings system sheet</Link>, including the cases where
                a coating is the wrong answer no matter what the salesperson says.
              </li>
              <li>
                <strong>Replace</strong>: full tear-off and a new assembly. Run the{' '}
                <Link href="/tools/flat-roof-cost-estimator/">cost estimator</Link> for the budget
                range, then compare proposals on identical scope.
              </li>
              <li>
                <strong>Get a survey</strong>: when wet insulation is the unknown, buy the data
                first. A few cents per square foot for the number that swings the whole decision
                is the best money in commercial roofing.
              </li>
            </ul>

            <h2>How should you use the verdict?</h2>
            <p>
              As your opening position, not your final answer. Bring it to the contractor
              conversation and make every proposal argue against the evidence: if the tree says
              restore and a bidder says replace, the burden is on them to show you the wet cores.
              The <Link href="/systems/">system sheets</Link> tell you what a sound version of your
              membrane should look like, and an independent assessment settles what the tree and
              the sales pitch cannot. Decisions made in that order tend to survive both the
              budget review and the next hailstorm.
            </p>
          </Explainer>

          <FaqSection faqs={FAQS} />
        </div>

        <aside className="lg:pt-2">
          <RelatedTools current="repair-restore-replace" />
          <RelatedPosts
            collection="blog"
            slugs={[
              'repair-restore-replace-framework',
              'commercial-roof-coatings-when-they-work',
              'ponding-water-on-flat-roofs',
            ]}
          />
        </aside>
      </div>
    </div>
  );
}
