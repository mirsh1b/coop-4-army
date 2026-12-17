import {btn,esc,ico,rankCard,board} from './design.ts'
import {chapters,ranks,people,decrees} from './content.ts'
import {npcDesire,npcReadiness} from './npc-life.ts'
import {rankName,cur,currentJob,under,free,availableSlots,jobFor,fear,candidates,manager,type State} from './sim.ts'
import {places} from './map.ts'
import {goalCard} from './goal.ts'
import {rankLifeCard,rankProgressCard} from './rank-life-ui.ts'
import {rankRemark} from './rank-flavour.ts'

export function sheet(title:string,html:string,wide=false,tag='В/Ч 404   //   Для служебного пользования'){
 return `<div class="shade"><section class="sheet ${wide?'wide':''}">
  <header><div><div class="eyebrow">${tag}</div><h2>${title}</h2></div>
  <button class="exit" data-a="close" aria-label="Закрыть">${ico('close')}</button></header>
  <article>${html}</article></section></div>`
}
export function promotion(s:State){
 return sheet('Приказ № '+String(s.rank*43).padStart(3,'0'),`<div class="promote"><div class="stamp">УТВЕРЖДЕНО</div>
  ${rankCard(s.rank)}
  ${rankProgressCard(s,s.rank)}
  <div class="unlock">★ &nbsp; ${s.rank===10?'ВЫ ПРИНЯЛИ КОМАНДОВАНИЕ ЧАСТЬЮ':'ПРИСВОЕНО ОЧЕРЕДНОЕ ЗВАНИЕ'}</div>
  ${btn('close','Так точно!','check','cta')}</div>`,false,'НАРОДНЫЙ КОМИССАРИАТ   /   ОТДЕЛ КАДРОВ')
}
const meter=(name:string,val:number)=>`<div class="meter"><b>${name}</b><progress value="${val}" max="100"></progress>${Math.round(val)}%</div>`
export function dossier(s:State,index:number){
 const allies=s.soldiers.map((n,i)=>n.loyal?people[i].name:'').filter(Boolean)
 const remark=rankRemark(s,index)
 return sheet('Личное дело',`
  <div class="split"><div>${rankCard(index)}
  <div class="pips">${ranks.map((a,i)=>`<button title="${a.title}" class="${i+1===index?'selected':i+1<=s.rank?'earned':''}" data-a="rank-${i+1}">${i+1}</button>`).join('')}</div>
  <p class="fine">Выбери звание, чтобы посмотреть форму и права.</p>${rankProgressCard(s,index)}
  ${remark?`<details class="rankRemark"><summary>Приписка сослуживцев</summary>
   <p><b>${esc(remark.speaker)}:</b> «${esc(remark.text)}»</p></details>`:''}</div>
  <div><h3>Характеристика</h3>${meter('Злоба',fear(s))}${meter('Уважение',s.rep)}${meter('Дисциплина',s.discipline)}${meter('Сытость',s.food)}${meter('Бодрость',s.energy)}${meter('Чистота',s.clean)}
  <p>Приказов отдано <b>${s.issued}</b> • Снято с постов <b>${s.fired.length}</b></p>
  <p>Люди на местах — ${allies.join(', ')||'ещё нет. Даже прочерк здесь по знакомству.'}</p><h3>Награды</h3>
  ${s.medals.map(t=>'<span class="tag">★ '+esc(t)+'</span>').join('')||'Пока пусто. Пуговицы подали рапорт на повышение.'}</div></div>
 `,true)
}
export function listJobs(s:State){
 return s.jobs.map((j,i)=>`<div class="job"><div><b>${esc(j.name)}</b> • ${j.crew.length} чел.
  <div class="fine" data-job="${i}">${phase(s,i)}</div></div>
  ${btn('cancel-'+i,'Отозвать','','quiet')}</div>`).join('')
}
export function phase(s:State,i:number){
 const j=s.jobs[i]
 return !j?'Исполнено':j.phase==='march'?'В пути • На месте '+j.crew.filter(id=>!s.soldiers[id].path.length).length+' / '+j.crew.length:
 'Выполняют • '+Math.ceil(j.duration-j.elapsed)+' с'
}
export function journal(s:State,sharedErrands=false,declinedWindow?:number){
 const chapter=chapters[s.rank-1]
 return sheet('Журнал службы',`${goalCard(s)}<div class="split"><div><h3>${chapter.name}</h3>
 ${chapter.tasks.map((t,i)=>`<div class="objective ${s.step===i?'today':''}">${i<s.step?'✓':i===s.step?'◆':'○'} &nbsp; ${i>s.step?'Далее по приказу':i===s.step?cur(s).title:t.title}</div>`).join('')}
 ${s.rank===10?'<p>Часть под твоим началом. Открывай Q, чтобы отдавать приказы. Теперь весь бардак приходит к тебе на подпись.</p>':''}
 <div class="actions">${btn('map',cur(s)?'Показать цель на карте • M':'Карта • M','mark')}${s.rank>1?btn('orders','Приказы','paper'):''}</div>${btn('watch','Смена • V','time','quiet')}${listJobs(s)}</div>
 <div>${rankLifeCard(s,sharedErrands,declinedWindow)}<h3>Сводка</h3>${s.log.map(r=>'<p class="entry">'+esc(r)+'</p>').join('')||'Здесь появятся записи по мере службы. У тишины пока нет входящего номера.'}</div></div>`,true)
}
export function commandPanel(s:State,tab:string,selected:number[],side:number,focused:number){
 const t=cur(s),busy=currentJob(s),main=tab==='career',firing=main&&t?.kind==='replace'
 const can=firing?candidates(s):free(s)
 const max=availableSlots(s)
 const aide=manager(s)
 const needed=firing?1:main?t?.count||0:1
 let body=''
 if(tab==='unit'){
  const id=focused,n=s.soldiers[id]
  if(n)body=`<div class="focus">${board(n.rank)}<div><h3>${rankName(n.rank)} ${people[id].name}</h3>${n.job} • Доверие ${n.trust}</div></div>
   <p class="fine">Хочет: ${esc(npcDesire(n,s.day,id))}. Реакция: ${esc(npcReadiness(n,s.stance))}.</p>
   <div class="actions">${jobFor(s,id)?'В наряде. Сначала отзови приказ.':[['follow','За мной'],['post','Стой здесь'],['assemble','Ко мне'],['salute','Смирно'],['free','Вольно']].map(([cmd,label])=>btn('cmd-'+cmd,label)).join('')}</div>
   <div class="actions">${btn('form','Построить свободных','team','quiet')}${btn('dismiss','Разойтись','','quiet')}</div>
   ${s.rank===10&&n.loyal&&!jobFor(s,id)&&candidates(s).length?`<h3>Заменить на посту</h3><select id="successor">${candidates(s).map(i=>'<option value="'+i+'">'+people[i].name+'</option>').join('')}</select><div class="actions">${btn('swap','Сменить назначенца')}</div>`:''}`
 }else if(main&&busy)body='<h3>Приказ передан</h3><p>Бойцы доложат, когда закончат. Можно закрыть меню или наблюдать за ними на карте. Масштаб утверждён, размер пиздеца не согласован.</p>'+btn('map','Карта','mark')
 else if(main&&t?.kind==='sign')body='<h3>'+t.title+'</h3><p>'+t.detail+'</p>'+btn('sign','Подписать приказ','paper','cta')
 else if(main&&t?.kind!=='order'&&!firing)body='<h3>'+(t?.title||'Свободная служба')+'</h3><p>'+(t?.detail||'Приказы теперь издаёшь ты. Печать выдали. Совесть в комплект не вошла.')+'</p>'+btn('map','Карта','mark')
 else{
  const sideJob=decrees[side]
  body=(main?`<h3>${t.title}</h3><p>${t.detail}</p>`:
   `<h3>Собственный указ</h3><select id="decree">${decrees.map((r,i)=>`<option value="${i}" ${side===i?'selected':''}>${r[1]}</option>`).join('')}</select><p>Объект — ${places[sideJob[0]].name}. Выдели от одного до ${max} бойцов.</p>`)
  body+=firing?`<div class="perk">Снять с поста • ${people[Number(t.target)].name}<br>Назначить • ${selected.length?people[selected[0]].name:'выбери слева'}</div>`:
    `<div class="perk">Назначено <strong>${selected.length} / ${main?needed:max}</strong><p>${selected.map(i=>people[i].name).join(', ')||'Выбери бойцов в списке.'}</p></div>`
  const poor=s.stance==='bonus'&&s.rub<selected.length*2
  if(!firing&&s.rank>=3){
   body+='<div class="fine">Стиль управления • '+s.rub+' ₽</div><select id="stance">'+[['regular','По уставу'],['bonus','Премия • −2 ₽ за бойца, +5 уважения'],['harsh','Пригрозить • быстрее, −4 уважения']].map(([v,n])=>'<option value="'+v+'" '+(v===s.stance?'selected':'')+'>'+n+'</option>').join('')+'</select>'
   if(poor)body+='<p>На премии не хватает. Выбери другой стиль.</p>'
  }
  const invalid=(!firing&&poor)||selected.length<needed||(!firing&&selected.length>max)||main&&selected.length!==needed||selected.some(i=>!can.includes(i))||firing&&!!jobFor(s,Number(t.target))
  if(can.length<needed||!firing&&max<needed)body+='<p>Не хватает свободных людей. Дождись доклада или отзови другой приказ.</p>'
  body+='<div class="actions">'+btn('auto','Подобрать','','quiet')+btn('send',firing?'Назначить':'Отдать приказ','check','cta').replace('<button','<button '+(invalid?'disabled':''))+'</div>'
  if(!firing&&s.rank>=7&&aide!==undefined&&max>=needed&&!(s.stance==='bonus'&&s.rub<needed*2))
   body+=btn('delegate','Поручить подбор и исполнение • '+people[aide].name,'team')
 }
 const roster=under(s)
 return sheet('Командование',`
 <div class="tabs">${[['career','По службе'],['side','Указы'],['unit','Бойцы']].map(([k,v])=>btn('tab-'+k,v,'',tab===k?'selected':'quiet')).join('')}</div>
 <div class="split dispatch"><div class="roster"><h3>В подчинении • ${roster.length}</h3>
 ${roster.map(i=>{
 const n=s.soldiers[i],busy=jobFor(s,i)
 return `<button data-a="pick-${i}" class="soldier ${(tab==='unit'?focused===i:selected.includes(i))?'picked':''}" ${tab!=='unit'&&!can.includes(i)?'disabled':''}>
 <b>${n.loyal?'★ ':''}${people[i].name}</b><small>${busy?'В наряде':n.mode==='follow'?'Идёт за тобой':rankName(n.rank)}</small></button>`
 }).join('')}</div>
 <div>${body}<div class="fine">Доступно мест в наряде • ${max} из ${ranks[s.rank-1].slots}</div>
 ${btn('watch','Смена • V','time','quiet')}${listJobs(s)}</div></div>`,true)
}
