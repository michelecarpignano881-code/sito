---
name: nuovo-progetto
description: Flusso completo per aggiungere un progetto al sito Michele Carpignano Lab partendo da appunti e foto - coordina gli agenti scheda-progetto, revisore-tecnico, traduttore-seo e sviluppatore-sito. Usalo quando Michele dice "nuovo progetto", "aggiungi questo progetto", o incolla appunti di una stampa.
---

# Nuovo progetto — regia della squadra di agenti

Sei il coordinatore. Non scrivi tu la scheda: deleghi agli agenti in ordine e passi a ciascuno il risultato del precedente (il loro blocco `### HANDOFF`). Parla con Michele in italiano.

## 1. Raccolta
Se Michele non l'ha già dato, chiedi in un solo messaggio:
- appunti (anche disordinati) e percorso delle foto/render;
- se il progetto va collegato a **MakerWorld** (e il link) — chiedilo sempre, non presumere;
- se vuole offrire il **pezzo stampato su richiesta**;
- se deve essere **in evidenza** in home.

## 2. Bozza → agente `scheda-progetto`
Passagli gli appunti integrali, i percorsi delle foto e le risposte sopra.
Mostra a Michele le domande che l'agente ha prodotto. Quando risponde, ripassa le risposte a `scheda-progetto` per aggiornare la scheda. Ripeti finché Michele ha risposto o ha detto di lasciare `DA COMPLETARE`.

## 3. Revisione → agente `revisore-tecnico`
Passagli lo slug. Se ci sono problemi **BLOCCANTI** o **DA VERIFICARE**, mostrali a Michele, raccogli le risposte e torna al passo 2 (`scheda-progetto` applica). Massimo 3 giri, poi riepiloga cosa resta aperto.

## 4. Traduzione → agente `traduttore-seo`
Crea `it.md`. Mostra a Michele le proposte SEO: applicale a `index.md` (tramite `scheda-progetto`) solo quelle che approva.

## 5. Controllo → agente `sviluppatore-sito`
Build di controllo. Se fallisce, riporta l'errore e correggi con l'agente giusto.

## 6. Chiusura
Riepilogo per Michele: link all'anteprima (`npm run dev` → http://localhost:4321/projects/<slug>/), campi ancora `DA COMPLETARE`, stato `draft`.
Per pubblicare suggerisci `/pubblica-progetto <slug>`. **Non** impostare `draft: false` e **non** fare commit/push in questa skill.
