import { expertise, site, socials } from '@/data/site';

/** JSON-LD Person, shared by the home and about pages and by article authorship. */
export const person = (siteUrl: URL | undefined) => ({
  '@type': 'Person',
  '@id': siteUrl ? new URL('/#person', siteUrl).href : undefined,
  name: site.name,
  givenName: site.firstName,
  familyName: 'Mohan',
  alternateName: [site.handle, `@${site.handle}`, site.firstName],
  jobTitle: site.title,
  description: site.intro,
  url: siteUrl?.href,
  email: `mailto:${site.email}`,
  worksFor: { '@type': 'Organization', name: site.employer.name, url: site.employer.url },
  alumniOf: { '@type': 'CollegeOrUniversity', name: site.alumniOf },
  address: { '@type': 'PostalAddress', addressLocality: site.location.locality, addressRegion: site.location.region, addressCountry: site.location.country },
  knowsAbout: expertise,
  hasCredential: { '@type': 'EducationalOccupationalCredential', name: '3x AWS Certified', recognizedBy: { '@type': 'Organization', name: 'Amazon Web Services' } },
  sameAs: socials.filter(({ id }) => id !== 'email').map(({ url }) => url),
});

/** JSON-LD WebSite for the home page, so search engines tie the site to its owner. */
export const website = (siteUrl: URL | undefined) => ({
  '@type': 'WebSite',
  name: `${site.name} (${site.handle})`,
  alternateName: [site.handle, site.name],
  url: siteUrl?.href,
  author: { '@id': siteUrl ? new URL('/#person', siteUrl).href : undefined },
});
