import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import AssessmentForm from '@/components/AssessmentForm';

export const metadata: Metadata = {
  title: 'Request a commercial roof assessment',
  description:
    'Request a no-obligation commercial roof assessment: building type, roof size, system, and issue in; a vetted specialist and a documented condition report out.',
  alternates: { canonical: '/request-assessment/' },
};

export default function RequestAssessmentPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <Breadcrumbs items={[{ name: 'Request an assessment' }]} />
      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <header className="max-w-2xl">
            <p className="spec-label">Assessment request</p>
            <h1 className="display mt-2 text-3xl sm:text-4xl">Get eyes on your actual roof</h1>
            <p className="mt-3 text-[17px] leading-relaxed text-graphite-soft">
              The tools on this site get you to a defensible budget range. An assessment gets you
              the real answer: a commercial specialist on the roof, documenting condition,
              moisture risk, and the honest repair-restore-replace call for your building.
            </p>
          </header>
          <div className="mt-8">
            <AssessmentForm />
          </div>
        </div>

        <aside className="lg:pt-24">
          <div className="rounded-[2px] border border-seam bg-panel p-6">
            <p className="spec-label mb-4">What happens next</p>
            <ol className="space-y-4">
              <li className="flex gap-3">
                <span className="font-mono text-sm font-semibold text-spec">1.</span>
                <p className="text-sm leading-relaxed text-graphite-soft">
                  Your request lands in our intake system and is matched to a vetted commercial
                  roofing specialist for your area and roof type.
                </p>
              </li>
              <li className="flex gap-3">
                <span className="font-mono text-sm font-semibold text-spec">2.</span>
                <p className="text-sm leading-relaxed text-graphite-soft">
                  They contact you within one business day to schedule. Active leaks jump the
                  queue; say so.
                </p>
              </li>
              <li className="flex gap-3">
                <span className="font-mono text-sm font-semibold text-spec">3.</span>
                <p className="text-sm leading-relaxed text-graphite-soft">
                  You get a documented condition assessment you own either way. No obligation, no
                  pressure, and the education on this site stays free regardless.
                </p>
              </li>
            </ol>
            <hr className="layer-divider mt-6" aria-hidden="true" />
            <p className="mt-4 text-[13px] leading-relaxed text-graphite-soft">
              Disclosure: assessment requests are how this site is funded. Routing partners are
              vetted, and we are paid for qualified introductions, never for steering the
              recommendation. Details on the{' '}
              <a href="/about/" className="font-semibold text-spec hover:text-spec-deep">
                about page
              </a>
              .
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
