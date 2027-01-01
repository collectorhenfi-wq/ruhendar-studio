import * as T from 'three'
import { parseOBJ } from './assets3d.js'

export const shapes = new Map()
function add(group, name, make) {
  if (!shapes.has(name)) shapes.set(name, { group, make })
}

function extrudePoly(pts, depth = 0.5, bevel = false) {
  const s = new T.Shape()
  pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)))
  s.closePath()
  return new T.ExtrudeGeometry(s, {
    depth,
    bevelEnabled: bevel,
    bevelThickness: bevel ? 0.04 : 0,
    bevelSize: bevel ? 0.03 : 0,
    bevelSegments: bevel ? 2 : 1,
  }).center()
}

function hollowShape(outerR, innerR, segs, depth = 0.5) {
  const s = new T.Shape()
  for (let i = 0; i <= segs; i++) {
    const a = (i / segs) * Math.PI * 2
    const x = Math.cos(a) * outerR, y = Math.sin(a) * outerR
    i ? s.lineTo(x, y) : s.moveTo(x, y)
  }
  const h = new T.Path()
  for (let i = 0; i <= segs; i++) {
    const a = (i / segs) * Math.PI * 2
    const x = Math.cos(a) * innerR, y = Math.sin(a) * innerR
    i ? h.lineTo(x, y) : h.moveTo(x, y)
  }
  s.holes.push(h)
  return new T.ExtrudeGeometry(s, { depth, bevelEnabled: false }).center()
}

function latheFrom(pts, segs = 24) {
  const g = new T.LatheGeometry(pts.map(([x, y]) => new T.Vector2(Math.max(0.001, x), y)), segs)
  g.center()
  return g
}

function spiralGeo(turns, radius, height, tube = 0.08) {
  const pts = []
  const steps = Math.max(48, Math.round(turns * 24))
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const a = t * turns * Math.PI * 2
    pts.push(new T.Vector3(Math.cos(a) * radius, (t - 0.5) * height, Math.sin(a) * radius))
  }
  return new T.TubeGeometry(new T.CatmullRomCurve3(pts), steps, tube, 10, false)
}

function archGeo(w = 1.6, h = 1.6, thick = 0.3, depth = 0.5) {
  const s = new T.Shape()
  const r = w / 2, ri = Math.max(0.1, r - thick), leg = Math.max(0.2, h - r)
  s.moveTo(-r, 0); s.lineTo(-r, leg)
  s.absarc(0, leg, r, Math.PI, 0, true)
  s.lineTo(r, 0); s.lineTo(ri, 0); s.lineTo(ri, leg)
  s.absarc(0, leg, ri, 0, Math.PI, false)
  s.lineTo(-ri, 0); s.closePath()
  return new T.ExtrudeGeometry(s, { depth, bevelEnabled: false }).center()
}

function stairsGeo(steps = 5, w = 1.2, h = 1.2, d = 1.4) {
  const s = new T.Shape()
  s.moveTo(0, 0); s.lineTo(d, 0)
  for (let i = 0; i < steps; i++) {
    const y1 = ((i + 1) / steps) * h
    const x1 = d - (i / steps) * d
    const x2 = d - ((i + 1) / steps) * d
    s.lineTo(x1, y1); s.lineTo(x2, y1)
  }
  s.lineTo(0, 0); s.closePath()
  return new T.ExtrudeGeometry(s, { depth: w, bevelEnabled: false }).center()
}

