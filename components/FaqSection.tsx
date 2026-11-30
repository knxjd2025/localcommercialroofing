// Visible FAQ block plus FAQPage JSON-LD. Google restricts FAQ rich-result
// display, but the markup still feeds machine understanding; ship it, expect
// no visual rich result.

import JsonLd from './JsonLd';
import { faqSchema } from '@/lib/schema';
import type { Faq } from '@/lib/content';

export default function FaqSection({ faqs, title = 'Frequently asked questions' }: { faqs: Faq[]; title?: string }) {
  if (!faqs.length) return null;
  return (
    <section className="mt-12" aria-label={title}>
      <JsonLd data={faqSchema(faqs)} />
      <h2 className="display text-2xl">{title}</h2>
      <dl className="mt-5 space-y-5">
        {faqs.map((faq, i) => (
          <div key={i} className="rounded-[2px] border border-seam bg-panel p-5">
            <dt className="font-display text-[17px] font-bold">{faq.q}</dt>
            <dd className="mt-2 text-[15px] leading-relaxed text-graphite-soft">{faq.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
