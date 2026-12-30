export const presets={Api:'#ff832a',Salju:'#ffffff',Portal:'#a385ff',Hujan:'#53aaff',Percikan:'#ffd563',Aura:'#38efc3',Bintang:'#ffe496','Kunang-kunang':'#d9f95c',Tornado:'#89caff',Galaksi:'#d388ff',Petir:'#b7efff',Gelembung:'#76eaff',KembangApi:'#ff598c',DNA:'#60ffd3',Ombak:'#408fff',Meteor:'#ffb15a'}
export function preset(type){return {type,color:presets[type],speed:1,size:1,count:140}}
