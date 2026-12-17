import type {Block} from './map.ts'

export const WORLD_BOUNDS={left:-48,right:48,north:-40,south:38} as const
export const ENTRANCE={width:2.6,height:2.64,wall:.32,outside:1.55,inside:1.4} as const

type Anchor=readonly [id:string,name:string,x:number,z:number]
export type PairLayout={
 title:string,wait:string,readout:string,shared?:true,a:readonly [number,number],b:readonly [number,number]
}
type InteriorProfile={
 sign:string,identifier:string,floor:string,accent:string,lamp:string,anchor:Anchor,pair?:PairLayout
}

export const INTERIOR_LAYOUT:Record<Block[0],InteriorProfile>={
 hq:{
  sign:'СВОДКА ДНЯ',identifier:'Диспетчерский зал',floor:'#776a55',accent:'#772d25',lamp:'#ffdba2',
  anchor:['inside-hq-board','У доски сводок',0,.4]
 },
 beds:{
  sign:'УГОЛОК ПРИКАЗОВ',identifier:'Ряды коек',floor:'#8e7760',accent:'#3f786b',lamp:'#ffe2ae',
  anchor:['inside-beds-notice','Доска объявлений казармы',0,0],
  pair:{title:'Сверка объявлений',wait:'Встаньте вдвоём на метки А и Б у доски.',readout:'Объявление № 404: пропавшее одеяло объявили командированным.',a:[-1.6,0],b:[1.6,0]}
 },
 food:{
  sign:'РАЗДАЧА',identifier:'Столы и раздача',floor:'#a48765',accent:'#a7562b',lamp:'#ffe1a3',
  anchor:['inside-food-servings','Зал раздачи',0,.15],
  pair:{title:'Чайная комиссия',wait:'Займите вдвоём метки А и Б между столами.',readout:'Чай одобрен. Сахар числится в резерве на случай особо торжественного кипятка.',a:[-1.55,1.35],b:[1.55,1.35]}
 },
 store:{
  sign:'УЧЁТ И ВЫДАЧА',identifier:'Проход между ящиками',floor:'#7f6d54',accent:'#8d672a',lamp:'#ffdda5',
  anchor:['inside-store-ledger','Стол складского учёта',0,0],
  pair:{shared:true,title:'Сверка ведомости',wait:'Встаньте вдвоём на метки А и Б у стола учёта.',readout:'Склад • Ведомость сверена. В наличии одна ведомость; остальное сверят по ней.',a:[-1.52,1.05],b:[1.52,1.05]}
 },
 club:{
  sign:'СЕГОДНЯ В КЛУБЕ',identifier:'Кинозал',floor:'#776168',accent:'#713b4d',lamp:'#f8c5a6',
  anchor:['inside-club-screen','Кинозал перед экраном',0,-.5],
  pair:{title:'Кинокомиссия',wait:'Займите вдвоём метки А и Б перед экраном.',readout:'Показ разрешён. Начальство попросило не вырезать свою фамилию из титров.',a:[-2.2,-.25],b:[2.2,-.25]}
 },
 wc:{
  sign:'УМЫВАЛЬНИКИ',identifier:'Кафель и кабинки',floor:'#7f958c',accent:'#4d7e74',lamp:'#e1f3df',
  anchor:['inside-wc-vestibule','Тамбур уборной',0,1.9]
 },
 med:{
  sign:'ПРИЁМНАЯ',identifier:'Приёмная и ширма',floor:'#9fa795',accent:'#5a8688',lamp:'#e1f4ee',
  anchor:['inside-med-waiting','Зона ожидания санчасти',0,.45],
  pair:{title:'Живая очередь',wait:'Встаньте вдвоём на метки А и Б у приёмной.',readout:'Вас двое. Очередь официально признали коллективом. Теперь нужна ведомость.',a:[-1.6,.9],b:[1.6,.9]}
 },
 gate:{
  sign:'ЖУРНАЛ ПРОПУСКОВ',identifier:'Стойка дежурного',floor:'#8b775b',accent:'#867039',lamp:'#ffe2a8',
  anchor:['inside-gate-counter','У стойки дежурного',0,0]
 },
 garage:{
  sign:'ВЕРСТАК',identifier:'Мастерская',floor:'#727c77',accent:'#e5af55',lamp:'#e4f0e2',
  anchor:['inside-garage-bench','Центральный проход мастерской',0,.3],
  pair:{title:'Выставка находок',wait:'Займите вдвоём метки А и Б у верстака.',readout:'Ключ на десять найден. Комиссия постановила немедленно его куда-нибудь положить.',a:[-2.2,-.15],b:[2.2,-.15]}
 },
 bath:{
  sign:'ПАРНАЯ',identifier:'Деревянные лавки',floor:'#8b684d',accent:'#a35c36',lamp:'#ffc997',
  anchor:['inside-bath-bench','Проход между лавками',0,0],
  pair:{title:'Проверка пара',wait:'Встаньте вдвоём на метки А и Б между лавками.',readout:'Пар принят. Протокол в двух экземплярах. Оба уже запотели.',a:[-1.3,-.25],b:[1.3,-.25]}
 },
 heat:{
  sign:'ДЕЖУРНЫЕ ПРИБОРЫ',identifier:'Котлы и трубы',floor:'#6e7270',accent:'#9e4e36',lamp:'#ffba82',
  anchor:['inside-heat-dials','Проход у котлов',0,0]
 },
 estate:{
  sign:'КАНЦЕЛЯРИЯ',identifier:'Реестр и печати',floor:'#8b7257',accent:'#69482f',lamp:'#ffdfb4',
  anchor:['inside-estate-ledger','У канцелярского реестра',0,.35],
  pair:{shared:true,title:'Два экземпляра',wait:'Встаньте вдвоём на метки А и Б у реестра.',readout:'Комендатура • Два экземпляра проштампованы. Теперь есть что потерять и что объявить оригиналом.',a:[-1.52,1.12],b:[1.52,1.12]}
 }
}
