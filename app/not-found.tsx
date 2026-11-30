import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-24 text-center">
      <p className="spec-label">Error 404</p>
      <h1 className="display mt-3 text-4xl">Sheet not found</h1>
      <p className="mx-auto mt-4 max-w-[50ch] text-[15px] leading-relaxed text-graphite-soft">
        This page is not in the set. It may have moved, or the address has a typo. The drawing
        index below gets you back to solid deck.
      </p>
      <hr className="layer-divider mx-auto mt-8 max-w-sm" aria-hidden="true" />
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-primary">
          Back to home
        </Link>
        <Link href="/systems/" className="btn btn-outline">
          Roof systems
        </Link>
        <Link href="/tools/" className="btn btn-outline">
          Tools
        </Link>
      </div>
    </div>
  );
}