// 1. Dasar & Bentuk Pokok (40+)
add('Dasar', 'Kubus', () => new T.BoxGeometry(1, 1, 1))
add('Dasar', 'Bola', () => new T.SphereGeometry(0.55, 28, 20))
add('Dasar', 'Bola Halus', () => new T.SphereGeometry(0.55, 48, 32))
add('Dasar', 'Bola Low-Poly', () => new T.IcosahedronGeometry(0.55, 1))
add('Dasar', 'Setengah Bola', () => new T.SphereGeometry(0.6, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2))
add('Dasar', 'Silinder', () => new T.CylinderGeometry(0.5, 0.5, 1.2, 28))
add('Dasar', 'Kerucut', () => new T.ConeGeometry(0.55, 1.3, 28))
add('Dasar', 'Cincin', () => new T.TorusGeometry(0.55, 0.18, 18, 42))
add('Dasar', 'Cincin Tebal', () => new T.TorusGeometry(0.5, 0.28, 20, 40))
add('Dasar', 'Cincin Tipis', () => new T.TorusGeometry(0.65, 0.08, 14, 48))
add('Dasar', 'Kapsul', () => new T.CapsuleGeometry(0.35, 0.7, 10, 22))
add('Dasar', 'Pil Panjang', () => new T.CapsuleGeometry(0.26, 1.2, 10, 22))
add('Dasar', 'Intan', () => new T.OctahedronGeometry(0.6))
add('Dasar', 'Kristal', () => new T.IcosahedronGeometry(0.6))
add('Dasar', 'Dodeka', () => new T.DodecahedronGeometry(0.6))
add('Dasar', 'Piramida', () => new T.TetrahedronGeometry(0.65))
add('Dasar', 'Piramida Persegi', () => new T.ConeGeometry(0.7, 1.1, 4))
add('Dasar', 'Piramida Segi 5', () => new T.ConeGeometry(0.7, 1.1, 5))
add('Dasar', 'Piramida Segi 6', () => new T.ConeGeometry(0.7, 1.1, 6))
add('Dasar', 'Piramida Segi 8', () => new T.ConeGeometry(0.7, 1.1, 8))
add('Dasar', 'Baji', () => extrudePoly([[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5]], 1))
add('Dasar', 'Tanjakan', () => extrudePoly([[-0.8, -0.4], [0.8, -0.4], [0.8, 0.4]], 1))
add('Dasar', 'Tanjakan Landai', () => extrudePoly([[-1.2, -0.3], [1.2, -0.3], [1.2, 0.3]], 1))
add('Dasar', 'Tanjakan Curam', () => extrudePoly([[-0.5, -0.7], [0.5, -0.7], [0.5, 0.7]], 1))
add('Dasar', 'Segitiga Sama Sisi', () => extrudePoly([[0, 0.65], [-0.6, -0.45], [0.6, -0.45]], 0.5))
add('Dasar', 'Trapesium', () => extrudePoly([[-0.7, -0.45], [0.7, -0.45], [0.4, 0.45], [-0.4, 0.45]], 0.6))
add('Dasar', 'Jajar Genjang', () => extrudePoly([[-0.7, -0.4], [0.4, -0.4], [0.7, 0.4], [-0.4, 0.4]], 0.6))
add('Dasar', 'Belah Ketupat', () => extrudePoly([[0, 0.7], [0.5, 0], [0, -0.7], [-0.5, 0]], 0.5))
add('Dasar', 'Salib 3D', () => extrudePoly([[-0.22, 0.7], [0.22, 0.7], [0.22, 0.22], [0.7, 0.22], [0.7, -0.22], [0.22, -0.22], [0.22, -0.7], [-0.22, -0.7], [-0.22, -0.22], [-0.7, -0.22], [-0.7, 0.22], [-0.22, 0.22]], 0.45))
add('Dasar', 'Huruf L', () => extrudePoly([[-0.5, 0.7], [-0.1, 0.7], [-0.1, -0.3], [0.6, -0.3], [0.6, -0.7], [-0.5, -0.7]], 0.5))
add('Dasar', 'Huruf T', () => extrudePoly([[-0.7, 0.7], [0.7, 0.7], [0.7, 0.3], [0.2, 0.3], [0.2, -0.7], [-0.2, -0.7], [-0.2, 0.3], [-0.7, 0.3]], 0.5))
add('Dasar', 'Huruf U', () => extrudePoly([[-0.6, 0.7], [-0.25, 0.7], [-0.25, -0.3], [0.25, -0.3], [0.25, 0.7], [0.6, 0.7], [0.6, -0.7], [-0.6, -0.7]], 0.5))
add('Dasar', 'Huruf H', () => extrudePoly([[-0.6, 0.7], [-0.25, 0.7], [-0.25, 0.15], [0.25, 0.15], [0.25, 0.7], [0.6, 0.7], [0.6, -0.7], [0.25, -0.7], [0.25, -0.15], [-0.25, -0.15], [-0.25, -0.7], [-0.6, -0.7]], 0.5))
add('Dasar', 'Panah 3D', () => extrudePoly([[0, 0.8], [0.65, 0.15], [0.25, 0.15], [0.25, -0.8], [-0.25, -0.8], [-0.25, 0.15], [-0.65, 0.15]], 0.35))
add('Dasar', 'Hati 3D', () => {
  const s = new T.Shape()
  s.moveTo(0, -0.55)
  s.bezierCurveTo(0.75, -0.05, 0.75, 0.65, 0, 0.3)
  s.bezierCurveTo(-0.75, 0.65, -0.75, -0.05, 0, -0.55)
  return new T.ExtrudeGeometry(s, { depth: 0.32, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.05, bevelSegments: 3 }).center()
})
add('Dasar', 'Bulan Sabit', () => {
  const s = new T.Shape()
  s.absarc(0, 0, 0.65, -Math.PI * 0.7, Math.PI * 0.7, false)
  s.absarc(0.28, 0, 0.52, Math.PI * 0.58, -Math.PI * 0.58, true)
  return new T.ExtrudeGeometry(s, { depth: 0.25, bevelEnabled: false }).center()
})
add('Dasar', 'Perisai', () => extrudePoly([[0, 0.75], [0.58, 0.5], [0.5, -0.15], [0, -0.75], [-0.5, -0.15], [-0.58, 0.5]], 0.22, true))
add('Dasar', 'Bilah Pedang', () => extrudePoly([[0, 1.3], [0.18, 0.9], [0.14, -1.1], [-0.14, -1.1], [-0.18, 0.9]], 0.08, true))
add('Dasar', 'Mahkota', () => extrudePoly([[-0.65, -0.35], [0.65, -0.35], [0.72, 0.45], [0.35, 0.05], [0, 0.55], [-0.35, 0.05], [-0.72, 0.45]], 0.35))
add('Dasar', 'Kubah', () => new T.SphereGeometry(0.7, 28, 16, 0, Math.PI * 2, 0, Math.PI * 0.5))
add('Dasar', 'Pipa Bulat', () => hollowShape(0.55, 0.36, 28, 1.4))
add('Dasar', 'Bingkai Persegi', () => hollowShape(0.7, 0.48, 4, 0.3))
add('Dasar', 'Lengkung', () => archGeo(1.6, 1.6, 0.3, 0.5))

