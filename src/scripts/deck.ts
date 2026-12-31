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

  // Trascinando di lato (dito o mouse) si sfoglia
  let startX: number | null = null;
  let dragged = false;
  deck.addEventListener('pointerdown', (ev) => {
    startX = ev.clientX;
    dragged = false;
  });
  window.addEventListener('pointerup', (ev) => {
    if (startX === null) return;
    const dx = ev.clientX - startX;
    startX = null;
    if (Math.abs(dx) < 40) return;
    dragged = true;
    show(active + (dx < 0 ? 1 : -1));
  });
  window.addEventListener('pointercancel', () => (startX = null));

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
