import {ranks} from './content.ts'
import {buildings,dist,places,roomAt,type Point} from './map.ts'
import {paintField,paintWalk} from './field-map.ts'
import {cur,type State} from './sim.ts'
import type {Avatar,Remote} from './render.ts'

const paths:Record<string,string>={
 play:'M6 4L20 12 6 20Z',team:'M4 20v-3q0-4 5-4t5 4v3M9 10a3.5 3.5 0 1 1 .01 0M16 4q6 3 0 6M16 13q5 0 5 5v2',
 options:'M4 6h6m4 0h6M4 18h3m4 0h9M4 12h10m4 0h2M10 4h4v4h-4zM7 16h4v4H7zM14 10h4v4h-4z',
 arrow:'M4 12h15m-6-6 6 6-6 6',back:'M21 12H5m7-7-7 7 7 7',
 paper:'M5 4h14v18H5zM9 2h6v4H9zM8 11h8m-8 4h6',
 next:'M4 4v6h6M4 10a8 8 0 1 1 1 7',
 time:'M12 3a9 9 0 1 1-.01 0M12 7v5l4 2',
 mark:'M12 22S4 14 4 9a8 8 0 1 1 16 0c0 5-8 13-8 13zM12 12a3 3 0 1 0-.01 0',
 sound:'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8m3-11q6 7 0 14',
 mute:'M3 9h4l5-5v16l-5-5H3zM16 9l6 6m0-6-6 6',
 full:'M4 10V4h6M14 4h6v6M20 14v6h-6M10 20H4v-6',
 close:'M6 6l12 12M18 6 6 18',chat:'M3 4h18v13H9l-6 4zM7 10h10',
 check:'M4 12l5 5L20 6',bag:'M4 7h16v14H4zM9 7V3h6v4M4 13h16M9 11v4m6-4v4'
}
export const ico=(key:string)=>'<svg viewBox="0 0 24 24" fill="'+(key==='play'?'currentColor':'none')+'" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+paths[key]+'"/></svg>'
export const esc=(a:string)=>a.replace(/[&<>"']/g,v=>'&#'+v.charCodeAt(0)+';')
export const btn=(act:string,title:string,icon='',kind='')=>`<button data-a="${act}" class="${kind}">${icon?ico(icon):''}<span>${title}</span></button>`
export const key=(k:string)=>'<kbd>'+k+'</kbd>'
export function menu(saved:boolean,sound:boolean){
 return `<div class="titlePage">
  <div class="rails"></div>
  <div class="mast">
   <div class="unit"><i></i>★ &nbsp; ВОИНСКАЯ ЧАСТЬ &nbsp; № 404<i></i></div>
   <h1>СЛУЖУ<span>ОТЕЧЕСТВУ!</span></h1>
   <div class="dash"><i></i><b>★</b><i></i></div>
   <nav>
    ${btn('coop','Совместная служба • LAN','team','prime')}
    ${btn('options','Настройки','options')}
   </nav>
   <p class="menu-aside">${saved?'Личное дело нашли. Какого хрена оно было в столовой?':'На бумаге бардака нет. Бумагу, сука, не терять.'}</p>
  </div>
  <div class="corners">${btn('sound','',sound?'sound':'mute')}${btn('full','','full')}</div>
  <div class="edition">В/Ч 404 &nbsp; • &nbsp; ИЗДАНИЕ 02<span class="edition-note">Экземпляр для внутренней суеты</span></div>
  <div class="rating">18+</div>
 </div>`
}
export function board(r:number,big=false){
 const t=r<7?(r===1?'':r===6?'<i class="long"></i>':'<i></i>'.repeat(r===5?1:r-1)):'★'.repeat(r===7?2:r-6)
 return `<div class="board r${r} ${big?'big':''} ${r>=7?'officer':''}"><div>${t}</div><b>СА</b></div>`
}
export function rankCard(r:number){
 const a=ranks[r-1]
 return `<div class="rankCard">${board(r,true)}<div><div class="eyebrow">Звание ${r} / 10</div><h2>${a.title}</h2><b>${a.temper}</b></div></div>
 <div class="perk">${a.perk}</div>
 <div class="ledger"><div><b>Форма</b> ${a.gear}</div><div><b>Место</b> ${a.room}</div><div><b>В наряде</b> До ${a.slots} чел.</div></div>`
}
export function objective(s:State):Point|undefined{
 if(s.service.patrol.length)return places[s.service.patrol[0]]
 const t=cur(s)
 if(!t||t.kind==='duty')return
 if(t.kind==='talk')return s.soldiers[Number(t.target)]
 if(t.kind==='replace'||t.kind==='sign')return
 return places[t.target]
}
export function mapDraw(canvas:HTMLCanvasElement,s:State,p:Avatar,remotes:Remote[],big=false,chartPoint?:Point|null,walk:readonly Point[]=[],pin?:Point){
 const c=canvas.getContext('2d')!,w=canvas.width,h=canvas.height
 const k=big?w/110:w/53
 c.save();c.fillStyle=big?'#ddd5ac':'#23291f';c.fillRect(0,0,w,h)
 c.translate(w/2,h/2);c.scale(k,k)
 if(big){
  paintField(c,s.rank)
  paintWalk(c,p,walk)
 }else{
  c.rotate(p.yaw);c.translate(-p.x,-p.z)
  c.fillStyle='#545341';c.fillRect(-6,-40,12,78);c.fillRect(-19,-24,38,31)
  c.strokeStyle='#c6c19720';c.lineWidth=.11
  for(let i=-50;i<=50;i+=5){c.beginPath();c.moveTo(i,-50);c.lineTo(i,50);c.moveTo(-50,i);c.lineTo(50,i);c.stroke()}
  c.strokeStyle='#bebe99';c.lineWidth=.43;c.strokeRect(-48,-40,96,78)
  for(const b of buildings){
   c.save();c.translate(b[2],b[3]);c.rotate(-b[6]*Math.PI/2)
   c.fillStyle='#9d9876';c.fillRect(-b[4]/2,-b[5]/2,b[4],b[5])
   c.fillStyle=s.rank<b[7]?'#b16d56':'#e8e2c3';c.fillRect(-1.3,b[5]/2-.621,2.6,1.05);c.restore()
  }
 }
 function dot(n:Point,r:number,color:string){
  c.fillStyle=color;c.beginPath();c.arc(n.x,n.z,r,0,Math.PI*2);c.fill()
 }
 const visibleOnChart=(point:Point)=>s.rank>=(roomAt(point,-.04)?.[7]??1)
 for(const n of s.soldiers)if(visibleOnChart(n))dot(n,big?.555:.5,n.loyal?'#db702e':big?'#3c3929':'#fbf2de')
 for(const n of remotes){
  if(!visibleOnChart(n.avatar))continue
  if(big){
   c.fillStyle='#e9eed0';c.fillRect(n.avatar.x-1.13,n.avatar.z-1.13,2.26,2.26)
   c.lineWidth=.29;c.strokeStyle='#2c5e65';c.strokeRect(n.avatar.x-1,n.avatar.z-1,2,2)
  }else dot(n.avatar,1.12,'#57d6ec')
 }
 const target=chartPoint===undefined?objective(s):chartPoint
 const q=target&&visibleOnChart(target)?target:undefined
 if(q){
  const d=dist(q,p),f=big?1:Math.min(1,23/d)
  const x=p.x+(q.x-p.x)*f,z=p.z+(q.z-p.z)*f
  c.save();c.translate(x,z);c.rotate(Math.PI*.25)
  if(big){
   c.lineWidth=.67;c.strokeStyle='#fff4d7';c.strokeRect(-2.6,-2.6,5.2,5.2)
   c.lineWidth=.34;c.strokeStyle='#781f18';c.strokeRect(-2.6,-2.6,5.2,5.2)
  }else{c.fillStyle='#f6c355';c.fillRect(-1.5,-1.5,3,3)}
  c.restore()
 }
 if(pin){
  c.save();c.strokeStyle='#f9ebce';c.lineWidth=.68;c.beginPath();c.arc(pin.x,pin.z,2.1,0,Math.PI*2);c.stroke()
  c.strokeStyle='#1f665e';c.lineWidth=.37;c.stroke()
  c.beginPath();c.arc(pin.x,pin.z,.61,0,Math.PI*2);c.stroke();c.restore()
 }
 c.save();c.translate(p.x,p.z);c.rotate(-p.yaw)
 c.fillStyle=big?'#07557c':'#fffad1';c.strokeStyle=big?'#fffad1':'#161813';c.lineWidth=.34
 c.beginPath();c.moveTo(0,-2.46);c.lineTo(1.63,1.51);c.lineTo(0,.82);c.lineTo(-1.63,1.51);c.closePath();c.fill();c.stroke()
 c.restore()
 if(big){
  const caption=(title:string,x:number,z:number)=>{
   const at=Math.max(-42,Math.min(42,x))
   c.font='700 2.07px Oswald';c.textAlign='center';c.textBaseline='middle'
   c.lineJoin='round';c.lineWidth=.55;c.strokeStyle='#fff4d7';c.strokeText(title,at,z,24)
   c.fillStyle='#262417';c.fillText(title,at,z,24)
  }
  const adjacent=q&&dist(q,p)<8
  if(q)caption('ТЕКУЩАЯ ЦЕЛЬ',q.x,q.z<-34?q.z+4.9:q.z-4.9)
  caption('ВЫ ЗДЕСЬ',p.x,adjacent&&p.z>31?p.z-9.4:adjacent&&p.z<-34?p.z+9.4:p.z+(p.z>33?-4.9:4.9))
 }
 c.restore()
}