// 2. Balok Modular & Voxel (125 shapes: 1..5 x 1..5 x 1..5)
for (let w = 1; w <= 5; w++) {
  for (let h = 1; h <= 5; h++) {
    for (let d = 1; d <= 5; d++) {
      add('Balok', `Balok ${w}x${h}x${d}`, () => new T.BoxGeometry(w * 0.5, h * 0.5, d * 0.5))
    }
  }
}

// 3. Arsitektur & Bangunan (90+ shapes)
for (let n = 2; n <= 16; n++) add('Arsitektur', `Tangga ${n} Anak`, () => stairsGeo(n, 1.2, 1.2, 1.6))
for (let n = 1; n <= 12; n++) add('Arsitektur', `Lengkung Tipe ${n}`, () => archGeo(1.2 + n * 0.12, 1.2 + n * 0.1, 0.18 + (n % 3) * 0.08, 0.35 + (n % 4) * 0.15))
for (let n = 1; n <= 12; n++) add('Arsitektur', `Pilar Klasik ${n}`, () => latheFrom([[0.45, -1], [0.45, -0.82], [0.3, -0.75], [0.26, 0], [0.24, 0.72], [0.42, 0.84], [0.42, 1]], 6 + n * 2))
for (let n = 1; n <= 12; n++) add('Arsitektur', `Atap Pelana ${n}`, () => extrudePoly([[-0.6 - n * 0.08, -0.35], [0.6 + n * 0.08, -0.35], [0, 0.35 + n * 0.06]], 1 + n * 0.15))
for (let n = 1; n <= 12; n++) add('Arsitektur', `Kubah Menara ${n}`, () => latheFrom([[0.01, 1], [0.25 + n * 0.03, 0.7], [0.5 + n * 0.02, 0.2], [0.55, -0.3], [0.45, -0.7], [0.5, -1]], 16 + (n % 3) * 8))
for (let n = 1; n <= 10; n++) add('Arsitektur', `Dinding Panel ${n}`, () => new T.BoxGeometry(1 + n * 0.4, 2.2, 0.22))
for (let n = 1; n <= 10; n++) add('Arsitektur', `Lantai Ubin ${n}`, () => new T.BoxGeometry(1 + n * 0.5, 0.16, 1 + n * 0.5))
for (let n = 1; n <= 10; n++) add('Arsitektur', `Balkon ${n}`, () => hollowShape(0.8 + n * 0.06, 0.55 + n * 0.04, 4, 0.45))

// 4. Furnitur & Properti (80 shapes)
for (let n = 1; n <= 16; n++) add('Properti', `Vas ${n}`, () => latheFrom([[0.22, -0.8], [0.38 + (n % 4) * 0.08, -0.4], [0.52 - (n % 3) * 0.06, 0.1], [0.18 + (n % 5) * 0.04, 0.55], [0.32 + (n % 3) * 0.07, 0.8]], 24))
for (let n = 1; n <= 16; n++) add('Properti', `Piala ${n}`, () => latheFrom([[0.38, -0.8], [0.12, -0.65], [0.09, -0.15], [0.42 + (n % 4) * 0.07, 0.25], [0.48 + (n % 3) * 0.06, 0.78], [0.42, 0.8]], 24))
for (let n = 1; n <= 16; n++) add('Properti', `Botol ${n}`, () => latheFrom([[0.32 + (n % 4) * 0.04, -0.85], [0.34 + (n % 3) * 0.04, 0.1], [0.14, 0.45], [0.13, 0.82], [0.17, 0.86]], 22))
for (let n = 1; n <= 16; n++) add('Properti', `Lampu Gantung ${n}`, () => latheFrom([[0.08, 0.85], [0.14, 0.5], [0.45 + (n % 5) * 0.08, -0.2], [0.62 + (n % 4) * 0.08, -0.75]], 20))
for (let n = 1; n <= 16; n++) add('Properti', `Mangkuk ${n}`, () => latheFrom([[0.22, -0.4], [0.5 + (n % 4) * 0.07, -0.2], [0.68 + (n % 3) * 0.06, 0.35], [0.62 + (n % 3) * 0.06, 0.36], [0.2, -0.3]], 24))

// 5. Alam & Lanskap (80 shapes)
for (let n = 1; n <= 20; n++) add('Alam', `Batu ${n}`, () => new T.DodecahedronGeometry(0.55 + (n % 4) * 0.1, n % 3))
for (let n = 1; n <= 20; n++) add('Alam', `Kristal ${n}`, () => new T.CylinderGeometry(0.02, 0.25 + (n % 4) * 0.08, 1.1 + (n % 5) * 0.3, 4 + (n % 6)))
for (let n = 1; n <= 20; n++) add('Alam', `Pohon Kerucut ${n}`, () => new T.ConeGeometry(0.45 + (n % 5) * 0.1, 1.2 + (n % 4) * 0.35, 5 + (n % 7)))
for (let n = 1; n <= 20; n++) add('Alam', `Jamur ${n}`, () => latheFrom([[0.15, -0.7], [0.18, 0], [0.55 + (n % 5) * 0.08, 0.1], [0.62 + (n % 4) * 0.07, 0.35], [0.35, 0.65], [0.02, 0.78]], 18))

