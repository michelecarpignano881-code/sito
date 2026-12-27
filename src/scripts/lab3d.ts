// La stanza-laboratorio di Michele in 3D (three.js), ricostruita dalle sue foto.
// Misure in metri. Le dimensioni della stanza e dei mobili sono STIMATE dalle foto;
// quelle di stampante e AMS sono quelle reali (X1 Carbon ≈ 389 × 389 × 457 mm, AMS ≈ 360 × 285 × 235 mm).
// Le cornici hanno l'interno neutro: niente foto personali sul sito.
// Vista "casa delle bambole": le pareti mostrano solo il lato interno,
// così girando intorno alla stanza quella più vicina sparisce da sola.
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { feltCabinet, guitarCase, jutePouf, type Lang } from './lab3dDetails';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
/** Parallelepipedo con gli spigoli arrotondati (niente forme "squadrate") */
const rbox = (w: number, h: number, d: number) =>
  new RoundedBoxGeometry(w, h, d, 3, Math.max(0.0005, Math.min(0.014, Math.min(w, h, d) * 0.3)));

export interface LabData {
  machines: { name: string; href: string }[];
  ams: { tip: string; href: string };
  labels: Record<string, string>;
  lang: Lang;
  steps: { key: string; title: string; text: string; href?: string }[];
  open: string;
}

type Pickable = THREE.Object3D & { userData: { tip?: string; href?: string } };

/* ---------- Dimensioni (stimate) ---------- */
const W = 3.9; // larghezza: dalla parete dell'armadio (x=0) alla parete dei quadri (x=W)
const L = 4.2; // lunghezza: dalla parete della finestra (z=0) alla parete turchese con la porta (z=L)
const H = 2.75; // altezza

/* ---------- Texture generate al volo ---------- */
function rng(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}
function canvasTexture(w: number, h: number, draw: (g: CanvasRenderingContext2D, r: () => number) => void, seed = 7) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d')!;
  draw(g, rng(seed));
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  return tex;
}
/** Venature del legno con il colore di base dato */
const wood = (base: string, dark: [number, number, number], seed: number) =>
  canvasTexture(512, 512, (g, r) => {
    g.fillStyle = base;
    g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 140; i++) {
      const y = r() * 512;
      g.strokeStyle = `rgba(${dark[0]},${dark[1]},${dark[2]},${0.05 + r() * 0.14})`;
      g.lineWidth = 0.6 + r() * 2.2;
      g.beginPath();
      g.moveTo(0, y);
      for (let x = 0; x <= 512; x += 32) g.lineTo(x, y + Math.sin(x / 80 + i) * (2 + r() * 5));
      g.stroke();
    }
  }, seed);
/** Marmo beige a lastre grandi */
const marble = () =>
  canvasTexture(512, 512, (g, r) => {
    g.fillStyle = '#e8dfd0';
    g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 60; i++) {
      g.strokeStyle = `rgba(${170 + r() * 30},${150 + r() * 25},${125 + r() * 20},${0.08 + r() * 0.12})`;
      g.lineWidth = 0.5 + r() * 1.5;
      g.beginPath();
      let x = r() * 512, y = r() * 512;
      g.moveTo(x, y);
      for (let k = 0; k < 8; k++) {
        x += (r() - 0.3) * 90;
        y += (r() - 0.5) * 40;
        g.lineTo(x, y);
      }
      g.stroke();
    }
    for (let i = 0; i < 4000; i++) {
      const v = 200 + r() * 40;
      g.fillStyle = `rgba(${v},${v - 8},${v - 20},0.12)`;
      g.fillRect(r() * 512, r() * 512, 1 + r() * 2, 1 + r() * 2);
    }
    g.strokeStyle = 'rgba(150,135,115,0.35)';
    g.lineWidth = 2;
    g.strokeRect(1, 1, 510, 510);
  }, 3);
/** Pittura murale con leggera grana */
const paint = (base: string, seed: number) =>
  canvasTexture(256, 256, (g, r) => {
    g.fillStyle = base;
    g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 3000; i++) {
      g.fillStyle = `rgba(255,255,255,${r() * 0.05})`;
      g.fillRect(r() * 256, r() * 256, 2, 2);
      g.fillStyle = `rgba(0,0,0,${r() * 0.03})`;
      g.fillRect(r() * 256, r() * 256, 2, 2);
    }
  }, seed);
/** Mosaico a "mattoncini" con una galassia a spirale (stile LEGO Art) */
const galaxy = () =>
  canvasTexture(320, 190, (g, r) => {
    const cols = ['#1b1f5c', '#232a73', '#2c1f5e', '#16194a'];
    const s = 5;
    for (let y = 0; y < 190; y += s)
      for (let x = 0; x < 320; x += s) {
        const dx = (x - 160) / 120, dy = (y - 95) / 55;
        const d = Math.sqrt(dx * dx + dy * dy);
        let c = cols[Math.floor(r() * cols.length)];
        if (d < 0.25) c = ['#f6e7d4', '#ffd9b0', '#ffffff'][Math.floor(r() * 3)];
        else if (d < 0.5) c = ['#ff6b4a', '#ff8f6b', '#f2a07b', '#ffc8a8'][Math.floor(r() * 4)];
        else if (d < 0.8 && r() < 0.8) c = ['#e94f9a', '#c03b8f', '#ff7eb6', '#9b4fd1'][Math.floor(r() * 4)];
        else if (d < 1.05 && r() < 0.55) c = ['#3fa9f5', '#2bd1d6', '#4a6cf7', '#7a5af8'][Math.floor(r() * 4)];
        else if (r() < 0.03) c = '#ffffff';
        g.fillStyle = c;
        g.fillRect(x, y, s - 0.6, s - 0.6);
      }
  }, 21);
/** Tenda bianca con rami disegnati */
const curtain = () =>
  canvasTexture(256, 512, (g, r) => {
    g.fillStyle = 'rgba(255,255,255,0.92)';
    g.fillRect(0, 0, 256, 512);
    g.strokeStyle = 'rgba(90,90,90,0.55)';
    g.lineWidth = 1.4;
    for (let i = 0; i < 5; i++) {
      const x0 = 30 + r() * 200;
      g.beginPath();
      g.moveTo(x0, 0);
      for (let y = 0; y <= 512; y += 24) g.lineTo(x0 + Math.sin(y / 60 + i) * 14, y);
      g.stroke();
      for (let k = 0; k < 6; k++) {
        const y = r() * 512;
        g.beginPath();
        g.ellipse(x0 + Math.sin(y / 60 + i) * 14 + 12, y, 10, 4, 0.6, 0, Math.PI * 2);
        g.stroke();
      }
    }
    // pieghe
    for (let x = 0; x < 256; x += 16) {
      g.fillStyle = `rgba(0,0,0,${0.03 + (x % 32 ? 0 : 0.03)})`;
      g.fillRect(x, 0, 6, 512);
    }
  }, 9);

/* ---------- Scritte e quadri (disegnati al volo, come nelle foto) ---------- */
/** Logo Bambu Lab: rettangolo diviso in 4 blocchi da un taglio obliquo */
function drawBambuLogo(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, color = '#1d1f22') {
  g.fillStyle = color;
  const gap = w * 0.07;
  const cw = (w - gap) / 2;
  const poly = (pts: [number, number][]) => {
    g.beginPath();
    pts.forEach(([px, py], i) => (i ? g.lineTo(x + px, y + py) : g.moveTo(x + px, y + py)));
    g.closePath();
    g.fill();
  };
  // colonna sinistra: alto lungo, basso corto, taglio obliquo
  poly([[0, 0], [cw, 0], [cw, h * 0.56], [0, h * 0.62]]);
  poly([[0, h * 0.62 + gap * 1.2], [cw, h * 0.56 + gap * 1.2], [cw, h], [0, h]]);
  // colonna destra: alto corto, basso lungo
  poly([[cw + gap, 0], [w, 0], [w, h * 0.42], [cw + gap, h * 0.36]]);
  poly([[cw + gap, h * 0.36 + gap * 1.2], [w, h * 0.42 + gap * 1.2], [w, h], [cw + gap, h]]);
}
function decal(w: number, h: number, draw: (g: CanvasRenderingContext2D) => void) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d')!);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
const FONT = 'system-ui, -apple-system, "Segoe UI", Arial, sans-serif';
/** Fascia frontale: "Bambu Lab  X1-Carbon" scuro su argento */
const x1BandTexture = () =>
  decal(1024, 192, (g) => {
    g.fillStyle = '#c9ccd0';
    g.fillRect(0, 0, 1024, 192);
    g.fillStyle = '#3a3d42';
    g.font = `600 34px ${FONT}`;
    g.fillText('Bambu', 470, 84);
    g.fillText('Lab', 470, 118);
    g.font = `500 72px ${FONT}`;
    g.fillText('X1-Carbon', 590, 120);
  });
/** Logo grande sul fianco */
const sideLogoTexture = () =>
  decal(256, 320, (g) => {
    g.clearRect(0, 0, 256, 320);
    drawBambuLogo(g, 78, 30, 100, 190);
    g.fillStyle = '#1d1f22';
    g.font = `600 40px ${FONT}`;
    g.textAlign = 'center';
    g.fillText('Bambu Lab', 128, 285);
  });
/** Maniglia a pillola con la scritta */
const handleTexture = () =>
  decal(256, 96, (g) => {
    g.fillStyle = '#d4d7da';
    g.fillRect(0, 0, 256, 96);
    g.fillStyle = '#2a2d31';
    g.font = `600 36px ${FONT}`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('Bambu Lab', 128, 50);
  });
