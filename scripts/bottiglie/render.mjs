// Rigenera le immagini delle bottiglie: node scripts/bottiglie/render.mjs (serve Playwright con Chromium)
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import { mkdir, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import sharp from 'sharp';
const { chromium } = createRequire(import.meta.url)('playwright');

const root = fileURLToPath(new URL('../../', import.meta.url));
const out = path.join(root, 'src/content/about/bottles');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png' };
const server = createServer(async (q, r) => {
  const f = path.join(root, path.normalize(new URL(q.url, 'http://x').pathname));
  try { const b = await readFile(f); r.writeHead(200, { 'content-type': types[path.extname(f)] ?? 'application/octet-stream' }); r.end(b); } catch { r.writeHead(404); r.end(); }
}).listen(0, '127.0.0.1');
await new Promise((ok) => server.once('listening', ok));
const browser = await chromium.launch({ args: ['--enable-unsafe-swiftshader', '--use-gl=angle', '--use-angle=swiftshader'] });
const page = await browser.newPage();
page.on('pageerror', (e) => console.error(e.message));
page.on('console', (m) => m.type() === 'error' && console.error(m.text()));
await page.goto(`http://127.0.0.1:${server.address().port}/scripts/bottiglie/bottiglie.html`);
await page.waitForFunction('window.ready', null, { timeout: 30000 });
await mkdir(out, { recursive: true });
for (const n of await page.evaluate('names')) {
  const png = Buffer.from((await page.evaluate((x) => window.draw(x), n)).split(',')[1], 'base64');
  const i = await sharp(png).webp({ quality: 84, alphaQuality: 90 }).toFile(path.join(out, `${n}.webp`));
  console.log(n, i.width, i.height, i.size);
}
await browser.close(); server.close();
