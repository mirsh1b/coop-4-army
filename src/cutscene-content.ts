import {places} from './map.ts'

export type Vec3=[number,number,number]
export type CutsceneShot={anchor:string;from:Vec3;to:Vec3;look:Vec3;fov:number;mark?:Vec3}
export type CutsceneLine={id:string;speakerId:`npc-${number}`|'narrator';speaker:string;text:string}
export type CutsceneBeat={ms:number;shot:CutsceneShot;line?:CutsceneLine}
export type CutsceneId='gate'|'canteen'|'ledger'|'keys'|'quiet'|'laundry'|'kettle'|'form-stamp-duo'|'tea-ledger-duo'
export type CutsceneDefinition={
 atSerial:number;title:string;location:string;optional?:true;
 beats:CutsceneBeat[];
 choice:{prompt:string;options:readonly [string,string];shot:CutsceneShot};
 outcomes:readonly [CutsceneBeat,CutsceneBeat];
}

const shot=(anchor:string,from:Vec3,to:Vec3,look:Vec3,fov:number,mark?:Vec3):CutsceneShot=>({anchor,from,to,look,fov,mark})
const beat=(ms:number,shot:CutsceneShot,line?:CutsceneLine):CutsceneBeat=>({ms,shot,line})
const voice=(scene:CutsceneId,id:string,speakerId:CutsceneLine['speakerId'],speaker:string,text:string):CutsceneLine=>
 ({id:`cutscene.${scene}.${id}`,speakerId,speaker,text})

const gateWide=shot('start',[-4,3.8,7],[-2.2,3,5.1],[0,1.4,-5.1],57)
const gateNear=shot('start',[-1.9,1.85,4.8],[-1.3,1.83,3.2],[0,1.55,0],46,[.05,0,-.06])
const gateReply=shot('yard',[5,3.4,8],[4,2.95,6],[0,1.4,-1.7],54,[.18,0,-1.64])
const gateEnd=shot('flag',[-3.4,3.3,6.1],[-2,3.95,4.8],[0,2.4,-1.4],51,[-1.35,0,-.76])

const canteenWide=shot('food',[7,3.8,4.6],[5.3,3.1,3],[-1.8,1.8,0],56,[-.6,0,.1])
const canteenNear=shot('pot',[4.3,1.95,.36],[3.0,1.83,.57],[-.1,1.34,0],49,[.35,0,.22])
const canteenSide=shot('food',[4.8,2.7,-4.3],[4,2.3,-3],[-.7,1.4,0],51,[-.34,0,.05])

const yardWide=shot('truck',[5,3.9,-6.8],[4,3.1,-4.8],[0,1.4,1],54,[1.78,0,1.3])
const storeNear=shot('store',[5,2.85,-4.55],[3.2,2.3,-3.55],[-1,1.6,0],53,[-.42,0,.03])
const truckNear=shot('truck',[4,2,-3.6],[3.3,1.84,-2.8],[0,1.15,3.1],49,[1.85,0,2.22])

const estateWide=shot('estate',[-4.8,3.25,-6.8],[-3.25,2.7,-5.2],[0,2.2,2.6],56,[-.59,0,.93])
const estateNear=shot('desk',[.85,1.86,-3.3],[.58,1.82,-2.45],[0,1.37,.25],47,[.07,0,-.42])
const estateSide=shot('estate',[-3.7,2.9,-4.7],[-2.6,2.5,-4],[.3,1.75,1.5],51,[.39,0,.64])

const officeWide=shot('hq',[6.2,3.55,5.5],[5,2.85,3.9],[.25,2.15,-3.3],54,[3.2,0,.5])
const officeNear=shot('chair',[-.7,1.9,3.65],[-.42,1.82,2.53],[.2,1.48,.35],47,[.16,0,.12])
const officeSide=shot('hq',[5.4,2.2,.65],[4.1,1.88,-.35],[2.4,1.52,-.67],46,[2.39,0,-.65])

const laundryFacade=shot('bath',[-4.7,2.85,3.1],[-3.4,2.35,2.4],[2.65,1.65,0],54)
const laundryAisle=shot('inside-bath-bench',[-3.2,1.82,-.6],[-2.15,1.77,-.44],[1.16,1.48,.42],49,[1.12,0,.39])
const laundryReverse=shot('inside-bath-bench',[2.7,1.88,1.12],[2.1,1.83,.88],[-1.38,1.47,-.42],47,[-1.43,0,-.47])