/** Scritta sul davanti dell'AMS */
const amsTextTexture = () =>
  decal(256, 96, (g) => {
    g.clearRect(0, 0, 256, 96);
    g.fillStyle = 'rgba(235,238,242,0.9)';
    g.font = `600 22px ${FONT}`;
    g.fillText('Bambu', 30, 44);
    g.fillText('Lab', 30, 68);
    g.font = `500 54px ${FONT}`;
    g.fillText('AMS', 112, 68);
  });
/** Foto della luna piena su fondo scuro */
const moonTexture = () =>
  decal(400, 300, (g) => {
    const bg = g.createLinearGradient(0, 0, 0, 300);
    bg.addColorStop(0, '#2d2a2b');
    bg.addColorStop(1, '#1b1a1c');
    g.fillStyle = bg;
    g.fillRect(0, 0, 400, 300);
    const m = g.createRadialGradient(170, 135, 10, 180, 150, 105);
    m.addColorStop(0, '#f1d9cf');
    m.addColorStop(1, '#c9a49a');
    g.fillStyle = m;
    g.beginPath();
    g.arc(180, 150, 100, 0, Math.PI * 2);
    g.fill();
    // mari lunari
    g.fillStyle = 'rgba(140,100,95,0.45)';
    for (const [x, y, r] of [[150, 110, 28], [200, 100, 22], [215, 145, 26], [165, 160, 18], [190, 195, 16], [140, 200, 12]] as const) {
      g.beginPath();
      g.ellipse(x, y, r, r * 0.8, 0.4, 0, Math.PI * 2);
      g.fill();
    }
  });
/** Illustrazione: sacchetto di biscotti su fondo azzurro (senza scritte) */
const cookiesTexture = () =>
  decal(300, 300, (g) => {
    g.fillStyle = '#7fb2ea';
    g.fillRect(0, 0, 300, 300);
    g.save();
    g.translate(150, 155);
    g.rotate(-0.08);
    g.fillStyle = '#f6f2ef';
    g.strokeStyle = '#3a2620';
    g.lineWidth = 3;
    g.beginPath();
    g.roundRect(-70, -100, 140, 200, 10);
    g.fill();
    g.stroke();
    g.fillStyle = '#d8312f';
    g.fillRect(-68, 40, 136, 58);
    g.fillStyle = '#ffffff';
    g.beginPath();
    g.ellipse(0, 40, 60, 16, 0, 0, Math.PI);
    g.fill();
    for (const [x, y] of [[-25, -55], [35, 10]] as const) {
      g.fillStyle = '#e0a868';
      g.beginPath();
      g.ellipse(x, y, 26, 18, 0.3, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = '#4a2a1e';
      for (const [dx, dy] of [[-8, -3], [6, 4], [2, -8], [-2, 7]] as const) {
        g.beginPath();
        g.arc(x + dx, y + dy, 3, 0, Math.PI * 2);
        g.fill();
      }
    }
    g.fillStyle = '#4a2a1e';
    for (const [x, y] of [[40, -80], [-50, -10], [10, -20], [-40, 70], [50, 75]] as const) {
      g.beginPath();
      g.arc(x, y, 6, 0, Math.PI * 2);
      g.fill();
    }
    g.restore();
  });
/** Quadro in stile Mondrian: passe-partout crema, griglia nera, blocchi gialli, rossi e blu */
const mondrianTexture = () =>
  decal(240, 300, (g) => {
    g.fillStyle = '#f3ede0';
    g.fillRect(0, 0, 240, 300);
    const x0 = 45, y0 = 60, w = 150, h = 180;
    g.fillStyle = '#efe9df';
    g.fillRect(x0, y0, w, h);
    g.fillStyle = '#e8b923';
    g.fillRect(x0 + 2, y0, 14, 38);
    g.fillRect(x0 + 4, y0 + 150, 14, 28);
    g.fillStyle = '#c9302c';
    g.fillRect(x0 + 22, y0 + 98, 26, 28);
    g.fillRect(x0 + 140, y0 + 132, 8, 8);
    g.fillStyle = '#2459b8';
    g.fillRect(x0 + 146, y0 + 100, 5, 20);
    g.fillRect(x0 + 40, y0 + 172, 10, 7);
    g.fillStyle = '#151515';
    for (const vx of [x0 + 2, x0 + 18, x0 + 42, x0 + 135, x0 + 146]) g.fillRect(vx, y0, 3, h);
    for (const hy of [y0 + 38, y0 + 66, y0 + 96, y0 + 128]) g.fillRect(x0, hy, w, 3);
    g.fillRect(x0 + 42, y0 + 170, w - 42, 3);
  });

/* ---------- Pezzi ---------- */
const std = (o: THREE.MeshStandardMaterialParameters) => new THREE.MeshStandardMaterial(o);
function mesh(geo: THREE.BufferGeometry, mat: THREE.Material, x: number, y: number, z: number) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}
/** Parallelepipedo dato per angolo minimo e dimensioni */
function block(x0: number, y0: number, z0: number, w: number, h: number, d: number, mat: THREE.Material) {
  return mesh(rbox(w, h, d), mat, x0 + w / 2, y0 + h / 2, z0 + d / 2);
}
function roundedBox(w: number, h: number, d: number, r: number, mat: THREE.Material) {
  const shape = new THREE.Shape();
  const x = -w / 2, y = -h / 2;
  shape.moveTo(x + r, y);
  shape.lineTo(x + w - r, y);
  shape.quadraticCurveTo(x + w, y, x + w, y + r);
  shape.lineTo(x + w, y + h - r);
  shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  shape.lineTo(x + r, y + h);
  shape.quadraticCurveTo(x, y + h, x, y + h - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);
  const geo = new THREE.ExtrudeGeometry(shape, { depth: Math.max(0.001, d - 2 * r), bevelEnabled: true, bevelThickness: r, bevelSize: 0, bevelSegments: 3 });
  geo.translate(0, 0, -(d - 2 * r) / 2);
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}
function frame(w: number, h: number, border: number, frameMat: THREE.Material, inner: THREE.Material) {
  const g = new THREE.Group();
  const t = 0.025;
  g.add(mesh(rbox(w, h, t), frameMat, 0, 0, 0));
  g.add(mesh(new THREE.PlaneGeometry(w - 2 * border, h - 2 * border), inner, 0, 0, t / 2 + 0.001));
  return g;
}

