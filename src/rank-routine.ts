import {blocked,line,places,pt,TAU,type Point} from './map.ts'

export const DAY_MINUTES=24*60
const DAY_WINDOWS=[
 [0,'night','Отбой'],[360,'wake','Подъём'],[420,'stretch','Зарядка'],
 [480,'breakfast','Завтрак'],[540,'rollCall','Построение'],[600,'morning','Занятия'],
 [780,'lunch','Обед'],[840,'afternoon','Наряд'],[1020,'break','Отдых'],
 [1140,'dinner','Ужин'],[1200,'evening','Поверка'],[1320,'night','Отбой'],
] as const
export type RoutinePhase=typeof DAY_WINDOWS[number][1]
type Clock={day:number,minutes:number}
type Resident={rank:number,site:string,home:Point,sacked:boolean,job:string}
type Pose='idle'|'work'
type Stop={sites:readonly string[],activity:string,pose:Pose}
export type RoutinePlan={phase:RoutinePhase,site:string,point:Point,facing:Point,activity:string,pose:Pose}

const HOME='@assignment'
const go=(sites:readonly string[],activity:string,pose:Pose='work'):Stop=>({sites,activity,pose})
const pause=(sites:readonly string[],activity:string)=>go(sites,activity,'idle')

/** Existing permanent assignment and save format stay untouched. Each row describes a different shift by rank. */
const RANK_SHIFTS:readonly {morning:Stop,afternoon:Stop,evening:Stop}[]=[
 {morning:go([HOME,'grass'],'Разбирает хозяйственные мелочи'),afternoon:go([HOME,'store','bin'],'Возвращает выданный инвентарь'),evening:go(['yard','inside-beds-notice'],'Сверяет список присутствующих')},
 {morning:go([HOME,'inside-garage-bench'],'Проверяет отметки смены'),afternoon:go(['store','inside-gate-counter',HOME],'Разносит ведомости'),evening:go(['yard','inside-beds-notice'],'Собирает отметки для дежурного')},
 {morning:go(['sport',HOME],'Ведёт список учебной группы'),afternoon:go(['flag','inside-food-servings',HOME],'Разбирает очередь по списку'),evening:go(['yard','post'],'Сверяет ведомость группы')},
 {morning:go([HOME,'inside-gate-counter'],'Принимает смену дежурного'),afternoon:go(['store','inside-beds-notice',HOME],'Проверяет хозяйственные заявки'),evening:go(['yard','post'],'Подводит итоги нарядов')},
 {morning:go([HOME,'inside-gate-counter'],'Сверяет заявки по постам'),afternoon:go(['inside-gate-counter','post',HOME],'Принимает отчёты дежурных'),evening:go(['yard','post'],'Сводит отчёты дежурных')},
 {morning:go([HOME,'inside-beds-notice'],'Ведёт ведомость казармы'),afternoon:go(['inside-club-screen','store',HOME],'Проверяет заявки на снабжение'),evening:go(['post',HOME],'Сверяет отчёт по казарме')},
 {morning:go([HOME,'inside-estate-ledger'],'Подписывает выдачу имущества'),afternoon:go(['inside-estate-ledger','store',HOME],'Сверяет инвентарные описи'),evening:go(['inside-estate-ledger',HOME],'Закрывает книгу выдачи')},
 {morning:go(['inside-hq-board',HOME],'Готовит дневной разбор'),afternoon:go(['inside-hq-board','post',HOME],'Собирает сводки отделений'),evening:go(['inside-hq-board','post'],'Проверяет сводку командования')},
 {morning:go(['inside-hq-board','statue',HOME],'Созывает комиссию'),afternoon:go(['inside-estate-ledger','inside-hq-board'],'Сверяет акты комиссии'),evening:go(['inside-hq-board',HOME],'Подписывает итог комиссии')},
 {morning:go([HOME,'inside-hq-board'],'Распределяет ответственность'),afternoon:go(['inside-hq-board','post'],'Принимает общую сводку'),evening:go(['inside-hq-board','post',HOME],'Закрывает журнал части')},
]

const PUBLIC_REST=pause(['bench','tree','sport'],'На перерыве')
const MEAL=pause(['inside-food-servings','food'],'На приёме пищи')
const SENIOR_MEAL=pause(['inside-club-screen','inside-food-servings','food'],'На приёме пищи')
const JUNIOR_BUNK=pause(['inside-beds-notice','beds',HOME],'Ночной отдых')
const SENIOR_BUNK=pause(['inside-club-screen',HOME],'Ночной отдых')
const NIGHT_DUTY=go(['inside-gate-counter','start',HOME],'Заполняет ночной журнал')
const WAKE=go(['inside-beds-notice','beds',HOME],'Готовится к смене')
const STRETCH=go(['sport','yard'],'На зарядке')
const REVIEW=go(['yard','post',HOME],'Принимает построение')
const ROLL=pause(['yard','flag'],'На построении')
const RESERVE=pause([HOME,'bench'],'На перерыве в резерве')
const CIVIL_DAY=go([HOME],'Работает на своём месте')
const CIVIL_NIGHT=pause([HOME],'На отдыхе')
const CAT_SITES=['tree','food','bench','post'] as const