const kettleFacade=shot('heat',[-5,2.92,-2.62],[-3.48,2.48,-1.95],[2.1,1.63,0],53)
const kettleAisle=shot('inside-heat-dials',[-3.12,1.82,.62],[-2.28,1.77,.44],[1.3,1.47,.24],48,[1.21,0,.25])
const kettleReverse=shot('inside-heat-dials',[2.6,1.87,-1.02],[2.04,1.81,-.84],[-1.14,1.46,.35],47,[-1.22,0,.38])

export const cutscenes:Record<CutsceneId,CutsceneDefinition>={
 gate:{
  atSerial:1,title:'Графа «фамилия»',location:'КПП',
  beats:[
   beat(2100,gateWide),
   beat(9200,gateNear,voice('gate','sergeant','npc-0','Криворучко','Не стойте у ворот по одному. В журнале один боец всегда выглядит как ошибка округления.')),
   beat(9800,gateReply,voice('gate','companion','npc-3','Пупкин','Мне дали графу «с кем прибыл». Я туда вписал обоих. Если вас вычеркнут, заметит хотя бы второй.')),
  ],
  choice:{prompt:'Как подписать первый лист?',options:['Вписать обоих поимённо','Оставить одну строку на двоих'],shot:gateNear},
  outcomes:[
   beat(6900,gateEnd,voice('gate','named','npc-0','Криворучко','Две фамилии. Ладно. Если бумагу потеряют, хоть друг друга не потеряйте.')),
   beat(7000,gateEnd,voice('gate','shared','npc-3','Пупкин','Одна строка на двоих. Берегите её. Это пока единственное место, где вас не поставили порознь.')),
  ],
 },
 canteen:{
  atSerial:6,title:'Контрольная порция',location:'Столовая',
  beats:[
   beat(2000,canteenWide),
   beat(10000,canteenNear,voice('canteen','cook','npc-7','Тётя Зина','На бумаге у нас сегодня две порции. Из кухни вышла одна. Сейчас тарелка узнает, что такое раздвоение личности.')),
   beat(7400,canteenSide,voice('canteen','assistant','npc-2','Кабачков','Могу расписаться дважды. Я ещё с завтрака в ведомости сыт.')),
  ],
  choice:{prompt:'Что сделать с ведомостью?',options:['Записать, сколько выдали на самом деле','Вернуть пустую строку на кухню'],shot:canteenNear},
  outcomes:[
   beat(8000,canteenNear,voice('canteen','honest','npc-7','Тётя Зина','Так и пишите: одна. Если из штаба спросят, пусть приходят с тарелкой, а не с калькулятором.')),
   beat(7500,canteenNear,voice('canteen','returned','npc-2','Кабачков','Пустую строку не подпишу. Поставлю рядом вторую ложку. Так хоть понятно, чего ждём.')),
  ],
 },
 ledger:{
  atSerial:14,title:'Протокол о четырёх ножках',location:'Склад и двор',
  beats:[
   beat(2100,yardWide),
   beat(8300,storeNear,voice('ledger','stock','npc-1','Крадущенко','В описи четыре ножки. Перед нами одна. Остальные, говорят, легли в отпуск за свой счёт.')),
   beat(9200,truckNear,voice('ledger','driver','npc-11','Шило','Я грузил табуретку. Она, сука, скрипела. В следующий раз запишу скрип отдельным пассажиром.')),
  ],
  choice:{prompt:'Что комиссия приняла за свидетельство?',options:['Показания водителя','Запись скрипа'],shot:truckNear},
  outcomes:[
   beat(8600,yardWide,voice('ledger','witness','npc-11','Шило','Оставьте мою фамилию. А если табуретка вернётся, скажите, что я про неё ничего лишнего не говорил.')),
   beat(7600,yardWide,voice('ledger','sound','npc-1','Крадущенко','Скрип приобщён. Он первый свидетель, у которого в протоколе ни одного лишнего слова.')),
  ],
 },
 keys:{
  atSerial:23,title:'Ключ без замка',location:'Комендатура',
  beats:[
   beat(2200,estateWide),
   beat(9100,estateNear,voice('keys','warden','npc-4','Буров','Большой ключ от кабинета. Маленький ни от чего. Его передают каждому, чтобы тот не думал, будто получил всё.')),
   beat(8200,estateSide,voice('keys','chief','npc-15','Ласточкина','В кабинете не видно очереди. Поэтому наверху уверены, что очередей не существует.')),
  ],
  choice:{prompt:'Как открыть приём?',options:['Принять людей по порядку','Начать с тех, кого уже отправляли'],shot:estateNear},
  outcomes:[
   beat(8200,estateWide,voice('keys','order','npc-15','Ласточкина','Оставьте дверь открытой. Пусть следующий не гадает, когда его очередь стала секретной.')),
   beat(8000,estateWide,voice('keys','repeat','npc-4','Буров','Кто второй раз за день, заходите. Маленький ключ пусть висит. Теперь у него есть работа: держать дверь.')),
  ],
 },
 quiet:{
  atSerial:29,title:'Ведомость тишины',location:'Приёмная штаба',optional:true,
  beats:[
   // Reserve cold audio decode/network headroom without changing the total running time.
   beat(1650,officeWide),
   beat(10150,officeNear,voice('quiet','chief','npc-15','Ласточкина','Отдел прислал ведомость вздохов. Против каждого имени галочка. Никто не спросил, откуда у людей столько поводов.')),
   beat(10000,officeSide,voice('quiet','signal','npc-12','Синичкина','Я приложила запись. Слышно только, как кто-то придерживает дверь, чтобы её не хлопнули за ним.')),
  ],
  choice:{prompt:'Что приложить к ведомости?',options:['Вернуть ведомость без имён','Оставить при ней запись'],shot:officeNear},
  outcomes:[
   beat(7600,officeNear,voice('quiet','anonymous','npc-15','Ласточкина','Вернули без имён. Пусть впервые уточнят не кто вздохнул, а отчего.')),
   beat(10600,officeSide,voice('quiet','recording','npc-12','Синичкина','Запись приложена. Если наверху спросят, что за шум, скажем правду: это дверь, которую для кого-то держат.')),
  ],
 },
 laundry:{
  atSerial:12,title:'Казённые носки',location:'Баня',optional:true,
  beats:[
   beat(1750,laundryFacade),
   beat(7200,laundryAisle,voice('laundry','lost','npc-2','Кабачков','Кто-то подписал носки «казённые». Теперь им выдают обед и пришивают лычки.')),
  ],
  choice:{prompt:'Куда положить находку?',options:['В коробку забытых вещей','Оставить рядом прищепку с запиской'],shot:laundryAisle},
  outcomes:[
   beat(7600,laundryReverse,voice('laundry','return','npc-10','Козлова','Пусть хозяин заберёт молча. Объяснительную за носки мы сегодня переживём без него.')),
   beat(7850,laundryAisle,voice('laundry','note','npc-2','Кабачков','Написал: «Вернитесь, вас ждут». Не знаю, про носки это или про первое увольнение.')),
  ],
 },
 kettle:{
  atSerial:26,title:'Последний чайник',location:'Котельная',optional:true,
  beats:[
   beat(1850,kettleFacade),
   beat(7000,kettleAisle,voice('kettle','whistle','npc-16','Чайников','Чайник свистит. Дежурный велел записать это как доклад и выслушать до конца.')),
  ],
  choice:{prompt:'Кому достанется чай?',options:['Оставить первый стакан сменщику','Разлить поровну'],shot:kettleAisle},
  outcomes:[
   beat(7400,kettleAisle,voice('kettle','shift','npc-16','Чайников','Сменщик придёт на остывший чай. Зато впервые за ночь кто-то его ждал.')),
   beat(7600,kettleReverse,voice('kettle','split','npc-12','Синичкина','По полстакана. Снабжение просило округлить до полного, но я ему не сказала.')),
  ],
 },
 'form-stamp-duo':{
  atSerial:3,title:'Печать на честном слове',location:'КПП',optional:true,
  beats:[
   beat(1650,gateWide),
   beat(8400,gateNear,voice('form-stamp-duo','ink','npc-0','Криворучко','Чернила кончились, а печать требует уважения. Кто из вас сегодня ответственен за эту хрень?')),
  ],
  choice:{prompt:'Как вы вдвоём заверите лист?',options:['Оставить пустое место','Заверить при двух свидетелях'],shot:gateNear},
  outcomes:[
   beat(7500,gateNear,voice('form-stamp-duo','paper','npc-0','Криворучко','Оставим пустое место. Пусть отсутствие печати впервые оформят письменно.')),
   beat(7500,gateReply,voice('form-stamp-duo','stamp','npc-3','Пупкин','Я кашлянул в графу, где нужна печать. Слышали оба, значит, заверено.')),
  ],
 },
 'tea-ledger-duo':{
  atSerial:18,title:'Кружка идёт по описи',location:'Двор у столовой',optional:true,
  beats:[
   beat(1650,canteenWide),
   beat(8000,canteenNear,voice('tea-ledger-duo','mug','npc-16','Чайников','Одна кружка на двоих. Сука, наконец снабжение придумало командную работу.')),
  ],
  choice:{prompt:'Как вдвоём закрыть вопрос с кружкой?',options:['Долить воды и разделить чай','Посмотреть, что написано в описи'],shot:canteenNear},
  outcomes:[
   beat(8000,canteenNear,voice('tea-ledger-duo','water','npc-16','Чайников','Дольём кипятка. По документам это чай, а по вкусу сверим показания вдвоём.')),
   beat(7600,canteenSide,voice('tea-ledger-duo','receipt','npc-12','Синичкина','Кружка по описи целая. Ручку я вынесла в приложение, ей так спокойнее.')),
  ],
 },
}