/* ---------- Bobine Bambu Lab come nelle foto: flange grigio chiaro forate, filo avvolto a spire ---------- */
let flangeTex: THREE.CanvasTexture | null = null;
function spoolFlangeTexture() {
  if (flangeTex) return flangeTex;
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d')!;
  g.fillStyle = '#dcdcd8';
  g.fillRect(0, 0, 256, 256);
  // anelli di fori sempre più piccoli verso il centro
  for (let ring = 0; ring < 9; ring++) {
    const rr = 118 - ring * 9;
    const n = Math.floor(rr * 0.45);
    const dot = 3.4 - ring * 0.18;
    for (let k = 0; k < n; k++) {
      const a = (k / n) * Math.PI * 2 + ring * 0.2;
      g.fillStyle = 'rgba(70,72,76,0.75)';
      g.beginPath();
      g.arc(128 + Math.cos(a) * rr, 128 + Math.sin(a) * rr, dot, 0, Math.PI * 2);
      g.fill();
    }
  }
  // bordo e mozzo
  g.strokeStyle = '#f2f2f0';
  g.lineWidth = 6;
  g.beginPath();
  g.arc(128, 128, 125, 0, Math.PI * 2);
  g.stroke();
  g.fillStyle = '#e8e8e5';
  g.beginPath();
  g.arc(128, 128, 30, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = '#2a2b2e';
  g.beginPath();
  g.arc(128, 128, 12, 0, Math.PI * 2);
  g.fill();
  flangeTex = new THREE.CanvasTexture(c);
  flangeTex.colorSpace = THREE.SRGBColorSpace;
  return flangeTex;
}
let windTex: THREE.CanvasTexture | null = null;
function windingTexture() {
  if (windTex) return windTex;
  const c = document.createElement('canvas');
  c.width = 32;
  c.height = 128;
  const g = c.getContext('2d')!;
  g.fillStyle = '#ffffff';
  g.fillRect(0, 0, 32, 128);
  // spire del filo: righe sottili più scure
  for (let y = 0; y < 128; y += 4) {
    g.fillStyle = 'rgba(0,0,0,0.22)';
    g.fillRect(0, y, 32, 1.2);
    g.fillStyle = 'rgba(255,255,255,0.35)';
    g.fillRect(0, y + 2, 32, 0.8);
  }
  windTex = new THREE.CanvasTexture(c);
  windTex.colorSpace = THREE.SRGBColorSpace;
  windTex.wrapS = windTex.wrapT = THREE.RepeatWrapping;
  windTex.repeat.set(8, 1);
  return windTex;
}
/** Bobina: due flange forate, filamento avvolto, mozzo. Asse lungo y. */
function spool(color: string, r = 0.1, w = 0.066) {
  const g = new THREE.Group();
  const face = std({ map: spoolFlangeTexture(), roughness: 0.55 });
  const edge = std({ color: 0xe4e4e1, roughness: 0.5 });
  const flangeGeo = new THREE.CylinderGeometry(r, r, 0.004, 64);
  for (const y of [w / 2, -w / 2]) {
    const f = new THREE.Mesh(flangeGeo, [edge, face, face]);
    f.position.y = y;
    f.castShadow = f.receiveShadow = true;
    g.add(f);
  }
  const fil = new THREE.Mesh(
    new THREE.CylinderGeometry(r * 0.78, r * 0.78, w - 0.006, 64, 1, true),
    std({ color, map: windingTexture(), roughness: 0.35, metalness: 0.05 }),
  );
  fil.castShadow = true;
  g.add(fil);
  g.add(new THREE.Mesh(new THREE.CylinderGeometry(r * 0.3, r * 0.3, w - 0.004, 32), std({ color: 0xe8e8e5 })));
  return g;
}

/** Bambu Lab X1 Carbon come nella foto: telaio argento, sportello nero, schermo in alto a sinistra */
function printerX1C() {
  const g = new THREE.Group();
  const Wp = 0.389, Hp = 0.457, Dp = 0.389;
  const silver = std({ color: 0xc8cbcf, metalness: 0.6, roughness: 0.35 });
  const black = std({ color: 0x141416, metalness: 0.2, roughness: 0.4 });
  const smoked = new THREE.MeshPhysicalMaterial({ color: 0x0c0c0e, roughness: 0.04, metalness: 0.1, transparent: true, opacity: 0.62, clearcoat: 1 });
  // scocca aperta davanti
  const t = 0.02;
  ([
    [0, Hp / 2, -Dp / 2 + t / 2, Wp, Hp, t],
    [-Wp / 2 + t / 2, Hp / 2, 0, t, Hp, Dp],
    [Wp / 2 - t / 2, Hp / 2, 0, t, Hp, Dp],
    [0, t / 2, 0, Wp, t, Dp],
  ] as const).forEach(([x, y, z, w, h, d]) => {
    const p = roundedBox(w, h, d, Math.min(0.008, w / 2 - 0.001, h / 2 - 0.001, d / 2 - 0.001), silver);
    p.position.set(x, y, z);
    g.add(p);
  });
  // fascia superiore argento con la scritta e coperchio di vetro nero
  g.add(mesh(rbox(Wp - 0.03, 0.075, 0.02), silver, 0, Hp - 0.06, Dp / 2 - 0.01));
  const band = new THREE.Mesh(new THREE.PlaneGeometry(Wp - 0.04, 0.072), std({ map: x1BandTexture(), metalness: 0.4, roughness: 0.4, polygonOffset: true, polygonOffsetFactor: -2 }));
  band.position.set(0, Hp - 0.06 + 0.036, Dp / 2 + 0.0015);
  g.add(band);
  // logo grande sul fianco destro e sinistro
  for (const sd of [1, -1]) {
    const logo = new THREE.Mesh(new THREE.PlaneGeometry(0.13, 0.163), std({ map: sideLogoTexture(), transparent: true, roughness: 0.5, polygonOffset: true, polygonOffsetFactor: -2 }));
    logo.rotation.y = (sd * Math.PI) / 2;
    logo.position.set(sd * (Wp / 2 + 0.0015), Hp / 2, 0);
    g.add(logo);
  }
  g.add(mesh(rbox(Wp, 0.012, Dp), black, 0, Hp - 0.006, 0));
  // sportello in vetro fumé: un solo piano, staccato dalla scocca e disegnato dopo il resto
  // (niente superfici sovrapposte, che facevano "sfarfallare" il vetro)
  smoked.depthWrite = false;
  const door = new THREE.Mesh(new THREE.PlaneGeometry(Wp - 0.05, Hp - 0.13), smoked);
  door.position.set(0, (Hp - 0.1) / 2 + 0.012, Dp / 2 + 0.012);
  door.renderOrder = 2;
  g.add(door);
  // interno (un po' più piccolo della scocca, così le pareti non coincidono)
  const inner = new THREE.Mesh(rbox(Wp - 0.052, Hp - 0.052, Dp - 0.052), std({ color: 0x2a2b30, roughness: 0.8, side: THREE.BackSide }));
  inner.position.set(0, Hp / 2, 0);
  g.add(inner);
  g.add(mesh(rbox(0.256, 0.004, 0.256), std({ color: 0xb8923a, metalness: 0.7, roughness: 0.45 }), 0, 0.12, 0));
  // testina sul suo asse e pezzo in stampa (animati quando la stanza è visibile)
  const rail = mesh(rbox(Wp - 0.05, 0.012, 0.012), std({ color: 0x15151a, metalness: 0.6, roughness: 0.35 }), 0, Hp - 0.09, 0);
  const head = mesh(rbox(0.055, 0.07, 0.06), black, 0, Hp - 0.12, 0);
  const nozzleGlow = mesh(rbox(0.03, 0.004, 0.004), std({ color: 0xffffff, emissive: 0x9ad0ff, emissiveIntensity: 1.6 }), 0, Hp - 0.12, 0.031);
  const part = mesh(rbox(0.07, 0.06, 0.07), std({ color: 0x152cae, roughness: 0.45 }), 0, 0.124, 0);
  part.geometry.translate(0, 0.03, 0); // cresce dal piatto verso l'alto
  part.position.y = 0.124;
  g.add(rail, head, nozzleGlow, part);
  g.userData.anim = { head, nozzleGlow, rail, part };
  // bottone tondo col logo sul bordo superiore, come nelle foto
  const topBtn = logoButton(0.018);
  topBtn.position.set(0, Hp + 0.003, Dp / 2 - 0.03);
  g.add(topBtn);
  // maniglia argento a destra
  const pill = new THREE.Mesh(new RoundedBoxGeometry(0.052, 0.02, 0.012, 4, 0.0095), [silver, silver, silver, silver, std({ map: handleTexture(), metalness: 0.5, roughness: 0.3 }), silver]);
  pill.position.set(Wp / 2 - 0.045, 0.2, Dp / 2 + 0.018);
  pill.castShadow = true;
  g.add(pill);
  // schermo inclinato in alto a sinistra
  const screen = new THREE.Group();
  screen.add(mesh(rbox(0.11, 0.07, 0.012), std({ color: 0x1a1a1c, roughness: 0.3 }), 0, 0, 0));
  screen.add(mesh(new THREE.PlaneGeometry(0.098, 0.058), std({ color: 0x101820, emissive: 0x3a5a8a, emissiveIntensity: 0.35, roughness: 0.15 }), 0, 0, 0.0065));
  screen.position.set(-Wp / 2 + 0.07, Hp - 0.04, Dp / 2 + 0.03);
  screen.rotation.x = -0.35;
  g.add(screen);
  return g;
}

/** Logo Bambu Lab stilizzato (quadrato diviso in 4) su un bottone tondo argento */
let logoTex: THREE.CanvasTexture | null = null;
function logoButtonTexture() {
  if (logoTex) return logoTex;
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d')!;
  g.fillStyle = '#d4d7da';
  g.fillRect(0, 0, 128, 128);
  g.fillStyle = '#2e3a40';
  g.fillRect(44, 40, 18, 22);
  g.fillRect(66, 40, 18, 16);
  g.fillRect(44, 66, 18, 22);
  g.fillRect(66, 60, 18, 28);
  logoTex = new THREE.CanvasTexture(c);
  logoTex.colorSpace = THREE.SRGBColorSpace;
  return logoTex;
}
function logoButton(r: number) {
  const silver = std({ color: 0xc9ccd0, metalness: 0.7, roughness: 0.3 });
  const b = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.006, 40), [silver, std({ map: logoButtonTexture(), metalness: 0.5, roughness: 0.3 }), silver]);
  b.castShadow = true;
  return b;
}

/** AMS come nelle foto: vasca grigio scuro trasparente, cupola trasparente, 4 bobine sui rulli,
 *  davanti i moduli di alimentazione trasparenti con ingranaggi gialli e ingressi grigi, bustine di silica */
