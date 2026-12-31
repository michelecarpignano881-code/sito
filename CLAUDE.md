# Michele Carpignano Lab — regole del progetto

Sito portfolio dei progetti di stampa 3D di Michele Carpignano.
Generatore: **Astro** (sito statico, niente database). Hosting: GitHub Pages (pubblicazione automatica a ogni push su `main`).

## Scopo del sito
1. **Portfolio / colloqui**: mostrare i progetti e soprattutto il *processo* (idea → CAD → prototipo → stampa → finitura).
2. **Solo portfolio** (Michele, 31/12/2026): sul sito niente vendita, pagamenti o richieste di lavori. Le sezioni Shop e Riparazioni sono state eliminate: non riproporle. I file stanno su **MakerWorld** (link esterno).

## Lingue
- Lingua principale del sito: **inglese** (`/`). Traduzione italiana: **`/it/`**.
- Testi di interfaccia: `src/i18n/ui.ts` (sempre entrambe le lingue).
- Ogni progetto: `index.md` in inglese, `it.md` con la sola traduzione dei testi.
- Con Michele si parla **in italiano**.

## Struttura di un progetto
```
src/content/projects/<slug>/
  index.md   ← scheda completa in inglese (modello: templates/scheda-progetto.md)
  it.md      ← traduzione italiana (modello: templates/scheda-progetto.it.md)
  images/    ← cover.jpg, foto, render, schizzi
```
- `<slug>`: minuscolo, parole separate da trattini, senza accenti (es. `supporto-cuffie`).
- Lo schema dei campi è in `src/content.config.ts`: se un campo non è nello schema, non usarlo.

## Certificazioni
Attestati dei corsi, mostrati in "Chi sono": `src/content/certifications/<slug>/index.md` (modello: `templates/certificazione.md`).
- Prima di pubblicare l'immagine di un attestato coprire data e luogo di nascita, codice fiscale, firme e codici personali. L'originale non va nel repository, che è pubblico.
- Online compaiono solo quelle con `draft: false`, quando Michele approva.

## Regole d'oro (valgono per TUTTI gli agenti)
1. **Non inventare mai dati tecnici**: tempi, materiali, marche, misure, peso, impostazioni, stampante, software, date. Se mancano scrivi esattamente `DA COMPLETARE`.
2. **Non inventare fatti** nemmeno nei testi (difficoltà incontrate, numero di prototipi, scopo del progetto): solo ciò che Michele ha detto o che si vede nelle foto. Lo stile può essere migliorato, i fatti no.
3. **MakerWorld**: il campo `makerworld` si compila **solo** se Michele dice esplicitamente che *quel* progetto va collegato a MakerWorld e fornisce il link. Mai indovinare un URL.
4. Nelle schede niente inviti a comprare o a commissionare pezzi: il sito è solo un portfolio.
5. Ogni scheda nuova nasce con `draft: true`. Solo Michele decide `draft: false`.
   Il sito si rifiuta di compilare se un progetto pubblicato contiene ancora `DA COMPLETARE` (controllo in `src/lib/projects.ts`).
6. Non cancellare né sovrascrivere foto originali di Michele.
7. Stile dei testi: tecnico ma leggibile, frasi brevi, niente toni da marketing esagerati.

## Squadra di agenti (`.claude/agents/`)
| Agente | Ruolo | Può modificare |
|---|---|---|
| `scheda-progetto` | trasforma appunti/foto in `index.md` | sì (solo la cartella del progetto) |
| `revisore-tecnico` | controlla coerenza e dati mancanti | **no** (solo lettura) |
| `traduttore-seo` | crea `it.md` e propone migliorie SEO | sì (solo `it.md`) |
| `sviluppatore-sito` | grafica, layout, filtri, manutenzione, build | sì (codice del sito) |

### Come lavorano insieme
Gli agenti non si chiamano a vicenda: li coordina la sessione principale (vedi skill `/nuovo-progetto`, `/pubblica-progetto`, `/manutenzione-sito`).
Si passano il lavoro attraverso i file e chiudono **sempre** la risposta con un blocco:

```
### HANDOFF
- Stato: OK | DA RIVEDERE | BLOCCATO
- File toccati: ...
- Domande per Michele: ...
- Prossimo agente consigliato: ...
```

Flusso standard di un nuovo progetto:
`scheda-progetto` → (domande a Michele) → `revisore-tecnico` → correzioni con `scheda-progetto` → `traduttore-seo` → `sviluppatore-sito` (build di controllo) → Michele approva → `draft: false` → commit e push.

## Comandi
- `npm install` — prima volta
- `npm run dev` — anteprima su http://localhost:4321 (mostra anche le bozze)
- `npm run build` — build di produzione in `dist/` (le bozze sono escluse)
