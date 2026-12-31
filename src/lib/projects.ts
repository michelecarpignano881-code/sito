import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';

export const MISSING = 'DA COMPLETARE';

export type Project = CollectionEntry<'projects'>;
export type ProjectIt = CollectionEntry<'projectsIt'>;

/** true se il valore manca o è ancora "DA COMPLETARE" */
export function isMissing(v: unknown): boolean {
  return v === undefined || v === null || v === '' || v === MISSING;
}

/**
 * Progetti visibili: in sviluppo (npm run dev) anche le bozze,
 * sul sito pubblicato solo quelli con draft: false.
 * Blocca la pubblicazione se un progetto non-bozza contiene ancora "DA COMPLETARE".
 */
export async function getProjects(): Promise<Project[]> {
  const all = await getCollection('projects');
  const translations = await getCollection('projectsIt');

  for (const p of all) {
    if (p.data.draft) continue;
    const it = translations.find((t) => t.id === p.id);
    const text = JSON.stringify(p.data) + (p.body ?? '') + JSON.stringify(it?.data ?? {}) + (it?.body ?? '');
    if (text.includes(MISSING)) {
      throw new Error(
        `Il progetto "${p.id}" ha draft: false ma contiene ancora "${MISSING}". ` +
          `Completa i dati o rimetti draft: true.`,
      );
    }
  }

  return all
    .filter((p) => import.meta.env.DEV || !p.data.draft)
    // ordine del codice MC: pubblicati dal più vecchio (MC-01), bozze in fondo
    .sort(
      (a, b) =>
        Number(a.data.draft) - Number(b.data.draft) ||
        a.data.date.localeCompare(b.data.date) ||
        a.id.localeCompare(b.id),
    );
}

export async function getTranslation(id: string): Promise<ProjectIt | undefined> {
  const all = await getCollection('projectsIt');
  return all.find((e) => e.id === id);
}

/** Usa la traduzione se presente e non vuota, altrimenti l'inglese. */
function pick<T extends string | undefined>(translated: string | undefined, fallback: T): string | T {
  return translated && translated.trim() !== '' ? translated : fallback;
}

type Label = { text: string; x: number; y: number; lx: number; ly: number };
/** Etichette dei pezzi con i nomi tradotti (stesso ordine), altrimenti in inglese. */
function tLabels(labels: Label[] | undefined, names: string[] | undefined): Label[] {
  return (labels ?? []).map((l, i) => ({ ...l, text: pick(names?.[i], l.text) }));
}

/** Testi del progetto nella lingua richiesta (l'italiano ricade sull'inglese se manca). */
export function localize(p: Project, it: ProjectIt | undefined, lang: Lang) {
  const tr = lang === 'it' ? it?.data : undefined;
  return {
    title: pick(tr?.title, p.data.title),
    summary: pick(tr?.summary, p.data.summary),
    coverAlt: pick(tr?.coverAlt, p.data.coverAlt),
    coverLabels: tLabels(p.data.coverLabels, tr?.coverLabels),
    postProcessing: pick(tr?.postProcessing, p.data.postProcessing),
    process: p.data.process.map((step, i) => ({
      ...step,
      title: pick(tr?.process?.[i]?.title, step.title),
      text: pick(tr?.process?.[i]?.text, step.text),
      imageAlt: pick(tr?.process?.[i]?.imageAlt, step.imageAlt),
      labels: tLabels(step.labels, tr?.process?.[i]?.labels),
      videoAlt: pick(tr?.process?.[i]?.videoAlt, step.videoAlt),
    })),
    videos: p.data.videos.map((v, i) => ({ ...v, title: pick(tr?.videos?.[i]?.title, v.title) })),
    gallery: p.data.gallery.map((g, i) => ({
      ...g,
      alt: pick(tr?.gallery?.[i]?.alt, g.alt),
      labels: tLabels(g.labels, tr?.gallery?.[i]?.labels),
    })),
    category: pick(tr?.category, p.data.category),
    tags: tr?.tags?.length ? tr.tags : p.data.tags,
    designTime: pick(tr?.designTime, p.data.design.designTime),
    print: {
      printer: pick(tr?.print?.printer, p.data.print.printer),
      filamentUsed: pick(tr?.print?.filamentUsed, p.data.print.filamentUsed),
      parts: pick(tr?.print?.parts, p.data.print.parts),
      dimensions: pick(tr?.print?.dimensions, p.data.print.dimensions),
      materials: p.data.print.materials.map((m, i) => ({ ...m, type: pick(tr?.print?.types?.[i], m.type), color: pick(tr?.print?.colors?.[i], m.color) })),
    },
  };
}

/** Nel sito pubblicato non deve mai comparire "DA COMPLETARE". */
export function assertComplete(label: string, value: unknown) {
  if (import.meta.env.PROD && JSON.stringify(value ?? '').includes(MISSING)) {
    throw new Error(`${label} contiene ancora "${MISSING}": completalo prima di pubblicare.`);
  }
}

/** Materiali del progetto senza ripetizioni: nomi originali, o tradotti se si passa il risultato di localize(). */
export function materialsOf(p: Project | ReturnType<typeof localize>): string[] {
  const { materials } = 'data' in p ? p.data.print : p.print;
  return [...new Set(materials.map((m) => m.type).filter((t) => !isMissing(t)))];
}

/**
 * Codice fisso del progetto (MC-01, MC-02…): numerato in ordine di data,
 * dal più vecchio, contando solo i progetti pubblicati. Le bozze non hanno codice.
 */
export async function projectCode(p: Project): Promise<string | undefined> {
  if (p.data.draft) return undefined;
  const published = (await getCollection('projects'))
    .filter((x) => !x.data.draft)
    .sort((a, b) => a.data.date.localeCompare(b.data.date) || a.id.localeCompare(b.id));
  const i = published.findIndex((x) => x.id === p.id);
  return i < 0 ? undefined : `MC-${String(i + 1).padStart(2, '0')}`;
}
