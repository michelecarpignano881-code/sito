import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// ---------------------------------------------------------------------------
// SCHEDA PROGETTO
// Ogni progetto è una cartella: src/content/projects/<slug>/
//   index.md   → scheda completa in inglese (dati tecnici + testi)
//   it.md      → traduzione italiana (solo testi, i dati tecnici restano in index.md)
//   images/    → foto e render
// Modello commentato: templates/scheda-progetto.md
// ---------------------------------------------------------------------------

const folderId = ({ entry }: { entry: string }) => entry.split('/')[0];

const PHASES = ['idea', 'design', 'prototype', 'test', 'print', 'post', 'final'] as const;

// Etichette con il nome dei pezzi sulle immagini (come la bollatura di un disegno d'assieme).
// x, y = punto sul pezzo; lx, ly = posizione del nome. Tutti in % della larghezza/altezza dell'immagine.
// In it.md si scrive solo la traduzione dei nomi, nello stesso ordine: labels: ["Ganascia", ...]
const label = z.object({
  text: z.string(),
  x: z.number().min(0).max(100),
  y: z.number().min(0).max(100),
  lx: z.number().min(0).max(100),
  ly: z.number().min(0).max(100),
});
const labels = z.array(label).optional();

const projects = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/projects', generateId: folderId }),
  schema: ({ image }) =>
    z.object({
      // --- Identità ---
      title: z.string(),
      summary: z.string(), // 1-2 frasi, usata anche come descrizione per Google
      date: z.string(), // AAAA-MM-GG (o AAAA-MM)
      status: z.enum(['completed', 'in-progress', 'prototype']).default('completed'),
      category: z.string(),
      tags: z.array(z.string()).default([]),
      featured: z.boolean().default(false), // in evidenza in home (portfolio / colloqui)
      draft: z.boolean().default(true), // true = non pubblicato

      // --- Immagini ---
      cover: image().optional(),
      coverAlt: z.string().default(''),
      coverLabels: labels,
      // fit: contain = mostra l'immagine intera nel riquadro (utile per render su fondo bianco)
      gallery: z.array(z.object({ src: image(), alt: z.string(), labels, fit: z.enum(['cover', 'contain']).default('cover') })).default([]),

      // --- Progettazione ---
      design: z
        .object({
          software: z.array(z.string()).default([]),
          designTime: z.string().optional(),
          original: z.boolean().default(true),
          remixOf: z.string().url().optional(),
        })
        .default({}),

      // --- Stampa ---
      print: z
        .object({
          printer: z.string().optional(),
          materials: z
            .array(z.object({ type: z.string(), brand: z.string().optional(), color: z.string().optional() }))
            .default([]),
          filamentUsed: z.string().optional(),
          parts: z.string().optional(),
          dimensions: z.string().optional(),
        })
        .default({}),
      postProcessing: z.string().optional(),

      // --- Fasi di creazione ---
      process: z
        .array(
          z.object({
            phase: z.enum(PHASES),
            title: z.string(),
            text: z.string(),
            image: image().optional(),
            imageAlt: z.string().optional(),
            labels,
            // video sotto il testo: nome del file nella cartella videos/ del progetto (mp4)
            video: z.string().optional(),
            videoAlt: z.string().optional(),
          }),
        )
        .default([]),

      // Video in fondo alla pagina, dopo la galleria: file nella cartella videos/ del progetto (mp4)
      // poster: immagine di copertina facoltativa (in images/), mostrata prima che il video parta
      // wide: true per i video orizzontali 16:9 (occupano tutta la riga, senza tagli)
      videos: z.array(z.object({ src: z.string(), title: z.string(), poster: image().optional(), wide: z.boolean().default(false) })).default([]),


      // --- File su MakerWorld ---
      // makerworld: SOLO se Michele lo indica esplicitamente per questo progetto.
      makerworld: z
        .string()
        .url()
        .refine((u) => u.includes('makerworld.com'), 'Deve essere un link makerworld.com')
        .optional(),
    }),
});