function amsUnit(colors: string[]) {
  const g = new THREE.Group();
  const aw = 0.36, ad = 0.285, bh = 0.12;
  // vasca: pareti grigio fumé trasparenti e fondo scuro
  const smokedGrey = new THREE.MeshPhysicalMaterial({ color: 0x2e3036, roughness: 0.12, transparent: true, opacity: 0.55, metalness: 0.2, depthWrite: false });
  const tub = roundedBox(aw, bh, ad, 0.012, smokedGrey);
  tub.position.y = bh / 2;
  tub.renderOrder = 2;
  g.add(tub);
  g.add(mesh(rbox(aw - 0.02, 0.01, ad - 0.02), std({ color: 0x15161a, roughness: 0.6 }), 0, 0.005, 0));
  // cornice superiore grigio scuro
  const frameMat = std({ color: 0x3a3d44, metalness: 0.3, roughness: 0.4 });
  g.add(mesh(rbox(aw, 0.016, 0.03), frameMat, 0, bh + 0.008, ad / 2 - 0.015));
  g.add(mesh(rbox(aw, 0.016, 0.02), frameMat, 0, bh + 0.008, -ad / 2 + 0.01));
  g.add(mesh(rbox(0.016, 0.016, ad), frameMat, -aw / 2 + 0.008, bh + 0.008, 0));
  g.add(mesh(rbox(0.016, 0.016, ad), frameMat, aw / 2 - 0.008, bh + 0.008, 0));
  // scritta "Bambu Lab AMS" sul davanti, a destra
  const amsLabel = new THREE.Mesh(new THREE.PlaneGeometry(0.09, 0.034), new THREE.MeshBasicMaterial({ map: amsTextTexture(), transparent: true, depthWrite: false }));
  amsLabel.position.set(aw / 2 - 0.07, bh - 0.025, ad / 2 + 0.002);
  amsLabel.renderOrder = 4;
  g.add(amsLabel);
  // pulsante col logo al centro davanti e pad in gomma "carbonio" sull'angolo
  const btn = logoButton(0.02);
  btn.rotation.x = Math.PI / 2;
  btn.position.set(0, bh + 0.002, ad / 2 + 0.004);
  g.add(btn);
  const pad = new THREE.Mesh(new RoundedBoxGeometry(0.06, 0.004, 0.022, 3, 0.002), std({ color: 0x55585e, roughness: 0.9 }));
  pad.position.set(-aw / 2 + 0.05, bh + 0.018, ad / 2 - 0.016);
  g.add(pad);
  // rulli neri con cuscinetti, su cui appoggiano le bobine
  const rollerMat = std({ color: 0x1b1c20, roughness: 0.5 });
  const bearing = std({ color: 0xbfc3c8, metalness: 0.9, roughness: 0.2 });
  for (const z of [-0.04, 0.03]) {
    const r = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, aw - 0.03, 16), rollerMat);
    r.rotation.z = Math.PI / 2;
    r.position.set(0, 0.04, z);
    g.add(r);
    for (let i = 0; i < 4; i++) {
      const bx = -aw / 2 + 0.05 + i * 0.087 + 0.04;
      const be = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.01, 16), bearing);
      be.rotation.z = Math.PI / 2;
      be.position.set(bx, 0.04, z);
      g.add(be);
    }
  }
  // bobine in fila (asse sinistra-destra), appoggiate sui rulli
  const spoolY = 0.04 + 0.1 * 0.92 + 0.006;
  colors.forEach((c, i) => {
    const sp = spool(c, 0.1, 0.066);
    sp.rotation.z = Math.PI / 2;
    sp.scale.setScalar(0.92);
    sp.position.set(-aw / 2 + 0.05 + i * 0.087, spoolY, -0.005);
    g.add(sp);
  });
  // moduli di alimentazione davanti: blocco trasparente, ingranaggi gialli, ingresso grigio, filo che entra
  const clear = new THREE.MeshPhysicalMaterial({ color: 0x9aa3ad, roughness: 0.1, transparent: true, opacity: 0.4, depthWrite: false });
  const yellow = std({ color: 0xe8b020, roughness: 0.45 });
  const inletGrey = std({ color: 0xc7c9cc, roughness: 0.5 });
  colors.forEach((c, i) => {
    const x = -aw / 2 + 0.05 + i * 0.087;
    const m = new THREE.Group();
    const block = new THREE.Mesh(rbox(0.045, 0.055, 0.04), clear);
    block.position.y = 0.0275;
    block.renderOrder = 2;
    m.add(block);
    for (const [gy, gz] of [[0.02, 0], [0.036, 0.008]] as const) {
      const gear = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.03, 12), yellow);
      gear.rotation.z = Math.PI / 2;
      gear.position.set(0, gy, gz);
      m.add(gear);
    }
    // ingresso: tappo tondo + imbuto
    const funnel = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.008, 0.008, 20), inletGrey);
    funnel.position.set(0.004, 0.06, -0.004);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.012, 20), inletGrey);
    cap.rotation.x = Math.PI / 2;
    cap.position.set(-0.01, 0.052, 0.016);
    m.add(funnel, cap);
    m.position.set(x, 0.008, ad / 2 - 0.045);
    g.add(m);
    // filo dalla bobina all'ingresso
    const from = new THREE.Vector3(x + 0.004, spoolY - 0.02, 0.05);
    const to = new THREE.Vector3(x + 0.004, 0.075, ad / 2 - 0.05);
    const wire = new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(from, to), 4, 0.0012, 6), std({ color: c, roughness: 0.4 }));
    g.add(wire);
  });
  // bustine di gel di silice tra i moduli
  const silica = std({ color: 0xf2f5fa, roughness: 0.9 });
  for (let i = 0; i < 3; i++) {
    const p = new THREE.Mesh(new RoundedBoxGeometry(0.035, 0.012, 0.045, 3, 0.004), silica);
    p.position.set(-aw / 2 + 0.093 + i * 0.087, 0.016, ad / 2 - 0.05);
    p.rotation.y = 0.3 * (i - 1);
    g.add(p);
  }
  // cupola trasparente (mezzo cilindro con l'asse sinistra-destra)
  const dome = new THREE.Mesh(
    new THREE.CylinderGeometry(ad / 2, ad / 2, aw - 0.01, 64, 1, false, 0, Math.PI),
    new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.03, transmission: 0.9, transparent: true, opacity: 0.28, thickness: 0.003, side: THREE.DoubleSide, depthWrite: false }),
  );
  dome.rotation.z = Math.PI / 2;
  dome.rotation.y = Math.PI / 2;
  dome.position.y = bh + 0.016;
  dome.renderOrder = 3; // il vetro della cupola si disegna per ultimo: niente sfarfallio
  g.add(dome);
  // bordi della cupola, più visibili come nelle foto
  for (const x of [-aw / 2 + 0.006, aw / 2 - 0.006]) {
    const rim = new THREE.Mesh(new THREE.TorusGeometry(ad / 2, 0.0025, 6, 48, Math.PI), std({ color: 0xdfe3e6, transparent: true, opacity: 0.6 }));
    rim.rotation.y = Math.PI / 2;
    rim.position.set(x, bh + 0.016, 0);
    g.add(rim);
  }
  return g;
}

