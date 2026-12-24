import fs from 'node:fs/promises';
import path from 'node:path';
import { Resvg } from '@resvg/resvg-js';

const PUBLIC_DIR = path.resolve('public');

/**
 * Generates the master 512x512 SVG brand mark for mdlcs.dev.
 */
export function buildBrandSvg({
  rounded = true,
  includeGrid = true,
  idPrefix = 'mdlcs',
} = {}) {
  const rx = rounded ? 116 : 0;
  const bezelInset = rounded ? 3 : 0;
  const bezelSize = rounded ? 506 : 512;
  const bezelRx = rounded ? 113 : 0;

  const gridLines = includeGrid
    ? `
  <g clip-path="url(#${idPrefix}-clip)" opacity="0.06" stroke="#7ae4cc" stroke-width="1.5">
    <path d="M128 0V512M256 0V512M384 0V512M0 128H512M0 256H512M0 384H512" />
    <path d="M64 0V512M192 0V512M320 0V512M448 0V512M0 64H512M0 192H512M0 320H512M0 448H512" opacity="0.55" />
  </g>`
    : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="none">
  <defs>
    <clipPath id="${idPrefix}-clip">
      <rect width="512" height="512" rx="${rx}" />
    </clipPath>

    <linearGradient id="${idPrefix}-bg" x1="40" y1="24" x2="472" y2="496" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#0c0c0b" />
      <stop offset="56%" stop-color="#111110" />
      <stop offset="100%" stop-color="#132621" />
    </linearGradient>

    <radialGradient id="${idPrefix}-atmos" cx="256" cy="240" r="240" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#0f5c4d" stop-opacity="0.42" />
      <stop offset="52%" stop-color="#1e6f5e" stop-opacity="0.14" />
      <stop offset="100%" stop-color="#111110" stop-opacity="0" />
    </radialGradient>

    <linearGradient id="${idPrefix}-sheen" x1="0" y1="0" x2="360" y2="360" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#fcfbf8" stop-opacity="0.11" />
      <stop offset="45%" stop-color="#7ae4cc" stop-opacity="0.04" />
      <stop offset="100%" stop-color="#111110" stop-opacity="0" />
    </linearGradient>

    <linearGradient id="${idPrefix}-bezel" x1="0" y1="0" x2="512" y2="512" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#7ae4cc" stop-opacity="0.58" />
      <stop offset="50%" stop-color="#0f5c4d" stop-opacity="0.32" />
      <stop offset="100%" stop-color="#4fd1b5" stop-opacity="0.52" />
    </linearGradient>

    <linearGradient id="${idPrefix}-pillar" x1="0" y1="112" x2="0" y2="400" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#fcfbf8" />
      <stop offset="65%" stop-color="#ebe6dc" />
      <stop offset="100%" stop-color="#d7d0c3" />
    </linearGradient>

    <linearGradient id="${idPrefix}-chevron-l" x1="108" y1="112" x2="256" y2="314" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#7ae4cc" />
      <stop offset="55%" stop-color="#4fd1b5" />
      <stop offset="100%" stop-color="#1f8d77" />
    </linearGradient>

    <linearGradient id="${idPrefix}-chevron-r" x1="404" y1="112" x2="256" y2="314" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#4fd1b5" />
      <stop offset="55%" stop-color="#1c7a66" />
      <stop offset="100%" stop-color="#0f5c4d" />
    </linearGradient>

    <radialGradient id="${idPrefix}-spark-halo" cx="256" cy="372" r="56" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#7ae4cc" stop-opacity="0.45" />
      <stop offset="50%" stop-color="#4fd1b5" stop-opacity="0.16" />
      <stop offset="100%" stop-color="#111110" stop-opacity="0" />
    </radialGradient>

    <linearGradient id="${idPrefix}-spark" x1="228" y1="344" x2="284" y2="400" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="#fcfbf8" />
      <stop offset="50%" stop-color="#f2deb1" />
      <stop offset="100%" stop-color="#4fd1b5" />
    </linearGradient>
  </defs>

  <!-- Base warm obsidian squircle -->
  <rect width="512" height="512" rx="${rx}" fill="url(#${idPrefix}-bg)" />
  <rect width="512" height="512" rx="${rx}" fill="url(#${idPrefix}-atmos)" />
  ${gridLines}
  <path d="M0 0H512V220L0 390Z" clip-path="url(#${idPrefix}-clip)" fill="url(#${idPrefix}-sheen)" />

  <!-- Architectural M Pillars -->
  <rect x="96" y="112" width="60" height="288" rx="14" fill="url(#${idPrefix}-pillar)" />
  <rect x="356" y="112" width="60" height="288" rx="14" fill="url(#${idPrefix}-pillar)" />

  <!-- Subtle ambient occlusion where chevron locks onto pillars -->
  <path d="M156 144L178 174L156 204Z" fill="#0c0c0b" opacity="0.45" />
  <path d="M356 144L334 174L356 204Z" fill="#0c0c0b" opacity="0.45" />

  <!-- Interlocking Prism V-Chevron -->
  <path d="M108 112H168L256 232V314L108 112Z" fill="url(#${idPrefix}-chevron-l)" />
  <path d="M256 232L344 112H404L256 314V232Z" fill="url(#${idPrefix}-chevron-r)" />

  <!-- Crisp metallic fold seam & inner V specular highlight -->
  <path d="M256 232V314" stroke="#fcfbf8" stroke-opacity="0.42" stroke-width="2" />
  <path d="M168 112L256 232L344 112" stroke="#fcfbf8" stroke-opacity="0.3" stroke-width="2.5" stroke-linejoin="round" />

  <!-- Luminous AI/Code Diamond Spark -->
  <circle cx="256" cy="372" r="56" fill="url(#${idPrefix}-spark-halo)" />
  <path d="M256 344L284 372L256 400L228 372Z" fill="url(#${idPrefix}-spark)" />
  <path d="M256 344L270 372L256 400L242 372Z" fill="#fcfbf8" fill-opacity="0.45" />

  <!-- Outer botanical pine inner-bezel -->
  ${
    rounded
      ? `<rect x="${bezelInset}" y="${bezelInset}" width="${bezelSize}" height="${bezelSize}" rx="${bezelRx}" stroke="url(#${idPrefix}-bezel)" stroke-width="6" />`
      : `<rect x="3" y="3" width="506" height="506" stroke="url(#${idPrefix}-bezel)" stroke-width="6" opacity="0.7" />`
  }
</svg>
`;
}

function renderPng(svg, size) {
  const resvg = new Resvg(svg, {
    fitTo: { mode: 'width', value: size },
  });
  return resvg.render().asPng();
}

/**
 * Packs multiple PNG frames into a standard multi-resolution ICO binary.
 */
function buildIcoFromPngs(frames) {
  const count = frames.length;
  const headerSize = 6;
  const dirEntrySize = 16;
  const dirSize = headerSize + count * dirEntrySize;

  let offset = dirSize;
  const totalSize = dirSize + frames.reduce((acc, f) => acc + f.png.length, 0);
  const buffer = Buffer.alloc(totalSize);

  // ICONDIR header: reserved=0, type=1 (icon), count
  buffer.writeUInt16LE(0, 0);
  buffer.writeUInt16LE(1, 2);
  buffer.writeUInt16LE(count, 4);

  frames.forEach((frame, idx) => {
    const entryOffset = headerSize + idx * dirEntrySize;
    const dimByte = frame.size >= 256 ? 0 : frame.size;

    buffer.writeUInt8(dimByte, entryOffset + 0); // bWidth
    buffer.writeUInt8(dimByte, entryOffset + 1); // bHeight
    buffer.writeUInt8(0, entryOffset + 2); // bColorCount
    buffer.writeUInt8(0, entryOffset + 3); // bReserved
    buffer.writeUInt16LE(1, entryOffset + 4); // wPlanes
    buffer.writeUInt16LE(32, entryOffset + 6); // wBitCount
    buffer.writeUInt32LE(frame.png.length, entryOffset + 8); // dwBytesInRes
    buffer.writeUInt32LE(offset, entryOffset + 12); // dwImageOffset

    frame.png.copy(buffer, offset);
    offset += frame.png.length;
  });

  return buffer;
}

async function main() {
  const masterSvg = buildBrandSvg({ rounded: true, includeGrid: true, idPrefix: 'mdlcs' });
  const appleSvg = buildBrandSvg({ rounded: false, includeGrid: true, idPrefix: 'mdlcs-apple' });
  const microSvg = buildBrandSvg({ rounded: true, includeGrid: false, idPrefix: 'mdlcs-micro' });

  const icon512 = renderPng(masterSvg, 512);
  const icon192 = renderPng(masterSvg, 192);
  const apple180 = renderPng(appleSvg, 180);
  const png48 = renderPng(microSvg, 48);
  const png32 = renderPng(microSvg, 32);
  const png16 = renderPng(microSvg, 16);

  const icoBuffer = buildIcoFromPngs([
    { size: 16, png: png16 },
    { size: 32, png: png32 },
    { size: 48, png: png48 },
  ]);

  await Promise.all([
    fs.writeFile(path.join(PUBLIC_DIR, 'favicon.svg'), masterSvg, 'utf8'),
    fs.writeFile(path.join(PUBLIC_DIR, 'icon-512.png'), icon512),
    fs.writeFile(path.join(PUBLIC_DIR, 'icon-192.png'), icon192),
    fs.writeFile(path.join(PUBLIC_DIR, 'apple-touch-icon.png'), apple180),
    fs.writeFile(path.join(PUBLIC_DIR, 'favicon-32x32.png'), png32),
    fs.writeFile(path.join(PUBLIC_DIR, 'favicon-16x16.png'), png16),
    fs.writeFile(path.join(PUBLIC_DIR, 'favicon.ico'), icoBuffer),
  ]);

  console.log('Generated brand assets in public/:');
  console.log(' - favicon.svg');
  console.log(` - icon-512.png (${icon512.length} bytes)`);
  console.log(` - icon-192.png (${icon192.length} bytes)`);
  console.log(` - apple-touch-icon.png (${apple180.length} bytes)`);
  console.log(` - favicon-32x32.png (${png32.length} bytes)`);
  console.log(` - favicon-16x16.png (${png16.length} bytes)`);
  console.log(` - favicon.ico (${icoBuffer.length} bytes)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
