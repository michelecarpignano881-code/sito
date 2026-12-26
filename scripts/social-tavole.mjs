// Genera le tavole dei post social con la brand identity Carpi Lab.
// Uso, dalla cartella del sito:  node scripts/social-tavole.mjs social/<cartella>/tavole.json
// Serve Google Chrome (o Chromium). Se non viene trovato: CHROME_PATH=/percorso node scripts/...
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const RADICE = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const FORMATI = {
  instagram: { w: 1080, h: 1350, pad: '60px 72px 64px' },
  // Zona sicura dei video verticali: 14% in alto, 35% in basso, 6% ai lati.
  // Testi e dati restano lì dentro; solo la foto può scendere sotto, dove l'app mostra la didascalia.
  tiktok: { w: 1080, h: 1920, pad: '270px 72px 672px', padFoto: '270px 72px 120px', verticale: true },
};
const TIPI = ['copertina', 'progetto', 'testo', 'chiusura'];

const errore = (msg) => { console.error(`Errore: ${msg}`); process.exit(1); };
const esc = (s = '') => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

function trovaChrome() {
  const candidati = [
    process.env.CHROME_PATH,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/usr/bin/google-chrome', '/usr/bin/chromium', '/opt/pw-browsers/chromium',
  ];
  return candidati.find((p) => p && existsSync(p)) ?? errore('Google Chrome non trovato. Indica il percorso con CHROME_PATH.');
}

// Il disegno del logo è quello del sito: qui si leggono i componenti, così resta uno solo.
const svgDa = (file) => readFileSync(join(RADICE, 'src/components', file), 'utf8').split('---').slice(2).join('---');
const interno = (svg) => svg.slice(svg.indexOf('>', svg.search(/viewBox=/)) + 1, svg.lastIndexOf('</svg>'));
const monogramma = `<svg class="mono" viewBox="0 0 200 200">${interno(svgDa('Monogram.astro')).replace(/\{axes && (<path[\s\S]*?<\/path>)\}/, '$1')}</svg>`;
const scritta = `<svg class="scritta" viewBox="-3.8 -1 63.9 12">${interno(svgDa('Wordmark.astro'))}</svg>`;
const font = readFileSync(join(RADICE, 'templates/social/fonts/osifont-lgpl3fe.ttf')).toString('base64');

async function foto(t, f) {
  // fotoVerticale: ritaglio diverso per il formato 9:16, facoltativo.
  const scelta = (f.verticale && t.fotoVerticale) || t.foto;
  if (!scelta) return '';
  const file = resolve(RADICE, scelta);
  if (!existsSync(file)) errore(`foto non trovata: ${scelta}`);
  const buf = await sharp(file).rotate().resize(1600, 1600, { fit: 'inside', withoutEnlargement: true })
    .flatten({ background: '#FFFFFF' }).toColourspace('srgb').jpeg({ quality: 92 }).toBuffer();
  const adatta = t.adatta === 'contain' ? 'contain' : 'cover';
  return `<div class="foto ${adatta}"><img src="data:image/jpeg;base64,${buf.toString('base64')}" style="object-fit:${adatta};object-position:${esc(t.posizione ?? 'center')}">${t.nota ? `<span class="nota">${esc(t.nota)}</span>` : ''}</div>`;
}