/* ---------- Scena ---------- */
export function mountLab3D(host: HTMLElement, data: LabData) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.95;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  host.append(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.55;

  const pickables: Pickable[] = [];
  const pickable = <T extends THREE.Object3D>(o: T, tip: string, href?: string) => {
    (o as unknown as Pickable).userData = { tip, href };
    pickables.push(o as unknown as Pickable);
    return o;
  };
  const lab = data.labels;
  // Oggetti appoggiati a ciascuna parete: spariscono insieme alla parete quando la telecamera è dietro
  const byWall = { window: new THREE.Group(), door: new THREE.Group(), wardrobe: new THREE.Group(), pictures: new THREE.Group() };
  Object.values(byWall).forEach((g) => scene.add(g));

  /* Pavimento in marmo */
  const floorTex = marble();
  floorTex.repeat.set(W / 0.6, L / 0.6);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(W, L), std({ map: floorTex, roughness: 0.25, metalness: 0.05 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(W / 2, 0, L / 2);
  floor.receiveShadow = true;
  scene.add(floor);

  /* Pareti: solo il lato interno è visibile (vista "casa delle bambole") */
  const wall = (w: number, color: string, seed: number) => {
    const tex = paint(color, seed);
    tex.repeat.set(w / 1.2, H / 1.2);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, H), std({ map: tex, roughness: 0.92, side: THREE.FrontSide }));
    m.receiveShadow = true;
    return m;
  };
  const pale = '#cfe0e4';
  const wWindow = wall(W, pale, 1);
  wWindow.position.set(W / 2, H / 2, 0);
  const wDoor = wall(W, '#3a9fc8', 2);
  wDoor.rotation.y = Math.PI;
  wDoor.position.set(W / 2, H / 2, L);
  const wWardrobe = wall(L, pale, 3);
  wWardrobe.rotation.y = Math.PI / 2;
  wWardrobe.position.set(0, H / 2, L / 2);
  const wPictures = wall(L, pale, 4);
  wPictures.rotation.y = -Math.PI / 2;
  wPictures.position.set(W, H / 2, L / 2);
  scene.add(wWindow, wDoor, wWardrobe, wPictures);
  // soffitto (visibile solo da sotto) con cornice bianca
  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(W, L), std({ color: 0xf4f3ef, roughness: 0.95 }));
  ceil.rotation.x = Math.PI / 2;
  ceil.position.set(W / 2, H, L / 2);
  scene.add(ceil);
  // battiscopa in legno
  const skirting = std({ color: 0xb38a5c, roughness: 0.6 });
  byWall.window.add(block(0, 0, 0, W, 0.07, 0.012, skirting));
  byWall.pictures.add(block(W - 0.012, 0, 0, 0.012, 0.07, L, skirting));
  byWall.door.add(block(0, 0, L - 0.012, W, 0.07, 0.012, skirting));

  /* Finestra e porta-finestra in legno, con tende, davanzale e termosifone */
  const frameWood = std({ color: 0x6e3f1f, roughness: 0.5 });
  const glassLight = std({ color: 0xffffff, emissive: 0xfff4e0, emissiveIntensity: 1.1, roughness: 0.1 });
  const curtainTex = curtain();
  const curtainMat = new THREE.MeshStandardMaterial({ map: curtainTex, transparent: true, opacity: 0.88, roughness: 0.9, side: THREE.DoubleSide });
  const opening = (x0: number, y0: number, w: number, h: number) => {
    const g = new THREE.Group();
    g.add(block(x0, y0, 0, w, h, 0.01, glassLight));
    const f = 0.06;
    g.add(block(x0 - f, y0 - f, 0, f, h + 2 * f, 0.07, frameWood));
    g.add(block(x0 + w, y0 - f, 0, f, h + 2 * f, 0.07, frameWood));
    g.add(block(x0 - f, y0 + h, 0, w + 2 * f, f, 0.07, frameWood));
    if (y0 > 0.05) g.add(block(x0 - f, y0 - f, 0, w + 2 * f, f, 0.07, frameWood));
    g.add(block(x0 + w / 2 - 0.02, y0, 0, 0.04, h, 0.06, frameWood)); // montante centrale
    const c = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.04, h - 0.04), curtainMat);
    c.position.set(x0 + w / 2, y0 + h / 2, 0.09);
    g.add(c);
    return g;
  };
  byWall.window.add(opening(0.85, 0.02, 0.62, 2.15)); // porta-finestra
  byWall.window.add(opening(1.62, 0.95, 0.88, 1.22)); // finestra
  byWall.window.add(block(0.72, 2.25, 0, 1.92, 0.14, 0.16, frameWood)); // cassonetto
  byWall.window.add(block(1.56, 0.88, 0, 1.0, 0.035, 0.24, std({ color: 0xe2d7c4, roughness: 0.3 }))); // davanzale in marmo
  const radiator = new THREE.Group();
  for (let i = 0; i < 14; i++) radiator.add(block(1.68 + i * 0.054, 0.12, 0.05, 0.04, 0.64, 0.12, std({ color: 0xa9c4b8, roughness: 0.45, metalness: 0.3 })));
  byWall.window.add(radiator);

  /* Scrivania ad angolo in rovere con gamba nera */
  const oakTex = wood('#c9a173', [120, 80, 40], 11);
  const oak = std({ map: oakTex, roughness: 0.5 });
  const deskH = 0.74;
  scene.add(block(1.85, deskH - 0.025, 0.28, W - 1.85, 0.025, 0.72, oak)); // lato finestra
  const deskB = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.025, 48, 1, false, Math.PI, Math.PI), oak);
  deskB.position.set(W - 0.36, deskH - 0.0125, 1.0);
  deskB.castShadow = deskB.receiveShadow = true;
  scene.add(deskB, block(W - 0.72, deskH - 0.025, 1.0, 0.72, 0.025, 0.8, oak)); // lato parete
  const blackMetal = std({ color: 0x1a1a1c, metalness: 0.6, roughness: 0.4 });
  scene.add(mesh(new THREE.CylinderGeometry(0.035, 0.035, deskH - 0.025, 20), blackMetal, 2.15, (deskH - 0.025) / 2, 0.62));
  scene.add(block(2.12, 0, 0.3, 0.06, 0.03, 0.65, blackMetal));
  scene.add(mesh(new THREE.CylinderGeometry(0.035, 0.035, deskH - 0.025, 20), blackMetal, W - 0.36, (deskH - 0.025) / 2, 1.55));
  scene.add(block(W - 0.39, 0, 1.22, 0.06, 0.03, 0.65, blackMetal)); // piede parallelo a quello dell'altra gamba
  // portatile
  const laptop = new THREE.Group();
  const alu = std({ color: 0xbfc2c6, metalness: 0.8, roughness: 0.3 });
  laptop.add(mesh(rbox(0.31, 0.012, 0.22), alu, 0, 0.006, 0));
  const lid = mesh(rbox(0.31, 0.21, 0.008), alu, 0, 0.105, -0.11);
  lid.rotation.x = -0.25;
  laptop.add(lid);
  laptop.position.set(2.55, deskH, 0.55);
  scene.add(laptop);
  // Lampada da tavolo di design Flos, come nelle foto: base quadrata nera, braccio verticale con
  // forcelle a "Y" e tirante, braccio orizzontale, testa quadrata piatta con LED sotto
  const graphite = std({ color: 0x2a2c32, metalness: 0.65, roughness: 0.55 });
  const lamp = new THREE.Group();
  lamp.add(mesh(rbox(0.21, 0.022, 0.21), std({ color: 0x15161b, metalness: 0.4, roughness: 0.35 }), 0, 0.011, 0)); // base
  const bar = (len: number, th = 0.016) => rbox(th, len, th * 0.8);
  // forcella in basso (due aste a V) e perno
  const fork = (y: number, flip = 1) => {
    const g = new THREE.Group();
    [-1, 1].forEach((sd) => {
      const a = mesh(bar(0.11, 0.01), graphite, sd * 0.014, 0, 0);
      a.position.y = 0.055 * flip;
      a.rotation.z = sd * 0.22 * flip;
      g.add(a);
    });
    g.position.y = y;
    return g;
  };
  const arm = new THREE.Group(); // braccio verticale, leggermente inclinato all'indietro
  arm.add(fork(0.025));
  arm.add(mesh(bar(0.5), graphite, 0, 0.36, 0));
  arm.add(mesh(rbox(0.006, 0.42, 0.006), graphite, 0.03, 0.33, 0)); // tirante
  arm.add(fork(0.67, -1));
  arm.position.set(0.02, 0.022, 0);
  arm.rotation.z = -0.06;
  lamp.add(arm);
  // braccio orizzontale verso il centro della scrivania, appena inclinato in giù
  const boom = new THREE.Group();
  boom.add(mesh(rbox(0.62, 0.018, 0.014), graphite, -0.31, 0, 0));
  boom.add(mesh(rbox(0.12, 0.006, 0.006), graphite, 0.04, 0.02, 0)); // contrappeso/tirante dietro
  // snodo con l'anello e testa quadrata piatta
  const ringJ = new THREE.Mesh(new THREE.TorusGeometry(0.018, 0.003, 8, 20), graphite);
  ringJ.position.set(-0.62, 0.02, 0);
  boom.add(ringJ);
  const headGroup = new THREE.Group();
  headGroup.add(mesh(new RoundedBoxGeometry(0.17, 0.028, 0.17, 4, 0.012), graphite, 0, 0, 0));
  headGroup.add(mesh(rbox(0.05, 0.02, 0.03), graphite, 0.09, 0.004, 0)); // collo
  const ledMat = std({ color: 0xf6f2ea, emissive: 0xffe9c4, emissiveIntensity: 0.15, roughness: 0.3 });
  const led = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 0.14), ledMat);
  led.rotation.x = Math.PI / 2; // rivolto verso il basso
  led.position.y = -0.0145;
  headGroup.add(led);
  headGroup.add(mesh(new THREE.SphereGeometry(0.003, 8, 6), std({ color: 0x40ff60, emissive: 0x40ff60, emissiveIntensity: 2 }), 0, 0.015, 0)); // spia verde
  headGroup.position.set(-0.7, -0.02, 0);
  headGroup.rotation.z = 0.12;
  boom.add(headGroup);
  boom.position.set(-0.02, 0.69, 0);
  boom.rotation.z = -0.08;
  lamp.add(boom);
  const deskLampLight = new THREE.SpotLight(0xffe2b5, 0, 2.2, 0.9, 0.7, 1.5);
  deskLampLight.position.set(-0.72, 0.66, 0);
  deskLampLight.target.position.set(-0.72, 0, 0);
  lamp.add(deskLampLight, deskLampLight.target);
  // base nell'angolo in fondo della scrivania (vicino ai due muri), braccio verso il centro del piano
  lamp.position.set(W - 0.17, deskH, 0.43);
  lamp.rotation.y = 0.3; // braccio lungo la parete della finestra, verso il portatile
  scene.add(pickable(lamp, lab.lamp));

  /* Sedia da ufficio grigia con base bianca, pouf in juta, cestino verde */
  const chair = new THREE.Group();
  const fabric = std({ color: 0x6b6d72, roughness: 0.95 });
  const white = std({ color: 0xf1f1ef, roughness: 0.5 });
  const seat = roundedBox(0.46, 0.07, 0.44, 0.03, fabric);
  seat.position.y = 0.47;
  const back = roundedBox(0.42, 0.42, 0.06, 0.03, fabric);
  back.position.set(0, 0.78, -0.22);
  back.rotation.x = -0.1;
  chair.add(seat, back, mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.38, 16), white, 0, 0.25, 0));
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const leg = mesh(rbox(0.3, 0.025, 0.04), white, Math.cos(a) * 0.15, 0.07, Math.sin(a) * 0.15);
    leg.rotation.y = -a;
    chair.add(leg, mesh(new THREE.SphereGeometry(0.025, 12, 8), std({ color: 0xdddddd }), Math.cos(a) * 0.29, 0.025, Math.sin(a) * 0.29));
  }
  chair.position.set(2.95, 0, 1.25);
  chair.rotation.y = Math.PI / 2 + 0.5;
  scene.add(chair);
  const pouf = jutePouf();
  pouf.position.set(3.35, 0, 0.6);
  scene.add(pouf);
  scene.add(mesh(new THREE.CylinderGeometry(0.17, 0.14, 0.38, 24, 1, true), std({ color: 0x1fae94, roughness: 0.5, side: THREE.DoubleSide }), 1.95, 0.19, 1.15));

  /* Mobiletto in feltro con piano in rovere e lampada rossa, accanto al letto */
  const cabinet = feltCabinet(oak);
  cabinet.position.set(W - 0.3, 0, 2.22);
  cabinet.rotation.y = -1.86; // apertura con il ripiano verde rivolta verso la stanza
  scene.add(cabinet);

  /* Letto singolo: testata contro la parete dei quadri */
  const bed = new THREE.Group();
  const bedX0 = W - 2.0, bedZ0 = 2.6, bedW = 0.95;
  bed.add(block(bedX0, 0.1, bedZ0, 2.0, 0.3, bedW, std({ color: 0xd3c3a6, roughness: 0.7 })));
  bed.add(block(bedX0 - 0.03, 0.15, bedZ0 - 0.03, 2.0, 0.32, bedW + 0.06, std({ color: 0xd8241c, roughness: 0.9 }))); // coperta rossa
  bed.add(block(bedX0 + 0.1, 0.47, bedZ0 + 0.02, 1.25, 0.02, bedW - 0.04, std({ color: 0xb8956a, roughness: 1 }))); // plaid
  const headboard = roundedBox(0.12, 0.42, bedW, 0.05, std({ color: 0xece3d3, roughness: 0.9 }));
  headboard.position.set(W - 0.07, 0.62, bedZ0 + bedW / 2);
  bed.add(headboard);
  // cuscino bianco morbido, appoggiato alla testata
  const pillow = new THREE.Mesh(new RoundedBoxGeometry(0.36, 0.11, 0.62, 6, 0.05), std({ color: 0xf3f0ea, roughness: 0.95 }));
  pillow.scale.y = 0.85;
  pillow.position.set(W - 0.33, 0.52, bedZ0 + bedW / 2);
  pillow.rotation.z = 0.12; // leggermente sollevato verso la testata
  pillow.castShadow = pillow.receiveShadow = true;
  bed.add(pillow);
  scene.add(bed);

  /* Armadio bianco a 6 ante con bordi e maniglie in legno */
  const ward = new THREE.Group();
  // l'armadio parte dall'angolo della finestra
  const wardZ0 = 0.03, wardLen = 3.0, wardD = 0.6, wardH = 2.5, doors = 6, doorW = wardLen / doors;
  ward.add(block(0, 0, wardZ0, wardD, wardH, wardLen, std({ color: 0xece7dc, roughness: 0.6 })));
  for (let i = 0; i < doors; i++) {
    const z = wardZ0 + i * doorW;
    ward.add(block(wardD, 0.02, z, 0.006, wardH - 0.04, 0.006, std({ color: 0x8a4b22 })));
    if (i % 2 === 0) ward.add(block(wardD, 1.0, z + doorW - 0.04, 0.02, 0.22, 0.025, std({ color: 0xb06a32, roughness: 0.5 })));
  }
  byWall.wardrobe.add(ward);

  /* Parete turchese: porta, cassettiera con la stampante, libreria-vetrina in ciliegio */
  const doorFrame = std({ color: 0xb86a2e, roughness: 0.45 });
  byWall.door.add(block(0.66, 0, L - 0.06, 0.07, 2.12, 0.07, doorFrame), block(1.39, 0, L - 0.06, 0.07, 2.12, 0.07, doorFrame), block(0.66, 2.05, L - 0.06, 0.8, 0.07, 0.07, doorFrame));
  byWall.door.add(block(0.73, 0, L - 0.005, 0.66, 2.05, 0.004, std({ color: 0x2a2420, roughness: 0.9 }))); // corridoio in ombra
  // cassettiera in rovere chiaro a 2 cassetti
  const drawerX0 = 1.5, drawerW = 0.42, drawerD = 0.42, drawerH = 0.55;
  const lightOak = std({ map: wood('#d9b98c', [140, 100, 60], 13), roughness: 0.55 });
  scene.add(block(drawerX0, 0.03, L - drawerD - 0.02, drawerW, drawerH - 0.03, drawerD, lightOak));
  scene.add(block(drawerX0 + 0.01, 0.06, L - 0.019, drawerW - 0.02, 0.22, 0.004, lightOak), block(drawerX0 + 0.01, 0.3, L - 0.019, drawerW - 0.02, 0.22, 0.004, lightOak));
  // libreria-vetrina: 3 sezioni da 2 ante (vetri sopra, ante piene sotto), come nelle foto
  const cherry = std({ map: wood('#7a3418', [50, 18, 6], 17), roughness: 0.45 });
  const shelfGlass = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.05, transparent: true, opacity: 0.12 });
  const bcX0 = 1.98, bcW = W - 0.08 - bcX0, bcD = 0.4, bcH = 2.2, cols = 6, colW = bcW / cols, secW = colW * 2;
  const bc = new THREE.Group();
  bc.add(block(bcX0, 0, L - 0.02, bcW, bcH, 0.02, cherry)); // fondo
  bc.add(block(bcX0, 0, L - bcD, 0.02, bcH, bcD, cherry), block(bcX0 + bcW - 0.02, 0, L - bcD, 0.02, bcH, bcD, cherry));
  bc.add(block(bcX0, bcH - 0.02, L - bcD, bcW, 0.02, bcD, cherry), block(bcX0, 0, L - bcD, bcW, 0.03, bcD, cherry));
  const shelves = [0.66, 1.08, 1.5, 1.86];
  for (let sct = 0; sct < 3; sct++) {
    const x = bcX0 + sct * secW;
    if (sct < 2) bc.add(block(x + secW - 0.01, 0, L - bcD, 0.02, bcH, bcD, cherry)); // fianco tra le sezioni
    for (const y of shelves) bc.add(block(x, y, L - bcD + 0.02, secW, 0.015, bcD - 0.04, cherry));
    for (let d = 0; d < 2; d++) {
      bc.add(block(x + d * colW + 0.01, 0.03, L - bcD, colW - 0.02, 0.62, 0.02, cherry)); // ante piene in basso
      const glass = block(x + d * colW + 0.012, 0.65, L - bcD + 0.002, colW - 0.024, bcH - 0.68, 0.006, shelfGlass);
      glass.raycast = () => {}; // il vetro non "copre" le foto sotto il mouse
      glass.castShadow = false;
      bc.add(glass);
    }
  }
  // Tutti gli scomparti a vetri: libri generici (senza titoli)
  const tops = [bcH - 0.02, 1.86, 1.5, 1.08];
  const bottoms = [1.875, 1.515, 1.095, 0.675];
  const rngBooks = rng(5);
  for (let row = 0; row < 4; row++)
    for (let sct = 0; sct < 3; sct++) {
      const x = bcX0 + sct * secW + 0.012;
      const w = secW - 0.03, y0 = bottoms[row], h = tops[row] - y0;
      let bx = x + 0.02;
      while (bx < x + w - 0.04) {
        const bw = 0.02 + rngBooks() * 0.035, bh = Math.min(h - 0.03, 0.18 + rngBooks() * 0.12);
        const col = new THREE.Color().setHSL(rngBooks(), 0.35 + rngBooks() * 0.3, 0.35 + rngBooks() * 0.25);
        bc.add(block(bx, y0, L - 0.3, bw, bh, 0.18, std({ color: col, roughness: 0.7 })));
        bx += bw + 0.004;
      }
    }
  byWall.door.add(pickable(bc, lab.bookcase));

  /* Stampante 3D con AMS sopra la cassettiera */
  const printer = printerX1C();
  printer.rotation.y = Math.PI;
  printer.position.set(drawerX0 + drawerW / 2, drawerH, L - 0.23);
  const m0 = data.machines[0];
  scene.add(m0 ? pickable(printer, m0.name, m0.href) : printer);
  const ams = amsUnit(['#b51f2a', '#c98a3a', '#f3f1ea', '#f3f1ea']); // colori delle bobine nelle foto: rosso, oro, bianco, bianco
  ams.rotation.y = Math.PI;
  ams.position.set(drawerX0 + drawerW / 2, drawerH + 0.457, L - 0.23);
  scene.add(pickable(ams, data.ams.tip, data.ams.href));
  const printAnim = printer.userData.anim as { head: THREE.Mesh; nozzleGlow: THREE.Mesh; rail: THREE.Mesh; part: THREE.Mesh };

  /* Parete dei quadri: lavagna, sughero, mosaico, cornici (interno neutro) */
  const onRight = (o: THREE.Object3D, z: number, y: number) => {
    o.rotation.y = -Math.PI / 2;
    o.position.set(W - 0.015, y, z);
    byWall.pictures.add(o);
    return o;
  };
  const neutral = (c: number) => std({ color: c, roughness: 0.9 });
  const wbAlu = std({ color: 0xbfc2c6, metalness: 0.8, roughness: 0.3 });
  const wb = onRight(frame(0.95, 0.62, 0.025, wbAlu, std({ color: 0xfafafa, roughness: 0.15 })), 1.75, 1.38);
  // (coordinate della lavagna: x in orizzontale, y in verticale, z verso la stanza)
  // cancellino magnetico: guscio bianco, fascia grigia, feltro nero contro la lavagna
  const eraser = new THREE.Group();
  eraser.add(mesh(new RoundedBoxGeometry(0.052, 0.13, 0.012, 3, 0.005), std({ color: 0x1e1e20, roughness: 1 }), 0, 0, 0.006)); // feltro
  eraser.add(mesh(new RoundedBoxGeometry(0.054, 0.132, 0.012, 3, 0.005), std({ color: 0x9a9da1, roughness: 0.4 }), 0, 0, 0.017)); // fascia
  eraser.add(mesh(new RoundedBoxGeometry(0.052, 0.128, 0.01, 4, 0.0045), std({ color: 0xf2f1ef, roughness: 0.35 }), 0, 0, 0.027)); // guscio
  eraser.position.set(0.3, 0.12, 0.013);
  wb.add(eraser);
  // vaschetta portapennarelli in alluminio sotto la lavagna, con i tappi grigi alle estremità
  const tray = new THREE.Group();
  tray.add(mesh(rbox(0.55, 0.004, 0.06), wbAlu, 0, 0, 0.03)); // fondo
  tray.add(mesh(rbox(0.55, 0.016, 0.004), wbAlu, 0, 0.008, 0.06)); // bordo davanti
  for (const sx of [-1, 1]) tray.add(mesh(rbox(0.01, 0.018, 0.064), std({ color: 0x6f7378, roughness: 0.5 }), sx * 0.28, 0.006, 0.032));
  tray.position.set(-0.16, -0.33, 0);
  wb.add(tray);
  // spruzzino con il liquido rosa e l'etichetta, appoggiato sulla vaschetta
  const bottle = new THREE.Group();
  const pinkLiquid = new THREE.MeshPhysicalMaterial({ color: 0xe8a3a6, roughness: 0.1, transparent: true, opacity: 0.85 });
  bottle.add(mesh(new THREE.CylinderGeometry(0.021, 0.021, 0.09, 24), pinkLiquid, 0, 0.045, 0));
  bottle.add(mesh(new THREE.CylinderGeometry(0.0215, 0.0215, 0.05, 24, 1, true), std({ color: 0xe9d3c2, roughness: 0.8, side: THREE.DoubleSide }), 0, 0.04, 0)); // etichetta
  const clearPlastic = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.15, transparent: true, opacity: 0.6 });
  bottle.add(mesh(new THREE.CylinderGeometry(0.012, 0.016, 0.02, 20), clearPlastic, 0, 0.1, 0)); // collo
  bottle.add(mesh(rbox(0.014, 0.03, 0.014), clearPlastic, 0, 0.123, 0)); // pompa
  const nozzle = mesh(rbox(0.04, 0.012, 0.012), clearPlastic, -0.016, 0.142, 0);
  nozzle.rotation.z = 0.15;
  const trigger = mesh(rbox(0.008, 0.035, 0.01), clearPlastic, -0.02, 0.122, 0);
  trigger.rotation.z = -0.35;
  bottle.add(nozzle, trigger);
  bottle.position.set(-0.36, -0.328, 0.032);
  wb.add(bottle);
  const cork = onRight(frame(0.55, 0.36, 0.0, std({ color: 0xb78a52, roughness: 1 }), std({ color: 0xb78a52 })), 0.85, 1.25);
  // puntine fermafogli sulla bacheca: nere e trasparenti, sparse come nella foto
  const pinBlack = std({ color: 0x141414, roughness: 0.3 });
  const pinClear = new THREE.MeshPhysicalMaterial({ color: 0xe9f1f5, roughness: 0.08, transparent: true, opacity: 0.7, clearcoat: 1 });
  const pinSteel = std({ color: 0xc9ccd0, metalness: 0.9, roughness: 0.25 });
  const rngPins = rng(23);
  for (let i = 0; i < 16; i++) {
    const pin = new THREE.Group();
    const mat = i % 3 === 0 ? pinBlack : pinClear;
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.0035, 0.0045, 0.012, 12), mat);
    neck.rotation.x = Math.PI / 2;
    neck.position.z = 0.019;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.0065, 14, 10), mat);
    head.scale.z = 0.75;
    head.position.z = 0.028;
    const needle = new THREE.Mesh(new THREE.CylinderGeometry(0.0008, 0.0008, 0.008, 6), pinSteel);
    needle.rotation.x = Math.PI / 2;
    needle.position.z = 0.012;
    pin.add(neck, head, needle);
    pin.castShadow = true;
    pin.children.forEach((c) => (c.castShadow = true));
    // posizione sul pannello (coordinate locali della bacheca: x orizzontale, y verticale)
    pin.position.set((rngPins() - 0.5) * 0.48, (rngPins() - 0.5) * 0.29, 0);
    pin.rotation.z = rngPins() * 0.6;
    cork.add(pin);
  }
  const mosaic = onRight(frame(0.82, 0.5, 0.02, std({ color: 0x111111, roughness: 0.4 }), std({ map: galaxy(), roughness: 0.6 })), 2.85, 1.6);
  pickable(mosaic, lab.mosaic);
  onRight(frame(0.36, 0.28, 0.02, std({ color: 0x1f3e7a }), neutral(0xd6d0c6)), 1.05, 1.95);
  // luna piena nella cornice fucsia, illustrazione dei biscotti nella cornice nera, Mondrian nella cornice gialla
  onRight(frame(0.46, 0.35, 0.018, std({ color: 0xd2245e, roughness: 0.45 }), std({ map: moonTexture(), roughness: 0.25 })), 1.45, 2.0);
  onRight(frame(0.26, 0.26, 0.022, std({ color: 0x111111, roughness: 0.5 }), std({ map: cookiesTexture(), roughness: 0.3 })), 1.98, 1.86);
  onRight(frame(0.24, 0.31, 0.016, std({ color: 0xe0a52a, roughness: 0.5 }), std({ map: mondrianTexture(), roughness: 0.35 })), 3.45, 1.62);
  // cornici sulla parete della finestra
  const onWindow = (o: THREE.Object3D, x: number, y: number) => {
    o.position.set(x, y, 0.015);
    byWall.window.add(o);
  };
  onWindow(frame(0.32, 0.26, 0.02, std({ color: 0x1a1a1a }), neutral(0xd0c9bd)), 2.95, 1.85);
  onWindow(frame(0.15, 0.22, 0.015, std({ color: 0x1f4fbf }), neutral(0xcfc8bd)), 2.8, 1.45);
  onWindow(frame(0.28, 0.2, 0.015, std({ color: 0x2b2b2b }), neutral(0xd6d0c6)), 3.25, 1.18);

  /* Custodia della chitarra appesa a un gancetto, sul muro accanto alla porta */
  const guitar = guitarCase();
  const hook = new THREE.Group();
  const steel = std({ color: 0xc9ccd0, metalness: 0.85, roughness: 0.25 });
  hook.add(mesh(rbox(0.03, 0.05, 0.008), steel, 0, 1.14, -0.02)); // piastrina a muro
  hook.add(mesh(rbox(0.014, 0.014, 0.06), steel, 0, 1.12, 0.01)); // braccio
  hook.add(mesh(rbox(0.014, 0.03, 0.014), steel, 0, 1.13, 0.04)); // punta rivolta in su
  guitar.add(hook);
  guitar.rotation.y = Math.PI / 2; // davanti verso la stanza
  guitar.position.set(0.04, 0.12, 3.75);
  byWall.wardrobe.add(pickable(guitar, lab.guitar));

  /* Faretti a soffitto su binario curvo */
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(1.4, H - 0.08, 2.0),
    new THREE.Vector3(1.8, H - 0.08, 2.3),
    new THREE.Vector3(2.0, H - 0.08, 2.75),
    new THREE.Vector3(2.4, H - 0.08, 3.0),
  ]);
  const grey = std({ color: 0x8e9196, metalness: 0.7, roughness: 0.35 });
  scene.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 40, 0.018, 10, false), grey));
  scene.add(mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.04, 24), grey, 1.95, H - 0.02, 2.6));
  [0.05, 0.35, 0.65, 0.95].forEach((t) => {
    const p = curve.getPoint(t);
    const spot = mesh(new THREE.CylinderGeometry(0.025, 0.03, 0.1, 16), std({ color: 0xfafafa, emissive: 0xfff3dd, emissiveIntensity: 0.4 }), p.x, p.y - 0.08, p.z);
    spot.rotation.x = 0.4;
    scene.add(spot, mesh(rbox(0.02, 0.06, 0.02), std({ color: 0x1a1a1a }), p.x, p.y - 0.03, p.z));
  });

  /* Luci: sole dalla finestra (le pareti non fanno ombra, così la luce entra), cielo, faretti */
  const hemi = new THREE.HemisphereLight(0xeaf4ff, 0xd9c8ae, 0.75);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff0d8, 2.6);
  sun.position.set(0.6, 2.9, -2.6);
  sun.target.position.set(2.4, 0, 2.2);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4 });
  sun.shadow.bias = -0.0004;
  sun.shadow.radius = 3;
  scene.add(sun, sun.target);
  const fill = new THREE.PointLight(0xfff2e0, 0.9, 6, 1.5);
  fill.position.set(2.0, H - 0.4, 2.6);
  scene.add(fill);
  // Luci della sera: lampada rossa sul mobiletto, faretti a soffitto, LED della stampante
  const lampLight = new THREE.PointLight(0xffb27a, 0, 2.2, 1.6);
  lampLight.position.set(W - 0.3, 0.86, 2.22);
  const spotLights = [0.05, 0.35, 0.65, 0.95].map((t) => {
    const p = curve.getPoint(t);
    const l = new THREE.SpotLight(0xfff0dc, 0, 5, 0.6, 0.6, 1.4);
    l.position.set(p.x, p.y - 0.1, p.z);
    l.target.position.set(p.x + 0.3, 0, p.z - 0.6);
    scene.add(l.target);
    return l;
  });
  const ledLight = new THREE.PointLight(0xdfeeff, 0, 1.2, 2);
  scene.add(lampLight, ledLight, ...spotLights);
  const windowGlass = glassLight;
  // le pareti e il soffitto non proiettano ombre (altrimenti il sole resterebbe fuori)
  [wWindow, wDoor, wWardrobe, wPictures, ceil].forEach((m) => (m.castShadow = false));

  /* Telecamera e controlli */
  const camera = new THREE.PerspectiveCamera(40, 1, 0.05, 60);
  const target = new THREE.Vector3(W / 2 + 0.1, 0.85, L / 2 + 0.1);
  const startPos = new THREE.Vector3(W + 3.2, 5.4, -2.6);
  camera.position.copy(startPos);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.copy(target);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.enablePan = false;
  controls.minDistance = 2.2;
  controls.maxDistance = 9;
  controls.minPolarAngle = 0.25;
  controls.maxPolarAngle = 1.3;
  controls.zoomToCursor = true;
  controls.update();
  // OrbitControls blocca ogni gesto sul canvas: col dito in verticale la pagina deve scorrere,
  // in orizzontale si gira la stanza, con due dita si ingrandisce
  renderer.domElement.style.touchAction = 'pan-y';
  // La rotella normale fa scorrere la pagina; lo zoom è con Ctrl/⌘ + rotella o col pizzico del trackpad/dito
  host.addEventListener(
    'wheel',
    (ev) => {
      if (!ev.ctrlKey && !ev.metaKey) ev.stopPropagation();
    },
    { capture: true },
  );

  const room = host.closest<HTMLElement>('[data-room]')!;
  const stage = host.closest<HTMLElement>('.room-stage')!;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const tourOn = !reduce && data.steps?.length > 1;
  if (tourOn) room.classList.add('tour');
  const resize = () => {
    const w = host.clientWidth;
    const h = tourOn ? stage.clientHeight : Math.max(320, Math.min(600, w * 0.66));
    renderer.setSize(w, h, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = `${h}px`;
    camera.aspect = w / h;
    camera.fov = w < 520 ? 58 : 42;
    camera.updateProjectionMatrix();
  };
  resize();
  new ResizeObserver(resize).observe(host);
  window.addEventListener('resize', resize);

  /* Etichette e clic */
  const tip = host.parentElement!.querySelector<HTMLElement>('[data-room-tip]')!;
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  let hovered: Pickable | null = null;
  const owner = (o: THREE.Object3D | null): Pickable | null => {
    while (o) {
      if (pickables.includes(o as Pickable)) return o as Pickable;
      o = o.parent;
    }
    return null;
  };
  const pick = (ev: PointerEvent) => {
    const r = renderer.domElement.getBoundingClientRect();
    ndc.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(ndc, camera);
    // solo superfici visibili da questo lato (le pareti di spalle non bloccano)
    const hit = ray.intersectObjects(scene.children, true).find((h) => {
      const m = h.object as THREE.Mesh;
      if (!m.isMesh) return false;
      const mat = m.material as THREE.Material;
      if (mat.side === THREE.FrontSide && h.face && h.face.normal.clone().transformDirection(m.matrixWorld).dot(ray.ray.direction) > 0) return false;
      return true;
    });
    return { obj: hit ? owner(hit.object) : null, x: ev.clientX - r.left, y: ev.clientY - r.top };
  };
  const setHover = (obj: Pickable | null, x = 0, y = 0) => {
    hovered = obj;
    renderer.domElement.style.cursor = obj?.userData.href ? 'pointer' : obj ? 'help' : 'grab';
    if (obj) {
      tip.textContent = obj.userData.tip ?? '';
      tip.hidden = false;
      tip.style.left = `${x}px`;
      tip.style.top = `${y}px`;
    } else tip.hidden = true;
  };
  let downAt = { x: 0, y: 0 };
  let lastTouched: Pickable | null = null;
  const el = renderer.domElement;
  el.addEventListener('pointermove', (ev) => {
    if (ev.pointerType === 'touch' || ev.buttons) return;
    const p = pick(ev);
    setHover(p.obj, p.x, p.y);
  });
  el.addEventListener('pointerleave', () => setHover(null));
  el.addEventListener('pointerdown', (ev) => (downAt = { x: ev.clientX, y: ev.clientY }));
  el.addEventListener('pointerup', (ev) => {
    if (Math.hypot(ev.clientX - downAt.x, ev.clientY - downAt.y) > 6) return;
    const p = pick(ev);
    if (ev.pointerType === 'touch' && p.obj !== lastTouched) {
      lastTouched = p.obj;
      setHover(p.obj, p.x, p.y);
      return;
    }
    const href = p.obj?.userData.href;
    if (!href) return;
    if (href.startsWith('#')) document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    else window.location.href = href;
  });

  /* ---------- Tour guidato dallo scroll ---------- */
  const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
  // per ogni tappa: posizione della telecamera e punto guardato
  const poses: Record<string, [THREE.Vector3, THREE.Vector3]> = {
    overview: [v(W + 1.9, 4.1, -1.6), v(2.05, 0.85, 2.2)],
    printer: [v(2.3, 1.22, 2.6), v(1.71, 0.78, 3.97)],
    ams: [v(1.95, 1.55, 3.1), v(1.71, 1.1, 3.95)],
    desk: [v(1.35, 1.9, 2.6), v(2.85, 1.0, 0.7)],
    wall: [v(0.75, 1.55, 2.45), v(W, 1.5, 2.45)],
    door: [v(2.5, 1.55, 1.2), v(1.6, 1.05, 3.95)],
    explore: [v(-1.7, 3.9, -1.5), v(2.0, 0.8, 2.2)],
  };
  const steps = (data.steps ?? []).filter((st) => poses[st.key]);
  const ui = room.querySelector<HTMLElement>('[data-tour-ui]');
  const capEl = room.querySelector<HTMLElement>('[data-tour-caption]');
  const countEl = room.querySelector<HTMLElement>('[data-tour-count]');
  const titleEl = room.querySelector<HTMLElement>('[data-tour-title]');
  const textEl = room.querySelector<HTMLElement>('[data-tour-text]');
  const linkEl = room.querySelector<HTMLAnchorElement>('[data-tour-link]');
  const barEl = room.querySelector<HTMLElement>('[data-tour-bar]');
  const lightBtn = room.querySelector<HTMLButtonElement>('[data-tour-light]');
  const skipBtn = room.querySelector<HTMLButtonElement>('[data-tour-skip]');
  if (ui) ui.hidden = false;

  let shown = -1;
  const showStep = (i: number) => {
    if (i === shown || !steps[i] || !capEl) return;
    shown = i;
    capEl.classList.remove('in');
    void capEl.offsetWidth;
    const st = steps[i];
    countEl!.textContent = `${String(i + 1).padStart(2, '0')} / ${String(steps.length).padStart(2, '0')}`;
    titleEl!.textContent = st.title;
    textEl!.textContent = st.text;
    if (st.href) {
      linkEl!.hidden = false;
      linkEl!.href = st.href;
      linkEl!.textContent = `${data.open} →`;
    } else linkEl!.hidden = true;
    capEl.classList.add('in');
  };
  linkEl?.addEventListener('click', (ev) => {
    const href = linkEl.getAttribute('href') ?? '';
    if (href.startsWith('#')) {
      ev.preventDefault();
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });
  skipBtn?.addEventListener('click', () => {
    const r = room.getBoundingClientRect();
    window.scrollTo({ top: window.scrollY + r.bottom - stage.clientHeight - 40, behavior: 'smooth' });
  });

  // Giorno / sera
  let night = false;
  let nightMix = 0;
  lightBtn?.addEventListener('click', () => {
    night = !night;
    lightBtn.textContent = night ? lightBtn.dataset.day ?? '' : lightBtn.dataset.night ?? '';
    lightBtn.classList.toggle('on', night);
  });

  // Movimento leggero col mouse
  const mouse = new THREE.Vector2();
  const mouseS = new THREE.Vector2();
  stage.addEventListener('pointermove', (ev) => {
    const r = stage.getBoundingClientRect();
    mouse.set(((ev.clientX - r.left) / r.width) * 2 - 1, ((ev.clientY - r.top) / r.height) * 2 - 1);
  });

  const ease = (t: number) => t * t * (3 - 2 * t);
  const progress = () => {
    if (!tourOn) return 1;
    const r = room.getBoundingClientRect();
    const span = r.height - stage.clientHeight;
    return span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 1;
  };
  const camPos = new THREE.Vector3();
  const camTarget = new THREE.Vector3();
  const right = new THREE.Vector3();
  const up = new THREE.Vector3();
  let exploring = !tourOn;
  controls.enabled = exploring;
  if (!tourOn) {
    camera.position.copy(poses.overview[0]);
    controls.target.copy(poses.overview[1]);
  }

  const start = performance.now();
  let visible = true;
  new IntersectionObserver((es) => (visible = es[0].isIntersecting)).observe(host);
  const loop = (now: number) => {
    requestAnimationFrame(loop);
    if (!visible) return;
    const t = (now - start) / 1000;

    if (tourOn && steps.length) {
      const p = progress();
      const sPos = p * (steps.length - 1);
      const i = Math.min(steps.length - 2, Math.floor(sPos));
      const f = ease(Math.min(1, Math.max(0, sPos - i)));
      const [p0, t0] = poses[steps[i].key];
      const [p1, t1] = poses[steps[i + 1].key];
      camPos.lerpVectors(p0, p1, f);
      camTarget.lerpVectors(t0, t1, f);
      showStep(Math.round(sPos));
      if (barEl) barEl.style.transform = `scaleX(${p})`;
      const atEnd = p > 0.985;
      if (atEnd && !exploring) {
        exploring = true;
        controls.enabled = true;
        camera.position.copy(camPos); // parte dalla vista finale del giro
        controls.target.copy(camTarget);
        room.classList.add('exploring');
      } else if (!atEnd && exploring) {
        exploring = false;
        controls.enabled = false;
        room.classList.remove('exploring');
      }
      if (!exploring) {
        // il mouse sposta un po' il punto di vista
        mouseS.lerp(mouse, 0.06);
        camera.position.copy(camPos);
        camera.lookAt(camTarget);
        right.setFromMatrixColumn(camera.matrixWorld, 0);
        up.setFromMatrixColumn(camera.matrixWorld, 1);
        const amount = camPos.distanceTo(camTarget) * 0.04;
        camera.position.addScaledVector(right, mouseS.x * amount).addScaledVector(up, -mouseS.y * amount * 0.6);
        camera.lookAt(camTarget);
      }
    }
    if (exploring) controls.update();

    // la stampante lavora: la testina si muove e il pezzo cresce strato dopo strato
    if (printAnim) {
      const k = (t % 14) / 14;
      printAnim.head.position.x = Math.sin(t * 2.1) * 0.09;
      printAnim.head.position.z = Math.cos(t * 1.7) * 0.07;
      printAnim.nozzleGlow.position.x = printAnim.head.position.x;
      printAnim.nozzleGlow.position.z = printAnim.head.position.z + 0.031;
      printAnim.part.scale.y = Math.max(0.02, Math.floor(k * 40) / 40);
    }

    // transizione giorno/sera
    nightMix += ((night ? 1 : 0) - nightMix) * 0.06;
    sun.intensity = 2.6 * (1 - nightMix) + 0.05;
    hemi.intensity = 0.75 * (1 - nightMix) + 0.12;
    fill.intensity = 0.9 * (1 - nightMix) + 0.15;
    windowGlass.emissiveIntensity = 1.1 * (1 - nightMix) + 0.05;
    windowGlass.emissive.setRGB(1 - nightMix * 0.8, 0.96 - nightMix * 0.75, 0.88 - nightMix * 0.45);
    scene.environmentIntensity = 0.55 * (1 - nightMix) + 0.06;
    renderer.toneMappingExposure = 0.95 - 0.2 * nightMix;
    lampLight.intensity = 1.6 * nightMix;
    deskLampLight.intensity = 2.4 * nightMix;
    ledMat.emissiveIntensity = 0.15 + 2.2 * nightMix;
    spotLights.forEach((l) => (l.intensity = 3.2 * nightMix));
    ledLight.intensity = 0.4 + 0.8 * nightMix;
    ledLight.position.set(printer.position.x, printer.position.y + 0.38, printer.position.z - 0.05);

    // parete (e oggetti appesi) nascosta quando la telecamera le sta dietro
    const c = camera.position;
    byWall.window.visible = c.z > 0.3;
    byWall.door.visible = c.z < L - 0.3;
    byWall.wardrobe.visible = c.x > 0.3;
    byWall.pictures.visible = c.x < W - 0.3;
    renderer.render(scene, camera);
  };
  requestAnimationFrame(loop);
  host.classList.add('ready');
}
