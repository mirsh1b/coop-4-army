import {dist,places} from './map.ts'
import {DAY_MINUTES,routineAnchor,routineStopAt,type RoutinePlan} from './rank-routine.ts'
import type {State} from './sim.ts'

const WINDOWS=[
 {start:545,meet:583,end:633},
 {start:710,meet:748,end:803},
 {start:900,meet:939,end:997},
 {start:1065,meet:1104,end:1179},
] as const

type ErrandSpec={title:string,meet:string,pickup:string,leadRank:number,setup:string,lead:string,runner:string,finish:string,review?:{site:string,label:string}}

export const ERRANDS:readonly ErrandSpec[]=[
 {title:'Чай в двух экземплярах',meet:'inside-food-servings',pickup:'inside-beds-notice',leadRank:4,
  review:{site:'food',label:'Сверяет бланк у входа в столовую'},
  setup:'Старший подписал чайник. Младший выясняет, где у кипятка входящий номер.',
  lead:'Сверяет чай по ведомости',runner:'Ищет бланк для чайника',finish:'Чай получил исходящий номер. Пить теперь можно по заявке.'},
 {title:'Перепись пустых папок',meet:'inside-estate-ledger',pickup:'store',leadRank:7,
  review:{site:'bench',label:'Передаёт папки на промежуточную сверку'},
  setup:'Две папки пустые. Комиссия просит выяснить, в какой из них больше документов.',
  lead:'Проверяет пустые папки',runner:'Несёт опись пустых папок',finish:'Победила папка потяжелее. В ней лежал акт о том, что она пустая.'},
 {title:'Чей-то выходной',meet:'bench',pickup:'inside-gate-counter',leadRank:3,
  setup:'Младший нашёл выходной без подписи. Старший боится, что тот чей-то.',
  lead:'Принимает найденный выходной',runner:'Ищет владельца выходного',finish:'Выходной сдан в бюро находок. Забрать можно в рабочий день.'},
 {title:'Стул повышенной важности',meet:'post',pickup:'inside-garage-bench',leadRank:5,
  setup:'Начальство заказало место для обсуждения. Исполнитель понял задачу буквально.',
  lead:'Выбирает место для обсуждения',runner:'Собирает ведомость на стул',finish:'Стул на месте. Обсуждение перенесли: никто не хочет первым вставать.'},
 {title:'Обновление устава. Версия 0.9',meet:'inside-hq-board',pickup:'inside-beds-notice',leadRank:8,
  setup:'Штаб выпустил новый устав. Свежий лист объясняет, почему старый нельзя выбрасывать.',
  lead:'Сверяет редакцию устава',runner:'Собирает листы старой редакции',finish:'Версии совместимы: новая теперь лежит под старой.'},
 {title:'Смета на сквозняк',meet:'inside-gate-counter',pickup:'start',leadRank:4,
  review:{site:'barrier',label:'Сверяет показания сквозняка у шлагбаума'},
  setup:'Дежурный предложил закрыть дверь. Вместо ответа выдали форму на списание свежего воздуха.',
  lead:'Принимает смету на сквозняк',runner:'Собирает заявки на проветривание',finish:'Сквозняк согласован. Порывам свыше нормы выдали выговор.'},
 {title:'Суп, который был на совещании',meet:'inside-food-servings',pickup:'inside-gate-counter',leadRank:3,
  setup:'Старший требует накладную на суп. Младший установил: половник в курсе, но показаний не даёт.',
  lead:'Проверяет накладную на суп',runner:'Сверяет список пропавших половников',finish:'Суп нашли. Половник переводится в другой филиал подальше от свидетелей.'},
 {title:'Заявка на тишину',meet:'inside-club-screen',pickup:'yard',leadRank:6,
  setup:'Старший просит пять минут тишины. Младший уже громко собирает подписи.',
  lead:'Принимает заявку на тишину',runner:'Собирает разрешения не шуметь',finish:'Тишина утверждена. По случаю решения трубач получил внеочередную репетицию.'},
 {title:'Дырокол в отпуске',meet:'store',pickup:'bench',leadRank:5,
  setup:'Отдел снабжения ищет замену дыроколу. Тот оставил ответ: «Не пробиваю до понедельника».',
  lead:'Подбирает замену дыроколу',runner:'Собирает заявки на отверстия',finish:'Дырокол вернулся. Отпускный лист принесли с двумя лишними отверстиями.'},
 {title:'Собрание по поводу собраний',meet:'yard',pickup:'inside-hq-board',leadRank:6,
  review:{site:'flag',label:'Сверяет повестку у знамени'},
  setup:'Утверждают, кто утвердит следующее согласование. Младшему поручили найти начало этой фразы.',
  lead:'Готовит повестку собрания',runner:'Собирает подписи под повесткой',finish:'Постановили провести меньше собраний. Вопрос о количестве вынесли на следующее собрание.'},
 {title:'Фотоотчёт о выцветшей траве',meet:'flag',pickup:'grass',leadRank:4,
  review:{site:'yard',label:'Сверяет пробный кадр при дневном свете'},
  setup:'Старший хочет фото травы до и после. Младший обнаружил, что «до» было чёрно-белым.',
  lead:'Сверяет фотоотчёт',runner:'Ищет пробный кадр газона',finish:'В отчёте оба фото зелёные. Трава просит так же поправить её в реальности.'},
 {title:'Акт о пропавшем четверге',meet:'statue',pickup:'inside-beds-notice',leadRank:7,
  setup:'Старший велел считать день рабочим. Младший не смог выяснить, какой именно.',
  lead:'Принимает акт о пропавшем дне',runner:'Сверяет листки календаря',finish:'Четверг восстановлен в архиве. Дежурным на этот случай назначена среда.'},
 // Keep original positions: the numeric template index is stored in version-1 saves.
 {title:'Пересчёт мела',meet:'inside-beds-notice',pickup:'inside-garage-bench',leadRank:4,
  review:{site:'beds',label:'Сверяет половинки мела с ведомостью'},
  setup:'В описи числится один мел, а на доску положили две половины. Младшему велели выяснить, когда удвоился бюджет.',
  lead:'Сверяет опись мела у доски',runner:'Забирает ведомость на мел',finish:'Обе половины признали целым мелом. На недостачу пыли открыли отдельное дело.'},
 {title:'Талон без очереди',meet:'inside-food-servings',pickup:'inside-gate-counter',leadRank:3,
  review:{site:'bench',label:'Сверяет номера талонов по списку'},
  setup:'На входе выдали талон, чтобы не стоять в очереди. Теперь младший стоит в очереди за отметкой на талоне.',
  lead:'Принимает талоны у раздачи',runner:'Забирает талон на проходной',finish:'Талон приняли. Очередь теперь существует только на бумаге. Бумагу пока не выдали.'},
 {title:'Ключ от отсутствия',meet:'inside-hq-board',pickup:'store',leadRank:8,
  setup:'У пустого шкафа пропал ключ. Начальство переживает: без ключа нечем запереть пустоту.',
  lead:'Разбирает опись пустого шкафа',runner:'Сверяет связку ключей с описью',finish:'Ключ нашёлся в шкафу. В ведомости шкаф числится закрытым на самообслуживание.'},
] as const