export const cutsceneIds=Object.keys(cutscenes) as CutsceneId[]
export function cutsceneAt(serial:number):CutsceneId|undefined{
 return cutsceneIds.find(id=>cutscenes[id].atSerial===serial)
}

type StagedActor={id:number;position:Vec3;yaw:number;seconds:number;walking:boolean;still:boolean}
export type CutsceneCamera={position:Vec3;look:Vec3;fov:number;actor?:StagedActor}
export function shotCamera(s:CutsceneShot,ratio:number,reducedMotion=false,line?:CutsceneLine,beatMs=0):CutsceneCamera{
 const {x,z}=places[s.anchor]
 const p=Math.min(1,Math.max(0,ratio)),t=reducedMotion?.5:p
 const f=t*t*(3-2*t)
 const position:Vec3=[
  x+s.from[0]+(s.to[0]-s.from[0])*f,
  s.from[1]+(s.to[1]-s.from[1])*f,
  z+s.from[2]+(s.to[2]-s.from[2])*f,
 ]
 const camera:CutsceneCamera={position,look:[x+s.look[0],s.look[1],z+s.look[2]],fov:s.fov}
 if(s.mark&&line?.speakerId.startsWith('npc-')){
  const id=Number(line.speakerId.slice(4))
  const moving=!reducedMotion&&p<.24
  const ingress=moving?1-p/.24:0
  // This is a render mark only; never change the simulation's NPC, path, position or duty.
  const mark:Vec3=[x+s.mark[0]+.36*ingress,s.mark[1],z+s.mark[2]-.16*ingress]
  camera.actor={id,position:mark,yaw:Math.atan2(position[0]-mark[0],position[2]-mark[2]),
   seconds:reducedMotion?0:p*beatMs/1000,walking:moving,still:reducedMotion}
 }
 return camera
}


export function choiceCamera(scene:CutsceneDefinition,reducedMotion=false){
 const shot=scene.choice.shot
 const cast=scene.beats.find(beat=>beat.shot===shot&&beat.line)?.line
  ??scene.beats.find(beat=>beat.shot.anchor===shot.anchor&&beat.line)?.line
  ??scene.beats.find(beat=>beat.line)?.line
 const camera=shotCamera(shot,.55,reducedMotion,cast)
 if(camera.actor)camera.actor={...camera.actor,seconds:0,walking:false,still:true}
 return camera
}

export function npcVisibleInFrame(cinematic:boolean,actorId:number|undefined,npcId:number,visibleNormally:boolean){
 return cinematic?actorId===npcId:visibleNormally
}
