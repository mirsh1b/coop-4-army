import {dist,line,places,buildings,front,clock,clamp,type Point} from './map.ts'
import {passed,reportId,remaining,timeText} from './service.ts'
import {people,ranks} from './content.ts'
import {cur,currentJob,jobFor,shift,xpCap,type State} from './sim.ts'
import {esc,key,board,ico,mapDraw,objective} from './design.ts'
import {phase} from './panels.ts'
import {approachHint,doorWaypoint,roomName} from './interiors.ts'
import {interiorActivity} from './interior-activity.ts'
import {canDiscussRankErrand,currentRankErrand} from './rank-errands.ts'
import {rankRoutine} from './rank-routine.ts'
import {sharedInteriorStamps} from './interior-stamps.ts'
import {checkpointInspection} from './checkpoint-inspection.ts'
import type {DoorPinGuide} from './door-pin.ts'
import type {View,Avatar,Remote} from './render.ts'
export const byId=(id:string)=>document.getElementById(id)!
export const hud=byId('hud')
export const screen=byId('screen')
const actionNames:Record<string,string>={bunk:'Поспать 2 часа',bath:'Помыться',sink:'Умыться',pot:'Обед • 1 ₽',doc:'Осмотр',rest:'Буфет • 1 ₽',desk:'Рабочий стол',chair:'Стол командира'}
export type Interaction={id:string,name:string,npc?:number}
export function nearest(s:State,p:Avatar):Interaction|undefined{
 const t=cur(s)
 const goal=t?.kind==='talk'?s.soldiers[Number(t.target)]:t&&!['duty','sign','replace'].includes(t.kind)?places[t.target]:undefined
 if(t&&goal&&t.kind!=='order'&&dist(p,goal)<2.57&&line(p,goal,s.rank)){
  if(t.kind==='talk')return {id:'talk',npc:Number(t.target),name:people[Number(t.target)].name+' • Обратиться'}
  return {id:'manual',name:t.title}
 }
 let max=2.38,result:Interaction|undefined
 const aim=(x:Point)=>{
  const d=dist(x,p)
  const dot=((p.x-x.x)*Math.sin(p.yaw)+(p.z-x.z)*Math.cos(p.yaw))/(d||1)
  if(d<max&&(dot>.22||d<1)&&line(x,p,s.rank)){max=d;return true}
 }
 for(const [i,n] of s.soldiers.entries())if(aim(n))result={id:'talk',npc:i,name:people[i].name+(i===9?' • Погладить':' • Говорить')}
 for(const id in actionNames)if(aim(places[id]))result={id,name:actionNames[id]}
 for(const b of buildings)if(s.rank<b[7]&&dist(p,front(b,.73))<1.6)return {id:'lock',name:b[1]+' • допуск с '+b[7]+' звания'}
 return result
}
function waypoint(s:State,p:Avatar){
 const q=objective(s)
 if(!q)return
 return doorWaypoint(p,q,s.rank)
}
export function initHud(){
 hud.innerHTML=`<div id="mission" class="tile"></div><div id="time" class="tile"></div>
 <div id="compass"><canvas width="270" height="270" id="mini"></canvas></div><div id="where" class="location-name"></div>
 <div id="rank" class="tile"></div><div id="tool" class="tile"></div>
 <div id="way"></div><div id="prompt"></div><div id="sight"></div>
 <div id="tags"></div><div id="radio" class="tile"></div>
 <div class="keybar">${key('Q')} Приказы &nbsp; ${key('M')} Карта &nbsp; ${key('J')} Журнал &nbsp; ${key('TAB')} Вещи &nbsp; ${key('R')} Дело &nbsp; ${key('C')} Вид</div>`
}
function set(id:string,html:string){
 const e=byId(id)
 if(e.dataset.text!==html){e.dataset.text=html;e.innerHTML=html}
}
export function updateHud(s:State,p:Avatar,remotes:Remote[],view:View,coop:boolean,pin?:DoorPinGuide,declinedErrand?:number){
 const t=cur(s),job=currentJob(s),q=pin?pin.step:waypoint(s,p),tar=nearest(s,p)
 const errand=currentRankErrand(s)
 const patrol=s.service.patrol[0]
 const detail=patrol?'Следуй к отметке • '+places[patrol].name:job?phase(s,s.jobs.indexOf(job)):t&&['sign','order','replace'].includes(t.kind)?'Q   /   Открыть командование':t?.detail||'Q   /   Издать указ'
 set('mission',`<div class="eyebrow">${ico('paper')} ${job?'Идёт выполнение':'Текущее задание'}</div><h3>${patrol?'Обход • пункт '+(6-s.service.patrol.length)+' / 5':t?.title||'Свободная служба'}</h3><div>${detail}</div><div class="serviceLine">${key('V')} Смена ${s.rank<10?timeText(remaining(s))+' • '+passed(s)+'/3':'★'}</div>${reportId(s)>=0?'<div class="serviceLine">'+key('B')+' Входящий рапорт</div>':''}${canDiscussRankErrand(errand,declinedErrand)?'<div class="serviceLine">'+key('J')+' Поручение готово к решению</div>':''}`)
 set('time',`${ico('time')} <b>${clock(s.minutes)}</b> <span>День ${s.day} • ${shift(s.minutes)}</span>`)
 set('rank',`${board(s.rank)}<div><div class="eyebrow">${coop?'Общее звание':'Звание'} ${s.rank} / 10</div>
 <h3>${ranks[s.rank-1].title}</h3><div class="xp"><i style="width:${s.rank===10?100:s.xp/xpCap(s)*100}%"></i></div></div>`)
 set('tool',`${ico('bag')} ${esc(p.tool||'Военный билет')}`)
 const door=approachHint(p,s.rank),pair=tar?undefined:interiorActivity(p,remotes,s.rank,coop)
 const inspection=!tar&&coop&&remotes.length===1?checkpointInspection.prompt(p):undefined
 set('where',esc(roomName(p))+(pin?'<span class="location-pin">⊙ '+esc(pin.arrived?'Вход рядом':pin.name)+'</span>':''))
 set('prompt',tar?(tar.id==='lock'?'★':key('E / F'))+' '+esc(tar.name):
  pair?(pair.shared?(sharedInteriorStamps.done(pair.id)?'✓ '+esc(pair.title)+' · готово':
   pair.ready?'А+Б · Стойте на метках одну секунду':'А+Б · Напарник на метку '+pair.opposite):
   pair.ready?key('E / F')+' '+esc(pair.title):'А+Б · Напарник на метку '+pair.opposite):
  inspection?(inspection.key?key(inspection.key)+' ':'')+esc(inspection.title):door?ico('arrow')+' '+esc(door.text):'')
 const way=byId('way')
 way.hidden=!q||!!tar&&dist(p,q)<2.4
 if(q&&!way.hidden){
  const xy=view.screen(q,2.4)
  const diff=Math.atan2(p.x-q.x,p.z-q.z)-p.yaw
  const side=Math.sin(diff)<0?1:-1
  const x=xy.seen?clamp(xy.x,37,innerWidth-37):innerWidth/2+side*(innerWidth/2-56)
  const y=xy.seen?clamp(xy.y,145,innerHeight-157):innerHeight*.48
  way.style.transform='translate('+x+'px,'+y+'px) translate(-50%,-100%)'
  set('way',(xy.seen?'':side===1?'→ ':'← ') +Math.ceil(dist(p,q))+' м')
 }
 let tags=''
 function tag(n:Point,title:string){
  const a=view.screen(n,2.26)
  if(a.seen)tags+='<div style="left:'+a.x+'px;top:'+a.y+'px">'+esc(title)+'</div>'
 }
 for(const [i,n] of s.soldiers.entries())if(dist(p,n)<6&&line(p,n,s.rank)&&(!q||dist(q,n)>.2||dist(p,n)<2.4)){
  const onErrand=errand&&!errand.choice&&!errand.busy&&(i===errand.lead||i===errand.runner)
  const routineLabel=!onErrand&&tar?.npc===i&&n.mode==='work'&&!jobFor(s,i)?rankRoutine(s,n,i).activity:''
  tag(n,(n.loyal?'★ ':'')+people[i].name+(onErrand?' · Поручение':routineLabel?' · '+routineLabel:''))
 }
 for(const other of remotes)if(line(p,other.avatar,s.rank))tag(other.avatar,other.name)
 set('tags',tags)
 set('radio',coop?key('T')+' Чат • '+(remotes.length+1)+' / 4':'')
 mapDraw(byId('mini') as HTMLCanvasElement,s,p,remotes,false,pin?.point)
}
export function notice(text:string,duration=4100){
 sharedInteriorStamps.observe(text)
 checkpointInspection.observe(text)
 const e=document.createElement('div')
 e.textContent=text;byId('notices').append(e)
 if(byId('notices').childElementCount>3)byId('notices').firstElementChild?.remove()
 setTimeout(()=>e.remove(),duration)
}
