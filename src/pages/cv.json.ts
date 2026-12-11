import type { APIContext } from 'astro';
import { getCvData, type CvBullet } from '../data/cv';

const MONTHS: Record<string, string> = {
  Jan: '01',
  Feb: '02',
  Mar: '03',
  Apr: '04',
  May: '05',
  Jun: '06',
  Jul: '07',
  Aug: '08',
  Sep: '09',
  Oct: '10',
  Nov: '11',
  Dec: '12',
};

function formatBullet(bullet: CvBullet): string {
  return typeof bullet === 'string' ? bullet : `${bullet.label}: ${bullet.text}`;
}

function parseDateToken(token: string): string | undefined {
  const trimmed = token.trim();
  if (!trimmed || trimmed === 'Present') {
    return undefined;
  }
  const monthYear = /^([A-Za-z]{3})\s+(\d{4})$/.exec(trimmed);
  if (monthYear) {
    const month = MONTHS[monthYear[1]];
    return month ? `${monthYear[2]}-${month}` : monthYear[2];
  }
  if (/^\d{4}$/.test(trimmed)) {
    return trimmed;
  }
  return undefined;
}

function parsePeriod(period: string): { startDate?: string; endDate?: string } {
  const parts = period.split(/\s+[–-]\s+/);
  const startDate = parts[0] ? parseDateToken(parts[0]) : undefined;
  const endDate = parts[1] ? parseDateToken(parts[1]) : undefined;
  return {
    ...(startDate ? { startDate } : {}),
    ...(endDate ? { endDate } : {}),
  };
}

export async function GET(context: APIContext) {
  const siteUrl = (context.site ?? new URL('https://mdlcs.dev')).toString().replace(/\/$/, '');
  const cv = getCvData('en');

  const work = [
    ...cv.experience.flatMap((company) =>
      company.roles.map((role) => ({
        name: company.company,
        position: role.title,
        location: company.location,
        description: role.team ? `${role.sector} — ${role.team}` : role.sector,
        ...parsePeriod(role.period),
        highlights: role.bullets.map(formatBullet),
        keywords: role.stack,
      })),
    ),
    ...cv.earlyExperience.map((role) => ({
      name: role.company,
      position: role.role,
      description: role.sector,
      ...parsePeriod(role.period),
      highlights: role.bullets,
      keywords: role.stack,
    })),
  ];

  const resume = {
    $schema: 'https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json',
    basics: {
      name: cv.profile.name,
      label: cv.profile.headline,
      url: siteUrl,
      summary: cv.profile.summary,
      location: {
        city: 'Valladolid',
        region: 'Castilla y León',
        countryCode: 'ES',
      },
      profiles: [
        { network: 'LinkedIn', username: 'marcosdlcs', url: cv.profile.links.linkedin },
        { network: 'GitHub', username: 'marcosDLCS', url: cv.profile.links.github },
        { network: 'Bluesky', username: 'marcosdlcs.bsky.social', url: cv.profile.links.bluesky },
        { network: 'Telegram', username: 'marcosDLCS', url: cv.profile.links.telegram },
        { network: 'Master ATS CV', username: 'curriculum-vitae', url: cv.profile.links.cvRepo },
      ],
    },
    work,
    education: cv.education.map((edu) => ({
      institution: edu.institution,
      area: edu.degree,
      ...parsePeriod(edu.period),
      ...(edu.badge ? { score: edu.badge } : {}),
    })),
    certificates: cv.certifications.map((cert) => ({
      name: cert.name,
      ...(cert.issuer ? { issuer: cert.issuer } : {}),
    })),
    awards: cv.awards.map((award) => ({
      title: award.title,
      awarder: award.issuer,
      ...(award.year ? { date: award.year } : {}),
    })),
    skills: cv.skillGroups.map((group) => ({
      name: group.title,
      keywords: group.items,
    })),
    languages: cv.languages.map((lang) => ({
      language: lang.name,
      fluency: lang.level,
    })),
    projects: cv.projects.map((project) => ({
      name: project.name,
      description: project.bullets[0],
      highlights: project.bullets,
      keywords: project.stack,
      url: project.liveUrl ?? project.repoUrl,
    })),
    volunteer: cv.community.map((item) => {
      const firstLink = item.links[0];
      const resolvedUrl = firstLink
        ? firstLink.external
          ? firstLink.href
          : new URL(firstLink.href, `${siteUrl}/`).toString()
        : undefined;
      return {
        organization: item.title,
        summary: item.description,
        ...(item.period ? parsePeriod(item.period) : {}),
        ...(resolvedUrl ? { url: resolvedUrl } : {}),
      };
    }),
    meta: {
      canonical: `${siteUrl}/cv.json`,
      version: 'v1.0.0',
    },
  };

  return new Response(`${JSON.stringify(resume, null, 2)}\n`, {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
