import {prop} from './models.ts'
import * as T from 'three'
import {group,ball,cyl,box,rod,star,bake,texture,label,panel,poster,rng,drawStar,print} from './art.ts'
import {buildings,posters,trees,lights,type Block,TAU} from './map.ts'
import {ENTRANCE,WORLD_BOUNDS} from './interior-layout.ts'
import {dressInterior,entrySign} from './interior-art.ts'
import {dressCourtyard} from './courtyard-art.ts'
import {canteenChairs,serviceCounterWidth} from './furniture-layout.ts'

const white='#fbebca',red='#b03624',wood='#925632',dark='#343933',trim='#e1cca0',light='#fbf1d8',glass='#64848c',green='#4e634f'
const roof='#5d554c',base='#918e7d'
function table(g:T.Group,x:number,z:number,w:number,d:number,h=.88){
 box(g,wood,x,h,z,w,.1,d)
 for(const i of [-1,1])for(const j of [-1,1])box(g,'#594333',x+i*(w/2-.1),h/2,z+j*(d/2-.1),.115,h,.115)
}
function mug(g:T.Group,x:number,y:number,z:number){
 cyl(g,white,x,y+.08,z,.074,.16);cyl(g,dark,x,y+.163,z,.066,.005)
 box(g,white,x+.09,y+.09,z,.065,.09,.028)
}
function crate(g:T.Group,x:number,z:number,y=0,w=1){
 box(g,'#987441',x,y+w*.5,z,w,w,w)
 for(const s of [-1,1]){
  box(g,'#614a2c',x+s*w*.34,y+w*.5,z,.072,w+.02,w+.03)
  box(g,'#775432',x,y+w*(.5+.406*s),z,w+.02,w*.08,w+.025)
 }
}
function chair(g:T.Group,x:number,z:number,rot=0){
 const a=group(g,x,0,z,rot)
 table(a,0,0,.65,.6,.51);box(a,'#592d23',0,.91,-.259,.68,.85,.132)
}
function stock(g:T.Group,w:number,d:number){
 for(const i of [-1,1]){
  const x=i*(w/2-.9)
  for(const z of [-d/2+1.7,0,d/2-1.7]){
   crate(g,x,z,0,1.2)
   if(z!==0)crate(g,x,z,1.2,1.15)
   else {box(g,'#626835',x,1.46,z,1,.48,1.12);star(g,red,x,1.46,z+.57,.178)}
  }
 }
}
function furniture(g:T.Group,b:Block){
 const [id,,,,w,d]=b
 box(g,'#b09876',0,.028,0,w,.065,d)
 box(g,green,0,.75,-d/2+.17,w,1.5,.04)
 box(g,white,0,3.54,0,w,.12,d)
 for(const x of [-w*.24,w*.24]){
  rod(g,dark,[x,3.54,0],[x,3.16,0],.024)
  cyl(g,green,x,3.13,0,.41,.19,.09);ball(g,'#fff2bb',x,3.025,0,.145,.093,.145)
 }
 if(id==='wc'){
  prop(g,'Pail',3.981,.077,-2.61)
  prop(g,'Brush',4,.572,-2.61,1.3)
  for(let i=0;i<3;i++){
   const x=(i-1)*3.3
   label(g,String(i+1),x,2.27,-d/2+.194,.65,.68,green)
   box(g,white,x,.877,-3.58,.85,.89,.41);box(g,light,x,1.329,-3.58,.89,.075,.49)
   box(g,dark,x+.2,1.206,-3.34,.16,.054,.049)
   cyl(g,white,x,.3,-2.99,.243,.525,.454).scale.z*=1.24
   cyl(g,dark,x,.596,-2.99,.457,.09).scale.z*=1.25
   cyl(g,'#6a4226',x,.651,-2.96,.368,.035).scale.z*=1.23
   if(i<2)box(g,'#819d89',x+1.65,1.23,-2.45,.107,2.33,3)
   rod(g,base,[x-.78,0,-3.66],[x-.78,3.4,-3.66],.052)
  }
  box(g,light,-3,.86,3.46,3,.37,.73)
  for(const x of [-3.6,-2.25]){
   cyl(g,'#719797',x,1.055,3.419,.305,.047).scale.x*=1.58
   rod(g,dark,[x,1,3.74],[x,1.46,3.74],.035);rod(g,dark,[x,1.46,3.74],[x,1.46,3.4],.036)
  }
  label(g,'РУКИ ВЫМЫЛ?',-3,1.967,3.82,2.3,.51).rotation.y=Math.PI
 }else if(id==='beds'){
  for(const s of [-1,1])for(const x of [-6.4,-4.3,-2.2,2.2,4.3,6.4]){
   const z=s*3.35
   for(const a of [-1,1])for(const v of [-1,1])box(g,dark,x+.53*a,1,z+v*1.117,.05,2,.05)
   for(const y of [.51,1.63]){
    box(g,dark,x,y,z,1.09,.076,2.3);box(g,'#6d8078',x,y+.133,z,1.05,.21,2.25)
    box(g,white,x,y+.25,z+s*.822,.88,.18,.462)
    box(g,white,x,y+.243,z-s*.702,1.065,.02,.133)
   }
  }
  label(g,'ПОДЪЁМ В 6:00',0,2.47,-d/2+.21,3.22,.671)
 }else if(id==='food'){
  table(g,0,-3.1,6,1.2)
  for(let i=0;i<19;i++)ball(g,'#be8948',Math.sin(i*9)*.58,.992+Math.sin(i)*.041,-3.1+Math.cos(i)*.28,.116,.088,.085)
  for(const x of [-4.5,4.5]){
   table(g,x,.9,1.5,4)
   for(const z of [-.4,.8,2.2]){
    cyl(g,white,x,.946,z,.22,.07);cyl(g,'#8e3717',x,.99,z,.19,.021)
    mug(g,x-.4,.93,z)
    for(const seat of canteenChairs(x))chair(g,seat,z,seat>x?-Math.PI/2:Math.PI/2)
   }
  }
  label(g,'ХЛЕБ — ВСЕМУ ГОЛОВА',0,2.28,-d/2+.193,5,.75)
 }else if(id==='store'||id==='gate'){
  stock(g,w,d);table(g,0,-d/2+1.9,serviceCounterWidth(b),1.25)
  for(let i=0;i<4;i++)box(g,white,Math.sin(i)*.2,.949+i*.018,-d/2+1.92,.449,.018,.55).rotation.y=i*.65
  label(g,id==='store'?'ВЫДАЧА ПО ВЕДОМОСТИ':'ПРЕДЪЯВИ ПРОПУСК',0,2.14,-d/2+.21,4.6,.64)
 }else if(['estate','hq','med','club'].includes(id)){
  const z=-d/2+1.9
  table(g,0,z,5,1.26);chair(g,0,z-1)
  box(g,wood,0,.45,z+.3,4.6,.83,.3)
  box(g,'#385d4e',0,.945,z,1.8,.031,.984)
  box(g,white,0,.971,z,.532,.017,.693).rotation.y=-.197
  mug(g,1.23,.94,z+.27)
  if(!prop(g,'Phone',-1.25,.931,z,1.15,.22))box(g,dark,-1.25,1.05,z,.438,.228,.416)
  cyl(g,'#cfb063',1.8,1.198,z,.037,.58)
  ball(g,'#317156',1.8,1.5,z,.308,.162,.178)
  for(const s of [-1,1]){
   const x=s*(w/2-.83)
   for(const k of [-1,1]){
    box(g,'#65432e',x,1.26,k*d*.225,1.05,2.52,d*.405)
    for(let i=0;i<13;i++)box(g,i%4===0?'#874638':i%3?'#ae8b53':'#666645',x-s*.49,1.613,k*d*.225+(i-6)*.189,.23,.55,.159)
   }
  }
  if(id==='med'){
   box(g,red,0,2.17,-d/2+.21,1,.33,.06);box(g,red,0,2.17,-d/2+.21,.33,1,.065)
  }else{
   star(g,red,0,2.25,-d/2+.22,.77)
   box(g,'#843323',0,.073,.6,3,.03,d*.58)
   for(const s of [-1,1])box(g,'#df9f46',s*1.28,.096,.6,.072,.02,d*.54)
  }
 }else if(id==='heat'){
  for(const s of [-1,1]){
   const x=s*(w/2-1.5)
   for(const z of [-2,1.8]){
    cyl(g,'#514d43',x,.9,z,.824,1.8)
    for(const y of [.3,1.4])cyl(g,dark,x,y,z,.853,.093)
   }
  }
 }
}

