import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import { AUTHOR, SITE, ecosystemUrl } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About: who runs this site and why',
  description:
    'Local Commercial Roofing is an independent commercial roofing reference owned by James Turner, a roofing contractor. Full ownership and funding disclosure here.',
  alternates: { canonical: '/about/' },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-10">
      <Breadcrumbs items={[{ name: 'About' }]} />
      <header>
        <p className="spec-label">About this site</p>
        <h1 className="display mt-2 text-3xl sm:text-4xl">The reference we wished owners had</h1>
      </header>

      <div className="prose-lco mt-8">
        <p>
          {SITE.name} exists because commercial roofing information online is almost entirely
          written by people selling a roof. Facility managers and building owners deserve one
          place where the cross-sections are accurate, the cost ranges are dated and honest, and
          nobody buries the answer under a lead form. That is the whole mission: be the technical
          reference you bookmark, not the brochure you close.
        </p>

        <h2>Who writes and reviews this</h2>
        <p>
          Every page is written for the owner side of the table and reviewed by{' '}
          <strong>{AUTHOR.name}</strong>, a {AUTHOR.credential.toLowerCase()}, based in{' '}
          {AUTHOR.location}. James owns{' '}
          <a href={ecosystemUrl(AUTHOR.companyUrl, 'about')} rel="noopener">
            {AUTHOR.company}
          </a>
          , a roofing company, which means two things you should know: the content is grounded in
          real jobs, and the author has a commercial interest in roofing done well. We think the
          trade is worth it; you get to judge with the facts on the table.
        </p>

        <h2>Ownership disclosure</h2>
        <p>
          {SITE.name} is owned by James Turner and is part of his seven-property family of
          roofing education and services sites, which includes{' '}
          <a href={ecosystemUrl('https://theroofingmanual.com', 'about')} rel="noopener">
            The Roofing Manual
          </a>{' '}
          (homeowner education),{' '}
          <a href={ecosystemUrl('https://bestroofingnow.com', 'about')} rel="noopener">
            Best Roofing Now
          </a>{' '}
          (his Charlotte roofing company), and other homeowner and contractor resources.
        </p>

        <h2>How this site makes money</h2>
        <p>
          One way: assessment requests. When you{' '}
          <Link href="/request-assessment/">request a roof assessment</Link>, we route it to a
          vetted commercial specialist and are compensated for qualified introductions. There are
          no display ads, no sponsored rankings, and no pay-to-play placements in any comparison.
          If that ever changes, it will be labeled on the page where it happens, the same day.
        </p>

        <h2>How the numbers stay honest</h2>
        <p>
          Cost figures are planning ranges for typical US commercial work, with assumptions
          stated next to the number and a visible date on every page. Money pages get refreshed
          on a schedule because a stale range is worse than none. When a number is an estimate,
          it says so; when it needs an inspection to be real, it says that too. Start with the{' '}
          <Link href="/systems/">system sheets</Link> or the{' '}
          <Link href="/tools/">tools</Link> and hold us to it.
        </p>

        <h2>Contact</h2>
        <p>
          Corrections, questions, or a number you think is wrong:{' '}
          <Link href="/contact/">contact page</Link>. Corrections ship fast; that is the point of
          the site.
        </p>
      </div>
    </div>
  );
}
