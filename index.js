import { Database } from 'bun:sqlite'
import { randomBytes, createHash } from 'node:crypto'
import { unlink } from 'node:fs/promises'
import { McpServer, WebStandardStreamableHTTPServerTransport as Transport } from '@modelcontextprotocol/server'
import { z } from 'zod'
import { avatar, mesh, part, shapes } from './public/shapes.js'
import { colors, colorMap } from './public/colors.js'

const db = new Database('private.sqlite', { create: true })
const key = () => randomBytes(32).toString('hex')
const hash = s => createHash('sha256').update(s).digest('hex')

db.run('CREATE TABLE IF NOT EXISTS users(email TEXT PRIMARY KEY,pw TEXT,scene TEXT,rev INTEGER DEFAULT 0,api TEXT UNIQUE,api_plain TEXT)')
try { db.run('ALTER TABLE users ADD COLUMN api_plain TEXT') } catch {}
db.run('CREATE TABLE IF NOT EXISTS sessions(id TEXT PRIMARY KEY,email TEXT,exp INTEGER)')
db.run(`CREATE TABLE IF NOT EXISTS mcp_clients(
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL,
  name TEXT NOT NULL,
  agent TEXT,
  ip TEXT,
  first_seen INTEGER,
  last_seen INTEGER,
  req_count INTEGER DEFAULT 0,
  revoked INTEGER DEFAULT 0
)`)
db.run(`CREATE TABLE IF NOT EXISTS mcp_logs(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL,
  client_name TEXT,
  client_id TEXT,
  method TEXT,
  tool TEXT,
  req_json TEXT,
  res_json TEXT,
  status TEXT,
  ms INTEGER,
  created_at INTEGER
)`)

const q = s => db.query(s)
const json = (x, status = 200, headers = {}) =>
  Response.json(x, { status, headers: { 'Cache-Control': 'no-store', ...headers } })
const err = (error, status = 400) => json({ error }, status)

