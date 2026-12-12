import { getCvData } from '../data/cv';
import type { Locale } from '../i18n/config';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

/**
 * Builds a schema.org Person object sourced from bilingual CV data.
 */
export function buildPersonSchema(locale: Locale, siteUrl: URL) {
  const cv = getCvData(locale);
  const origin = siteUrl.toString().replace(/\/$/, '');
  const currentCompany = cv.experience[0];
  const currentRole = currentCompany?.roles[0];

  return {
    '@type': 'Person',
    '@id': `${origin}/#person`,
    name: cv.profile.name,
    url: locale === 'en' ? `${origin}/en/` : `${origin}/`,
    description: cv.profile.summary,
    jobTitle:
      currentRole?.title ??
      (locale === 'en' ? 'Senior Software Developer' : 'Desarrollador de Software Senior'),
    ...(currentCompany
      ? {
          worksFor: {
            '@type': 'Organization',
            name: currentCompany.company,
          },
        }
      : {}),
    homeLocation: {
      '@type': 'Place',
      name: cv.profile.location,
    },
    knowsAbout: Array.from(new Set(cv.skillGroups.flatMap((group) => group.items))),
    alumniOf: Array.from(new Set(cv.education.map((edu) => edu.institution))).map((name) => ({
      '@type': 'EducationalOrganization',
      name,
    })),
    hasCredential: [
      ...cv.education.map((edu) => ({
        '@type': 'EducationalOccupationalCredential',
        name: edu.degree,
        recognizedBy: {
          '@type': 'EducationalOrganization',
          name: edu.institution,
        },
      })),
      ...cv.certifications.map((cert) => ({
        '@type': 'EducationalOccupationalCredential',
        name: cert.name,
        ...(cert.issuer
          ? {
              recognizedBy: {
                '@type': 'Organization',
                name: cert.issuer,
              },
            }
          : {}),
      })),
    ],
    knowsLanguage: cv.languages.map((lang) => ({
      '@type': 'Language',
      name: lang.name,
      alternateName: lang.code,
    })),
    sameAs: [
      cv.profile.links.linkedin,
      cv.profile.links.github,
      cv.profile.links.bluesky,
      cv.profile.links.telegram,
      cv.profile.links.cvRepo,
    ],
  };
}

/**
 * Builds a schema.org ProfilePage object linked to the site Person entity.
 */
export function buildProfilePageSchema({
  canonicalUrl,
  title,
  description,
  inLanguage,
  siteUrl,
}: {
  canonicalUrl: string;
  title: string;
  description: string;
  inLanguage: string;
  siteUrl: URL;
}) {
  const origin = siteUrl.toString().replace(/\/$/, '');

  return {
    '@type': 'ProfilePage',
    '@id': `${canonicalUrl}#profilepage`,
    url: canonicalUrl,
    name: title,
    description,
    inLanguage,
    isPartOf: { '@id': `${origin}/#website` },
    mainEntity: { '@id': `${origin}/#person` },
  };
}

/**
 * Builds a schema.org BreadcrumbList from relative route items.
 */
export function buildBreadcrumbSchema(items: BreadcrumbItem[], siteUrl: URL) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: new URL(item.path, siteUrl).toString(),
    })),
  };
}
