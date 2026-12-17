export const minutes=[4,5,6,6,7,7,8,8,9,0]
export const activities=[
 ['Найти комплект','Ищи одинаковые пары среди личных вещей.'],
 ['Маршрут по части','Пройди пять точек на местности в указанном порядке.'],
 ['Кухонный конвейер','Разбери поставку, пока продукты не унесли обратно.'],
 ['Связь с ротой','Запомни сигнал и передай его без ошибок.'],
 ['Строевой смотр','Выстрой отделение в одну сторону.'],
 ['Выдать наряды','Распредели бойцов между постами по заявке.'],
 ['Кадровый резерв','Собери цепочку командования по старшинству.'],
 ['Сводка происшествий','Удержи баланс дисциплины, снабжения и уважения.'],
 ['Инвентаризация','Найди расхождения в двух ведомостях.'],
 ['Селектор штаба','Восстанови сеть связи, поворачивая секции.'],
 ['Заседание комиссии','Определи виновника, сопоставив показания.'],
 ['Приказ по части','Выбирай исполнителей для срочных задач в меню Q.'],
 ['Приём граждан','Разрешай споры личного состава одним росчерком пера.']
] as const
export const courses=[
 [0,1,2], [2,3,11], [3,4,1], [4,5,11], [6,5,8], [7,6,4], [8,7,5], [9,7,6], [10,9,7], [12,10,9]
]
export const duties=['Санитарная команда','Помощник по кухне','Школа младшего состава','Дежурный по роте','Кадровый контроль','Хозяйственная служба','Ревизия имущества','Оперативное совещание','Аттестационная комиссия','Приёмный день']
export const stations=['statue','sport','heat','garage','forest','bench','flag','drill','bath','med','water','barrier','truck','club','food','store','beds','grass','post','tree']
export function newService(){
 return {resolved:-1,report:0,time:0,wins:activities.map(()=>0),tokens:[0,0,0,0],certified:false,patrol:[] as string[],score:0}
}
export type Service=ReturnType<typeof newService>&{sharedCredit?:number}
type Base={rank:number,service:Service}
export function reportId(s:Base){
 const period=Math.floor(s.service.time/53)
 return period>0&&period>s.service.resolved?(s.rank*5+period*7)%16:-1
}
export function remaining(s:Base){return Math.max(0,minutes[s.rank-1]*60-s.service.time)}
export function timeText(t:number){
 const n=Math.ceil(Math.max(t,0));return Math.floor(n/60)+':'+String(n%60).padStart(2,'0')
}
export function quota(rank:number,id:number){
 return id===1?2:id===7||id===12||id===11||id===9||id===4?3:id===10||rank>4?4:3
}
export function courseCredits(s:Base,id:number){
 return s.service.wins[id]+(s.service.sharedCredit===id&&s.rank<10&&id!==1?1:0)
}
/** An actual shared result may replace one repetition, but never a whole course or active time. */
export function sharedCreditCandidate(s:Base){
 if(s.rank<1||s.rank>=10||s.service.certified||s.service.sharedCredit!==undefined)return undefined
 let id:number|undefined,left=0
 for(const course of courses[s.rank-1]){
  const need=quota(s.rank,course)-courseCredits(s,course)
  if(course!==1&&need>left){id=course;left=need}
 }
 return id
}
export function creditSharedService(s:Base){
 const id=sharedCreditCandidate(s)
 if(id!==undefined)s.service.sharedCredit=id
 return id
}
export function passed(s:Base){return courses[s.rank-1].filter(id=>courseCredits(s,id)>=quota(s.rank,id)).length}
export function qualified(s:Base){return passed(s)===3&&remaining(s)===0}
export function catalog(rank:number){
 return [...new Set(courses.slice(0,rank).reverse().flat())]
}
export function credit(s:Base,id:number){
 s.service.wins[id]++
 s.service.score++
}
export function patrolRoute(s:Base){
 const seed=s.rank*7+s.service.wins[1]*3
 return [0,7,13,3,11].map(k=>stations[(seed+k)%stations.length])
}
