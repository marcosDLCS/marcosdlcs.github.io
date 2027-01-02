import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { describe, it } from 'node:test';

const DIST_DIR = path.resolve('dist');
const SITE_ORIGIN = 'https://mdlcs.dev';

function walkHtmlFiles(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkHtmlFiles(full, out);
    } else if (entry.name.endsWith('.html')) {
      out.push(full);
    }
  }
  return out.sort();
}

function parseAttrs(attrString) {
  const attrs = {};
  const attrRe = /([a-zA-Z0-9:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  for (const match of attrString.matchAll(attrRe)) {
    const key = match[1].toLowerCase();
    attrs[key] = match[2] ?? match[3] ?? match[4] ?? '';
  }
  return attrs;
}

function extractTags(html, tagName) {
  const results = [];
  const tagRe = new RegExp(`<${tagName}\\b([^>]*)>`, 'gi');
  for (const match of html.matchAll(tagRe)) {
    results.push(parseAttrs(match[1]));
  }
  return results;
}

function resolveDistPath(rawHref) {
  const withoutFragment = rawHref.split('#')[0].split('?')[0];
  let cleanPath;
  try {
    cleanPath = decodeURIComponent(withoutFragment);
  } catch {
    return null;
  }

  const normalized = path.posix.normalize(cleanPath);
  if (normalized.startsWith('..')) return null;

  const safeRel = normalized.replace(/^\/+/, '');
  const candidate = path.resolve(DIST_DIR, safeRel);
  if (candidate !== DIST_DIR && !candidate.startsWith(`${DIST_DIR}${path.sep}`)) {
    return null;
  }

  if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
    return candidate;
  }

  const indexCandidate = path.join(candidate, 'index.html');
  if (fs.existsSync(indexCandidate) && fs.statSync(indexCandidate).isFile()) {
    return indexCandidate;
  }

  return null;
}

function fileToCanonicalUrl(filePath) {
  const rel = path.relative(DIST_DIR, filePath).split(path.sep).join('/');
  if (rel === 'index.html') return `${SITE_ORIGIN}/`;
  if (rel.endsWith('/index.html')) {
    return `${SITE_ORIGIN}/${rel.slice(0, -'index.html'.length)}`;
  }
  return `${SITE_ORIGIN}/${rel}`;
}

describe('Static HTML, Link, hreflang & Metadata Hygiene', () => {
  assert.ok(
    fs.existsSync(path.join(DIST_DIR, 'index.html')),
    'dist/index.html not found — run `npm run build` before `npm run test:hygiene`.',
  );

  const htmlFiles = walkHtmlFiles(DIST_DIR);
  const htmlByFile = new Map(htmlFiles.map((file) => [file, fs.readFileSync(file, 'utf8')]));

  it('root discoverability and syndication files exist and are valid', () => {
    const cname = fs.readFileSync(path.join(DIST_DIR, 'CNAME'), 'utf8').trim();
    assert.equal(cname, 'mdlcs.dev');

    const robots = fs.readFileSync(path.join(DIST_DIR, 'robots.txt'), 'utf8');
    assert.match(robots, /User-agent:\s*\*/);
    assert.match(robots, /Allow:\s*\//);
    assert.match(robots, /Sitemap:\s*https:\/\/mdlcs\.dev\/sitemap-index\.xml/);

    const llms = fs.readFileSync(path.join(DIST_DIR, 'llms.txt'), 'utf8');
    assert.ok(llms.includes(`${SITE_ORIGIN}/`), 'llms.txt missing home URL');
    assert.ok(llms.includes(`${SITE_ORIGIN}/en/`), 'llms.txt missing English home URL');
    assert.ok(llms.includes(`${SITE_ORIGIN}/ai/`), 'llms.txt missing AI Club URL');
    assert.ok(llms.includes(`${SITE_ORIGIN}/en/ai/`), 'llms.txt missing English AI Club URL');
    assert.ok(llms.includes(`${SITE_ORIGIN}/cv.json`), 'llms.txt missing cv.json URL');

    const cvJson = JSON.parse(fs.readFileSync(path.join(DIST_DIR, 'cv.json'), 'utf8'));
    assert.ok(cvJson.basics?.name, 'cv.json missing basics.name');
    assert.ok(Array.isArray(cvJson.work) && cvJson.work.length > 0, 'cv.json work is empty');
    assert.ok(Array.isArray(cvJson.skills) && cvJson.skills.length > 0, 'cv.json skills is empty');
    assert.equal(cvJson.meta?.canonical, `${SITE_ORIGIN}/cv.json`);

    assert.ok(fs.existsSync(path.join(DIST_DIR, 'index.xml')), 'dist/index.xml missing');
    assert.ok(fs.existsSync(path.join(DIST_DIR, 'sitemap-index.xml')), 'dist/sitemap-index.xml missing');

    const sitemap0Path = path.join(DIST_DIR, 'sitemap-0.xml');
    if (fs.existsSync(sitemap0Path)) {
      const sitemap0 = fs.readFileSync(sitemap0Path, 'utf8');
      assert.ok(!sitemap0.includes('/404'), 'sitemap-0.xml must not include 404');
    }
  });

  it('all internal links and stylesheet/icon references resolve in dist/', () => {
    const broken = [];

    for (const [file, html] of htmlByFile.entries()) {
      const relFile = path.relative(DIST_DIR, file);

      for (const anchor of extractTags(html, 'a')) {
        const href = anchor.href;
        if (!href || !href.startsWith('/') || href.startsWith('//')) continue;
        if (!resolveDistPath(href)) {
          broken.push(`${relFile}: <a href="${href}">`);
        }
      }

      for (const link of extractTags(html, 'link')) {
        const href = link.href;
        if (!href || !href.startsWith('/') || href.startsWith('//')) continue;
        if (!resolveDistPath(href)) {
          broken.push(`${relFile}: <link href="${href}">`);
        }
      }
    }

    assert.deepEqual(broken, [], `Broken internal references:\n${broken.join('\n')}`);
  });

  it('all external links enforce target="_blank" and rel="noopener noreferrer"', () => {
    const violations = [];

    for (const [file, html] of htmlByFile.entries()) {
      const relFile = path.relative(DIST_DIR, file);

      for (const anchor of extractTags(html, 'a')) {
        const href = anchor.href;
        if (!href || !/^https?:\/\//i.test(href)) continue;
        const relTokens = new Set((anchor.rel || '').toLowerCase().split(/\s+/).filter(Boolean));
        if (anchor.target !== '_blank' || !relTokens.has('noopener') || !relTokens.has('noreferrer')) {
          violations.push(`${relFile}: <a href="${href}" target="${anchor.target ?? ''}" rel="${anchor.rel ?? ''}">`);
        }
      }
    }

    assert.deepEqual(violations, [], `External link attribute violations:\n${violations.join('\n')}`);
  });

  it('canonical links and hreflang pairs are valid and reciprocal', () => {
    const alternateByFile = new Map();

    for (const [file, html] of htmlByFile.entries()) {
      const relFile = path.relative(DIST_DIR, file);
      const metas = extractTags(html, 'meta');
      const isNoindex = metas.some(
        (m) => m.name?.toLowerCase() === 'robots' && m.content?.toLowerCase().includes('noindex'),
      );
      const links = extractTags(html, 'link');
      const canonicals = links.filter((l) => l.rel?.toLowerCase() === 'canonical');
      const alternates = links.filter(
        (l) => l.rel?.toLowerCase() === 'alternate' && typeof l.hreflang === 'string' && l.hreflang.length > 0,
      );

      if (isNoindex) {
        assert.equal(canonicals.length, 0, `${relFile}: noindex page must not emit canonical`);
        assert.equal(alternates.length, 0, `${relFile}: noindex page must not emit hreflang`);
        continue;
      }

      assert.equal(canonicals.length, 1, `${relFile}: expected 1 canonical link`);
      assert.equal(canonicals[0].href, fileToCanonicalUrl(file), `${relFile}: canonical mismatch`);

      const byLang = new Map();
      for (const alt of alternates) {
        byLang.set(alt.hreflang, alt.href);
      }

      const esUrl = byLang.get('es');
      const enUrl = byLang.get('en');
      const xDefaultUrl = byLang.get('x-default');

      assert.ok(esUrl, `${relFile}: missing hreflang="es"`);
      assert.ok(enUrl, `${relFile}: missing hreflang="en"`);
      assert.equal(xDefaultUrl, esUrl, `${relFile}: hreflang="x-default" must match es`);

      for (const [lang, targetUrl] of [
        ['es', esUrl],
        ['en', enUrl],
      ]) {
        const parsed = new URL(targetUrl);
        assert.equal(parsed.origin, SITE_ORIGIN, `${relFile}: hreflang="${lang}" origin mismatch`);
        const targetFile = resolveDistPath(parsed.pathname);
        assert.ok(targetFile && htmlByFile.has(targetFile), `${relFile}: hreflang="${lang}" target missing (${targetUrl})`);
      }

      alternateByFile.set(file, { esUrl, enUrl });
    }

    for (const [file, { esUrl, enUrl }] of alternateByFile.entries()) {
      const relFile = path.relative(DIST_DIR, file);
      const esFile = resolveDistPath(new URL(esUrl).pathname);
      const enFile = resolveDistPath(new URL(enUrl).pathname);
      const esPair = alternateByFile.get(esFile);
      const enPair = alternateByFile.get(enFile);

      assert.equal(esPair?.esUrl, esUrl, `${relFile}: non-reciprocal es hreflang`);
      assert.equal(esPair?.enUrl, enUrl, `${relFile}: non-reciprocal en hreflang`);
      assert.equal(enPair?.esUrl, esUrl, `${relFile}: non-reciprocal es hreflang on /en/`);
      assert.equal(enPair?.enUrl, enUrl, `${relFile}: non-reciprocal en hreflang on /en/`);
    }
  });

  it('referrer policy and schema.org JSON-LD are valid on every page', () => {
    const ldJsonRe = /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
    const parsedByRel = new Map();

    for (const [file, html] of htmlByFile.entries()) {
      const relFile = path.relative(DIST_DIR, file).split(path.sep).join('/');
      const metas = extractTags(html, 'meta');
      const hasReferrer = metas.some(
        (m) => m.name?.toLowerCase() === 'referrer' && m.content === 'strict-origin-when-cross-origin',
      );
      assert.ok(hasReferrer, `${relFile}: missing strict-origin-when-cross-origin referrer meta`);

      const matches = Array.from(html.matchAll(ldJsonRe));
      assert.equal(matches.length, 1, `${relFile}: expected 1 JSON-LD block, found ${matches.length}`);

      const parsed = JSON.parse(matches[0][1]);
      assert.equal(parsed['@context'], 'https://schema.org', `${relFile}: invalid JSON-LD @context`);

      if (Array.isArray(parsed['@graph'])) {
        const types = parsed['@graph'].map((node) => node['@type']);
        assert.equal(new Set(types).size, types.length, `${relFile}: duplicate @type in @graph`);
      }

      parsedByRel.set(relFile, parsed);
    }

    for (const [relFile, expectedLang] of [
      ['index.html', 'es-ES'],
      ['en/index.html', 'en-US'],
      ['cv/index.html', 'es-ES'],
      ['en/cv/index.html', 'en-US'],
    ]) {
      const json = parsedByRel.get(relFile);
      assert.ok(json && Array.isArray(json['@graph']), `${relFile}: expected JSON-LD @graph`);
      const profile = json['@graph'].find((n) => n['@type'] === 'ProfilePage');
      const person = json['@graph'].find((n) => n['@type'] === 'Person');
      assert.ok(profile, `${relFile}: missing ProfilePage node`);
      assert.equal(profile.inLanguage, expectedLang, `${relFile}: ProfilePage inLanguage mismatch`);
      assert.ok(person, `${relFile}: missing Person node`);
    }
  });

  it('blog index pages render default pagination (10 per page) and size selector', () => {
    for (const relFile of ['posts/index.html', 'en/posts/index.html']) {
      const fullPath = path.join(DIST_DIR, relFile);
      const html = htmlByFile.get(fullPath);
      assert.ok(html, `${relFile}: missing in dist/`);

      const buttons = extractTags(html, 'button');
      const sizeButtons = buttons.filter((b) => 'data-page-size' in b);
      assert.deepEqual(
        sizeButtons.map((b) => [b['data-page-size'], b['aria-pressed']]),
        [
          ['10', 'true'],
          ['25', 'false'],
          ['all', 'false'],
        ],
        `${relFile}: expected 10 (default), 25, and all page-size buttons`,
      );

      const navs = extractTags(html, 'nav');
      assert.ok(
        navs.some((n) => 'data-blog-pagination' in n),
        `${relFile}: missing data-blog-pagination nav`,
      );

      const divs = extractTags(html, 'div');
      const postItems = divs.filter((d) => 'data-post-item' in d);
      assert.ok(postItems.length > 0, `${relFile}: expected at least one data-post-item`);

      const visibleCount = postItems.filter(
        (d) => !new Set((d.class || '').split(/\s+/).filter(Boolean)).has('hidden'),
      ).length;
      const expectedVisible = Math.min(10, postItems.length);
      assert.equal(
        visibleCount,
        expectedVisible,
        `${relFile}: expected ${expectedVisible} visible post items by default, found ${visibleCount}`,
      );
    }
  });
});
