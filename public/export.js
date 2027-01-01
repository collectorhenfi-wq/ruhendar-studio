import * as T from 'three'
import { simplify } from './mesh.js'
const te = new TextEncoder()

// WebView Android hanya bisa mengunduh URL http(s), bukan blob:, jadi berkas dititip ke server dulu.
export async function unduh(name, data) {
  const bytes = new Uint8Array(await new Blob([data]).arrayBuffer())
  let id = '', url
  for (let i = 0; i === 0 || i < bytes.length; i += 1500000) {
    const res = await fetch(`/unduh?nama=${encodeURIComponent(name)}&id=${id}`, { method: 'POST', body: bytes.subarray(i, i + 1500000) })
    if (!res.ok) throw new Error('Gagal menyiapkan unduhan. Pastikan server sudah di-restart.')
    ;({ id, url } = await res.json())
  }
  const a = document.createElement('a')
  a.href = url
  a.download = name
  document.body.append(a)
  a.click()
  a.remove()
  return url
}

// Satu segitiga = dua WedgePart, jadi bentuk bebas tetap utuh di Roblox.
function wedges(t) {
  let [a, b, c] = [0, 3, 6].map(k => new T.Vector3(t[k], t[k + 1], t[k + 2]))
  const ab = a.distanceToSquared(b), ac = a.distanceToSquared(c), bc = b.distanceToSquared(c)
  if (ab > ac && ab > bc) [a, c] = [c, a]
  else if (ac > bc && ac > ab) [a, b] = [b, a]
  const AB = b.clone().sub(a), AC = c.clone().sub(a), back = c.clone().sub(b).normalize()
  const right = AC.clone().cross(AB).normalize(), up = back.clone().cross(right).normalize()
  const height = Math.abs(AB.dot(up))
  if (height < 0.01) return []
  return [[b, right, back, Math.abs(AB.dot(back))], [c, right.clone().negate(), back.clone().negate(), Math.abs(AC.dot(back))]]
    .filter(w => w[3] > 0.01)
    .map(([other, x, z, width]) => ({
      size: [0.05, height, width], pos: a.clone().add(other).multiplyScalar(0.5),
      quat: new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x, up, z)),
    }))
}

