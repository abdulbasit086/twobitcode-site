#!/usr/bin/env node
/*
 * Static site build. No dependencies.
 *
 *   node scripts/build.mjs           build into dist/
 *   node scripts/build.mjs --serve   build, serve on http://localhost:8080 and rebuild on changes
 *
 * Every module in src/pages exports a page object:
 *   { path, title, description, render(ctx) => html, ...options }
 * and is written to dist/<path>/index.html (or dist/<path> when the path ends in .html).
 */
import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import { createServer } from 'node:http';
import { cp, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { existsSync, watch } from 'node:fs';
import { dirname, extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(ROOT, 'src');
const OUT = join(ROOT, 'dist');

const load = file => import(pathToFileURL(file).href);

async function build() {
  const started = performance.now();
  const data = await load(join(SRC, 'site.mjs'));
  const { layout } = await load(join(SRC, 'layout.mjs'));

  await rm(OUT, { recursive: true, force: true });
  await mkdir(OUT, { recursive: true });
  await cp(join(SRC, 'assets'), join(OUT, 'assets'), { recursive: true });
  // src/static/ is copied to the site root unchanged (self-contained sub-sites, e.g. /concept/).
  if (existsSync(join(SRC, 'static'))) await cp(join(SRC, 'static'), OUT, { recursive: true });

  // Cache-busting: /assets/x.css → /assets/x.css?v=<content hash>
  const hashes = new Map();
  const asset = async p => {
    if (!hashes.has(p)) {
      const buf = await readFile(join(SRC, p));
      hashes.set(p, createHash('sha256').update(buf).digest('hex').slice(0, 10));
    }
    return `${p}?v=${hashes.get(p)}`;
  };

  const files = (await readdir(join(SRC, 'pages'))).filter(f => f.endsWith('.mjs')).sort();
  const pages = [];
  for (const f of files) {
    const page = (await load(join(SRC, 'pages', f))).default;
    for (const p of [page.path, ...(page.styles || []), ...(page.scripts || [])]) if (typeof p !== 'string') throw new Error(`${f}: bad path ${p}`);
    pages.push(page);
  }

  // Resolve asset URLs up front so the (synchronous) templates can use them.
  const all = ['/assets/css/styles.css', '/assets/js/config.js', '/assets/js/main.js', ...pages.flatMap(p => [...(p.styles || []), ...(p.scripts || [])])];
  await Promise.all(all.map(asset));
  const ctx = { ...data, year: new Date().getFullYear(), asset: p => `${p}?v=${hashes.get(p) ?? ''}` };

  for (const page of pages) {
    const html = layout(page, page.render(ctx), ctx);
    const target = page.path.endsWith('.html') ? join(OUT, page.path) : join(OUT, page.path, 'index.html');
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, html);
  }

  const today = new Date().toISOString().slice(0, 10);
  const indexed = pages.filter(p => !p.noindex);
  await writeFile(join(OUT, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${indexed.map(p =>
      `  <url><loc>${data.site.url}${p.path}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`);
  await writeFile(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${data.site.url}/sitemap.xml\n`);

  console.log(`built ${pages.length} pages in ${Math.round(performance.now() - started)} ms → dist/`);
}

const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8',
};

function serve(port = Number(process.env.PORT) || 8080) {
  createServer(async (req, res) => {
    const url = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    let file = normalize(join(OUT, url));
    if (!file.startsWith(OUT + sep) && file !== OUT) { res.writeHead(403).end(); return; }
    if (url.endsWith('/')) file = join(file, 'index.html');
    else if (!extname(file) && existsSync(join(file, 'index.html'))) { res.writeHead(301, { Location: url + '/' }).end(); return; }
    try {
      const body = await readFile(file);
      res.writeHead(200, { 'Content-Type': TYPES[extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' }).end(body);
    } catch {
      res.writeHead(404, { 'Content-Type': TYPES['.html'] }).end(await readFile(join(OUT, '404.html')).catch(() => 'Not found'));
    }
  }).listen(port, () => console.log(`serving dist/ on http://localhost:${port}`));

  let timer;
  watch(SRC, { recursive: true }, () => {
    clearTimeout(timer);
    // Rebuild in a fresh process so edits to any imported module are picked up.
    timer = setTimeout(() => execFile(process.execPath, [fileURLToPath(import.meta.url)], (err, out, errOut) => {
      process.stdout.write(out); if (err) process.stderr.write(errOut);
    }), 120);
  });
}

await build();
if (process.argv.includes('--serve')) serve();
