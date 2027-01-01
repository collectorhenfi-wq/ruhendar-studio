const $=s=>document.querySelector(s),tabs=document.querySelectorAll('nav button'),pw=$('#password');let signup=false
async function api(path,data){let res=await fetch('/'+path,data?{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(data)}:{});if(!res.ok)throw Error((await res.json()).error);return path==='blend'?res.blob():res.json()}
tabs.forEach((b,i)=>b.onclick=()=>{signup=!!i;tabs.forEach(t=>t.setAttribute('aria-pressed',t===b));$('h1').textContent=i?'Buat akun':'Selamat datang';$('#intro').textContent=i?'Simpan proyek pertamamu di Ruhendar Studio.':'Masuk untuk melanjutkan proyek 3D kamu.';$('#go').textContent=i?'Daftar dan buka studio':'Masuk ke studio';pw.autocomplete=i?'new-password':'current-password';$('#error').textContent=''})
$('#eye').onclick=()=>{let show=pw.type==='password';pw.type=show?'text':'password';$('#eye').setAttribute('aria-pressed',show);$('#eye').ariaLabel=show?'Sembunyikan kata sandi':'Tampilkan kata sandi'}
$('form').onsubmit=async e=>{e.preventDefault();$('#go').disabled=true;try{await api(signup?'register':'login',{email:$('#email').value,password:pw.value});location.reload()}catch(e){$('#error').textContent=e.message;$('#go').disabled=false}}
async function exit(){await api('logout',{});location.replace('/')}
$('#exit').onclick=exit
async function library(){
 const data=await api('projects',{})
 $('#library').hidden=false
 $('#signout').onclick=exit
 $('#lastProject').textContent='Aktif di MCP: '+data.projects[0].name
 let busy=false
 async function openProject(options){
   if(busy)return
   busy=true
   try{
     const {id}=await api('project/open',{...options,rev:data.rev})
     location.href='/?editor='+id
   }catch(e){busy=false;$('#shelfError').textContent=e.message}
 }
 $('#newProject').onclick=()=>{$('#createForm').reset();$('#createBox').showModal()}
 $('#createForm').onsubmit=e=>{e.preventDefault();$('#createBox').close();openProject({create:true,name:$('#projectName').value,dummy:$('#withDummy').checked})}
 $('#launchAI').onclick=()=>location.href='/?editor='+data.active+'#ai'
 $('#resume').onclick=()=>openProject({id:data.active})
 $('#prefs').onclick=()=>$('#settingsBox').showModal()
 document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close())
 for(const id of ['showStick','showGrid','flightSpeed']){
   const input=$('#'+id),field=input.type==='range'?'value':'checked'
   input[field]=field==='value'?localStorage[id]||5:localStorage[id]!=='false'
   input.oninput=()=>localStorage[id]=input[field]
 }
 function list(){
   const tiles=$('#projectTiles');tiles.replaceChildren()
   for(const item of data.projects){
     if(!item.name.toLowerCase().includes($('#filterProjects').value.trim().toLowerCase()))continue
     const tile=document.createElement('button');tile.className='project-tile'
     tile.innerHTML='<div></div><strong></strong><small></small>'
     tile.querySelector('strong').textContent=item.name
     tile.querySelector('small').textContent=(item.active?'Aktif di MCP · ':'')+new Date(item.stamp).toLocaleString('id-ID',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})
     if(item.thumbnail){let img=new Image();img.alt='';img.loading='lazy';img.src='/preview/'+item.id;tile.firstChild.append(img)}
     else tile.firstChild.textContent=item.name.slice(0,1).toUpperCase()
     tile.onclick=()=>openProject({id:item.id});tiles.append(tile)
   }
   if(!tiles.childElementCount)tiles.textContent='Tidak ada proyek yang cocok.'
 }
 $('#filterProjects').oninput=list;list()
}
try{
 const state=await api('scene')
 if(state){
   $('#auth').hidden=true;$('#exit').hidden=false
   if(Number(new URLSearchParams(location.search).get('editor'))===state.project.id){
     $('#studio').hidden=false
     const {start}=await import('/editor.js?v=45a');start(state,api,exit);if(location.hash==='#ai')$('#studioAI').click()
   }else await library()
 }
}catch(e){if($('#auth').hidden){document.body.append('Studio: '+e.message)}else $('#error').textContent=e.message}
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
