import {catalog,credit,reportId,newService,patrolRoute,qualified,type Service} from './service.ts'
import {ranks,people,chapters,decrees,type Task} from './content.ts'
import {incidents} from './jokes.ts'
import {dist,places,pt,route,clamp,clock,line,type Point} from './map.ts'
import {rankRoutine,routinePhaseLabel,type RoutinePlan} from './rank-routine.ts'
import {errandWindow,planRankErrand,rankErrandStops,settleRankErrand,type ErrandChoice,type RankErrandState} from './rank-errands.ts'

export type Soldier=Point & {
 rank:number, job:string, site:string, home:Point, path:Point[], yaw:number, wait:number, move:boolean,
 mode:'idle'|'walk'|'routine'|'work'|'follow'|'post'|'salute', loyal:boolean, sacked:boolean, quotes:number, trust:number
}
export type Mission={
 name:string, site:string, crew:number[], career:boolean, text:string, elapsed:number,
 phase:'march'|'work', duration:number, issuer:number
}
export type State={
 service:Service,version:number,rank:number,step:number, minutes:number,day:number, soldiers:Soldier[],
 rep:number,anger:number,discipline:number, xp:number, rub:number, issued:number, items:string[], medals:string[],
 jobs:Mission[], stance:'regular'|'bonus'|'harsh', log:string[], decree:number, food:number, energy:number, clean:number, cat:number, event:number, news:string,
 fired:number[], completed:string[], serial:number, rankErrand?:RankErrandState
}
export type Action=
 | {type:'drill',id:number,rank:number,token:number}
 | {type:'report',id:number,choice:number,rank:number}
 | {type:'routine',window:number,choice:ErrandChoice}
 | {type:'patrol',rank:number}
 | {type:'visit',rank:number,key:string}
 | {type:'certify',rank:number}
 | {type:'advance',seq:number,style?:number}
 | {type:'bond',id:number,style:number,n:number}
 | {type:'order',crew:number[],decree?:number,seq:number}
 | {type:'replace',id:number,seq:number}
 | {type:'unit',id:number,command:'follow'|'post'|'salute'|'free'|'assemble',point:Point}
 | {type:'rest',site:string}
 | {type:'stance',value:State['stance']}
 | {type:'swap',id:number,replace:number}
 | {type:'cancel',index:number}
