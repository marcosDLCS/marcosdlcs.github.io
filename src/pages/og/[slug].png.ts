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

const fontDisplayPath = path.resolve(
  'node_modules/@fontsource/newsreader/files/newsreader-latin-500-normal.woff',
);
const fontRegularPath = path.resolve(
  'node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-400-normal.woff',
);
const fontSemiBoldPath = path.resolve(
  'node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-600-normal.woff',
);

const [fontDisplay, fontRegular, fontSemiBold] = await Promise.all([
  fs.readFile(fontDisplayPath),
  fs.readFile(fontRegularPath),
  fs.readFile(fontSemiBoldPath),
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
          boxSizing: 'border-box',
          width: '1200px',
          height: '630px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px',
          background: 'linear-gradient(135deg, #111110 0%, #161816 58%, #102b25 100%)',
          borderTop: '4px solid #4fd1b5',
          color: '#f2efe9',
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
                borderBottom: '1px solid rgba(168, 162, 152, 0.2)',
                paddingBottom: '24px',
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
                      fontWeight: 600,
                      color: '#f2efe9',
                    },
                    children: [
                      {
                        type: 'svg',
                        props: {
                          width: 40,
                          height: 40,
                          viewBox: '0 0 512 512',
                          fill: 'none',
                          children: [
                            {
                              type: 'rect',
                              props: {
                                x: 0,
                                y: 0,
                                width: 512,
                                height: 512,
                                rx: 116,
                                fill: '#111110',
                              },
                            },
                            {
                              type: 'rect',
                              props: {
                                x: 4,
                                y: 4,
                                width: 504,
                                height: 504,
                                rx: 112,
                                stroke: '#4fd1b5',
                                strokeOpacity: 0.52,
                                strokeWidth: 8,
                              },
                            },
                            {
                              type: 'rect',
                              props: {
                                x: 96,
                                y: 112,
                                width: 60,
                                height: 288,
                                rx: 14,
                                fill: '#fcfbf8',
                              },
                            },
                            {
                              type: 'rect',
                              props: {
                                x: 356,
                                y: 112,
                                width: 60,
                                height: 288,
                                rx: 14,
                                fill: '#ebe6dc',
                              },
                            },
                            {
                              type: 'path',
                              props: {
                                d: 'M108 112H168L256 232V314L108 112Z',
                                fill: '#4fd1b5',
                              },
                            },
                            {
                              type: 'path',
                              props: {
                                d: 'M256 232L344 112H404L256 314V232Z',
                                fill: '#0f5c4d',
                              },
                            },
                            {
                              type: 'path',
                              props: {
                                d: 'M256 344L284 372L256 400L228 372Z',
                                fill: '#f2deb1',
                              },
                            },
                          ],
                        },
                      },
                      {
                        type: 'span',
                        props: {
                          style: { display: 'flex' },
                          children: [
                            { type: 'span', props: { children: 'mdlcs' } },
                            {
                              type: 'span',
                              props: { style: { color: '#4fd1b5' }, children: '.dev' },
                            },
                          ],
                        },
                      },
                    ],
                  },
                },
                {
                  type: 'div',
                  props: {
                    style: {
                      fontSize: '20px',
                      color: '#a8a298',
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
                gap: '22px',
              },
              children: [
                {
                  type: 'div',
                  props: {
                    style: {
                      fontFamily: 'Newsreader',
                      fontSize: title.length > 48 ? '54px' : '64px',
                      fontWeight: 500,
                      lineHeight: 1.08,
                      letterSpacing: '-0.02em',
                      color: '#f2efe9',
                    },
                    children: title,
                  },
                },
                {
                  type: 'div',
                  props: {
                    style: {
                      fontSize: '24px',
                      lineHeight: 1.45,
                      color: '#a8a298',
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
                borderTop: '1px solid rgba(168, 162, 152, 0.2)',
                paddingTop: '24px',
              },
              children: [
                {
                  type: 'div',
                  props: {
                    style: { display: 'flex', gap: '16px' },
                    children: tags.map((tag) => ({
                      type: 'div',
                      props: {
                        style: {
                          color: '#4fd1b5',
                          fontSize: '20px',
                          fontWeight: 600,
                        },
                        children: `#${tag}`,
                      },
                    })),
                  },
                },
                {
                  type: 'div',
                  props: {
                    style: { fontSize: '22px', color: '#a8a298' },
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
        { name: 'Newsreader', data: fontDisplay, weight: 500, style: 'normal' },
        { name: 'Plus Jakarta Sans', data: fontRegular, weight: 400, style: 'normal' },
        { name: 'Plus Jakarta Sans', data: fontSemiBold, weight: 600, style: 'normal' },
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
