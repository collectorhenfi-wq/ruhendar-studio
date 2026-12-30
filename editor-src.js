import {presets,preset} from './public/fx.js'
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

export function start({ scene: initialScene, rev: initialRev, project, camera: initialCamera }, api, exit) {
  let scene = initialScene
  let rev = initialRev
  const root = document.querySelector('#studio')

  root.innerHTML = `
    <header class="rf-top">
      <div class="rf-top-left">
        <button class="project-back" id="allProjects" title="Kembali ke daftar proyek">‹ Proyek</button>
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
        <span class="tl-time" id="tlReadout">0.00 / 2.00 s</span>
        <label style="font-size:11.5px;color:var(--muted);display:flex;align-items:center;gap:4px">
          Durasi:
          <input id="tlDur" type="number" min="0.5" max="30" step="0.5" value="2" style="width:52px;height:26px;background:var(--bg);border:1px solid var(--border);border-radius:4px;padding:0 6px;font-family:var(--mono)">s
        </label>
      </div>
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
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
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
  sun.shadow.mapSize.set(1024, 1024)
  sun.shadow.camera.near = 1
  sun.shadow.camera.far = 50
  sun.shadow.camera.left = -16
  sun.shadow.camera.right = 16
  sun.shadow.camera.top = 16
  sun.shadow.camera.bottom = -16
  const hemi = new T.HemisphereLight(0xf3f7ff, 0x5d6478, 1.35)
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
  async function pollMcpBadge() {
    try {
      const r = await fetch('/mcp/status')
      if (!r.ok) return
      mcpCache = await r.json()
      const n = mcpCache.onlineCount || 0
      const names = (mcpCache.clients || []).filter(c => c.online).slice(0, 2).map(c => c.name).join(', ')
      $('#mcpOnlineTxt').textContent = n ? `MCP • ${n} online` : 'MCP AI'
      $('#vpOnlineTxt').textContent = n ? `${n} AI online${names ? ' (' + names + ')' : ''}` : '0 AI online'
    } catch {}
  }
  pollMcpBadge()

  setInterval(async () => {
    if (document.hidden) return
    pollMcpBadge()
    if (dirty || drag || ['INPUT', 'SELECT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return
    const v = rev
    try {
      const st = await api('scene')
      if(st && st.project.id!==project.id){if(!dirty&&!drag)location.replace('/');return}
      if (st && st.rev > v && rev === v && !dirty && !drag) {
        scene = st.scene
        rev = st.rev
        previous = JSON.stringify(scene)
        history = []
        future = []
        draw()
        msg('Diperbarui dari MCP')
      }
      if(st?.camera && st.rev===rev && !dirty && st.camera.serial!==cameraSerial)aimCamera(st.camera)
    } catch {}
  }, 4000)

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

  let captureTimer, cameraSerial=null
  async function capture(manual=false){
    clearTimeout(captureTimer)
    await pending
    if(failed||dirty||drag||!view.clientWidth){if(manual)msg('Periksa penyimpanan dan posisi layar.');return false}
    const helper=gizmo.getHelper(), was=helper.visible
    try{
      helper.visible=false
      renderer.render(world,camera)
      const frame=document.createElement('canvas'), factor=Math.min(1,900/canvas.width,640/canvas.height)
      frame.width=Math.max(1,Math.round(canvas.width*factor));frame.height=Math.max(1,Math.round(canvas.height*factor))
      const ctx=frame.getContext('2d');ctx.fillStyle=darkSky?'#171b29':'#a4c6f2';ctx.fillRect(0,0,frame.width,frame.height);ctx.drawImage(canvas,0,0,frame.width,frame.height)
      helper.visible=was
      const jpeg=frame.toDataURL('image/jpeg',.78).split(',')[1]
      await api('project/save',{id:project.id,rev,jpeg,camera:cameraSerial})
      if(manual)msg('Proyek dan pratinjau tersimpan')
      return true
    }catch(e){msg('Pratinjau: '+e.message);return false}finally{helper.visible=was}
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
      const mat=new T.PointsMaterial({map:sprite,color:f.color,size:.11*f.size,transparent:true,opacity:.91,depthWrite:false,blending:['Api','Aura','Portal','Percikan','Petir','Galaksi','KembangApi','Meteor'].includes(f.type)?T.AdditiveBlending:T.NormalBlending})
      const cloud=new T.Points(g,mat);cloud.frustumCulled=false;cloud.userData={f,index};effects.add(cloud)
    })
    tickEffects(performance.now()*.001)
  }
  function tickEffects(time){
    for(const cloud of effects.children){
      const {f,index}=cloud.userData,mesh=group.children[index];if(!mesh)continue
      cloud.position.copy(mesh.position);cloud.scale.setScalar(f.size)
      const t=time*f.speed, pos=cloud.geometry.attributes.position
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
      applyShading(m, o)
      group.add(m)
    })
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
  }

  function togglePlay() {
    animPlaying = !animPlaying
    lastFrame = performance.now()
    if (!animPlaying) applyAnimationAt(animTime)
    renderTimeline()
    if (propTab === 'anim') renderProperties()
  }

  $('#tlPlay').onclick = togglePlay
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

  function openExportModal() {
    const body = openModal('Ekspor Proyek 3D', `
      <p style="margin:0;color:var(--muted)">Pilih format ekspor. Gunakan <strong>.glb</strong> untuk Roblox Studio &amp; web 3D, atau <strong>.blend</strong> untuk membuka langsung di Blender 4.3.</p>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px">
        <button class="lib-card" data-ext="glb"><strong>.GLB (Disarankan)</strong><small>Roblox Studio, Blender, Unity</small></button>
        <button class="lib-card" data-ext="blend"><strong>.BLEND (Blender Asli)</strong><small>Dirender oleh Blender 4.3.2</small></button>
        <button class="lib-card" data-ext="obj"><strong>.OBJ (Geometri)</strong><small>Format mesh universal</small></button>
        <button class="lib-card" data-ext="json"><strong>.JSON (Cadangan)</strong><small>Simpan data proyek mentah</small></button>
      </div>
    `)
    body.querySelectorAll('[data-ext]').forEach(b => {
      b.onclick = async () => {
        const ext = b.dataset.ext
        try {
          let data
          if (ext === 'blend') {
            await pending
            if (failed) throw Error('Simpan proyek terlebih dahulu')
            msg('Blender sedang menyiapkan file .blend…')
            data = await api('blend', {})
          } else if (ext === 'glb') {
            data = await new GLTFExporter().parseAsync(group, { binary: true })
          } else if (ext === 'obj') {
            data = new OBJExporter().parse(group)
          } else {
            data = JSON.stringify(scene, null, 2)
          }
          const a = document.createElement('a')
          a.href = URL.createObjectURL(new Blob([data]))
          a.download = 'Ruhendar.' + ext
          a.click()
          setTimeout(() => URL.revokeObjectURL(a.href), 30000)
          modal.close()
          msg(`File Ruhendar.${ext} siap diunduh`)
        } catch (e) {
          msg(e.message)
          modal.close()
        }
      }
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
      Object.assign(scene[selected], {
        p: m.position.toArray(),
        r: m.rotation.toArray().slice(0, 3),
        s: m.scale.toArray(),
      })
      history.push(previous)
      if (history.length > 50) history.shift()
      future = []
      save()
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
        if (animLoop) animTime %= animDuration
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
    if (view.clientWidth) renderer.render(world, camera)
  })

  renderTabs()
  renderRibbon()
  renderLeftBar()
  if(localStorage.showGrid==='false')toggleGrid()
  draw()
  if(initialCamera)requestAnimationFrame(()=>aimCamera(initialCamera))
}
