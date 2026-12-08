import fs from 'node:fs/promises';
import path from 'node:path';

const rawArg = process.argv.slice(2).join('-').trim();
if (!rawArg) {
  console.error('Usage: npm run new-post -- <slug-or-title>');
  process.exit(1);
}

const slugBody = rawArg
  .toLowerCase()
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '');

if (!slugBody) {
  console.error('Error: slug must contain alphanumeric characters.');
  process.exit(1);
}

const now = new Date();
const year = String(now.getFullYear());
const month = String(now.getMonth() + 1).padStart(2, '0');
const day = String(now.getDate()).padStart(2, '0');
const isoDate = `${year}-${month}-${day}`;

const folderName = `${year}_${month}-${slugBody}`;
const fullSlug = `${year}-${month}-${slugBody}`;
const targetDir = path.resolve('src/content/posts', folderName);
const imagesDir = path.join(targetDir, 'images');
const indexPath = path.join(targetDir, 'index.md');

try {
  await fs.access(targetDir);
  console.error(`Error: post directory already exists at ${targetDir}`);
  process.exit(1);
} catch {
  // Expected when directory does not exist yet
}

const title = slugBody
  .split('-')
  .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
  .join(' ');

const template = `---
title: "${title}"
description: "Resumen breve del artículo."
tags: ["technology"]
date: ${isoDate}
lastmod: ${isoDate}
categories:
  - "technology"
slug: "${fullSlug}"
language: "es"
draft: true
---

## Introducción

Escribe aquí el contenido del artículo.
`;

await fs.mkdir(imagesDir, { recursive: true });
await fs.writeFile(path.join(imagesDir, '.gitkeep'), '', 'utf8');
await fs.writeFile(indexPath, template, 'utf8');

console.log(`Created draft post: ${path.relative(process.cwd(), indexPath)}`);
