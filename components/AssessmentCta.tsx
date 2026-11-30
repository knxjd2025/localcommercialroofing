// The one conversion element. Placed below tool results and at the end of
// content pages, never above the useful material (real resource first).
// Links carry a context so GHL attribution can tell which page produced the lead.

import Link from 'next/link';

export default function AssessmentCta({
  context,
  heading = 'Want real numbers for your building?',
  body = 'Request a no-obligation roof assessment. Tell us the building type, size, and what the roof is doing; we route it to vetted commercial specialists.',
}: {
  context: string;
  heading?: string;
  body?: string;
}) {
  return (
    <aside className="mt-10 rounded-[2px] border border-spec/30 bg-spec-wash p-6">
      <h2 className="display text-xl text-spec-deep">{heading}</h2>
      <p className="mt-2 max-w-[60ch] text-[15px] leading-relaxed text-graphite">{body}</p>
      <Link
        href={`/request-assessment/?context=${encodeURIComponent(context)}`}
        className="btn btn-primary mt-4"
      >
        Request an assessment
      </Link>
      <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.1em] text-graphite-soft">
        No spam. No obligation. One conversation.
      </p>
    </aside>
  );
}
