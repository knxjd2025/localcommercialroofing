import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Disclaimer',
  description:
    'Disclaimer for cost figures and calculators on localcommercialroofing.org: planning ranges with stated assumptions, not quotes, bids, or professional advice.',
  alternates: { canonical: '/disclaimer/' },
};

const UPDATED = 'July 3, 2026';

export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-10">
      <Breadcrumbs items={[{ name: 'Disclaimer' }]} />
      <header>
        <p className="spec-label">Legal</p>
        <h1 className="display mt-2 text-3xl sm:text-4xl">Disclaimer</h1>
        <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.1em] text-graphite-soft">
          Last updated {UPDATED}
        </p>
      </header>

      <div className="prose-lco mt-8">
        <h2>Cost figures are planning ranges, not quotes</h2>
        <p>
          Every dollar figure on this site, in articles, system datasheets, and calculator
          results, is a planning range for typical US commercial work based on stated
          assumptions. Real prices vary with roof condition, deck condition, detail density,
          access, code requirements, region, season, and the individual contractor&apos;s
          backlog. No figure here is an offer, bid, or quote, and none substitutes for proposals
          based on an actual inspection.
        </p>

        <h2>Calculators and decision tools</h2>
        <p>
          The <Link href="/tools/">tools</Link> run on simplified models that cannot see your
          roof. They are designed to give you a defensible starting position, not a final answer.
          In particular, no tool on this site can detect wet insulation, deck deterioration, or
          structural issues; those require on-roof investigation such as moisture surveys and
          core cuts by qualified professionals.
        </p>

        <h2>Not professional advice</h2>
        <p>
          Content on this site is general education, not engineering, architectural, legal,
          insurance, or tax advice for your specific situation. Consult licensed professionals
          before making decisions about a real building.
        </p>

        <h2>Third-party specialists</h2>
        <p>
          Specialists we introduce through <Link href="/request-assessment/">assessment requests</Link>{' '}
          are independent businesses. We are compensated for qualified introductions, which is
          disclosed on the <Link href="/about/">about page</Link>; we do not guarantee their work.
        </p>

        <h2>Errors and corrections</h2>
        <p>
          We work to keep figures current and refresh money pages on a schedule, but errors
          happen and markets move. If something looks wrong, tell us at{' '}
          <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a> and we will check it
          against field data and correct it quickly.
        </p>
      </div>
    </div>
  );
}