// 6. Kendaraan, Mekanik & Sci-Fi (90 shapes)
for (let n = 1; n <= 20; n++) add('Mekanik', `Pegas ${n}`, () => spiralGeo(2 + n * 0.5, 0.45, 1.4, 0.05 + (n % 3) * 0.02))
for (let n = 1; n <= 20; n++) add('Mekanik', `Spiral ${n}`, () => spiralGeo(1.5 + n * 0.4, 0.3 + (n % 5) * 0.1, 1.6, 0.07))
for (let n = 1; n <= 20; n++) add('Mekanik', `Hidung Roket ${n}`, () => latheFrom([[0.01, 1.1], [0.22, 0.65], [0.42 + (n % 4) * 0.05, 0.1], [0.48 + (n % 3) * 0.05, -0.9]], 20))
for (let n = 1; n <= 15; n++) add('Mekanik', `Turbin ${n}`, () => hollowShape(0.65 + (n % 4) * 0.08, 0.32 + (n % 3) * 0.05, 6 + n, 0.5))
for (let n = 1; n <= 15; n++) add('Mekanik', `Piring UFO ${n}`, () => latheFrom([[0.02, 0.42], [0.35, 0.34], [0.85 + (n % 4) * 0.1, 0.06], [0.88 + (n % 4) * 0.1, -0.04], [0.38, -0.25], [0.02, -0.3]], 28))

// 7. Prisma, Limas, Frustum, Tabung Berlubang (120 shapes)
for (let n = 3; n <= 32; n++) {
  add('Prisma', `Prisma ${n}`, () => new T.CylinderGeometry(0.65, 0.65, 1.4, n))
  add('Limas', `Limas ${n}`, () => new T.CylinderGeometry(0, 0.72, 1.4, n))
  add('Frustum', `Frustum ${n}`, () => new T.CylinderGeometry(0.38, 0.72, 1.4, n))
  add('Tabung', `Tabung Berlubang ${n}`, () => hollowShape(0.65, 0.42, n, 1.1))
}

// 8. Bintang, Roda Gigi, Kelopak, Bingkai Poligon (150 shapes)
for (let n = 3; n <= 32; n++) {
  add('Bintang', `Bintang ${n}`, () => {
    const p = new T.Shape()
    for (let i = 0; i < 2 * n; i++) {
      const a = (i * Math.PI) / n, d = i % 2 === 0 ? 0.8 : 0.38
      i ? p.lineTo(Math.sin(a) * d, Math.cos(a) * d) : p.moveTo(Math.sin(a) * d, Math.cos(a) * d)
    }
    p.closePath()
    return new T.ExtrudeGeometry(p, { depth: 0.32, bevelEnabled: false }).center()
  })
  add('Roda Gigi', `Roda Gigi ${n}`, () => {
    const p = new T.Shape()
    for (let i = 0; i < 4 * n; i++) {
      const a = (i * Math.PI) / (2 * n), d = i % 4 < 2 ? 0.8 : 0.64
      i ? p.lineTo(Math.sin(a) * d, Math.cos(a) * d) : p.moveTo(Math.sin(a) * d, Math.cos(a) * d)
    }
    p.closePath()
    return new T.ExtrudeGeometry(p, { depth: 0.28, bevelEnabled: false }).center()
  })
  add('Bingkai', `Bingkai Segi ${n}`, () => hollowShape(0.75, 0.54, n, 0.26))
}
for (let n = 3; n <= 32; n++) {
  add('Bintang', `Bintang Tajam ${n}`, () => {
    const p = new T.Shape()
    for (let i = 0; i < 2 * n; i++) {
      const a = (i * Math.PI) / n, d = i % 2 === 0 ? 0.88 : 0.22
      i ? p.lineTo(Math.sin(a) * d, Math.cos(a) * d) : p.moveTo(Math.sin(a) * d, Math.cos(a) * d)
    }
    p.closePath()
    return new T.ExtrudeGeometry(p, { depth: 0.26, bevelEnabled: false }).center()
  })
  add('Bunga', `Kelopak ${n}`, () => {
    const p = new T.Shape()
    const steps = n * 10
    for (let i = 0; i <= steps; i++) {
      const a = (i / steps) * Math.PI * 2
      const d = 0.52 + 0.28 * Math.sin(a * n)
      i ? p.lineTo(Math.cos(a) * d, Math.sin(a) * d) : p.moveTo(Math.cos(a) * d, Math.sin(a) * d)
    }
    p.closePath()
    return new T.ExtrudeGeometry(p, { depth: 0.24, bevelEnabled: false }).center()
  })
}

// 9. Simpul Torus / Torus Knot (180+ shapes)
for (let a = 2; a <= 15; a++) {
  for (let b = 2; b <= 21; b++) {
    let x = a, y = b
    while (y) [x, y] = [y, x % y]
    if (x === 1) add('Simpul', `Simpul ${a}:${b}`, () => new T.TorusKnotGeometry(0.65, 0.08, 180, 10, a, b))
  }
}

// 10. Cincin Variasi (60 shapes)
for (let r = 1; r <= 10; r++) {
  for (let t = 1; t <= 6; t++) {
    add('Cincin', `Cincin R${r}-T${t}`, () => new T.TorusGeometry(0.3 + r * 0.07, 0.04 + t * 0.035, 16, 36))
  }
}

