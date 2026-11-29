import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPublishedPosts } from '../utils/posts';

export async function GET(context: APIContext) {
  const posts = await getPublishedPosts();
  return rss({
    title: 'mdlcs.dev',
    description:
      'Blog personal de Marcos de la Calle sobre ingeniería de software, arquitectura, deuda técnica y documentación.',
    site: context.site ?? 'https://mdlcs.dev',
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.description,
      link: `/posts/${post.data.slug}/`,
      categories: [...new Set([...post.data.categories, ...post.data.tags])],
    })),
    customData: '<language>es-es</language>',
  });
}