/** Optional map anchors (same XZ registry as objectives); public exterior fallback on old maps. */
const INTERIORS:Record<string,{rank:number,outside:string}>={
 'inside-beds-notice':{rank:1,outside:'beds'},
 'inside-food-servings':{rank:1,outside:'food'},
 'inside-med-waiting':{rank:1,outside:'med'},
 'inside-garage-bench':{rank:1,outside:'garage'},
 'inside-gate-counter':{rank:1,outside:'gate'},
 'inside-club-screen':{rank:6,outside:'club'},
 'inside-estate-ledger':{rank:7,outside:'estate'},
 'inside-hq-board':{rank:8,outside:'hq'},
}

function windowAt(minutes:number){
 const mod=((minutes%DAY_MINUTES)+DAY_MINUTES)%DAY_MINUTES
 for(let i=DAY_WINDOWS.length-1;i>0;i--)if(mod>=DAY_WINDOWS[i][0])return i
 return 0
}
/** The public clock uses the exact traditional labels; NPCs stagger their handover. */
export function routinePhase(minutes:number){return DAY_WINDOWS[windowAt(minutes)][1]}
export function routinePhaseLabel(minutes:number){return DAY_WINDOWS[windowAt(minutes)][2]}

function hash(day:number,window:number,id:number){
 let n=Math.imul(day+11,0x9e3779b1)^Math.imul(window+1,0x85ebca77)^Math.imul(id+17,0xc2b2ae3d)
 n=Math.imul(n^(n>>>16),0x7feb352d)
 n=Math.imul(n^(n>>>15),0x846ca68b)
 return (n^(n>>>16))>>>0
}

export function routineAnchor(site:string,rank:number):{site:string,point:Point}|null{
 const interior=INTERIORS[site]
 const target=interior&&(!places[site]||rank<interior.rank)?interior.outside:site
 if(places[target]&&!blocked(places[target],rank,.29))return {site:target,point:places[target]}
 if(interior&&places[interior.outside]&&!blocked(places[interior.outside],rank,.29))
  return {site:interior.outside,point:places[interior.outside]}
 return null
}

function findStop(stop:Stop,n:Resident,id:number,variation:number){
 const slot=(id*17+variation%6)%24,a=slot%12/12*TAU
 const ring=slot<12?1.15:2.35
 for(let i=0;i<stop.sites.length;i++){
  const candidate=stop.sites[(i+variation)%stop.sites.length]
  const anchor=candidate===HOME&&!blocked(n.home,Math.max(1,n.rank),.29)?{site:n.site,point:n.home}:
   candidate!==HOME?routineAnchor(candidate,Math.max(1,n.rank)):null
  if(!anchor)continue
  for(const distance of [ring,ring*.55,0]){
   const point=pt(anchor.point.x+Math.cos(a)*distance,anchor.point.z+Math.sin(a)*distance)
   if(!blocked(point,Math.max(1,n.rank),.29)&&line(anchor.point,point,Math.max(1,n.rank),.24)){
    return {site:anchor.site,point,facing:anchor.point}
   }
  }
 }
 return {site:n.site,point:n.home,facing:n.home}
}

function stopFor(phase:RoutinePhase,n:Resident,id:number,day:number){
 if(n.sacked||n.site==='yard'&&n.rank===1&&n.job==='В резерве')return RESERVE
 if(!n.rank)return phase==='night'?CIVIL_NIGHT:CIVIL_DAY
 const shift=RANK_SHIFTS[Math.min(10,n.rank)-1]
 if(phase==='night')return n.rank>=2&&n.rank<=6&&(id+day)%5===0?NIGHT_DUTY:n.rank>=7?SENIOR_BUNK:JUNIOR_BUNK
 if(phase==='wake')return n.rank>=7?shift.morning:WAKE
 if(phase==='stretch')return n.rank>=4?REVIEW:STRETCH
 if(phase==='breakfast'||phase==='lunch'||phase==='dinner')return n.rank>=6?SENIOR_MEAL:MEAL
 if(phase==='rollCall')return n.rank>=3?REVIEW:ROLL
 if(phase==='morning')return shift.morning
 if(phase==='afternoon')return shift.afternoon
 if(phase==='evening')return shift.evening
 return PUBLIC_REST
}

/** Shared interior/offset handling for actual short visits between two scheduled actors. */
export function routineStopAt(s:Clock,n:Resident,site:string,activity:string,seat:number,variation:number):RoutinePlan{
 const stop=go([site],activity)
 return {...findStop(stop,n,seat,variation),phase:routinePhase(s.minutes),activity,pose:stop.pose}
}

/** Pure schedule used on the host. The server already snapshots positions, paths, and mode. */
export function rankRoutine(s:Clock,n:Resident,id:number):RoutinePlan{
 // Stable daily offsets prevent everyone changing station on the same frame.
 const at=s.minutes+(hash(s.day,0,id)%17-8)
 const day=s.day+Math.floor(at/DAY_MINUTES)
 const window=windowAt(at),phase=DAY_WINDOWS[window][1]
 const variation=hash(day,window,id)
 const stop=id===9?pause([CAT_SITES[Math.floor(s.minutes/40)%CAT_SITES.length]||CAT_SITES[0]],'Занят важными кошачьими делами'):stopFor(phase,n,id,day)
 return {...findStop(stop,n,id,variation),phase,activity:stop.activity,pose:stop.pose}
}
