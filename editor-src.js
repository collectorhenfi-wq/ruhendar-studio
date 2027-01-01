import {presets,preset,customDefaults} from './public/fx.js'
import {finishes,finishMap} from './public/shapes.js'
async function copyValue(value) {
  if (!value) return alert('Belum ada token aktif.')
  try { await navigator.clipboard.writeText(value); return true } catch {}
  const field = document.createElement('textarea'); field.value = value
  document.body.append(field); field.select(); let copied=false
  try { copied=document.execCommand('copy') } finally { field.remove() }
  if (!copied) window.prompt('Salin secara manual:',value)
  return copied
}
import * as T from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { TransformControls } from 'three/addons/controls/TransformControls.js'
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js'
import { OBJExporter } from 'three/addons/exporters/OBJExporter.js'
import { mesh, part, avatar, shapes } from './public/shapes.js'
import { colors } from './public/colors.js'
import * as ops from './public/mesh.js'
import { unduh, toRoblox, rbxm, rbxmx, zip } from './public/export.js'
import { STLExporter } from 'three/addons/exporters/STLExporter.js'
import { PLYExporter } from 'three/addons/exporters/PLYExporter.js'
import { assets, buildAsset } from './public/library.js'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { OBJLoader } from 'three/addons/loaders/OBJLoader.js'
import { recorder } from './public/recorder.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'

const ICONS = {
  select: '<path d="M5 3l14 9-6 2-2 6-6-17z"/>',
  move: '<path d="M12 2v20M2 12h20M12 2l-3 3m3-3l3 3M12 22l-3-3m3 3l3-3M2 12l3-3m-3 3l3 3M22 12l-3-3m3 3l-3 3"/>',
  rotate: '<path d="M21 12a9 9 0 1 1-3-6.7M21 3v6h-6"/>',
  scale: '<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>',
  snap: '<path d="M4 10V6a8 8 0 0 1 16 0v4M4 10h4v5H4zM16 10h4v5h-4z"/>',
  grid: '<path d="M3 3h18v18H3zM3 9h18M3 15h18M9 3v18M15 3v18"/>',
  undo: '<path d="M9 14L4 9l5-5M4 9h11a5 5 0 0 1 0 10h-3"/>',
  redo: '<path d="M15 14l5-5-5-5M20 9H9a5 5 0 0 0 0 10h3"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
  eyeOff: '<path d="M17.9 17.9A10.9 10.9 0 0 1 12 19c-6 0-10-7-10-7a18.5 18.5 0 0 1 5-5.9M9.9 4.2A9.1 9.1 0 0 1 12 5c6 0 10 7 10 7a18.5 18.5 0 0 1-2.2 3.2M2 2l20 20"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  unlock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.4-2"/>',
  play: '<polygon points="6 4 20 12 6 20 6 4"/>',
  pause: '<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>',
  key: '<polygon points="12 3 21 12 12 21 3 12 12 3"/>',
  cam: '<circle cx="12" cy="12" r="3"/><path d="M3 7h3l2-3h8l2 3h3v12H3z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  panel: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M15 3v18"/>',
  plug: '<path d="M12 22v-5M9 8V2M15 8V2M6 8h12v4a6 6 0 0 1-12 0V8z"/>',
  cube: '<path d="M12 2l9 5v10l-9 5-9-5V7l9-5zM12 22V12M21 7l-9 5-9-5"/>',
  user: '<circle cx="12" cy="7" r="4"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/>',
  dl: '<path d="M12 3v12M7 10l5 5 5-5M4 20h16"/>',
  spark: '<path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z"/>',
}
const svg = (k, s = 16, col = 'currentColor') =>
  `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="${col}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[k] || ''}</svg>`

function makeCheckerFloor() {
  const c = document.createElement('canvas')
  c.width = c.height = 512
  const g = c.getContext('2d')
  g.fillStyle = '#c5ccd6'
  g.fillRect(0, 0, 512, 512)
  g.fillStyle = '#9aa3b2'
  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 8; x++) {
      if ((x + y) % 2 === 0) g.fillRect(x * 64, y * 64, 64, 64)
    }
  }
  const tex = new T.CanvasTexture(c)
  tex.wrapS = tex.wrapT = T.RepeatWrapping
  tex.repeat.set(32, 32)
  tex.anisotropy = 8
  const floor = new T.Mesh(
    new T.PlaneGeometry(160, 160),
    new T.MeshStandardMaterial({ map: tex, roughness: 0.92, metalness: 0.02 })
  )
  floor.rotation.x = -Math.PI / 2
  floor.position.y = -0.005
  floor.receiveShadow = true
  return floor
}

function easeVal(t, mode) {
  if (mode === 'linear') return t
  if (mode === 'easeInOut') return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2
  if (mode === 'bounce') {
    const n1 = 7.5625, d1 = 2.75
    if (t < 1 / d1) return n1 * t * t
    if (t < 2 / d1) return n1 * (t -= 1.5 / d1) * t + 0.75
    if (t < 2.5 / d1) return n1 * (t -= 2.25 / d1) * t + 0.9375
    return n1 * (t -= 2.625 / d1) * t + 0.984375
  }
  return 0.5 - 0.5 * Math.cos(Math.PI * t) // sine
}

function lerp3(a, b, t) {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
}

const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
const fmtTime = ts => new Date(ts).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
const prettyJson = str => { try { return JSON.stringify(JSON.parse(str), null, 2) } catch { return str || '-' } }

