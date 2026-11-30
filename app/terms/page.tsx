import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Terms of use',
  description:
    'Terms of use for localcommercialroofing.org: informational content, no professional advice, tool usage terms, intellectual property, and liability limits.',
  alternates: { canonical: '/terms/' },
};

const UPDATED = 'July 3, 2026';

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-10">
      <Breadcrumbs items={[{ name: 'Terms of use' }]} />
      <header>
        <p className="spec-label">Legal</p>
        <h1 className="display mt-2 text-3xl sm:text-4xl">Terms of use</h1>
        <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.1em] text-graphite-soft">
          Last updated {UPDATED}
        </p>
      </header>

      <div className="prose-lco mt-8">
        <p>
          By using {SITE.domain} (the site), you agree to these terms. If you do not agree, do
          not use the site.
        </p>

        <h2>Informational content, not professional advice</h2>
        <p>
          Everything on this site, including articles, system sheets, and calculator outputs, is
          general information for educational purposes. It is not engineering, legal, insurance,
          or contracting advice for your specific building, and it does not create a professional
          relationship. Decisions about a real roof should rely on inspection by qualified
          professionals. See the <Link href="/disclaimer/">disclaimer</Link> for specifics on
          cost figures and tool outputs.
        </p>

        <h2>Tools</h2>
        <p>
          The calculators produce planning estimates from stated assumptions. They may be wrong
          for your situation, and market pricing changes. You are welcome to use, reference, and
          link to the tools; you may not scrape, resell, or misrepresent their outputs as quotes
          from us.
        </p>

        <h2>Assessment requests</h2>
        <p>
          Submitting an assessment request authorizes us to share your submission with a roofing
          specialist and to contact you about it. Specialists are independent businesses
          responsible for their own work, licensing, and insurance; we vet routing partners but
          do not guarantee, warrant, or supervise their services.
        </p>

        <h2>Intellectual property</h2>
        <p>
          The content, design, diagrams, and code of this site are owned by the site operator.
          You may quote excerpts with attribution and a link. Wholesale reproduction requires
          permission: <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>.
        </p>

        <h2>Limitation of liability</h2>
        <p>
          The site is provided as is, without warranties of any kind. To the maximum extent
          permitted by law, the site operator is not liable for any damages arising from use of
          the site, reliance on its content or tools, or dealings with specialists introduced
          through it.
        </p>

        <h2>Changes and governing law</h2>
        <p>
          We may update these terms; continued use after changes is acceptance. These terms are
          governed by the laws of North Carolina, USA.
        </p>
      </div>
    </div>
  );
}
