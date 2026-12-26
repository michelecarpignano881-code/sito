---
# --- IDENTITY ---
title: "Rua's Got Talent Trophy: Laser-Engraved Wood in a 3D Printed Frame"
summary: "Three podium trophies for Rua's Got Talent, the talent show of the Salesian oratory Michele Rua. A laser-cut and engraved wooden star, held in a gold, silver or bronze 3D printed frame, on a base carrying the participant's name."
date: "2026-12-07"
status: completed
category: "awards"
tags: [trophy, award, laser cutting, laser engraving, wood, mixed materials, oratory, maker lab]
featured: true
draft: false

# --- IMAGES ---
cover: ./images/trophy-gold-label.jpg
coverAlt: "Photo of the finished first-place trophy on a clean light background: the wooden star engraved with \"Rua's got talent\" in its gold frame, standing in the black base. The bordeaux name label in the pocket reads \"NOME PARTECIPANTE\" (participant name) as a generic example."
coverLabels:
  - { text: "Frame", x: 79, y: 41, lx: 88, ly: 24 }
  - { text: "Wood star", x: 47, y: 60, lx: 14, ly: 22 }
  - { text: "Base", x: 25.7, y: 85.7, lx: 12, ly: 94 }
  - { text: "Name label", x: 65.5, y: 84, lx: 80, ly: 94 }
gallery:
  - src: ./images/trophy-silver-label.jpg
    alt: "Photo of the second-place trophy on a clean light background: the engraved wooden star in its silver frame, in the black base with a bordeaux label reading \"NOME PARTECIPANTE\" as a generic example."
  - src: ./images/trophy-bronze-label.jpg
    alt: "Photo of the third-place trophy on a clean light background: the small engraved wooden star in its bronze frame, in the black base with a bordeaux label reading \"NOME PARTECIPANTE\" as a generic example."
  - src: ./images/trophies-names-hidden.jpg
    alt: "Photo of the three finished trophies on a wooden table: gold, silver and bronze frames around engraved wooden stars, each in a black base. On the right, the bordeaux name labels, all reading \"NOME PARTECIPANTE\" as a generic example; behind, a bottle of glue."
  - src: ./images/render-1st-place.png
    fit: contain
    alt: "Fusion render of the first-place trophy: wooden star in a gold frame, on a black base with a bordeaux placeholder name label."
  - src: ./images/render-2nd-place.png
    fit: contain
    alt: "Fusion render of the second-place trophy: wooden star in a silver frame, on a black base with a bordeaux placeholder name label."
  - src: ./images/render-3rd-place.png
    fit: contain
    alt: "Fusion render of the third-place trophy: small wooden star in a bronze frame, on a black base with a bordeaux placeholder name label."
  - src: ./images/plate-base.png
    fit: contain
    alt: "Bambu Studio preview of the black base on the build plate, with the long slot for the star and the label pocket."

# --- DESIGN ---
design:
  software: ["Fusion", "Bambu Studio", "xTool"]
  designTime: "4 days"
  original: true

# --- PRINT ---
print:
  printer: "Bambu Lab H2C (frames), Bambu Lab P1S (bases and labels), xTool S1 laser (wood stars)"
  materials:
    - type: "PLA Silk+"
      brand: "Bambu Lab"
      color: "Gold (1st place)"
    - type: "PLA Silk+"
      brand: "Bambu Lab"
      color: "Silver (2nd place)"
    - type: "PLA Silk+"
      brand: "Bambu Lab"
      color: "Bronze (3rd place)"
    - type: "PLA Basic"
      brand: "Bambu Lab"
      color: "Black (bases)"
    - type: "PLA Basic"
      brand: "Bambu Lab"
      color: "Bordeaux red (labels)"
    - type: "PLA Basic"
      brand: "Bambu Lab"
      color: "White (names on the labels)"
    - type: "Wood, 10 mm"
  parts: "5 per trophy (2 frame halves, wooden star, base, name label)"
  dimensions: "1st place: about 285 × 112 × 276 mm (frame 285 × 271 mm, base 240 × 112 × 25 mm)"
postProcessing: "The two frame halves are glued together around the wooden star. Glue goes only between the halves, never in the groove that holds the wood."

