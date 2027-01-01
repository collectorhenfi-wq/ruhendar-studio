import * as T from 'three'

// Only geometry records are interpreted; never resolve material libraries or files.
export function parseOBJ(text) {
  if (typeof text !== 'string' || text.length > 2_000_000) throw new Error('OBJ harus berupa teks maksimal 2 juta karakter')
  const vertices = [], texcoords = [], positions = [], uv = []
  const bounds = new T.Box3(), normal = new T.Vector3()
  const number = value => {
    if (!/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(value) || !(Math.abs(+value) <= 1e7)) throw new Error('Koordinat OBJ tidak valid')
    return +value
  }
  function lookup(list, token) {
    const index = Number(token)
    const value = list[index < 0 ? list.length + index : index - 1]
    if (!value) throw new Error('Indeks OBJ di luar batas')
    return value
  }
  function corner(token) {
    const match = /^([+-]?\d+)(?:\/([+-]?\d+)?(?:\/[+-]?\d+)?)?$/.exec(token)
    if (!match || token.endsWith('/')) throw new Error('Format face OBJ tidak valid')
    return [lookup(vertices, match[1]), match[2] ? lookup(texcoords, match[2]) : null]
  }
  let triangles = 0
  for (const [raw] of text.matchAll(/[^\r\n]+/g)) {
    const line = raw.split('#', 1)[0].trim()
    if (!/^(v|vt|f)(?:\s|$)/.test(line)) continue
    if (line.length > 4096) throw new Error('Baris OBJ terlalu panjang')
    const [type, ...args] = line.split(/\s+/)
    if (type !== 'f') {
      const list = type === 'v' ? vertices : texcoords
      if (list.length >= 50000) throw new Error('Maksimal 50000 vertex atau UV')
      list.push(type === 'v' ? new T.Vector3(number(args[0]), number(args[1]), number(args[2])) : [number(args[0]), number(args[1])])
      continue
    }
    if (args.length < 3 || args.length > 64) throw new Error('Face OBJ memerlukan 3–64 titik')
    triangles += args.length - 2
    if (triangles > 50000) throw new Error('Maksimal 50000 segitiga OBJ')
    const face = args.map(corner)
    for (let i = 2; i < face.length; i++) {
      const tri = [face[0], face[i - 1], face[i]]
      T.Triangle.getNormal(tri[0][0], tri[1][0], tri[2][0], normal)
      if (!normal.lengthSq()) continue
      const mapped = tri.every(([, t]) => t)
      for (const [p, t] of tri) {
        bounds.expandByPoint(p)
        positions.push(p.x, p.y, p.z)
        uv.push(...(mapped ? t : [null, null]))
      }
    }
  }
  if (!positions.length) throw new Error('OBJ tidak memiliki face yang valid')
  const center = bounds.getCenter(new T.Vector3()), size = bounds.getSize(new T.Vector3())
  const span = Math.max(size.x, size.y, size.z)
  if (span < 1e-12) throw new Error('Ukuran OBJ terlalu kecil')
  for (let i = 0; i < positions.length; i += 3) {
    positions[i] = (positions[i] - center.x) * 2 / span
    positions[i+1] = (positions[i+1] - center.y) * 2 / span
    positions[i+2] = (positions[i+2] - center.z) * 2 / span
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position', new T.Float32BufferAttribute(positions, 3))
  g.computeVertexNormals()
  // Project untextured faces onto their widest plane, including horizontal floors.
  const normals = g.attributes.normal
  for (let i = 0; i < normals.count; i++) {
    if (uv[i*2] !== null) continue
    const x = Math.abs(normals.getX(i)), y = Math.abs(normals.getY(i)), z = Math.abs(normals.getZ(i))
    uv[i*2] = .5 + positions[i*3 + (x > y && x > z ? 2 : 0)] / 2
    uv[i*2+1] = .5 + positions[i*3 + (y >= x && y > z ? 2 : 1)] / 2
  }
  g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2))
  g.computeBoundingBox()
  return g
}
