// Interazioni del sito: tema, header, comparsa allo scroll, inclinazione delle card,
// barra di lettura, torna su, fasi animate in home, galleria a schermo intero.
// Tutto funziona anche senza JavaScript: lo script aggiunge solo effetti.
import { numbered, type Label } from '../lib/callouts';

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(pointer: fine)').matches;
const root = document.documentElement;

/* ---------- Tema chiaro/scuro ---------- */
function currentTheme(): 'light' | 'dark' {
  const t = root.dataset.theme;
  if (t === 'light' || t === 'dark') return t;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}
document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const next = currentTheme() === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try {
      localStorage.setItem('theme', next);
    } catch {
      /* archivio non disponibile: il tema vale solo per questa pagina */
    }
  });
});

/* ---------- Header, torna su, barra di lettura ---------- */
const header = document.querySelector<HTMLElement>('.site-header');
const toTop = document.querySelector<HTMLButtonElement>('[data-to-top]');
const progress = document.querySelector<HTMLElement>('[data-read-progress]');
// L'intestazione cambia altezza con lo spazio (telefono, pieghevole aperto o chiuso, rotazione)
if (header && 'ResizeObserver' in window) {
  new ResizeObserver(() => root.style.setProperty('--header-h', `${header.offsetHeight}px`)).observe(header);
}
let ticking = false;
function onScroll() {
  const y = window.scrollY;
  header?.classList.toggle('scrolled', y > 8);
  toTop?.classList.toggle('show', y > 600);
  if (progress) {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
  }
  updateTimeline();
  ticking = false;
}
window.addEventListener(
  'scroll',
  () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(onScroll);
    }
  },
  { passive: true },
);
window.addEventListener('resize', onScroll); // rotazione o apertura del pieghevole
toTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));

/* ---------- Linea del processo che si riempie ---------- */
const timeline = document.querySelector<HTMLElement>('.timeline');
let fill: HTMLElement | null = null;
if (timeline) {
  fill = document.createElement('span');
  fill.className = 'timeline-fill';
  fill.setAttribute('aria-hidden', 'true');
  timeline.prepend(fill);
}
function updateTimeline() {
  if (!timeline || !fill) return;
  const r = timeline.getBoundingClientRect();
  const seen = window.innerHeight * 0.7 - r.top;
  fill.style.height = `${Math.max(0, Math.min(r.height, seen))}px`;
}

/* ---------- Comparsa allo scroll ---------- */
const revealTargets = document.querySelectorAll<HTMLElement>(
  'main .card, main .step, .specs, .buybox, .gallery a, .machine, .material, .section > h2, .project-main > section > h2, .about .prose > *, .lab > h2',
);
if (!reduceMotion && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  // Ritardo a scaletta per gli elementi dello stesso gruppo (card in griglia, foto)
  const groupIndex = new Map<Element, number>();
  revealTargets.forEach((el) => {
    const parent = el.parentElement!;
    const i = groupIndex.get(parent) ?? 0;
    groupIndex.set(parent, i + 1);
    el.style.setProperty('--delay', `${Math.min(i, 6) * 70}ms`);
    el.classList.add('reveal');
    io.observe(el);
  });
} else {
  revealTargets.forEach((el) => el.classList.add('visible'));
}

