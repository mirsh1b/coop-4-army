import {prop} from './models.ts'
import * as T from 'three'
import {group,ball,cyl,box,rod,star,bake,discard} from './art.ts'

export const cloth=['#7c8155','#918654','#82794a','#777443','#64683d','#626b41','#526240','#546542','#365446','#2d554a','#1d4843']
const sole='#252922',brass='#e9b65b',edge='#8d2720',white='#e5ddc1'
export function human(parent:T.Object3D,id:number,rank:number,female=false,look=''){
 const hero=id>=30,doctor=look==='doctor',cook=look==='cook',officer=rank>=7
 const coat=doctor?'#eee8cd':cook?'#a1a481':cloth[rank]
 const trouser=rank>=8?'#263938':rank>3?'#3f4d36':'#51563b'
 const skin=['#d99465','#df9e73','#ffc594','#c38458','#f3b988'][id%5]
 const hair=look==='grey'?'#aca48e':female?['#572f1b','#682f17','#37231c','#8c4723'][id%4]:['#714221','#2d251d','#563626'][id%3]
 const root=group(parent),body=group(root,0,.865),shirt=group(body)
 const head=group(body,0,.75),arms:T.Group[]=[],legs:T.Group[]=[],elbows:T.Group[]=[]
 const wide=female?.92:id%4===1?1.12:1
 const size=hero?(female?.965:1.04):.95+(id*3%7)*.016
 root.scale.set(size*wide,size,size)
 // Tunic, shoulder seams, pockets, leather kit
 cyl(shirt,skin,0,.697,0,.112,.22)
 cyl(shirt,coat,0,.43,0,female?.191:.218,.46,female?.255:.28,10).scale.z*=.59
 cyl(shirt,coat,0,.116,0,.257,.185,female?.187:.22).scale.z*=.59
 cyl(shirt,coat,0,.02,0,.258,.055,.254).scale.z*=.59
 cyl(shirt,sole,0,.205,0,female?.202:.231,.092,female?.204:.232).scale.z*=.62
 box(shirt,rank>1?brass:'#a69560',0,.211,.147,.106,.074,.026)
 star(shirt,edge,0,.211,.163,.03)
 box(shirt,officer?white:'#b2a378',0,.586,.133,.119,.133,.029)
 box(shirt,sole,0,.585,.158,.039,.115,.016)
 for(const s of [-1,1]){
  box(shirt,coat,s*.079,.594,.146,.091,.18,.041).rotation.z=-s*.53
  box(shirt,coat,s*.139,.418,.118,.128,.126,.055)
  box(shirt,rank>3?'#394634':'#6a6942',s*.139,.455,.14,.133,.018,.02)
  ball(shirt,brass,s*.14,.431,.15,.011)
  const ep=group(shirt,s*.214,.658,0);ep.rotation.z=-s*.12
  box(ep,officer?brass:edge,0,0,0,.176,.038,.115)
  if(rank>1&&rank<7){
   if(rank===6)box(ep,brass,0,.022,0,.17,.009,.039)
   else for(let j=0;j<(rank===5?1:rank-1);j++)box(ep,brass,s*(.045-.035*j),.023,0,rank===5?.05:.017,.009,.11)
  }
  if(officer)for(let k=0;k<(rank===7?2:rank-6);k++)star(ep,'#9b2518',s*(.057-k*.037),.024,0,.018).rotation.x=-Math.PI*.5
 }
 for(let k=0;k<4;k++)ball(shirt,brass,0,.284+k*.068,.151,.013,.013,.009)
 if(rank>=3)box(shirt,'#664328',-.051,.443,.169,.065,.537,.03).rotation.z=-.66
 if(rank>=5){
  for(let i=0;i<Math.min(3,rank-4);i++){
   const x=.08+i*.048
   box(shirt,['#c84524','#477691','#cd881f'][i],x,.515,.169,.04,.049,.015)
   ball(shirt,brass,x,.479,.173,.024,.024,.009)
  }
 }
 if(rank>=6)for(let i=0;i<(rank===10?3:1);i++){
  rod(shirt,brass,[-.236,.63,.117],[-.188,.388+i*.027,.184],.009)
  rod(shirt,brass,[-.188,.388+i*.027,.184],[-.056,.517,.181],.009)
 }
 if(cook)box(shirt,white,0,.283,.168,.363,.647,.036)
 if(doctor){box(shirt,edge,.136,.465,.17,.09,.026,.008);box(shirt,edge,.136,.465,.17,.028,.09,.009)}
 if(rank===10){
  for(const s of [-1,1]){
   for(let j=0;j<7;j++)box(shirt,brass,s*(.165+j*.024),.609,.094,.016,.089,.017)
   box(shirt,brass,s*.119,.167,.147,.147,.013,.017)
  }
  star(shirt,brass,.112,.361,.17,.052)
 }
 bake(shirt)
 if(!doctor&&!cook)prop(shirt,rank>=6?'OfficerKit':'Rucksack',0,.405,-.201,.94)
 // Hinged arms and boots
 for(const s of [-1,1]){
  const arm=group(body,s*(female?.272:.303),.58,0);arms.push(arm)
  ball(arm,coat,0,0,0,.107,.099,.12)
  cyl(arm,coat,0,-.132,0,.088,.28,.11)
  const forearm=group(arm,0,-.257,.008);elbows.push(forearm)
  ball(arm,coat,0,-.24,.006,.09,.092,.093)
  cyl(forearm,coat,0,-.1,.016,.077,.23,.093).rotation.x=-.19
  cyl(forearm,rank>=5?brass:'#534d31',0,-.196,.039,.079,.034)
  ball(forearm,rank===10?white:rank>=9?sole:skin,0,-.29,.054,.074,.105,.083)
  ball(forearm,rank===10?white:rank>=9?sole:skin,-s*.056,-.28,.118,.035,.063,.036)
  bake(forearm);bake(arm)
  const leg=group(root,s*.124,.876,0);legs.push(leg)
  cyl(leg,trouser,0,-.23,0,.112,.48,.12)
  ball(leg,trouser,0,-.414,0,.126,.129,.125)
  cyl(leg,sole,0,-.629,0,.082,.388,.113)
  cyl(leg,rank>5?'#503321':sole,0,-.46,0,.118,.047)
  box(leg,sole,0,-.793,.046,.183,.134,.3)
  ball(leg,sole,0,-.785,.14,.093,.074,.104)
  box(leg,'#191a16',0,-.847,.054,.188,.052,.341)
  if(rank>=8)box(leg,edge,s*.11,-.246,0,.02,.402,.026)
  bake(leg)
 }

 // Face, ears, eyes and hair
 const face=group(head,0,0,.012);face.scale.x=female?.94:1
 ball(face,hair,0,.152,-.041,.217,.23,.197,10)
 cyl(face,skin,0,.092,.026,female?.137:.16,.287,.208,10).scale.z*=.94
 ball(face,skin,0,.162,.026,.197,.193,.18,12)
 ball(face,skin,0,-.037,.053,female?.116:.14,.072,.113)
 for(const s of [-1,1]){
  ball(face,skin,s*.201,.083,.01,.042,.068,.04)
  if(female){
   ball(face,brass,s*.202,.032,.037,.019)
   ball(face,hair,s*.177,.163,.08,.045,.147,.072).rotation.x=.34
  }
  const eye=group(face,s*.076,.106,.183);eye.rotation.y=s*.37
  ball(eye,'#eee4c9',0,0,0,.044,.024,.016)
  ball(eye,'#28231e',0,.002,.013,.017,.024,.009)
  box(eye,hair,0,.046,.006,.097,female?.015:.024,.022).rotation.z=s*(hero?rank*.039:.19)
  if(look==='glasses'){
   box(eye,sole,0,.004,.024,.131,.078,.013);box(eye,'#61766d',0,.005,.033,.116,.061,.012)
  }
  if(look==='moustache'||look==='grey')ball(face,hair,s*.048,-.002,.183,.076,.034,.032).rotation.z=-s*.12
 }
 if(look==='glasses')box(face,sole,0,.114,.234,.091,.012,.012)
 ball(face,skin,0,.054,.21,female?.03:.041,.049,.048)
 box(face,female?'#963a2d':'#73362a',0,-.031,.177,.106,female?.022:.012,.025).rotation.z=rank>6?-.083:.044
 if(female){
  ball(face,hair,0,.042,-.16,.199,.208,.135)
  ball(face,hair,0,.01,-.295,.113,.113,.111)
  if(!cook){
   cyl(face,edge,0,-.072,-.323,.053,.05)
   for(let j=0;j<5;j++)ball(face,hair,(j%2-.5)*.045,-.14-j*.079,-.34,.067-j*.005,.067,.067)
  }
 }
 if(cook){
  cyl(face,white,0,.276,0,.23,.109,.25)
  for(let i=0;i<6;i++)ball(face,white,Math.sin(i)*.138,.38,Math.cos(i)*.14,.136)
 }else if(rank<4){
  const cap=group(face,0,.303,0);cap.rotation.z=.13
  cyl(cap,coat,0,0,0,.228,.123,.149).scale.z*=1.13
  for(const s of [-1,1])ball(cap,coat,s*.056,.054,.015,.072,.049,.21)
  star(cap,edge,0,-.003,.233,.056)
 }else if(!prop(face,'Cap'+(rank<6?0:rank<8?1:2),0,.278,-.014)){
  const cap=group(face,0,.283,-.01);cap.rotation.x=.06
  cyl(cap,rank>=8?'#263834':edge,0,-.012,0,.23,.094,.24,16)
  cyl(cap,coat,0,.062,.013,.238,.084,.304,16)
  cyl(cap,rank>=7?brass:edge,0,.105,.013,.305,.012,.295,16)
  cyl(cap,sole,0,-.057,.144,.228,.023,.228,14).scale.z*=.88
  cyl(cap,brass,0,-.028,0,.238,.014,.239,16)
  ball(cap,brass,0,.012,.246,.062,.061,.017)
  star(cap,edge,0,.014,.264,.05)
 }
 bake(head)
 function pose(t:number,moving=false,mode='',pace=1){
  const u=t*pace*10
  const p=moving?Math.sin(u):0
  body.position.y=.865+Math.abs(p)*.048+Math.sin(t*2.7+id)*.006
  body.rotation.x=mode==='work'?.33+.18*Math.sin(t*6):moving?.09:0
  head.rotation.y=moving?0:Math.sin(t*1.35+id)*.103
  const speaking=mode==='speaking',gesture=speaking?Math.max(0,Math.sin(t*2.35+id))*.36:0
  head.rotation.x=(mode==='work'?.32:0)+Math.cos(t*2+id)*(speaking?.075:.044)
  legs.forEach((v,i)=>{const s=i?1:-1;v.rotation.x=s*p*.6;v.rotation.z=s*.029})
  arms.forEach((v,i)=>{
   const s=i?1:-1
   const salute=mode==='salute'&&!i
   v.rotation.order='ZXY'
   v.rotation.x=mode==='work'?-.81+Math.sin(t*7+s)*.48:salute?-.46:speaking&&i===0?-.18-gesture:-s*p*.62-.07
   v.rotation.z=salute?-1.755:s*.068
   elbows[i].rotation.order='ZXY'
   elbows[i].rotation.z=salute?-2.16:0
   elbows[i].rotation.x=salute?-.06:mode==='work'?-.55:speaking&&i===0?-.24-gesture:moving?-.23:-.09
  })
 }
 return {root,pose,rank,destroy:()=>discard(root)}
}
export function cat(parent:T.Object3D){
 const root=group(parent),body=group(root),tail=group(root,0,.32,-.26)
 const fur='#d27833'
 ball(body,fur,0,.277,0,.153,.176,.32)
 ball(body,fur,0,.47,.242,.183,.16,.154)
 ball(body,white,0,.424,.358,.103,.08,.06)
 for(const s of [-1,1]){
  cyl(body,fur,s*.109,.611,.216,.082,.141,0,4)
  ball(body,sole,s*.076,.49,.369,.022,.032,.016)
  for(const a of [-1,1])cyl(body,a<0?fur:white,s*.099,.118,a*.174,.047,.236)
 }
 rod(tail,fur,[0,0,0],[0,.38,-.16],.036)
 bake(body);bake(tail)
 return {root,rank:0,destroy:()=>discard(root),pose:(t:number,move=false)=>{
  tail.rotation.z=Math.sin(t*3)*.65;body.position.y=move?Math.sin(t*18)*.044:0
 }}
}
export type Human=ReturnType<typeof human>