const MATERIAL = { Kayu: 512, Bata: 848, Marmer: 784, Tenun: 1312, Ubin: 816, Bintik: 832, Sisik: 800, Anyaman: 1312 }
export function toRoblox(group, scene, stud) {
  const list = [{ cls: 'Model', parent: -1, props: [['Name', 'string', 'Ruhendar']] }]
  const add = (cls, parent, props) => list.push({ cls, parent, props }) - 1
  group.updateMatrixWorld(true)
  let budget = 6000
  scene.forEach((o, i) => {
    const m = group.children[i]
    if (!m || o.visible === false) return
    const quat = new T.Quaternion(), scale = new T.Vector3()
    m.matrixWorld.decompose(new T.Vector3(), quat, scale)
    const color = new T.Color(o.color || '#ffffff').getHex()
    const material = o.emissive && o.emissiveIntensity > 0 ? 288 : o.metal > 0.5 ? 1088 : MATERIAL[o.texture] || 272
    const props = (name, size, p, q, extra = []) => {
      const e = new T.Matrix4().makeRotationFromQuaternion(q).elements
      return [['Name', 'string', name], ['size', 'vector3', size],
        ['CFrame', 'cframe', [p.x, p.y, p.z, e[0], e[4], e[8], e[1], e[5], e[9], e[2], e[6], e[10]]],
        ['Color3uint8', 'color', color], ['Material', 'enum', material], ['Anchored', 'bool', true],
        ['Transparency', 'float', o.opacity < 1 ? 1 - o.opacity : 0], ['TopSurface', 'enum', 0], ['BottomSurface', 'enum', 0], ...extra]
    }
    const name = o.name || o.kind
    let size = [1, 1, 1], center = m.position.clone().multiplyScalar(stud)
    if (m.geometry) {
      m.geometry.computeBoundingBox()
      const box = m.geometry.boundingBox
      size = box.getSize(new T.Vector3()).multiply(scale).toArray().map(v => Math.max(0.05, Math.abs(v) * stud))
      center = box.getCenter(new T.Vector3()).applyMatrix4(m.matrixWorld).multiplyScalar(stud)
      const block = [['shape', 'enum', 1]]
      if (!o.geo && o.kind === 'Kubus') return add('Part', 0, props(name, size, center, quat, block))
      if (!o.geo && o.kind === 'Bola') {
        const id = add('Part', 0, props(name, size, center, quat, block))
        return add('SpecialMesh', id, [['Name', 'string', 'Mesh'], ['MeshType', 'enum', 3]])
      }
      if (!o.geo && o.kind === 'Silinder' && Math.abs(size[0] - size[2]) < 0.01) {
        const turned = quat.clone().multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 0, 1), Math.PI / 2))
        return add('Part', 0, props(name, [size[1], size[0], size[2]], center, turned, [['shape', 'enum', 2]]))
      }
    }
    let q = []
    m.traverse(n => {
      if (!n.isMesh) return
      const g = n.geometry, a = g.attributes.position, v = new T.Vector3(), count = g.index ? g.index.count : a.count
      for (let k = 0; k < count; k++) {
        v.fromBufferAttribute(a, g.index ? g.index.getX(k) : k).applyMatrix4(n.matrixWorld).multiplyScalar(stud)
        q.push(v.x, v.y, v.z)
      }
    })
    if (budget < 8) return add('Part', 0, props(name, size, center, quat, [['shape', 'enum', 1]]))
    q = simplify(q, Math.min(900, budget))
    budget -= q.length / 9
    const model = add('Model', 0, [['Name', 'string', name]])
    for (let t = 0; t < q.length; t += 9) for (const w of wedges(q.slice(t, t + 9))) add('WedgePart', model, props('Segitiga', w.size, w.pos, w.quat))
  })
  return list
}

const children = list => {
  const kids = list.map(() => [])
  list.forEach((x, i) => x.parent >= 0 && kids[x.parent].push(i))
  return kids
}

// Format biner .rbxm (https://dom.rojo.space/binary.html), chunk tanpa kompresi.
const TYPE = { string: 1, bool: 2, float: 4, vector3: 14, cframe: 16, enum: 18, color: 26 }
export function rbxm(list) {
  const u32 = (a, v) => a.push(v & 255, (v >>> 8) & 255, (v >>> 16) & 255, (v >>> 24) & 255)
  const str = (a, s) => { const b = te.encode(s); u32(a, b.length); for (const x of b) a.push(x) }
  const inter = (a, values) => { for (const s of [24, 16, 8, 0]) for (const v of values) a.push((v >>> s) & 255) }
  const refs = (a, ids) => inter(a, ids.map((v, i) => { const d = v - (i ? ids[i - 1] : 0); return ((d << 1) ^ (d >> 31)) >>> 0 }))
  const view = new DataView(new ArrayBuffer(4))
  const rf = f => { view.setFloat32(0, f); const b = view.getUint32(0); return ((b << 1) | (b >>> 31)) >>> 0 }
  const vec = (a, vs) => { for (let k = 0; k < 3; k++) inter(a, vs.map(v => rf(v[k]))) }
  const classes = [...new Set(list.map(x => x.cls))]
  const file = [...te.encode('<roblox!'), 0x89, 0xff, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0]
  for (const v of [classes.length, list.length, 0, 0]) u32(file, v)
  const chunk = (name, a) => {
    for (let i = 0; i < 4; i++) file.push(name.charCodeAt(i) || 0)
    for (const v of [0, a.length, 0]) u32(file, v)
    for (const x of a) file.push(x)
  }
  const members = classes.map(c => list.map((_, i) => i).filter(i => list[i].cls === c))
  classes.forEach((c, id) => {
    const a = []
    u32(a, id); str(a, c); a.push(0); u32(a, members[id].length); refs(a, members[id])
    chunk('INST', a)
  })
  classes.forEach((c, id) => list[members[id][0]].props.forEach(([name, type], k) => {
    const a = [], values = members[id].map(i => list[i].props[k][2])
    u32(a, id); str(a, name); a.push(TYPE[type])
    if (type === 'string') values.forEach(v => str(a, v))
    else if (type === 'bool') values.forEach(v => a.push(v ? 1 : 0))
    else if (type === 'float') inter(a, values.map(rf))
    else if (type === 'enum') inter(a, values)
    else if (type === 'vector3') vec(a, values)
    else if (type === 'color') for (const s of [16, 8, 0]) values.forEach(v => a.push((v >>> s) & 255))
    else {
      for (const v of values) {
        a.push(0)
        for (const f of v.slice(3)) { view.setFloat32(0, f, true); a.push(...new Uint8Array(view.buffer)) }
      }
      vec(a, values)
    }
    chunk('PROP', a)
  }))
  const kids = children(list), order = []
  const walk = i => { kids[i].forEach(walk); order.push(i) }
  walk(0)
  const a = [0]
  u32(a, order.length); refs(a, order); refs(a, order.map(i => list[i].parent))
  chunk('PRNT', a)
  chunk('END', te.encode('</roblox>'))
  return new Uint8Array(file)
}