export function cur(s:State):Task{
 const list=chapters[s.rank-1].tasks
 if(s.rank<10&&s.step===list.length-1&&!s.service.certified)return {kind:'duty',done:'Смена сдана.',title:'Закрой смену',detail:'V • Выполни программу и сдай смену.',target:'yard'}
 return list[s.step]
}
export const currentJob=(s:State)=>s.jobs.find(j=>j.career)
export const rankName=(n:number)=>ranks[n-1]?.title||'Вольнонаёмный'
export const xpCap=(s:State)=>chapters[s.rank-1].tasks.length*100
export const fear=(s:State)=>clamp((s.rank-1)*11+s.anger,0,100)
export const jobFor=(s:State,id:number)=>s.jobs.find(j=>j.crew.includes(id))
export const commands=(s:State,id:number)=>s.soldiers[id]?.rank>0 && s.soldiers[id].rank<s.rank
export const under=(s:State)=>s.soldiers.map((_,i)=>i).filter(i=>commands(s,i))
export const free=(s:State)=>under(s).filter(i=>!jobFor(s,i))
export const availableSlots=(s:State)=>ranks[s.rank-1].slots-s.jobs.reduce((n,j)=>n+j.crew.length,0)
export function initial():State {
 const soldiers:Soldier[]=people.map((p,i)=>{
  const home=places[p.site]
  return {...pt(home.x,home.z),rank:p.rank,job:p.job,site:p.site,home:pt(home.x,home.z),path:[],yaw:i?Math.atan2(-home.x,-home.z):0,
   wait:i%5+3,move:false,mode:'idle',loyal:false,sacked:false,trust:0,quotes:0}
 })
 return {service:newService(),version:1,rank:1,step:0,minutes:8*60+45,day:1,soldiers,
  rep:50,anger:0,discipline:60,xp:0,rub:3,issued:0,items:['Военный билет'],medals:[],
  jobs:[],stance:'regular',log:[],decree:0,food:90,energy:100,clean:80,cat:0,event:-1,news:'',fired:[],completed:[],serial:0}
}
function record(s:State,text:string){
 s.log.unshift(clock(s.minutes)+'   '+text)
 s.log.length=Math.min(25,s.log.length)
}
function award(s:State,title:string){
 if(s.medals.includes(title))return
 s.medals.push(title);record(s,'★ '+title)
}
function attitude(s:State,style:number){
 s.rep=clamp(s.rep+[3,-3,1][style],0,100)
 s.discipline=clamp(s.discipline+[0,3,-2][style],0,100)
 s.anger=clamp(s.anger+[0,2,1][style],0,18)
 if(s.rep>=90)award(s,'Батя')
}
function add(s:State,item:string){if(!s.items.includes(item))s.items.push(item)}
function advance(s:State,style=0){
 const t=cur(s)
 if(!t)return
 s.completed.push(t.title);s.serial++
 record(s,t.title+'   +100 ОП')
 if(t.kind==='talk'){
  attitude(s,style)
  s.soldiers[Number(t.target)].trust+=style===0?2:1
  if(t.target===1){add(s,'Ёршик');add(s,'Ведро')}
  if(t.target===7)add(s,'Нож')
  if(t.target===5)add(s,'Валик')
 }
 if(t.target==='bowl2'){award(s,'Боевое крещение');s.clean=35}
 if(t.target==='pot'&&t.kind==='order')award(s,'Картофельный магнат')
 if(t.kind==='sign'){s.anger+=1; s.issued++}
 s.rub+=s.rank;s.step++;s.xp+=100
 if(s.step===chapters[s.rank-1].tasks.length) {
  s.rank++;s.step=0;s.xp=0;s.service=newService()
  record(s,'Повышение • '+rankName(s.rank))
  if(s.rank===2)award(s,'Одна лычка — уже власть')
  if(s.rank===4)add(s,'Свисток')
  if(s.rank===6)add(s,'Пропуск в клуб')
  if(s.rank===7)add(s,'Ключи от кабинета')
  if(s.rank===8)add(s,'Пропуск в штаб')
  if(s.rank===10){add(s,'Золотой ёршик');award(s,'Дослужился')}
 }
 recallTaskNpc(s)
}

function recallTaskNpc(s:State){
 const t=cur(s)
 if(t?.kind!=='talk')return
 const id=Number(t.target)
 const n=s.soldiers[id]
 // An accepted room order owns its participants until it finishes.
 if(jobFor(s,id))return
 walk(n,n.home)
 n.wait=0
}

