// Particolari della stanza di Michele, ricostruiti dalle sue foto in forma semplificata:
// il mobiletto in feltro con la lampada rossa, il pouf e la custodia della chitarra.
// Ogni modello nasce con la base a y = 0, centrato su x e z, con il davanti verso -z.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
/** Parallelepipedo con gli spigoli arrotondati (niente forme "squadrate") */
const rbox = (w: number, h: number, d: number) =>
  new RoundedBoxGeometry(w, h, d, 3, Math.max(0.0005, Math.min(0.014, Math.min(w, h, d) * 0.3)));

const std = (o: THREE.MeshStandardMaterialParameters) => new THREE.MeshStandardMaterial({ roughness: 0.45, ...o });
function box(g: THREE.Object3D, w: number, h: number, d: number, mat: THREE.Material, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(rbox(w, h, d), mat);
  m.position.set(x, y + h / 2, z);
  m.castShadow = m.receiveShadow = true;
  g.add(m);
  return m;
}
function cyl(g: THREE.Object3D, rt: number, rb: number, h: number, mat: THREE.Material, x = 0, y = 0, z = 0, seg = 20) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat);
  m.position.set(x, y + h / 2, z);
  m.castShadow = m.receiveShadow = true;
  g.add(m);
  return m;
}
export type Lang = 'it' | 'en';
/* ---------- Mobiletto in feltro con piano in rovere e lampada rossa intrecciata ---------- */
function feltTexture(base: string, seed: number) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const g = c.getContext('2d')!;
  g.fillStyle = base;
  g.fillRect(0, 0, 256, 128);
  let s = seed;
  const r = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
  for (let i = 0; i < 2500; i++) {
    g.fillStyle = `rgba(255,255,255,${r() * 0.06})`;
    g.fillRect(r() * 256, r() * 128, 1, 1);
  }
  for (let x = 0; x < 256; x += 16) {
    g.fillStyle = 'rgba(0,0,0,0.35)';
    g.fillRect(x, 0, 2, 128); // scanalature verticali
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = THREE.RepeatWrapping;
  t.repeat.x = 2;
  return t;
}
export function feltCabinet(oak: THREE.Material) {
  const g = new THREE.Group();
  const R = 0.21, H = 0.5;
  // corpo: grigio antracite per gran parte, bordeaux su un fianco
  const grey = new THREE.Mesh(
    new THREE.CylinderGeometry(R, R, H, 48, 1, true, 0.6, Math.PI * 1.35),
    std({ map: feltTexture('#3b3c40', 3), roughness: 1, side: THREE.DoubleSide }),
  );
  const red = new THREE.Mesh(
    new THREE.CylinderGeometry(R, R, H, 32, 1, true, 0.6 + Math.PI * 1.35, Math.PI * 0.45),
    std({ map: feltTexture('#5a2a2a', 5), roughness: 1, side: THREE.DoubleSide }),
  );
  [grey, red].forEach((m) => {
    m.position.y = 0.04 + H / 2;
    m.castShadow = m.receiveShadow = true;
    g.add(m);
  });
  // anta nera scorrevole (bordo dell'apertura) e ripiano in feltro verde
  box(g, 0.012, H, 0.012, std({ color: 0x1a1a1a, metalness: 0.5 }), Math.sin(0.6) * R, 0.04, Math.cos(0.6) * R);
  const tray = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.9, R * 0.9, 0.04, 32), std({ color: 0x8cc63f, roughness: 1 }));
  tray.position.y = 0.3;
  g.add(tray);
  const inside = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.97, R * 0.97, H, 32, 1, true), std({ color: 0x141414, roughness: 1, side: THREE.BackSide }));
  inside.position.y = 0.04 + H / 2;
  g.add(inside);
  // base e piano in rovere a forma di "sasso" (quadrato molto arrotondato)
  const shape = new THREE.Shape();
  const a = 0.27, b = 0.24, rr = 0.15;
  shape.moveTo(-a + rr, -b);
  shape.lineTo(a - rr, -b);
  shape.quadraticCurveTo(a, -b, a, -b + rr);
  shape.lineTo(a, b - rr);
  shape.quadraticCurveTo(a, b, a - rr, b);
  shape.lineTo(-a + rr, b);
  shape.quadraticCurveTo(-a, b, -a, b - rr);
  shape.lineTo(-a, -b + rr);
  shape.quadraticCurveTo(-a, -b, -a + rr, -b);
  const top = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.025, bevelEnabled: false }), oak);
  top.rotation.x = -Math.PI / 2;
  top.position.y = 0.04 + H;
  top.castShadow = top.receiveShadow = true;
  g.add(top);
  const base = cyl(g, R + 0.02, R + 0.02, 0.04, oak, 0, 0, 0, 40);
  base.receiveShadow = true;
  // lampada rossa: base tonda, stelo, paralume a corde intrecciate con pannello solare sopra
  const lamp = new THREE.Group();
  const terracotta = std({ color: 0xb2473c, roughness: 0.7 });
  cyl(lamp, 0.06, 0.06, 0.008, terracotta);
  cyl(lamp, 0.006, 0.006, 0.26, terracotta, 0, 0.008, 0);
  for (let i = 0; i < 22; i++) {
    const t = (i / 22) * Math.PI * 2;
    const cord = new THREE.Mesh(rbox(0.012, 0.085, 0.006), std({ color: 0xa8402f, roughness: 1 }));
    cord.position.set(Math.cos(t) * 0.085, 0.29, Math.sin(t) * 0.085);
    cord.rotation.y = -t;
    cord.rotation.z = 0.18;
    lamp.add(cord);
  }
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.078, 0.008, 8, 32), std({ color: 0xa8402f, roughness: 1 }));
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.33;
  lamp.add(ring);
  const solar = cyl(lamp, 0.07, 0.07, 0.006, std({ color: 0x1b1d24, metalness: 0.4, roughness: 0.25 }), 0, 0.325, 0, 32);
  solar.castShadow = false;
  lamp.position.set(0.08, 0.04 + H + 0.025, -0.06);
  g.add(lamp);
  return g;
}

