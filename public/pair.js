if(typeof document!=='undefined') (() => {
  const panel=document.createElement('dialog')
  panel.id='pairBox'
  panel.innerHTML=`<div class="pairTitle"><h2>ChatGPT MCP</h2><button data-close-pair aria-label="Tutup">×</button></div>
  <p>Gunakan URL pribadi ini di kolom URL server ChatGPT. Pilih <b>Tanpa autentikasi</b>. Jangan bagikan URL atau masukkan ke percakapan.</p>
  <p class="pairState" role="status"></p>
  <div class="pairLink"><input readonly aria-label="URL pribadi ChatGPT"><button data-copy>Salin URL</button></div>
  <p class="pairInfo">ID berlaku 10 menit untuk penyambungan. Setelah diizinkan, siapa pun yang memiliki URL ini bisa melihat screenshot, mengubah atau menghapus isi proyek selama 1 jam. Hanya izinkan jika kamu baru saja menghubungkan ChatGPT. Identitas pemanggil tidak terverifikasi.</p>
  <div class="pairActions"><button data-deny>Tolak</button><button data-allow>Izinkan</button><button data-create>Buat ID ChatGPT</button></div><small role="alert"></small>`
  document.body.append(panel)
  const el=s=>panel.querySelector(s)
  let current=null,url='',busy=false,lastNotice='',active=false
  function paint(data){
    if(data?.id!==current?.id)url=''
    if(data?.url)url=data.url
    current=data
    const pending=data?.status==='pending',allowed=data?.status==='approved'
    el('.pairState').textContent=data?`${data.name} · ID …${data.id.slice(-6)} · ${pending?'Ada permintaan akses':allowed?'Diizinkan':'Menunggu ChatGPT'} · sampai ${new Date(data.until).toLocaleTimeString('id-ID')}`:'Belum ada ID untuk proyek aktif.'
    el('[data-allow]').hidden=!pending
    el('[data-deny]').hidden=!data
    el('[data-deny]').textContent=allowed?'Cabut akses':pending?'Tolak':'Batalkan ID'
    el('[data-create]').hidden=!!data
    el('.pairLink').hidden=!url||allowed
    el('input').value=allowed?'':url
    if(allowed)url=''
    if(pending && lastNotice!==data.id){lastNotice=data.id;if(!panel.open)panel.showModal()}
  }
  async function run(action='status',show=false){
    if(busy){if(show&&!panel.open)panel.showModal();return}
    busy=true
    try{
      const r=await fetch('/pair',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({action,id:current?.id})})
      const data=await r.json()
      if(!r.ok)throw Error(data.error||'Masuk ke Studio terlebih dahulu.')
      el('small').textContent='';paint(data)
    }catch(e){el('small').textContent=e.message}
    finally{busy=false;if(show&&!panel.open)panel.showModal()}
  }
  panel.addEventListener('keydown',e=>e.stopPropagation())
  el('[data-close-pair]').onclick=()=>panel.close()
  el('[data-create]').onclick=()=>run('create')
  el('[data-allow]').onclick=()=>run('allow')
  el('[data-deny]').onclick=()=>run('deny')
  el('[data-copy]').onclick=async()=>{try{await navigator.clipboard.writeText(url);el('[data-copy]').textContent='Tersalin';setTimeout(()=>el('[data-copy]').textContent='Salin URL',1500)}catch{el('input').select();el('small').textContent='Salin URL yang dipilih secara manual.'}}
  document.addEventListener('click',e=>{if(e.target.closest('[data-chatgpt]'))run('status',true)})
  paint(null)
  fetch('/scene').then(r=>r.json()).then(state=>{active=!!state;if(active)run()}).catch(()=>{})
  setInterval(()=>{if(active&&!document.hidden)run()},3000)
})()