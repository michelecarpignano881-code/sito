---
# --- IDENTITY ---
title: "Restoring a Muji Laptop Stand: 3D Printed Replacement Pads"
summary: "Two of the four grip pads on my folding Muji laptop stand were gone, and the laptop kept sliding. I measured the empty pockets, modelled a parametric pad in Fusion and printed new ones in flexible TPU."
date: "2026-12-19"
status: completed
category: "spare parts"
tags: [restoration, spare part, Muji, laptop stand, TPU, parametric]
featured: false
draft: false

# --- IMAGES ---
cover: ./images/cover-before-after.jpg
coverAlt: "Before and after, same framing: on the left an arm of the Muji stand with the empty pad pocket, on the right the same arm with the new black TPU pad fitted in the pocket."
coverLabels:
  - { text: "Before", x: 24, y: 43, lx: 14, ly: 80 }
  - { text: "After", x: 75, y: 47, lx: 86, ly: 80 }
gallery:
  - src: ./images/final-pads-fitted.jpg
    alt: "The restored Muji stand opened in an X shape, seen from above: the two new black TPU pads on the upper arms and the two original grey pads on the lower arms."
    labels:
      - { text: "New pad", x: 24, y: 27, lx: 8, ly: 12 }
      - { text: "New pad", x: 82, y: 27.5, lx: 92, ly: 12 }
      - { text: "Original pad", x: 24, y: 62.5, lx: 10, ly: 80 }
      - { text: "Original pad", x: 81, y: 63, lx: 90, ly: 82 }
  - src: ./images/stand-overview.jpg
    alt: "Muji folding aluminium laptop stand opened in an X shape on a wooden desk. The two lower arms still have their grey pads; on the two upper arms only the empty pockets are left."
    labels:
      - { text: "Empty pocket", x: 26, y: 27.5, lx: 10, ly: 32 }
      - { text: "Empty pocket", x: 73, y: 28, lx: 90, ly: 34 }
      - { text: "Original pad", x: 26, y: 56, lx: 8, ly: 50 }
      - { text: "Original pad", x: 75, y: 55, lx: 92, ly: 50 }
  - src: ./images/pad-original.jpg
    alt: "Close-up of a lower arm of the stand with its original grey pad, a rectangle with rounded corners set into a shallow pocket."
    labels:
      - { text: "Original pad", x: 61, y: 72.5, lx: 40, ly: 55 }
      - { text: "Hook", x: 86, y: 88.5, lx: 72, ly: 96 }
  - src: ./images/pocket-empty-1.jpg
    alt: "Close-up of an upper arm of the stand: the pad is missing and the empty pocket shows the old adhesive."
    labels:
      - { text: "Empty pocket", x: 48.5, y: 39, lx: 25, ly: 22 }
  - src: ./images/pocket-empty-2.jpg
    alt: "Another upper arm with the empty pocket and old adhesive residue where the pad used to be."
    labels:
      - { text: "Empty pocket", x: 52, y: 48, lx: 75, ly: 30 }
  - src: ./images/photo-2601.jpg
    alt: "A printed black TPU pad on a cutting mat, showing its rounded corners and textured top surface."
    labels:
      - { text: "TPU pad", x: 54, y: 62, lx: 30, ly: 80 }
  - src: ./images/photo-2602.jpg
    alt: "A printed black TPU pad on the corner of a cutting mat with centimetre markings, about 2.6 cm long."
    labels:
      - { text: "TPU pad", x: 46, y: 38, lx: 70, ly: 70 }
  - src: ./images/test1-pad-next-to-pocket.jpg
    alt: "The black TPU test pad next to an empty pocket on the folded stand: the outline matches the pocket."
    labels:
      - { text: "Test pad", x: 41, y: 38.5, lx: 25, ly: 60 }
      - { text: "Empty pocket", x: 44, y: 32.5, lx: 70, ly: 20 }

# --- DESIGN ---
design:
  software: ["Fusion", "Bambu Studio"]
  original: true

# --- PRINT ---
print:
  printer: "Bambu Lab X1 Carbon"
  materials:
    - type: "TPU 95A HF"
      brand: "Bambu Lab"
      color: "Black"
  parts: "1 pad design, printed once for each missing pad (2 on this stand)"
  dimensions: "25.6 × 5.6 × 0.4 mm (one pad)"