export function rbxmx(list) {
  const esc = s => String(s).replace(/[<>&"]/g, c => `&#${c.charCodeAt(0)};`)
  const tags = (names, v) => names.map((n, i) => `<${n}>${v[i]}</${n}>`).join('')
  const kids = children(list)
  const prop = ([name, type, v]) => {
    if (type === 'vector3') return `<Vector3 name="${name}">${tags(['X', 'Y', 'Z'], v)}</Vector3>`
    if (type === 'cframe') return `<CoordinateFrame name="${name}">${tags(['X', 'Y', 'Z', 'R00', 'R01', 'R02', 'R10', 'R11', 'R12', 'R20', 'R21', 'R22'], v)}</CoordinateFrame>`
    const tag = { color: 'Color3uint8', enum: 'token' }[type] || type
    return `<${tag} name="${name}">${type === 'color' ? (0xff000000 | v) >>> 0 : esc(v)}</${tag}>`
  }
  const item = i => `<Item class="${list[i].cls}" referent="R${i}"><Properties>${list[i].props.map(prop).join('')}</Properties>${kids[i].map(item).join('')}</Item>`
  return `<roblox version="4">${item(0)}</roblox>`
}

const CRC = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0 })
export function zip(files) {
  const parts = [], central = []
  let offset = 0
  const header = fields => new Uint8Array(fields.flatMap(([v, n]) => Array.from({ length: n }, (_, i) => (v >>> (8 * i)) & 255)))
  for (const [name, data] of files) {
    const n = te.encode(name)
    let crc = -1
    for (const x of data) crc = CRC[(crc ^ x) & 255] ^ (crc >>> 8)
    crc = ~crc >>> 0
    const shared = [[20, 2], [0x800, 2], [0, 2], [0, 2], [0x21, 2], [crc, 4], [data.length, 4], [data.length, 4], [n.length, 2], [0, 2]]
    const local = header([[0x04034b50, 4], ...shared])
    central.push(header([[0x02014b50, 4], [20, 2], ...shared, [0, 2], [0, 2], [0, 2], [0, 4], [offset, 4]]), n)
    parts.push(local, n, data)
    offset += local.length + n.length + data.length
  }
  const size = central.reduce((s, b) => s + b.length, 0)
  return new Blob([...parts, ...central, header([[0x06054b50, 4], [0, 2], [0, 2], [files.length, 2], [files.length, 2], [size, 4], [offset, 4], [0, 2]])])
}
