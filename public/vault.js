// Only ciphertext lives in WebView storage; the wrapping key requires a Studio session.
export async function openVault(project){
 const res=await fetch('/ai/local',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}',cache:'no-store'})
 if(!res.ok)throw Error('Masuk kembali lewat HTTPS.')
 const {secret,project:active}=await res.json()
 if(project!==active)throw Error('Proyek berganti.')
 const raw=Uint8Array.from(secret.match(/../g),h=>parseInt(h,16)),enc=new TextEncoder()
 const key=await crypto.subtle.importKey('raw',raw,'AES-GCM',false,['encrypt','decrypt'])
 const prefix='studio45:'+btoa(String.fromCharCode(...new Uint8Array(await crypto.subtle.digest('SHA-256',raw))))+':'
 const id=k=>prefix+(k==='chat'?'chat:'+project:k)
 const serial=new Map()
 const encode=bytes=>{let bits='';for(let i=0;i<bytes.length;i+=8192)bits+=String.fromCharCode(...bytes.subarray(i,i+8192));return btoa(bits)}
 const decode=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0))
 return {
  async get(k){const name=id(k),stored=localStorage.getItem(name);if(!stored)return null
   const [iv,data]=JSON.parse(stored)
   const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:decode(iv),additionalData:enc.encode(name)},key,decode(data))
   return JSON.parse(new TextDecoder().decode(plain))},
  async save(k,value){const name=id(k),token=Symbol();serial.set(name,token)
   if(value===null){localStorage.removeItem(name);return}
   const iv=crypto.getRandomValues(new Uint8Array(12)),data=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:enc.encode(name)},key,enc.encode(JSON.stringify(value)))
   if(serial.get(name)===token)localStorage.setItem(name,JSON.stringify([encode(iv),encode(new Uint8Array(data))]))}
 }
}
