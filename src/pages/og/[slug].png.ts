import fs from 'node:fs/promises';
import path from 'node:path';
import type { APIRoute, GetStaticPaths } from 'astro';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { getPublishedPosts } from '../../utils/posts';
import { formatReadingTime } from '../../utils/readingTime';

interface OgProps {
  title: string;
  description: string;
  tags: string[];
  meta: string;
}

const fontRegularPath = path.resolve(
  'node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-400-normal.woff',
);
const fontBoldPath = path.resolve(
  'node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-700-normal.woff',
);

const [fontRegular, fontBold] = await Promise.all([
  fs.readFile(fontRegularPath),
  fs.readFile(fontBoldPath),
]);

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = await getPublishedPosts();

  const postPaths = posts.map((post) => ({
    params: { slug: post.data.slug },
    props: {
      title: post.data.title,
      description: post.data.description,
      tags: post.data.tags.slice(0, 3),
      meta: formatReadingTime(post.body, post.data.language),
    } satisfies OgProps,
  }));

  return [
    ...postPaths,
    {
      params: { slug: 'default' },
      props: {
        title: 'mdlcs.dev — Ingeniería de software, arquitectura y tecnología',
        description:
          'Blog personal de Marcos de la Calle sobre desarrollo de software, buenas prácticas, CI/CD y documentación.',
        tags: ['java', 'kotlin', 'architecture'],
        meta: 'Blog personal · es-ES',
      } satisfies OgProps,
    },
    {
      params: { slug: 'default-en' },
      props: {
        title: 'mdlcs.dev — Software engineering, architecture, and technology',
        description:
          'Personal blog of Marcos de la Calle on software development, best practices, CI/CD, and documentation.',
        tags: ['java', 'kotlin', 'architecture'],
        meta: 'Personal blog · en-US',
      } satisfies OgProps,
    },
  ];
};

export const GET: APIRoute = async ({ props }) => {
  const { title, description, tags, meta } = props as OgProps;
  const trimmedDesc =
    description.length > 155 ? `${description.slice(0, 152)}...` : description;

  const svg = await satori(
    {
      type: 'div',
      props: {
        style: {
          width: '1200px',
          height: '630px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px',
          background: 'linear-gradient(135deg, #0b1120 0%, #111827 60%, #134e4a 100%)',
          color: '#f1f5f9',
          fontFamily: 'Plus Jakarta Sans',
        },
        children: [
          {
            type: 'div',
            props: {
              style: {
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              },
              children: [
                {
                  type: 'div',
                  props: {
                    style: {
                      display: 'flex',
                      alignItems: 'center',
                      gap: '14px',
                      fontSize: '28px',
                      fontWeight: 700,
                      color: '#2dd4bf',
                    },
                    children: [
                      {
                        type: 'div',
                        props: {
                          style: {
                            width: '14px',
                            height: '14px',
                            borderRadius: '9999px',
                            backgroundColor: '#2dd4bf',
                          },
                        },
                      },
                      { type: 'span', props: { children: 'mdlcs.dev' } },
                    ],
                  },
                },
                {
                  type: 'div',
                  props: {
                    style: {
                      fontSize: '22px',
                      color: '#94a3b8',
                    },
                    children: meta,
                  },
                },
              ],
            },
          },
          {
            type: 'div',
            props: {
              style: {
                display: 'flex',
                flexDirection: 'column',
                gap: '20px',
              },
              children: [
                {
                  type: 'div',
                  props: {
                    style: {
                      fontSize: title.length > 48 ? '48px' : '56px',
                      fontWeight: 700,
                      lineHeight: 1.15,
                      color: '#ffffff',
                    },
                    children: title,
                  },
                },
                {
                  type: 'div',
                  props: {
                    style: {
                      fontSize: '24px',
                      lineHeight: 1.4,
                      color: '#cbd5e1',
                    },
                    children: trimmedDesc,
                  },
                },
              ],
            },
          },
          {
            type: 'div',
            props: {
              style: {
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderTop: '1px solid rgba(148, 163, 184, 0.25)',
                paddingTop: '24px',
              },
              children: [
                {
                  type: 'div',
                  props: {
                    style: { display: 'flex', gap: '12px' },
                    children: tags.map((tag) => ({
                      type: 'div',
                      props: {
                        style: {
                          padding: '6px 16px',
                          borderRadius: '9999px',
                          backgroundColor: 'rgba(45, 212, 191, 0.14)',
                          border: '1px solid rgba(45, 212, 191, 0.35)',
                          color: '#5eead4',
                          fontSize: '20px',
                        },
                        children: `#${tag}`,
                      },
                    })),
                  },
                },
                {
                  type: 'div',
                  props: {
                    style: { fontSize: '22px', color: '#94a3b8' },
                    children: 'Marcos de la Calle',
                  },
                },
              ],
            },
          },
        ],
      },
    },
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'Plus Jakarta Sans', data: fontRegular, weight: 400, style: 'normal' },
        { name: 'Plus Jakarta Sans', data: fontBold, weight: 700, style: 'normal' },
      ],
    },
  );

  const png = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();

  return new Response(new Uint8Array(png), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
};
