// Animazione legata allo scorrimento: ogni blocco entra dal basso un po' più piccolo
// e attenuato, poi cresce e si accende seguendo la rotella, il trackpad o il dito.
// Tornando indietro fa il percorso inverso. Senza JavaScript, o con "riduci movimento",
// tutto resta fermo e ben visibile.
const TARGETS = [
  '.card', '.section > h2', '.no-results',
  '.project-cover-link', '.project-main > section > h2', '.step', '.project-main > .prose > *',
  '.gallery a', '.video-grid figure', '.project-side',
  '.about .prose > *', '.cert', '.cv > :not(.prose)',
  '.materials-intro', '.machine', '.material',
  '.privacy > *',
].map((s) => `main ${s}`).join(',');

const SCALE_FROM = 0.88;
const OPACITY_FROM = 0.35;
const FULL_AT = 0.45; // il blocco è a grandezza piena quando il suo bordo alto è al 45% dello schermo

interface Item { el: HTMLElement; start: number; end: number; p: number }

const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
const items: Item[] = Array.from(document.querySelectorAll<HTMLElement>(TARGETS), (el) => ({ el, start: 0, end: 0, p: -1 }));

/** Posizione nella pagina, senza contare le trasformazioni in corso */
function pageTop(el: HTMLElement): number {
  let y = 0;
  for (let n: HTMLElement | null = el; n; n = n.offsetParent as HTMLElement | null) y += n.offsetTop;
  return y;
}

function measure() {
  const vh = document.documentElement.clientHeight;
  const max = Math.max(0, document.documentElement.scrollHeight - vh);
  for (const it of items) {
    // La colonna laterale è "sticky": la sua posizione cambia scorrendo, quella del contenitore no
    const ref = it.el.matches('.project-side') ? it.el.parentElement! : it.el;
    const top = pageTop(ref);
    if (!it.el.getClientRects().length || top < vh * 0.8) {
      it.start = it.end = -1; // nascosto, o già in vista all'apertura della pagina: sempre pieno
      continue;
    }
    // In fondo alla pagina non si può scorrere oltre: lì l'animazione deve essere già finita
    it.end = Math.min(top - vh * FULL_AT, max);
    it.start = Math.min(top - vh, it.end - vh * 0.25);
  }
}

function paint() {
  const y = window.scrollY;
  for (const it of items) {
    const p = motion.matches || it.end <= it.start ? 1 : Math.min(1, Math.max(0, (y - it.start) / (it.end - it.start)));
    if (p === it.p) continue;
    it.p = p;
    const s = it.el.style;
    if (p === 1) {
      s.removeProperty('--fx-scale');
      s.removeProperty('--fx-opacity');
    } else {
      s.setProperty('--fx-scale', (SCALE_FROM + (1 - SCALE_FROM) * p).toFixed(4));
      s.setProperty('--fx-opacity', (OPACITY_FROM + (1 - OPACITY_FROM) * p).toFixed(3));
    }
    it.el.classList.toggle('visible', p > 0.4);
  }
}

if (items.length) {
  let queued = false;
  let stale = true;
  const update = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      if (stale) measure();
      stale = false;
      paint();
    });
  };
  const remeasure = () => { stale = true; update(); };
  items.forEach((it) => it.el.classList.add('scroll-fx'));
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', remeasure);
  motion.addEventListener?.('change', remeasure);
  // Filtri, immagini caricate, CV aperto: l'altezza della pagina cambia
  if ('ResizeObserver' in window) new ResizeObserver(remeasure).observe(document.body);
  remeasure();
}
