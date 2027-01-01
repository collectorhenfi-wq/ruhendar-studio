// Aset siap pakai: bagian-bagian yang digabung dalam satu grup (induk = bagian pertama).
const RED='#c9243f',GOLD='#ffc766',DARK='#2a2038'
const sway=(axis,amp,speed=1)=>({type:'sway',axis,amp,speed,easing:'sine',keys:[]})
// [nama, bentuk, warna, posisi, ukuran, rotasi, tambahan]
const sides=f=>[...f(1,'kanan'),...f(-1,'kiri')]
export const assets={
  Naga:[
    ['Badan','Bola',RED,[0,1.6,0],[2.4,1.3,1.3],[0,0,0],{texture:'Sisik',anim:{type:'float',axis:'y',amp:.18,speed:.8,easing:'sine',keys:[]}}],
    ['Leher','Kapsul',RED,[1.3,2.3,0],[.55,1,.55],[0,0,-.65],{texture:'Sisik'}],
    ['Kepala','Bola',RED,[1.85,2.95,0],[1,.75,.75],[0,0,0],{texture:'Sisik'}],
    ['Moncong','Kubus',RED,[2.4,2.82,0],[.65,.34,.46],[0,0,-.1],{texture:'Sisik'}],
    ...sides((z,n)=>[
      ['Mata '+n,'Bola','#ffe45c',[2.18,3.1,.28*z],[.17,.17,.12],[0,0,0],{emissive:'#ffb000',emissiveIntensity:1.5}],
      ['Tanduk '+n,'Kerucut',GOLD,[1.55,3.45,.24*z],[.2,.65,.2],[.25*z,0,.6]],
      ['Sayap '+n,'Piramida',DARK,[-.1,2.55,1.35*z],[1.7,2,.09],[1.2*z,0,.25],{pivot:[0,2,.5*z],anim:sway('x',.45*z,1.3)}],
      ['Kaki depan '+n,'Kapsul',RED,[.65,.8,.48*z],[.34,.75,.34],[0,0,.15],{texture:'Sisik'}],
      ['Kaki belakang '+n,'Kapsul',RED,[-.65,.8,.52*z],[.44,.8,.44],[0,0,-.15],{texture:'Sisik'}],
    ]),
    ['Ekor','Kerucut',RED,[-2,1.6,0],[.75,2,.75],[0,0,1.5708],{texture:'Sisik',pivot:[-1,1.6,0],anim:sway('y',.35)}],
    ...[.6,.1,-.4,-.9].map((x,i)=>['Duri '+(i+1),'Kerucut',GOLD,[x,2.3-Math.abs(x)*.1,0],[.22,.45,.1],[0,0,.25]]),
  ],
  Robot:[
    ['Badan','Kubus','#8fa3c7',[0,1.5,0],[1.1,1.3,.7],[0,0,0],{metal:.8,rough:.25}],
    ['Kepala','Kubus','#c9d3e8',[0,2.5,0],[.8,.65,.65],[0,0,0],{metal:.8,rough:.2}],
    ...sides((z,n)=>[
      ['Mata '+n,'Bola','#38e8ff',[.18*z,2.55,.34],[.16,.16,.1],[0,0,0],{emissive:'#00c8ff',emissiveIntensity:2}],
      ['Lengan '+n,'Kapsul','#5d6d93',[.75*z,1.55,0],[.3,.95,.3],[0,0,.12*z],{metal:.8,pivot:[.7*z,2,0],anim:sway('x',.5*z,1.2)}],
      ['Kaki '+n,'Silinder','#5d6d93',[.3*z,.45,0],[.36,.9,.36],[0,0,0],{metal:.8}],
    ]),
  ],
  Pohon:[
    ['Batang','Silinder','#7a4a2b',[0,.9,0],[.45,1.8,.45],[0,0,0],{texture:'Kayu'}],
    ...[[0,2.3,0,1.7],[.6,2,.2,1.1],[-.55,2.05,-.2,1.2],[0,3.05,0,1.1]].map(([x,y,z,k],i)=>['Daun '+(i+1),'Bola',i%2?'#2f9e58':'#48b96a',[x,y,z],[k,k,k],[0,0,0],{rough:.85}]),
  ],
  Rumah:[
    ['Dinding','Kubus','#e8d2b0',[0,.8,0],[2.2,1.6,1.8],[0,0,0],{texture:'Bata'}],
    ['Atap','Piramida',RED,[0,2.15,0],[2.7,1.1,2.3],[0,0,0],{texture:'Ubin'}],
    ['Pintu','Kubus','#7a4a2b',[0,.55,.92],[.5,1.1,.08],[0,0,0],{texture:'Kayu'}],
    ...sides((x,n)=>[['Jendela '+n,'Kubus','#8fd8ff',[.7*x,.95,.92],[.42,.42,.08],[0,0,0],{emissive:'#2a7fb0',emissiveIntensity:.6}]]),
  ],
}
export function buildAsset(name,x=0){
  const root=crypto.randomUUID()
  return assets[name].map(([part,kind,color,p,s,r,extra={}],i)=>{
    const o={texture:'Polos',visible:true,...structuredClone(extra),name:i?`${name} - ${part}`:name,kind,color,p:[p[0]+x,p[1],p[2]],r:[...r],s:[...s]}
    if(o.pivot)o.pivot=[o.pivot[0]+x,o.pivot[1],o.pivot[2]]
    o.rigId=i?crypto.randomUUID():root
    if(i)o.parentId=root
    o.bind={p:[...o.p],r:[...o.r],s:[...o.s]}
    return o
  })
}