function walk(n:Soldier,p:Point){
 n.path=route(n,p);n.mode='walk'
}
function release(n:Soldier){n.mode='idle';n.path=[];n.wait=2;n.move=false}
export const formation=(p:Point,k:number,len:number)=>{
 if(len===1)return pt(p.x,p.z)
 const cols=Math.min(4,len)
 return pt(p.x+(k%cols-(cols-1)/2)*.86,p.z+Math.floor(k/cols)*.95)
}
export function autoCrew(s:State,count:number){
 const score=(id:number)=>{
  const n=s.soldiers[id]
  return n.trust+(n.loyal?20:0)+n.rank
 }
 return free(s).sort((a,b)=>score(b)-score(a)).slice(0,count)
}
export function manager(s:State){
 return autoCrew(s,people.length).find(i=>s.soldiers[i].loyal)
}
function dispatch(s:State,job:Mission){
 s.jobs.push(job)
 job.crew.forEach((id,k)=>{
  const n=s.soldiers[id]
  walk(n,formation(places[job.site],k,job.crew.length))
  n.wait=0
 })
 s.issued++
 record(s,'Отдан приказ • '+job.name)
}
function replace(s:State,old:number,id:number){
 const n=s.soldiers[old],a=s.soldiers[id]
 const previous=n.job
 n.rank=1;n.job='Вне штата';n.sacked=true;n.loyal=false;n.site='bench'
 n.home=pt(10+(s.fired.length%4)*1.3,15+Math.floor(s.fired.length/4))
 walk(n,n.home)
 a.job=old===6?'Личный адъютант':previous
 a.rank=Math.min(s.rank-1,people[old].rank)
 a.site=people[old].site;a.home=pt(places[a.site].x,places[a.site].z)
 a.loyal=true;a.trust+=4;a.sacked=false
 walk(a,a.home)
 s.fired.push(old)
 record(s,people[old].name+' снят с поста • назначение: '+people[id].name)
}
export const candidates=(s:State)=>free(s).filter(id=>!s.soldiers[id].loyal&&!s.soldiers[id].sacked)
export function apply(s:State,a:Action,issuer=0):boolean {
 const t=cur(s)
 if('seq' in a && a.seq!==s.serial)return false
 switch(a.type){
 case 'routine':{
  const result=settleRankErrand(s,a.window,a.choice)
  if(!result)return false
  record(s,result)
  return true}
 case 'report':{
  if(a.rank!==s.rank||a.id<0||reportId(s)!==a.id||![0,1,2].includes(a.choice))return false
  s.service.resolved=Math.floor(s.service.time/53)
  s.service.report++
  if(a.choice===0){s.anger++;s.rep=Math.max(0,s.rep-2);s.discipline=Math.min(100,s.discipline+5)}
  if(a.choice===1)s.rub+=8
  if(a.choice===2){s.rep=Math.min(100,s.rep+5);s.discipline=Math.max(0,s.discipline-2)}
  record(s,incidents[a.id][4+a.choice])
  if(s.service.report===4)award(s,'Телефон доверия')
  return true}
 case 'patrol':
  if(a.rank!==s.rank||s.service.patrol.length)return false
  s.service.patrol=patrolRoute(s);return true
 case 'visit':
  if(a.rank!==s.rank||!s.service.patrol.length||s.service.patrol[0]!==a.key)return false
  s.service.patrol.shift()
  if(!s.service.patrol.length){credit(s,1);s.rub+=4;record(s,'Обход завершён')}
  return true
 case 'drill':
  if(a.rank!==s.rank||!catalog(s.rank).includes(a.id)||[1,11].includes(a.id)||s.service.tokens[issuer]!==a.token)return false
  s.service.tokens[issuer]++;credit(s,a.id);s.rub+=2
  if(a.id===7||a.id===12){s.discipline=Math.min(100,s.discipline+2);s.rep=Math.min(100,s.rep+1)}
  if(s.service.score===15)award(s,'Передовик смены')
  return true
 case 'certify':
  if(a.rank!==s.rank||t?.kind!=='duty'||!qualified(s))return false
  s.service.certified=true;record(s,'Аттестация пройдена')
  recallTaskNpc(s)
  return true
 case 'advance':
  if(!t||t.kind==='duty'||t.kind==='order'||t.kind==='replace'||(a.style!==undefined&&![0,1,2].includes(a.style)))return false
  advance(s,a.style);return true
 case 'bond': {
  const n=s.soldiers[a.id]
  if(!n||n.quotes!==a.n||![0,1,2].includes(a.style))return false
  n.quotes++;n.trust=clamp(n.trust+(a.style===1?-1:1),-10,30)
  if(a.id===9){s.cat++;if(s.cat===3)award(s,'Служу коту')}
  else attitude(s,a.style)
  if(n.trust===4) {award(s,'Свои люди');s.rub+=5}
  return true}
 case 'order':{
  if(!Array.isArray(a.crew)||!a.crew.length||a.crew.length>availableSlots(s)||a.crew.length!==new Set(a.crew).size||!a.crew.every(i=>free(s).includes(i)))return false
  const side=a.decree===undefined?undefined:decrees[a.decree]
  if(!side && (t?.kind!=='order'||currentJob(s)||a.crew.length!==t.count))return false
  const [site,name,text]=side||[String(t.target),t.title,t.done]
  const loyal=a.crew.filter(id=>s.soldiers[id].loyal||s.soldiers[id].trust>=3).length
  const cost=a.crew.length*2
  if(s.stance==='bonus'&&s.rub<cost)return false
  if(s.stance==='bonus'){s.rub-=cost;s.rep=Math.min(100,s.rep+5);a.crew.forEach(id=>s.soldiers[id].trust++)}
  if(s.stance==='harsh'){s.anger++;s.rep=Math.max(0,s.rep-4);s.discipline=Math.min(100,s.discipline+3)}
  const duration=Math.max(2,(side?7:4)+s.rank*.35-loyal*.72+(s.rep<25?3:0)-(side?a.crew.length*.6:0)-(s.stance==='harsh'?2.5:s.stance==='bonus'?1.5:0))
  dispatch(s,{name,site,text,crew:[...a.crew],elapsed:0,duration,phase:'march',career:!side,issuer})
  return true}
 case 'replace':
  if(t?.kind!=='replace'||!candidates(s).includes(a.id)||jobFor(s,Number(t.target)))return false
  replace(s,Number(t.target),a.id);advance(s);return true
 case 'unit': {
  if(!free(s).includes(a.id)||!['follow','post','salute','free','assemble'].includes(a.command))return false
  const n=s.soldiers[a.id]
  release(n)
  if(a.command==='assemble'){
   if(!a.point||!Number.isFinite(a.point.x)||!Number.isFinite(a.point.z))return false
   walk(n,pt(clamp(a.point.x,-47,47),clamp(a.point.z,-39,37)));n.mode='post'
  }
  else if(a.command!=='free')n.mode=a.command
  n.wait=a.command==='follow'?0:5
  return true}
 case 'rest':{
  if(a.site==='pot'||(a.site==='rest'&&s.rank>=6)){
   if(s.rub<1)return false
   s.food=100;s.energy=clamp(s.energy+12,0,100);s.rub--
  }else if(a.site==='bunk'){
   s.energy=100;s.minutes+=120
  }else if(a.site==='bath'||a.site==='sink'){s.clean=100}
  else if(a.site==='doc')s.energy=100
  else return false
  record(s,'Привал • '+places[a.site].name)
  return true}
 case 'stance':
  if(s.rank<3||!['regular','bonus','harsh'].includes(a.value))return false
  s.stance=a.value
  return true
 case 'swap': {
  if(s.rank!==10||!free(s).includes(a.id)||!candidates(s).includes(a.replace)||!s.soldiers[a.id].loyal)return false
  const old=s.soldiers[a.id],next=s.soldiers[a.replace]
  next.job=old.job;next.rank=old.rank;next.site=old.site;next.home={...old.home}
  next.loyal=true;next.trust+=3;walk(next,next.home)
  old.rank=1;old.job='В резерве';old.loyal=false;old.trust-=3;old.site='yard'
  old.home=pt(3,3);walk(old,old.home)
  record(s,'Кадровый резерв • '+people[a.id].name+' → '+people[a.replace].name)
  return true}
 case 'cancel': {
  const j=s.jobs[a.index]
  if(!j)return false
  j.crew.forEach(i=>release(s.soldiers[i]))
  s.jobs.splice(a.index,1);record(s,'Отмена • '+j.name);return true}
 }
 return false
}


