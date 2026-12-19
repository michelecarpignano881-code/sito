---
# --- IDENTITY ---
title: "Tripod Power Bank Holder with Gear-Adjustable Grip and Ratchet Strap"
summary: "Clamp-on holder that keeps a power bank on a tripod leg, so you can charge your phone while shooting. A knob drives the moving jaw through a rack and pinion; a ratchet strap at the top keeps the power bank in place."
date: "2026-12-10"
status: completed
category: "functional"
tags: [tripod, power bank, photography, rack and pinion, ratchet strap, print in place, TPU]
featured: false
draft: true

# --- IMAGES ---
cover: ./images/render-v5-with-power-bank.png
coverAlt: "Fusion render of prototype 5 holding a power bank (shown as a grey block): blue base with the fixed jaw, black moving jaw on the right, ratchet strap across the top with its buckle on the left, and the gear knob at the bottom."
coverLabels:
  - { text: "Ratchet strap", x: 22, y: 19, lx: 15, ly: 32 }
  - { text: "Buckle", x: 33, y: 17, lx: 30, ly: 4 }
  - { text: "Power bank", x: 57.5, y: 49.5, lx: 72, ly: 4 }
  - { text: "Fixed jaw", x: 39.6, y: 58.7, lx: 16, ly: 58 }
  - { text: "Moving jaw", x: 74.3, y: 58.7, lx: 90, ly: 48 }
  - { text: "Knob", x: 58.4, y: 84, lx: 82, ly: 93 }
  - { text: "Base", x: 42.5, y: 90, lx: 22, ly: 95 }
gallery:
  - src: ./images/render-v5-front.png
    alt: "Fusion render of prototype 5 from the front, without the power bank: blue base with the fixed jaw, black moving jaw, ratchet strap and buckle at the top, gear knob at the bottom."
  - src: ./images/render-v5-back-clamp.png
    alt: "Fusion render of prototype 5 from the back: the hinged clamp for the tripod leg with the thumb screw, and the CARPI LAB logo on the base."
  - src: ./images/render-v5-exploded.png
    alt: "Exploded Fusion render of prototype 5: base, moving jaw, TPU pads, gear cover, pinion, knob, M3 screws, metal M8 nut, thumb screw, TPU liner, ratchet strap and buckle."
  - src: ./images/render-v5-side-power-bank.png
    alt: "Fusion render of prototype 5 from the side with the power bank in place and the strap across the top."
  - src: ./images/render-v5-pawl.png
    alt: "Close-up Fusion render of the buckle: the pawl teeth engaging the 1.5 mm teeth of the strap."
  - src: ./images/render-v5-metal-nut.png
    alt: "Close-up Fusion render of the clamp closure: the metal M8 hex nut in its side pocket, next to the thumb screw."
  - src: ./images/prototype2-parts.jpg
    alt: "Green parts of prototype 2: the base with the print-in-place hinge and the gear mechanism with its cover, next to the knob."
  - src: ./images/prototype-2465.jpg
    alt: "First red prototype of the hinged clamp with black TPU liner, thumb screw and nut, next to post-it notes with the planned corrections."
  - src: ./images/prototype-2470.jpg
    alt: "Red prototype clamp closed, seen from the side, with the star knob of the thumb screw on top."

# --- DESIGN ---
design:
  software: ["Fusion 360", "Bambu Studio"]
  designTime: "DA COMPLETARE"
  original: true

# --- PRINT ---
print:
  printer: "Bambu Lab X1 Carbon (0.4 mm nozzle)"
  materials:
    - type: "PETG Basic"
      brand: "Bambu Lab"
      color: "DA COMPLETARE"
    - type: "TPU 95A"
      brand: "Bambu Lab"
      color: "DA COMPLETARE"
  filamentUsed: "About 246 g (234 g PETG + 12 g TPU, Bambu Studio estimate)"
  parts: "12 printed parts + 4 M3×10 self-tapping screws and 1 metal M8 nut"
  dimensions: "About 120 × 198 × 87 mm with the buckle"
postProcessing: "Remove the supports, gently work the clamp back and forth to free the print-in-place hinge, then glue the two TPU pads into their seats on the jaws."

