// 只把公开文件放进 dist/：原站是单文件 index.html（内联 React + Babel）。
// functions/ 由 wrangler pages deploy 在项目根目录自动打包。
import { mkdir, rm, copyFile } from 'node:fs/promises';
await rm('dist', { recursive: true, force: true });
await mkdir('dist');
for (const f of ['index.html', 'BingSiteAuth.xml']) await copyFile(f, `dist/${f}`);
console.log('dist/: index.html, BingSiteAuth.xml');
