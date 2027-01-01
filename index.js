import {presets,preset} from './public/fx.js'
import {finishes} from './public/shapes.js'
import { rigFields, registerRig } from './rig-tools.js'
import * as meshOps from './public/mesh.js'
import { assets, buildAsset } from './public/library.js'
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

const downloads = new Map(), activity = new Map(), timelines = new Map()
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
const particles=z.object({type:z.enum(Object.keys(presets)),color:colorHex,speed:z.number().min(.1).max(5),size:z.number().min(.1).max(8),count:z.int().min(8).max(300),color2:colorHex.optional(),shape:z.enum(['titik','bola','cincin','kotak']).optional(),spread:z.number().min(0).max(1).optional(),power:z.number().min(0).max(10).optional(),gravity:z.number().min(-10).max(10).optional(),life:z.number().min(.2).max(6).optional(),turbulence:z.number().min(0).max(2).optional(),glow:z.boolean().optional(),start:z.number().min(0).max(30).optional(),duration:z.number().min(0).max(30).optional()})
const objectSchema = z.object({
  name: objName,
  kind: z.enum(shapeNames),
  texture: z.enum(finishes).default('Polos'),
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
  fx:particles.optional(),
  anim: animSchema,
  ...rigFields,
  uv: z.object({ x: z.number().min(-1).max(1), y: z.number().min(-1).max(1), repeat: z.number().min(0.1).max(10), angle: z.number().min(-180).max(180) }).optional(),
  audio: z.string().regex(/^data:audio\/[\w.+-]+;base64,[A-Za-z0-9+/=]+$/).max(900000).optional(),
  at: z.number().min(0).max(30).optional(),
  volume: z.number().min(0).max(2).optional(),
  pitch: z.number().min(0.5).max(2).optional(),
  loop: z.boolean().optional(),
  geo: z.string().regex(/^[A-Za-z0-9+/=]+$/).max(400000).optional(),
  map: z.string().regex(/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/).max(200000).optional(),
  sound: z.enum(['pop','click','laser','thud','whoosh','boom']).optional(),
})
const sceneSchema = z.array(objectSchema).max(500).refine(a => a.reduce((n, o) => n + (o.map?.length || 0) + (o.geo?.length || 0) + (o.audio?.length || 0), 0) <= 1200000, 'Total tekstur, model, dan audio terlalu besar')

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

// users.scene remains the working copy; a switch archives it atomically.
db.run(`CREATE TABLE IF NOT EXISTS studio_projects(
 id INTEGER PRIMARY KEY, email TEXT NOT NULL, name TEXT NOT NULL, active INTEGER NOT NULL,
 scene TEXT NOT NULL, stamp INTEGER NOT NULL, preview TEXT, preview_rev INTEGER)`)