const projectsIt = defineCollection({
  loader: glob({ pattern: '*/it.md', base: './src/content/projects', generateId: folderId }),
  schema: z.object({
    title: z.string().optional(),
    summary: z.string().optional(),
    coverAlt: z.string().optional(),
    coverLabels: z.array(z.string()).optional(), // nomi tradotti, stesso ordine di index.md
    // stesso ordine delle fasi in index.md
    process: z
      .array(
        z.object({
          title: z.string().optional(),
          text: z.string().optional(),
          imageAlt: z.string().optional(),
          labels: z.array(z.string()).optional(),
          videoAlt: z.string().optional(),
        }),
      )
      .optional(),
    videos: z.array(z.object({ title: z.string() })).optional(), // stesso ordine di index.md
    gallery: z.array(z.object({ alt: z.string(), labels: z.array(z.string()).optional() })).optional(),
    postProcessing: z.string().optional(),
    designTime: z.string().optional(), // tempo di progettazione, se contiene parole
    // traduzioni dei dati mostrati in pagina (i valori tecnici restano quelli di index.md)
    category: z.string().optional(),
    tags: z.array(z.string()).optional(),
    print: z
      .object({
        printer: z.string().optional(),
        types: z.array(z.string()).optional(), // nomi dei materiali da tradurre (es. legno), stesso ordine di index.md
        colors: z.array(z.string()).optional(), // stesso ordine dei materiali in index.md
        filamentUsed: z.string().optional(),
        parts: z.string().optional(),
        dimensions: z.string().optional(),
      })
      .optional(),
  }),
});

// Pagina "About / Chi sono": src/content/about/en.md e it.md
const about = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/about' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      headline: z.string(),
      photo: image().optional(),
      // immagini già ritagliate (sfondo trasparente e bordo bianco), nel punto del testo con <!-- stickers -->
      // bottle = la stessa etichetta su una bottiglia disegnata (scripts/bottiglie)
      // name = voce nell'elenco accanto al mazzo, color = colore della carta dietro l'etichetta
      stickers: z
        .array(z.object({ image: image(), bottle: image(), alt: z.string(), name: z.string(), color: z.string().regex(/^#[0-9a-f]{6}$/i) }))
        .default([]),
    }),
});

// CV, nella stessa pagina: compare quando si clicca il bottone "CV". src/content/cv/en.md e it.md
const cv = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/cv' }),
  schema: z.object({
    headline: z.string(),
    skills: z.array(z.string()).default([]),
    tools: z.array(z.string()).default([]), // software
  }),
});

// Certificazioni dei corsi, mostrate in "Chi sono": src/content/certifications/<slug>/index.md
// Modello: templates/certificazione.md. La sezione compare online solo con almeno una draft: false.
const certifications = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/certifications', generateId: folderId }),
  schema: ({ image }) =>
    z.object({
      title: z.string(), // nome del corso in inglese
      titleIt: z.string(), // nome del corso in italiano
      issuer: z.string(), // ente che rilascia l'attestato
      date: z.string(), // AAAA-MM (o AAAA-MM-GG)
      hours: z.number().positive().optional(), // durata in ore
      // attestato come immagine, già senza dati personali (data di nascita, codice fiscale, firme)
      image: image().optional(),
      url: z.string().url().optional(), // pagina ufficiale di verifica
      draft: z.boolean().default(true),
    }),
});

// Pagina "Lab / Laboratorio": src/content/lab/en.md e it.md
const lab = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/lab' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      intro: z.string(),
      machines: z
        .array(
          z.object({
            name: z.string(),
            image: image().optional(),
            imageAlt: z.string().optional(),
            credit: z.string().optional(), // es. "Image: Bambu Lab" se la foto non è tua
          }),
        )
        .default([]),
      // Materiali di stampa che uso: solo quelli confermati da Michele
      materials: z
        .array(
          z.object({
            name: z.string(), // es. "PLA"
            brand: z.string().optional(), // es. "Bambu Lab" (solo se confermata)
          }),
        )
        .default([]),
    }),
});

// Informativa privacy: src/content/privacy/en.md e it.md
const privacy = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/privacy' }),
  schema: z.object({
    title: z.string(),
    intro: z.string(),
    updated: z.date(), // data dell'ultima modifica, mostrata in fondo alla pagina
  }),
});

export const collections = { projects, projectsIt, certifications, about, cv, lab, privacy };