const notices=[
 'Внимание! Проводится проверка громкоговорителя. Кто не слышит, поднимите руку.',
 'Товарищи, найден правый сапог. Хозяину подойти к штабу на левой ноге.',
 'Кабачков! Выйди из медпункта. У тебя уже вырезали аппендицит. Во вторник. Дважды.',
 'На плацу забыли здравый смысл. Владелец, блядь, отзовись, он тут третий год лежит.',
 'Срочное объявление. Срочность закончилась, пока искали микрофон. Разойдись.',
 'Вчера в столовой видели мясо. Свидетелям явиться в санчасть для коллективного освидетельствования.',
 'Приказ о запрете слухов отменяется. По слухам.',
 'Пропал кот. Особые приметы — на кличку не отзывается, на командование плюёт. Очень похож на прапорщика.',
 'Кто подписал у дежурного мою фотографию «До приёма таблеток»? Зайдите, суки. Покажу после.',
 'Внимание. Прапорщик просит вернуть пропавший инвентарь. Себе. Домой. Адрес у водителя.',
 'В связи с нехваткой времени свободное время переносится на время вашего следующего свободного времени.',
 'Согласно новому приказу, смех без причины приравнивается к сокрытию причины.'
]
function complete(s:State,j:Mission){
 for(const i of j.crew){release(s.soldiers[i]);s.soldiers[i].trust++}
 s.jobs.splice(s.jobs.indexOf(j),1)
 if(j.site==='bowl2'&&j.crew.includes(0))award(s,'Карма')
 if(j.career)advance(s)
 else{ credit(s,11);s.rub+=3;s.decree++;if(s.decree===5)award(s,'Издатель указов') }
 record(s,j.text)
}
export function shift(minutes:number){return routinePhaseLabel(minutes)}

// The global path finder also serves scripted events. Ambient walking must
// not use a shortcut through a building the resident can't access.
function routinePath(n:Soldier,to:Point){
 const points=route(n,to)
 if(!points.length||dist(points[points.length-1],to)>.65)return []
 let from:Point=n
 for(const point of points){
  if(!line(from,point,Math.max(1,n.rank),.23))return []
  from=point
 }
 return points
}

