'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function MobileNav({ items }: { items: { href: string; label: string }[] }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? 'Close menu' : 'Open menu'}
        className="btn btn-outline !px-3 !py-2"
        onClick={() => setOpen((v) => !v)}
      >
        <svg viewBox="0 0 20 20" aria-hidden="true" className="h-5 w-5">
          {open ? (
            <path d="M5 5 L15 15 M15 5 L5 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          ) : (
            <>
              <line x1="3" y1="5.5" x2="17" y2="5.5" stroke="currentColor" strokeWidth="2" />
              <line x1="3" y1="10" x2="17" y2="10" stroke="currentColor" strokeWidth="2" />
              <line x1="3" y1="14.5" x2="17" y2="14.5" stroke="currentColor" strokeWidth="2" />
            </>
          )}
        </svg>
      </button>
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Main"
          className="absolute inset-x-0 top-16 border-b border-seam bg-panel px-5 py-4 shadow-sm"
        >
          <ul className="space-y-1">
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block rounded-[2px] px-2 py-2.5 text-[15px] font-semibold hover:bg-spec-wash hover:text-spec"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Link
                href="/request-assessment/"
                className="btn btn-primary w-full"
                onClick={() => setOpen(false)}
              >
                Request an assessment
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
}
