import { unduh } from './export.js'
// o.sound is optional; absence means silence.
const effects = {
  pop: ['Letupan', 'sine', 280, 1150, 0.12],
  click: ['Klik', 'triangle', 1800, 380, 0.045],
  laser: ['Laser', 'sawtooth', 1550, 65, 0.32],
  thud: ['Benturan', 'sine', 155, 36, 0.29],
  whoosh: ['Desiran', 'noise', 420, 3200, 0.65],
  boom: ['Ledakan', 'noise', 900, 55, 0.9]
}
export const sounds = Object.freeze(Object.keys(effects))

export function recorder({canvas, scene: getScene, selected: getSelected, msg, commit, openModal, play}) {
  let ctx, recording = false
  const active = new Set()

  let generation = 0
  function stopSound() {
    generation++
    for (const source of active) {
      source.disconnect()
      source.stop()
    }
    active.clear()
  }

  function audio() {
    const Audio = window.AudioContext || window.webkitAudioContext
    if (!Audio || !navigator.userActivation?.isActive) return null
    ctx ??= new Audio()
    if (ctx.state === 'suspended') ctx.resume().catch(() => msg('Suara diblokir browser.'))
    return ctx
  }

  function effect(name, volume, output) {
    const [, type, start, end, duration] = effects[name]
    const t = ctx.currentTime
    const gain = ctx.createGain()
    let source, sweep
    if (type === 'noise') {
      source = ctx.createBufferSource()
      source.buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * duration), ctx.sampleRate)
      const samples = source.buffer.getChannelData(0)
      for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1
      sweep = ctx.createBiquadFilter()
      sweep.type = 'bandpass'
      source.connect(sweep)
    } else {
      source = sweep = ctx.createOscillator()
      source.type = type
    }
    sweep.frequency.setValueAtTime(start, t)
    sweep.frequency.exponentialRampToValueAtTime(end, t + duration)
    gain.gain.setValueAtTime(0, t)
    gain.gain.linearRampToValueAtTime(volume, t + (name === 'whoosh' ? 0.24 : 0.005))
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration)
    sweep.connect(gain).connect(output)
    source.onended = () => {
      active.delete(source)
      source.disconnect()
      gain.disconnect()
    }
    active.add(source)
    source.start(t)
    source.stop(t + duration)
  }

  const voiced = () => getScene().filter(o => o.visible !== false && o.audio)

  // Audio unggahan: didekode lalu diputar dengan volume, pitch, dan loop objeknya.
  async function decodeClips() {
    return Promise.all(voiced().map(async o => ({ o, buffer: await ctx.decodeAudioData(await (await fetch(o.audio)).arrayBuffer()) })))
  }
  function playClips(clips, output, from = 0) {
    for (const { o, buffer } of clips) {
      const source = ctx.createBufferSource(), gain = ctx.createGain()
      source.buffer = buffer
      source.playbackRate.value = o.pitch ?? 1
      source.loop = !!o.loop
      gain.gain.value = o.volume ?? 1
      source.connect(gain).connect(output)
      source.onended = () => { active.delete(source); source.disconnect(); gain.disconnect() }
      active.add(source)
      const delay = Math.max(0, (o.at || 0) - from), offset = Math.max(0, from - (o.at || 0)) * source.playbackRate.value
      if (!o.loop && offset >= buffer.duration) { active.delete(source); continue }
      source.start(ctx.currentTime + delay, o.loop ? offset % buffer.duration : offset)
    }
  }

  function sceneSounds() {
    return [...new Set(getScene().filter(o => o.visible !== false && sounds.includes(o.sound)).map(o => o.sound))]
  }

  // Multiple objects with the same simultaneous effect share a voice.
  function sound(from = 0) {
    stopSound()
    const names = sceneSounds()
    if ((!names.length && !voiced().length) || !audio()) return
    for (const name of names) effect(name, 0.32 / names.length, ctx.destination)
    const run = ++generation
    decodeClips().then(c => { if (run === generation) playClips(c, ctx.destination, from) }).catch(() => msg('Audio tidak bisa diputar.'))
  }

  async function record(seconds = 5) {
    if (!Number.isFinite(seconds) || seconds < 1 || seconds > 10) throw new Error('Durasi harus 1–10 detik.')
    if (recording) throw new Error('Rekaman masih berlangsung.')
    if (!canvas.captureStream || !window.MediaRecorder) throw new Error('Browser tidak mendukung perekaman kanvas.')
    const names = sceneSounds()
    // Without a user gesture (e.g. MCP), capture video only; never unlock audio remotely.
    const mix = names.length || voiced().length ? audio()?.createMediaStreamDestination() : null
    const clips = mix ? await decodeClips() : []
    const codec = mix ? 'vp8,opus' : 'vp8'
    const mimeType = [`video/webm;codecs=${codec}`, 'video/webm'].find(t => MediaRecorder.isTypeSupported(t))
    if (!mimeType) {
      mix?.stream.getTracks().forEach(track => track.stop())
      throw new Error('Browser tidak mendukung format WebM.')
    }
    recording = true
    let stream, timer, watchdog
    try {
      stream = canvas.captureStream(30)
      if (mix) stream.addTrack(mix.stream.getAudioTracks()[0])
      const writer = new MediaRecorder(stream, {mimeType, videoBitsPerSecond: 2800000, audioBitsPerSecond: 96000})
      const chunks = []
      let size = 0
      // Include the base64 expansion and URL prefix in the transport limit.
      const limit = 6000000
      const tooLarge = new Error('Rekaman melebihi 6 MB. Pilih durasi lebih pendek.')
      await new Promise((resolve, reject) => {
        writer.ondataavailable = ({data}) => {
          size += data.size
          if (4 * Math.ceil(size / 3) + 23 > limit) {
            reject(tooLarge)
            if (writer.state !== 'inactive') writer.stop()
          } else if (data.size) chunks.push(data)
        }
        writer.onerror = e => reject(e.error || new Error('Perekaman gagal.'))
        writer.onstop = () => size ? resolve() : reject(new Error('Rekaman kosong.'))
        writer.start(250)
        timer = setTimeout(() => {
          if (writer.state !== 'inactive') writer.stop()
        }, seconds * 1000)
        watchdog = setTimeout(() => reject(new Error('Perekaman tidak merespons.')), seconds * 1000 + 5000)
        play()
        if (mix) for (const name of names) effect(name, 0.32 / names.length, mix)
        if (mix) playClips(clips, mix)
      })
      return await new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.onerror = () => reject(reader.error)
        reader.onload = () => reader.result.length <= limit ? resolve(reader.result) : reject(tooLarge)
        reader.readAsDataURL(new Blob(chunks, {type: 'video/webm'}))
      })
    } finally {
      clearTimeout(timer)
      clearTimeout(watchdog)
      stream?.getTracks().forEach(track => track.stop())
      mix?.stream.getTracks().forEach(track => track.stop())
      recording = false
    }
  }

  function menu() {
    const selected = getSelected()
    const obj = typeof selected === 'number' ? getScene()[selected] : selected
    const body = openModal('Rekaman dan suara', `
      <h4>Efek suara objek</h4>
      <p data-object></p>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <select class="prop-input" aria-label="Efek suara" style="flex:1;height:38px">
          <option value="">Tanpa suara</option>
          ${sounds.map(key => `<option value="${key}">${effects[key][0]}</option>`).join('')}
        </select>
        <button class="mcp-btn" data-test>Tes suara</button>
      </div>
      <h4>Audio dari file</h4>
      <label>MP3, WAV, atau OGG (maks. 600 KB) <input type="file" accept="audio/*" data-file></label>
      <label>Volume <input type="range" min="0" max="2" step="0.1" data-k="volume"></label>
      <label>Pitch <input type="range" min="0.5" max="2" step="0.05" data-k="pitch"></label>
      <label><input type="checkbox" data-k="loop"> Ulangi terus</label>
      <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="mcp-btn" data-play>Putar</button><button class="mcp-btn" data-stop>Berhenti</button><button class="mcp-btn" data-remove>Hapus audio</button></div>
      <p data-info></p>
      <h4>Rekam kanvas</h4>
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
        <label>Durasi <input class="prop-input" style="width:64px;height:38px" type="number" min="1" max="10" value="5"> detik</label>
        <button class="mcp-btn primary" data-record>Rekam dan unduh WebM</button>
      </div>
      <p role="status">1–10 detik, maksimal 6 MB.</p>`)
    const $ = selector => body.querySelector(selector)
    const select = $('select'), test = $('[data-test]'), button = $('[data-record]'), status = $('[role=status]')
    $('[data-object]').textContent = obj ? obj.name || obj.kind || 'Objek terpilih' : 'Pilih objek di editor untuk mengatur suara.'
    const info = $('[data-info]'), file = $('[data-file]')
    const describe = () => { info.textContent = obj?.audio ? 'Audio terpasang.' : 'Belum ada audio.' }
    describe()
    file.disabled = !obj
    for (const el of body.querySelectorAll('[data-k]')) {
      const k = el.dataset.k
      el.disabled = !obj
      if (k === 'loop') el.checked = !!obj?.loop
      else el.value = obj?.[k] ?? 1
      el.onchange = () => { obj[k] = k === 'loop' ? el.checked : +el.value; commit() }
    }
    file.onchange = () => {
      const f = file.files[0]
      if (!f) return
      if (!f.type.startsWith('audio/') || f.size > 600000) { info.textContent = 'Pakai file audio maksimal 600 KB.'; return }
      const reader = new FileReader()
      reader.onload = () => {
        const used = getScene().reduce((n, o) => n + (o.map?.length || 0) + (o.geo?.length || 0) + (o === obj ? 0 : o.audio?.length || 0), 0)
        if (used + reader.result.length > 1200000) { info.textContent = 'Proyek penuh. Hapus audio atau model lain dulu.'; return }
        obj.audio = reader.result
        commit()
        describe()
      }
      reader.readAsDataURL(f)
    }
    $('[data-play]').onclick = () => sound(obj?.at || 0)
    $('[data-stop]').onclick = () => stopSound()
    $('[data-remove]').onclick = () => { if (!obj?.audio) return; stopSound(); delete obj.audio; commit(); describe() }
    select.disabled = !obj
    select.value = sounds.includes(obj?.sound) ? obj.sound : ''
    test.disabled = !select.value
    select.onchange = () => {
      if (!getScene().includes(obj)) return msg('Pilih ulang objek di editor.')
      if (select.value) obj.sound = select.value
      else delete obj.sound
      test.disabled = !select.value
      commit()
    }
    test.onclick = () => {
      if (!audio()) return msg('Suara tidak tersedia di browser ini.')
      stopSound()
      effect(select.value, 0.32, ctx.destination)
    }
    button.onclick = async () => {
      const input = $('input[type=number]')
      if (!input.reportValidity()) return
      button.disabled = input.disabled = select.disabled = test.disabled = true
      status.textContent = 'Merekam kanvas…'
      try {
        const link = document.createElement('a')
        link.href = await record(input.valueAsNumber)
        link.download = `animasi-${Date.now()}.webm`
        link.href = await unduh(link.download, await (await fetch(link.href)).blob())
        link.textContent = 'Unduh ulang WebM'
        status.replaceChildren(link)
      } catch (error) {
        status.textContent = error.message
        msg(error.message)
      } finally {
        button.disabled = input.disabled = false
        select.disabled = !obj
        test.disabled = !select.value
      }
    }
  }

  return {menu, record, sound, stopSound}
}