/* ---------- Inclinazione 3D delle card ---------- */
if (finePointer && !reduceMotion) {
  document.querySelectorAll<HTMLElement>('.card').forEach((card) => {
    card.addEventListener('mousemove', (ev) => {
      const r = card.getBoundingClientRect();
      const x = (ev.clientX - r.left) / r.width - 0.5;
      const y = (ev.clientY - r.top) / r.height - 0.5;
      card.style.transform = `translateY(-4px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

/* ---------- Fasi del processo in home: si accendono una dopo l'altra ---------- */
const strip = document.querySelectorAll<HTMLElement>('.process-strip span');
if (strip.length && !reduceMotion) {
  let i = 0;
  let paused = false;
  strip.forEach((s) => {
    s.addEventListener('mouseenter', () => {
      paused = true;
      strip.forEach((o) => o.classList.remove('active'));
    });
    s.addEventListener('mouseleave', () => (paused = false));
  });
  setTimeout(() => {
    setInterval(() => {
      if (paused) return;
      strip.forEach((s, k) => s.classList.toggle('active', k === i));
      i = (i + 1) % strip.length;
    }, 1100);
  }, 2400);
}

/* ---------- Galleria a schermo intero ---------- */
const lbLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('a[data-lightbox]'));
if (lbLinks.length) {
  const it = document.documentElement.lang === 'it'; // etichette nella lingua della pagina
  const dlg = document.createElement('dialog');
  dlg.className = 'lightbox';
  dlg.innerHTML = `
    <div class="lightbox-stage">
      <span class="lb-count"></span>
      <span class="lb-frame"><img alt="" /></span>
      <button type="button" class="lb-close" aria-label="${it ? 'Chiudi' : 'Close'}">✕</button>
      <button type="button" class="lb-prev" aria-label="${it ? 'Foto precedente' : 'Previous photo'}">‹</button>
      <button type="button" class="lb-next" aria-label="${it ? 'Foto successiva' : 'Next photo'}">›</button>
    </div>
    <ol class="callout-legend lb-legend"></ol>
    <p class="lightbox-caption"></p>`;
  document.body.append(dlg);
  const img = dlg.querySelector('img')!;
  const frame = dlg.querySelector<HTMLElement>('.lb-frame')!;
  // Etichette dei pezzi: stesso disegno del componente Callouts.astro
  const legendEl = dlg.querySelector<HTMLElement>('.lb-legend')!;
  const drawLabels = (labels: Label[]) => {
    frame.querySelector('.callouts')?.remove();
    const { items, legend } = numbered(labels);
    legendEl.replaceChildren(
      ...legend.map((l) => {
        const li = document.createElement('li');
        const num = document.createElement('span');
        num.className = 'callout-num';
        num.textContent = String(l.n);
        li.append(num, l.text);
        return li;
      }),
    );
    legendEl.hidden = !legend.length;
    if (!items.length) return;
    const ns = 'http://www.w3.org/2000/svg';
    const layer = document.createElement('span');
    layer.className = 'callouts';
    layer.setAttribute('aria-hidden', 'true');
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 100 100');
    svg.setAttribute('preserveAspectRatio', 'none');
    layer.append(svg);
    items.forEach((l, i) => {
      for (const cls of ['callout-halo', 'callout-line']) {
        const line = document.createElementNS(ns, 'line');
        line.setAttribute('class', cls);
        line.setAttribute('x1', String(l.x));
        line.setAttribute('y1', String(l.y));
        line.setAttribute('x2', String(l.lx));
        line.setAttribute('y2', String(l.ly));
        svg.append(line);
      }
      const dot = document.createElement('span');
      dot.className = 'callout-dot';
      dot.style.cssText = `left:${l.x}%;top:${l.y}%`;
      const tag = document.createElement('span');
      tag.className = 'callout-tag';
      tag.dataset.n = String(l.n);
      tag.style.cssText = `left:${l.lx}%;top:${l.ly}%;--i:${i}`;
      const name = document.createElement('span');
      name.className = 'callout-name';
      name.textContent = l.text;
      tag.append(name);
      layer.append(dot, tag);
    });
    frame.append(layer);
  };
  const caption = dlg.querySelector<HTMLElement>('.lightbox-caption')!;
  const count = dlg.querySelector<HTMLElement>('.lb-count')!;
  const prev = dlg.querySelector<HTMLButtonElement>('.lb-prev')!;
  const next = dlg.querySelector<HTMLButtonElement>('.lb-next')!;
  let index = 0;

  const show = (i: number) => {
    index = (i + lbLinks.length) % lbLinks.length;
    const a = lbLinks[index];
    const alt = a.querySelector('img')?.alt ?? '';
    img.src = a.href;
    img.alt = alt;
    drawLabels(a.dataset.labels ? (JSON.parse(a.dataset.labels) as Label[]) : []);
    caption.textContent = alt;
    count.textContent = `${index + 1} / ${lbLinks.length}`;
    // riavvia l'animazione dell'immagine
    img.style.animation = 'none';
    void img.offsetWidth;
    img.style.animation = '';
  };
  const single = lbLinks.length === 1;
  prev.hidden = single;
  next.hidden = single;
  count.hidden = single;

  lbLinks.forEach((a, i) =>
    a.addEventListener('click', (ev) => {
      ev.preventDefault();
      show(i);
      dlg.showModal();
    }),
  );
  dlg.querySelector('.lb-close')!.addEventListener('click', () => dlg.close());
  prev.addEventListener('click', () => show(index - 1));
  next.addEventListener('click', () => show(index + 1));
  dlg.addEventListener('click', (ev) => {
    if (ev.target === dlg || ev.target === dlg.querySelector('.lightbox-stage')) dlg.close();
  });
  dlg.addEventListener('keydown', (ev) => {
    if (ev.key === 'ArrowLeft') show(index - 1);
    if (ev.key === 'ArrowRight') show(index + 1);
  });
  // Scorrimento con il dito
  let startX = 0;
  let startY = 0;
  let swiping = false;
  dlg.addEventListener('touchstart', (ev) => {
    // con due dita, o a foto già ingrandita, si sta usando lo zoom: non cambiare foto
    swiping = ev.touches.length === 1 && (window.visualViewport?.scale ?? 1) < 1.05;
    startX = ev.touches[0].clientX;
    startY = ev.touches[0].clientY;
  }, { passive: true });
  dlg.addEventListener('touchend', (ev) => {
    const dx = ev.changedTouches[0].clientX - startX;
    const dy = ev.changedTouches[0].clientY - startY;
    if (swiping && !single && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) show(index + (dx < 0 ? 1 : -1));
    swiping = false;
  });
}

/* ---------- Condividi il progetto ---------- */
document.querySelectorAll<HTMLButtonElement>('[data-share]').forEach((btn) => {
  const label = btn.querySelector('span')!;
  const original = label.textContent ?? '';
  btn.addEventListener('click', async () => {
    const data = { title: btn.dataset.title ?? document.title, url: location.href };
    try {
      if (navigator.share && window.matchMedia('(pointer: coarse)').matches) {
        await navigator.share(data);
        return;
      }
      await navigator.clipboard.writeText(location.href);
      label.textContent = btn.dataset.done ?? '';
      btn.classList.add('done');
      setTimeout(() => {
        label.textContent = original;
        btn.classList.remove('done');
      }, 2000);
    } catch {
      /* condivisione annullata o appunti non disponibili */
    }
  });
});

/* ---------- Suono del clic, come quello di un mouse ----------
   Generato al volo con Web Audio (nessun file da scaricare):
   uno scatto secco quando premi, uno più leggero quando rilasci.
   Si può spegnere con il pulsante nell'intestazione; la scelta resta salvata. */
let soundOn = true;
try {
  soundOn = localStorage.getItem('clickSound') !== 'off';
} catch {
  /* archivio non disponibile: suono attivo */
}
let audio: AudioContext | null = null;
let clickBuffer: AudioBuffer | null = null;
const getAudio = () => {
  if (!audio) {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return null;
    audio = new Ctx();
    // 18 ms di rumore che si spegne subito: è lo "scatto" del microinterruttore
    const len = Math.floor(audio.sampleRate * 0.018);
    clickBuffer = audio.createBuffer(1, len, audio.sampleRate);
    const data = clickBuffer.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 6);
  }
  if (audio.state === 'suspended') audio.resume();
  return audio;
};
const playClick = (strength: number, pitch: number) => {
  if (!soundOn) return;
  const ctx = getAudio();
  if (!ctx || !clickBuffer) return;
  const src = ctx.createBufferSource();
  src.buffer = clickBuffer;
  src.playbackRate.value = pitch;
  const band = ctx.createBiquadFilter();
  band.type = 'bandpass';
  band.frequency.value = 3200 * pitch;
  band.Q.value = 1.4;
  const gain = ctx.createGain();
  gain.gain.value = strength;
  src.connect(band).connect(gain).connect(ctx.destination);
  src.start();
};
document.addEventListener('pointerdown', (ev) => {
  if (ev.button !== 0 && ev.pointerType === 'mouse') return;
  playClick(0.55, 1);
}, { passive: true });
document.addEventListener('pointerup', (ev) => {
  if (ev.button !== 0 && ev.pointerType === 'mouse') return;
  playClick(0.3, 1.25);
}, { passive: true });

document.querySelectorAll<HTMLButtonElement>('[data-sound-toggle]').forEach((btn) => {
  const sync = () => {
    btn.setAttribute('aria-pressed', String(soundOn));
    btn.classList.toggle('muted', !soundOn);
  };
  sync();
  btn.addEventListener('click', () => {
    soundOn = !soundOn;
    try {
      localStorage.setItem('clickSound', soundOn ? 'on' : 'off');
    } catch {
      /* archivio non disponibile */
    }
    sync();
    if (soundOn) playClick(0.55, 1); // conferma che il suono è tornato
  });
});

onScroll();
