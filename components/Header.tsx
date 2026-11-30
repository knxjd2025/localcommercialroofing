import Link from 'next/link';
import Logo from './Logo';
import MobileNav from './MobileNav';

export const NAV_ITEMS = [
  { href: '/systems/', label: 'Systems' },
  { href: '/tools/', label: 'Tools' },
  { href: '/guides/', label: 'Guides' },
  { href: '/blog/', label: 'Blog' },
  { href: '/about/', label: 'About' },
] as const;

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-seam bg-panel/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Link href="/" className="shrink-0" aria-label="Local Commercial Roofing, home">
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-6 md:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-graphite-soft hover:text-spec"
            >
              {item.label}
            </Link>
          ))}
          <Link href="/request-assessment/" className="btn btn-primary !py-2 text-sm">
            Request an assessment
          </Link>
        </nav>
        <MobileNav items={[...NAV_ITEMS]} />
      </div>
    </header>
  );
}