const vec = z.array(z.number().min(-10000).max(10000)).length(3)
const colorHex = z.string().regex(/^#[0-9a-f]{6}$/i)
const unit = z.number().min(0).max(1)
const objName = z.string().min(1).max(60)
const keyframeSchema = z.object({
  t: z.number().min(0).max(60),
  p: vec.optional(),
  r: vec.optional(),
  s: vec.optional(),
})
const animSchema = z.object({
  type: z.enum(['none', 'spin', 'float', 'bounce', 'pulse', 'sway', 'orbit', 'keyframes']).default('none'),
  speed: z.number().min(0).max(20).default(1),
  amp: z.number().min(0).max(20).default(0.5),
  axis: z.enum(['x', 'y', 'z']).default('y'),
  easing: z.enum(['linear', 'sine', 'easeInOut', 'bounce']).default('sine'),
  keys: z.array(keyframeSchema).max(60).default([]),
}).optional()

const shapeNames = [...shapes.keys()]
const objectSchema = z.object({
  name: objName,
  kind: z.enum(shapeNames),
  color: colorHex,
  p: vec,
  r: vec,
  s: vec,
  metal: unit.default(0.08),
  rough: unit.default(0.55),
  flat: z.boolean().default(false),
  wire: z.boolean().default(false),
  visible: z.boolean().default(true),
  locked: z.boolean().default(false),
  opacity: unit.default(1),
  emissive: colorHex.default('#000000'),
  emissiveIntensity: z.number().min(0).max(5).default(0),
  anim: animSchema,
})
const sceneSchema = z.array(objectSchema).max(500)

function normalizeScene(raw) {
  if (!Array.isArray(raw)) return []
  return raw.map(o => ({
    ...part(o.kind, o.color, o.p, o.s, o.name),
    ...o,
    kind: shapes.has(o.kind) ? o.kind : 'Kubus',
    anim: o.anim ? { type: 'none', speed: 1, amp: 0.5, axis: 'y', easing: 'sine', keys: [], ...o.anim } : { type: 'none', speed: 1, amp: 0.5, axis: 'y', easing: 'sine', keys: [] },
  }))
}

function save(u, scene, rev) {
  const r = q('UPDATE users SET scene=?,rev=rev+1 WHERE email=? AND rev=?').run(JSON.stringify(scene), u.email, rev).changes
  if (r) u.rev = rev + 1
  return r
}

function resolveColor(input) {
  if (!input) return '#ff865e'
  const s = String(input).trim()
  if (/^#[0-9a-f]{6}$/i.test(s)) return s.toLowerCase()
  const found = colorMap.get(s.toLowerCase())
  if (found) return found
  const partial = colors.find(c => c.name.toLowerCase().includes(s.toLowerCase()))
  return partial ? partial.hex : '#ff865e'
}

function detectClient(clientInfo, ua, customHeader) {
  const raw = [customHeader, clientInfo?.name, ua].filter(Boolean).join(' ')
  const l = raw.toLowerCase()
  const pairs = [
    ['chatgpt', 'ChatGPT'],
    ['openai', 'ChatGPT'],
    ['claude', 'Claude'],
    ['anthropic', 'Claude'],
    ['cursor', 'Cursor'],
    ['windsurf', 'Windsurf'],
    ['gemini', 'Gemini'],
    ['vscode', 'VS Code'],
    ['inspector', 'MCP Inspector'],
    ['ruhendar', 'Ruhendar Tester'],
  ]
  for (const [k, label] of pairs) {
    if (l.includes(k)) {
      const ver = clientInfo?.version ? ` v${String(clientInfo.version).slice(0, 16)}` : ''
      return label + ver
    }
  }
  const clean = String(clientInfo?.name || customHeader || ua || 'MCP Client')
    .replace(/[^a-zA-Z0-9 ._\-/]/g, '')
    .trim()
    .slice(0, 32)
  return clean || 'MCP Client'
}

function slug(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '')
}

// Precompute shape tool list once
const shapeTools = shapeNames.map(kind => ({ kind, toolId: 'add_' + slug(kind) }))
const TOTAL_MCP_TOOLS = shapeTools.length + 21

function buildMcpServer(u) {
  const server = new McpServer({ name: 'ruhendar-mcp-server', version: '2.0.0' })
  let scene = normalizeScene(JSON.parse(u.scene || '[]'))

  function tool(id, description, fields, fn, read = false) {
    server.registerTool(
      'ruhendar_' + id,
      {
        description,
        inputSchema: z.object(fields),
        annotations: { readOnlyHint: read, destructiveHint: !read, idempotentHint: read, openWorldHint: false },
      },
      args => {
        let result = fn(args)
        if (!read && !result.error) {
          const parsed = sceneSchema.safeParse(scene)
          if (!parsed.success || !save(u, parsed.data, u.rev)) {
            result = { error: 'Gagal menyimpan scene. Periksa batas 500 objek atau muat ulang.' }
          } else {
            scene = parsed.data
          }
        }
        return {
          isError: !!result.error,
          structuredContent: result,
          content: [{ type: 'text', text: JSON.stringify(result) }],
        }
      }
    )
  }

  const idx = z.int().min(0)

  // Core workspace & scene tools (20 tools)
  tool('list_scene', 'Daftar objek di workspace (index mulai dari 0).', { offset: z.int().min(0).default(0), limit: z.int().min(1).max(100).default(50) }, ({ offset, limit }) => ({
    offset,
    total: scene.length,
    objects: scene.slice(offset, offset + limit).map((o, i) => ({ index: offset + i, name: o.name, kind: o.kind, color: o.color, p: o.p, r: o.r, s: o.s, visible: o.visible })),
  }), true)

  tool('get_object', 'Lihat semua properti detail satu objek berdasarkan index.', { index: idx }, ({ index }) =>
    scene[index] ? { index, object: scene[index] } : { error: 'Index objek tidak ditemukan' }, true)

  tool('scene_stats', 'Ringkasan workspace: jumlah objek, jumlah animasi, dan total bentuk/warna tersedia.', {}, () => ({
    objects: scene.length,
    animated: scene.filter(o => o.anim && o.anim.type !== 'none').length,
    available_shapes: shapes.size,
    available_colors: colors.length,
    available_tools: TOTAL_MCP_TOOLS,
    rev: u.rev,
  }), true)

  tool('search_shapes', 'Cari bentuk di antara 1000+ generator bentuk 3D.', { query: z.string().default(''), group: z.string().optional(), limit: z.int().min(1).max(100).default(30) }, ({ query, group, limit }) => {
    const ql = query.toLowerCase(), gl = group?.toLowerCase()
    const matches = []
    for (const [k, d] of shapes) {
      if (gl && d.group.toLowerCase() !== gl) continue
      if (ql && !k.toLowerCase().includes(ql) && !d.group.toLowerCase().includes(ql)) continue
      matches.push({ kind: k, group: d.group, tool: 'ruhendar_add_' + slug(k) })
      if (matches.length >= limit) break
    }
    return { total_shapes: shapes.size, count: matches.length, matches }
  }, true)

  tool('search_colors', 'Cari warna di antara 1100+ warna bernama.', { query: z.string().default(''), group: z.string().optional(), limit: z.int().min(1).max(100).default(30) }, ({ query, group, limit }) => {
    const ql = query.toLowerCase(), gl = group?.toLowerCase()
    const matches = colors.filter(c => (!gl || c.group.toLowerCase() === gl) && (!ql || c.name.toLowerCase().includes(ql) || c.hex.includes(ql))).slice(0, limit)
    return { total_colors: colors.length, count: matches.length, matches }
  }, true)

  tool('add_object', 'Tambah objek dengan nama bentuk bebas dari 1000+ bentuk yang tersedia.', {
    kind: z.string().default('Kubus'),
    name: objName.optional(),
    color: z.string().default('#ff865e'),
    position: vec.default([0, 1, 0]),
    rotation: vec.default([0, 0, 0]),
    scale: vec.default([1, 1, 1]),
  }, a => {
    const k = shapes.has(a.kind) ? a.kind : (shapeNames.find(n => n.toLowerCase().includes(a.kind.toLowerCase())) || 'Kubus')
    const item = part(k, resolveColor(a.color), a.position, a.scale, a.name || k)
    item.r = a.rotation
    return { index: scene.push(item) - 1, object: item }
  })

  tool('batch_add', 'Tambah banyak objek sekaligus (maks 50 per panggilan).', {
    items: z.array(z.object({
      kind: z.string().default('Kubus'),
      name: objName.optional(),
      color: z.string().default('#ff865e'),
      position: vec.default([0, 1, 0]),
      rotation: vec.default([0, 0, 0]),
      scale: vec.default([1, 1, 1]),
    })).min(1).max(50),
  }, ({ items }) => {
    const start = scene.length
    for (const a of items) {
      const k = shapes.has(a.kind) ? a.kind : 'Kubus'
      const item = part(k, resolveColor(a.color), a.position, a.scale, a.name || k)
      item.r = a.rotation
      scene.push(item)
    }
    return { added: items.length, start_index: start, total: scene.length }
  })

  tool('add_avatar', 'Tambah karakter dummy 6 bagian ke scene.', { offset: vec.default([0, 0, 0]) }, ({ offset }) => {
    const parts = avatar().map(o => ({ ...o, p: [o.p[0] + offset[0], o.p[1] + offset[1], o.p[2] + offset[2]] }))
    const start = scene.length
    scene.push(...parts)
    return { start_index: start, count: parts.length, total: scene.length }
  })

  tool('edit_object', 'Ubah properti objek berdasarkan index (name, kind, color, p, r, s, metal, rough, flat, wire, visible, opacity, emissive).', {
    index: idx,
    ...objectSchema.partial().shape,
  }, ({ index, ...props }) => scene[index] ? { index, object: Object.assign(scene[index], props) } : { error: 'Index tidak ditemukan' })

  tool('rename_object', 'Ganti nama objek.', { index: idx, name: objName }, ({ index, name }) =>
    scene[index] ? { index, name: (scene[index].name = name) } : { error: 'Index tidak ditemukan' })

  tool('set_shape', 'Ubah bentuk (kind) objek yang sudah ada ke bentuk lain dari 1000+ bentuk.', { index: idx, kind: z.string() }, ({ index, kind }) => {
    if (!scene[index]) return { error: 'Index tidak ditemukan' }
    const k = shapes.has(kind) ? kind : shapeNames.find(n => n.toLowerCase().includes(kind.toLowerCase()))
    if (!k) return { error: 'Bentuk tidak ditemukan. Gunakan ruhendar_search_shapes.' }
    scene[index].kind = k
    return { index, kind: k }
  })

  tool('set_size', 'Ubah ukuran/skala [x, y, z] objek.', { index: idx, size: vec }, ({ index, size }) =>
    scene[index] ? { index, s: (scene[index].s = size) } : { error: 'Index tidak ditemukan' })

  tool('set_position', 'Ubah posisi [x, y, z] objek.', { index: idx, position: vec }, ({ index, position }) =>
    scene[index] ? { index, p: (scene[index].p = position) } : { error: 'Index tidak ditemukan' })

  tool('set_rotation', 'Ubah rotasi [x, y, z] dalam derajat.', { index: idx, degrees: vec }, ({ index, degrees }) =>
    scene[index] ? { index, r: (scene[index].r = degrees.map(d => (d * Math.PI) / 180)) } : { error: 'Index tidak ditemukan' })

  tool('set_color', 'Ubah warna objek menggunakan kode HEX (#rrggbb) atau nama warna dari 1100+ warna.', { index: idx, color: z.string() }, ({ index, color }) =>
    scene[index] ? { index, color: (scene[index].color = resolveColor(color)) } : { error: 'Index tidak ditemukan' })

  tool('set_material', 'Atur material objek (metal, rough, flat, wire, opacity, emissive, emissiveIntensity).', {
    index: idx,
    metal: unit.optional(),
    rough: unit.optional(),
    flat: z.boolean().optional(),
    wire: z.boolean().optional(),
    opacity: unit.optional(),
    emissive: z.string().optional(),
    emissiveIntensity: z.number().min(0).max(5).optional(),
  }, ({ index, emissive, ...rest }) => {
    if (!scene[index]) return { error: 'Index tidak ditemukan' }
    Object.assign(scene[index], rest)
    if (emissive !== undefined) scene[index].emissive = resolveColor(emissive)
    return { index, object: scene[index] }
  })

  tool('set_animation', 'Atur animasi preset (none, spin, float, bounce, pulse, sway, orbit, keyframes) pada objek.', {
    index: idx,
    type: z.enum(['none', 'spin', 'float', 'bounce', 'pulse', 'sway', 'orbit', 'keyframes']).default('spin'),
    speed: z.number().min(0).max(20).default(1),
    amp: z.number().min(0).max(20).default(0.5),
    axis: z.enum(['x', 'y', 'z']).default('y'),
  }, ({ index, type, speed, amp, axis }) => {
    if (!scene[index]) return { error: 'Index tidak ditemukan' }
    scene[index].anim = { ...(scene[index].anim || { keys: [], easing: 'sine' }), type, speed, amp, axis }
    return { index, anim: scene[index].anim }
  })

  tool('add_keyframe', 'Tambah keyframe timeline animasi di detik t untuk objek.', {
    index: idx,
    t: z.number().min(0).max(60),
    p: vec.optional(),
    r: vec.optional(),
    s: vec.optional(),
  }, ({ index, t, p, r, s }) => {
    if (!scene[index]) return { error: 'Index tidak ditemukan' }
    const o = scene[index]
    if (!o.anim) o.anim = { type: 'keyframes', speed: 1, amp: 0.5, axis: 'y', easing: 'sine', keys: [] }
    o.anim.type = 'keyframes'
    o.anim.keys = (o.anim.keys || []).filter(k => Math.abs(k.t - t) > 0.01)
    o.anim.keys.push({ t, p: p || [...o.p], r: r || [...o.r], s: s || [...o.s] })
    o.anim.keys.sort((a, b) => a.t - b.t)
    return { index, keyframes: o.anim.keys.length }
  })

  tool('duplicate_object', 'Duplikat objek dengan geseran offset opsional.', { index: idx, offset: vec.default([1.2, 0, 0]) }, ({ index, offset }) => {
    if (!scene[index]) return { error: 'Index tidak ditemukan' }
    const copy = JSON.parse(JSON.stringify(scene[index]))
    copy.name = (copy.name + ' Copy').slice(0, 60)
    copy.p = [copy.p[0] + offset[0], copy.p[1] + offset[1], copy.p[2] + offset[2]]
    return { index: scene.push(copy) - 1, object: copy }
  })

  tool('remove_object', 'Hapus satu objek di index tertentu.', { index: idx }, ({ index }) =>
    scene[index] ? { removed: scene.splice(index, 1)[0].name, total: scene.length } : { error: 'Index tidak ditemukan' })

  tool('clear_scene', 'Hapus semua objek dari workspace.', {}, () => {
    const count = scene.length
    scene.length = 0
    return { cleared: count }
  })

  // 1,006 Shape-specific creation tools!
  for (const { kind, toolId } of shapeTools) {
    tool(
      toolId,
      `Buat objek ${kind} di scene. Sumbu Y ke atas.`,
      {
        name: objName.optional(),
        color: z.string().default('#ff865e'),
        position: vec.default([0, 1, 0]),
        rotation: vec.default([0, 0, 0]),
        scale: vec.default([1, 1, 1]),
      },
      a => {
        const item = part(kind, resolveColor(a.color), a.position, a.scale, a.name || kind)
        item.r = a.rotation
        return { index: scene.push(item) - 1, kind, name: item.name }
      }
    )
  }

  return server
}

async function handleMcpRequest(req, u, ip) {
  const started = Date.now()
  const rawText = req.method === 'POST' ? await req.text() : ''
  let body = null
  try { body = rawText ? JSON.parse(rawText) : null } catch {}

  const ua = req.headers.get('user-agent') || ''
  const customClient = req.headers.get('x-mcp-client') || ''
  const clientName = detectClient(body?.params?.clientInfo, ua, customClient)
  const clientId = hash(`${u.email}|${clientName}|${ip || 'local'}`).slice(0, 16)
  const now = Date.now()

  // Upsert connected client
  const existing = q('SELECT id,revoked FROM mcp_clients WHERE id=?').get(clientId)
  if (existing) {
    q('UPDATE mcp_clients SET name=?,agent=?,ip=?,last_seen=?,req_count=req_count+1,revoked=0 WHERE id=?')
      .run(clientName, ua.slice(0, 120), ip || 'local', now, clientId)
  } else {
    q('INSERT INTO mcp_clients(id,email,name,agent,ip,first_seen,last_seen,req_count,revoked) VALUES(?,?,?,?,?,?,?,1,0)')
      .run(clientId, u.email, clientName, ua.slice(0, 120), ip || 'local', now, now)
  }

  const server = buildMcpServer(u)
  const transport = new Transport({ sessionIdGenerator: undefined, enableJsonResponse: true })
  await server.connect(transport)

  const clonedReq = new Request(req.url, {
    method: req.method,
    headers: req.headers,
    body: req.method === 'POST' ? rawText : undefined,
  })
  const res = await transport.handleRequest(clonedReq)
  const resText = await res.clone().text()
  const ms = Date.now() - started

  const method = body?.method || req.method
  const toolName = body?.params?.name || ''
  let status = res.ok ? 'OK' : 'ERR'
  try {
    const parsedRes = JSON.parse(resText)
    if (parsedRes?.error || parsedRes?.result?.isError) status = 'ERR'
  } catch {}

  q('INSERT INTO mcp_logs(email,client_name,client_id,method,tool,req_json,res_json,status,ms,created_at) VALUES(?,?,?,?,?,?,?,?,?,?)')
    .run(
      u.email,
      clientName,
      clientId,
      String(method).slice(0, 80),
      String(toolName).slice(0, 80),
      rawText.slice(0, 4000),
      resText.slice(0, 4000),
      status,
      ms,
      now
    )
  // Keep latest 200 logs per user
  q('DELETE FROM mcp_logs WHERE email=? AND id NOT IN (SELECT id FROM mcp_logs WHERE email=? ORDER BY id DESC LIMIT 200)')
    .run(u.email, u.email)

  return res
}

function getMcpDashboardData(u, reqUrl, includeToken = true) {
  const token = u.api_plain
  const now = Date.now()
  const clients = q('SELECT id,name,agent,ip,first_seen,last_seen,req_count FROM mcp_clients WHERE email=? AND revoked=0 ORDER BY last_seen DESC LIMIT 50')
    .all(u.email)
    .filter(c => c.name !== 'Simulasi lokal')
    .map(c => ({ ...c, online: now - c.last_seen < 10 * 60 * 1000 }))
  const logs = q('SELECT id,client_name,client_id,method,tool,req_json,res_json,status,ms,created_at FROM mcp_logs WHERE email=? ORDER BY id DESC LIMIT 80')
    .all(u.email)
  const origin = new URL(reqUrl).origin
  return {
    ok: true,
    email: u.email,
    hasToken: !!u.api,
    token: includeToken ? (token || null) : null,
    endpoint: origin + '/mcp',
    mcpUiUrl: origin + '/mcp-ui',
    toolCount: TOTAL_MCP_TOOLS,
    shapeCount: shapes.size,
    colorCount: colors.length,
    clients,
    onlineCount: clients.filter(c => c.online).length,
    logs,
  }
}

let busy = false
async function blend(scene) {
  if (busy) return err('Blender sedang dipakai. Coba lagi nanti.', 429)
  busy = true
  const path = '/tmp/' + key() + '.blend'
  try {
    let total = 0
    const data = normalizeScene(scene).filter(o => o.visible !== false).map(o => {
      const m = mesh(o)
      m.updateMatrix()
      const g = m.geometry.applyMatrix4(m.matrix)
      const v = g.attributes.position
      total += v.count
      if (total > 260000) throw Error('limit')
      return {
        ...o,
        rgb: m.material.color.toArray(),
        pts: Array.from({ length: v.count }, (_, i) => [v.getX(i), v.getY(i), v.getZ(i)]),
        idx: g.index ? Array.from(g.index.array) : Array.from({ length: v.count }, (_, i) => i),
      }
    })
    const proc = Bun.spawn(
      ['blender', '-b', '-t', '2', '--factory-startup', '--disable-autoexec', '--python-exit-code', '1', '-P', 'blend.py', '--', path],
      { stdin: new Blob([JSON.stringify(data)]), stdout: 'ignore', stderr: 'inherit', env: { HOME: '/tmp', PATH: '/usr/bin:/bin' } }
    )
    const timer = setTimeout(() => proc.kill(), 45000)
    const rc = await proc.exited
    clearTimeout(timer)
    if (rc) return err('Ekspor Blender gagal', 500)
    return new Response(await Bun.file(path).arrayBuffer(), {
      headers: { 'Content-Disposition': 'attachment; filename=Ruhendar.blend' },
    })
  } catch {
    return err('Kurangi jumlah objek untuk ekspor Blender.')
  } finally {
    busy = false
    await unlink(path).catch(() => {})
  }
}

const attempts = new Map()
setInterval(() => attempts.clear(), 60000)

const STATIC_FILES = new Map([
  ['/', 'public/index.html'],
  ['/mcp-ui', 'public/mcp-ui.html'],
  ['/style.css', 'public/style.css'],
  ['/app.js', 'public/app.js'],
  ['/editor.js', 'public/editor.js'],
  ['/island.svg', 'public/island.svg'],
])

Bun.serve({
  hostname: '0.0.0.0',
  port: +process.env.PORT || 10855,
  maxRequestBodySize: 2_000_000,
  idleTimeout: 60,
  async fetch(req, srv) {
    const url = new URL(req.url)
    const path = url.pathname
    const h = req.headers
    const ip = srv.requestIP(req)?.address || ''
    const origin = h.get('origin')

    // CORS / Origin protection for browser-mutating routes (allow external MCP clients on /mcp)
    if (path !== '/mcp' && ((origin && URL.canParse(origin) && new URL(origin).host !== h.get('host')) || origin === 'null')) {
      return err('Origin tidak diizinkan', 403)
    }

    if (['HEAD', 'GET'].includes(req.method) && STATIC_FILES.has(path)) {
      return new Response(Bun.file(STATIC_FILES.get(path)))
    }

    // MCP Streamable HTTP endpoint (Bearer auth)
    if (path === '/mcp') {
      const token = h.get('authorization')?.match(/^Bearer ([a-f0-9]{64})$/i)?.[1]
      const u = token && q('SELECT email,scene,rev,api,api_plain FROM users WHERE api=?').get(hash(token))
      if (!u) return err('Bearer token MCP tidak valid atau belum diisi', 401)
      return handleMcpRequest(req, u, ip)
    }

    // Session or Bearer lookup
    const sid = hash(h.get('cookie')?.match(/(?:^|; )sid=([0-9a-f]{64})/)?.[1] || '')
    const sessionUser = q('SELECT users.email,scene,rev,api,api_plain FROM users JOIN sessions USING(email) WHERE id=? AND exp>?').get(sid, Date.now())

    if (path === '/scene' && req.method === 'GET') {
      return json(sessionUser ? { scene: normalizeScene(JSON.parse(sessionUser.scene || '[]')), rev: sessionUser.rev, email: sessionUser.email } : null)
    }

    if (path === '/mcp/status' && req.method === 'GET') {
      const bearer = h.get('authorization')?.match(/^Bearer ([a-f0-9]{64})$/i)?.[1]
      const u = !h.has('authorization') ? sessionUser : (bearer && q('SELECT email,scene,rev,api,api_plain FROM users WHERE api=?').get(hash(bearer)))
      if (!u) return err('Masuk atau konfirmasi token MCP terlebih dahulu.', 401)
      return json(getMcpDashboardData(u, req.url, true))
    }

    if (req.method !== 'POST' || !h.get('content-type')?.startsWith('application/json')) {
      return err('Tidak tersedia', 404)
    }
    const a = await req.json().catch(() => null)
    if (!a) return err('Data tidak valid')

    // Standalone MCP token verification ("halaman input token + button konfirmasi")
    if (path === '/mcp/verify') {
      const token = String(a.token || '').trim().replace(/^Bearer\s+/i, '')
      if (!/^[a-f0-9]{64}$/i.test(token)) return err('Format token harus 64 karakter hex.', 400)
      const u = q('SELECT email,scene,rev,api,api_plain FROM users WHERE api=?').get(hash(token))
      if (!u) return err('Token tidak valid atau sudah dicabut.', 401)
      if (!u.api_plain) q('UPDATE users SET api_plain=? WHERE email=?').run(token, u.email)
      u.api_plain = token
      return json(getMcpDashboardData(u, req.url, true))
    }

    if (path === '/mcp/test') {
      const tokenArg = String(a.token || '').trim().replace(/^Bearer\s+/i, '')
      const u = !tokenArg ? sessionUser : (/^[a-f0-9]{64}$/i.test(tokenArg) && q('SELECT email,scene,rev,api,api_plain FROM users WHERE api=?').get(hash(tokenArg)))
      if (!u) return err('Token atau sesi tidak valid.', 401)
      const clientLabel = 'Simulasi lokal'
      const testBody = JSON.stringify({
        jsonrpc: '2.0',
        id: Date.now(),
        method: 'tools/call',
        params: { name: 'ruhendar_scene_stats', arguments: {} },
      })
      const fakeReq = new Request(url.origin + '/mcp', {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
          accept: 'application/json, text/event-stream',
          'x-mcp-client': clientLabel,
          'user-agent': clientLabel,
        },
        body: testBody,
      })
      await handleMcpRequest(fakeReq, u, ip || '127.0.0.1')
      return json(getMcpDashboardData(u, req.url, true))
    }

    if (path === '/mcp/disconnect') {
      const tokenArg = String(a.token || '').trim().replace(/^Bearer\s+/i, '')
      const u = !tokenArg ? sessionUser : (/^[a-f0-9]{64}$/i.test(tokenArg) && q('SELECT email,scene,rev,api,api_plain FROM users WHERE api=?').get(hash(tokenArg)))
      if (!u) return err('Tidak diizinkan.', 401)
      q('UPDATE mcp_clients SET revoked=1 WHERE email=? AND id=?').run(u.email, String(a.client_id || ''))
      return json(getMcpDashboardData(u, req.url, true))
    }

    if (path === '/mcp/clear-logs') {
      const tokenArg = String(a.token || '').trim().replace(/^Bearer\s+/i, '')
      const u = !tokenArg ? sessionUser : (/^[a-f0-9]{64}$/i.test(tokenArg) && q('SELECT email,scene,rev,api,api_plain FROM users WHERE api=?').get(hash(tokenArg)))
      if (!u) return err('Tidak diizinkan.', 401)
      q('DELETE FROM mcp_logs WHERE email=?').run(u.email)
      return json(getMcpDashboardData(u, req.url, true))
    }

    if (['/login', '/register'].includes(path)) {
      const n = attempts.get(ip) || 0
      if (n >= 20) return err('Tunggu satu menit.', 429)
      attempts.set(ip, n + 1)
      const email = String(a.email).trim().toLowerCase(), pw = a.password
      if (!z.email().max(254).safeParse(email).success || typeof pw !== 'string' || pw.length < 8 || pw.length > 128) {
        return err('Isi email dan kata sandi 8–128 karakter.')
      }
      if (path === '/register') {
        const initToken = key()
        if (!q('INSERT OR IGNORE INTO users(email,pw,scene,api,api_plain) VALUES(?,?,?,?,?)')
          .run(email, await Bun.password.hash(pw), JSON.stringify(avatar()), hash(initToken), initToken).changes) {
          return err('Email sudah terdaftar. Silakan masuk.')
        }
      } else {
        const row = q('SELECT pw FROM users WHERE email=?').get(email)
        if (!row || !(await Bun.password.verify(pw, row.pw))) return err('Email atau kata sandi salah.')
      }
      const newSid = key()
      q('DELETE FROM sessions WHERE exp<=?').run(Date.now())
      q('INSERT INTO sessions VALUES(?,?,?)').run(hash(newSid), email, Date.now() + 2592000000)
      return json({}, 200, {
        'Set-Cookie': `sid=${newSid}; HttpOnly; SameSite=Strict; Path=/; Max-Age=2592000${origin?.startsWith('https:') ? '; Secure' : ''}`,
      })
    }

    if (!sessionUser) return err('Masuk kembali.', 401)
    if (path === '/logout') {
      q('DELETE FROM sessions WHERE id=?').run(sid)
      return json({})
    }

    // Persistent token management: NEVER rotates unless action === 'new'!
    if (path === '/key') {
      const action = a.revoke ? 'revoke' : (a.action || 'ensure')
      if (action === 'revoke') {
        q('UPDATE users SET api=NULL,api_plain=NULL WHERE email=?').run(sessionUser.email)
        q('UPDATE mcp_clients SET revoked=1 WHERE email=?').run(sessionUser.email)
        return json({ token: null, hasToken: false })
      }
      if (action === 'new') {
        const nextToken = key()
        q('UPDATE users SET api=?,api_plain=? WHERE email=?').run(hash(nextToken), nextToken, sessionUser.email)
        q('UPDATE mcp_clients SET revoked=1 WHERE email=?').run(sessionUser.email)
        return json({ token: nextToken, hasToken: true })
      }
      // action === 'ensure' -> keep existing token untouched!
      let token = sessionUser.api_plain
      
      return json({ token: token || null, hasToken: !!(token || sessionUser.api) })
    }

    if (path === '/blend') return blend(JSON.parse(sessionUser.scene || '[]'))

    if (path === '/scene') {
      const normalized = normalizeScene(a.scene)
      const s = sceneSchema.safeParse(normalized)
      if (!s.success) return err('Periksa nilai objek (maksimal 500 objek).')
      return save(sessionUser, s.data, a.rev)
        ? json({ rev: sessionUser.rev })
        : err('Versi berubah oleh MCP/tab lain. Muat ulang atau unduh GLB.', 409)
    }

    return err('Tidak tersedia', 404)
  },
})

console.log(`Ruhendar ready (${shapes.size} shapes, ${colors.length} colors, ${TOTAL_MCP_TOOLS} MCP tools)`)