# --- PROCESS ---
process:
  - phase: idea
    title: "A trophy for the oratory talent show"
    text: "Rua's Got Talent is a talent show inspired by Italia's Got Talent, held at the Teatro Monterosa of the Salesian oratory Michele Rua, where I volunteer. The show needed three trophies, one for each of the first three places. I designed them; for production I relied on the machines of the oratory's maker lab."
  - phase: design
    title: "Three materials, one star"
    text: "Each trophy is made of three layers. In the middle is a laser-cut wooden star engraved with \"Rua's got talent\"; the two halves of a 3D printed frame enclose it from the front and the back. The same design comes in three sizes: the largest for first place, the smallest for third."
    image: ./images/render-exploded.png
    imageAlt: "Exploded Fusion render of the star: front half of the gold frame, engraved wooden star and back half of the frame, spaced apart."
    labels:
      - { text: "Front half", x: 28.7, y: 43.5, lx: 10, ly: 20 }
      - { text: "Wood star", x: 44.5, y: 54.6, lx: 13, ly: 76 }
      - { text: "Back half", x: 80.5, y: 42.3, lx: 90, ly: 20 }
  - phase: prototype
    title: "Laser files: cut and engrave"
    text: "The stars are cut from a 10 mm wood panel on an xTool S1 laser. Each file has two layers: one cuts the outline of the star, the other engraves the text. The largest star is about 237 × 226 mm."
    image: ./images/laser-file-star.png
    imageAlt: "Laser file of the largest star: the red cut outline of the star with the text \"Rua's got talent\" to engrave."
    video: laser-engraving.mp4
    videoAlt: "Video: the xTool S1 laser head engraving the text \"Rua's got talent\" on the wood panel."
  - phase: design
    title: "Where the glue goes"
    text: "The two frame halves sandwich the wooden star. The section (see image) shows where the glue goes: only on the faces where the front half and the back half touch. The groove that holds the 10 mm wood gets no glue."
    image: ./images/glue-section.png
    imageAlt: "Section drawing of the frame: back half on top, front half below, the 10 mm wood panel in the groove on the right. A red line marks the glue between the two halves; a note says no glue in the groove."
  - phase: design
    title: "Base and name labels"
    text: "The star stands in a printed base. For first place the base is 240 × 112 × 25 mm, with a 19 mm slot for the star and, at the front, a 120 × 22 mm pocket with snap-in seats for the name label. The slot is designed on purpose so that the star, once inserted, sits at a slight tilt. The same goes for all three trophies. The labels, 120 × 22 mm, are printed in bordeaux red with the name in white."
    image: ./images/plate-base.png
    imageAlt: "Bambu Studio preview of the black base on the build plate, with the long slot for the star and the label pocket."
  - phase: print
    title: "Optimizing the work"
    text: "To optimize the work I split the printing between two machines. The Bambu Lab H2C printed the frames in PLA Silk+: gold for first place, silver for second, bronze for third, one plate per half. The Bambu Lab P1S printed bases and labels in PLA Basic: black bases, bordeaux red labels with white names. Only original Bambu Lab filament. Settings are the same for every file: 0.2 mm layers, 3 walls, 15% grid infill, no supports."
    image: ./images/two-printers.png
    video: printing-frame.mp4
    videoAlt: "Video: the Bambu Lab H2C printing one half of the gold frame for the first-place trophy."
    imageAlt: "Two print setups side by side. Left, Bambu Lab H2C: the two gold halves of a frame on their plates. Right, Bambu Lab P1S: the black base and the plate of name labels, with the names blurred."
  - phase: final
    title: "The finished trophies"
    text: "The result: three trophies with the same design and three different finishes. The engraved wooden star, held in its gold, silver or bronze frame, rises at a slight tilt from the black base. At the front, the bordeaux label carries the participant's name in white. In the renders and in the cover photo the label shows the generic text \"NOME PARTECIPANTE\" (participant name)."
    image: ./images/render-podium.png
    imageAlt: "Fusion renders of the three trophies side by side at their relative sizes: gold for first place, silver for second, bronze for third, each with a bordeaux placeholder name label."

# --- VIDEOS ---
videos:
  - src: laser-at-work.mp4
    title: "xTool S1 laser working on the wood panel"
  - src: printing-frame-start.mp4
    title: "H2C: the first-place frame at the start of the print"
  - src: printing-frame-top.mp4
    title: "H2C: the star frame seen from above"

# --- SALES ---
printedOnRequest: false
---
