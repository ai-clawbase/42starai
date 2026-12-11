// Single-source build for 42star.ai (42Star AI, Inc.)
// Compiles JSX/JS with esbuild (no browser Babel, production React), emits static legal/support/SEO pages.
// functions/ is bundled automatically by `wrangler pages deploy` from the repo root.
import { mkdir, rm, readFile, writeFile, copyFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { dirname } from 'node:path';
import { build, transform } from 'esbuild';
import {
  renderHomeHtml,
  renderStaticPages,
  renderRobotsTxt,
  renderSitemapXml,
  renderRedirects,
} from './pages.mjs';

const ORDERED_SOURCES = [
  'data.js',
  'i18n.js',
  'hero.jsx',
  'sections.jsx',
  'embodied.jsx',
  'constellation.jsx',
  'matrix.jsx',
  'why42.jsx',
  'account.jsx',
  'app.jsx',
];

await rm('dist', { recursive: true, force: true });
await mkdir('dist/assets', { recursive: true });

// 1. Pre-compile each module in exact load order (preserving window.* globals cleanly)
const compiledChunks = [];
for (const file of ORDERED_SOURCES) {
  const src = await readFile(file, 'utf8');
  const loader = file.endsWith('.jsx') ? 'jsx' : 'js';
  const res = await transform(src, {
    loader,
    jsx: 'transform',
    target: 'es2020',
    sourcefile: file,
    minify: true,
  });
  compiledChunks.push(`/* ${file} */\n(function(){\n${res.code}\n})();`);
}

const appJs = compiledChunks.join('\n');
await writeFile('dist/assets/app.js', appJs, 'utf8');

// 1b. Pre-compile legal-i18n.js for static legal & support page language sync
const legalI18nSrc = await readFile('legal-i18n.js', 'utf8');
const legalI18nRes = await transform(legalI18nSrc, {
  loader: 'js',
  target: 'es2020',
  sourcefile: 'legal-i18n.js',
  minify: true,
});
await writeFile('dist/assets/legal-i18n.js', legalI18nRes.code, 'utf8');

// 2. Minify styles.css via esbuild
const cssResult = await build({
  entryPoints: ['styles.css'],
  bundle: false,
  minify: true,
  write: false,
  target: ['chrome111', 'safari16.4', 'firefox113'],
});
const stylesCss = cssResult.outputFiles[0].text;
await writeFile('dist/assets/styles.css', stylesCss, 'utf8');

// Short content hash for clean cache busting
const assetVersion = createHash('sha256')
  .update(appJs)
  .update(legalI18nRes.code)
  .update(stylesCss)
  .digest('hex')
  .slice(0, 8);

// 3. Emit homepage with semantic pre-rendered fallback & production React
await writeFile('dist/index.html', renderHomeHtml({ assetVersion }), 'utf8');

// 4. Emit pure-static legal & support pages
const staticPages = renderStaticPages({ assetVersion });
for (const [relPath, html] of Object.entries(staticPages)) {
  const fullPath = `dist/${relPath}`;
  await mkdir(dirname(fullPath), { recursive: true });
  await writeFile(fullPath, html, 'utf8');
}

// 5. Emit SEO / routing / verification files
await writeFile('dist/robots.txt', renderRobotsTxt(), 'utf8');
await writeFile('dist/sitemap.xml', renderSitemapXml(), 'utf8');
await writeFile('dist/_redirects', renderRedirects(), 'utf8');
await copyFile('BingSiteAuth.xml', 'dist/BingSiteAuth.xml');

console.log(
  `Built dist/ (v=${assetVersion}): index.html, assets/app.js (${appJs.length}B), assets/styles.css (${stylesCss.length}B), privacy/, terms/, refund/, support/, robots.txt, sitemap.xml, _redirects, BingSiteAuth.xml`
);
