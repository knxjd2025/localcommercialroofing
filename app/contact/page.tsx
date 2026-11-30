import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact Local Commercial Roofing: corrections, questions about the reference material, or a roof assessment request for your commercial building.',
  alternates: { canonical: '/contact/' },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-10">
      <Breadcrumbs items={[{ name: 'Contact' }]} />
      <header>
        <p className="spec-label">Contact</p>
        <h1 className="display mt-2 text-3xl sm:text-4xl">Get in touch</h1>
      </header>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <div className="rounded-[2px] border border-seam bg-panel p-6">
          <p className="spec-label mb-2">Roof assessments</p>
          <p className="text-sm leading-relaxed text-graphite-soft">
            The fastest path for anything about a real roof: the assessment form collects what a
            specialist needs to call you prepared.
          </p>
          <Link href="/request-assessment/" className="btn btn-primary mt-4 text-sm">
            Request an assessment
          </Link>
        </div>
        <div className="rounded-[2px] border border-seam bg-panel p-6">
          <p className="spec-label mb-2">Everything else</p>
          <p className="text-sm leading-relaxed text-graphite-soft">
            Corrections, content questions, data challenges, and press:
          </p>
          <p className="mt-3 font-mono text-sm font-semibold">
            <a href={`mailto:${SITE.contactEmail}`} className="text-spec hover:text-spec-deep">
              {SITE.contactEmail}
            </a>
          </p>
          <p className="mt-3 text-[13px] leading-relaxed text-graphite-soft">
            Spotted a number that looks wrong? Say which page and what you are seeing in the
            field. Corrections ship fast.
          </p>
        </div>
      </div>
    </div>
  );
}
