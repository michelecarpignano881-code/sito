// Mazzo di carte a ventaglio (vecchie etichette in "Chi sono").
// Le carte si prendono con il cursore o il dito: quella davanti segue la mano, le altre avanzano,
// e al rilascio esce di lato e scivola sotto il mazzo.
// Senza JavaScript resta un ventaglio fermo con i link alle immagini.
const still = window.matchMedia('(prefers-reduced-motion: reduce)');
const POSE = 'translate(calc(var(--d) * 2%), calc(var(--d) * 0.8%)) rotate(calc(var(--d) * 1.6deg - 3deg))'; // come .deck li in global.css
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

type Hold = {
  i: number; id: number; // carta e puntatore
  x0: number; y0: number; // dove è iniziata la presa
  gx: number; gy: number; // punto afferrato, rispetto al perno della carta (metà del lato in basso)
  x: number; y: number; vx: number; t: number;
  w: number;
};

document.querySelectorAll<HTMLElement>('[data-deck]').forEach((root) => {
  const deck = root.querySelector<HTMLElement>('.deck')!;
  const cards = Array.from(deck.children) as HTMLElement[];
  const list = root.querySelector<HTMLElement>('.deck-list')!;
  const buttons = Array.from(list.querySelectorAll('button'));
  const count = root.querySelector<HTMLElement>('.deck-count')!;
  const n = cards.length;
  let active = 0;
  let hold: Hold | null = null;
  let dragged = false;

  const depth = (i: number, front = active) => (i - front + n) % n;
  const stop = (c: HTMLElement) => c.getAnimations().forEach((a) => a instanceof CSSTransition || a.cancel());
  const place = (c: HTMLElement, d: number) => {
    c.style.setProperty('--d', String(d));
    c.style.zIndex = String(n - d);
  };

  const moveDot = () => {
    const b = buttons[active];
    list.style.setProperty('--dot-x', `${b.offsetLeft}px`);
    list.style.setProperty('--dot-y', `${b.offsetTop + b.offsetHeight / 2}px`);
  };
  // Solo la carta davanti è raggiungibile da tastiera: le altre si scelgono dall'elenco o con le frecce
  const sync = () => {
    cards.forEach((c, i) => {
      const front = i === active;
      if (front) c.removeAttribute('aria-hidden');
      else c.setAttribute('aria-hidden', 'true');
      c.querySelector('a')!.tabIndex = front ? 0 : -1;
    });
    buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(i === active)));
    count.textContent = count.dataset.text!.replace('%', String(active + 1));
    moveDot();
  };

  // Fuori dal mazzo, di lato, inclinata nella direzione in cui va
  const aside = (side: number, y = 0) => `translate(${side * 115}%, ${y}px) rotate(${side * 13}deg)`;
  // Esce di lato, indugia un attimo, poi passa sotto
  const tuck = (c: HTMLElement, from: string, side: number, y: number, delay: number) => {
    const under = c.style.zIndex;
    const top = String(n + 1);
    c.animate(
      [
        { transform: from, zIndex: top, easing: 'cubic-bezier(0.2, 0.7, 0.3, 1)' },
        { transform: aside(side, y), zIndex: top, offset: 0.55 },
        { transform: aside(side, y), zIndex: under, offset: 0.5501, easing: 'cubic-bezier(0.5, 0, 0.3, 1)' },
        { transform: `${POSE} scale(0.94)`, zIndex: under, offset: 0.9 },
        { transform: `${POSE} scale(1)`, zIndex: under },
      ],
      { duration: 720, delay, fill: 'backwards' },
    );
  };

  // hand: da dove, da che lato e a che altezza la mano ha lasciato la carta davanti
  const show = (to: number, hand?: { from: string; side: number; y: number }) => {
    const next = (to + n) % n;
    if (next === active) return;
    const from = cards.map((c) => getComputedStyle(c).transform);
    const was = cards.map((_, i) => depth(i));
    const back = !hand && (active - next + n) % n === 1 && to < active;
    active = next;
    cards.forEach((c, i) => {
      stop(c);
      const now = depth(i);
      place(c, now);
      if (still.matches) return;
      if (back && now === 0) {
        // freccia indietro: l'ultima carta esce da sotto e torna sopra
        const under = '0';
        const top = String(n);
        c.animate(
          [
            { transform: from[i], zIndex: under, easing: 'cubic-bezier(0.5, 0, 0.3, 1)' },
            { transform: aside(-1), zIndex: under, offset: 0.45 },
            { transform: aside(-1), zIndex: top, offset: 0.4501, easing: 'cubic-bezier(0.2, 0.7, 0.3, 1)' },
            { transform: POSE, zIndex: top },
          ],
          { duration: 720 },
        );
      } else if (!back && now > was[i]) {
        tuck(c, hand?.from ?? from[i], hand?.side ?? -1, hand?.y ?? 0, hand ? 0 : Math.min(was[i], 5) * 60);
      }
    });
    sync();
  };

  buttons.forEach((b, i) => b.addEventListener('click', () => show(i)));
  root.querySelector('.deck-prev')!.addEventListener('click', () => show(active - 1));
  root.querySelector('.deck-next')!.addEventListener('click', () => show(active + 1));

  const draw = (h: Hold) => {
    const c = cards[h.i];
    const tilt = still.matches ? 0 : clamp((h.x / h.w) * 10, -16, 16);
    c.style.transform = `translate(${h.x + h.gx}px, ${h.y + h.gy}px) rotate(${tilt}deg) translate(${-h.gx}px, ${-h.gy}px) ${POSE}`;
    const out = Math.min(1, Math.hypot(h.x, h.y) / h.w);
    if (h.i === active) {
      c.style.zIndex = String(n + 1);
      // man mano che la carta si allontana, le altre avanzano di un posto
      cards.forEach((o, i) => i !== h.i && o.style.setProperty('--d', String(depth(i) - out)));
    } else if (out > 0.5) c.style.zIndex = String(n + 1); // presa da dietro: sta sotto finché non è uscita
  };
  const release = (cancelled: boolean) => {
    const h = hold;
    hold = null;
    if (!h || !dragged) return;
    const c = cards[h.i];
    // conta anche lo slancio: un colpetto veloce basta
    const dx = h.x + (performance.now() - h.t < 80 ? h.vx * 150 : 0);
    const far = !cancelled && Math.hypot(dx, h.y) > h.w * 0.35;
    const from = getComputedStyle(c).transform;
    deck.classList.remove('dragging');
    c.classList.remove('held');
    c.style.transform = '';
    if (far && h.i === active) show(active + 1, { from, side: dx < 0 ? -1 : 1, y: h.y });
    else if (far) show(h.i);
    else cards.forEach((o, i) => place(o, depth(i)));
  };

  deck.addEventListener('pointerdown', (ev) => {
    dragged = false;
    if (hold || !ev.isPrimary || ev.button !== 0) return;
    const i = cards.findIndex((c) => c.contains(ev.target as Node));
    if (i < 0) return;
    const w = cards[i].offsetWidth;
    const box = deck.getBoundingClientRect();
    const pad = getComputedStyle(deck);
    hold = {
      i, id: ev.pointerId, x0: ev.clientX, y0: ev.clientY,
      gx: ev.clientX - (box.left + parseFloat(pad.paddingLeft) + w / 2),
      gy: ev.clientY - (box.top + parseFloat(pad.paddingTop) + cards[i].offsetHeight),
      x: 0, y: 0, vx: 0, t: performance.now(), w,
    };
  });
  deck.addEventListener('pointermove', (ev) => {
    const h = hold;
    if (!h || ev.pointerId !== h.id) return;
    const x = ev.clientX - h.x0;
    const y = ev.clientY - h.y0;
    if (!dragged) {
      if (Math.hypot(x, y) < 5) return;
      dragged = true;
      deck.setPointerCapture(h.id);
      stop(cards[h.i]);
      cards[h.i].classList.add('held');
      deck.classList.add('dragging');
    }
    const now = performance.now();
    h.vx = h.vx * 0.5 + ((x - h.x) / Math.max(1, now - h.t)) * 0.5;
    h.t = now;
    h.x = x;
    h.y = y;
    draw(h);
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
  new ResizeObserver(moveDot).observe(list);
});