export function tick(s:State,dt:number,player:Point,held=-1,onDuty=true,routineHold?:ReadonlySet<number>){
 if(onDuty)s.service.time+=dt
 s.minutes+=dt*1.12
 if(s.minutes>=1440){s.day++;s.minutes-=1440}
 s.food=Math.max(0,s.food-dt*.077);s.energy=Math.max(0,s.energy-dt*.06);s.clean=Math.max(0,s.clean-dt*.045)
 const event=Math.floor((s.minutes+1440*s.day)/82)
 if(event!==s.event){s.event=event;s.news=notices[event%notices.length]}
 const task=cur(s),focus=task?.kind==='talk'?Number(task.target):-1
 let errands:Map<number,RoutinePlan>|undefined
 if(errandWindow(s)){
  const hold=new Set(routineHold)
  if(held>=0)hold.add(held)
  if(focus>=0)hold.add(focus)
  planRankErrand(s,hold)
  const stops=rankErrandStops(s,hold)
  if(stops)errands=new Map(stops)
 }
 for(const [i,n] of s.soldiers.entries()){
  const job=jobFor(s,i)
  n.move=false
  if(i===held&&!job){n.yaw=Math.atan2(player.x-n.x,player.z-n.z);continue}
  if(!job&&routineHold?.has(i))continue
  n.wait-=dt
  if(!job&&n.mode==='follow'&&n.wait<0){
   const f=pt(player.x+((i%3)-1)*1.25,player.z+1.5)
   n.path=dist(f,n)>1.1?route(n,f):[]
   n.wait=.7
  }
  if(!job&&n.mode==='routine'&&n.path.length&&n.wait<=0){
   const next=errands?.get(i)||rankRoutine(s,n,i)
   // Only ambient paths can be redirected at a phase boundary. Explicit
   // campaign or player routes keep their normal ownership.
   if(dist(n.path[n.path.length-1],next.point)>.8)n.path=routinePath(n,next.point)
   n.wait=n.path.length?2:5+i%4
  }
  if(n.path.length){
   const p=n.path[0],d=dist(n,p)
   const speed=job?4.3+n.rank*.1+(n.loyal?1:0)+s.discipline*.009+fear(s)*.005:n.mode==='follow'?5:i===focus?3.5:2.1+n.rank*.058
   const m=Math.min(1,dt*speed/(d||1))
   if(d>.03)n.yaw=Math.atan2(p.x-n.x,p.z-n.z)
   n.x+=(p.x-n.x)*m;n.z+=(p.z-n.z)*m;n.move=true
   if(m>=1||d<.01)n.path.shift()
   continue
  }
  if(job){n.mode=job.phase==='work'?'work':'salute';continue}
  if(n.mode==='post'||n.mode==='follow')continue
  if(n.mode==='salute'&&n.wait>0)continue
  if(n.mode==='walk'||n.mode==='routine'||n.mode==='salute')n.mode='idle'
  if(i===focus){
   if(dist(n,n.home)>1.4&&n.wait<=0){walk(n,n.home);n.wait=3}
   else if(dist(n,player)<3.8)n.yaw=Math.atan2(player.x-n.x,player.z-n.z)
   continue
  }
  if(n.wait>0){
   if(n.mode==='idle'&&dist(n,player)<2.4)n.yaw=Math.atan2(player.x-n.x,player.z-n.z)
   continue
  }
  const plan=errands?.get(i)||rankRoutine(s,n,i)
  if(dist(n,plan.point)>.8){
   n.path=routinePath(n,plan.point)
   n.mode=n.path.length?'routine':'idle'
   n.wait=n.path.length?2:5+i%4
  }else{
   n.mode=plan.pose
   if(dist(n,plan.facing)>.06)n.yaw=Math.atan2(plan.facing.x-n.x,plan.facing.z-n.z)
   n.wait=2+i%5*.25
  }
 }
 for(const j of [...s.jobs]){
  j.elapsed+=dt
  if(j.phase==='march'){
   if(j.crew.every(i=>!s.soldiers[i].path.length)){
    j.phase='work';j.elapsed=0
   }
  }else if(j.elapsed>=j.duration)complete(s,j)
 }
}