// Radius and height along each turned profile, from base to rim.
const profiles = {
  'Vas leher panjang': [[0,0],[.28,0],[.46,.32],[.41,.55],[.14,.82],[.14,1.2],[.2,1.23],[.1,1.23],[.1,.8],[0,.4]],
  'Pot tanaman': [[0,0],[.33,0],[.47,.68],[.52,.68],[.52,.78],[.42,.78],[.31,.08],[0,.08]],
  'Mangkuk': [[0,0],[.21,0],[.42,.13],[.52,.4],[.47,.4],[.38,.18],[.17,.06],[0,.06]],
  'Cawan piala': [[0,0],[.34,0],[.34,.06],[.07,.13],[.07,.52],[.36,.69],[.44,1.1],[.38,1.1],[.29,.72],[0,.6]],
  'Botol kaca': [[0,0],[.34,0],[.34,.76],[.14,.95],[.14,1.24],[.17,1.25],[.17,1.32],[.1,1.32],[.1,.91],[0,.76]],
  'Guci': [[0,0],[.3,0],[.52,.35],[.5,.68],[.25,.89],[.31,.96],[.31,1],[.22,1],[.2,.86],[0,.62]],
  'Bidak pion': [[0,0],[.36,0],[.36,.1],[.26,.17],[.12,.55],[.22,.59],[.14,.65],[.22,.8],[.15,.97],[0,1.02]],
  'Meja bundar': [[0,0],[.5,0],[.5,.08],[.09,.15],[.09,.89],[.82,.89],[.82,1],[0,1]],
  'Bangku bar': [[0,0],[.32,0],[.32,.07],[.06,.1],[.06,.82],[.36,.89],[.36,1],[.3,1.06],[0,1.06]],
  'Kap lampu': [[.55,0],[.24,.65],[.19,.65],[.5,0],[.55,0]],
  'Air mancur': [[0,0],[.55,0],[.55,.17],[.45,.17],[.45,.1],[.12,.1],[.12,.54],[.39,.69],[.39,.76],[.1,.64],[.07,1],[0,1]],
  'Pilar klasik': [[0,0],[.4,0],[.4,.14],[.28,.22],[.23,.31],[.23,1.72],[.36,1.85],[.41,1.85],[.41,2],[0,2]]
}
for(const [name,points] of Object.entries(profiles)) for(const sides of [8,48]) {
  add('Interior',name+(sides===8?' faset':''),()=>new T.LatheGeometry(points.map(([x,y])=>new T.Vector2(x,y)),sides).center())
}
// Decorative twisted columns, coil springs, shell fans and scalloped medallions.
for(let n=3;n<=18;n++)for(const level of [1,2,3,4]){
  add('Ornamen',`Pilar ulir ${n}-${level}`,()=>{
    const g=new T.CylinderGeometry(.48,.48,1.6,n,48),p=g.attributes.position
    for(let i=0;i<p.count;i++){
      const a=p.getY(i)*level*.8,x=p.getX(i),z=p.getZ(i)
      p.setXYZ(i,x*Math.cos(a)-z*Math.sin(a),p.getY(i),x*Math.sin(a)+z*Math.cos(a))
    }
    g.computeVertexNormals();return g
  })
  add('Pegas',`Spiral ${n}-${level}`,()=>{
    const path=new T.CatmullRomCurve3(Array.from({length:16*n+1},(_,i)=>new T.Vector3(.46*Math.cos(i*Math.PI/8),i*.1/n-.8,.46*Math.sin(i*Math.PI/8))))
    return new T.TubeGeometry(path,n*18,.015+level*.007,8,false)
  })
  add('Ornamen',`Medali ${n}-${level}`,()=>extrudePoly(Array.from({length:n*10},(_,i)=>{const a=i*Math.PI/(5*n),r=.66+.034*level*Math.cos(n*a);return [r*Math.cos(a),r*Math.sin(a)]}),.14,true).center())
  add('Ornamen',`Kipas ${n}-${level}`,()=>{
    const a=level*Math.PI*.375
    return extrudePoly([[0,0],...Array.from({length:2*n+1},(_,i)=>{const t=(i/(2*n)-.5)*a,r=i%2?.93:.79;return [r*Math.sin(t),r*Math.cos(t)]})],.1).center()
  })
}
// A single tinted mesh: the dragon faces +Z; dark membranes frame the ivory spurs.
function dragon() {
  const parts = [], bone = 0xffebbe, ink = 0x21172d, wing = 0xaa7798
  function paint(g, tint = 0xffffff) {
    const color = new T.Color(tint), data = new Float32Array(g.attributes.position.count * 3)
    for (let i = 0; i < data.length; i += 3) color.toArray(data, i)
    parts.push(g.setAttribute('color', new T.BufferAttribute(data, 3)))
  }
  function oval(p, radii, tint) {
    paint(new T.SphereGeometry(1, 12, 8).scale(...radii).translate(...p), tint)
  }
  function limb(start, end, base, tip, tint) {
    const a = new T.Vector3(...start), b = new T.Vector3(...end)
    const direction = b.clone().sub(a), mid = a.lerp(b, .5)
    const q = new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0), direction.normalize())
    paint(new T.CylinderGeometry(tip, base, mid.distanceTo(b)*2, 9).applyQuaternion(q).translate(mid.x, mid.y, mid.z), tint)
  }
  oval([0,.8,0], [.49,.5,.84])
  oval([0,.72,.36], [.4,.43,.58], bone)
  limb([0,.85,.5], [0,1.49,.86], .37,.24)
  oval([0,1.54,1], [.36,.31,.41])
  oval([0,1.47,1.35], [.28,.19,.32])
  oval([0,1.36,1.36], [.27,.055,.3], ink)
  oval([0,1.31,1.32], [.26,.09,.31], bone)
  const tail = [[0,.8,-.45,.33],[.12,.57,-1,.23],[.46,.38,-1.42,.15],[.93,.45,-1.59,.095],[1.23,.74,-1.48,.055],[1.32,.98,-1.27,0]]
  tail.slice(1).forEach((p,i) => {
    const a = tail[i]
    limb(a,p,a[3],p[3],i===4 ? bone : undefined)
    oval(a,[a[3],a[3],a[3]])
  })
  for (const [y,z,h] of [[1.66,.77,.27],[1.43,.55,.29],[1.22,.31,.32],[1.25,0,.27],[1.19,-.31,.23],[1.06,-.57,.19]])
    limb([0,y,z],[0,y+h,z-.17],.11,0,bone)
  for (const s of [-1,1]) {
    const p = (x,y,z) => [s*x,y,z]
    limb(p(.19,1.72,.89),p(.32,1.95,.68),.115,.07,bone)
    limb(p(.32,1.95,.68),p(.37,2.16,.39),.073,0,bone)
    limb(p(.26,1.46,.99),p(.57,1.6,.7),.11,0)
    oval(p(.273,1.606,1.2),[.083,.097,.085],ink)
    oval(p(.31,1.63,1.25),[.037,.048,.033],bone)
    oval(p(.12,1.55,1.606),[.04,.03,.028],ink)
    limb(p(.2,1.68,1.3),p(.38,1.76,1.03),.043,.066)
    limb(p(.205,1.41,1.46),p(.21,1.24,1.49),.04,0,bone)
    for (const z of [-.5,.48]) {
      const hip = p(.35,.75,z), knee = p(.53,.43,z-.13), foot = p(.53,.13,z+.04)
      oval(hip,[.23,.31,.25]); limb(hip,knee,.21,.14); limb(knee,foot,.14,.1)
      oval(p(.53,.11,z+.12),[.18,.11,.24])
      for (const d of [-1,0,1]) limb(p(.53+d*.09,.1,z+.26),p(.53+d*.126,.04,z+.45-.04*Math.abs(d)),.058,0,bone)
    }
    // Raised wrist, radiating spars and a scalloped trailing edge.
    const root = p(.31,1.03,.23), wrist = p(1.06,1.95,.09)
    const edge = [root,p(.29,.96,-.54),p(.64,1.23,-.69),p(.96,.95,-1.01),p(1.22,1.37,-.8),p(1.65,1.13,-.94),p(1.78,1.59,-.62),p(2.19,1.52,-.56),p(2.04,1.92,-.25),p(2.21,2.22,-.09)]
    limb(root,wrist,.118,.076); limb(wrist,p(1.02,2.18,.16),.065,0,bone)
    const coords = [], uv = []
    for (let i=1; i<edge.length; i++) {
      if (i%2) limb(wrist,edge[i],i===9?.075:.045,.014)
      for (const point of [wrist,edge[i-1],edge[i]]) {
        coords.push(...point); uv.push(Math.abs(point[0])/2.3,(point[1]-.9)/1.4)
      }
    }
    const membrane = new T.BufferGeometry()
    membrane.setAttribute('position',new T.Float32BufferAttribute(coords,3))
    membrane.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    membrane.computeVertexNormals(); paint(membrane,wing)
  }
  return assembly(parts).scale(.8,.8,.8)
}
add('Fantasi', 'Naga', dragon)
add('Impor', 'Model OBJ', text => text == null ? new T.BoxGeometry() : parseOBJ(text))
export const finishes = ['Polos','Kayu','Bata','Marmer','Tenun','Kotak','Ubin','Bintik','Sisik','Anyaman','Gelombang','Sisik Naga','Kulit','Batu','Kerikil','Pasir','Rumput','Air','Es','Karbon','Denim','Rajut','Garis','Zigzag','Sarang Lebah','Retak','Genteng','Karat','Logam Sikat','Zebra','Lava','Kamuflase','Pelangi','Galaksi','Macan']
const COLORED = ['Lava','Kamuflase','Pelangi','Galaksi','Macan']
const hash=(x,y)=>{const n=Math.sin(x*127.1+y*311.7)*43758.5453;return n-Math.floor(n)}
function noise(x,y,s){const p=256/s,x0=Math.floor(x/s),y0=Math.floor(y/s),f=t=>t*t*(3-2*t),fx=f(x/s-x0),fy=f(y/s-y0),h=(i,j)=>hash(i%p,j%p)
  const a=h(x0,y0)+(h(x0+1,y0)-h(x0,y0))*fx,b=h(x0,y0+1)+(h(x0+1,y0+1)-h(x0,y0+1))*fx;return a+(b-a)*fy}