db.run('CREATE UNIQUE INDEX IF NOT EXISTS one_active ON studio_projects(email) WHERE active=1')
db.run('CREATE TABLE IF NOT EXISTS studio_camera(project INTEGER PRIMARY KEY,command TEXT)')
function cameraFor(id){return JSON.parse(q('SELECT command FROM studio_camera WHERE project=?').get(id)?.command||'null')}
// Only digests live on the server. Approval and invite expire on restart.
const invites=new Map()
function revokeInvite(email){
  const link=invites.get(email)
  if(link)q('UPDATE mcp_clients SET revoked=1 WHERE email=? AND id=?').run(email,link.id)
  invites.delete(email)
}
function inviteFor(email){
  const link=invites.get(email)
  if(link && (link.until<=Date.now() || current(email).id!==link.project)){revokeInvite(email);return null}
  return link
}
function inviteInfo(email){
  const link=inviteFor(email)
  return link?{id:link.id,name:link.name,status:link.status,until:link.until}:null
}
setInterval(()=>{for(const [email,l] of invites)if(l.until<=Date.now())revokeInvite(email)},60000)
async function handleInvite(req,code,ip){
  const digest=hash(code)
  const link=[...invites.values()].find(l=>l.digest===digest)
  if(!link||!inviteFor(link.email))return err('ID tidak aktif.',403)
  if(req.method!=='POST')return new Response(null,{status:405,headers:{Allow:'POST'}})
  const raw=await req.text()
  let body;try{body=JSON.parse(raw)}catch{return err('JSON tidak valid',400)}
  if(!body||typeof body.method!=='string'||inviteFor(link.email)!==link)return err('Permintaan tidak valid',400)
  if(link.status==='waiting')link.status='pending'
  const next=new Request('https://ruhendar.kiospanel.my.id/mcp',{method:'POST',headers:req.headers,body:raw})
  if(link.status!=='approved'){
    if(!['initialize','notifications/initialized','tools/list','ping'].includes(body.method))return err('Tunggu persetujuan di Studio.',403)
    const server=buildMcpServer({scene:'[]'})
    const transport=new Transport({sessionIdGenerator:undefined,enableJsonResponse:true})
    await server.connect(transport);return transport.handleRequest(next)
  }
  const u=q('SELECT email,scene,rev FROM users WHERE email=?').get(link.email)
  return handleMcpRequest(next,u,ip,link)
}
function current(email){
 const existing=q('SELECT id,name FROM studio_projects WHERE email=? AND active=1').get(email)
 if(existing)return existing
 q("INSERT OR IGNORE INTO studio_projects(email,name,active,scene,stamp) VALUES(?,'Proyek pertama',1,'[]',?)").run(email,Date.now())
 return q('SELECT id,name FROM studio_projects WHERE email=? AND active=1').get(email)
}
const switchProject=db.transaction((u,a)=>{
 const old=current(u.email), now=Date.now()
 const row=q('SELECT scene,rev FROM users WHERE email=?').get(u.email)
 if(a.rev!==row.rev)return err('Proyek berubah. Muat ulang sebelum membuka proyek.',409)
 let id=a.id
 if(a.create===true){
   const name=String(a.name||'').trim()
   if(!name||name.length>60)return err('Isi nama proyek, maksimal 60 karakter.')
   if(q('SELECT count(*) n FROM studio_projects WHERE email=?').get(u.email).n>=100)return err('Batas 100 proyek tercapai.')
   id=q('INSERT INTO studio_projects(email,name,active,scene,stamp) VALUES(?,?,0,?,?)').run(u.email,name,JSON.stringify(a.dummy?avatar():[]),now).lastInsertRowid
 }
 if(!Number.isSafeInteger(id))return err('Pilih proyek.')
 const next=q('SELECT id,name,scene FROM studio_projects WHERE email=? AND id=?').get(u.email,id)
 if(!next)return err('Proyek tidak ditemukan.',404)
 if(id!==old.id){
   revokeInvite(u.email)
   q('UPDATE studio_projects SET scene=?,active=0,preview_rev=CASE WHEN preview_rev=? THEN preview_rev ELSE NULL END WHERE id=?').run(row.scene,row.rev,old.id)
   q('UPDATE studio_projects SET active=1,stamp=?,preview_rev=CASE WHEN preview_rev IS NOT NULL THEN ? ELSE NULL END WHERE id=?').run(now,row.rev+1,id)
   q('UPDATE users SET scene=?,rev=rev+1 WHERE email=?').run(next.scene,u.email)
 }
 return json({id})
})
let TOTAL_MCP_TOOLS=0
function buildMcpServer(u, link=null) {
  function authorized(){
    return u.email && (!link || (inviteFor(u.email)===link && link.status==='approved')) && q('SELECT rev FROM users WHERE email=?').get(u.email)?.rev===u.rev
  }
  const stale={isError:true,content:[{type:'text',text:'Akses atau revisi berubah. Muat ulang.'}]}
  const server = new McpServer({ name: 'ruhendar-mcp-server', version: '2.0.0' })
  let scene = normalizeScene(JSON.parse(u.scene || '[]'))

  let count=0
  function tool(id, description, fields, fn, read = false) {
    count++
    server.registerTool(
      'ruhendar_' + id,
      {
        description,
        inputSchema: z.object(fields),
        annotations: { readOnlyHint: read, destructiveHint: !read, idempotentHint: read, openWorldHint: false },
      },
      args => {
        if(!authorized())return stale
        let result = fn(args)
        if (!read && !['set_camera','frame_camera','set_animation_duration','play_animation'].includes(id) && !result.error) {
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
      matches.push({ kind: k, group: d.group, tool: 'ruhendar_add_object' })
      if (matches.length >= limit) break
    }
    return { total_shapes: shapes.size, count: matches.length, matches }
  }, true)

  tool('search_colors', 'Cari warna di antara 1100+ warna bernama.', { query: z.string().default(''), group: z.string().optional(), limit: z.int().min(1).max(100).default(30) }, ({ query, group, limit }) => {
    const ql = query.toLowerCase(), gl = group?.toLowerCase()
    const matches = colors.filter(c => (!gl || c.group.toLowerCase() === gl) && (!ql || c.name.toLowerCase().includes(ql) || c.hex.includes(ql))).slice(0, limit)
    return { total_colors: colors.length, count: matches.length, matches }
  }, true)

  const creation={kind:z.string().min(1).max(100).default('Kubus'),name:objName.optional(),color:z.string().default('#ff865e'),texture:z.enum(finishes).default('Polos'),position:vec.default([0,1,0]),rotation:vec.default([0,0,0]),scale:vec.default([1,1,1])}
  tool('add_object','Satu bentuk dari search_shapes, Avatar, atau items berisi hingga 50 objek. Rotasi radian, Y ke atas.',{
    ...creation,items:z.array(z.object(creation)).min(1).max(50).optional()
  },a=>{
    const start=scene.length, additions=[]
    for(const spec of a.items||[a]){
      if(spec.kind.toLowerCase()==='avatar'){
        for(const o of avatar())additions.push({...o,p:o.p.map((x,i)=>x+spec.position[i])})
        continue
      }
      const kind=shapeNames.find(n=>n.toLowerCase()===spec.kind.toLowerCase())
      if(!kind)return {error:'Bentuk tidak dikenal. Gunakan search_shapes lalu salin kind.'}
      additions.push({...part(kind,resolveColor(spec.color),spec.position,spec.scale,spec.name||kind),r:spec.rotation,texture:spec.texture})
    }
    scene.push(...additions)
    return {index:start,added:additions.length,total:scene.length}
  })

  tool('edit_object', 'Ubah properti objek berdasarkan index (name, kind, color, p, r, s, metal, rough, flat, wire, visible, opacity, emissive).', {
    index: idx,
    name:objName.optional(),kind:z.string().refine(k=>shapes.has(k)).optional(),color:colorHex.optional(),texture:z.enum(finishes).optional(),
    p:vec.optional(),r:vec.optional(),s:vec.optional(),metal:unit.optional(),rough:unit.optional(),flat:z.boolean().optional(),wire:z.boolean().optional(),visible:z.boolean().optional(),locked:z.boolean().optional(),opacity:unit.optional(),emissive:colorHex.optional(),emissiveIntensity:z.number().min(0).max(5).optional(),anim:animSchema,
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

  tool('set_keyframe', 'Tambah keyframe timeline animasi di detik t untuk objek.', {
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

  tool('set_texture','Ganti tekstur objek.',{index:idx,texture:z.enum(finishes)},({index,texture})=>{
    if(!scene[index])return {error:'Index tidak ditemukan'}
    scene[index].texture=texture;return {index,texture}
  })
  const indices=z.array(idx).min(1).max(100)
  // Proxy: scene diganti setelah tiap simpan, jadi alat rig harus selalu membaca yang terbaru.
  const liveScene=new Proxy([],{get:(_,k)=>Reflect.get(scene,k),set:(_,k,v)=>Reflect.set(scene,k,v),has:(_,k)=>Reflect.has(scene,k)})
  registerRig({tool,scene:liveScene,idx,selection:{indices},vec})
  tool('paint_selection','Warnai beberapa objek dan terapkan tekstur sekaligus.',{indices,color:colorHex,texture:z.enum(finishes).optional()},a=>{
    if(a.indices.some(i=>!scene[i]))return {error:'Periksa indeks objek'}
    for(const i of a.indices){scene[i].color=a.color;if(a.texture)scene[i].texture=a.texture}
    return {indices:a.indices}
  })
  tool('align_objects','Sejajarkan pusat beberapa objek pada satu sumbu.',{indices,axis:z.enum(['x','y','z']),value:z.number()},a=>{
    if(a.indices.some(i=>!scene[i]))return {error:'Periksa indeks objek'}
    for(const i of a.indices)scene[i].p['xyz'.indexOf(a.axis)]=a.value
    return {indices:a.indices}
  })
  tool('array_copy','Gandakan objek berjarak teratur.',{index:idx,step:vec,count:z.int().min(1).max(50)},a=>{
    const o=scene[a.index];if(!o)return {error:'Periksa indeks objek'}
    const start=scene.length
    for(let n=1;n<=a.count;n++)scene.push({...structuredClone(o),p:o.p.map((v,i)=>v+n*a.step[i])})
    return {start,count:a.count}
  })
  const cameraArgs={fov:z.number().min(15).max(90).default(42),grid:z.boolean().default(false),dark:z.boolean().default(false)}
  function aim(a){
    const id=current(u.email).id
    const command={...a,serial:crypto.randomUUID()}
    q('INSERT OR REPLACE INTO studio_camera(project,command) VALUES(?,?)').run(id,JSON.stringify(command))
    q('UPDATE studio_projects SET preview_rev=NULL WHERE id=?').run(id)
    return {camera:command,next:'Buka editor landscape, tunggu sekitar 5 detik lalu panggil ruhendar_screenshot.'}
  }
  tool('set_camera','Atur kamera screenshot, posisi dan target [x,y,z]. Editor harus terbuka.',{...cameraArgs,position:vec,target:vec},a=>a.position.every((v,i)=>v===a.target[i])?{error:'Posisi dan target harus berbeda.'}:aim(a))
  tool('frame_camera','Komposisi otomatis seluruh proyek atau objek menurut index.',{...cameraArgs,index:idx.optional(),angle:z.enum(['depan','belakang','kanan','kiri','atas','isometrik','rendah']).default('isometrik'),padding:z.number().min(1).max(4).default(1.25)},a=>a.index!==undefined&&!scene[a.index]?{error:'Indeks tidak ada.'}:aim(a))
  tool('get_camera','Lihat perintah kamera MCP terakhir.',{},()=>({camera:cameraFor(current(u.email).id)}),true)
  tool('set_vfx','Pasang efek partikel pada objek untuk editor dan screenshot.',{index:idx,...particles.shape},({index,...fx})=>{
    if(!scene[index])return {error:'Indeks tidak ada.'};scene[index].fx=fx;return {index,fx}
  })
  tool('remove_vfx','Hapus efek pada objek.',{index:idx},({index})=>{if(!scene[index])return {error:'Indeks tidak ada.'};delete scene[index].fx;return {index}})
  tool('list_vfx','Pilihan efek partikel.',{},()=>({types:particles.shape.type.options}),true)
  const fxType=particles.shape.type
  const selection={indices:indices.refine(a=>new Set(a).size===a.length,'Indeks harus unik.')}
  function applyTo(ids,fn){
    if(ids.some(i=>!scene[i]||scene[i].locked))return {error:'Periksa indeks dan kunci objek di Workspace.'}
    ids.forEach(i=>fn(scene[i],i));return {updated:ids}
  }
  tool('modify_mesh','Modifier pada bentuk apa pun (objek berubah jadi mesh yang bisa diedit).',{index:idx,modifier:z.enum(Object.keys(meshOps.modifiers))},({index,modifier})=>{
    const o=scene[index]
    if(!o||o.locked)return {error:'Periksa indeks dan kunci objek di Workspace.'}
    try{
      const next={...o};next.geo=meshOps.encode(meshOps.modifiers[modifier](meshOps.toEditable(next,mesh(o).geometry)))
      scene[index]=next
      return {updated:index,triangles:atob(next.geo).length/18}
    }catch(e){return {error:e.message}}
  })
  tool('physics_drop','Buat keyframe jatuh dan memantul ke lantai (perkiraan dari tinggi skala objek).',selection,({indices})=>applyTo(indices,o=>{
    o.anim={speed:1,amp:.5,axis:'y',...o.anim,type:'keyframes',easing:'linear',keys:meshOps.dropKeys(o,Math.abs(o.s[1])/2)}
  }))
  tool('audio_settings','Atur volume, pitch, dan loop audio yang sudah diunggah pada objek. remove menghapus audionya.',{index:idx,volume:z.number().min(0).max(2).optional(),pitch:z.number().min(.5).max(2).optional(),loop:z.boolean().optional(),remove:z.boolean().default(false)},({index,remove,...set})=>{
    const o=scene[index]
    if(!o?.audio||o.locked)return {error:'Objek tidak punya audio atau terkunci.'}
    if(remove)delete o.audio
    else for(const [k,v] of Object.entries(set))if(v!==undefined)o[k]=v
    return {updated:index}
  })
  tool('add_asset','Tambahkan aset siap pakai (naga, robot, pohon, rumah) sebagai satu grup.',{asset:z.enum(Object.keys(assets)),x:z.number().min(-100).max(100).default(0)},({asset,x})=>{
    const parts=buildAsset(asset,x)
    if(scene.length+parts.length>500)return {error:'Melebihi 500 objek.'}
    const first=scene.length
    scene.push(...parts)
    return {root:first,parts:parts.length}
  })
  const setTimeline = change => { const id = current(u.email).id; timelines.set(id, { ...timelines.get(id), ...change, serial: Date.now() }); return { ...timelines.get(id) } }
  tool('set_animation_duration','Atur durasi animasi timeline (0,5 sampai 30 detik) dan loop di editor.',{seconds:z.number().min(.5).max(30),loop:z.boolean().optional()},({seconds,loop})=>setTimeline({duration:seconds,action:null,...(loop===undefined?{}:{loop})}))
  tool('play_animation','Putar atau hentikan animasi di editor yang sedang terbuka.',{action:z.enum(['play','stop']).default('play'),from:z.number().min(0).max(30).default(0)},({action,from})=>setTimeline({action,from}))
  tool('custom_vfx','Buat efek partikel kustom pada objek: bentuk pemancar, sebaran 0-1, tenaga, gravitasi, umur, turbulensi, warna awal dan akhir.',{
    ...selection,color:colorHex.default('#ffb347'),color2:colorHex.default('#e53955'),shape:z.enum(['titik','bola','cincin','kotak']).default('titik'),
    spread:z.number().min(0).max(1).default(.3),power:z.number().min(0).max(10).default(2),gravity:z.number().min(-10).max(10).default(1),
    life:z.number().min(.2).max(6).default(1.6),turbulence:z.number().min(0).max(2).default(.1),count:z.int().min(8).max(300).default(140),
    size:z.number().min(.1).max(8).default(1),speed:z.number().min(.1).max(5).default(1),glow:z.boolean().default(false),
  },({indices,...f})=>applyTo(indices,o=>o.fx={type:'Kustom',...f}))
  tool('apply_vfx','Terapkan satu preset ke beberapa objek. Mengganti efek sebelumnya.',{...selection,type:fxType},a=>applyTo(a.indices,o=>o.fx=preset(a.type)))
  tool('edit_vfx','Ubah sebagian pengaturan efek tanpa mereset nilai lain.',{index:idx,changes:particles.partial().refine(v=>Object.keys(v).length>0)},a=>{
    if(!scene[a.index]?.fx)return {error:'Gunakan apply_vfx dahulu.'}
    return applyTo([a.index],o=>Object.assign(o.fx,a.changes))
  })
  tool('copy_vfx','Salin efek objek sumber ke target yang dipilih.',{source:idx,...selection},a=>{
    const f=scene[a.source]?.fx;if(!f)return {error:'Objek sumber belum punya efek.'}
    return applyTo(a.indices,o=>o.fx={...f})
  })
  tool('inspect_vfx','Daftar efek terpasang dan pengaturannya, 50 per halaman.',{offset:z.int().min(0).default(0)},({offset})=>{
    const rows=scene.flatMap((o,index)=>o.fx?[{index,name:o.name,...o.fx}]:[]);return {total:rows.length,items:rows.slice(offset,offset+50)}
  },true)
  tool('clear_vfx','Lepas efek dari pilihan tanpa menghapus objek.',selection,a=>applyTo(a.indices,o=>{delete o.fx}))
  tool('move_selection','Geser pilihan bersama dengan delta XYZ relatif.',{...selection,delta:vec},a=>applyTo(a.indices,o=>o.p=o.p.map((x,k)=>x+a.delta[k])))
  tool('arrange_circle','Susun pilihan melingkar di bidang XZ dengan pusat XYZ.',{...selection,center:vec,radius:z.number().positive().max(1000)},a=>applyTo(a.indices,(o,i)=>{
    const angle=2*Math.PI*a.indices.indexOf(i)/a.indices.length,[x,y,z]=a.center;o.p=[x+a.radius*Math.cos(angle),y,z+a.radius*Math.sin(angle)]
  }))
  tool('list_shape_groups','Jumlah bentuk dan nama setiap kategori untuk search_shapes.',{},()=>{
    const groups={};for(const {group} of shapes.values())groups[group]=(groups[group]||0)+1;return {total:shapes.size,groups}
  },true)
  tool('project_info','Nama proyek aktif, revisi, jumlah objek dan pilihan tekstur.',{},()=>({...current(u.email),rev:u.rev,objects:scene.length,textures:finishes}),true)
  server.registerTool('ruhendar_screenshot',{description:'Gambar JPEG kanvas proyek aktif pada revisi terkini. Buka editor dan tunggu autosave atau tekan Save Project.',inputSchema:z.object({}),annotations:{readOnlyHint:true,destructiveHint:false,openWorldHint:false,idempotentHint:true}},async()=>{
    if(!authorized())return stale
    // editor mengirim pratinjau tiap 1 detik, jadi tunggu yang terbaru dulu
    let snap
    for(let i=0;i<10;i++){
      snap=q('SELECT preview,name FROM studio_projects JOIN users USING(email) WHERE email=? AND active=1 AND preview_rev=users.rev').get(u.email)
      if(snap?.preview)break
      await new Promise(done=>setTimeout(done,1000))
    }
    if(!snap?.preview)return {isError:true,content:[{type:'text',text:'Belum ada pratinjau terbaru. Buka editor proyek dan tekan Save Project.'}]}
    return {content:[{type:'text',text:snap.name},{type:'image',mimeType:'image/jpeg',data:snap.preview}]}
  })
  TOTAL_MCP_TOOLS=count+1
  return server
}

buildMcpServer({scene:'[]'})
async function handleMcpRequest(req, u, ip, link=null) {
  const started = Date.now()
  const rawText = req.method === 'POST' ? await req.text() : ''
  let body = null
  try { body = rawText ? JSON.parse(rawText) : null } catch {}

  const ua = req.headers.get('user-agent') || ''
  const customClient = req.headers.get('x-mcp-client') || ''
  if(link && (inviteFor(u.email)!==link || link.status!=='approved'))return err('Akses dicabut',403)
  const clientName = link?'ChatGPT · ID '+link.id.slice(-6):detectClient(body?.params?.clientInfo, ua, customClient)
  const clientId = link?.id || hash(`${u.email}|${clientName}|${ip || 'local'}`).slice(0, 16)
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

  const server = buildMcpServer(u,link)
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
      toolName==='ruhendar_screenshot' && status==='OK' ? 'JPEG kanvas proyek' : resText.slice(0, 4000),
      status,
      ms,
      now
    )
  if (method === 'tools/call') activity.set(u.email, [...(activity.get(u.email) || []), { t: now, who: clientName, tool: String(toolName).replace('ruhendar_', ''), ok: status === 'OK' }].slice(-6))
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
  const origin = 'https://ruhendar.kiospanel.my.id'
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
  ['/pair.js','public/pair.js'],
  ['/app.js', 'public/app.js'],
  ['/editor.js', 'public/editor.js'],
  ['/island.svg', 'public/island.svg'],
  ['/hero.jpg', 'public/hero.jpg'],
  ['/claude.svg', 'public/claude.svg'],
  ['/chatgpt.svg', 'public/chatgpt.svg'],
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

    if(/^\/mcp\/chatgpt\/[a-f0-9]{64}$/.test(path))return handleInvite(req,path.split('/').pop(),ip)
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

    // Unduhan: berkas buatan browser dititip per potongan (10 menit), lalu disajikan sebagai lampiran.
    if (path === '/unduh' && req.method === 'POST') {
      if (!sessionUser) return err('Masuk kembali.', 401)
      for (const [k, v] of downloads) if (v.exp < Date.now()) downloads.delete(k)
      const chunk = new Uint8Array(await req.arrayBuffer())
      let id = url.searchParams.get('id'), file = id && downloads.get(id)
      if (!id) {
        if (downloads.size >= 20) downloads.delete(downloads.keys().next().value)
        id = crypto.randomUUID()
        file = { owner: sessionUser.email, name: (url.searchParams.get('nama') || 'model.bin').replace(/[^\w.-]+/g, '_').slice(0, 80), parts: [], size: 0 }
        downloads.set(id, file)
      }
      if (!file || file.owner !== sessionUser.email || (file.size += chunk.length) > 40_000_000) return err('Unduhan terlalu besar atau kedaluwarsa.')
      file.parts.push(chunk)
      file.exp = Date.now() + 600_000
      return json({ id, url: `/unduh/${id}/${file.name}` })
    }
    if (path.startsWith('/unduh/') && req.method === 'GET') {
      const file = downloads.get(path.split('/')[2])
      if (!file || file.exp < Date.now()) return err('Tautan unduhan sudah kedaluwarsa.', 404)
      return new Response(new Blob(file.parts), { headers: { 'content-type': 'application/octet-stream', 'content-disposition': `attachment; filename="${file.name}"`, 'cache-control': 'no-store' } })
    }

    if(path.startsWith('/preview/') && req.method==='GET' && sessionUser){
      const id=Number(path.slice(9))
      if(!Number.isSafeInteger(id))return err('ID tidak valid')
      const row=q('SELECT preview FROM studio_projects WHERE email=? AND id=?').get(sessionUser.email,id)
      return row?.preview ? new Response(Buffer.from(row.preview,'base64'),{headers:{'Content-Type':'image/jpeg','Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'}}):err('Tidak tersedia',404)
    }
    if (path === '/scene' && req.method === 'GET') {
      return json(sessionUser ? { project:current(sessionUser.email), camera:cameraFor(current(sessionUser.email).id), scene: normalizeScene(JSON.parse(sessionUser.scene || '[]')), rev: sessionUser.rev, email: sessionUser.email } : null)
    }

    // Ringan, dipanggil editor tiap 1 detik; scene penuh hanya diambil kalau rev berubah.
    if (path === '/live' && req.method === 'GET') {
      if (!sessionUser) return json(null)
      const project = current(sessionUser.email).id
      return json({ project, rev: sessionUser.rev, camera: cameraFor(project), timeline: timelines.get(project) || null,
        activity: (activity.get(sessionUser.email) || []).filter(a => Date.now() - a.t < 30000).map(a => ({ ...a, age: Date.now() - a.t })) })
    }

    if (['/mcp/status','/mcp/preview'].includes(path) && req.method === 'GET') {
      const bearer = h.get('authorization')?.match(/^Bearer ([a-f0-9]{64})$/i)?.[1]
      const u = !h.has('authorization') ? sessionUser : (bearer && q('SELECT email,scene,rev,api,api_plain FROM users WHERE api=?').get(hash(bearer)))
      if (!u) return err('Masuk atau konfirmasi token MCP terlebih dahulu.', 401)
      if(path==='/mcp/preview'){
        const snap=q('SELECT name,preview FROM studio_projects WHERE email=? AND active=1 AND preview_rev=?').get(u.email,u.rev)
        return json(snap||null)
      }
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
      if(inviteFor(u.email)?.id===a.client_id)revokeInvite(u.email)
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
    if(path==='/ai/local'){
      if(origin!=='https://ruhendar.kiospanel.my.id')return err('Buka Studio melalui HTTPS.',403)
      db.run('CREATE TABLE IF NOT EXISTS ai_local_keys(email TEXT PRIMARY KEY, secret TEXT NOT NULL)')
      q('INSERT OR IGNORE INTO ai_local_keys(email,secret) VALUES(?,?)').run(sessionUser.email,key())
      return json({secret:q('SELECT secret FROM ai_local_keys WHERE email=?').get(sessionUser.email).secret,project:current(sessionUser.email).id},200,{'Cache-Control':'no-store'})
    }
    if(path==='/pair'){
      if(origin && origin!=='https://ruhendar.kiospanel.my.id')return err('Buka studio lewat HTTPS.',403)
      const email=sessionUser.email
      if(a.action==='create'){
        revokeInvite(email)
        const code=key(), project=current(email)
        invites.set(email,{id:key().slice(0,16),project:project.id,name:project.name,digest:hash(code),until:Date.now()+600000,status:'waiting',email})
        return json({url:'https://ruhendar.kiospanel.my.id/mcp/chatgpt/'+code,...inviteInfo(email)})
      }
      const link=inviteFor(email)
      if(a.action==='status')return json(inviteInfo(email))
      if(!link||a.id!==link.id)return err('ID kedaluwarsa.',409)
      if(a.action==='deny'){revokeInvite(email);return json(null)}
      if(a.action==='allow'&&link.status==='pending'){
        link.status='approved';link.until=Date.now()+3600000;return json(inviteInfo(email))
      }
      return err('Belum ada permintaan.')
    }
    if(path==='/projects'){
      const active=current(sessionUser.email)
      const projects=q('SELECT id,name,stamp,active,preview IS NOT NULL AS thumbnail FROM studio_projects WHERE email=? ORDER BY active DESC, stamp DESC').all(sessionUser.email)
      return json({projects,rev:sessionUser.rev,active:active.id})
    }
    if(path==='/project/open')return switchProject(sessionUser,a)
    if(path==='/project/save'){
      if(Number.isSafeInteger(a.id)&&current(sessionUser.email).id===a.id && (cameraFor(a.id)?.serial||null)!==(a.camera||null))return err('Tunggu kamera terbaru.',409)
      if(!Number.isSafeInteger(a.id)||a.rev!==sessionUser.rev||typeof a.jpeg!=='string'||a.jpeg.length>350000||!a.jpeg.startsWith('/9j/')||!/^[A-Za-z0-9+/]+=*$/.test(a.jpeg))return err('Periksa gambar atau revisi proyek.',409)
      const result=q('UPDATE studio_projects SET preview=?,preview_rev=?,stamp=? WHERE email=? AND active=1 AND id=? AND ?=(SELECT rev FROM users WHERE email=?)').run(a.jpeg,a.rev,Date.now(),sessionUser.email,a.id,a.rev,sessionUser.email)
      return result.changes?json({ok:true}):err('Proyek berubah. Buka kembali proyek.',409)
    }
    if (path === '/logout') {
      q('DELETE FROM sessions WHERE id=?').run(sid)
      return json({})
    }

    // Persistent token management: NEVER rotates unless action === 'new'!
    if (path === '/key') {
      const action = a.revoke ? 'revoke' : (a.action || 'ensure')
      if(['new','revoke'].includes(action))revokeInvite(sessionUser.email)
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
      if(a.projectId && current(sessionUser.email).id!==a.projectId)return err('Proyek aktif berubah.',409)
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
