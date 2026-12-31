// Mazzo di carte a ventaglio (vecchie etichette in "Chi sono").
// Senza JavaScript resta un ventaglio fermo con i link alle immagini.
const still = window.matchMedia('(prefers-reduced-motion: reduce)');

document.querySelectorAll<HTMLElement>('[data-deck]').forEach((root) => {
  const deck = root.querySelector<HTMLElement>('.deck')!;
  const cards = Array.from(deck.children) as HTMLElement[];
  const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>('.deck-list button'));
  const n = cards.length;
  let active = 0;

  const depth = (i: number, front: number) => (i - front + n) % n;

  // Solo la carta davanti è raggiungibile da tastiera: le altre si scelgono dall'elenco
  const sync = () => {
    cards.forEach((c, i) => {
      const front = i === active;
      if (front) c.removeAttribute('aria-hidden');
      else c.setAttribute('aria-hidden', 'true');
      c.querySelector('a')!.tabIndex = front ? 0 : -1;
    });
    buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(i === active)));
  };

  const show = (to: number) => {
    const next = (to + n) % n;
    if (next === active) return;
    const before = cards.map((c) => getComputedStyle(c).transform);
    const prev = active;
    active = next;
    cards.forEach((c, i) => {
      const was = depth(i, prev);
      const now = depth(i, next);
      const oldZ = c.style.zIndex;
      c.getAnimations().forEach((a) => a instanceof CSSTransition || a.cancel());
      c.style.setProperty('--d', String(now));
      c.style.zIndex = String(n - now);
      // Le carte che passano in fondo escono di lato, e solo allora vanno dietro
      if (now > was && !still.matches) {
        c.animate(
          // stessa formula di .deck li in global.css
          [
            { transform: before[i], zIndex: oldZ, easing: 'ease-in' },
            { transform: 'translate(-38%, -4%) rotate(-13deg)', zIndex: oldZ, offset: 0.45 },
            { transform: 'translate(-38%, -4%) rotate(-13deg)', zIndex: String(n - now), offset: 0.451, easing: 'ease-out' },
            { transform: `translate(${now * 2}%, ${now * 0.8}%) rotate(${now * 1.6 - 3}deg)`, zIndex: String(n - now) },
          ],
          { duration: 560, delay: Math.min(was, 5) * 45, fill: 'backwards' },
        );
      }
    });
    sync();
  };

  buttons.forEach((b, i) => b.addEventListener('click', () => show(i)));

  // Le carte si prendono con il cursore (o il dito) e seguono la mano.
  // Lasciata lontano: quella davanti finisce in fondo al mazzo, una presa da dietro passa davanti.
  // Lasciata vicino: torna al suo posto.
  const BASE = 'translate(calc(var(--d) * 2%), calc(var(--d) * 0.8%)) rotate(calc(var(--d) * 1.6deg - 3deg))'; // come .deck li
  type Hold = { i: number; id: number; x0: number; y0: number; gx: number; gy: number; tx: number; ty: number; x: number; y: number; vx: number; vy: number; tilt: number; t: number; w: number; frame: number };
  let hold: Hold | null = null;
  let dragged = false;

  const draw = (h: Hold) => {
    const c = cards[h.i];
    c.style.transform = `translate(${h.x + h.gx}px, ${h.y + h.gy}px) rotate(${h.tilt}deg) scale(1.03) translate(${-h.gx}px, ${-h.gy}px) ${BASE}`;
    // una carta presa da dietro resta sotto le altre finché non è uscita dal mazzo
    if (h.i === active || Math.hypot(h.x, h.y) > h.w * 0.5) c.style.zIndex = String(n + 1);
  };
  const follow = () => {
    const h = hold;
    if (!h) return;
    const k = still.matches ? 1 : 0.35; // un po' di ritardo, come se la carta avesse un peso
    const px = h.x;
    h.x += (h.tx - h.x) * k;
    h.y += (h.ty - h.y) * k;
    if (!still.matches) h.tilt += (Math.max(-12, Math.min(12, (h.x - px) * 0.7)) - h.tilt) * 0.18;
    draw(h);
    h.frame = requestAnimationFrame(follow);
  };
  const release = (cancelled: boolean) => {
    const h = hold;
    hold = null;
    if (!h || !dragged) return;
    cancelAnimationFrame(h.frame);
    const c = cards[h.i];
    // conta anche lo slancio: un colpetto veloce basta
    const fresh = performance.now() - h.t < 80;
    const dx = h.tx + (fresh ? h.vx * 120 : 0);
    const dy = h.ty + (fresh ? h.vy * 120 : 0);
    const dist = Math.hypot(dx, dy);
    const far = !cancelled && dist > h.w * 0.42;
    const from = getComputedStyle(c).transform;
    c.classList.remove('held');
    c.style.transform = '';
    if (!far) {
      c.style.zIndex = String(n - depth(h.i, active));
      return;
    }
    if (h.i !== active) {
      show(h.i);
      return;
    }
    show(active + 1);
    if (still.matches) return;
    c.getAnimations().forEach((a) => a instanceof CSSTransition || a.cancel());
    // esce del tutto dal mazzo nella direzione della mano, poi scivola sotto
    const out = Math.max(h.w * 0.85, Math.hypot(h.x, h.y)) / dist;
    const mid = `translate(${dx * out}px, ${dy * out}px) rotate(${(dx / h.w) * 9 - 3}deg)`;
    const under = c.style.zIndex;
    c.animate(
      [
        { transform: from, zIndex: String(n + 1), easing: 'ease-out' },
        { transform: mid, zIndex: String(n + 1), offset: 0.35 },
        { transform: mid, zIndex: under, offset: 0.351, easing: 'ease-in-out' },
        { transform: BASE, zIndex: under },
      ],
      { duration: 620 },
    );
  };

  deck.addEventListener('pointerdown', (ev) => {
    dragged = false;
    if (hold || !ev.isPrimary || ev.button !== 0) return;
    const i = cards.findIndex((c) => c.contains(ev.target as Node));
    if (i < 0) return;
    const c = cards[i];
    const box = deck.getBoundingClientRect();
    const pad = getComputedStyle(deck);
    hold = {
      i, id: ev.pointerId, x0: ev.clientX, y0: ev.clientY,
      // punto afferrato, rispetto al perno della carta (metà del lato in basso)
      gx: ev.clientX - (box.left + parseFloat(pad.paddingLeft) + c.offsetWidth / 2),
      gy: ev.clientY - (box.top + parseFloat(pad.paddingTop) + c.offsetHeight),
      tx: 0, ty: 0, x: 0, y: 0, vx: 0, vy: 0, tilt: 0, t: performance.now(), w: c.offsetWidth, frame: 0,
    };
  });
  deck.addEventListener('pointermove', (ev) => {
    const h = hold;
    if (!h || ev.pointerId !== h.id) return;
    const tx = ev.clientX - h.x0;
    const ty = ev.clientY - h.y0;
    if (!dragged) {
      if (Math.hypot(tx, ty) < 5) return;
      dragged = true;
      deck.setPointerCapture(h.id);
      cards[h.i].getAnimations().forEach((a) => a.cancel());
      cards[h.i].classList.add('held');
      h.frame = requestAnimationFrame(follow);
    }
    const now = performance.now();
    const dt = Math.max(1, now - h.t);
    h.vx = h.vx * 0.6 + ((tx - h.tx) / dt) * 0.4;
    h.vy = h.vy * 0.6 + ((ty - h.ty) / dt) * 0.4;
    h.tx = tx;
    h.ty = ty;
    h.t = now;
  });
  deck.addEventListener('pointerup', (ev) => ev.pointerId === hold?.id && release(false));
  deck.addEventListener('pointercancel', (ev) => ev.pointerId === hold?.id && release(true));
  // rilasciata fuori dalle carte senza averla mossa
  window.addEventListener('pointerup', () => !dragged && (hold = null));

  // Un clic su una carta dietro la porta davanti; su quella davanti si apre l'immagine grande
  deck.addEventListener(
    'click',
    (ev) => {
      const i = cards.findIndex((c) => c.contains(ev.target as Node));
      if (i < 0) return;
      if (dragged || i !== active) {
        ev.preventDefault();
        ev.stopPropagation();
        if (!dragged) show(i);
      }
      dragged = false;
    },
    true,
  );

  sync();
});
