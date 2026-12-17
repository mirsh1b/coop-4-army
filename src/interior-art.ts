import * as T from 'three'
import {bake,box,cyl,group,label,panel,texture} from './art.ts'
import {roomFitOut} from './furniture-layout.ts'
import {ENTRANCE,INTERIOR_LAYOUT} from './interior-layout.ts'
import {checkpointCheck} from './checkpoint-layout.ts'
import type {Block} from './map.ts'

const cream='#f3e8cb'
const dark='#32372e'
const padTextures=new Map<string,T.Texture>()

function wallDetails(g:T.Group,b:Block){
 const [id,,,,w,d]=b,skin=INTERIOR_LAYOUT[id],z=-d/2+.24
 const top=3.04
 // Mounted details do not consume floor space or change archive coordinates.
 if(id==='hq'){
  box(g,'#304743',-w*.24,1.99,z,5.1,1.87,.09)
  for(let i=0;i<5;i++){
   box(g,'#d7cdb0',-w*.24-1.6+i*.8,1.98+(i%2)*.34,z+.065,.56,.63,.03)
  }
  for(const a of [-1,1])box(g,'#baa06a',w*.26,1.96+a*.34,z,.122+3.4,.15,.13)
 }else if(id==='club'){
  box(g,'#322b34',0,2.05,z,5.9,1.76,.165)
  box(g,'#fbedd0',0,2.12,z+.112,5.15,1.36,.035)
  for(const a of [-1,1])for(let i=0;i<6;i++)box(g,i%2?'#704150':'#562c47',a*(3.25+i*.12),2.1,z+.13,.103,2.19,.13)
 }else if(id==='med'){
  for(const a of [-1,1]){
   const x=a*w*.25
   box(g,'#557976',x,2.06,z,2.6,.89,.075)
   for(let i=0;i<4;i++)box(g,i%2?'#d9ece3':'#f8f0db',x-1.02+i*.68,2.06,z+.055,.52,.67,.06)
  }
 }else if(id==='heat'||id==='bath'){
  const iron=id==='heat'?'#57392b':'#9b7955'
  for(const s of [-1,1]){
   const x=s*w*.29
   box(g,skin.accent,x,1.6,z,.14,2.64,.13)
   box(g,iron,x,2.05,z+.042,1.92,.17,.19)
   for(const a of [-1,1])box(g,cream,x+a*.37,2.18,z,.09,.43,.09)
  }
 }else{
  for(const a of [-1,1]){
   const x=a*w*.28
   box(g,skin.accent,x,2.34,z,Math.min(w*.23,2.81),.84,.086)
   for(let i=0;i<4;i++)box(g,i%2?'#e7d4a9':'#f4e3c9',x+(i-1.5)*Math.min(.5,w*.053),2.34,z+.056,.33,.56,.023)
  }
 }
 label(g,skin.sign,0,top,z+.068,Math.min(w-.9,Math.max(3,skin.sign.length*.174)),.47,skin.accent,cream)
}

function pad(g:T.Group,letter:string,x:number,z:number){
 let map=padTextures.get(letter)
 if(!map){
  map=texture(192,192,c=>{
   c.fillStyle='#283c38';c.fillRect(0,0,192,192)
   c.strokeStyle=cream;c.lineWidth=7;c.strokeRect(14,14,164,164)
   c.fillStyle=cream;c.textAlign='center';c.textBaseline='middle'
   c.font='700 111px Oswald, sans-serif';c.fillText(letter,96,99)
  })
  padTextures.set(letter,map)
 }
 panel(g,map,x,.083,z,1.18,1.18,true).rotation.x=-Math.PI/2
}