async function pagina(t, i, n, serie, f) {
  const img = await foto(t, f);
  const titolo = `<h1>${esc(t.titolo)}</h1>`;
  const testo = t.testo ? `<p class="testo">${esc(t.testo)}</p>` : '';
  const dl = t.dati?.length ? `<dl>${t.dati.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>` : '';
  const numero = `${i}/${n}`;
  const corpo = {
    copertina: () => `${titolo}${t.sottotitolo ? `<p class="sotto">${esc(t.sottotitolo)}</p>` : ''}${img || `<div class="centro">${monogramma}</div>`}`,
    progetto: () => (f.verticale ? `${titolo}${testo}${dl}${img}` : `${img}${titolo}${testo}${dl}`),
    testo: () => `<div class="centro sx">${titolo}${testo}</div>`,
    chiusura: () => `<div class="centro">${monogramma}${titolo}${testo}</div>`,
  }[t.tipo]();
  return `<!doctype html><html lang="it"><meta charset="utf-8"><style>
@font-face{font-family:osifont;src:url(data:font/ttf;base64,${font})}
*{box-sizing:border-box;margin:0}
html,body{width:${f.w}px;height:${f.h}px;overflow:hidden}
body{--logo-fg:#fff;--logo-cut:#2350A8;font-family:osifont;color:#fff;background:#2350A8;background-image:linear-gradient(#8FB0E822 1px,transparent 1px),linear-gradient(90deg,#8FB0E822 1px,transparent 1px);background-size:20px 20px;padding:${(img && f.padFoto) || f.pad};display:flex;flex-direction:column;gap:32px}
header,footer{display:flex;justify-content:space-between;align-items:center;flex:none;color:#8FB0E8;font-size:30px;letter-spacing:2px;text-transform:uppercase}
main{flex:1;min-height:0;display:flex;flex-direction:column;gap:28px;padding-top:20px}
.scritta{width:310px}.wm-stroke,.mg-fg-stroke{stroke:var(--logo-fg)}.mg-cut-stroke{stroke:var(--logo-cut)}.mg-cut-fill{fill:var(--logo-cut)}.mg-axes{stroke:#8FB0E8}
.mono{width:300px;flex:none}
h1{font-size:${t.tipo === 'progetto' ? 68 : 92}px;line-height:1.2;font-weight:400;font-style:italic;-webkit-text-stroke:3px #fff;text-transform:uppercase;text-wrap:balance;flex:none}
.sotto,.testo{font-size:40px;line-height:1.35;flex:none}.testo{font-size:44px}
.foto{flex:1;min-height:0;position:relative;border:3px solid #fff;background:#fff}
.foto img{position:absolute;inset:0;width:100%;height:100%}
.nota{position:absolute;right:0;${f.verticale ? 'top' : 'bottom'}:0;background:#F4F1E8;color:#1B1F2A;font-size:28px;padding:8px 16px}
.centro{flex:1;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:44px}
.sx{align-items:flex-start;text-align:left}
dl{flex:none;display:flex;background:#fff;color:#1B1F2A;border:3px solid #1B1F2A}
dl div{flex:1 1 auto;padding:14px 20px}dl div+div{border-left:2px solid #1B1F2A}
dt{color:#2350A8;font-size:26px;text-transform:uppercase;letter-spacing:1px}dd{font-size:34px;margin-top:4px}
</style><body><header>${scritta}<span>${esc(serie)}${f.verticale ? ` ${numero}` : ''}</span></header><main>${corpo}</main>${f.verticale ? '' : `<footer><span>Carpi Lab</span><span>${numero}</span></footer>`}
<script>document.fonts.ready.then(()=>{const m=document.querySelector('main'),h=m.querySelector('h1');
const f=m.querySelector('.foto');const fuori=()=>m.scrollHeight>m.clientHeight+1||m.scrollWidth>m.clientWidth+1||(f&&f.clientHeight<${f.verticale ? 760 : 340});
let s=parseFloat(getComputedStyle(h).fontSize);while(fuori()&&s>44)h.style.fontSize=(s-=4)+'px';
document.documentElement.dataset.esito=fuori()?'troppo-testo':'ok'})</script></body></html>`;
}

const ingresso = process.argv[2] ?? errore('indica il file tavole.json');
const dati = JSON.parse(readFileSync(resolve(ingresso), 'utf8'));
const tavole = dati.tavole ?? [];
if (!tavole.length) errore('nessuna tavola nel file.');
tavole.forEach((t, i) => {
  if (!TIPI.includes(t.tipo)) errore(`tavola ${i + 1}: tipo "${t.tipo}" non valido (${TIPI.join(', ')}).`);
  if (!t.titolo) errore(`tavola ${i + 1}: manca il titolo.`);
});
if (JSON.stringify(dati).includes('DA COMPLETARE')) errore('ci sono ancora dati DA COMPLETARE.');
const formati = dati.formati ?? Object.keys(FORMATI);
formati.forEach((n) => FORMATI[n] || errore(`formato "${n}" non valido (${Object.keys(FORMATI).join(', ')}).`));
if (formati.includes('instagram') && tavole.length > 20) errore('Instagram accetta al massimo 20 elementi.');
if (formati.includes('tiktok') && tavole.length > 35) errore('TikTok accetta al massimo 35 foto.');

const chrome = trovaChrome();
const tmp = mkdtempSync(join(tmpdir(), 'tavole-'));
let problemi = 0;
try {
  for (const nome of formati) {
    const f = FORMATI[nome];
    const uscita = join(dirname(resolve(ingresso)), nome);
    mkdirSync(uscita, { recursive: true });
    // Toglie solo le tavole generate in precedenza da questo script.
    readdirSync(uscita).filter((x) => /^tavola_\d{2}\.jpg$/.test(x)).forEach((x) => rmSync(join(uscita, x)));
    for (const [k, t] of tavole.entries()) {
      const html = join(tmp, 't.html');
      const png = join(tmp, 't.png');
      writeFileSync(html, await pagina(t, k + 1, tavole.length, dati.serie ?? '', f));
      const base = ['--headless', ...(process.getuid?.() === 0 ? ['--no-sandbox'] : []), '--disable-gpu', '--hide-scrollbars', `--user-data-dir=${join(tmp, 'profilo')}`, `--window-size=${f.w},${f.h}`, '--virtual-time-budget=3000'];
      const dom = execFileSync(chrome, [...base, `--screenshot=${png}`, '--dump-dom', `file://${html}`], { stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 1 << 28 }).toString();
      const file = join(uscita, `tavola_${String(k + 1).padStart(2, '0')}.jpg`);
      await sharp(png).extract({ left: 0, top: 0, width: f.w, height: f.h }).jpeg({ quality: 93, chromaSubsampling: '4:4:4' }).toFile(file);
      const ok = dom.includes('data-esito="ok"');
      if (!ok) problemi++;
      console.log(`${ok ? 'ok ' : 'DA RIVEDERE (troppo testo) '} ${file}`);
    }
  }
} finally {
  rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
process.exitCode = problemi ? 2 : 0;
