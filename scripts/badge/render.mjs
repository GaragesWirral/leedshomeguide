// Renders badge.svg to public/badges/featured-2026.png (400x400, shown at 200px) with the site's own font.
import { createRequire } from 'node:module'; const { chromium } = createRequire(import.meta.url)('playwright');
import { readFileSync, mkdirSync, copyFileSync } from 'node:fs';
const root = new URL('../../', import.meta.url).pathname;
const svg = readFileSync(new URL('badge.svg', import.meta.url), 'utf8');
const font = readFileSync(root + 'public/fonts/plus-jakarta-sans-latin-var.woff2').toString('base64');
const html = `<style>@font-face{font-family:"Plus Jakarta Sans";font-weight:200 800;src:url(data:font/woff2;base64,${font}) format("woff2")}html,body{margin:0;background:transparent}svg{display:block}</style>${svg}`;
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 200, height: 200 }, deviceScaleFactor: 2 });
await p.setContent(html); await p.evaluate(() => document.fonts.ready);
mkdirSync(root + 'public/badges', { recursive: true });
await p.screenshot({ path: root + 'public/badges/featured-2026.png', omitBackground: true });
await b.close();
copyFileSync(new URL('badge.svg', import.meta.url).pathname, root + 'public/badges/featured-2026.svg');
console.log('ok');
