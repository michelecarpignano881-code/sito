---
# =====================================================================
# SCHEDA PROGETTO — Michele Carpignano Lab
# Copia questa cartella in: src/content/projects/<slug>/index.md
#   <slug> = nome breve, minuscolo, con trattini (es. supporto-cuffie)
# Testi in INGLESE. La traduzione italiana va in it.md (modello: scheda-progetto.it.md)
# Ogni dato che non conosci: "DA COMPLETARE". Mai inventare.
# Finché c'è un "DA COMPLETARE", draft deve restare true (il sito non si pubblica).
# =====================================================================

# --- IDENTITÀ ---
title: "Example project (template)"   # esempio: resta sempre in bozza, eliminalo quando vuoi
summary: "DA COMPLETARE"             # 1-2 frasi: cosa è e a cosa serve (anche descrizione Google)
date: "DA COMPLETARE"                # data di completamento, formato AAAA-MM-GG
status: completed                    # completed | in-progress | prototype
category: "DA COMPLETARE"            # es. Functional, Home, Tools, Cosplay, Spare parts, Gadgets
tags: []                             # es. [desk, organizer, snap-fit]
featured: false                      # true = in evidenza in home (i migliori per i colloqui)
draft: true                          # true finché la scheda non è approvata

# --- IMMAGINI (file nella cartella images/ del progetto) ---
# cover: ./images/cover.jpg          # togli il # quando la foto esiste
coverAlt: "DA COMPLETARE"            # descrizione della foto (accessibilità)
gallery: []
#  - src: ./images/foto-1.jpg
#    alt: "Descrizione"

# --- PROGETTAZIONE ---
design:
  software: []                       # es. [Fusion, Bambu Studio]
  designTime: "DA COMPLETARE"        # es. "6 h"
  original: true                     # false se è un remix
  # remixOf: https://...             # solo se remix

# --- STAMPA ---
print:
  printer: "DA COMPLETARE"           # es. "Bambu Lab P1S"
  materials:
    - type: "DA COMPLETARE"          # es. PLA, PETG, TPU, ASA
      brand: "DA COMPLETARE"
      color: "DA COMPLETARE"
  nozzle: "DA COMPLETARE"            # es. "0.4 mm"
  layerHeight: "DA COMPLETARE"       # es. "0.2 mm"
  infill: "DA COMPLETARE"            # es. "15% gyroid"
  supports: "DA COMPLETARE"          # es. "None" / "Tree, build plate only"
  printTime: "DA COMPLETARE"         # es. "3 h 40 min"
  filamentUsed: "DA COMPLETARE"      # es. "85 g"
  parts: "DA COMPLETARE"             # numero di pezzi, es. "3"
  dimensions: "DA COMPLETARE"        # es. "120 × 80 × 45 mm"
postProcessing: "DA COMPLETARE"      # es. "Sanding, primer, acrylic paint" oppure "None"

# --- FASI DI CREAZIONE (in ordine) ---
# phase: idea | design | prototype | test | print | post | final
process:
  - phase: idea
    title: "DA COMPLETARE"
    text: "DA COMPLETARE"            # il problema da risolvere / l'ispirazione
    # image: ./images/schizzo.jpg
    # imageAlt: "..."
  - phase: design
    title: "DA COMPLETARE"
    text: "DA COMPLETARE"            # scelte di progetto, vincoli, tolleranze
  - phase: print
    title: "DA COMPLETARE"
    text: "DA COMPLETARE"            # orientamento, problemi, soluzioni
  - phase: final
    title: "DA COMPLETARE"
    text: "DA COMPLETARE"

lessons: "DA COMPLETARE"             # cosa hai imparato (molto utile ai colloqui)

# --- VENDITA ---
# makerworld: SOLO se Michele dice esplicitamente che questo progetto è su MakerWorld.
# makerworld: https://makerworld.com/en/models/...
printedOnRequest: false              # true = mostra "Request a printed piece"
---

<!-- Testo libero facoltativo (in inglese): la storia del progetto, dettagli in più.
     Se non c'è niente da aggiungere, lascia vuoto. -->
