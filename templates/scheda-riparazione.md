---
# SCHEDA RIPARAZIONE: copia in src/content/repairs/<slug>/index.md
# Testi in INGLESE, traduzione in it.md. Dato sconosciuto = "DA COMPLETARE". Mai inventare.
title: "DA COMPLETARE"
summary: "DA COMPLETARE"             # 1-2 frasi: che macchina, che guasto, com'è finita
date: "DA COMPLETARE"                # fine lavoro, AAAA-MM-GG (o AAAA-MM)
status: in-progress                  # repaired | in-progress | not-repairable
draft: true                          # true finché Michele non approva

# cover: ./images/cover.jpg          # niente targhe, numeri di serie, nomi o volti di altri
coverAlt: "DA COMPLETARE"

# --- MACCHINA E LAVORO (togli le righe facoltative che non servono) ---
machine: "DA COMPLETARE"             # tipo di macchina per la stampa 3D, es. "3D printer"
model: "DA COMPLETARE"               # facoltativo: marca e modello
year: "DA COMPLETARE"                # facoltativo
fault: "DA COMPLETARE"               # il guasto in una frase
partsReplaced: ["DA COMPLETARE"]     # [] se nessuno
tools: ["DA COMPLETARE"]             # [] se non vuoi mostrarli
repairTime: "DA COMPLETARE"          # facoltativo

# --- FASI: fault | diagnosis | parts | repair | test | result ---
process:
  - phase: fault
    title: "DA COMPLETARE"
    text: "DA COMPLETARE"            # cosa faceva o non faceva la macchina
    # image: ./images/guasto.jpg
    # imageAlt: "..."
  - phase: diagnosis
    title: "DA COMPLETARE"
    text: "DA COMPLETARE"            # come hai trovato la causa
  - phase: repair
    title: "DA COMPLETARE"
    text: "DA COMPLETARE"            # cosa hai fatto
  - phase: test
    title: "DA COMPLETARE"
    text: "DA COMPLETARE"            # come hai controllato che funzioni
  - phase: result
    title: "DA COMPLETARE"
    text: "DA COMPLETARE"
gallery: []
#  - src: ./images/foto-1.jpg
#    alt: "Descrizione"
---