function buildFitOut(parent:T.Group,b:Block){
 for(const [index,{kind,x,z,w,d}] of roomFitOut(b).entries()){
  const g=group(parent,x,0,z),skin=INTERIOR_LAYOUT[b[0]]
  g.name='furnishing:'+b[0]+':'+index
  if(kind==='cinema-seat'){
   box(g,'#4e3535',0,.46,0,w,.17,d)
   box(g,skin.accent,0,.8,-d*.39,w,.56,d*.2)
   for(const a of [-1,1])box(g,'#624d48',a*w*.44,.2,0,.1,.4,d*.69)
  }else if(kind==='exam-cot'){
   box(g,'#dbe9dc',0,.54,0,w,.19,d)
   box(g,'#eff0d6',0,.67,-d*.33,w*.73,.14,d*.22)
   for(const a of [-1,1])for(const s of [-1,1])box(g,'#5b746f',a*w*.42,.23,s*d*.39,.1,.45,.11)
  }else if(kind==='exam-screen'){
   box(g,'#91b6a9',0,1.21,0,w*.5,1.54,d*.91)
   for(const a of [-1,1])box(g,'#5d8079',0,1.065,a*d*.467,w,2.13,d*.06)
  }else if(kind==='repair-bench'){
   box(g,'#787066',0,.86,0,w,.14,d)
   box(g,'#40564c',0,.38,0,w*.91,.72,d*.8)
   for(let j=0;j<5;j++)cyl(g,j%2?'#e4c380':'#9bad9a',w*(j-2)*.13,1.07,-d*.21,.13,.28)
   box(g,'#755639',-w*.31,1.05,0,.66,.23,.49)
  }else if(kind==='supply-cart'){
   box(g,'#688076',0,.39,0,w,.18,d)
   box(g,'#8a6c45',0,.68,0,w*.75,.47,d*.67)
   for(const a of [-1,1])for(const s of [-1,1])box(g,'#494c40',a*w*.39,.15,s*d*.36,.15,.3,.2)
  }else if(kind==='boot-rack'){
   for(const y of [.32,.72,1.14])box(g,'#80664c',0,y,0,w,.097,d)
   for(const a of [-1,1])box(g,'#615244',0,.65,a*d*.464,w,.31+d*.64,d*.068)
  }else{
   box(g,'#bc8b58',0,.52,0,w,.143,d)
   for(const a of [-1,1])box(g,'#754a36',0,.22,a*d*.38,w*.68,.44,.17)
   for(const a of [-1,1])box(g,'#84654d',a*w*.368,.59,0,.025,.014,d*.92)
  }
  bake(g)
 }
}

export function dressInterior(g:T.Group,b:Block){
 const [id,,,,w,d]=b,p=INTERIOR_LAYOUT[id]
 box(g,p.floor,0,.066,0,w-.398,.011,d-.398)
 // Inlaid doorway and end wall make the way out legible during a turn.
 for(const s of [-1,1]){
  box(g,p.accent,s*(w/2-.365),.073,0,.16,.014,d-.54)
  box(g,cream,s*(ENTRANCE.width/2+.035),1.2,d/2-.151,.066,2.4,.039)
 }
 for(let i=0;i<3;i++)box(g,i===1?cream:p.accent,0,.075,d/2-.24-i*.159,ENTRANCE.width-.24,.014,.1)
 label(g,'ВЫХОД',0,2.948,d/2-.191,1.72,.4,'#325b47',cream).rotation.y=Math.PI
 wallDetails(g,b)
 buildFitOut(g,b)
 if(p.pair){
  pad(g,'А',...p.pair.a)
  pad(g,'Б',...p.pair.b)
  if(p.pair.shared)label(g,'А+Б • 1 СЕКУНДА',w*.27,2.1,d/2-.196,2.2,.39,'#515a45',cream).rotation.y=Math.PI
 }
 if(id==='gate'){
  pad(g,'А',...checkpointCheck.a);pad(g,'Б',...checkpointCheck.b)
  const lowLabel=group(g,w/2-.196,.77,.96,-Math.PI/2)
  label(lowLabel,'НИЖНЯЯ СТРОКА',0,0,.03,1.28,.28,'#565947',cream)
 }
}

export function entrySign(g:T.Group,b:Block){
 const rank=b[7],text=rank===1?'ВХОД':'ВХОД • '+rank+' ЗВ.'
 label(g,text,0,2.678,b[5]/2+.336,rank===1?1.42:2.1,.284,rank===1?'#355c4b':'#6d4c38',cream)
 // Door edges stay distinct from their wall in low light.
 for(const s of [-1,1])box(g,dark,s*(ENTRANCE.width/2+.084),1.265,b[5]/2+.197,.042,2.48,.06)
}