function cell(x,y,s){const p=256/s,cx=Math.floor(x/s),cy=Math.floor(y/s);let d1=9,d2=9
  for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const wx=(cx+i+p)%p,wy=(cy+j+p)%p,d=Math.hypot(x/s-cx-i-hash(wx,wy),y/s-cy-j-hash(wy+7,wx+3));if(d<d1){d2=d1;d1=d}else if(d<d2)d2=d}
  return[d1,d2]}
const maps = new Map()
export function finishMap(name) {
  if(typeof document==='undefined'||!finishes.includes(name)||name==='Polos')return null
  if(maps.has(name))return maps.get(name)
  const c=document.createElement('canvas'); c.width=c.height=256
  const ctx=c.getContext('2d'), image=ctx.createImageData(256,256)
  const wave=t=>Math.sin(t*Math.PI/128)
  for(let y=0;y<256;y++)for(let x=0;x<256;x++){
    const n=Math.sin(x*23.43+y*52.76)*43758.5, grain=n-Math.floor(n)
    let v=245
    switch(name){
      case 'Kayu': v=200+27*wave(16*y+45*wave(x)+15*wave(3*x+y))+15*grain+12*wave(48*y+100*wave(x));break
      case 'Bata': v=y%32<3||(x+32*Math.floor(y/32))%64<3?116:224+30*grain;break
      case 'Marmer': v=250-104*Math.pow(Math.abs(wave(2*x+y+52*wave(x+2*y)+7*wave(6*y+x))),14)-9*grain;break
      case 'Tenun': v=183+58*wave(32*((x>>3 ^ y>>3)&1?x:y))+12*grain;break
      case 'Kotak': v=((x>>5 ^ y>>5)&1)?124:255;break
      case 'Ubin': v=Math.min(x%64,y%64)<3?92:248-.28*(y%64);break
      case 'Bintik': v=Math.hypot(x%32-16,y%32-16)<8?116:250;break
      case 'Sisik': {const sx=(x+(Math.floor(y/32)%2)*16)%32-16;v=250-110*Math.pow(Math.min(1,Math.hypot(sx/18,(y%32)/32)),4)-8*grain;break}
      case 'Sisik Naga': {const sx=(x+(Math.floor(y/32)%2)*32)%64-32,d=Math.hypot(sx/34,(y%32)/34);v=d>.9?55:240-110*d-Math.abs(sx)*1.4+25*noise(x,y,8);break}
      case 'Anyaman': v=140+100*Math.sin(((((x>>5)+(y>>5))&1?x:y)%32)/32*Math.PI);break
      case 'Gelombang': v=185+65*Math.sin((y+14*wave(4*x))*Math.PI/16);break
      case 'Kulit': v=165+65*cell(x,y,16)[0]+25*noise(x,y,8);break
      case 'Batu': {const[a,b]=cell(x,y,64);v=b-a<.06?70:150+80*noise(x,y,16)+25*grain;break}
      case 'Kerikil': v=250-150*Math.min(1,cell(x,y,32)[0]*1.2)-20*grain;break
      case 'Pasir': v=185+45*noise(x,y,32)+40*grain;break
      case 'Rumput': v=110+90*noise(x,y,8)+60*hash(x>>1,y>>3);break
      case 'Air': {const a=cell(x+20*noise(x,y,32),y,64)[0];v=155+100*a*a;break}
      case 'Es': {const[a,b]=cell(x,y,64);v=b-a<.04?255:195+45*noise(x,y,32);break}
      case 'Karbon': v=60+7*((((x>>4)+(y>>4))&1?x:y)%16);break
      case 'Denim': v=145+55*((x+y)%8<4)+45*grain;break
      case 'Rajut': v=125+125*Math.abs(Math.sin((x%16)*Math.PI/16)*Math.sin((y+Math.abs(x%32-16))*Math.PI/16));break
      case 'Garis': v=x%32<16?130:250;break
      case 'Zigzag': v=(y+Math.abs(x%64-32))%32<16?135:250;break
      case 'Sarang Lebah': {const hx=(x+(Math.floor(y/32)%2)*16)%32-16,hy=y%32-16;v=Math.max(Math.abs(hx),Math.abs(hx*.5)+Math.abs(hy)*.866)>14?90:235;break}
      case 'Retak': {const[a,b]=cell(x+10*noise(x,y,16),y+10*noise(y,x,16),64);v=b-a<.05?50:235-15*grain;break}
      case 'Genteng': {const tx=(x+(Math.floor(y/32)%2)*16)%32-16;v=y%32>23+7*Math.cos(tx*Math.PI/32)?75:160+3*(y%32);break}
      case 'Karat': v=70+110*noise(x,y,64)+60*noise(x,y,16)+30*grain;break
      case 'Logam Sikat': v=180+55*hash(0,y)+20*hash(x>>4,y);break
      case 'Zebra': v=Math.sin((x+40*noise(x,y,64))*Math.PI/16)>0?35:245;break
      case 'Lava': {const[a,b]=cell(x,y,64),k=Math.max(0,1-(b-a)*3.5);v=[50+205*k,10+170*k*k*(.4+noise(x,y,16)),8];break}
      case 'Kamuflase': {const n=noise(x,y,64)+.4*noise(x,y,16);v=n<.55?[46,60,34]:n<.75?[88,110,54]:n<.95?[150,135,90]:[40,34,28];break}
      case 'Pelangi': v=[0,1,2].map(k=>128+127*Math.cos((x/256-k/3)*2*Math.PI));break
      case 'Galaksi': {const n=noise(x,y,64)*noise(x,y,32),s=grain>.995?255:0;v=[18+150*n+s,10+60*n+s,45+210*n+s];break}
      case 'Macan': {const a=cell(x,y,32)[0];v=a>.22&&a<.42&&noise(x,y,8)>.35?[35,20,10]:[225,145+35*noise(x,y,64),55];break}
    }
    image.data.set(Array.isArray(v)?[...v,255]:[v,v,v,255],(y*256+x)*4)
  }
  ctx.putImageData(image,0,0)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.wrapS=map.wrapT=T.RepeatWrapping
  maps.set(name,map);return map
}
export function mesh(o) {
  const def = shapes.get(o.kind) || shapes.get('Kubus')
  const mat = new T.MeshStandardMaterial({
    color: COLORED.includes(o.texture) ? '#ffffff' : o.color || '#ff865e',
    map: finishMap(o.texture),
    metalness: o.metal ?? 0.08,
    roughness: o.rough ?? 0.55,
    flatShading: !!o.flat,
    wireframe: !!o.wire,
    transparent: (o.opacity ?? 1) < 1,
    opacity: o.opacity ?? 1,
    emissive: new T.Color(o.emissive || '#000000'),
    emissiveIntensity: o.emissiveIntensity ?? 0,
  })
  const m = new T.Mesh(def.make(), mat)
  m.name = o.name || o.kind
  m.position.fromArray(o.p || [0, 1, 0])
  m.rotation.fromArray(o.r || [0, 0, 0])
  m.scale.fromArray(o.s || [1, 1, 1])
  m.visible = o.visible !== false
  m.castShadow = true
  m.receiveShadow = true
  return m
}