import {builder} from './public/builder.js'
export function start({ scene: initialScene, rev: initialRev, project, camera: initialCamera }, api, exit) {
  let scene = initialScene
  let rev = initialRev
  const root = document.querySelector('#studio')

  root.innerHTML = `
    <header class="rf-top">
      <div class="rf-top-left">
        <button class="project-back" id="allProjects" title="Kembali ke daftar proyek">‹ Proyek</button>
        <button id="studioAI" title="Studio AI">${svg('spark',15)} AI</button>
        <button id="saveProject" title="Save Project (Ctrl+S)">Simpan proyek</button>
        <div class="rf-logo">
          <svg viewBox="0 0 40 44" width="20"><path fill="#ffbf80" d="M20 1 39 11 20 21 1 11Z"/><path fill="#e53955" d="M1 14 18 24V43L1 33Z"/><path fill="#b18aff" d="M22 24 39 14V24L31 29 39 34 22 43Z"/></svg>
          ${esc(project.name)}
        </div>
        <button class="rf-icon-btn" id="btnUndo" title="Urung (Ctrl+Z)">${svg('undo', 15)}</button>
        <button class="rf-icon-btn" id="btnRedo" title="Ulang (Ctrl+Y)">${svg('redo', 15)}</button>
      </div>
      <div class="rf-top-center rf-tabs" id="topTabs"></div>
      <div class="rf-top-right">
        <button class="rf-mcp-pill" id="btnMcpPill" title="Buka MCP Hub"><span class="dot"></span><span id="mcpOnlineTxt">MCP AI</span></button>
        <button class="rf-icon-btn" id="btnSky" title="Tema Viewport">${svg('sun', 15)}</button>
        <button class="rf-icon-btn" id="btnDock" title="Tampilkan/Sembunyikan Panel">${svg('panel', 15)}</button>
        <button class="rf-text-btn" id="btnDownload" title="Download model ke semua format">⬇ Download</button>
        <button class="rf-text-btn" id="btnTools" aria-expanded="false">Alat ▾</button>
        <div id="extraTools" hidden>
        <button class="rf-text-btn" id="btnTheme" title="Ganti tampilan Blender atau langit">Tema</button>
        <button class="rf-text-btn" id="btnImport" title="Impor model GLB atau OBJ">Impor</button>
        <button class="rf-text-btn" id="btnFx" title="Buat efek partikel sendiri">VFX</button>
        <button class="rf-text-btn" id="btnMesh" title="Edit titik, sisi, muka, pahat, modifier, fisika">Edit</button>
        <button class="rf-text-btn" id="btnAsset" title="Naga, robot, pohon, rumah">Aset</button>
        <button class="rf-text-btn" id="btnBulk" title="Edit banyak objek dan unggah tekstur">Massal</button>
        <button class="rf-text-btn" id="btnGroup" title="Induk-anak dan pivot">Grup</button>
        <button class="rf-text-btn" id="btnRec" title="Rekam video dan efek suara">Rekam</button>
        </div>
        <button class="rf-export-btn" id="btnExport">Export</button>
        <button class="rf-icon-btn" id="btnLogout" title="Keluar akun">Keluar</button>
      </div>
    </header>

    <div class="rf-ribbon" id="ribbon"></div>

    <aside class="rf-left" id="leftBar"></aside>

    <main class="rf-view" id="view">
      <div class="vp-bar-tl">
        <div class="vp-pill">
          <button class="vp-btn" id="vpSnap">${svg('snap', 13)} Snap 0.25</button>
          <button class="vp-btn active" id="vpGrid">${svg('grid', 13)} Grid</button>
        </div>
      </div>
      <div class="vp-bar-tr">
        <div class="vp-pill">
          <button class="vp-btn active" data-shade="solid">Solid</button>
          <button class="vp-btn" data-shade="wire">Wire</button>
          <button class="vp-btn" data-shade="xray">X-Ray</button>
        </div>
        <div class="vp-pill">
          <button class="vp-btn" data-cam="front">Depan</button>
          <button class="vp-btn" data-cam="right">Kanan</button>
          <button class="vp-btn" data-cam="top">Atas</button>
          <button class="vp-btn" data-cam="focus">Fokus</button>
        </div>
      </div>
      <div id="flight"><div id="stick" role="group" aria-label="Joystick kamera"><i></i></div><div><button aria-label="Naik" data-lift="1">↑</button><button aria-label="Turun" data-lift="-1">↓</button></div></div>
      <div class="vp-bar-bl">
        <span class="vp-status" id="status" role="status">Tersimpan</span>
      </div>
      <div class="vp-bar-br">
        <button class="rf-mcp-pill" id="vpOnlinePill"><span class="dot"></span><span id="vpOnlineTxt">0 AI online</span></button>
      </div>
    </main>

    <aside class="rf-right">
      <section class="rf-panel">
        <div class="rf-panel-hd">
          <span id="wsTitle">Workspace (0)</span>
          <div class="hd-actions">
            <button class="rf-mini-btn accent" id="wsAdd">+ Objek</button>
            <button class="rf-mini-btn danger" id="wsDel">Hapus</button>
          </div>
        </div>
        <input class="rf-search" id="wsSearch" placeholder="Cari objek di workspace…">
        <div class="ws-list" id="wsList"></div>
      </section>

      <section class="rf-panel">
        <div class="rf-panel-hd">
          <span>Properties</span>
          <span id="propSub" style="font-size:11px;color:var(--muted);font-weight:500"></span>
        </div>
        <div class="prop-tabs" id="propTabs">
          <button class="prop-tab active" data-ptab="object">Object</button>
          <button class="prop-tab" data-ptab="material">Tekstur & warna</button>
          <button class="prop-tab" data-ptab="anim">Animasi</button>
        </div>
        <div class="prop-body" id="propBody"></div>
      </section>
    </aside>

    <section class="rf-timeline" id="timeline" hidden>
      <div class="tl-bar">
        <button class="tl-btn" id="tlPlay">${svg('play', 13)} Putar</button>
        <button class="tl-btn" id="tlReset">0.00s</button>
        <button class="tl-btn active" id="tlLoop">Loop</button>
        <button class="tl-btn" id="tlAddKey">${svg('key', 13)} + Keyframe</button>
        <button class="tl-btn" id="tlDelKey">Hapus Key</button>
        <button class="tl-btn" id="tlAudio">♪ Audio</button>
        <span class="tl-time" id="tlReadout">0.00 / 2.00 s</span>
        <label style="font-size:11.5px;color:var(--muted);display:flex;align-items:center;gap:4px">
          Durasi:
          <input id="tlDur" type="number" min="0.5" max="30" step="0.5" value="2" style="width:52px;height:26px;background:var(--bg);border:1px solid var(--border);border-radius:4px;padding:0 6px;font-family:var(--mono)">s
        </label>
      </div>
      <div id="tlAudioTrack"></div>
      <div class="tl-tracks" id="tlTracks"></div>
    </section>

    <footer class="rf-foot">
      <div class="rf-keys">
        <span><kbd>Shift+A</kbd>Tambah</span>
        <span><kbd>G</kbd>Geser</span>
        <span><kbd>R</kbd>Putar</span>
        <span><kbd>S</kbd>Skala</span>
        <span><kbd>Del</kbd>Hapus</span>
        <span><kbd>Space</kbd>Animasi</span>
      </div>
      <div class="rf-stats" id="stats">0 objek • 0 tris</div>
    </footer>

    <dialog class="rf-modal" id="modal"></dialog>
  `

  const $ = s => root.querySelector(s)
  const view = $('#view'), statusEl = $('#status'), modal = $('#modal')
  const wsList = $('#wsList'), wsTitle = $('#wsTitle'), wsSearch = $('#wsSearch')
  const propBody = $('#propBody'), propSub = $('#propSub')
  const timelineEl = $('#timeline'), tlTracks = $('#tlTracks'), tlReadout = $('#tlReadout')

  // Three.js Setup
  const world = new T.Scene()
  const group = new T.Group()
  const camera = new T.PerspectiveCamera(42, 1, 0.05, 1000)
  const renderer = new T.WebGLRenderer({ antialias: true, alpha: true })
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = T.PCFSoftShadowMap
  renderer.setPixelRatio(Math.min(Math.max(devicePixelRatio, 1.5), 2.5))
  renderer.toneMapping = T.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.05
  const pmrem = new T.PMREMGenerator(renderer)
  world.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  world.environmentIntensity = 0.45
  pmrem.dispose()
  const canvas = renderer.domElement
  view.prepend(canvas)

  const orbit = new OrbitControls(camera, canvas)
  orbit.enableDamping = true
  orbit.dampingFactor = 0.08
  const gizmo = new TransformControls(camera, canvas)
  gizmo.setSize(0.75)

  const floor = makeCheckerFloor()
  const grid = new T.GridHelper(60, 60, 0x5d6782, 0x8992a8)
  grid.position.y = 0.002
  const axes = new T.AxesHelper(30)
  axes.position.y = 0.004

  const sun = new T.DirectionalLight(0xfff4e6, 2.2)
  sun.position.set(8, 14, 10)
  sun.castShadow = true
  sun.shadow.mapSize.set(2048, 2048)
  sun.shadow.bias = -0.0002
  sun.shadow.normalBias = 0.02
  sun.shadow.radius = 3
  sun.shadow.camera.near = 1
  sun.shadow.camera.far = 50
  sun.shadow.camera.left = -16
  sun.shadow.camera.right = 16
  sun.shadow.camera.top = 16
  sun.shadow.camera.bottom = -16
  const hemi = new T.HemisphereLight(0xf3f7ff, 0x5d6478, 0.8)
  world.add(group, floor, grid, axes, sun, hemi, gizmo.getHelper())

  function home() {
    camera.position.set(5.5, 4.4, 9.2)
    orbit.target.set(0, 1.8, 0)
    orbit.update()
  }
  home()

  new ResizeObserver(() => {
    const w = view.clientWidth, h = view.clientHeight
    if (!w || !h) return
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
  }).observe(view)

  // Editor State
  let selected = scene.length ? 0 : -1
  let activeTab = 'home'
  let propTab = 'object'
  let toolMode = 'translate' // select | translate | rotate | scale
  let snapOn = false
  let gridOn = true
  let shadeMode = 'solid' // solid | wire | xray
  let darkSky = false
  let history = [], future = []
  let previous = JSON.stringify(scene)
  let pending = Promise.resolve()
  let dirty = 0, failed = false, drag = false

  // Animation State
  let animPlaying = false
  let animLoop = true
  let animTime = 0
  let animDuration = 2.0
  let lastFrame = performance.now()

  // Color picker filter state
  let colorQuery = ''
  let colorGroup = 'Semua'

  function msg(t) { statusEl.textContent = t }

  function save() {
    const data = JSON.stringify(scene)
    if (data === previous) return
    previous = data
    dirty++
    msg('Menyimpan…')
    pending = pending.then(async () => {
      if (failed) return
      try {
        rev = (await api('scene', { scene: JSON.parse(data), rev, projectId:project.id })).rev
        if (!--dirty) msg('Tersimpan')
      } catch (e) {
        failed = true
        msg(e.message)
      }
    })
  }
  window.onbeforeunload = e => { if (dirty) { e.preventDefault(); e.returnValue = true } }

  // Sync external MCP edits + live MCP online count every 4s
  let mcpCache = null
  let aiClients = [], aiFeed = [], showAi = () => {}
  async function pollMcpBadge() {
    try {
      const r = await fetch('/mcp/status')
      if (!r.ok) return
      mcpCache = await r.json()
      const n = mcpCache.onlineCount || 0
      const names = (mcpCache.clients || []).filter(c => c.online).slice(0, 2).map(c => c.name).join(', ')
      aiClients = (mcpCache.clients || []).filter(c => c.online)
      showAi()
      $('#mcpOnlineTxt').textContent = n ? `MCP • ${n} online` : 'MCP AI'
      $('#vpOnlineTxt').textContent = n ? `${n} AI online${names ? ' (' + names + ')' : ''}` : '0 AI online'
    } catch {}
  }
  pollMcpBadge()

  let tick = 0, busy = false, timelineSerial
  setInterval(async () => {
    if (document.hidden || busy) return
    busy = true
    try {
      if (tick++ % 4 === 0) pollMcpBadge()
      const live = await api('live')
      if (!live) return
      if (live.project !== project.id) { if (!dirty && !drag) location.replace('/'); return }
      showAi(live.activity)
      applyTimeline(live.timeline)
      if (dirty || drag || ['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return
      const v = rev
      if (live.rev > v) {
        const st = await api('scene')
        if (st && st.rev > v && rev === v && !dirty && !drag) {
          const before = scene.length
          scene = st.scene
          rev = st.rev
          previous = JSON.stringify(scene)
          history = []
          future = []
          draw()
          spawn(before, live.activity.at(-1)?.who)
          msg('Diperbarui dari MCP')
        }
      }
      if (live.camera && live.rev === rev && !dirty && live.camera.serial !== cameraSerial) aimCamera(live.camera)
    } catch {} finally { busy = false; capture() }
  }, 1000)

  const dock = document.createElement('div')
  dock.className = 'ai-dock'
  view.append(dock)
  const toolText = t => ({ screenshot: 'Melihat hasil', add_object: 'Menambah objek', add_asset: 'Membuat model', remove_object: 'Menghapus objek', set_color: 'Mewarnai', set_texture: 'Memasang tekstur', set_animation: 'Membuat gerakan', play_animation: 'Memutar animasi', set_animation_duration: 'Mengatur durasi', modify_mesh: 'Membentuk mesh', set_vfx: 'Memasang efek', list_scene: 'Membaca scene' }[t] || t.replaceAll('_', ' '))
  const cards = [['claude', 'Claude', /claude|anthropic/i], ['chatgpt', 'ChatGPT', /chatgpt|openai/i]].map(([id, label, test]) => {
    const el = document.createElement('div')
    el.className = 'ai-card ' + id
    el.hidden = true
    el.innerHTML = `<span class="ai-orb"><i></i><i></i><img src="/${id}.svg" alt=""></span><div><strong>${label}</strong><small></small><ul></ul></div><button aria-label="Kecilkan">–</button><b class="ai-bar"></b>`
    el.querySelector('img').onerror = e => e.target.remove()
    el.querySelector('button').onclick = () => el.classList.toggle('mini')
    dock.append(el)
    return { el, test }
  })
  showAi = (feed = aiFeed) => {
    aiFeed = feed
    for (const { el, test } of cards) {
      const mine = feed.filter(a => test.test(a.who)), working = mine.some(a => a.age < 6000)
      el.hidden = !mine.length && !aiClients.some(c => test.test(c.name))
      el.classList.toggle('busy', working)
      el.querySelector('small').textContent = working ? 'Sedang membuat…' : 'Terhubung'
      el.querySelector('ul').replaceChildren(...mine.slice(-3).map(a => Object.assign(document.createElement('li'), { textContent: toolText(a.tool), className: a.ok ? '' : 'fail' })))
    }
  }
  function spawn(first, who = '') {
    const count = Math.min(80, scene.length - first)
    for (let k = 0; k < count; k++) {
      const m = group.children[first + k]
      if (!m?.geometry) continue
      const ghost = new T.Mesh(m.geometry, new T.MeshBasicMaterial({ color: /chatgpt|openai/i.test(who) ? 0x19c39c : 0xff9a5a, wireframe: true, transparent: true, opacity: 0 }))
      ghost.position.copy(m.position)
      ghost.quaternion.copy(m.quaternion)
      world.add(ghost)
      spawns.push({ m, ghost, size: m.scale.clone(), at: performance.now() + k * Math.min(160, 3000 / count) })
      m.scale.setScalar(0.001)
    }
  }
  function stepSpawns(now) {
    for (let i = spawns.length - 1; i >= 0; i--) {
      const p = spawns[i], t = T.MathUtils.clamp((now - p.at) / 700, 0, 1)
      p.m.scale.copy(p.size).multiplyScalar(Math.max(0.001, 1 + 2.70158 * (t - 1) ** 3 + 1.70158 * (t - 1) ** 2))
      p.ghost.scale.copy(p.size).multiplyScalar(1.6 - 0.5 * t)
      p.ghost.material.opacity = t ? 1 - t : 0
      if (t === 1) { p.m.scale.copy(p.size); world.remove(p.ghost); p.ghost.material.dispose(); spawns.splice(i, 1) }
    }
  }
  function applyTimeline(tl) {
    const first = timelineSerial === undefined
    if (!tl || tl.serial === timelineSerial) { if (first) timelineSerial = 0; return }
    timelineSerial = tl.serial
    if (tl.duration) { animDuration = tl.duration; $('#tlDur').value = tl.duration }
    if (tl.loop !== undefined) { animLoop = tl.loop; $('#tlLoop').classList.toggle('active', animLoop) }
    if (!first && tl.action) {
      if (animPlaying) togglePlay()
      animTime = Math.min(tl.from || 0, animDuration)
      if (tl.action === 'play') togglePlay(); else applyAnimationAt(animTime)
    }
    renderTimeline()
  }
  function renderAudioTrack() {
    $('#tlAudioTrack').replaceChildren(...scene.filter(o => o.audio).map(o => {
      const b = document.createElement('button')
      b.textContent = `♪ ${o.name || o.kind}, detik ${(o.at || 0).toFixed(1)}`
      b.style.marginLeft = Math.min(75, ((o.at || 0) / animDuration) * 100) + '%'
      b.onclick = () => openAudio(scene.indexOf(o))
      return b
    }))
  }
  function openAudio(index = selected) {
    if (!scene.length) return msg('Tambah satu objek dulu.')
    const body = openModal('Audio di timeline', `
      <label>Tempel ke objek <select class="prop-input" data-obj>${scene.map((o, i) => `<option value="${i}" ${i === index ? 'selected' : ''}>${esc(o.name || o.kind)}</option>`).join('')}</select></label>
      <label>Mulai di detik ke <input class="prop-input" type="number" data-at min="0" max="30" step="0.1"></label>
      <label class="drop"><strong>Pilih file audio</strong><small>MP3, WAV, atau OGG, maksimal 600 KB</small><input type="file" accept="audio/*" data-file></label>
      <button class="mcp-btn primary" data-save>Simpan detik</button> <button class="mcp-btn" data-del>Hapus audio</button>
      <p role="status"></p>`)
    const q = sel => body.querySelector(sel), status = q('[role=status]'), target = () => scene[+q('[data-obj]').value]
    const fill = () => { const o = target(); q('[data-at]').value = (o.audio ? o.at || 0 : animTime).toFixed(1); status.textContent = o.audio ? 'Objek ini sudah punya audio.' : '' }
    q('[data-obj]').onchange = fill
    fill()
    const place = o => {
      o.at = T.MathUtils.clamp(+q('[data-at]').value || 0, 0, 29)
      if (o.at >= animDuration) { animDuration = Math.min(30, o.at + 2); $('#tlDur').value = animDuration }
      commit()
      renderTimeline()
      status.textContent = `Audio mulai di detik ${o.at.toFixed(1)}`
    }
    q('[data-file]').onchange = e => {
      const file = e.target.files[0], o = target()
      if (!file) return
      if (!file.type.startsWith('audio/') || file.size > 600000) { status.textContent = 'Pakai file audio maksimal 600 KB.'; return }
      const reader = new FileReader()
      reader.onload = () => {
        const used = scene.reduce((n, c) => n + (c.map?.length || 0) + (c.geo?.length || 0) + (c === o ? 0 : c.audio?.length || 0), 0)
        if (used + reader.result.length > 1200000) { status.textContent = 'Proyek penuh. Hapus audio atau model lain dulu.'; return }
        o.audio = reader.result
        place(o)
      }
      reader.readAsDataURL(file)
    }
    q('[data-save]').onclick = () => target().audio ? place(target()) : status.textContent = 'Unggah audio dulu.'
    q('[data-del]').onclick = () => { const o = target(); delete o.audio; delete o.at; rec.stopSound(); commit(); renderTimeline(); status.textContent = 'Audio dihapus.' }
  }

  function commit() {
    history.push(previous)
    if (history.length > 50) history.shift()
    future = []
    save()
    draw()
  }

  function undo(from, to) {
    if (!from.length) return
    to.push(previous)
    scene = JSON.parse(from.pop())
    save()
    draw()
  }

  function applyShading(m, o) {
    m.material.wireframe = shadeMode === 'wire' || !!o.wire
    if (shadeMode === 'xray') {
      m.material.transparent = true
      m.material.opacity = 0.38
    } else {
      m.material.opacity = o.opacity ?? 1
      m.material.transparent = (o.opacity ?? 1) < 1
    }
    m.material.needsUpdate = true
  }

  function updateStats() {
    let verts = 0, tris = 0
    for (const m of group.children) {
      const g = m.geometry
      verts += g.attributes.position?.count || 0
      tris += g.index ? g.index.count / 3 : (g.attributes.position?.count || 0) / 3
    }
    $('#stats').textContent = `${scene.length} objek • ${verts.toLocaleString('id-ID')} verts • ${Math.round(tris).toLocaleString('id-ID')} tris`
  }

  let captureTimer, cameraSerial=null, lastShot=''
  const spawns=[]
  async function capture(manual=false){
    clearTimeout(captureTimer)
    await pending
    if(failed||dirty||drag||spawns.length||!view.clientWidth){if(manual)msg('Periksa penyimpanan dan posisi layar.');return false}
    const helper=gizmo.getHelper(), was=helper.visible
    try{
      helper.visible=false
      renderer.render(world,camera)
      const frame=document.createElement('canvas'), factor=Math.min(1,900/canvas.width,640/canvas.height)
      frame.width=Math.max(1,Math.round(canvas.width*factor));frame.height=Math.max(1,Math.round(canvas.height*factor))
      const ctx=frame.getContext('2d');ctx.fillStyle=blender?'#393939':darkSky?'#171b29':'#a4c6f2';ctx.fillRect(0,0,frame.width,frame.height);ctx.drawImage(canvas,0,0,frame.width,frame.height)
      helper.visible=was
      const jpeg=frame.toDataURL('image/jpeg',.78).split(',')[1]
      const shot=rev+':'+cameraSerial+':'+jpeg
      if(manual||shot!==lastShot){await api('project/save',{id:project.id,rev,jpeg,camera:cameraSerial});lastShot=shot}
      if(manual)msg('Proyek dan pratinjau tersimpan')
      return true
    }catch(e){if(manual)msg('Pratinjau: '+e.message);return false}finally{helper.visible=was}
  }
  function schedulePreview(){clearTimeout(captureTimer);captureTimer=setTimeout(()=>capture(),1200)}
  $('#saveProject').onclick=()=>{save();capture(true)}
  $('#allProjects').onclick=async()=>{await capture();if(!dirty&&!failed)location.assign('/')}
  const effects=new T.Group()
  world.add(effects)
  const dot=document.createElement('canvas');dot.width=dot.height=64
  const ctxDot=dot.getContext('2d'), glow=ctxDot.createRadialGradient(32,32,0,32,32,32)
  glow.addColorStop(0,'white');glow.addColorStop(.38,'#ffffffef');glow.addColorStop(1,'#ffffff00')
  ctxDot.fillStyle=glow;ctxDot.fillRect(0,0,64,64)
  const sprite=new T.CanvasTexture(dot)
  function resetEffects(){
    for(const obj of effects.children){obj.geometry.dispose();obj.material.dispose()}
    effects.clear()
    scene.forEach((item,index)=>{
      const f=item.fx;if(!f||item.visible===false)return
      const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(f.count*3),3))
      const custom=f.type==='Kustom'
      if(custom)g.setAttribute('color',new T.BufferAttribute(new Float32Array(f.count*3),3))
      const mat=new T.PointsMaterial({map:sprite,color:custom?0xffffff:f.color,vertexColors:custom,size:.11*f.size*(custom?1.8:1),transparent:true,opacity:.91,depthWrite:false,blending:(custom&&f.glow)||['Api','Aura','Portal','Percikan','Petir','Galaksi','KembangApi','Meteor'].includes(f.type)?T.AdditiveBlending:T.NormalBlending})
      mat.toneMapped=false
      const cloud=new T.Points(g,mat);cloud.frustumCulled=false;cloud.userData={f,index};effects.add(cloud)
    })
    tickEffects(performance.now()*.001)
  }
  function tickCustom(f,t,pos,col){
    const d={...customDefaults,...f}, c1=new T.Color(d.color), c2=new T.Color(d.color2), c=new T.Color()
    const rnd=(i,k)=>{const n=Math.sin(i*12.9898+k*78.233)*43758.5453;return n-Math.floor(n)}
    for(let i=0;i<d.count;i++){
      const u=(rnd(i,1)+t/d.life)%1, age=u*d.life, a=rnd(i,2)*Math.PI*2
      const tilt=rnd(i,3)*d.spread*Math.PI, side=Math.sin(tilt)*d.power
      let x=0,y=0,z=0
      if(d.shape==='cincin'){x=Math.cos(a);z=Math.sin(a)}
      else if(d.shape==='kotak'){x=rnd(i,4)*2-1;z=rnd(i,5)*2-1}
      else if(d.shape==='bola'){const h=rnd(i,4)*2-1,r=Math.sqrt(1-h*h);x=Math.cos(a)*r;y=h;z=Math.sin(a)*r}
      pos.setXYZ(i,
        x+Math.cos(a)*side*age+Math.sin(t*3+i)*d.turbulence*u,
        y+Math.cos(tilt)*d.power*age-d.gravity*age*age/2,
        z+Math.sin(a)*side*age+Math.cos(t*2.3+i*1.7)*d.turbulence*u)
      c.copy(c1).lerp(c2,u)
      if(d.glow)c.multiplyScalar(1-u*u)
      col.setXYZ(i,c.r,c.g,c.b)
    }
    col.needsUpdate=true
    pos.needsUpdate=true
  }
  function tickEffects(time){
    for(const cloud of effects.children){
      const {f,index}=cloud.userData,mesh=group.children[index];if(!mesh)continue
      cloud.position.copy(mesh.position);cloud.scale.setScalar(f.size)
      // jendela waktu efek di timeline; saat animasi berhenti selalu tampil
      cloud.visible=!animPlaying||(animTime>=(f.start||0)&&(!f.duration||animTime<(f.start||0)+f.duration))
      const t=time*f.speed, pos=cloud.geometry.attributes.position
      if(f.type==='Kustom'){ tickCustom(f,t,pos,cloud.geometry.attributes.color); continue }
      for(let i=0;i<f.count;i++){
        const u=(i*.618034+t*.56)%1, a=i*2.39996+t, r=.35+.65*((i*.731)%1),x=Math.cos(a),z=Math.sin(a)
        switch(f.type){
          case 'Tornado':pos.setXYZ(i,Math.cos(a+u*9)*u,3*u-1,Math.sin(a+u*9)*u);break
          case 'Galaksi':{
            const theta=t+(i%3)*2.0944+4*r+.16*x
            pos.setXYZ(i,2*r*Math.cos(theta),.15*z,2*r*Math.sin(theta));break
          }
          case 'Petir':{
            const q=i/f.count,phase=Math.floor(t*9)
            pos.setXYZ(i,.28*Math.sin(15*q+phase)+.11*Math.sin(62*q+phase)+.04*x,3*q-1,.06*z);break
          }
          case 'Gelembung':pos.setXYZ(i,.8*Math.cos(i*5)+.18*x,2.8*u-.5,.8*Math.sin(i*5)+.18*z);break
          case 'KembangApi':{
            const q=t%1,k=2.2*q*r,b=i*3.71
            pos.setXYZ(i,k*Math.cos(i)*Math.sin(b),1.5+k*Math.cos(b)-q*q,k*Math.sin(i)*Math.sin(b));break
          }
          case 'DNA':{
            const q=i/f.count,b=q*12+t*2+(i%2)*Math.PI
            pos.setXYZ(i,.63*Math.cos(b),q*3-1.5,.63*Math.sin(b));break
          }
          case 'Ombak':{
            const w=Math.ceil(Math.sqrt(f.count)),px=3*((i%w)/w-.5),pz=3*(Math.floor(i/w)/w-.5)
            pos.setXYZ(i,px,.35*Math.sin(4*px+3*t+pz),pz);break
          }
          case 'Meteor':{
            const q=i/f.count,b=(t%1)*4-2-1.5*q
            pos.setXYZ(i,b+.15*x*q,-b+.15*z*q,.23*q*Math.sin(i));break
          }
          case 'Api':pos.setXYZ(i,r*x*(1-u)*.6,u*2,r*z*(1-u)*.6);break
          case 'Portal':pos.setXYZ(i,x*(1+.15*r),z*(1+.15*r),.1*Math.sin(6*a+t));break
          case 'Salju':pos.setXYZ(i,2*Math.cos(i*9)+x*.17,3-4*u,2*Math.sin(i*43));break
          case 'Hujan':pos.setXYZ(i,Math.cos(i)*2-u,3-4*((3*u)%1),Math.sin(21*i)*2);break
          case 'Percikan':pos.setXYZ(i,Math.cos(i)*u*r*2,u*(4*r-4*u),Math.sin(i)*u*r*2);break
          case 'Aura':pos.setXYZ(i,x,2*u-1,z);break
          case 'Bintang':pos.setXYZ(i,x*Math.sin(i)*r*2,Math.cos(i)*r*2,z*Math.sin(i)*r*2);break
          default:pos.setXYZ(i,x*r*2,Math.sin(2*a+i)*.9+.5,Math.cos(i+t*.6)*r*2)
        }
      }
      pos.needsUpdate=true
    }
  }
  function aimCamera(c){
    if(!c)return
    cameraSerial=c.serial
    camera.fov=c.fov;camera.updateProjectionMatrix()
    if(gridOn!==c.grid)toggleGrid()
    if(darkSky!==c.dark)toggleSky()
    if(c.position){camera.position.fromArray(c.position);orbit.target.fromArray(c.target)}else{
      const box=new T.Box3().setFromObject(group.children[c.index]||group)
      for(const cloud of effects.children){
        if(c.index!==undefined && cloud.userData.index!==c.index)continue
        cloud.geometry.computeBoundingBox();box.expandByObject(cloud)
      }
      const ball=box.getBoundingSphere(new T.Sphere())
      const axis={depan:[0,0,1],belakang:[0,0,-1],kanan:[1,0,0],kiri:[-1,0,0],atas:[0,1,.001],isometrik:[1,.85,1],rendah:[1,.08,1.3]}[c.angle]
      const half=Math.atan(Math.tan(c.fov*Math.PI/360)*Math.min(1,camera.aspect))
      orbit.target.copy(ball.center);camera.position.copy(ball.center).addScaledVector(new T.Vector3(...axis).normalize(),Math.max(.5,ball.radius)*c.padding/Math.sin(half))
    }
    orbit.update();schedulePreview();msg('Kamera MCP diterapkan')
  }
  function draw() {
    schedulePreview()
    gizmo.detach()
    for (const m of group.children) {
      m.geometry.dispose()
      m.material.dispose()
    }
    group.clear()
    scene.forEach(o => {
      const m = mesh(o)
      if (o.geo && o.kind === 'Kubus') {
        const q = new Int16Array(Uint8Array.from(atob(o.geo), c => c.charCodeAt(0)).buffer)
        const g = new T.BufferGeometry()
        g.setAttribute('position', new T.BufferAttribute(Float32Array.from(q, v => v / 16000), 3))
        g.computeVertexNormals()
        // UV datar dari depan supaya tekstur gambar tetap bisa dipakai
        g.setAttribute('uv', new T.BufferAttribute(Float32Array.from({ length: q.length / 3 * 2 }, (_, i) => q[Math.floor(i / 2) * 3 + i % 2] / 32000 + 0.5), 2))
        m.geometry.dispose()
        m.geometry = g
      }
      if (o.map) {
        const tex = new T.TextureLoader().load(o.map, () => { m.material.needsUpdate = true })
        tex.colorSpace = T.SRGBColorSpace
        tex.anisotropy = renderer.capabilities.getMaxAnisotropy()
        m.material.map = tex
      }
      if (o.uv && m.material.map) {
        // tekstur bawaan dipakai bersama, jadi disalin dulu
        if (!o.map) m.material.map = m.material.map.clone()
        const tex = m.material.map
        tex.wrapS = tex.wrapT = T.RepeatWrapping
        tex.repeat.set(o.uv.repeat, o.uv.repeat)
        tex.offset.set(o.uv.x, o.uv.y)
        tex.center.set(0.5, 0.5)
        tex.rotation = T.MathUtils.degToRad(o.uv.angle)
        if (!o.map) tex.needsUpdate = true
      }
      applyShading(m, o)
      group.add(m)
    })
    applyRig()
    resetEffects()
    updateStats()
    select(scene.length ? Math.min(Math.max(0, selected), scene.length - 1) : -1)
    renderTimeline()
  }

  function setTool(mode) {
    toolMode = mode
    if (mode === 'select') {
      gizmo.detach()
    } else {
      gizmo.setMode(mode)
      if (selected >= 0 && group.children[selected] && !scene[selected]?.locked) {
        gizmo.attach(group.children[selected])
      }
    }
    renderLeftBar()
    renderRibbon()
  }

  function addObjects(...items) {
    if (items.length + scene.length > 500) return msg('Maksimal 500 objek di workspace')
    selected = scene.length
    scene.push(...items)
    if (modal.open) modal.close()
    commit()
  }

  function deleteObject(idx = selected) {
    if (idx < 0 || idx >= scene.length) return
    scene.splice(idx, 1)
    selected = Math.min(idx, scene.length - 1)
    commit()
  }

  function duplicateObject(idx = selected) {
    if (idx < 0 || idx >= scene.length) return
    const copy = JSON.parse(JSON.stringify(scene[idx]))
    copy.name = (copy.name + ' Copy').slice(0, 60)
    copy.p[0] += 1.2
    addObjects(copy)
  }

  function focusCamera(all = false) {
    const box = new T.Box3()
    if (all || selected < 0 || !group.children[selected]) {
      box.setFromObject(group)
    } else {
      box.setFromObject(group.children[selected])
    }
    if (box.isEmpty()) return home()
    const center = box.getCenter(new T.Vector3())
    const size = box.getSize(new T.Vector3()).length()
    const dist = Math.max(3, size * 1.45)
    orbit.target.copy(center)
    camera.position.copy(center).add(new T.Vector3(dist * 0.65, dist * 0.5, dist * 0.85))
    orbit.update()
  }

  function setCameraView(which) {
    const t = orbit.target.clone()
    const d = Math.max(4, camera.position.distanceTo(t))
    if (which === 'front') camera.position.set(t.x, t.y, t.z + d)
    else if (which === 'right') camera.position.set(t.x + d, t.y, t.z)
    else if (which === 'top') camera.position.set(t.x, t.y + d, t.z + 0.01)
    else if (which === 'focus') return focusCamera(false)
    else if (which === 'all') return focusCamera(true)
    orbit.update()
  }

  // ---------- WORKSPACE EXPLORER ----------
  function renderWorkspace() {
    wsTitle.textContent = `Workspace (${scene.length})`
    const q = wsSearch.value.trim().toLowerCase()
    wsList.replaceChildren()
    if (!scene.length) {
      wsList.innerHTML = '<div style="padding:14px;color:var(--muted);font-size:12px;text-align:center">Workspace kosong. Klik <strong>+ Objek</strong> untuk menambah bentuk.</div>'
      return
    }
    scene.forEach((o, i) => {
      if (q && !o.name.toLowerCase().includes(q) && !o.kind.toLowerCase().includes(q)) return
      const row = document.createElement('div')
      row.className = 'ws-item' + (i === selected ? ' active' : '')
      row.innerHTML = `
        <span class="ws-dot" style="background:${esc(o.color)}"></span>
        <span class="ws-name">${esc(o.name)}</span>
        <span class="ws-kind">${esc(o.kind)}</span>
        <button class="ws-act" data-act="vis" title="${o.visible === false ? 'Tampilkan' : 'Sembunyikan'}">${svg(o.visible === false ? 'eyeOff' : 'eye', 13)}</button>
        <button class="ws-act" data-act="lock" title="${o.locked ? 'Buka kunci' : 'Kunci'}">${svg(o.locked ? 'lock' : 'unlock', 13)}</button>
        <button class="ws-act del" data-act="del" title="Hapus">${svg('trash', 13)}</button>
      `
      row.onclick = e => {
        const b = e.target.closest('[data-act]')
        if (b) {
          e.stopPropagation()
          if (b.dataset.act === 'vis') { o.visible = o.visible === false; commit() }
          else if (b.dataset.act === 'lock') { o.locked = !o.locked; commit() }
          else if (b.dataset.act === 'del') deleteObject(i)
          return
        }
        select(i)
      }
      wsList.append(row)
    })
  }
  wsSearch.oninput = renderWorkspace

  // ---------- PROPERTIES PANEL ----------
  function renderProperties() {
    propBody.replaceChildren()
    const o = scene[selected]
    propSub.textContent = o ? o.kind : ''
    if (!o) {
      propBody.innerHTML = '<div style="padding:14px 4px;color:var(--muted);font-size:12.5px">Pilih objek di Workspace atau klik langsung di viewport 3D untuk mengedit properti.</div>'
      return
    }
    const m = group.children[selected]

    if (propTab === 'object') {
      // Name + Shape Changer
      const g1 = document.createElement('div')
      g1.style.display = 'flex'
      g1.style.flexDirection = 'column'
      g1.style.gap = '7px'
      g1.innerHTML = `
        <div class="prop-row"><label>Nama</label><input class="prop-input" id="pName" maxlength="60" value="${esc(o.name)}"></div>
        <div class="prop-row"><label>Bentuk</label><button class="shape-trigger" id="pShapeBtn"><span>${esc(o.kind)}</span><small>Ubah (${shapes.size})</small></button></div>
      `
      propBody.append(g1)
      g1.querySelector('#pName').onchange = e => { o.name = e.target.value.trim() || o.kind; commit() }
      g1.querySelector('#pShapeBtn').onclick = () => openShapeLibrary(kind => { o.kind = kind; commit() }, `Ubah bentuk "${o.name}"`)

      // Compute natural geometry size for Size XYZ editing
      m.geometry.computeBoundingBox()
      const bb = m.geometry.boundingBox
      const baseSize = bb ? [
        Math.max(0.001, bb.max.x - bb.min.x),
        Math.max(0.001, bb.max.y - bb.min.y),
        Math.max(0.001, bb.max.z - bb.min.z),
      ] : [1, 1, 1]

      const addVecRow = (label, vals, onChange, step = 0.1) => {
        const wrap = document.createElement('div')
        wrap.className = 'prop-row'
        wrap.innerHTML = `<label>${label}</label><div class="vec3">
          <div class="vec-box x"><i></i><input type="number" step="${step}" value="${+vals[0].toFixed(3)}"></div>
          <div class="vec-box y"><i></i><input type="number" step="${step}" value="${+vals[1].toFixed(3)}"></div>
          <div class="vec-box z"><i></i><input type="number" step="${step}" value="${+vals[2].toFixed(3)}"></div>
        </div>`
        const inputs = wrap.querySelectorAll('input')
        inputs.forEach((inp, j) => {
          inp.onchange = () => {
            const v = parseFloat(inp.value)
            if (!Number.isFinite(v)) return
            onChange(j, v)
          }
        })
        propBody.append(wrap)
      }

      const secT = document.createElement('div')
      secT.className = 'prop-sec'
      secT.textContent = 'Transform'
      propBody.append(secT)

      addVecRow('Posisi', o.p, (j, v) => { o.p[j] = Math.max(-10000, Math.min(10000, v)); commit() }, 0.1)
      addVecRow('Rotasi °', o.r.map(x => (x * 180) / Math.PI), (j, v) => { o.r[j] = (v * Math.PI) / 180; commit() }, 5)
      addVecRow('Skala', o.s, (j, v) => { o.s[j] = Math.max(0.01, Math.min(1000, v)); commit() }, 0.1)
      addVecRow('Ukuran', [o.s[0] * baseSize[0], o.s[1] * baseSize[1], o.s[2] * baseSize[2]], (j, v) => {
        o.s[j] = Math.max(0.01, Math.min(1000, v / baseSize[j]))
        commit()
      }, 0.1)

      const secS = document.createElement('div')
      secS.className = 'prop-sec'
      secS.textContent = 'Permukaan & Aksi'
      propBody.append(secS)

      const surf = document.createElement('div')
      surf.className = 'btn-pair'
      surf.innerHTML = `
        <button class="prop-btn ${!o.flat ? 'active' : ''}" id="pSmooth">Shade Smooth</button>
        <button class="prop-btn ${o.flat ? 'active' : ''}" id="pFlat">Shade Flat</button>
        <button class="prop-btn ${o.wire ? 'active' : ''}" id="pWire">Wireframe</button>
        <button class="prop-btn" id="pReset">Reset Transform</button>
        <button class="prop-btn" id="pDup">Duplikat</button>
        <button class="prop-btn danger" id="pDel">Hapus Objek</button>
      `
      propBody.append(surf)
      surf.querySelector('#pSmooth').onclick = () => { o.flat = false; commit() }
      surf.querySelector('#pFlat').onclick = () => { o.flat = true; commit() }
      surf.querySelector('#pWire').onclick = () => { o.wire = !o.wire; commit() }
      surf.querySelector('#pReset').onclick = () => { o.p = [0, 1, 0]; o.r = [0, 0, 0]; o.s = [1, 1, 1]; commit() }
      surf.querySelector('#pDup').onclick = () => duplicateObject(selected)
      surf.querySelector('#pDel').onclick = () => deleteObject(selected)
    } else if (propTab === 'material') {
      const box = document.createElement('div')
      box.style.display = 'flex'
      box.style.flexDirection = 'column'
      box.style.gap = '8px'
      const groups = ['Semua', ...new Set(colors.map(c => c.group))]
      box.innerHTML = `
        <div class="prop-sec">Tekstur permukaan</div>
        <div class="finish-grid"></div>
        <div class="prop-sec">Warna (${colors.length.toLocaleString('id-ID')} palet + bebas)</div>
        <div class="color-head">
          <input type="color" id="mColor" value="${esc(o.color)}">
          <input type="text" id="mHex" value="${esc(o.color)}" maxlength="7">
        </div>
        <div style="display:flex;gap:4px">
          <input class="prop-input" id="cSearch" placeholder="Cari warna (merah, emas, neon…)" value="${esc(colorQuery)}">
          <select class="prop-select" id="cGroup" style="width:105px">${groups.map(g => `<option ${g === colorGroup ? 'selected' : ''}>${esc(g)}</option>`).join('')}</select>
        </div>
        <div class="swatch-grid" id="swGrid"></div>
        <div class="prop-sec">Material PBR</div>
        <div class="prop-row"><label>Logam</label><div class="range-row"><input type="range" id="mMetal" min="0" max="1" step="0.01" value="${o.metal ?? 0.08}"><span>${Math.round((o.metal ?? 0.08) * 100)}%</span></div></div>
        <div class="prop-row"><label>Kasar</label><div class="range-row"><input type="range" id="mRough" min="0" max="1" step="0.01" value="${o.rough ?? 0.55}"><span>${Math.round((o.rough ?? 0.55) * 100)}%</span></div></div>
        <div class="prop-row"><label>Opasitas</label><div class="range-row"><input type="range" id="mOpac" min="0.05" max="1" step="0.01" value="${o.opacity ?? 1}"><span>${Math.round((o.opacity ?? 1) * 100)}%</span></div></div>
        <div class="prop-row"><label>Emissive</label><div class="color-head"><input type="color" id="mEm" value="${esc(o.emissive || '#000000')}"><input type="range" id="mEmInt" min="0" max="3" step="0.05" value="${o.emissiveIntensity ?? 0}" style="flex:1;accent-color:var(--accent)"></div></div>
      `
      propBody.append(box)

      for(const name of finishes){
        const btn=document.createElement('button'),canvas=document.createElement('canvas')
        canvas.width=96;canvas.height=56
        const ctx=canvas.getContext('2d'), pattern=finishMap(name)
        ctx.fillStyle=o.color;ctx.fillRect(0,0,96,56)
        if(pattern){ctx.globalCompositeOperation='multiply';ctx.drawImage(pattern.image,0,0,96,96)}
        btn.append(canvas,name);btn.setAttribute('aria-pressed',name===(o.texture||'Polos'))
        btn.onclick=()=>{if(o.texture!==name){o.texture=name;commit()}}
        box.querySelector('.finish-grid').append(btn)
      }
      const mColor = box.querySelector('#mColor'), mHex = box.querySelector('#mHex')
      mColor.oninput = () => { mHex.value = mColor.value; m.material.color.set(mColor.value) }
      mColor.onchange = () => { o.color = mColor.value; commit() }
      mHex.onchange = () => {
        if (/^#[0-9a-f]{6}$/i.test(mHex.value.trim())) {
          o.color = mHex.value.trim().toLowerCase()
          commit()
        }
      }

      const swGrid = box.querySelector('#swGrid')
      const renderSwatches = () => {
        const ql = colorQuery.toLowerCase()
        const list = colors.filter(c => (colorGroup === 'Semua' || c.group === colorGroup) && (!ql || c.name.toLowerCase().includes(ql) || c.hex.includes(ql)))
        swGrid.replaceChildren()
        list.forEach(c => {
          const b = document.createElement('button')
          b.className = 'swatch' + (c.hex === o.color.toLowerCase() ? ' active' : '')
          b.style.background = c.hex
          b.title = `${c.name} (${c.hex})`
          b.onclick = () => { o.color = c.hex; commit() }
          swGrid.append(b)
        })
      }
      renderSwatches()
      box.querySelector('#cSearch').oninput = e => { colorQuery = e.target.value; renderSwatches() }
      box.querySelector('#cGroup').onchange = e => { colorGroup = e.target.value; renderSwatches() }

      const bindRange = (id, key) => {
        const el = box.querySelector(id)
        const span = el.nextElementSibling
        el.oninput = () => {
          const v = +el.value
          if (span) span.textContent = Math.round(v * 100) + '%'
          if (key === 'metal') m.material.metalness = v
          else if (key === 'rough') m.material.roughness = v
          else if (key === 'opacity') { m.material.opacity = v; m.material.transparent = v < 1 }
          else if (key === 'emissiveIntensity') m.material.emissiveIntensity = v
        }
        el.onchange = () => { o[key] = +el.value; commit() }
      }
      bindRange('#mMetal', 'metal')
      bindRange('#mRough', 'rough')
      bindRange('#mOpac', 'opacity')
      bindRange('#mEmInt', 'emissiveIntensity')
      box.querySelector('#mEm').onchange = e => { o.emissive = e.target.value; commit() }
    } else if (propTab === 'anim') {
      if (!o.anim) o.anim = { type: 'none', speed: 1, amp: 0.5, axis: 'y', easing: 'sine', keys: [] }
      const an = o.anim
      const box = document.createElement('div')
      box.style.display = 'flex'
      box.style.flexDirection = 'column'
      box.style.gap = '9px'
      box.innerHTML = `
        <div class="prop-row"><label>Mode</label>
          <select class="prop-select" id="aType">
            <option value="none" ${an.type === 'none' ? 'selected' : ''}>Tidak ada</option>
            <option value="spin" ${an.type === 'spin' ? 'selected' : ''}>Putar (Spin)</option>
            <option value="float" ${an.type === 'float' ? 'selected' : ''}>Melayang (Float)</option>
            <option value="bounce" ${an.type === 'bounce' ? 'selected' : ''}>Memantul (Bounce)</option>
            <option value="pulse" ${an.type === 'pulse' ? 'selected' : ''}>Denyut (Pulse)</option>
            <option value="sway" ${an.type === 'sway' ? 'selected' : ''}>Ayun (Sway)</option>
            <option value="orbit" ${an.type === 'orbit' ? 'selected' : ''}>Orbit</option>
            <option value="keyframes" ${an.type === 'keyframes' ? 'selected' : ''}>Timeline Keyframes (${an.keys?.length || 0})</option>
          </select>
        </div>
        <div class="prop-row"><label>Sumbu</label>
          <select class="prop-select" id="aAxis">
            <option value="x" ${an.axis === 'x' ? 'selected' : ''}>X</option>
            <option value="y" ${an.axis === 'y' ? 'selected' : ''}>Y</option>
            <option value="z" ${an.axis === 'z' ? 'selected' : ''}>Z</option>
          </select>
        </div>
        <div class="prop-row"><label>Easing</label>
          <select class="prop-select" id="aEase">
            <option value="sine" ${an.easing === 'sine' ? 'selected' : ''}>Sine</option>
            <option value="linear" ${an.easing === 'linear' ? 'selected' : ''}>Linear</option>
            <option value="easeInOut" ${an.easing === 'easeInOut' ? 'selected' : ''}>Ease In-Out</option>
            <option value="bounce" ${an.easing === 'bounce' ? 'selected' : ''}>Bounce</option>
          </select>
        </div>
        <div class="prop-row"><label>Cepat</label><div class="range-row"><input type="range" id="aSpeed" min="0.1" max="8" step="0.1" value="${an.speed ?? 1}"><span>${(an.speed ?? 1).toFixed(1)}x</span></div></div>
        <div class="prop-row"><label>Jarak</label><div class="range-row"><input type="range" id="aAmp" min="0.05" max="4" step="0.05" value="${an.amp ?? 0.5}"><span>${(an.amp ?? 0.5).toFixed(2)}</span></div></div>
        <div class="btn-pair">
          <button class="prop-btn active" id="aPlayBtn">${animPlaying ? 'Jeda Animasi' : 'Putar Animasi'}</button>
          <button class="prop-btn" id="aAddKey">+ Keyframe (${animTime.toFixed(2)}s)</button>
          <button class="prop-btn" id="aOpenTl">Buka Timeline</button>
          <button class="prop-btn danger" id="aClear">Hapus Animasi</button>
        </div>
      `
      propBody.append(box)
      box.querySelector('#aType').onchange = e => { an.type = e.target.value; commit() }
      box.querySelector('#aAxis').onchange = e => { an.axis = e.target.value; commit() }
      box.querySelector('#aEase').onchange = e => { an.easing = e.target.value; commit() }
      box.querySelector('#aSpeed').onchange = e => { an.speed = +e.target.value; commit() }
      box.querySelector('#aAmp').onchange = e => { an.amp = +e.target.value; commit() }
      box.querySelector('#aPlayBtn').onclick = () => togglePlay()
      box.querySelector('#aAddKey').onclick = () => addKeyframeAt(selected, animTime)
      box.querySelector('#aOpenTl').onclick = () => setActiveTab('animate')
      box.querySelector('#aClear').onclick = () => { o.anim = { type: 'none', speed: 1, amp: 0.5, axis: 'y', easing: 'sine', keys: [] }; commit() }
    }
  }

  $('#propTabs').querySelectorAll('[data-ptab]').forEach(b => {
    b.onclick = () => {
      propTab = b.dataset.ptab
      $('#propTabs').querySelectorAll('[data-ptab]').forEach(x => x.classList.toggle('active', x === b))
      renderProperties()
    }
  })

  function select(i) {
    selected = i
    if(activeTab==='vfx')renderRibbon()
    if (i >= 0 && group.children[i] && toolMode !== 'select' && !scene[i]?.locked) {
      gizmo.attach(group.children[i])
    } else {
      gizmo.detach()
    }
    renderWorkspace()
    renderProperties()
    renderTimeline()
  }

  // ---------- ANIMATION TIMELINE ----------
  function addKeyframeAt(idx, t) {
    if (idx < 0 || !scene[idx]) return
    const o = scene[idx]
    if (!o.anim) o.anim = { type: 'keyframes', speed: 1, amp: 0.5, axis: 'y', easing: 'sine', keys: [] }
    o.anim.type = 'keyframes'
    const time = Math.round(t * 20) / 20
    o.anim.keys = (o.anim.keys || []).filter(k => Math.abs(k.t - time) > 0.02)
    o.anim.keys.push({ t: time, p: [...o.p], r: [...o.r], s: [...o.s] })
    o.anim.keys.sort((a, b) => a.t - b.t)
    commit()
  }

  function delKeyframeAt(idx, t) {
    if (idx < 0 || !scene[idx]?.anim?.keys) return
    scene[idx].anim.keys = scene[idx].anim.keys.filter(k => Math.abs(k.t - t) > 0.06)
    commit()
  }

  function renderTimeline() {
    tlReadout.textContent = `${animTime.toFixed(2)} / ${animDuration.toFixed(2)} s`
    renderAudioTrack()
    $('#tlPlay').innerHTML = `${svg(animPlaying ? 'pause' : 'play', 13)} ${animPlaying ? 'Jeda' : 'Putar'}`
    $('#tlPlay').classList.toggle('active', animPlaying)
    if (timelineEl.hidden) return
    tlTracks.replaceChildren()
    const pct = Math.min(100, Math.max(0, (animTime / animDuration) * 100))
    scene.forEach((o, i) => {
      const row = document.createElement('div')
      row.className = 'tl-row' + (i === selected ? ' active' : '')
      row.innerHTML = `<div class="tl-label">${esc(o.name)}</div><div class="tl-lane"></div>`
      const lane = row.querySelector('.tl-lane')
      ;(o.anim?.keys || []).forEach(k => {
        const kp = Math.min(100, Math.max(0, (k.t / animDuration) * 100))
        const d = document.createElement('div')
        d.className = 'tl-key'
        d.style.left = kp + '%'
        d.title = `Keyframe ${k.t.toFixed(2)}s`
        lane.append(d)
      })
      const ph = document.createElement('div')
      ph.className = 'tl-playhead'
      ph.style.left = pct + '%'
      lane.append(ph)
      lane.onclick = e => {
        const r = lane.getBoundingClientRect()
        animTime = Math.max(0, Math.min(animDuration, ((e.clientX - r.left) / r.width) * animDuration))
        select(i)
        applyAnimationAt(animTime)
      }
      row.querySelector('.tl-label').onclick = () => select(i)
      tlTracks.append(row)
    })
  }

  // Hierarki: world = koreksi_induk * koreksi_sendiri * pose. Disimpan agar gizmo bisa membaliknya.
  function applyRig() {
    const at = new Map(scene.map((o, i) => [o.rigId, i]).filter(x => x[0]))
    const mat = (p, r, s) => new T.Matrix4().compose(new T.Vector3(...p), new T.Quaternion().setFromEuler(new T.Euler(...r)), new T.Vector3(...s))
    const done = new Map()
    const delta = (i, seen = new Set()) => {
      if (done.has(i)) return done.get(i)
      seen.add(i)
      const o = scene[i], m = group.children[i], j = at.get(o.parentId)
      const out = j === undefined || seen.has(j) ? new T.Matrix4() : delta(j, seen).clone()
      if (o.bind && m) {
        const b = o.bind, pv = o.pivot || b.p, s = o.bone ? b.s : m.scale.toArray()
        const pos = m.position.toArray().map((v, k) => pv[k] + v - b.p[k])
        out.multiply(mat(pos, m.rotation.toArray().slice(0, 3), s))
          .multiply(mat([0, 0, 0], b.r, b.s).invert())
          .multiply(new T.Matrix4().makeTranslation(-pv[0], -pv[1], -pv[2]))
      }
      done.set(i, out)
      return out
    }
    const world = scene.map((o, i) => {
      const m = group.children[i]
      if (!m || (!o.parentId && !o.bind) || (drag && i === selected)) return null
      const d = delta(i)
      m.updateMatrix()
      return [m, o.bind ? d.clone().multiply(mat(o.bind.p, o.bind.r, o.bind.s)) : d.clone().multiply(m.matrix), m.matrix.clone()]
    })
    for (const x of world) {
      if (!x) continue
      const [m, w, pose] = x
      m.userData.rig = w.clone().multiply(pose.invert())
      w.decompose(m.position, m.quaternion, m.scale)
    }
  }

  function applyAnimationAt(t) {
    scene.forEach((o, i) => {
      const m = group.children[i]
      if (!m) return
      const an = o.anim
      if (!an || an.type === 'none') {
        if (!drag || i !== selected) {
          m.position.fromArray(o.p)
          m.rotation.fromArray(o.r)
          m.scale.fromArray(o.s)
        }
        return
      }
      const sp = an.speed ?? 1, amp = an.amp ?? 0.5, ax = an.axis === 'x' ? 0 : an.axis === 'z' ? 2 : 1
      if (an.type === 'keyframes' && an.keys?.length) {
        const ks = an.keys
        if (ks.length === 1 || t <= ks[0].t) {
          m.position.fromArray(ks[0].p || o.p)
          m.rotation.fromArray(ks[0].r || o.r)
          m.scale.fromArray(ks[0].s || o.s)
        } else if (t >= ks[ks.length - 1].t) {
          const last = ks[ks.length - 1]
          m.position.fromArray(last.p || o.p)
          m.rotation.fromArray(last.r || o.r)
          m.scale.fromArray(last.s || o.s)
        } else {
          for (let j = 0; j < ks.length - 1; j++) {
            if (t >= ks[j].t && t <= ks[j + 1].t) {
              const u = easeVal((t - ks[j].t) / Math.max(0.0001, ks[j + 1].t - ks[j].t), an.easing || 'sine')
              m.position.fromArray(lerp3(ks[j].p || o.p, ks[j + 1].p || o.p, u))
              m.rotation.fromArray(lerp3(ks[j].r || o.r, ks[j + 1].r || o.r, u))
              m.scale.fromArray(lerp3(ks[j].s || o.s, ks[j + 1].s || o.s, u))
              break
            }
          }
        }
      } else if (an.type === 'spin') {
        const r = [...o.r]; r[ax] += t * sp * 2.2
        m.position.fromArray(o.p); m.rotation.fromArray(r); m.scale.fromArray(o.s)
      } else if (an.type === 'float') {
        const p = [...o.p]; p[1] += Math.sin(t * sp * 3) * amp
        m.position.fromArray(p); m.rotation.fromArray(o.r); m.scale.fromArray(o.s)
      } else if (an.type === 'bounce') {
        const p = [...o.p]; p[1] += Math.abs(Math.sin(t * sp * 3.5)) * amp * 1.4
        m.position.fromArray(p); m.rotation.fromArray(o.r); m.scale.fromArray(o.s)
      } else if (an.type === 'pulse') {
        const f = 1 + Math.sin(t * sp * 4) * amp * 0.35
        m.position.fromArray(o.p); m.rotation.fromArray(o.r); m.scale.set(o.s[0] * f, o.s[1] * f, o.s[2] * f)
      } else if (an.type === 'sway') {
        const r = [...o.r]; r[ax] += Math.sin(t * sp * 3) * amp
        m.position.fromArray(o.p); m.rotation.fromArray(r); m.scale.fromArray(o.s)
      } else if (an.type === 'orbit') {
        const a = t * sp * 1.8
        m.position.set(o.p[0] + Math.cos(a) * amp * 2, o.p[1], o.p[2] + Math.sin(a) * amp * 2)
        m.rotation.fromArray(o.r); m.scale.fromArray(o.s)
      }
    })
    applyRig()
  }

  function togglePlay() {
    animPlaying = !animPlaying
    if (animPlaying) rec.sound(animTime); else rec.stopSound()
    lastFrame = performance.now()
    if (!animPlaying) applyAnimationAt(animTime)
    renderTimeline()
    if (propTab === 'anim') renderProperties()
  }

  $('#tlPlay').onclick = togglePlay
  $('#tlAudio').onclick = () => openAudio()
  $('#tlReset').onclick = () => { animTime = 0; applyAnimationAt(0); renderTimeline() }
  $('#tlLoop').onclick = e => { animLoop = !animLoop; e.currentTarget.classList.toggle('active', animLoop) }
  $('#tlAddKey').onclick = () => addKeyframeAt(selected, animTime)
  $('#tlDelKey').onclick = () => delKeyframeAt(selected, animTime)
  $('#tlDur').onchange = e => { animDuration = Math.max(0.5, Math.min(30, +e.target.value || 2)); renderTimeline() }

  // ---------- MODALS: SHAPE LIBRARY (1.006), EXPORT, MCP HUB ----------
  function openModal(title, bodyHtml) {
    modal.innerHTML = `
      <div class="modal-hd">
        <h3>${esc(title)}</h3>
        <button class="rf-mini-btn" id="mClose">Tutup</button>
      </div>
      <div class="modal-body" id="mBody">${bodyHtml}</div>
    `
    modal.querySelector('#mClose').onclick = () => modal.close()
    modal.showModal()
    return modal.querySelector('#mBody')
  }

  function openShapeLibrary(onPick, title = `Tambah Objek (${shapes.size.toLocaleString('id-ID')} Bentuk)`) {
    const groups = ['Semua', ...new Set([...shapes.values()].map(v => v.group))]
    let curGroup = 'Semua'
    const body = openModal(title, `
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <input class="prop-input" id="sSearch" placeholder="Cari di ${shapes.size} bentuk (balok, tangga, bintang, roda gigi, kristal, simpul…)" style="flex:1;height:38px">
        ${onPick ? '' : '<button class="mcp-btn primary" id="sAvatar">+ Karakter Dummy</button>'}
      </div>
      <div class="cat-pills" id="sCats">${groups.map(g => `<button class="cat-pill ${g === 'Semua' ? 'active' : ''}" data-g="${esc(g)}">${esc(g)}</button>`).join('')}</div>
      <div class="lib-grid" id="sGrid"></div>
    `)
    const search = body.querySelector('#sSearch')
    const gridEl = body.querySelector('#sGrid')
    if (!onPick) body.querySelector('#sAvatar').onclick = () => addObjects(...avatar())

    const renderGrid = () => {
      const ql = search.value.trim().toLowerCase()
      gridEl.replaceChildren()
      let count = 0
      for (const [kind, d] of shapes) {
        if (curGroup !== 'Semua' && d.group !== curGroup) continue
        if (ql && !kind.toLowerCase().includes(ql) && !d.group.toLowerCase().includes(ql)) continue
        const b = document.createElement('button')
        b.className = 'lib-card'
        b.innerHTML = `<strong>${esc(kind)}</strong><small>${esc(d.group)}</small>`
        b.onclick = () => {
          if (onPick) { onPick(kind); modal.close() }
          else addObjects(part(kind, '#e53955', [0, 1, 0]))
        }
        gridEl.append(b)
        count++
      }
      if (!count) gridEl.innerHTML = '<div style="color:var(--muted);padding:16px">Tidak ada bentuk yang cocok.</div>'
    }

    body.querySelectorAll('[data-g]').forEach(btn => {
      btn.onclick = () => {
        curGroup = btn.dataset.g
        body.querySelectorAll('[data-g]').forEach(x => x.classList.toggle('active', x === btn))
        renderGrid()
      }
    })
    search.oninput = renderGrid
    renderGrid()
    search.focus()
  }

  const FORMATS = [['rbxm', 'Roblox Studio'], ['rbxmx', 'Roblox (XML)'], ['glb', 'Blender, Unity, web'], ['obj', 'Semua aplikasi 3D'],
    ['stl', 'Cetak 3D'], ['ply', 'Mesh berwarna'], ['blend', 'Blender asli'], ['png', 'Render gambar HD'], ['json', 'Cadangan proyek']]
  async function build(ext, stud) {
    if (ext === 'rbxm') return rbxm(toRoblox(group, scene, stud))
    if (ext === 'rbxmx') return rbxmx(toRoblox(group, scene, stud))
    if (ext === 'png') return renderImage()
    if (ext === 'json') return JSON.stringify(scene, null, 2)
    if (ext === 'blend') { await pending; if (failed) throw Error('Simpan proyek terlebih dahulu'); return api('blend', {}) }
    group.updateMatrixWorld(true)
    if (ext === 'glb') return new GLTFExporter().parseAsync(group, { binary: true })
    if (ext === 'obj') return new OBJExporter().parse(group)
    if (ext === 'stl') return new STLExporter().parse(group, { binary: true })
    return new PLYExporter().parse(group, () => {}, {})
  }
  function openExportModal() {
    const body = openModal('Download model', `
      <p role="status" class="dl-status"></p>
      <button class="dl-all" data-ext="zip"><strong>Download semua format</strong><small>Satu file ZIP berisi semuanya</small></button>
      <div class="dl-grid">${FORMATS.map(([e, d]) => `<button class="dl-card" data-ext="${e}"><strong>.${e}</strong><small>${d}</small></button>`).join('')}</div>
      <label>Skala Roblox (stud per unit) <input class="prop-input" type="number" data-stud value="3" min="0.5" max="20" step="0.5"></label>
      `)
    const status = body.querySelector('[role=status]'), buttons = [...body.querySelectorAll('[data-ext]')]
    buttons.forEach(b => b.onclick = async () => {
      const ext = b.dataset.ext, stud = +body.querySelector('[data-stud]').value || 3, missed = []
      buttons.forEach(x => x.disabled = true)
      status.textContent = 'Menyiapkan file…'
      try {
        if (!scene.length) throw Error('Proyek masih kosong.')
        let data
        if (ext === 'zip') {
          const files = []
          for (const [e] of FORMATS) {
            status.textContent = `Membuat .${e}…`
            try { files.push(['Ruhendar.' + e, new Uint8Array(await new Blob([await build(e, stud)]).arrayBuffer())]) }
            catch (err) { console.warn(e, err); missed.push('.' + e) }
          }
          data = zip(files)
        } else data = await build(ext, stud)
        const name = 'Ruhendar.' + ext, url = await unduh(name, data)
        status.innerHTML = `<a class="mcp-btn primary" href="${url}" download="${name}">Unduh ${name}</a>${missed.length ? `<br>Tidak ikut: ${missed.join(', ')}` : ''}`
      } catch (err) { status.textContent = err.message }
      buttons.forEach(x => x.disabled = false)
    })
  }

  async function openMcpHub() {
    const body = openModal('MCP AI Hub • Koneksi, Token & Aktivitas Live', '<div style="padding:20px;color:var(--muted)">Memuat data MCP…</div>')
    let showToken = false

    async function loadAndRender() {
      const r = await fetch('/mcp/status')
      if (!r.ok) {
        body.innerHTML = '<div style="color:var(--red)">Gagal memuat status MCP.</div>'
        return
      }
      const d = await r.json()
      mcpCache = d
      const tk = d.token || ''
      body.innerHTML = `
        <button class="mcp-btn pairLaunch" data-chatgpt>ChatGPT MCP · Hubungkan dengan ID</button>
        <div class="shot-strip"><img id="shotNow" alt="Kanvas 3D"><div><strong>${esc(project.name)}</strong><p>Pratinjau kanvas untuk ruhendar_screenshot</p><button class="mcp-btn" id="takeShot">Perbarui screenshot</button></div></div>
        <div class="mcp-grid">
          <div class="mcp-card">
            <h4>
              <span>Token MCP Permanen</span>
              <span class="mcp-badge">${d.toolCount.toLocaleString('id-ID')} Tools</span>
            </h4>
            <p style="margin:0;font-size:12px;color:var(--muted)">Token <strong>tidak akan pernah berubah otomatis</strong> saat halaman dibuka ulang. Hanya berubah jika kamu klik tombol <strong>New Token</strong>.</p>
            <div class="mcp-token-row">
              <input id="mcpTkOut" readonly type="${showToken ? 'text' : 'password'}" value="${esc(tk || 'Token dicabut')}">
              <button class="mcp-btn" id="mcpToggleTk">${showToken ? 'Sembunyi' : 'Lihat'}</button>
              <button class="mcp-btn" id="mcpCopyTk">Salin</button>
            </div>
            <div class="mcp-token-row">
              <input id="mcpEpOut" readonly value="${esc(d.endpoint)}">
              <button class="mcp-btn" id="mcpCopyEp">Salin URL</button>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <button class="mcp-btn primary" id="mcpNewTk">New Token (Buat Baru)</button>
              <button class="mcp-btn danger" id="mcpRevokeTk">Cabut Token</button>
              <a class="mcp-btn" href="/mcp-ui" target="_blank" style="display:inline-flex;align-items:center;text-decoration:none">Buka Halaman /mcp-ui</a>
            </div>
          </div>

          <div class="mcp-card">
            <h4>
              <span>Konfirmasi Token MCP</span>
              <span class="mcp-badge idle">Verifikasi</span>
            </h4>
            <p style="margin:0;font-size:12px;color:var(--muted)">Masukkan token MCP lalu klik <strong>Konfirmasi</strong> untuk mengecek status koneksi &amp; otorisasi.</p>
            <div class="mcp-token-row">
              <input id="mcpVerifyIn" type="password" placeholder="Tempel token MCP di sini…" value="${esc(tk)}">
              <button class="mcp-btn green" id="mcpVerifyBtn">Konfirmasi</button>
            </div>
            <div id="mcpVerifyMsg" style="font-size:12px;min-height:18px;color:var(--muted)"></div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:auto">
              <button class="mcp-btn green" id="mcpTestGpt">Simulasi lokal</button>
              <button class="mcp-btn" id="mcpReload">Muat Ulang</button>
            </div>
          </div>
        </div>

        <div class="mcp-card">
          <h4>
            <span>List Connect (AI Terhubung: ChatGPT, Claude, Cursor, dll)</span>
            <span class="mcp-badge ${d.onlineCount ? '' : 'idle'}">${d.onlineCount} online • ${d.clients.length} total</span>
          </h4>
          <div class="client-list">
            ${d.clients.length ? d.clients.map(c => `
              <div class="client-row">
                <div class="client-meta">
                  <strong>${esc(c.name)} <span class="mcp-badge ${c.online ? '' : 'idle'}">${c.online ? 'Online' : 'Idle'}</span></strong>
                  <small>${c.req_count} request • Terakhir ${fmtTime(c.last_seen)} • IP ${esc(c.ip || '-')}</small>
                </div>
                <button class="mcp-btn danger" data-disc="${esc(c.id)}">Putuskan</button>
              </div>
            `).join('') : '<div style="color:var(--muted);font-size:12.5px;padding:8px">Belum ada klien AI terhubung. Sambungkan ChatGPT/Claude ke endpoint di atas atau klik <strong>Simulasi lokal</strong>.</div>'}
          </div>
        </div>

        <div class="mcp-card">
          <h4>
            <span>Aktivitas MCP (Kirim &amp; Respon)</span>
            <button class="mcp-btn danger" id="mcpClearLogs">Bersihkan Log</button>
          </h4>
          <div class="log-list">
            ${d.logs.length ? d.logs.map(l => `
              <div class="log-item">
                <div class="log-top">
                  <div><strong>${esc(l.client_name)}</strong> <code>${esc(l.tool || l.method)}</code></div>
                  <div style="display:flex;gap:6px;align-items:center">
                    <span class="mcp-badge ${l.status === 'OK' ? '' : 'err'}">${esc(l.status)} • ${l.ms} ms</span>
                    <small style="color:var(--dim);font-family:var(--mono)">${fmtTime(l.created_at)}</small>
                  </div>
                </div>
                <div class="log-io">
                  <div><small>KIRIM (REQUEST)</small><pre>${esc(prettyJson(l.req_json))}</pre></div>
                  <div><small>RESPON (RESPONSE)</small><pre>${esc(prettyJson(l.res_json))}</pre></div>
                </div>
              </div>
            `).join('') : '<div style="color:var(--muted);font-size:12.5px;padding:8px">Belum ada aktivitas kirim/respon MCP.</div>'}
          </div>
        </div>
      `

      body.querySelector('#mcpToggleTk').onclick = () => { showToken = !showToken; loadAndRender() }
      const showShot=async()=>{
        const frame=await api('mcp/preview');const img=body.querySelector('#shotNow');if(!img)return
        img.hidden=!frame?.preview;if(!img.hidden)img.src='data:image/jpeg;base64,'+frame.preview
      }
      body.querySelector('#takeShot').onclick=async()=>{if(await capture(true))await showShot()}
      showShot()
      body.querySelector('#mcpCopyTk').onclick = async () => { if(await copyValue(tk)) msg('Token MCP disalin') }
      body.querySelector('#mcpCopyEp').onclick = async () => { if(await copyValue(d.endpoint)) msg('URL /mcp disalin') }
      body.querySelector('#mcpNewTk').onclick = async () => {
        if (!confirm('Buat token MCP baru? Token lama akan langsung berhenti bekerja.')) return
        await api('key', { action: 'new' })
        showToken = true
        await loadAndRender()
        pollMcpBadge()
      }
      body.querySelector('#mcpRevokeTk').onclick = async () => {
        if (!confirm('Cabut token MCP sekarang?')) return
        await api('key', { action: 'revoke' })
        await loadAndRender()
        pollMcpBadge()
      }
      body.querySelector('#mcpVerifyBtn').onclick = async () => {
        const msgEl = body.querySelector('#mcpVerifyMsg')
        const val = body.querySelector('#mcpVerifyIn').value
        msgEl.style.color = 'var(--muted)'
        msgEl.textContent = 'Memverifikasi…'
        const vr = await fetch('/mcp/verify', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ token: val }),
        })
        const vd = await vr.json()
        if (!vr.ok) {
          msgEl.style.color = 'var(--red)'
          msgEl.textContent = vd.error || 'Token tidak valid'
        } else {
          msgEl.style.color = 'var(--green)'
          msgEl.textContent = `Terkonfirmasi! Akun ${vd.email} • ${vd.toolCount} MCP tools aktif.`
        }
      }
      body.querySelector('#mcpTestGpt').onclick = async () => {
        await api('mcp/test', { client: 'ChatGPT' })
        await loadAndRender()
        pollMcpBadge()
      }
      body.querySelector('#mcpReload').onclick = loadAndRender
      body.querySelector('#mcpClearLogs').onclick = async () => {
        await api('mcp/clear-logs', {})
        await loadAndRender()
      }
      body.querySelectorAll('[data-disc]').forEach(btn => {
        btn.onclick = async () => {
          await api('mcp/disconnect', { client_id: btn.dataset.disc })
          await loadAndRender()
          pollMcpBadge()
        }
      })
    }
    await loadAndRender()
  }

  // ---------- TOP TABS, RIBBON & LEFT BAR ----------
  const TABS = [
    ['home', 'Home'],
    ['model', 'Model'],
    ['vfx', 'VFX'],
    ['animate', 'Animate'],
    ['view', 'View'],
    ['mcp', 'MCP AI'],
  ]

  function setActiveTab(t) {
    activeTab = t
    timelineEl.hidden = t !== 'animate'
    if (t === 'mcp') openMcpHub()
    renderTabs()
    renderRibbon()
    renderTimeline()
  }

  function renderTabs() {
    const el = $('#topTabs')
    el.replaceChildren()
    TABS.forEach(([id, label]) => {
      const b = document.createElement('button')
      b.className = 'rf-tab' + (activeTab === id ? ' active' : '')
      b.textContent = label
      b.onclick = () => setActiveTab(id)
      el.append(b)
    })
  }

  function renderRibbon() {
    const rib = $('#ribbon')
    rib.replaceChildren()
    const addBtn = (icon, label, fn, opts = {}) => {
      const b = document.createElement('button')
      b.className = 'rf-rib-btn' + (opts.active ? ' active' : '') + (opts.danger ? ' danger' : '')
      b.innerHTML = `${svg(icon, 18, opts.color || 'currentColor')}<span>${label}</span>`
      b.onclick = fn
      rib.append(b)
    }
    const sep = () => { const s = document.createElement('div'); s.className = 'rf-sep'; rib.append(s) }

    if (activeTab === 'home' || activeTab === 'mcp') {
      addBtn('select', 'Select', () => setTool('select'), { active: toolMode === 'select' })
      addBtn('move', 'Move', () => setTool('translate'), { active: toolMode === 'translate', color: '#38bdf8' })
      addBtn('rotate', 'Rotate', () => setTool('rotate'), { active: toolMode === 'rotate', color: '#38bdf8' })
      addBtn('scale', 'Scale', () => setTool('scale'), { active: toolMode === 'scale', color: '#38bdf8' })
      sep()
      addBtn('plus', '+ Objek', () => openShapeLibrary(), { color: '#34d399' })
      addBtn('user', 'Dummy', () => addObjects(...avatar()), { color: '#34d399' })
      addBtn('copy', 'Duplikat', () => duplicateObject())
      addBtn('trash', 'Hapus', () => deleteObject(), { danger: true, color: '#f87171' })
      sep()
      addBtn('snap', 'Snap', toggleSnap, { active: snapOn })
      addBtn('grid', 'Grid', toggleGrid, { active: gridOn })
      sep()
      addBtn('plug', 'MCP Hub', openMcpHub, { color: '#34d399' })
      addBtn('dl', 'Export', openExportModal, { color: '#f5b942' })
    } else if (activeTab === 'model') {
      addBtn('cube', 'Ubah Bentuk', () => selected >= 0 && openShapeLibrary(k => { scene[selected].kind = k; commit() }, 'Ubah Bentuk Objek'), { color: '#a78bfa' })
      const change=fn=>{const o=scene[selected];if(!o||o.locked)return msg('Pilih objek yang tidak terkunci.');fn(o);commit()}
      addBtn('spark','Warna & tekstur',()=>{if(root.classList.contains('dock-hidden'))toggleDock();$('[data-ptab="material"]').click();$('.rf-right').scrollTop=9999})
      addBtn('rotate','Putar 90°',()=>change(o=>o.r[1]+=Math.PI/2))
      addBtn('move','Ke lantai',()=>change(o=>{const box=new T.Box3().setFromObject(group.children[selected]);if(!box.isEmpty())o.p[1]-=box.min.y}))
      addBtn('scale','Skala awal',()=>change(o=>o.s=[1,1,1]))
      addBtn('copy','Deret 3',()=>{const o=scene[selected];if(!o)return msg('Pilih objek dahulu');const step=new T.Box3().setFromObject(group.children[selected]).getSize(new T.Vector3()).x+.2;addObjects(...[1,2].map(i=>{const v=structuredClone(o);v.p[0]+=i*step;return v}))})
      addBtn('spark', 'Smooth', () => { if (scene[selected]) { scene[selected].flat = false; commit() } })
      addBtn('grid', 'Flat', () => { if (scene[selected]) { scene[selected].flat = true; commit() } })
      addBtn('copy', 'Duplikat', () => duplicateObject())
      addBtn('trash', 'Hapus', () => deleteObject(), { danger: true, color: '#f87171' })
      sep()
      addBtn('plus', 'Balok 2x2', () => addObjects(part('Balok 2x2x2', '#38bdf8', [0, 1, 0])), { color: '#34d399' })
      addBtn('plus', 'Bintang', () => addObjects(part('Bintang 5', '#f5b942', [0, 1, 0])), { color: '#34d399' })
      addBtn('plus', 'Roda Gigi', () => addObjects(part('Roda Gigi 12', '#a78bfa', [0, 1, 0])), { color: '#34d399' })
    } else if(activeTab==='vfx'){
      addBtn('spark','Atur VFX',()=>{
        const o=scene[selected];if(!o||o.locked)return msg('Pilih objek yang tidak terkunci')
        const f=o.fx||preset('Api')
        const body=openModal('Atur VFX · '+o.name,`<form id="fxForm">
          <label>Efek<select name="type" class="prop-input">${Object.keys(presets).map(k=>`<option ${f.type===k?'selected':''}>${k}</option>`).join('')}</select></label>
          <label>Warna<input type="color" name="color" value="${f.color}"></label>
          ${[['speed','Kecepatan',.1,5,.1],['size','Ukuran',.1,8,.1],['count','Partikel',8,300,1]].map(([k,label,min,max,step])=>`<label>${label}<input name="${k}" type="range" min="${min}" max="${max}" step="${step}" value="${f[k]}"><output>${f[k]}</output></label>`).join('')}
          <button class="mcp-btn primary">Terapkan efek</button></form>`)
        const form=body.querySelector('form'),fields=form.elements
        fields.type.onchange=()=>fields.color.value=presets[fields.type.value]
        form.oninput=e=>{if(e.target.type==='range')e.target.nextElementSibling.value=e.target.value}
        form.onsubmit=e=>{e.preventDefault();modal.close();if(!scene.includes(o)||o.locked)return msg('Pilih ulang objek')
          o.fx={type:fields.type.value,color:fields.color.value,speed:+fields.speed.value,size:+fields.size.value,count:+fields.count.value};commit()}
      },{color:'#ffd263'})
      addBtn('trash','Hapus VFX',()=>{if(scene[selected]&&!scene[selected].locked){delete scene[selected].fx;commit()}},{danger:true})
      sep()
      for(const [type,color] of Object.entries(presets))addBtn('spark',type,()=>{
        const o=scene[selected];if(!o||o.locked)return msg('Pilih objek yang tidak terkunci')
        o.fx=preset(type);commit()
      },{color,active:scene[selected]?.fx?.type===type})

    } else if (activeTab === 'animate') {
      addBtn(animPlaying ? 'pause' : 'play', animPlaying ? 'Jeda' : 'Putar', togglePlay, { active: animPlaying, color: '#34d399' })
      addBtn('key', '+ Keyframe', () => addKeyframeAt(selected, animTime), { color: '#f5b942' })
      addBtn('trash', 'Hapus Key', () => delKeyframeAt(selected, animTime), { danger: true, color: '#f87171' })
      sep()
      const setPreset = type => {
        if (!scene[selected]) return
        scene[selected].anim = { ...(scene[selected].anim || { keys: [], easing: 'sine' }), type, speed: 1.2, amp: 0.5, axis: 'y' }
        animPlaying = true
        commit()
      }
      addBtn('rotate', 'Putar Y', () => setPreset('spin'), { color: '#38bdf8' })
      addBtn('spark', 'Melayang', () => setPreset('float'), { color: '#a78bfa' })
      addBtn('move', 'Mantul', () => setPreset('bounce'), { color: '#34d399' })
      addBtn('scale', 'Denyut', () => setPreset('pulse'), { color: '#f5b942' })
    } else if (activeTab === 'view') {
      addBtn('cam', 'Depan', () => setCameraView('front'))
      addBtn('cam', 'Kanan', () => setCameraView('right'))
      addBtn('cam', 'Atas', () => setCameraView('top'))
      addBtn('cam', 'Fokus', () => setCameraView('focus'))
      addBtn('cam', 'Semua', () => setCameraView('all'))
      sep()
      addBtn('grid', 'Grid', toggleGrid, { active: gridOn })
      addBtn('sun', darkSky ? 'Langit Terang' : 'Studio Gelap', toggleSky)
      addBtn('panel', 'Panel', toggleDock)
    }
  }

  function renderLeftBar() {
    const lb = $('#leftBar')
    lb.replaceChildren()
    const items = [
      ['select', 'Pilih', () => setTool('select'), toolMode === 'select'],
      ['move', 'Geser', () => setTool('translate'), toolMode === 'translate'],
      ['rotate', 'Putar', () => setTool('rotate'), toolMode === 'rotate'],
      ['scale', 'Skala', () => setTool('scale'), toolMode === 'scale'],
      ['plus', 'Tambah', () => openShapeLibrary(), false],
      ['copy', 'Copy', () => duplicateObject(), false],
      ['trash', 'Hapus', () => deleteObject(), false, true],
      ['cam', 'Fokus', () => focusCamera(false), false],
    ]
    items.forEach(([ic, lbl, fn, act, danger]) => {
      const b = document.createElement('button')
      b.className = 'rf-tool' + (act ? ' active' : '') + (danger ? ' danger' : '')
      b.innerHTML = `${svg(ic, 17)}<span>${lbl}</span>`
      b.onclick = fn
      lb.append(b)
    })
  }

  function toggleSnap() {
    snapOn = !snapOn
    gizmo.setTranslationSnap(snapOn ? 0.25 : null)
    gizmo.setRotationSnap(snapOn ? Math.PI / 12 : null)
    gizmo.setScaleSnap(snapOn ? 0.25 : null)
    $('#vpSnap').classList.toggle('active', snapOn)
    renderRibbon()
  }

  function toggleGrid() {
    gridOn = !gridOn
    grid.visible = gridOn
    floor.visible = gridOn
    axes.visible = gridOn
    $('#vpGrid').classList.toggle('active', gridOn)
    renderRibbon()
  }

  function toggleSky() {
    darkSky = !darkSky
    view.classList.toggle('dark-sky', darkSky)
    renderRibbon()
  }

  function toggleDock() {
    root.classList.toggle('dock-hidden')
  }

  // Bind top/viewport buttons
  $('#btnUndo').onclick = () => undo(history, future)
  $('#btnRedo').onclick = () => undo(future, history)
  $('#btnMcpPill').onclick = openMcpHub
  $('#vpOnlinePill').onclick = openMcpHub
  $('#btnSky').onclick = toggleSky
  $('#btnDock').onclick = toggleDock
  $('#btnExport').onclick = openExportModal
  $('#btnDownload').onclick = openExportModal

  let blender = localStorage.blender !== 'false'
  const catcher = new T.Mesh(new T.PlaneGeometry(200, 200), new T.ShadowMaterial({ opacity: 0.35 }))
  catcher.rotation.x = -Math.PI / 2
  catcher.position.y = -0.001
  catcher.receiveShadow = true
  world.add(catcher)
  const setTheme = () => {
    view.classList.toggle('blender', blender)
    catcher.visible = blender
    floor.visible = !blender && gridOn
    grid.material.transparent = true
    grid.material.opacity = blender ? 0.65 : 1
  }
  setTheme()
  $('#btnTheme').onclick = () => { blender = !blender; localStorage.blender = blender; setTheme() }

  const dirs = [[1, 0, 0, 'X', '#ff4058'], [0, 1, 0, 'Y', '#7ed321'], [0, 0, 1, 'Z', '#3b8cff'], [-1, 0, 0, '', '#ff4058'], [0, -1, 0, '', '#7ed321'], [0, 0, -1, '', '#3b8cff']]
  const nav = document.createElement('div')
  nav.className = 'nav-gizmo'
  nav.innerHTML = dirs.map((d, i) => `<button data-d="${i}" style="--c:${d[4]}" class="${d[3] ? '' : 'neg'}" aria-label="Lihat dari sumbu">${d[3]}</button>`).join('')
  view.append(nav)
  const look = (x, y, z) => {
    const distance = camera.position.distanceTo(orbit.target)
    camera.position.copy(orbit.target).add(new T.Vector3(x, y, z + (y ? 0.001 : 0)).normalize().multiplyScalar(distance))
    orbit.update()
  }
  nav.onclick = e => { const i = e.target.dataset.d; if (i !== undefined) look(...dirs[i].slice(0, 3)) }
  const spinNav = () => {
    const q = camera.quaternion.clone().invert()
    for (let i = 0; i < 6; i++) {
      const v = new T.Vector3(...dirs[i].slice(0, 3)).applyQuaternion(q), b = nav.children[i]
      b.style.transform = `translate(${v.x * 28}px,${-v.y * 28}px)`
      b.style.zIndex = Math.round(v.z * 10) + 11
    }
  }

  function renderImage() {
    const ratio = renderer.getPixelRatio()
    const hidden = [gizmo.getHelper(), grid, axes, floor, marks].filter(o => o.visible)
    hidden.forEach(o => o.visible = false)
    catcher.visible = true
    renderer.setPixelRatio(Math.min(4, Math.max(ratio, 2400 / view.clientWidth)))
    renderer.render(world, camera)
    const out = document.createElement('canvas')
    out.width = canvas.width
    out.height = canvas.height
    const ctx = out.getContext('2d'), bg = ctx.createRadialGradient(out.width / 2, out.height * 0.35, 0, out.width / 2, out.height / 2, out.width * 0.75)
    bg.addColorStop(0, '#4a4f63')
    bg.addColorStop(1, '#14151c')
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, out.width, out.height)
    ctx.drawImage(canvas, 0, 0)
    renderer.setPixelRatio(ratio)
    hidden.forEach(o => o.visible = true)
    catcher.visible = blender
    return new Promise(resolve => out.toBlob(resolve, 'image/png'))
  }
  const tools = $('#extraTools')
  $('#btnTools').onclick = e => { tools.hidden = !tools.hidden; e.currentTarget.setAttribute('aria-expanded', !tools.hidden) }
  tools.addEventListener('click', () => { tools.hidden = true; $('#btnTools').setAttribute('aria-expanded', 'false') })
  const rec = recorder({ canvas, scene: () => scene, selected: () => selected, msg, commit, openModal,
    play: () => { animTime = 0; if (!animPlaying) togglePlay() } })
  $('#btnRec').onclick = rec.menu
  $('#studioAI').onclick = builder(project.id,()=>structuredClone(scene),async (items,before)=>{
    await pending
    if(failed||dirty||drag||animPlaying||JSON.stringify(scene)!==JSON.stringify(before))throw Error('Hentikan animasi atau minta build baru jika proyek berubah.')
    const state=await api('scene')
    if(state?.rev!==rev||state.project.id!==project.id||failed||dirty||drag||JSON.stringify(scene)!==JSON.stringify(before))throw Error('Proyek berubah. Periksa ulang sebelum build.')
    addObjects(...items)
    focusCamera(true)
    await pending
    if(failed)throw Error('Part tampil lokal tetapi gagal disimpan. Cek status proyek.')
  })

  async function importModel(file) {
    if (!/\.(glb|gltf|obj)$/i.test(file.name)) throw new Error('Pilih file .glb, .gltf, atau .obj.')
    const obj = /\.obj$/i.test(file.name)
    const root = obj ? new OBJLoader().parse(await file.text())
      : (await new GLTFLoader().parseAsync(await file.arrayBuffer(), '')).scene
    root.updateMatrixWorld(true)
    const byColor = new Map()
    let total = 0
    root.traverse(n => {
      if (!n.isMesh) return
      const g = n.geometry, p = g.attributes.position, v = new T.Vector3(), count = g.index ? g.index.count : p.count
      if ((total += count / 3) > 300000) throw new Error('Model lebih dari 300.000 segitiga. Kecilkan dulu di Blender.')
      const c = [n.material].flat()[0]?.color
      let color = c && !obj ? '#' + c.getHexString() : '#c9ccd8'
      if (!byColor.has(color) && byColor.size >= 8) color = byColor.keys().next().value
      if (!byColor.has(color)) byColor.set(color, [])
      const list = byColor.get(color)
      for (let i = 0; i < count; i++) {
        v.fromBufferAttribute(p, g.index ? g.index.getX(i) : i).applyMatrix4(n.matrixWorld)
        list.push(v.x, v.y, v.z)
      }
    })
    if (!total) throw new Error('Tidak ada mesh di file ini.')
    const box = new T.Box3()
    for (const list of byColor.values()) box.union(new T.Box3().setFromArray(list))
    const size = box.getSize(new T.Vector3()), mid = box.getCenter(new T.Vector3())
    const k = 2 / Math.max(size.x, size.y, size.z, 1e-6)
    const base = file.name.replace(/\.\w+$/, '').slice(0, 40), parts = []
    for (const [color, list] of byColor) {
      const tris = ops.simplify(list, Math.max(200, Math.floor(10000 * (list.length / 9 / total))))
      if (!tris.length) continue
      const geo = ops.encode(tris.map((v, i) => (v - mid.getComponent(i % 3)) * k * 16000))
      parts.push({ name: parts.length ? `${base} ${parts.length + 1}` : base, kind: 'Kubus', geo, color, texture: 'Polos',
        p: [0, size.y * k / 2, 0], r: [0, 0, 0], s: [1, 1, 1], visible: true, metal: 0.15, rough: 0.45 })
    }
    if (parts.length > 1) {
      const rootId = crypto.randomUUID()
      parts.forEach((o, i) => {
        o.rigId = i ? crypto.randomUUID() : rootId
        if (i) o.parentId = rootId
        o.bind = { p: [...o.p], r: [...o.r], s: [...o.s] }
      })
    }
    const used = [...scene, ...parts].reduce((n, o) => n + (o.geo?.length || 0) + (o.map?.length || 0) + (o.audio?.length || 0), 0)
    if (scene.length + parts.length > 500 || used > 1200000) throw new Error('Proyek penuh. Hapus model, tekstur, atau audio lain dulu.')
    selected = scene.length
    scene.push(...parts)
    commit()
    msg(`Model diimpor (${parts.length} bagian)`)
  }
  $('#btnImport').onclick = () => {
    const body = openModal('Impor model 3D', `
      <label class="drop"><strong>Ketuk untuk pilih file .glb atau .obj</strong><small>Model besar otomatis disederhanakan</small><input type="file" data-file></label>
      <p role="status"></p>`)
    const input = body.querySelector('[data-file]'), status = body.querySelector('[role=status]')
    input.onchange = async () => {
      const file = input.files[0]
      if (!file) return
      status.textContent = `Membaca ${file.name}…`
      try {
        await importModel(file)
        modal.close()
      } catch (e) { status.textContent = e.message || 'File tidak bisa dibaca.' }
    }
  }

  const templates = () => { try { return JSON.parse(localStorage.vfxTemplates || '{}') } catch { return {} } }
  $('#btnFx').onclick = () => {
    const o = scene[selected]
    if (!o || o.locked) return msg('Pilih objek yang tidak terkunci.')
    let f = { ...preset('Kustom'), start: 0, duration: 0, ...(o.fx?.type === 'Kustom' ? o.fx : {}) }
    const sliders = [['count','Jumlah',8,300,1],['size','Ukuran',0.1,4,0.1],['speed','Kecepatan',0.1,5,0.1],['power','Tenaga',0,10,0.1],['spread','Sebaran',0,1,0.05],['gravity','Gravitasi',-5,10,0.1],['life','Umur (detik)',0.2,6,0.1],['turbulence','Turbulensi',0,2,0.05],['start','Mulai (detik)',0,10,0.1],['duration','Lama (0 = terus)',0,10,0.1]]
    const saved = templates()
    const body = openModal('Editor VFX', `
      <label>Template <select class="prop-input" data-load><option value="">Pilih…</option>${Object.keys(saved).map(n => `<option>${esc(n)}</option>`).join('')}</select></label>
      <label>Pemancar <select class="prop-input" data-k="shape">${['titik','bola','cincin','kotak'].map(v => `<option>${v}</option>`).join('')}</select></label>
      <label>Warna awal <input type="color" data-k="color"> akhir <input type="color" data-k="color2"></label>
      ${sliders.map(([k, n, a, b, s]) => `<label class="fx-row">${n}<input type="range" data-k="${k}" min="${a}" max="${b}" step="${s}"><output></output></label>`).join('')}
      <label><input type="checkbox" data-k="glow"> Menyala</label>
      <label><input class="prop-input" data-name maxlength="30" placeholder="Nama template"><button class="mcp-btn" data-save>Simpan template</button></label>
      <button class="mcp-btn primary" data-ok>Pasang efek</button> <button class="mcp-btn" data-off>Hapus efek</button>`)
    const inputs = [...body.querySelectorAll('[data-k]')], original = o.fx
    let done = false
    const fill = () => inputs.forEach(el => { if (el.type === 'checkbox') el.checked = f[el.dataset.k]; else el.value = f[el.dataset.k]; if (el.type === 'range') el.nextElementSibling.value = el.value })
    const show = () => { o.fx = { ...f }; resetEffects() }
    body.oninput = e => {
      const el = e.target, k = el.dataset.k
      if (!k) return
      f[k] = el.type === 'checkbox' ? el.checked : el.type === 'range' ? +el.value : el.value
      if (el.type === 'range') el.nextElementSibling.value = el.value
      show()
    }
    body.querySelector('[data-load]').onchange = e => { if (saved[e.target.value]) { f = { ...saved[e.target.value] }; fill(); show() } }
    body.querySelector('[data-save]').onclick = () => {
      const name = body.querySelector('[data-name]').value.trim()
      if (!name) return msg('Isi nama template dulu.')
      try { localStorage.vfxTemplates = JSON.stringify({ ...templates(), [name]: f }); msg('Template disimpan') } catch { msg('Template gagal disimpan.') }
    }
    const finish = fx => { done = true; if (fx) o.fx = fx; else delete o.fx; modal.close(); commit() }
    body.querySelector('[data-ok]').onclick = () => finish({ ...f })
    body.querySelector('[data-off]').onclick = () => finish(null)
    // jendela di samping supaya efek terlihat langsung
    modal.close()
    modal.classList.add('fx-side')
    modal.show()
    // event close dari modal.close() di atas datang belakangan, jadi pendengar dipasang sesudahnya
    setTimeout(() => modal.addEventListener('close', () => {
      modal.classList.remove('fx-side')
      if (!done) { if (original) o.fx = original; else delete o.fx; resetEffects() }
    }, { once: true }), 50)
    fill()
    show()
  }

  const edit = { on: false, mode: 'muka', sel: null, obj: null, stroke: null }
  const panel = document.createElement('div')
  panel.className = 'mesh-panel'
  panel.hidden = true
  const button = (a, label = a) => `<button class="vp-btn" data-a="${a}">${label}</button>`
  panel.innerHTML = `<div>${['titik', 'sisi', 'muka'].map(v => button(v)).join('')}${button('pahat', 'tarik')}${button('tekan')}${button('haluskan', 'kuas halus')}${button('tutup', '✕')}</div>
    <div>${['X−', 'X+', 'Y−', 'Y+', 'Z−', 'Z+'].map(v => button(v)).join('')}${button('extrude')}</div>
    <div>${Object.keys(ops.modifiers).map(v => button(v)).join('')}${button('jatuh', 'Jatuhkan')}</div>`
  view.append(panel)
  const marks = new T.Points(new T.BufferGeometry(), new T.PointsMaterial({ color: 0x00e5ff, size: 10, sizeAttenuation: false, depthTest: false }))
  marks.renderOrder = 9
  world.add(marks)
  const mark = () => {
    const m = group.children[selected]
    const pts = edit.sel && edit.obj === scene[selected] && m ? edit.sel.keys.map(k => m.localToWorld(new T.Vector3(...k.split(',').map(v => v / 16000)))) : []
    marks.geometry.dispose()
    marks.geometry = new T.BufferGeometry().setFromPoints(pts)
    panel.querySelectorAll('[data-a]').forEach(b => b.classList.toggle('active', b.dataset.a === edit.mode))
  }
  const current = () => { const o = scene[selected]; if (!o || o.locked) throw new Error('Pilih objek yang tidak terkunci.'); return o }
  const finish = () => { commit(); gizmo.detach(); mark() }
  $('#btnMesh').onclick = () => { edit.on = !edit.on; panel.hidden = !edit.on; edit.sel = null; if (edit.on) { gizmo.detach(); msg('Ketuk objek terpilih: titik, sisi, muka, atau pahat') } else select(selected); mark() }
  panel.onclick = e => {
    const a = e.target.closest('[data-a]')?.dataset.a
    if (!a) return
    if (a === 'tutup') return $('#btnMesh').onclick()
    if (['titik', 'sisi', 'muka', 'pahat', 'tekan', 'haluskan'].includes(a)) { edit.mode = a; edit.sel = null; return mark() }
    try {
      const o = current()
      if (a === 'jatuh') {
        const box = new T.Box3().setFromObject(group.children[selected])
        o.anim = { speed: 1, amp: 0.5, axis: 'y', ...o.anim, type: 'keyframes', easing: 'linear', keys: ops.dropKeys(o, o.p[1] - box.min.y) }
        animDuration = 2; animTime = 0; finish()
        if (!animPlaying) togglePlay()
        return
      }
      const q = ops.toEditable(o, group.children[selected].geometry)
      if (ops.modifiers[a]) { o.geo = ops.encode(ops.modifiers[a](q)); edit.sel = null }
      else {
        if (!edit.sel || edit.obj !== o) return msg('Ketuk bagian objek dulu.')
        let r
        if (a === 'extrude') {
          if (!edit.sel.tris) return msg('Extrude butuh mode muka.')
          r = ops.extrude(q, edit.sel.tris)
        } else {
          const d = [0, 0, 0]
          d['XYZ'.indexOf(a[0])] = a[1] === '+' ? 1600 : -1600
          r = ops.move(q, edit.sel.keys, d)
        }
        o.geo = ops.encode(r.q)
        edit.sel = { ...edit.sel, keys: r.keys }
      }
      finish()
    } catch (err) { msg(err.message) }
  }
  const touch = e => {
    const m = group.children[selected], box = canvas.getBoundingClientRect()
    const ray = new T.Raycaster()
    ray.setFromCamera({ x: ((e.clientX - box.x) * 2) / box.width - 1, y: 1 - ((e.clientY - box.y) * 2) / box.height }, camera)
    const hit = m && ray.intersectObject(m)[0]
    return hit && { m, hit, point: m.worldToLocal(hit.point.clone()).toArray().map(v => v * 16000) }
  }
  const brush = t => {
    edit.stroke = ops.sculpt(edit.stroke, t.point, 6000, edit.mode === 'pahat' ? 'tarik' : edit.mode)
    const g = new T.BufferGeometry()
    g.setAttribute('position', new T.BufferAttribute(Float32Array.from(edit.stroke, v => v / 16000), 3))
    g.computeVertexNormals()
    t.m.geometry.dispose()
    t.m.geometry = g
  }
  view.addEventListener('pointerdown', e => {
    if (!edit.on || e.target !== canvas) return
    let t = touch(e)
    if (!t) return
    e.stopPropagation()
    try {
      const o = current(), q = ops.toEditable(o, t.m.geometry)
      edit.obj = o
      if (['titik', 'sisi', 'muka'].includes(edit.mode)) {
        edit.sel = ops.pick(q, t.hit.faceIndex, t.point, edit.mode)
        finish()
      } else {
        // kuas butuh cukup titik, jadi mesh kasar dibagi dulu
        edit.stroke = q
        while (edit.stroke.length / 9 < 700) edit.stroke = ops.subdivide(edit.stroke)
        canvas.setPointerCapture(e.pointerId)
        brush(t)
      }
    } catch (err) { msg(err.message) }
  }, true)
  view.addEventListener('pointermove', e => { if (!edit.stroke) return; e.stopPropagation(); const t = touch(e); if (t) brush(t) }, true)
  const release = e => { if (!edit.stroke) return; e.stopPropagation(); edit.obj.geo = ops.encode(edit.stroke); edit.stroke = null; finish() }
  view.addEventListener('pointerup', release, true)
  view.addEventListener('pointercancel', release, true)

  $('#btnAsset').onclick = () => {
    const body = openModal('Pustaka aset', `<div class="asset-grid">${Object.keys(assets).map(n => `<button class="mcp-btn" data-n="${n}">${n}</button>`).join('')}</div>`)
    body.onclick = e => {
      const n = e.target.dataset.n
      if (!n) return
      const parts = buildAsset(n, scene.length ? Math.min(100, new T.Box3().setFromObject(group).max.x + 3) : 0)
      if (scene.length + parts.length > 500) return msg('Proyek penuh.')
      selected = scene.length
      scene.push(...parts)
      body.onclick = null
      modal.close()
      commit()
      msg(n + ' ditambahkan. Tekan putar untuk melihat gerakannya.')
    }
  }

  $('#btnBulk').onclick = () => {
    const body = openModal('Edit massal', `
      <label class="bulk-all"><input type="checkbox" data-all> Pilih semua</label>
      <div class="bulk-list">${scene.map((o, i) => `<label><input type="checkbox" value="${i}" ${o.locked ? 'disabled' : ''}> ${esc(o.name || o.kind)}</label>`).join('')}</div>
      <label><input type="checkbox" data-usecolor> Warna <input type="color" data-color value="#e53955"></label>
      <label>Skala kali <input class="prop-input" type="number" data-scale value="1" min="0.1" max="10" step="0.1"></label>
      <label>Animasi <select class="prop-input" data-anim><option value="">Tetap</option>${['none','spin','float','bounce','pulse','sway'].map((v, i) => `<option value="${v}">${['Matikan','Putar','Melayang','Memantul','Denyut','Ayun'][i]}</option>`).join('')}</select></label>
      <label>Tekstur dari gambar <input type="file" accept="image/*" data-file></label>
      <label><input type="checkbox" data-unmap> Hapus tekstur gambar</label>
      <label><input type="checkbox" data-useuv> Atur posisi tekstur (UV)</label>
      ${[['x','Geser X',-1,1,0.05,0],['y','Geser Y',-1,1,0.05,0],['repeat','Ulang',0.1,10,0.1,1],['angle','Putar',-180,180,5,0]].map(([k, n, a, b, s, v]) => `<label class="fx-row">${n}<input type="range" data-uv="${k}" min="${a}" max="${b}" step="${s}" value="${v}"></label>`).join('')}
      <button class="mcp-btn primary" data-ok>Terapkan</button><p role="status"></p>`)
    const q = s => body.querySelector(s), boxes = [...body.querySelectorAll('.bulk-list input')]
    boxes.forEach(b => { b.checked = +b.value === selected && !b.disabled })
    q('[data-all]').onchange = e => boxes.forEach(b => { if (!b.disabled) b.checked = e.target.checked })
    q('[data-ok]').onclick = async () => {
      const list = boxes.filter(b => b.checked).map(b => scene[+b.value]), status = q('[role=status]')
      if (!list.length) return status.textContent = 'Pilih minimal satu objek.'
      let map
      try {
        const file = q('[data-file]').files[0]
        if (file) {
          const img = await createImageBitmap(file), c = document.createElement('canvas')
          c.width = c.height = 512
          c.getContext('2d').drawImage(img, 0, 0, 512, 512)
          for (let quality = 0.88; !map || map.length > 200000; quality -= 0.12) {
            if (quality < 0.3) throw new Error()
            map = c.toDataURL('image/jpeg', quality)
          }
        }
      } catch { return status.textContent = 'Gambar tidak bisa dibaca.' }
      const total = scene.reduce((n, o) => n + ((map && list.includes(o) ? map : o.map)?.length || 0), 0)
      if (map && total > 1200000) return status.textContent = 'Tekstur terlalu banyak. Pilih lebih sedikit objek.'
      const k = Math.min(10, Math.max(0.1, +q('[data-scale]').value || 1)), type = q('[data-anim]').value
      for (const o of list) {
        if (map) { o.map = map; o.color = '#ffffff' }
        if (q('[data-unmap]').checked) delete o.map
        if (q('[data-useuv]').checked) o.uv = Object.fromEntries([...body.querySelectorAll('[data-uv]')].map(el => [el.dataset.uv, +el.value]))
        if (q('[data-usecolor]').checked) o.color = q('[data-color]').value
        o.s = o.s.map(v => v * k)
        if (type) o.anim = { speed: 1, amp: 0.5, axis: 'y', easing: 'sine', keys: [], ...o.anim, type }
      }
      modal.close()
      commit()
      msg(`${list.length} objek diperbarui`)
    }
  }

  $('#btnGroup').onclick = () => {
    const i = selected, o = scene[i]
    if (!o || o.locked) return msg('Pilih objek yang tidak terkunci.')
    const inside = (c, seen = new Set()) => !!c && !seen.has(c) && (c === o || inside(scene.find(x => x.rigId && x.rigId === c.parentId), seen.add(c)))
    const body = openModal('Grup dan pivot', `
      <p data-name></p>
      <label>Induk <select class="prop-input" data-parent><option value="">Tanpa induk</option>
        ${scene.map((c, j) => inside(c) ? '' : `<option value="${j}" ${c.rigId && c.rigId === o.parentId ? 'selected' : ''}>${esc(c.name || c.kind)} (#${j})</option>`).join('')}</select></label>
      <p>Pivot (X, Y, Z)</p>
      <div class="pivot-row">${(o.pivot || o.bind?.p || o.p).map((v, k) => `<input class="prop-input" type="number" step="0.1" value="${+v.toFixed(3)}" aria-label="Pivot ${'XYZ'[k]}">`).join('')}</div>
      <button class="mcp-btn primary" data-ok>Terapkan</button>`)
    body.querySelector('[data-name]').textContent = 'Objek: ' + (o.name || o.kind)
    body.querySelector('[data-ok]').onclick = () => {
      const bind = c => { c.rigId ??= crypto.randomUUID(); c.bind ??= { p: [...c.p], r: [...c.r], s: [...c.s] } }
      const v = body.querySelector('[data-parent]').value
      if (v === '') delete o.parentId
      else { const parent = scene[+v]; bind(parent); o.rigId ??= crypto.randomUUID(); o.parentId = parent.rigId }
      const pv = [...body.querySelectorAll('.pivot-row input')].map(x => +x.value || 0)
      if (pv.some((n, k) => Math.abs(n - (o.pivot || o.bind?.p || o.p)[k]) > 0.001)) { bind(o); o.pivot = pv }
      modal.close()
      commit()
      msg('Grup dan pivot diterapkan')
    }
  }
  $('#btnLogout').onclick = async () => { await pending; if (!failed) exit(); else msg('Unduh proyek sebelum keluar.') }
  $('#wsAdd').onclick = () => openShapeLibrary()
  $('#wsDel').onclick = () => deleteObject()
  $('#vpSnap').onclick = toggleSnap
  $('#vpGrid').onclick = toggleGrid

  view.querySelectorAll('[data-shade]').forEach(b => {
    b.onclick = () => {
      shadeMode = b.dataset.shade
      view.querySelectorAll('[data-shade]').forEach(x => x.classList.toggle('active', x === b))
      group.children.forEach((m, i) => applyShading(m, scene[i]))
    }
  })
  view.querySelectorAll('[data-cam]').forEach(b => {
    b.onclick = () => setCameraView(b.dataset.cam)
  })

  // Gizmo dragging
  gizmo.addEventListener('dragging-changed', e => {
    drag = e.value
    orbit.enabled = !drag
    if (!drag && gizmo.object && selected >= 0) {
      const m = gizmo.object
      if (m.userData.rig) {
        m.updateMatrix()
        m.userData.rig.clone().invert().multiply(m.matrix).decompose(m.position, m.quaternion, m.scale)
      }
      Object.assign(scene[selected], {
        p: m.position.toArray(),
        r: m.rotation.toArray().slice(0, 3),
        s: m.scale.toArray(),
      })
      history.push(previous)
      if (history.length > 50) history.shift()
      future = []
      save()
      applyAnimationAt(animTime)
      renderProperties()
    }
  })

  // Viewport raycasting click to select
  let downPt = null
  canvas.addEventListener('pointerdown', e => { downPt = gizmo.axis ? null : [e.clientX, e.clientY] })
  canvas.addEventListener('pointerup', e => {
    if (!downPt || Math.hypot(e.clientX - downPt[0], e.clientY - downPt[1]) > 5) return
    const box = canvas.getBoundingClientRect()
    const ray = new T.Raycaster()
    ray.setFromCamera({ x: ((e.clientX - box.x) * 2) / box.width - 1, y: 1 - ((e.clientY - box.y) * 2) / box.height }, camera)
    const hit = ray.intersectObjects(group.children)[0]
    if (hit) select(group.children.indexOf(hit.object))
  })

  // Keyboard shortcuts
  window.addEventListener('keydown', e => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName) || modal.open) return
    const k = e.key.toLowerCase()
    if (!e.ctrlKey && !e.metaKey && blenderKey(k, e)) return e.preventDefault()
    if((e.ctrlKey||e.metaKey)&&k==='s'){e.preventDefault();$('#saveProject').click();return}
    if ((e.ctrlKey || e.metaKey) && k === 'z') { e.preventDefault(); undo(history, future) }
    else if ((e.ctrlKey || e.metaKey) && k === 'y') { e.preventDefault(); undo(future, history) }
    else if ((e.ctrlKey || e.metaKey) && k === 'd') { e.preventDefault(); duplicateObject() }
    else if (e.shiftKey && k === 'a') { e.preventDefault(); openShapeLibrary() }
    else if (k === 'g') setTool('translate')
    else if (k === 'r') setTool('rotate')
    else if (k === 's') setTool('scale')
    else if (k === 'f') focusCamera(false)
    else if (k === 'delete' || k === 'backspace') deleteObject()
    else if (k === ' ') { e.preventDefault(); togglePlay() }
  })

  // Pintasan seperti Blender: 1/3/7 sudut pandang, Tab edit, Z shading, X hapus, Shift+D duplikat.
  function blenderKey(k, e) {
    const views = { 1: [0, 0, 1], 3: [1, 0, 0], 7: [0, 1, 0] }
    if (views[k]) look(...views[k])
    else if (k === 'tab' && document.activeElement === document.body) $('#btnMesh').click()
    else if (k === 'z') {
      const b = [...view.querySelectorAll('[data-shade]')]
      b[(b.findIndex(x => x.classList.contains('active')) + 1) % b.length].click()
    } else if (k === 'x') deleteObject()
    else if (e.shiftKey && k === 'd') duplicateObject()
    else return false
    return true
  }

  const stick=$('#stick'),pad=stick.firstElementChild, held=new Set()
  $('#flight').hidden=localStorage.showStick==='false'
  const speed=Math.min(12,Math.max(1,Number(localStorage.flightSpeed)||5))
  const velocity=new T.Vector3(),wish=new T.Vector3(),forward=new T.Vector3(),right=new T.Vector3()
  let stickId=null,xStick=0,yStick=0,lift=0
  function steer(e){
    if(stickId!==e.pointerId)return
    const box=stick.getBoundingClientRect(),dx=e.clientX-box.x-box.width/2,dy=e.clientY-box.y-box.height/2
    const radius=box.width*.33, length=Math.max(radius,Math.hypot(dx,dy))
    xStick=dx/length;yStick=-dy/length;pad.style.transform=`translate(${xStick*radius}px,${-yStick*radius}px)`
  }
  stick.onpointerdown=e=>{if(stickId!==null)return;stickId=e.pointerId;stick.setPointerCapture(stickId);steer(e)}
  stick.onpointermove=steer
  stick.onlostpointercapture=()=>{stickId=null;xStick=yStick=0;pad.style.transform=''}
  const fingers = new Map()
  view.addEventListener('pointerdown', e => {
    if (e.target !== canvas) return
    const ours = stickId !== null
    fingers.set(e.pointerId, { x: e.clientX, y: e.clientY, ours })
    if (ours) { e.stopPropagation(); canvas.setPointerCapture(e.pointerId) }
  }, true)
  view.addEventListener('pointermove', e => {
    const f = fingers.get(e.pointerId)
    if (!f) return
    const dx = e.clientX - f.x, dy = e.clientY - f.y
    f.x = e.clientX
    f.y = e.clientY
    if (stickId === null && !f.ours) return
    e.stopPropagation()
    const look = new T.Spherical().setFromVector3(orbit.target.clone().sub(camera.position))
    look.theta -= dx * 0.006
    look.phi = T.MathUtils.clamp(look.phi + dy * 0.006, Math.PI - orbit.maxPolarAngle + 0.01, Math.PI - orbit.minPolarAngle - 0.01)
    orbit.target.copy(camera.position).add(new T.Vector3().setFromSpherical(look))
    camera.lookAt(orbit.target)
  }, true)
  const dropFinger = e => { const f = fingers.get(e.pointerId); fingers.delete(e.pointerId); if (f?.ours) e.stopPropagation() }
  view.addEventListener('pointerup', dropFinger, true)
  view.addEventListener('pointercancel', dropFinger, true)
  for(const b of root.querySelectorAll('[data-lift]')){
    b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);lift=Number(b.dataset.lift)}
    b.onlostpointercapture=()=>lift=0
  }
  window.addEventListener('keydown',e=>{
    if(modal.open||e.target.matches('input,textarea,select')||!['ArrowRight','ArrowLeft','ArrowUp','ArrowDown','PageUp','PageDown'].includes(e.code))return
    e.preventDefault();held.add(e.code)
  })
  window.addEventListener('keyup',e=>held.delete(e.code))
  window.addEventListener('blur',()=>{held.clear();stick.onlostpointercapture();lift=0;velocity.setScalar(0)})
  function fly(dt){
    const x=xStick+held.has('ArrowRight')-held.has('ArrowLeft'),z=yStick+held.has('ArrowUp')-held.has('ArrowDown'),y=lift+held.has('PageUp')-held.has('PageDown')
    if(!x&&!z&&!y&&velocity.lengthSq()<.00001)return
    camera.getWorldDirection(forward);right.setFromMatrixColumn(camera.matrixWorld,0)
    wish.copy(forward).multiplyScalar(z).addScaledVector(right,x);wish.y+=y
    velocity.lerp(wish.clampLength(0,1),1-Math.exp(-dt*8))
    if(!modal.open&&!drag){camera.position.addScaledVector(velocity,dt*speed);orbit.target.addScaledVector(velocity,dt*speed)}
  }
  // Render Loop
  renderer.setAnimationLoop(now => {
    const dt = Math.min(0.1, (now - lastFrame) / 1000)
    lastFrame = now
    if (animPlaying) {
      animTime += dt
      if (animTime > animDuration) {
        if (animLoop) { animTime %= animDuration; rec.sound(animTime) }
        else { animTime = animDuration; animPlaying = false }
      }
      applyAnimationAt(animTime)
      if (!timelineEl.hidden) {
        tlReadout.textContent = `${animTime.toFixed(2)} / ${animDuration.toFixed(2)} s`
        const pct = Math.min(100, Math.max(0, (animTime / animDuration) * 100)) + '%'
        tlTracks.querySelectorAll('.tl-playhead').forEach(p => { p.style.left = pct })
      }
    }
    tickEffects(now*.001)
    fly(dt)
    orbit.update()
    spinNav()
    stepSpawns(now)
    if (blender) floor.visible = false
    if (view.clientWidth) renderer.render(world, camera)
  })

  renderTabs()
  renderRibbon()
  renderLeftBar()
  if(localStorage.showGrid==='false')toggleGrid()
  draw()
  if(initialCamera)requestAnimationFrame(()=>aimCamera(initialCamera))
}
