import fs from 'node:fs';
import path from 'node:path';

const PAGEFIND_DIR = path.resolve('dist/pagefind');
const UNUSED_BUNDLES = [
  'pagefind-ui.js',
  'pagefind-ui.css',
  'pagefind-modular-ui.js',
  'pagefind-modular-ui.css',
  'pagefind-component-ui.js',
  'pagefind-component-ui.css',
  'pagefind-highlight.js',
];

let removedCount = 0;
let savedBytes = 0;

for (const file of UNUSED_BUNDLES) {
  const filePath = path.join(PAGEFIND_DIR, file);
  if (fs.existsSync(filePath)) {
    savedBytes += fs.statSync(filePath).size;
    fs.rmSync(filePath);
    removedCount += 1;
  }
}

const savedKb = (savedBytes / 1024).toFixed(1);
console.log(`Pruned ${removedCount} unused Pagefind UI files (${savedKb} KB).`);