export function part(kind = 'Kubus', color = '#ff865e', p = [0, 1, 0], s = [1, 1, 1], name = kind) {
  return {
    kind: shapes.has(kind) ? kind : 'Kubus',
    color,
    name,
    p: [...p],
    s: [...s],
    r: [0, 0, 0],
    metal: 0.08,
    rough: 0.55,
    flat: false,
    wire: false,
    visible: true,
    locked: false,
    opacity: 1,
    emissive: '#000000',
    emissiveIntensity: 0,
    anim: { type: 'none', speed: 1, amp: 0.5, axis: 'y', keys: [] },
  }
}

export function avatar() {
  return [
    ['Kepala', 0, 3.5, 1, 1, '#f0c597'],
    ['Badan', 0, 2.25, 1.6, 1.5, '#2d63b8'],
    ['Lengan Kiri', -1.12, 2.25, 0.6, 1.45, '#f0c597'],
    ['Lengan Kanan', 1.12, 2.25, 0.6, 1.45, '#f0c597'],
    ['Kaki Kiri', -0.41, 0.75, 0.77, 1.5, '#235946'],
    ['Kaki Kanan', 0.41, 0.75, 0.77, 1.5, '#235946'],
  ].map(([name, x, y, w, h, c]) => part('Kubus', c, [x, y, 0], [w, h, name === 'Kepala' ? 1 : 0.75], name))
}

