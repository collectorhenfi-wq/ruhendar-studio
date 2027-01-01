// Geometri tersimpan: Int16 (satuan 1/16000), tiap 9 angka = 1 segitiga.
const UNIT = 16000, MAX_TRI = 12000
export function decode(geo){const s=atob(geo),b=new Uint8Array(s.length);for(let i=0;i<s.length;i++)b[i]=s.charCodeAt(i);return Array.from(new Int16Array(b.buffer))}
export function encode(q){const b=new Uint8Array(Int16Array.from(q,v=>Math.max(-32767,Math.min(32767,Math.round(v)))).buffer);let s='';for(let i=0;i<b.length;i+=8192)s+=String.fromCharCode(...b.subarray(i,i+8192));return btoa(s)}
// Ubah bentuk apa pun jadi mesh yang bisa diedit (mengubah objek o).
export function toEditable(o,geometry){
  if(o.geo&&o.kind==='Kubus')return decode(o.geo)
  const g=geometry.index?geometry.toNonIndexed():geometry, p=Array.from(g.attributes.position.array)
  if(p.length/9>MAX_TRI)throw new Error('Bentuk ini terlalu detail untuk diedit.')
  const k=Math.max(1,p.reduce((m,v)=>Math.max(m,Math.abs(v)),0)/1.5)
  const q=p.map(v=>Math.round(v/k*UNIT))
  o.s=o.s.map(v=>v*k);o.kind='Kubus';o.geo=encode(q)
  return q
}
const key=(q,i)=>q[i]+','+q[i+1]+','+q[i+2]
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]]
const unit=v=>{const n=Math.hypot(...v)||1;return v.map(x=>x/n)}
const at=(q,i)=>[q[i],q[i+1],q[i+2]]
export function faceNormal(q,t){const a=at(q,t*9),u=sub(at(q,t*9+3),a),v=sub(at(q,t*9+6),a);return unit([u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]])}
// Normal halus per titik (titik kembar digabung).
function normals(q){const m=new Map();for(let t=0;t<q.length/9;t++){const n=faceNormal(q,t);for(let c=0;c<3;c++){const k=key(q,t*9+c*3),s=m.get(k)||[0,0,0];m.set(k,[s[0]+n[0],s[1]+n[1],s[2]+n[2]])}}for(const[k,v]of m)m.set(k,unit(v));return m}
function map(q,fn){const out=q.slice();for(let i=0;i<q.length;i+=3){const p=fn(at(q,i),i);out[i]=p[0];out[i+1]=p[1];out[i+2]=p[2]}return out}
export function subdivide(q){
  if(q.length/9*4>MAX_TRI)throw new Error('Sudah maksimal dibagi.')
  const out=[],mid=(a,b)=>a.map((v,k)=>Math.round((v+b[k])/2))
  for(let i=0;i<q.length;i+=9){const a=at(q,i),b=at(q,i+3),c=at(q,i+6),d=mid(a,b),e=mid(b,c),f=mid(c,a);out.push(...a,...d,...f,...d,...b,...e,...f,...e,...c,...d,...e,...f)}
  return out
}
export function smooth(q,only=()=>1){
  const near=new Map()
  for(let i=0;i<q.length;i+=9)for(let c=0;c<3;c++){const k=key(q,i+c*3),s=near.get(k)||new Map();for(const d of[1,2]){const j=i+(c+d)%3*3;s.set(key(q,j),at(q,j))}near.set(k,s)}
  return map(q,(p,i)=>{const n=[...near.get(key(q,i)).values()],w=only(p)*.5;return p.map((v,a)=>v+(n.reduce((s,x)=>s+x[a],0)/n.length-v)*w)})
}
export const modifiers={
  'Bagi halus':subdivide,
  Haluskan:q=>smooth(q),
  Cermin:q=>{if(q.length/9*2>MAX_TRI)throw new Error('Terlalu detail untuk dicermin.')
    const min=Math.min(...q.filter((_,i)=>i%3===0)),a=map(q,p=>[p[0]-min,p[1],p[2]]),b=[]
    for(let i=0;i<a.length;i+=9)for(const c of[0,6,3])b.push(-a[i+c],a[i+c+1],a[i+c+2])
    return a.concat(b)},
  Gembungkan:q=>{const n=normals(q);return map(q,(p,i)=>p.map((v,a)=>v+n.get(key(q,i))[a]*1200))},
  Puntir:q=>map(q,p=>{const a=p[1]/UNIT*.8,c=Math.cos(a),s=Math.sin(a);return[p[0]*c-p[2]*s,p[1],p[0]*s+p[2]*c]}),
  Kasar:q=>map(q,p=>p.map((v,a)=>v+(Math.abs(Math.sin(p[0]*12.9898+p[1]*78.233+p[2]*37.719+a)*43758.5453)%1-.5)*900)),
}
// Pilih titik / sisi / muka terdekat dari titik sentuh pada segitiga t.
export function pick(q,t,point,mode){
  const c=[0,3,6].map(k=>at(q,t*9+k)).sort((a,b)=>Math.hypot(...sub(a,point))-Math.hypot(...sub(b,point)))
  if(mode!=='muka')return{keys:c.slice(0,mode==='titik'?1:2).map(p=>p.join(','))}
  const n=faceNormal(q,t),tris=new Set([t]),keys=t=>[0,3,6].map(k=>key(q,t*9+k))
  for(const a of tris){const mine=keys(a);for(let b=0;b<q.length/9;b++)if(!tris.has(b)&&faceNormal(q,b).every((v,k)=>Math.abs(v-n[k])<.01)&&keys(b).filter(k=>mine.includes(k)).length>=2)tris.add(b)}
  return{tris:[...tris],keys:[...new Set([...tris].flatMap(keys))]}
}
export function move(q,keys,d){const s=new Set(keys),out=map(q,(p,i)=>s.has(key(q,i))?p.map((v,a)=>Math.max(-32767,Math.min(32767,Math.round(v+d[a])))):p);return{q:out,keys:keys.map(k=>k.split(',').map((v,a)=>Math.max(-32767,Math.min(32767,Math.round(+v+d[a])))).join(','))}}
export function extrude(q,tris,dist=3200){
  if(q.length/9+tris.length*3>MAX_TRI)throw new Error('Terlalu detail untuk extrude.')
  const d=faceNormal(q,tris[0]).map(v=>Math.round(v*dist)),up=p=>p.map((v,a)=>v+d[a]),out=q.slice(),edges=new Map(),keys=new Set()
  for(const t of tris)for(let c=0;c<3;c++){
    const a=at(q,t*9+c*3),b=at(q,t*9+(c+1)%3*3),id=[a.join(),b.join()].sort().join('|')
    edges.set(id,edges.has(id)?null:[a,b])
    const p=up(a);p.forEach((v,k)=>out[t*9+c*3+k]=v);keys.add(p.join(','))
  }
  for(const e of edges.values())if(e){const[a,b]=e;out.push(...a,...b,...up(b),...a,...up(b),...up(a))}
  return{q:out,keys:[...keys]}
}
export function sculpt(q,point,radius,brush){
  const w=p=>{const d=Math.hypot(...sub(p,point))/radius;return d<1?(1-d*d)**2:0}
  if(brush==='haluskan')return smooth(q,w)
  const n=normals(q),k=brush==='tekan'?-1:1
  return map(q,(p,i)=>{const s=w(p)*radius*.08*k;return p.map((v,a)=>v+n.get(key(q,i))[a]*s)})
}
// Keyframe jatuh dengan pantulan.
export function dropKeys(o,floorY){
  const dt=1/24,keys=[];let y=o.p[1],v=0
  for(let i=0;i<=48;i++){
    if(i%2===0)keys.push({t:+(i*dt).toFixed(3),p:[o.p[0],+y.toFixed(3),o.p[2]],r:[...o.r],s:[...o.s]})
    v-=9.8*dt;y+=v*dt
    if(y<floorY){y=floorY;v=Math.abs(v)>1?-v*.45:0}
  }
  return keys
}
// Kurangi segitiga dengan menggabungkan titik yang berdekatan (seperti Decimate).
export function simplify(q,max){
  if(q.length/9<=max)return q
  const lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity]
  for(let i=0;i<q.length;i++){const a=i%3;if(q[i]<lo[a])lo[a]=q[i];if(q[i]>hi[a])hi[a]=q[i]}
  for(let cell=(Math.hypot(hi[0]-lo[0],hi[1]-lo[1],hi[2]-lo[2])||1)/128;;cell*=1.4){
    const cells=new Map(),ids=[],seen=new Set(),out=[]
    for(let i=0;i<q.length;i+=3){
      const k=Math.floor((q[i]-lo[0])/cell)+','+Math.floor((q[i+1]-lo[1])/cell)+','+Math.floor((q[i+2]-lo[2])/cell)
      let c=cells.get(k);if(!c)cells.set(k,c={id:cells.size,p:[q[i],q[i+1],q[i+2]]});ids.push(c)
    }
    for(let i=0;i<ids.length;i+=3){
      const[a,b,c]=[ids[i],ids[i+1],ids[i+2]];if(a===b||b===c||a===c)continue
      const k=[a.id,b.id,c.id].sort().join();if(seen.has(k))continue
      seen.add(k);out.push(...a.p,...b.p,...c.p)
    }
    if(out.length/9<=max)return out
  }
}
modifiers.Sederhanakan=q=>{const r=simplify(q,Math.max(12,Math.floor(q.length/18)));return r.length?r:q}
