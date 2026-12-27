import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';
import { SITE } from '../config/site';
import { MISSING } from './projects';

/** Servizio di riparazione: online solo se aperto in site.ts, in anteprima sempre. */
export const serviceVisible: boolean = import.meta.env.DEV || SITE.repairServiceOpen;

/** La sezione è attiva se c'è il servizio o almeno una riparazione visibile. */
export const hasRepairsSection = async () => serviceVisible || (await getRepairs()).length > 0;

export type Repair = CollectionEntry<'repairs'>;
export type RepairIt = CollectionEntry<'repairsIt'>;

/**
 * Riparazioni visibili, dalla più recente: in anteprima anche le bozze,
 * sul sito pubblicato solo quelle con draft: false (mai con "DA COMPLETARE").
 */
export async function getRepairs(): Promise<Repair[]> {
  const all = await getCollection('repairs');
  const translations = await getCollection('repairsIt');
  for (const r of all) {
    if (r.data.draft) continue;
    const it = translations.find((x) => x.id === r.id);
    const text = JSON.stringify(r.data) + (r.body ?? '') + JSON.stringify(it?.data ?? {}) + (it?.body ?? '');
    if (text.includes(MISSING)) {
      throw new Error(
        `La riparazione "${r.id}" ha draft: false ma contiene ancora "${MISSING}". ` +
          `Completa i dati o rimetti draft: true.`,
      );
    }
  }
  return all
    .filter((r) => import.meta.env.DEV || !r.data.draft)
    .sort(
      (a, b) =>
        Number(a.data.draft) - Number(b.data.draft) ||
        b.data.date.localeCompare(a.data.date) ||
        a.id.localeCompare(b.id),
    );
}

/**
 * Pagine della sezione: elenco (slug vuoto) + una pagina per riparazione.
 * L'elenco esiste sempre: con la sezione non attiva mostra solo un avviso, come lo Shop.
 */
export async function repairPaths() {
  const repairs = await getRepairs();
  return [
    { params: { slug: undefined }, props: { repair: undefined } },
    ...repairs.map((repair) => ({ params: { slug: repair.id }, props: { repair } })),
  ];
}

const pick = <T extends string | undefined>(tr: string | undefined, fallback: T): string | T =>
  tr && tr.trim() !== '' ? tr : fallback;

/** Testi nella lingua richiesta (l'italiano ricade sull'inglese se manca). */
export function localizeRepair(r: Repair, it: RepairIt | undefined, lang: Lang) {
  const d = r.data;
  const tr = lang === 'it' ? it?.data : undefined;
  return {
    title: pick(tr?.title, d.title),
    summary: pick(tr?.summary, d.summary),
    coverAlt: pick(tr?.coverAlt, d.coverAlt),
    machine: pick(tr?.machine, d.machine),
    model: pick(tr?.model, d.model),
    fault: pick(tr?.fault, d.fault),
    partsReplaced: tr?.partsReplaced?.length ? tr.partsReplaced : d.partsReplaced,
    tools: tr?.tools?.length ? tr.tools : d.tools,
    repairTime: pick(tr?.repairTime, d.repairTime),
    process: d.process.map((s, i) => ({
      ...s,
      title: pick(tr?.process?.[i]?.title, s.title),
      text: pick(tr?.process?.[i]?.text, s.text),
      imageAlt: pick(tr?.process?.[i]?.imageAlt, s.imageAlt),
    })),
    gallery: d.gallery.map((g, i) => ({ ...g, alt: pick(tr?.gallery?.[i]?.alt, g.alt) })),
  };
}
