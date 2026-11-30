// Footer pulls the systems and tools registries, so new entries appear here
// automatically. Ownership disclosure repeats here in one line per the
// ecosystem transparency rule; the full version lives on /about/.

import Link from 'next/link';
import { getAllSystems, systemPath } from '@/lib/systems';
import { TOOLS, toolPath } from '@/lib/tools';
import { SITE } from '@/lib/site';

export default function Footer() {
  const systems = getAllSystems();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-20 border-t border-seam bg-panel">
      <hr className="layer-divider mx-auto max-w-6xl border-0 px-5" aria-hidden="true" />
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="spec-label mb-3">Systems</p>
          <ul className="space-y-1.5">
            {systems.map((s) => (
              <li key={s.slug}>
                <Link href={systemPath(s.slug)} className="text-sm text-graphite-soft hover:text-spec">
                  {s.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="spec-label mb-3">Tools</p>
          <ul className="space-y-1.5">
            {TOOLS.map((t) => (
              <li key={t.slug}>
                <Link href={toolPath(t.slug)} className="text-sm text-graphite-soft hover:text-spec">
                  {t.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="spec-label mb-3">Site</p>
          <ul className="space-y-1.5">
            <li>
              <Link href="/guides/" className="text-sm text-graphite-soft hover:text-spec">
                Decision guides
              </Link>
            </li>
            <li>
              <Link href="/blog/" className="text-sm text-graphite-soft hover:text-spec">
                Blog
              </Link>
            </li>
            <li>
              <Link href="/about/" className="text-sm text-graphite-soft hover:text-spec">
                About and ownership
              </Link>
            </li>
            <li>
              <Link href="/contact/" className="text-sm text-graphite-soft hover:text-spec">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/request-assessment/" className="text-sm font-semibold text-spec hover:text-spec-deep">
                Request an assessment
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="spec-label mb-3">Legal</p>
          <ul className="space-y-1.5">
            <li>
              <Link href="/privacy/" className="text-sm text-graphite-soft hover:text-spec">
                Privacy policy
              </Link>
            </li>
            <li>
              <Link href="/terms/" className="text-sm text-graphite-soft hover:text-spec">
                Terms of use
              </Link>
            </li>
            <li>
              <Link href="/disclaimer/" className="text-sm text-graphite-soft hover:text-spec">
                Disclaimer
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-seam">
        <div className="mx-auto max-w-6xl px-5 py-5">
          <p className="text-[13px] leading-relaxed text-graphite-soft">
            {SITE.name} is an independent education site owned by James Turner, a roofing contractor,
            and is part of his family of roofing properties.{' '}
            <Link href="/about/" className="underline underline-offset-2 hover:text-spec">
              Full ownership disclosure
            </Link>
            . Cost figures are planning ranges, not quotes.
          </p>
          <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.12em] text-graphite-soft">
            &copy; {year} {SITE.name} &middot; {SITE.domain}
          </p>
        </div>
      </div>
    </footer>
  );
}
