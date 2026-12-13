import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { getCvData, type CvBullet } from '../data/cv';
import { getPublishedPosts } from '../utils/posts';

function formatBullet(bullet: CvBullet): string {
  return typeof bullet === 'string' ? bullet : `**${bullet.label}:** ${bullet.text}`;
}

export async function GET(context: APIContext) {
  const siteUrl = (context.site ?? new URL('https://mdlcs.dev')).toString().replace(/\/$/, '');
  const cv = getCvData('en');
  const posts = await getPublishedPosts();
  const books = await getCollection('books');
  const aiResources = await getCollection('aiResources');
  const aiBooksCount = books.filter((b) => b.data.category === 'IA').length;
  const aiClubCount = aiBooksCount + aiResources.length;

  const lines: string[] = [
    `# ${cv.profile.name} — mdlcs.dev`,
    '',
    `> ${cv.profile.headline}. ${cv.profile.summary}`,
    '',
    '## Site & Profile',
    '',
    `- Home (ES): ${siteUrl}/`,
    `- Home (EN): ${siteUrl}/en/`,
    `- Resume / CV (ES): ${siteUrl}/cv/`,
    `- Resume / CV (EN): ${siteUrl}/en/cv/`,
    `- Resume JSON (JSON Resume): ${siteUrl}/cv.json`,
    `- Master ATS CV Repo: ${cv.profile.links.cvRepo} (cv-es.md, cv-en.md)`,
    `- LinkedIn: ${cv.profile.links.linkedin}`,
    `- GitHub: ${cv.profile.links.github}`,
    `- RSS Feed: ${siteUrl}/index.xml`,
    `- Sitemap: ${siteUrl}/sitemap-index.xml`,
    '',
    '## Highlights',
    '',
    ...cv.profile.highlights.map((h) => `- **${h.label}:** ${h.value} — ${h.detail}`),
    '',
    '## Core Technical Skills',
    '',
    ...cv.skillGroups.map((g) => `- **${g.title}:** ${g.items.join(', ')}`),
    '',
    '## Experience',
    '',
  ];

  for (const company of cv.experience) {
    for (const role of company.roles) {
      lines.push(`### ${company.company} — ${role.title} (${role.period})`);
      lines.push(`Location: ${company.location} | Sector: ${role.sector}`);
      if (role.team) {
        lines.push(`Team: ${role.team}`);
      }
      lines.push('');
      for (const bullet of role.bullets) {
        lines.push(`- ${formatBullet(bullet)}`);
      }
      lines.push(`- Stack: ${role.stack.join(', ')}`);
      lines.push('');
    }
  }

  lines.push('## Featured Projects', '');
  for (const project of cv.projects) {
    const liveSuffix = project.liveUrl ? ` | Live: ${project.liveUrl}` : '';
    lines.push(`- **${project.name}** (${project.repoUrl}${liveSuffix}): ${project.bullets.join(' ')} Stack: ${project.stack.join(', ')}.`);
  }

  lines.push(
    '',
    '## Mentoring, AI Club & Reading Club',
    '',
    `- Volunteer IT Mentoring (ES): ${siteUrl}/mentoring/`,
    `- Volunteer IT Mentoring (EN): ${siteUrl}/en/mentoring/`,
    `- AI Club (${aiClubCount} curated resources, ES): ${siteUrl}/ai/`,
    `- AI Club (${aiClubCount} curated resources, EN): ${siteUrl}/en/ai/`,
    `- Reading Club (${books.length} curated books, ES): ${siteUrl}/books/`,
    `- Reading Club (${books.length} curated books, EN): ${siteUrl}/en/books/`,
    '',
    '## Published Articles',
    '',
    ...posts.map(
      (post) =>
        `- [${post.data.title}](${siteUrl}/posts/${post.data.slug}/) (${post.data.date.toISOString().slice(0, 10)}, ${post.data.language.toUpperCase()}): ${post.data.description}`,
    ),
  );

  return new Response(`${lines.join('\n')}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
