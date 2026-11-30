import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy policy',
  description:
    'Privacy policy for localcommercialroofing.org: what we collect (very little), what the assessment form sends, analytics, and how to reach us about your data.',
  alternates: { canonical: '/privacy/' },
};

const UPDATED = 'July 3, 2026';

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-10">
      <Breadcrumbs items={[{ name: 'Privacy policy' }]} />
      <header>
        <p className="spec-label">Legal</p>
        <h1 className="display mt-2 text-3xl sm:text-4xl">Privacy policy</h1>
        <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.1em] text-graphite-soft">
          Last updated {UPDATED}
        </p>
      </header>

      <div className="prose-lco mt-8">
        <h2>The short version</h2>
        <p>
          This site collects almost nothing. The calculators run entirely in your browser and
          transmit nothing. The only information we receive is what you type into the assessment
          request form, plus standard anonymous analytics if enabled.
        </p>

        <h2>What we collect and why</h2>
        <ul>
          <li>
            <strong>Assessment requests.</strong> When you submit the{' '}
            <Link href="/request-assessment/">assessment form</Link>, we receive the details you
            enter (name, company, contact information, building and roof details) plus the page
            you submitted from and campaign parameters. We use it to route your request to a
            commercial roofing specialist and to follow up about that request. We do not sell
            contact lists.
          </li>
          <li>
            <strong>Analytics.</strong> We may use Google Analytics 4 with IP anonymization to
            understand which reference pages help people. It sets cookies; we see aggregate
            usage, not your identity.
          </li>
          <li>
            <strong>Calculators.</strong> Inputs to every tool stay in your browser. Nothing you
            type into a calculator is sent to us.
          </li>
        </ul>

        <h2>Who your information is shared with</h2>
        <p>
          Assessment requests are shared with the vetted roofing specialist assigned to your
          request and stored in our customer relationship system. That is the full list. We do
          not sell or rent personal information to third parties.
        </p>

        <h2>Data retention and your choices</h2>
        <p>
          Assessment records are retained as long as needed to service the request and meet
          business record requirements. To access, correct, or delete your information, email{' '}
          <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a> and we will handle it
          promptly. You can browse every page of this site without submitting anything.
        </p>

        <h2>Children</h2>
        <p>
          This site is business reference material for building owners and managers and is not
          directed to children under 13. We do not knowingly collect information from children.
        </p>

        <h2>Changes</h2>
        <p>
          Material changes to this policy will appear on this page with an updated date. Questions:{' '}
          <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>.
        </p>
      </div>
    </div>
  );
}
