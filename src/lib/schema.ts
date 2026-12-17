import { site, socials } from '@/data/site';

/** JSON-LD Person, shared by the home and about pages and by article authorship. */
export const person = (siteUrl: URL | undefined) => ({
  '@type': 'Person',
  name: site.name,
  alternateName: site.handle,
  jobTitle: site.title,
  url: siteUrl?.href,
  email: site.email,
  worksFor: { '@type': 'Organization', name: site.employer.name, url: site.employer.url },
  sameAs: socials.filter(({ id }) => id !== 'email').map(({ url }) => url),
});