export const ERRAND_CHOICES=[
 {id:'note',rank:1,label:'Помочь с записью',cost:0,rep:1,discipline:0},
 {id:'organize',rank:3,label:'Распределить обязанности',cost:0,rep:0,discipline:2},
 {id:'supplies',rank:6,label:'Выделить расходники',cost:2,rep:3,discipline:0},
 {id:'approve',rank:8,label:'Утвердить общий порядок',cost:1,rep:1,discipline:3},
] as const
export type ErrandChoice=typeof ERRAND_CHOICES[number]['id']
/** Version-1 saves may not have this optional ledger yet. One immutable assignment per window. */
export type RankErrandState={window:number,kind:number,lead:number,runner:number,visits?:0|1|2,choice?:ErrandChoice}
type ErrandWorld=Pick<State,'day'|'minutes'|'soldiers'|'jobs'|'rankErrand'>
type Pair={lead:number,runner:number}

export function errandWindow(s:Pick<State,'day'|'minutes'>){
 const index=WINDOWS.findIndex(w=>s.minutes>=w.start&&s.minutes<w.end)
 if(index<0)return null
 const w=WINDOWS[index]
 return {key:s.day*DAY_MINUTES+w.start,index,stage:(s.minutes<w.meet?'pickup':'handover') as 'pickup'|'handover',end:w.end}
}

