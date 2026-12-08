import { getCollection, type CollectionEntry } from 'astro:content';
import { formatDate } from '../i18n/utils';

export type PostEntry = CollectionEntry<'posts'>;

export async function getPublishedPosts(): Promise<PostEntry[]> {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function formatDateEs(date: Date): string {
  return formatDate(date, 'es');
}

export function collectTaxonomyCounts(
  posts: PostEntry[],
  field: 'tags' | 'categories',
): Array<{ name: string; count: number }> {
  const counts = new Map<string, number>();
  for (const post of posts) {
    for (const item of post.data[field]) {
      counts.set(item, (counts.get(item) ?? 0) + 1);
    }
  }
  return Array.from(counts.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'es'));
}