/* ---------- Pouf in juta a maglia ---------- */
export function jutePouf() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const g2 = c.getContext('2d')!;
  g2.fillStyle = '#a88b62';
  g2.fillRect(0, 0, 256, 128);
  for (let y = 0; y < 128; y += 6)
    for (let x = 0; x < 256; x += 6) {
      g2.fillStyle = (x / 6 + y / 6) % 2 ? 'rgba(80,60,35,0.25)' : 'rgba(255,240,210,0.12)';
      g2.beginPath();
      g2.ellipse(x + 3, y + 3, 3, 2, 0.6, 0, Math.PI * 2);
      g2.fill();
    }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2);
  const m = new THREE.Mesh(new THREE.SphereGeometry(0.26, 32, 20), std({ map: tex, roughness: 1 }));
  m.scale.set(1, 0.62, 1);
  m.position.y = 0.16;
  m.castShadow = m.receiveShadow = true;
  const g = new THREE.Group();
  g.add(m);
  return g;
}

/* ---------- Custodia della chitarra appesa al muro ---------- */
export function guitarCase() {
  const s = new THREE.Shape();
  // sagoma di una custodia per chitarra (altezza 1.05 m), vista di fronte
  s.moveTo(0, 0);
  s.bezierCurveTo(0.2, 0, 0.22, 0.12, 0.2, 0.26);
  s.bezierCurveTo(0.18, 0.36, 0.13, 0.4, 0.15, 0.48);
  s.bezierCurveTo(0.17, 0.56, 0.12, 0.6, 0.06, 0.62);
  s.lineTo(0.055, 1.0);
  s.quadraticCurveTo(0.05, 1.05, 0, 1.05);
  s.quadraticCurveTo(-0.05, 1.05, -0.055, 1.0);
  s.lineTo(-0.06, 0.62);
  s.bezierCurveTo(-0.12, 0.6, -0.17, 0.56, -0.15, 0.48);
  s.bezierCurveTo(-0.13, 0.4, -0.18, 0.36, -0.2, 0.26);
  s.bezierCurveTo(-0.22, 0.12, -0.2, 0, 0, 0);
  const g = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.ExtrudeGeometry(s, { depth: 0.08, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.015, bevelSegments: 3 }),
    std({ color: 0x3a3b40, roughness: 0.85 }),
  );
  body.castShadow = body.receiveShadow = true;
  g.add(body);
  // cuciture arancioni a "X" e cerniera
  const stitch = new THREE.LineBasicMaterial({ color: 0xc9773a });
  const line = (pts: [number, number][]) =>
    g.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts.map(([x, y]) => new THREE.Vector3(x, y, 0.101))), stitch));
  line([[-0.03, 1.0], [0.03, 0.62], [0.12, 0.25], [0.05, 0.03]]);
  line([[0.03, 1.0], [-0.03, 0.62], [-0.12, 0.25], [-0.05, 0.03]]);
  line([[-0.13, 0.12], [-0.06, 0.5]]);
  return g;
}
