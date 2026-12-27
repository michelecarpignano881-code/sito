# Michele Carpignano Lab — regole del progetto

Sito portfolio + shop dei progetti di stampa 3D di Michele Carpignano.
Generatore: **Astro** (sito statico, niente database). Hosting: GitHub Pages (pubblicazione automatica a ogni push su `main`).

## Scopo del sito
1. **Portfolio / colloqui**: mostrare i progetti e soprattutto il *processo* (idea → CAD → prototipo → stampa → finitura).
2. **Shop**: i **file** si vendono/scaricano solo su **MakerWorld** (link esterno); i **pezzi stampati** si richiedono via email (nessun pagamento sul sito).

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

## Riparazioni
Riparazioni di macchine per la stampa 3D. Sezione separata dai progetti: `src/content/repairs/<slug>/` con `index.md`, `it.md`, `images/` (modelli: `templates/scheda-riparazione.md` e `.it.md`).
- Valgono le stesse regole d'oro: niente dati inventati, `draft: true` finché Michele non approva.
- Il **servizio** di riparazione (testi in `src/content/repair-service/`) resta spento finché Michele non dà l'ok: `repairServiceOpen` in `src/config/site.ts`. Mai scrivere o far intendere che sia un centro assistenza ufficiale Bambu Lab.
- Le date prenotabili, occupate e in riparazione stanno in `src/content/repair-calendar/index.md`: solo date, mai nomi o dati dei clienti. Il calendario raccoglie richieste, la conferma la dà Michele via email.
- I video per i clienti si mandano in privato: mai nel repository, che è pubblico.
- Finché non c'è il servizio aperto o una riparazione con `draft: false`, online la voce di menu è in grigio e la pagina mostra solo un avviso (come lo Shop).
- Nelle foto niente targhe, numeri di telaio o di serie, né nomi o volti di altre persone.

## Certificazioni
Attestati dei corsi, mostrati in "Chi sono": `src/content/certifications/<slug>/index.md` (modello: `templates/certificazione.md`).
- Prima di pubblicare l'immagine di un attestato coprire data e luogo di nascita, codice fiscale, firme e codici personali. L'originale non va nel repository, che è pubblico.
- Online compaiono solo quelle con `draft: false`, quando Michele approva.

## Regole d'oro (valgono per TUTTI gli agenti)
1. **Non inventare mai dati tecnici**: tempi, materiali, marche, misure, peso, impostazioni, stampante, software, date. Se mancano scrivi esattamente `DA COMPLETARE`.
2. **Non inventare fatti** nemmeno nei testi (difficoltà incontrate, numero di prototipi, scopo del progetto): solo ciò che Michele ha detto o che si vede nelle foto. Lo stile può essere migliorato, i fatti no.
3. **MakerWorld**: il campo `makerworld` si compila **solo** se Michele dice esplicitamente che *quel* progetto va collegato a MakerWorld e fornisce il link. Mai indovinare un URL.
4. `printedOnRequest: true` solo se Michele lo chiede per quel progetto.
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