const ORIGINAL_ERRANDS=12
const EXTRA_ERRAND_SLOTS=[2,1,3] as const

function templateFor(day:number,slot:number){
 const offset=Math.max(0,day-1)
 // On the last three days of a six-day rotation, replace one different window each day.
 // The other windows and all in-flight kinds retain their original selection.
 const rotation=offset%6-3
 return rotation>=0&&slot===EXTRA_ERRAND_SLOTS[rotation]?ORIGINAL_ERRANDS+rotation:(offset*5+slot*3)%ORIGINAL_ERRANDS
}

function occupancy(s:ErrandWorld,id:number){
 const n=s.soldiers[id]
 return !n||n.sacked||n.mode==='post'||n.mode==='follow'||(n.mode==='salute'&&n.wait>0)||s.jobs.some(j=>j.crew.includes(id))
}

function choosePair(s:ErrandWorld,kind:number,key:number,hold:ReadonlySet<number>):Pair{
 const spec=ERRANDS[kind]
 let best=Infinity,lead=-1,runner=-1
 // Seed breaks near-ties consistently while distance keeps appointments achievable.
 for(const [i,senior] of s.soldiers.entries()){
  if(senior.rank<spec.leadRank||hold.has(i)||occupancy(s,i))continue
  for(const [j,junior] of s.soldiers.entries()){
   if(junior.rank<1||junior.rank>=senior.rank||junior.rank>6||hold.has(j)||occupancy(s,j))continue
   const meeting=(routineAnchor(spec.meet,junior.rank)||routineAnchor('yard',junior.rank))!
   const pickup=routineAnchor(spec.pickup,junior.rank)||meeting
   const seed=(Math.imul(key+i*31,19)^Math.imul(j+13,29))>>>0
   const cost=dist(senior,meeting.point)+dist(junior,pickup.point)+seed%10
   if(cost<best){best=cost;lead=i;runner=j}
  }
 }
 return {lead,runner}
}

/** Host only, idempotent for a saved or in-flight window. A busy window is skipped, never queued or replayed. */
export function planRankErrand(s:ErrandWorld,hold:ReadonlySet<number>){
 const w=errandWindow(s)
 if(!w)return
 if(s.rankErrand?.window!==w.key){
  const kind=templateFor(s.day,w.index)
  s.rankErrand={window:w.key,kind,...choosePair(s,kind,w.key,hold),visits:0}
  return
 }
 const e=currentRankErrand(s)
 if(!e||e.choice||e.busy||hold.has(e.lead)||hold.has(e.runner))return
 const checkpoint=e.stage==='pickup'?e.pickup:e.stage==='review'?e.review:null
 if(checkpoint&&dist(s.soldiers[e.runner],checkpoint.point)<2.8)
  s.rankErrand={...s.rankErrand,visits:e.stage==='review'?2:1}
}

