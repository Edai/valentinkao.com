import {
  BASE_URL,
  MIRIO_ID,
  PERSON_ID,
  WEBSITE_ID,
  absoluteUrl,
  credentials,
  education,
  person,
} from './profile';

type JsonLdNode = Record<string, unknown>;

export const personNode: JsonLdNode = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: person.name,
  url: BASE_URL,
  image: absoluteUrl('/opengraph-image.jpg'),
  jobTitle: person.headline,
  description: person.definition,
  email: `mailto:${person.email}`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Hong Kong',
    addressCountry: 'HK',
  },
  worksFor: [
    { '@id': MIRIO_ID },
    {
      '@type': 'Organization',
      name: 'novatraqr',
      url: 'https://www.novatraqr.com/en',
      parentOrganization: { '@type': 'Organization', name: 'Garance Group' },
    },
  ],
  affiliation: {
    '@type': 'CollegeOrUniversity',
    name: 'HKUST Business School',
    url: 'https://mba.hkust.edu.hk',
  },
  alumniOf: education
    .filter((e) => e.note !== 'in progress')
    .map((e) => ({ '@type': 'CollegeOrUniversity', name: e.school })),
  hasCredential: credentials
    .filter((c) => c.startsWith('AWS'))
    .map((name) => ({ '@type': 'EducationalOccupationalCredential', name })),
  knowsAbout: [
    'Engineering leadership',
    'Software architecture',
    'AWS',
    'Serverless architecture',
    'FinTech',
    'IoT platforms',
    'Amazon Bedrock',
    'LiveKit voice agents',
    'Load testing',
    'Security reviews',
    'Observability',
    'Performance engineering',
    'Terraform',
    'NestJS',
  ],
  nationality: { '@type': 'Country', name: 'France' },
  knowsLanguage: ['en', 'fr', 'zh'],
  sameAs: person.sameAs,
};

export const mirioNode: JsonLdNode = {
  '@type': 'Organization',
  '@id': MIRIO_ID,
  name: 'Mirio Technologies Limited',
  alternateName: 'Mirio Technologies',
  url: 'https://www.miriotech.com',
  description:
    'Hong Kong engineering studio: product development and design, AI in production, load testing and QA, security checks and fractional CTO work.',
  founder: { '@id': PERSON_ID },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Hong Kong',
    addressCountry: 'HK',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    email: person.email,
    url: person.bookingUrl,
    availableLanguage: ['English', 'French', 'Mandarin'],
  },
  areaServed: ['Asia', 'Europe'],
};

export const websiteNode: JsonLdNode = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: BASE_URL,
  name: person.name,
  description: person.metaDescription,
  inLanguage: 'en',
  publisher: { '@id': PERSON_ID },
};

export function graph(...nodes: JsonLdNode[]): JsonLdNode {
  return { '@context': 'https://schema.org', '@graph': nodes };
}

export function profilePageNode(path: string): JsonLdNode {
  return {
    '@type': 'ProfilePage',
    '@id': `${absoluteUrl(path)}#profile`,
    url: absoluteUrl(path),
    isPartOf: { '@id': WEBSITE_ID },
    mainEntity: { '@id': PERSON_ID },
  };
}

export function blogPostingNode(post: {
  slug: string;
  title: string;
  summary: string;
  publishedAt: string;
}): JsonLdNode {
  const url = absoluteUrl(`/blog/${post.slug}`);
  return {
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: post.title,
    description: post.summary,
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    url,
    mainEntityOfPage: url,
    image: `${url}/opengraph-image`,
    inLanguage: 'en',
    author: { '@id': PERSON_ID, name: person.name, url: absoluteUrl('/about') },
    publisher: { '@id': PERSON_ID },
    isPartOf: { '@id': WEBSITE_ID },
  };
}
