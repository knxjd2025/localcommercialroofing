// JSON-LD builders. Every page gets BreadcrumbList; the root layout carries
// WebSite, Organization, and Person; articles and system pages add Article;
// tool pages add WebApplication and FAQPage.

import { AUTHOR, SITE, absoluteUrl } from './site';

const WEBSITE_ID = `${SITE.url}/#website`;
const ORG_ID = `${SITE.url}/#organization`;
const PERSON_ID = `${SITE.url}/about/#james-turner`;

export function personSchema() {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: AUTHOR.name,
    url: absoluteUrl('/about/'),
    jobTitle: AUTHOR.jobTitle,
    description: AUTHOR.credential,
    worksFor: { '@type': 'Organization', name: AUTHOR.company, url: AUTHOR.companyUrl },
    knowsAbout: [
      'Commercial roofing systems',
      'Single ply membranes',
      'Roof asset management',
      'Commercial roof insurance claims',
      'Roof restoration and coatings',
    ],
    sameAs: AUTHOR.sameAs,
  };
}

export function siteGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        name: SITE.name,
        url: `${SITE.url}/`,
        description: SITE.description,
        publisher: { '@id': ORG_ID },
      },
      {
        '@type': 'Organization',
        '@id': ORG_ID,
        name: SITE.name,
        url: `${SITE.url}/`,
        logo: { '@type': 'ImageObject', url: absoluteUrl('/og-default.png') },
        founder: { '@id': PERSON_ID },
      },
      personSchema(),
    ],
  };
}

export function articleSchema(input: {
  title: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified?: string;
  section?: string;
  image?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: input.title,
    description: input.description,
    url: absoluteUrl(input.path),
    mainEntityOfPage: absoluteUrl(input.path),
    datePublished: input.datePublished,
    dateModified: input.dateModified || input.datePublished,
    ...(input.section ? { articleSection: input.section } : {}),
    image: input.image ? absoluteUrl(input.image) : absoluteUrl('/og-default.png'),
    author: personSchema(),
    publisher: { '@id': ORG_ID },
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path?: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      ...(item.path ? { item: absoluteUrl(item.path) } : {}),
    })),
  };
}

export function webApplicationSchema(input: { name: string; description: string; path: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: input.name,
    description: input.description,
    url: absoluteUrl(input.path),
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    provider: { '@id': ORG_ID },
    author: personSchema(),
  };
}