// Model gabungan, tetap satu mesh agar transform dan ekspor memakai jalur yang sama.
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
function assembly(parts){
  const out=mergeGeometries(parts.map(g=>g.index?g.toNonIndexed():g))
  return out.center()
}
for(let n=3;n<=12;n++)for(let v=1;v<=10;v++){
  const h=.55+v*.095, label=` ${n}-${v}`
  const box=(w,y,d)=>new T.BoxGeometry(w,y,d)
  const cyl=(a,b,y,s=16)=>new T.CylinderGeometry(a,b,y,s)
  const row=fn=>Array.from({length:n},(_,i)=>fn(i,i/(n-1)))
  const radial=fn=>row(i=>fn(i).rotateY(i*2*Math.PI/n))
  add('Kota','Gedung teras'+label,()=>assembly(row((i,t)=>box(1-.45*t,h*.22,1-.45*t).rotateY(i*v*.025).translate(0,i*h*.22,0))))
  add('Kota','Pagar taman'+label,()=>assembly([...row(i=>box(.105,h,.1).translate(i*.24,0,0)),...[-1,1].map(k=>box(n*.24,.08,.09).translate((n-1)*.12,k*h*.28,.06))]))
  add('Kota','Jembatan lengkung'+label,()=>assembly(row((i,t)=>box(.32,.12,.9).rotateZ(Math.atan((1-2*t)*h*2/(n*.29))).translate(i*.29,2*t*(1-t)*h,0))))
  add('Fantasi','Mahkota'+label,()=>assembly([hollowShape(.78,.66,48,.22).rotateX(Math.PI/2),...radial(()=>cyl(0,.19,h*.58,5).translate(0,h*.29,.71))]))
  add('Fantasi','Kristal gugus'+label,()=>assembly([cyl(.03,.3,1.8,6),...radial(i=>cyl(.01,.18,h*(1+.15*(i%3)),5).rotateX(.38).translate(0,-.22,.44))]))
  add('Mesin','Turbin rotor'+label,()=>assembly([cyl(.21,.21,.4),...radial(()=>box(.24,.06,.85).rotateZ(v*.115).translate(0,0,.58))]))
  add('Taman','Pinus bertingkat'+label,()=>assembly([cyl(.1,.15,.6,8).translate(0,-.44,0),...row((i,t)=>cyl(0,.78-.48*t,h*.7,7).translate(0,i*h*.2,0))]))
  add('Taman','Bunga teratai'+label,()=>assembly([cyl(.19,.24,.15),...radial(()=>new T.SphereGeometry(1,10,6).scale(.21,.07,.49).rotateX(-v*.09).translate(0,.12,.46))]))
}