function house(scene:T.Scene,b:Block,signs:T.Texture[]){
 const [id,name,x,z,w,d,a,access]=b
 const g=group(scene,x,0,z,a*Math.PI/2),top=id==='hq',floors=top?2:1,h=3.78*floors,f=d/2
 const wall=top?'#e1ac68':id==='med'?'#f4e3bf':id==='beds'?'#d69865':id==='wc'?'#aec4ac':id==='store'?'#b07651':id==='club'?'#e9b966':'#cabe92'
 const inside=group(g)
 inside.name='interior:'+id
 furniture(inside,b);dressInterior(inside,b);bake(inside)
 box(g,wall,0,h*.5,-f,w,.001+h,.31)
 for(const s of [-1,1]){
  box(g,wall,s*w/2,h*.5,0,.32,h,d)
  const m=s*(w+ENTRANCE.width)/4,l=(w-ENTRANCE.width)/2
  box(g,wall,m,h*.5,f,l,h,.32)
  box(g,base,m,.286,f+.03,l,.552,.41)
  box(g,base,s*w/2,.27,0,.42,.55,d)
  box(g,trim,s*w/2,h-.31,0,.44,.126,d)
  for(const t of [-1,1])box(g,white,s*(w/2-.075),h/2,t*(f-.066),.364,h,.57)
  box(g,white,s*1.35,1.418,f+.17,.197,2.822,.15)
  const n=Math.max(1,Math.floor(l/2.86))
  for(let i=0;i<n;i++)for(let level=0;level<floors;level++){
   const u=s*(1.3+(i+.5)*l/n),y=1.98+level*3.63,v=f+.193
   if(top&&i===0&&level===1)continue
   const wid=Math.min(1.69,l/n-.67)
   box(g,'#645846',u,y,v,wid+.191,1.96,.07)
   box(g,white,u,y,v+.039,wid+.105,1.858,.07)
   box(g,glass,u,y,v+.08,wid-.078,1.66,.044)
   box(g,'#455859',u,y+.609,v+.107,wid-.083,.383,.012)
   box(g,white,u,y+.331,v+.143,wid,.086,.07)
   box(g,white,u,y,v+.145,.081,1.798,.076)
   box(g,light,u,y-.954,v+.046,wid+.344,.097,.31)
  }
  for(const dir of [-1,1]) {
   const side=group(g,s*(w/2+.189),1.984,dir*d*.259,s*Math.PI/2)
   box(side,white,0,0,0,1.834,1.898,.08);box(side,glass,0,0,.041,1.64,1.7,.04)
   box(side,white,0,0,.073,.092,1.78,.05);box(side,white,0,.391,.074,1.739,.086,.07)
  }
 }
 box(g,wall,0,(h+ENTRANCE.height)/2,f,ENTRANCE.width+.01,h-ENTRANCE.height,ENTRANCE.wall)
 box(g,white,0,2.698,f+.16,2.9,.184,.324)
 box(g,trim,0,h-.3,f+.122,w,.113,.211)
 box(g,white,0,h,0,w+.54,.171,d+.57)
 const slope=.282
 for(const s of [-1,1]){
  const m=group(g,0,h+.767,s*(f/2+.2));m.rotation.x=s*slope
  box(m,roof,0,0,0,w+.967,.145,(f+.4)/Math.cos(slope))
  for(let u=-w/2;u<w/2+.01;u+=.87)box(m,'#786859',u,.074,0,.036,.051,(f+.4)/Math.cos(slope))
 }
 box(g,wall,0,h+.45,0,w,1.078,d*.536)
 box(g,wall,0,h+1.013,0,w,.613,d*.238)
 for(const s of [-1,1]){
  box(g,red,s*w*.326,h+.786,-1.7,.617,2.53,.61)
  box(g,dark,s*w*.326,h+2.057,-1.7,.787,.154,.787)
 }
 if(top){
  box(g,white,0,5.47,f+.209,5.059,4.647,.36)
  box(g,red,0,5.41,f+.445,4.66,4.528,.29)
  star(g,'#f8bc4e',0,6.1,f+.639,1.443);star(g,'#ba231b',0,6.1,f+.75,1.1)
  for(const s of [-1,1]){
   box(g,red,8.819*s,4.411,f+.61,1.87,6.73,.11)
   star(g,'#ffd678',8.819*s,6.4,f+.716,.618)
   for(let j=0;j<3;j++)box(g,trim,8.819*s,1.523+j*.189,f+.686,1.87,.056,.046)
   box(g,light,2.563*s,2.128,f+.426,.557,4.3,.731)
  }
  box(g,light,0,4.227,f+.574,5.967,.248,1.246)
  label(g,'СЛУЖУ ОТЕЧЕСТВУ!',0,8.339,.02,11,.99)
 }
 label(g,name,0,top?3.5:3.119,f+.459,top?3.05:Math.max(2.435,name.length*.341),top?.839:.557)
 entrySign(g,b)
 if(access>1)label(g,'ДОПУСК • '+access,-1.985,1.5,f+.415,1.023,.334,dark)
 if(id==='heat')for(const s of [-1,1]){
  cyl(g,red,2*s,6,-2,.71,12,.392)
  for(let i=0;i<3;i++)cyl(g,trim,2*s,7.66+1.67*i,-2,.535-i*.042,.83)
 }
 if(['wc','food','store','beds','club','gate'].includes(id)){
  const s=id==='club'||id==='food'?-1:1
  const p=group(g,s*(w/2+.278),2.01,0,s*Math.PI/2)
  panel(p,signs[Math.abs(Math.round(x+z))%6],0,0,.013,1.76,2.64)
 }
 const doorway=group(g,0,0,f+.252)
 doorway.name='door:'+id
 const leaves=[-1,1].map(s=>{
  const leaf=group(doorway)
  box(leaf,green,s*.652,ENTRANCE.height*.5,0,ENTRANCE.width*.5-.015,ENTRANCE.height,.133)
  box(leaf,dark,s*.65,1.751,.078,1.033,.864,.056)
  box(leaf,glass,s*.65,1.751,.102,.945,.788,.052)
  box(leaf,trim,s*.199,1.02,.099,.054,.349,.091)
  bake(leaf)
  return {s,leaf}
 })
 bake(g)
 const plate=id==='estate'||id==='hq'?label(g,id==='hq'?'КОМАНДИР ЧАСТИ  ★  ВЫ':'ЛИЧНЫЙ КАБИНЕТ',1.62,1.161,-d/2+2.493,1.553,.361,dark):null
 return {leaves,inside,b,plate}
}


