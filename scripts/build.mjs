import { mkdir, rm, copyFile, writeFile } from 'node:fs/promises';
import { build } from 'esbuild';
import { languages } from '../src/content.mjs';
import { render, privacy } from '../src/render.mjs';

await rm('dist', { recursive: true, force: true });
await mkdir('dist', { recursive: true });
for (const file of ['site.css', 'client.js', '_headers', 'BingSiteAuth.xml']) await copyFile(`public/${file}`, `dist/${file}`);
for (const locale of languages) {
  const directory = `dist${locale.path}`;
  await mkdir(directory, { recursive: true });
  await writeFile(`${directory}/index.html`, render(locale));
  await mkdir(`${directory}/privacy`, { recursive: true });
  await writeFile(`${directory}/privacy/index.html`, privacy(locale));
}
await writeFile('dist/robots.txt', 'User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: https://42star.ai/sitemap.xml\n');
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${languages.map(l => `<url><loc>https://42star.ai${l.path}</loc></url>`).join('')}</urlset>`);
await writeFile('dist/_routes.json', JSON.stringify({ version: 1, include: ['/api/*'], exclude: [] }));
await build({ entryPoints: ['src/worker.ts'], outfile: 'dist/_worker.js', bundle: true,
  format: 'esm', platform: 'browser', target: 'es2022', minify: true });
console.log(`Built ${languages.length} language routes, privacy pages, static assets and the Pages API worker.`);
