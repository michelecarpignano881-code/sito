// Numerazione delle etichette dei pezzi: pezzi con lo stesso nome hanno lo stesso numero,
// come nella bollatura di un disegno d'assieme. Usata dalla pagina e dal lightbox.
export type Label = { text: string; x: number; y: number; lx: number; ly: number };

export function numbered(labels: Label[]) {
  const names: string[] = [];
  const items = labels.map((l) => {
    let n = names.indexOf(l.text) + 1;
    if (!n) n = names.push(l.text);
    return { ...l, n };
  });
  return { items, legend: names.map((text, i) => ({ n: i + 1, text })) };
}
