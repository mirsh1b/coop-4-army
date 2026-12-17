import {chapters,people} from './content.ts'
import {dist,line,roomAt,type Point} from './map.ts'
import {NPC_LIFE_EPISODES,npcLifeLineId} from './npc-life-catalog.ts'
import type {Soldier,State} from './sim.ts'

const episode=(rank:number,serial:number)=>{
 const row=NPC_LIFE_EPISODES[rank-1]?.[1]
 if(!row)return undefined
 const variant=((Math.floor(serial)%row.length)+row.length)%row.length
 return {variant,entry:row[variant]}
}
export function npcDesire(n:Pick<Soldier,'rank'|'loyal'|'sacked'|'trust'>,day:number,id:number){
 if(n.sacked)return 'Не давать бывшему начальству поводов'
 if(n.loyal)return 'Оправдать назначение без новой комиссии'
 if(n.trust<0)return 'Не оказаться крайним в чужом отчёте'
 return episode(n.rank,day+id)?.entry[0]??'Доработать без внеплановых заявок'
}
export function npcReadiness(n:Pick<Soldier,'trust'|'loyal'|'sacked'>,stance:State['stance']){
 return n.loyal||n.trust>=4?'Берёт дело без напоминаний':
  n.sacked||n.trust<0?stance==='bonus'?'Согласен, если премия не на бумаге':'Попросит уточнить приказ':
  stance==='harsh'?'Выполнит быстро, без инициативы':stance==='bonus'?'Оживился после обещания премии':'Ждёт конкретной задачи'
}
/** Only elective decrees use this bounded nudge. Campaign timers and rewards are unchanged. */
export function npcOrderDelay(crew:readonly Pick<Soldier,'trust'|'loyal'|'sacked'>[],stance:State['stance']){
 if(!crew.length)return 0
 const mean=crew.reduce((m,n)=>m+(n.loyal||n.trust>=4?-.6:n.sacked||n.trust<0?(stance==='bonus'?.15:.85):0),0)/crew.length
 return mean
}
export function npcExtraDialogue(s:State,id:number){
 const n=s.soldiers[id]
 if(!n||n.sacked||n.rank!==people[id]?.rank||n.quotes%4!==2)return
 const E=episode(n.rank,s.day+Math.floor(n.quotes/4)+id)
 if(E&&NPC_LIFE_EPISODES[n.rank-1][0]===id)return {request:E.entry[1],reply:E.entry[2]}
}
/** Local clients derive the same opportunities from their existing NPC snapshots.
 * Not a quest, not a save field, never written to the network. The call site
 * owns inspection/cutscene/menu priority and plays text even without a clip. */
export function createNpcAmbient(){
 let heard='',after=-Infinity
 let reply:{id:number,at:number,text:string}|undefined
 return (s:State,at:Point,time:number,enabled:boolean,held=-1)=>{
  if(!enabled){reply=undefined;return}
  const room=roomAt(at)?.[0]
  const scripted=chapters[s.rank-1]?.tasks[s.step]
  const current=scripted?.kind==='talk'?Number(scripted.target):-1
  const available=(id:number)=>{
   const n=s.soldiers[id]
   return !!n&&id!==held&&id!==current&&!n.sacked&&!n.move&&['idle','work'].includes(n.mode)&&
     !s.jobs.some(j=>j.crew.includes(id))&&roomAt(n)?.[0]===room&&dist(at,n)<=4.4&&line(at,n,s.rank,.03)
  }
  if(reply&&time>=reply.at){
   const q=reply;reply=undefined
   if(available(q.id))return {speakerId:'npc-'+q.id,lineId:'',text:q.text,name:people[q.id].name}
  }
  if(time<after)return
  const beat=Math.floor(s.minutes/28)
  if(s.minutes-beat*28>10)return
  const key=s.day+':'+beat
  if(key===heard)return
  const candidates=NPC_LIFE_EPISODES.flatMap(([id],i)=>{
   const n=s.soldiers[id]
   if(!available(id)||n.rank!==i+1)return []
   const E=episode(n.rank,s.day+beat)
   return E?[{id,n,E}]:[]
  }).sort((a,b)=>dist(at,a.n)-dist(at,b.n)||a.id-b.id)
  const hit=candidates[0]
  if(!hit)return
  heard=key;after=time+24_000
  const {id,n,E}=hit
  const peer=s.soldiers.findIndex((other,k)=>k!==id&&other.rank>0&&
   (n.rank===1?other.rank===1:other.rank<n.rank)&&dist(n,other)<2.8&&available(k))
  const side=peer>=0||beat%4!==0?'request':'reply'
  if(peer>=0)reply={id:peer,at:time+6200,text:[
   'Понял. Если спросят, это не второй экземпляр. Это первый с запасом.',
   'Записал. Если ручка опять пропадёт, считайте отметку устной.',
   'Сделаю. Скажите только, это до совещания или вместо?',
  ][(s.day+beat+peer)%3]}
  return {speakerId:'npc-'+id,lineId:npcLifeLineId(n.rank,E.variant,side),text:E.entry[side==='request'?1:2],name:people[id].name}
 }
}