export function currentRankErrand(s:ErrandWorld){
 const w=errandWindow(s),memo=s.rankErrand
 if(!w||!memo||memo.window!==w.key)return null
 const spec=ERRANDS[memo.kind],senior=s.soldiers[memo.lead],junior=s.soldiers[memo.runner]
 if(!spec||!senior||!junior||senior.sacked||junior.sacked||junior.rank<1||senior.rank<=junior.rank||senior.rank<spec.leadRank)return null
 const meeting=(routineAnchor(spec.meet,Math.max(1,junior.rank))||routineAnchor('yard',Math.max(1,junior.rank)))!
 const rank=Math.max(1,junior.rank)
 const pickup=routineAnchor(spec.pickup,rank)||meeting
 const review=spec.review?routineAnchor(spec.review.site,rank)||meeting:null
 const busy=occupancy(s,memo.lead)||occupancy(s,memo.runner)
 const arrived=dist(senior,meeting.point)<3.15&&dist(junior,meeting.point)<3.15
 // A save from before checkpoint tracking can finish a handover already in place.
 const visits=memo.visits??(w.stage==='handover'&&arrived?(review?2:1):0)
 const stage=visits<1?'pickup':review&&visits<2?'review':'handover'
 const waiting=stage==='handover'&&arrived&&w.stage!=='handover'
 return {...w,...memo,spec,meeting,pickup,review,busy,stage,waiting,
  ready:stage==='handover'&&w.stage==='handover'&&!busy&&arrived&&!memo.choice}
}

export function canDiscussRankErrand(errand:ReturnType<typeof currentRankErrand>,declinedWindow?:number){
 return !!errand?.ready&&errand.key!==declinedWindow
}

export function rankErrandStops(s:ErrandWorld,hold:ReadonlySet<number>){
 const e=currentRankErrand(s)
 if(!e||e.choice||e.busy||hold.has(e.lead)||hold.has(e.runner))return null
 const lead=s.soldiers[e.lead],runner=s.soldiers[e.runner]
 const runnerSite=e.stage==='pickup'?e.pickup.site:e.stage==='review'?e.review!.site:e.meeting.site
 const runnerActivity=e.stage==='pickup'?e.spec.runner:e.stage==='review'?e.spec.review!.label:'Передаёт бумаги старшему'
 const actors:[number,RoutinePlan][]=[
  [e.lead,routineStopAt(s,lead,e.meeting.site,e.spec.lead,0,e.key)],
  [e.runner,routineStopAt(s,runner,runnerSite,runnerActivity,6,e.key)],
 ]
 return actors
}

export function errandChoiceText(choice:typeof ERRAND_CHOICES[number],s:Pick<State,'rep'|'discipline'>){
 const gain=(points:number,current:number,label:string,subject:string)=>{
  if(!points)return ''
  const effective=Math.max(0,Math.min(points,100-current))
  return effective?`+${effective} ${label}`:`${subject} уже на пределе`
 }
 return [choice.cost?`−${choice.cost} ₽`:'',gain(choice.rep,s.rep,'уважения','уважение'),
  gain(choice.discipline,s.discipline,'дисциплины','дисциплина')].filter(Boolean).join(' · ')
}

export function availableErrandChoices(s:Pick<State,'rank'|'rub'>){
 return ERRAND_CHOICES.filter(item=>item.rank<=s.rank&&item.cost<=s.rub)
}

/** Gameplay-only trade-off; no campaign points, shift credits, XP, or time are affected. */
export function settleRankErrand(s:State,window:number,value:unknown){
 const e=currentRankErrand(s)
 const option=availableErrandChoices(s).find(item=>item.id===value)
 if(!Number.isSafeInteger(window)||!e?.ready||e.key!==window||!option)return null
 s.rankErrand={window:e.window,kind:e.kind,lead:e.lead,runner:e.runner,visits:e.visits,choice:option.id}
 s.rub-=option.cost
 s.rep=Math.min(100,s.rep+option.rep)
 s.discipline=Math.min(100,s.discipline+option.discipline)
 return `${e.spec.title} • ${e.spec.finish} (${option.label})`
}

export function meetingLabel(site:string){return places[site]?.name||'Плац'}