# --- PROCESS ---
process:
  - phase: idea
    title: "Power on the tripod"
    text: "Charging the phone during a shoot, with the power bank fixed right on the tripod. That was the idea: a holder that clamps onto a leg of the Vanguard tripod. The design starts from two exact measurements: the leg, 20 mm in diameter, and the UGREEN 145 W 25000 mAh power bank, which measures 80.8 × 26.7 × 160 mm and weighs 513 g."
  - phase: design
    title: "Rack and pinion grip"
    text: "The grip works with a rack and pinion: turn the knob and the pinion drives the racks, so the jaws close on the power bank. The power bank stands upright on a ledge, with its ports on the short side facing up and always free. On the back, a clamp closes around the 20 mm leg; a 1.6 mm TPU liner protects the leg and improves the grip. In the first two versions both jaws moved, in opposite directions."
    image: ./images/render-exploded-v2-green.png
    imageAlt: "Exploded Fusion render of version 2 showing every part of the holder."
    labels:
      - { text: "TPU liner", x: 59, y: 15, lx: 76, ly: 12 }
      - { text: "Base", x: 46, y: 35, lx: 30, ly: 18 }
      - { text: "Jaw", x: 25, y: 45, lx: 10, ly: 38 }
      - { text: "Jaw", x: 60, y: 88, lx: 76, ly: 93 }
      - { text: "Gear cover", x: 44, y: 80, lx: 53, ly: 97 }
      - { text: "Knob", x: 34.5, y: 78, lx: 14, ly: 80 }
      - { text: "Hex shaft", x: 44.5, y: 74, lx: 16, ly: 66 }
      - { text: "Square nut", x: 68.5, y: 54, lx: 84, ly: 58 }
      - { text: "Thumb screw", x: 75.5, y: 43, lx: 86, ly: 33 }
      - { text: "M3 screws", x: 46.5, y: 89.5, lx: 30, ly: 90 }
  - phase: design
    title: "Version 1: 12 parts"
    text: "The first version had 12 printed parts. The clamp was a separate moving piece, joined to the base by a printed pin that snaps in with two tabs and comes out by squeezing them. The clamp closed with a printed M8 thumb screw into a hex nut. Besides the parts, the project included test pieces: the clamp, the gear base and the two racks."
    image: ./images/v1-exploded-back-pin-red.png
    imageAlt: "Exploded Fusion render of version 1 (in red) seen from the back: base plate, separate moving clamp, printed hinge pin below, thumb screw, TPU liner and one jaw with its rack."
    labels:
      - { text: "TPU liner", x: 42, y: 15, lx: 24, ly: 10 }
      - { text: "Base", x: 55, y: 45, lx: 72, ly: 20 }
      - { text: "Clamp", x: 31, y: 64, lx: 20, ly: 80 }
      - { text: "Hinge pin", x: 49, y: 85, lx: 34, ly: 92 }
      - { text: "Thumb screw", x: 17, y: 60, lx: 10, ly: 48 }
      - { text: "Jaw", x: 84, y: 40, lx: 92, ly: 25 }
      - { text: "Knob", x: 68, y: 66, lx: 78, ly: 84 }
  - phase: prototype
    title: "Prototype 1: checking the fits"
    text: "Prototype 1 was printed to check how the parts fit together. The corrections were written on post-it notes next to the pieces: end stops for the racks, the hinge as a single printed piece (removing the pin, one part fewer), a simpler closure, rounded sharp edges and the CARPI LAB logo."
    image: ./images/prototype-2461.jpg
    imageAlt: "Red parts of the first prototype laid out on a desk with yellow and green post-it notes listing the corrections."
  - phase: test
    title: "The gear mechanism under test"
    text: "The rack and pinion was checked on its own: the pinion in the middle, one rack above and one below. The note next to it asks for end stops on the racks."
    image: ./images/prototype-2462-gears.jpg
    imageAlt: "Red gear test piece seen from above: pinion with hex shaft between two racks, next to a post-it asking for rack end stops."
  - phase: design
    title: "Prototype 2: 10 parts"
    text: "Prototype 2 comes from the corrections noted on prototype 1 and goes from 12 to 10 parts. The hinge is printed in place: the clamp comes off the printer already assembled on the base and the pin is no longer needed. For the closure, an M8 square nut slides into its seat from the side. The racks have built-in end stops, the outer edges are filleted and the logo is engraved on the back."
    image: ./images/render-back-clamp-v2-green.png
    imageAlt: "Fusion render of version 2 seen from the back, with the hinged clamp and the logo."
    labels:
      - { text: "TPU liner", x: 43, y: 38, lx: 22, ly: 26 }
      - { text: "Clamp", x: 41, y: 57, lx: 18, ly: 70 }
      - { text: "Thumb screw", x: 30, y: 48, lx: 12, ly: 40 }
      - { text: "Base", x: 55, y: 75, lx: 78, ly: 84 }
      - { text: "Jaw", x: 69, y: 40, lx: 86, ly: 30 }
  - phase: design
    title: "Detail: the end-stop system"
    text: "The end stops are made of two elements that work together: a small tooth at the tip of each rack and a slot cut into the inner side of the gear cover. When the knob turns, each tooth runs in its slot; at the end of the slot it stops the rack, and with it the jaw. There is 0.4 mm of clearance between tooth and slot."
    image: ./images/v2-cover-end-stop-slots.jpg
    imageAlt: "Red printed gear cover seen from the inner side: central hole for the shaft, four screw holes at the corners and two slots at opposite corners for the rack end stops."
  - phase: test
    title: "Prototype 2 on the tripod"
    text: "Mounted on the tripod with the power bank, prototype 2 showed two problems: one jaw twisted in its plane, and the clamp did not grip the leg tightly enough."
    image: ./images/prototype2-problem.jpg
    imageAlt: "Two photos of prototype 2 mounted on the tripod leg with the power bank: on the right, the left jaw rotated in its plane."
  - phase: design
    title: "Prototype 3: a fixed jaw and a guide rail"
    text: "Two fixes turned prototype 2 into prototype 3. The jaws: one fixed jaw built into the base, and one moving jaw guided by a rail, so it can no longer twist under the weight of the power bank. The clamp: the gap between its two halves goes from 1 to 2.5 mm, so it can close tighter, and the nut is replaced by an M8 thread printed in the base, one part fewer."
    image: ./images/render-v3-front.png
    imageAlt: "Fusion render of prototype 3 from the front: fixed jaw built into the base, moving jaw on a rail and the gear knob at the bottom."
  - phase: test
    title: "Holding the top: four options"
    text: "Prototype 3 worked, but the grip on the power bank was weak: the top tipped forward out of the jaws, and it wobbled slightly sideways. It needed something to hold it at the top, adapting to the whole opening like a belt and passing in front, because the ports are at the top. I looked at four options: a TPU strap with holes closed on a peg (fixed steps, and TPU stretches); a ratchet strap with buckle and pawl (continuous adjustment, tightened with one hand); a TPU loop band between two hooks (the tension changes with the opening and it can slip off); a telescopic bracket with a knob (more parts and more bulk at the top). I chose the ratchet strap."
    image: ./images/top-hold-concepts.png
    imageAlt: "Sketch board of the four options for holding the power bank at the top: TPU strap with holes, ratchet strap (marked as chosen), TPU loop band and telescopic bracket."
  - phase: design
    title: "Prototype 4: the ratchet strap"
    text: "Prototype 4 adds the ratchet strap at the top. It runs across the front of the power bank, about 30 mm below the ports, enters through a slot in the moving jaw and locks into a buckle with a pawl printed on the fixed jaw. Pull the tail to tighten, lift the pawl tab to release. To carry the strap, the jaw uprights are 46 mm taller, and 1.5 mm anti-slip TPU pads are glued into the inner faces of the jaws. Printed and tested, it held the power bank well, but the strap teeth did not grip enough: 0.6 mm teeth at 1.5 mm pitch with 0.4 mm of engagement, too small for a 0.4 mm nozzle and 0.2 mm layers."
    image: ./images/render-v4-ratchet.png
    imageAlt: "Close-up Fusion render of prototype 4: the ratchet strap with small teeth passing through the buckle printed on the fixed jaw."
  - phase: design
    title: "Prototype 5: stronger ratchet, metal nut"
    text: "Prototype 5 reinforces the ratchet. The strap teeth are now 1.5 mm high at 3 mm pitch and the strap is 1.8 mm thick (it was 1.2 mm). The pawl has 3 teeth, each engaging 1.2 mm, with vertical locking faces. The buckle becomes a separate part, printed on its side so that teeth and pawl spring lie in the print plane. It slides onto a dovetail on the fixed jaw post, with 0.15 mm clearance per side, down to a stop; under load it pushes against the post. The 1.6 mm pawl spring is anchored at the outer end of the buckle, so under load it works in tension, and the release tab sits on top. The printed M8 thread in the base did not hold either: the thumb screw now closes into a metal M8 nut slid into a hex pocket from the side, where it cannot turn. Prototype 5 was printed and tested, and it works."
    image: ./images/render-v5-buckle-dovetail.png
    imageAlt: "Fusion render of the separate buckle of prototype 5 above the dovetail on the fixed jaw post, before sliding it on."
  - phase: print
    title: "Two plates"
    text: "Plate 1, rigid parts: PETG Basic for all of them, 0.20 mm layers, 4 walls, 25% gyroid, tree supports only on the base (from the build plate) and under the arm of the moving jaw, about 8 h 27 min and 234 g. Plate 2, liner and pads: TPU 95A from an external spool, no supports, about 44 min and 12 g. The parts are already oriented for printing: the 198 mm base stands upright and the buckle lies on its side."
  - phase: post
    title: "Assembly in 12 steps"
    text: "An illustrated [PDF guide](./assembly-guide.pdf) covers the assembly: free the hinge, fit the pinion and the moving jaw on its rail, close the gear cover with 4 M3×10 screws, add the knob, glue the TPU pads, fit the TPU liner on the leg, slide the metal nut into its pocket and close the clamp with the thumb screw, tighten the power bank with the knob, slide the buckle onto the dovetail and close the strap across the front."
    image: ./images/guide-v5-buckle.png
    imageAlt: "Assembly guide illustration, step 10: the buckle being slid down onto the dovetail of the fixed jaw post."

# --- SALES ---
printedOnRequest: false
---

## Useful info

**Compatibility:** 20 mm tripod legs (with the TPU liner). Power banks 68–87 mm wide, up to 27 mm thick.

**Hardware:** 4 × M3×10 self-tapping screws for the gear cover, 1 × metal M8 hex nut (ISO 4032, 13 mm across flats) for the clamp, gel super glue or thin double-sided tape for the TPU pads.
