// Central site configuration. Brand, domain, env wiring, and cross-property
// rules live here, in one place.
//
// Linking rules for this property (from the master orchestration doc):
// - LCO links to LCR's commercial category once both are live (gated, not built yet).
// - LCO NEVER links to GMREN or the Manual's homeowner content (wrong buyer).
// - Every outbound ecosystem link carries UTM with utm_source=localcommercialroofing.

export const SITE = {
  name: 'Local Commercial Roofing',
  domain: 'localcommercialroofing.org',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://localcommercialroofing.org').replace(/\/$/, ''),
  tagline: 'The commercial roofing reference for facility managers and building owners',
  description:
    'Plain-language commercial roofing reference: system cross-sections, honest cost ranges, lifecycle budgeting tools, and decision guides for facility managers and building owners.',
  utmSource: 'localcommercialroofing',
  contactEmail: 'hello@localcommercialroofing.org',
} as const;

export const AUTHOR = {
  name: 'James Turner',
  slug: 'james-turner',
  jobTitle: 'Roofing Contractor',
  credential: 'Roofing contractor with 20+ years in roofing and insurance restoration',
  location: 'Charlotte, North Carolina',
  company: 'Best Roofing Now',
  companyUrl: 'https://bestroofingnow.com',
  sameAs: ['https://bestroofingnow.com'],
} as const;

// NEXT_PUBLIC_ vars must be referenced literally for build-time inlining.
// Keep these expressions as-is.
export const ENV = {
  ga4Id: process.env.NEXT_PUBLIC_GA4_ID || '',
  gscVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION || '',
  ahrefsKey: process.env.NEXT_PUBLIC_AHREFS_KEY || '',
  ghlWebhookUrl: process.env.NEXT_PUBLIC_GHL_WEBHOOK_URL || '',
} as const;

export function absoluteUrl(path: string): string {
  return `${SITE.url}${path.startsWith('/') ? path : `/${path}`}`;
}

// Outbound ecosystem links get UTM tagged with this helper. Reader-benefit only.
export function ecosystemUrl(baseUrl: string, campaign: string): string {
  const url = new URL(baseUrl);
  url.searchParams.set('utm_source', SITE.utmSource);
  url.searchParams.set('utm_medium', 'referral');
  url.searchParams.set('utm_campaign', campaign);
  return url.toString();
}
