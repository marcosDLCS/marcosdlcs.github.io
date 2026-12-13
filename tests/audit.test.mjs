import assert from 'node:assert/strict';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { after, before, describe, it } from 'node:test';
import zlib from 'node:zlib';
import * as chromeLauncher from 'chrome-launcher';
import lighthouse from 'lighthouse';

const DIST_DIR = path.resolve('dist');
const AUDIT_DATA_PATH = path.resolve('src/data/audit.json');

const ROUTES = [
  '/',
  '/cv/',
  '/posts/',
  '/ai/',
  '/books/',
  '/mentoring/',
  '/search/',
  '/posts/2026-01-documentation-iii/',
  '/en/',
  '/en/cv/',
  '/en/posts/',
  '/en/ai/',
  '/en/books/',
  '/en/mentoring/',
  '/en/search/',
  '/en/posts/2026-01-documentation-iii/',
  '/404.html',
];

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
};

const COMPRESSIBLE_EXTS = new Set(['.html', '.js', '.mjs', '.css', '.json', '.xml', '.svg', '.txt']);

function resolveStaticFile(urlPathname) {
  const cleanPath = decodeURIComponent(urlPathname.split('?')[0]);
  const safeRelative = path.posix.normalize(cleanPath).replace(/^\/+/, '');
  const candidate = path.resolve(DIST_DIR, safeRelative);

  if (!candidate.startsWith(DIST_DIR)) {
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

function startStaticServer() {
  const server = http.createServer((req, res) => {
    const filePath = resolveStaticFile(req.url || '/');
    if (!filePath) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const isImmutable = filePath.includes(`${path.sep}_astro${path.sep}`);
    const cacheControl = isImmutable ? 'public, max-age=31536000, immutable' : 'public, max-age=600';

    const raw = fs.readFileSync(filePath);
    const acceptEncoding = req.headers['accept-encoding'] || '';

    if (COMPRESSIBLE_EXTS.has(ext) && /\bgzip\b/.test(acceptEncoding)) {
      const zipped = zlib.gzipSync(raw);
      res.writeHead(200, {
        'Content-Type': contentType,
        'Content-Encoding': 'gzip',
        'Cache-Control': cacheControl,
        'Vary': 'Accept-Encoding',
      });
      res.end(zipped);
      return;
    }

    res.writeHead(200, {
      'Content-Type': contentType,
      'Cache-Control': cacheControl,
    });
    res.end(raw);
  });

  return new Promise((resolve, reject) => {
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const address = server.address();
      resolve({ server, port: address.port });
    });
  });
}

function collectFailingAudits(lhr, categoryId) {
  const category = lhr.categories[categoryId];
  if (!category) return [];
  return category.auditRefs
    .filter((ref) => ref.weight > 0)
    .map((ref) => lhr.audits[ref.id])
    .filter((audit) => audit && audit.score !== null && audit.score < 1)
    .map((audit) => `${audit.id} (score=${audit.score}): ${audit.title}`);
}

async function runAudit(url, chromePort) {
  const runnerResult = await lighthouse(url, {
    port: chromePort,
    output: 'json',
    logLevel: 'error',
    onlyCategories: ['performance', 'accessibility'],
  });

  const { lhr } = runnerResult;
  const performance = Math.round((lhr.categories.performance.score ?? 0) * 100);
  const accessibility = Math.round((lhr.categories.accessibility.score ?? 0) * 100);

  return {
    performance,
    accessibility,
    failingPerf: collectFailingAudits(lhr, 'performance'),
    failingA11y: collectFailingAudits(lhr, 'accessibility'),
  };
}

describe('Lighthouse 100/100 Performance & Accessibility Gate', () => {
  let server;
  let baseUrl;
  let chrome;

  before(async () => {
    assert.ok(
      fs.existsSync(path.join(DIST_DIR, 'index.html')),
      'dist/index.html not found — run `npm run build` before `npm run test:audit`.',
    );

    const started = await startStaticServer();
    server = started.server;
    baseUrl = `http://127.0.0.1:${started.port}`;

    chrome = await chromeLauncher.launch({
      chromePath: process.env.CHROME_PATH || undefined,
      chromeFlags: ['--headless=new', '--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage'],
    });

    // Warm up Chrome (renderer, V8, font caches) so the first audited route
    // does not pay cold-start overhead on shared CI runners.
    await runAudit(`${baseUrl}/`, chrome.port);
  }, { timeout: 90_000 });

  after(async () => {
    if (chrome) {
      await chrome.kill();
    }
    if (server) {
      server.closeAllConnections?.();
      await new Promise((resolve) => server.close(resolve));
    }
  });

  it('footer audit metadata matches 100/100 target', () => {
    const auditData = JSON.parse(fs.readFileSync(AUDIT_DATA_PATH, 'utf-8'));
    assert.deepEqual(auditData, { performance: 100, accessibility: 100 });
  });

  for (const route of ROUTES) {
    it(`scores 100/100 on Performance and Accessibility for ${route}`, { timeout: 90_000 }, async () => {
      const targetUrl = `${baseUrl}${route}`;
      const runs = [await runAudit(targetUrl, chrome.port)];

      assert.equal(
        runs[0].accessibility,
        100,
        `${route} Accessibility score was ${runs[0].accessibility}/100.\nFailing audits:\n- ${runs[0].failingA11y.join('\n- ')}`,
      );

      // On transient CI CPU jitter, take 2 additional samples and evaluate the median
      // so at least 2 of 3 runs must still score 100/100.
      if (runs[0].performance < 100) {
        runs.push(await runAudit(targetUrl, chrome.port));
        runs.push(await runAudit(targetUrl, chrome.port));
      }

      for (const run of runs) {
        assert.equal(
          run.accessibility,
          100,
          `${route} Accessibility score was ${run.accessibility}/100.\nFailing audits:\n- ${run.failingA11y.join('\n- ')}`,
        );
      }

      const sortedByPerf = [...runs].sort((a, b) => a.performance - b.performance);
      const medianRun = sortedByPerf[Math.floor(sortedByPerf.length / 2)];
      const scores = runs.map((r) => r.performance).join(', ');

      assert.equal(
        medianRun.performance,
        100,
        `${route} median Performance score was ${medianRun.performance}/100 (runs: [${scores}]).\nFailing audits:\n- ${medianRun.failingPerf.join('\n- ')}`,
      );
    });
  }
});
