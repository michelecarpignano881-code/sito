# Michele Carpignano Lab

Portfolio + shop dei progetti di stampa 3D. Sito statico con [Astro](https://astro.build), in inglese con traduzione italiana (`/it/`).

## Avvio in locale
Serve **Node.js 20 o più recente** (installer ufficiale: nodejs.org, versione LTS).

```bash
npm install      # la prima volta (crea anche package-lock.json, necessario per la pubblicazione)
npm run dev      # anteprima su http://localhost:4321 — mostra anche le bozze
npm run build    # build di produzione in dist/ — le bozze sono escluse
```

## Aggiungere un progetto
In Claude Code, dentro questa cartella: `/nuovo-progetto` e incolla appunti + percorso delle foto.
Gli agenti in `.claude/agents/` creano la scheda, la revisionano, la traducono e controllano la build.
Quando è pronta: `/pubblica-progetto <slug>`. Manutenzione mensile: `/manutenzione-sito`.

A mano: copia `templates/scheda-progetto.md` in `src/content/projects/<slug>/index.md`.

## Pubblicazione (GitHub Pages, gratis)
1. Crea un repository su GitHub (es. `michele-carpignano-lab`) e collegalo:
   ```bash
   git remote add origin https://github.com/<utente>/<repo>.git
   git push -u origin main
   ```
2. Su GitHub: **Settings → Pages → Source: GitHub Actions**.
3. Ogni push su `main` ripubblica il sito (workflow in `.github/workflows/deploy.yml`).

Senza dominio personalizzato l'indirizzo è `https://<utente>.github.io/<repo>/`: in quel caso imposta `base: '/<repo>'` in `astro.config.mjs`.

## Dominio personalizzato
1. Compra il dominio da un registrar (es. Cloudflare Registrar, Porkbun, Namecheap) — costo tipico circa 10–15 €/anno per un `.com`; verifica disponibilità e prezzi al momento.
2. Crea il file `public/CNAME` con dentro solo il dominio (es. `michelecarpignanolab.com`).
3. Nel registrar aggiungi i record DNS indicati da GitHub (Settings → Pages → Custom domain) e attiva "Enforce HTTPS".
4. In `astro.config.mjs` imposta `site: 'https://tuodominio.com'` e togli `base`.

Alternative con piano gratuito: Cloudflare Pages o Netlify (collegano lo stesso repository; comando di build `npm run build`, cartella `dist`). Controlla i limiti attuali prima di scegliere.

## Da completare prima della prima pubblicazione
- `src/config/site.ts`: email contatti, profilo MakerWorld, social.
- `src/content/about/en.md` e `it.md`: la presentazione di Carpi Lab; `src/content/cv/en.md` e `it.md`: il CV, che si apre dal bottone (la build si ferma finché contengono `DA COMPLETARE`).
- `astro.config.mjs`: il dominio in `site`.