# --- PROCESS ---
process:
  - phase: idea
    title: "Two pads lost, one stand that slips"
    text: "I have had this folding aluminium stand from Muji for about a year, and it travels with me: to libraries, to friends' homes. It holds the laptop on four small grey pads, set into shallow pockets on the arms. Over time the two upper pads came off, leaving only empty pockets and a trace of old glue. The stand still opened and worked, but the laptop no longer stayed put: it slid. Everything else was in good shape, solid and well made, so repairing it made more sense than buying a new one. The two lower pads were still there, and they gave me the original shape to copy: a flat rectangle with rounded corners."
    image: ./images/pocket-empty-1.jpg
    imageAlt: "Empty pocket on an upper arm of the stand, with old adhesive where the pad used to be."
    labels:
      - { text: "Empty pocket", x: 48.5, y: 39, lx: 25, ly: 22 }
  - phase: design
    title: "Measuring the pocket, modelling the pad"
    text: "Muji's product page lists no dimensions and no material for the pads, so the caliper was the only reference. The pocket measures about 26 × 6 mm and is less than 1 mm deep. I modelled the pad in Fusion as a parametric part: length, width, thickness, corner radius and clearance are all user parameters, so each correction is a single number to change. The corner radius (1.5 mm) is estimated from the photos, not measured. The first version was 1 mm thick, to stand slightly proud of the pocket and grip the laptop."
    image: ./images/photo-2602.jpg
    imageAlt: "A printed black TPU pad on a cutting mat with centimetre markings."
    labels:
      - { text: "TPU pad", x: 46, y: 38, lx: 70, ly: 70 }
  - phase: design
    title: "Version 2: room to fit"
    text: "A pad cut exactly to the pocket risks not going in: prints tend to come out a little oversize, and the measurements are approximate. Version 2 takes 0.1 mm off each side, for 25.8 × 5.8 × 1 mm. That small gap also leaves room for the glue."
  - phase: print
    title: "Printing in TPU"
    text: "The pads are printed in Bambu Lab TPU 95A HF, a flexible filament, on a Bambu Lab X1 Carbon with a 0.4 mm nozzle and a textured plate. With parts this thin every layer counts, so the layer height is 0.1 mm, with a 0.2 mm first layer."
  - phase: test
    title: "Test prints: finding the thickness"
    text: "The first test pad had the right outline and covered the pocket almost exactly, but it was too thick: it stood well above the aluminium, while the original pads sit almost flush. Two reasons: it was thicker than the pocket is deep, and the pocket still held old glue. So I cleaned the pocket and printed a set of four pads at 0.5, 0.6, 0.7 and 0.8 mm, each with its thickness engraved on the underside. The 0.5 mm one was the best of the four, and I went one step further, to 0.4 mm. The test pads were still a touch larger than the pocket, so the clearance went up from 0.1 to 0.2 mm per side."
    image: ./images/test1-pad-in-pocket.jpg
    imageAlt: "The black TPU test pad set in the pocket of the stand, standing visibly above the aluminium surface."
    labels:
      - { text: "Test pad", x: 40, y: 50, lx: 30, ly: 30 }
      - { text: "Hook", x: 60.5, y: 58.5, lx: 75, ly: 75 }
  - phase: final
    title: "Version 3: the final pad"
    text: "The final pad measures 25.6 × 5.6 × 0.4 mm. Both missing pads are back in place: two new black ones on the upper arms, next to the two original grey ones on the lower arms. The cover photo shows the same arm before and after, from the same angle."
    image: ./images/final-pads-fitted.jpg
    imageAlt: "The restored stand seen from above, with the two new black pads on the upper arms."
    labels:
      - { text: "New pad", x: 24, y: 27, lx: 8, ly: 12 }
      - { text: "New pad", x: 82, y: 27.5, lx: 92, ly: 12 }
      - { text: "Original pad", x: 24, y: 62.5, lx: 10, ly: 80 }
      - { text: "Original pad", x: 81, y: 63, lx: 90, ly: 82 }
---