function truck(g:T.Group,x:number,z:number){
 const a=group(g,x,0,z),olive='#586040'
 box(a,dark,0,.73,0,2.4,.43,5.57)
 box(a,olive,0,1.66,-1.34,2.38,1.614,1.72)
 box(a,'#474e39',0,2.512,-1.34,2.478,.168,1.839)
 box(a,glass,0,1.996,-2.208,2.18,.761,.096)
 box(a,olive,0,1.98,-2.273,.105,.812,.089)
 box(a,olive,0,1.169,-2.437,2.038,.78,.991)
 box(a,dark,0,1.114,-2.951,1.245,.636,.044)
 box(a,dark,0,.739,-2.976,2.53,.152,.192)
 for(let j=0;j<7;j++)box(a,olive,(j-3)*.153,1.129,-2.994,.067,.58,.04)
 box(a,'#746c4e',0,1.87,1.262,2.497,1.97,3.349)
 for(const i of [-1,1]){
  ball(a,'#ffecb3',i*.844,1.174,-2.954,.143,.143,.068)
  box(a,glass,i*1.193,1.975,-1.327,.071,.723,1.29)
  box(a,olive,i*1.26,1.003,1.262,.138,.723,3.407)
  star(a,red,i*1.207,1.32,-1.324,.295).rotation.y=i*Math.PI/2
  for(const z of [-1.77,1.157,2.207]){
   cyl(a,sole,i*1.151,.54,z,.534,.417,.534,14).rotation.z=1.57
   cyl(a,olive,i*1.379,.54,z,.291,.052).rotation.z=1.57
  }
  for(const j of [0,1,2,3])box(a,'#514f37',i*1.249,1.944,-.265+j*1.004,.088,1.86,.091)
 }
}
const sole='#222322'
export function town(scene:T.Scene){
 const signs=posters.map((_,i)=>poster(i)),houses=buildings.map(b=>house(scene,b,signs))
 const random=rng(404),ground=group(scene),details=group(scene)
 function terrain(color:string,x:number,z:number,w:number,d:number,y:number){
  const map=texture(256,256,c=>{
   c.fillStyle=color;c.fillRect(0,0,256,256)
   for(let j=0;j<7400;j++){
    c.fillStyle=j%2?'#ffffff0d':'#372a1f12'
    c.fillRect(random()*256,random()*256,1+random()*3,1+random()*2)
   }
  })
  map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(w/5,d/5)
  const m=box(ground,new T.MeshStandardMaterial({map}),x,y-.071,z,w,.14,d);m.castShadow=false
 }
 terrain('#94a351',0,0,190,190,-.022)
 terrain('#827f70',0,0,11,80,0)
 terrain('#8b887c',0,-2,32,14,.004)
 terrain('#949080',0,-17,29,14,.007)
 dressCourtyard(ground,details)
 for(const b of buildings){
  const g=group(ground,b[2],0,b[3],b[6]*Math.PI/2),w=b[4],d=b[5]
  box(g,'#b3a68a',0,-.074,0,w+2.6,.182,d+3.1)
  box(g,'#b8ab90',0,-.05,d/2+5,3.416,.125,10)
  for(const s of [-1,1])box(g,'#e1ddc2',s*1.789,.058,d/2+5,.131,.112,10)
 }
 for(let z=-36;z<=36;z+=2.1)for(const s of [-1,1]){
  if(z< -24||z>5)box(ground,z>8&&z<32&&Math.abs(z-17)>4?(Math.round(z/2)%2?white:dark):trim,5.5*s,.064,z,.22,.174,2.087)
 }
 for(let i=0;i<8;i++){
  for(let j=0;j<5;j++)box(ground,trim,-4.55+i*1.28,.018,-5.47+j*1.318,.46,.014,.078)
 }
 for(let i=0;i<11;i++)box(ground,'#e6dcb9',0,.018,8+i*2.52,.149,.01,1.465)
 for(const s of [-1,1])box(ground,trim,4.87*s,.017,-.974,.094,.011,12.58)
 // Fence segments and a sentry gate
 const {left,right,north,south}=WORLD_BOUNDS
 for(const s of [-1,1]){
  const end=s===1?south:north,x=s===1?right:left
  for(let i=left;i<right;i+=4){
   if(s===1&&Math.abs(i+2)<6)continue
   box(ground,'#968f79',i+2,1.07,end,3.965,2.14,.212)
   box(ground,'#bdb79f',i,1.22,end,.29,2.44,.32)
  }
  for(let i=north;i<south;i+=4){
   const length=Math.min(south-i,4)
   box(ground,'#988f75',x,1.09,i+length/2,.2,2.18,length-.021);box(ground,base,x,1.23,i,.26,2.46,.3)
  }
  box(details,'#784a38',s*4,2.54,36,.86,5.08,.89)
  box(details,light,s*4,5.078,36,1.15,.326,1.03)
  star(details,red,s*4,5.807,36,.633).rotation.y=Math.PI
 }
 box(details,green,0,1.57,37,8,3.15,.155)
 label(details,'ВОИНСКАЯ ЧАСТЬ № 404',0,4.577,36,7.37,.81).rotation.y=Math.PI
 label(details,'ГРАНИЦА ЧАСТИ • ПРОХОДА НЕТ',0,1.65,35.87,4.7,.45).rotation.y=Math.PI
 for(let i=0;i<15;i++)box(details,i%2?white:red,(i-7)*.481,1.091,36,.487,.224,.153)
 if(!prop(details,'Transport',-13,0,24.5))truck(details,-13,24.5)
 prop(details,'Speaker',-8,4.59,8,1.3,1.57)
 prop(details,'Speaker',8,4.59,-7,1.3,.54)
 table(details,11.5,18.3,3,.68,.481)
 box(details,wood,11.5,.885,18.589,3,.37,.09)
 for(let j=0;j<2;j++)box(details,green,15.7,.58,5.25+1.6*j,1.46,1.179,1.39)
 for(const s of [-1,1]){
  cyl(details,green,-40+s*3,1.382,7,.097,2.77)
  for(const j of [-1,1])box(details,wood,39+s*1.3,4,32+j*1.3,.33,8,.33)
 }
 rod(details,base,[-43,2.745,7],[-37,2.745,7],.07)
 cyl(details,'#91533e',39,8,32,2.06,4);cyl(details,roof,39,10.43,32,2.41,1.2,.09)
 for(const s of [-1,0,1]){
  const x=40+s*3
  box(details,wood,x,1.015,-33,.163,2.018,.163)
  for(let i=0;i<5;i++)cyl(details,i%2?white:red,x,1.67,-32.955+i*.023,.717-i*.137,.071).rotation.x=1.57
 }


 // Parade ground, posters and moving flag
 for(const [i,[x,z,r]] of posters.entries()){
  const a=group(details,x,0,z,r)
  for(const s of [-1,1])box(a,green,.78*s,1.926,0,.135,3.98,.15)
  box(a,'#703c24',0,2.369,0,2.313,3.423,.165)
  panel(a,signs[i],0,2.37,.096,2.155,3.23)
  label(a,'ЧАСТЬ 404',0,2.34,-.099,1.838,.482,green).rotation.y=Math.PI
 }
 box(details,'#ac9b77',0,.66,-21,5,1.32,1.4)
 box(details,red,0,1.26,-20.3,4.67,1.31,.091)
 star(details,'#f8c962',0,1.27,-20.225,.567)
 box(details,wood,0,1.95,-20.3,4.95,.094,.36)
 box(details,red,-6,1.714,-20,4,3.121,.37)
 label(details,'ДОСКА ПОЧЁТА',-6,2.829,-19.795,3.74,.61)
 for(let i=0;i<4;i++){
  const x=-7.367+i*.908
  box(details,white,x,1.67,-19.792,.672,.94,.06)
  ball(details,'#806047',x,1.76,-19.739,.19,.276,.066)
  box(details,green,x,1.385,-19.713,.576,.229,.077)
  box(details,green,x,1.974,-19.685,.461,.145,.081)
 }
 box(details,'#b7a688',6,.26,-11,2.7,.52,2.7)
 box(details,'#8e7c68',6,.78,-11,2.17,.54,2.17)
 cyl(details,'#e1d3b6',6,5.548,-11,.103,9.13,.061)
 ball(details,'#e0ad45',6,10.193,-11,.168)
 const flagMap=texture(768,392,c=>{
  c.fillStyle='#dd2318';c.fillRect(0,0,768,392)
  drawStar(c,130,67,48,'#ffcb46')
  print(c,'СССР',136,151,64,175,'#ffd663')
 })
 const flag=new T.Mesh(new T.PlaneGeometry(5.28,2.716,24,8),new T.MeshStandardMaterial({map:flagMap,side:T.DoubleSide,roughness:.88}))
 flag.position.set(8.64,8.489,-11);scene.add(flag);flag.castShadow=true
 const bulbs=new T.MeshBasicMaterial({color:'#fff4c2'})
 for(const [x,z] of lights){
  const s=-Math.sign(x)
  cyl(details,green,x,2.779,z,.103,5.56,.058)
  cyl(details,trim,x,.56,z,.128,1.115)
  rod(details,green,[x,5.019,z],[x+s,5.851,z],.05)
  cyl(details,green,x+s,5.784,z,.339,.236,.13)
  ball(details,bulbs,x+s,5.647,z,.174,.098,.174)
 }
 const treesG=group(scene)
 function birch(x:number,z:number){
  const h=4.88+random()*2.9
  cyl(treesG,'#f3ead4',x,h*.36,z,.203,h*.722,.094,7)
  for(let i=0;i<8;i++)cyl(treesG,dark,x,.35+i*.451,z,.206-.009*i,.066,.213-.01*i,6).rotation.z=random()*.32
  for(let i=0;i<6;i++){
   const j=i*2.39,y=h*(.51+i*.087),r=(6-i)*.266,X=x+r*Math.sin(j),Z=z+r*Math.cos(j)
   rod(treesG,'#584838',[x,y-1.6,z],[X,y,Z],.067)
   ball(treesG,['#679346','#87ac48','#a3b941'][i%3],X,y,Z,1.35,1.95,1.38,6)
  }
 }
 for(const p of trees)birch(p[0],p[1])
 for(let i=0;i<168;i++){
  const s=random()>.5?1:-1,x=i%2?s*(51+random()*15):(random()-.5)*140,z=i%2?(random()-.5)*118:s*(42+random()*22)
  const h=2+random()*8
  cyl(treesG,'#524537',x,h*.28,z,.238,h*.6)
  for(let j=0;j<3;j++)cyl(treesG,['#41583c','#506a38','#647c43'][j],x,h*(.45+.222*j),z,(.33-j*.059)*h,h*.59,.026,6)
 }
 for(let i=0;i<39;i++){
  const a=i/39*TAU
  ball(treesG,'#6a8178',Math.cos(a)*92,-4,Math.sin(a)*87,19,10+random()*17,17,7)
 }
 for(let i=0;i<380;i++){
  const x=(random()>.5?1:-1)*(6.1+random()*12),z=5.81+random()*22
  if(Math.abs(z-17)<3||Math.abs(x+13)<2&&z>19)continue
  for(let j=0;j<3;j++)cyl(treesG,j%2?'#7d953f':'#a4aa49',x+.047*j,.089,z,.04,random()*.23+.136,0,3).rotation.z=(j-1)*.52
 }
 bake(treesG);bake(details);bake(ground)
 return {houses,flag,bulbs,animate(t:number,rank:number){
  for(const {b,leaves,plate} of houses){
   for(const {s,leaf} of leaves)leaf.position.x=rank>=b[7]?s*(ENTRANCE.width/2+.04):0
   if(plate)plate.visible=rank>=(b[0]==='hq'?10:7)
  }
  const pos=flag.geometry.attributes.position
  for(let i=0;i<pos.count;i++){
   const x=pos.getX(i)+2.64,y=pos.getY(i)
   pos.setZ(i,x*.188*Math.sin(1.97*x-3.85*t+y*.552)+x*.042*Math.sin(5.5*x-5.73*t))
  }
  pos.needsUpdate=true;flag.geometry.computeVertexNormals()
 }}
}

