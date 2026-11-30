// Font loading per DESIGN.md: Barlow Semi Condensed for display, Public Sans
// for body, Spline Sans Mono for data. All three ship from the root layout;
// there is no opt-in serif because the spec-sheet aesthetic has none.

import { Barlow_Semi_Condensed, Public_Sans, Spline_Sans_Mono } from 'next/font/google';

export const barlowSC = Barlow_Semi_Condensed({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-barlow-sc',
  display: 'swap',
});

export const publicSans = Public_Sans({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-public-sans',
  display: 'swap',
});

export const splineMono = Spline_Sans_Mono({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-spline-mono',
  display: 'swap',
});
