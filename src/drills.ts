import {activities,catalog,courseCredits,courses,duties,minutes,quota,remaining,timeText} from './service.ts'
import {currentGoal,goalCard} from './goal.ts'
import {btn,esc} from './design.ts'
import type {State} from './sim.ts'
import {places} from './map.ts'
import {people,ranks} from './content.ts'
import {sheet} from './panels.ts'
import {incidents} from './jokes.ts'

export function dutyClockLabel(s:State,locallyIdle=false){
 if(s.rank===10)return 'Свободная служба'
 if(s.service.certified)return 'Смена сдана'
 const left=remaining(s)
 return left?'Активная служба · осталось '+timeText(left)+(locallyIdle?' · ждёт действий':''):'Активное время отслужено'
}

export function watch(s:State){
 const k=s.rank-1,w=s.service,required=courses[k]
 const ready=currentGoal(s).canSubmit
 const activity=(id:number)=>{
  const need=quota(s.rank,id),main=required.includes(id)&&s.rank<10,num=main?courseCredits(s,id):w.wins[id]
  const done=main&&num>=need
  return `<button class="course ${done?'checked':''}" data-a="exercise-${id}"><b>${activities[id][0]}</b>
  <span>${id===1&&w.patrol.length?'Пункт • '+places[w.patrol[0]].name:activities[id][1]}</span>
  <strong>${done?'✓ ':''}${num}${main?' / '+need:' зач.'}</strong></button>`
 }
 return sheet(duties[k],`${goalCard(s)}<div class="dutybar"><strong id="until">${dutyClockLabel(s)}</strong></div>
 ${s.rank<10?'<p class="fine">Счётчик общий: достаточно, чтобы один из вас двигался или выполнял задание. Если оба бездействуют дольше 30 секунд, отсчёт останавливается, хотя часы части идут. Чтобы продолжить, сделайте шаг или начните занятие.</p>':''}
 <div class="courseGrid">${required.map(activity).join('')}</div>
 <div class="actions">
 ${btn('certify','Сдать смену','check','cta').replace('<button','<button id="submitDuty" '+(ready?'':'hidden disabled'))}
 ${btn('close','В часть','back')}${btn('journal','Журнал • J','paper','quiet')}${s.rank>1?btn('orders','Приказы','paper','quiet'):''}
 </div>
 <div class="fine">${minutes[k]?minutes[k]+' мин активной службы для этого звания. Зачёты общие: можно разделить занятия между собой.':'Вся программа пройдена.'} За зачёты выдаются рубли.</div>
 ${s.rank>1?'<details><summary>Предыдущие занятия</summary><div class="courseGrid">'+catalog(s.rank).filter(id=>!required.includes(id)).map(activity).join('')+'</div></details>':''}`,true,'В/Ч 404   /   ПРОГРАММА СМЕНЫ   /   '+ranks[k].title)
}
const random=(n:number)=>Math.floor(Math.random()*n)
const range=(n:number)=>Array.from({length:n},(_,i)=>i)
function shuffle<T>(input:T[]){
 const a=input.slice()
 for(let j=a.length-1;j>0;j--){const i=random(j+1);[a[i],a[j]]=[a[j],a[i]]}
 return a
}
const grid=(cols:number,html:string[])=>'<div class="exerciseGrid" style="--cols:'+cols+'">'+html.join('')+'</div>'
const cell=(id:number,label:string,style='')=>btn('answer-'+id,label,'',style)
const assets=['Сапог','Вилка','Ёршик','Авоська','Печать','Тушёнка','Китель','Устав','Мыло','Газета','Билет','Кружка','Ложка','Носок','Ремень','Утюг','Фуражка','Журнал']
const symbols=['▲','★','✚','●','◆','▦','⚑','✶','■','☀']
const names=['Кабачков','Батонов','Шило','Копейкин','Пупкин','Гайкина','Козлова','Синичкина','Чайников']
const stationNames=['Склад','КПП','Столовая','Караул','Баня','Штаб','Автопарк','Казарма','Клуб']
export function drill(id:number,rank:number,render:(html:string)=>void,complete:()=>void){
 let active=true,disabled=false,action=(i:number)=>{void i}
 const draw=(text:string,body:string,counter='',feedback='')=>{
  if(!active)return
  render(sheet(activities[id][0],`<div class="dutybar"><strong>${counter}</strong><span id="drillTime"></span></div>
  <p>${text}</p>${body}<div class="drillFeedback">${feedback||'&nbsp;'}</div>
  ${btn('watch','К программе','back','quiet')}`,true,duties[rank-1]))
 }
 function later(fn:()=>void,delay=680){disabled=true;setTimeout(()=>{if(active){disabled=false;fn()}},delay)}
 function done(){if(active){active=false;complete()}}
 const ok='✓ Верно'
 if(id===0){
  const contents=shuffle(assets).slice(0,8),deck=shuffle([...contents,...contents]),found=new Set<number>()
  let a=-1,b=-1,moves=0
  const display=()=>draw('Открой две карточки. Найди восемь пар казённого имущества.',grid(4,deck.map((v,i)=>cell(i,found.has(i)||a===i||b===i?v:'№ '+(i+1),found.has(i)?'picked':a===i||b===i?'selected':''))),found.size/2+' / 8 • Ходов '+moves)
  action=i=>{
   if(a===i||found.has(i))return
   if(a<0){a=i;display();return}
   b=i;moves++
   if(deck[a]===deck[b]){found.add(a);found.add(b)}
   display()
   later(()=>{a=b=-1;if(found.size===16)done();else display()},found.has(i)?280:880)
  };display()
 }else if(id===2){
  const bins=[['Суп','Укроп Картофель Морковь Лук Капуста Свёкла'],['Компот','Груша Изюм Курага Слива Яблоко Вишня'],['Завхоз','Гвоздь Мыло Болт Берец Лампочка Ремень']]
  const deck=shuffle(bins.flatMap(([_,items],b)=>items.split(' ').map(name=>({name,b})))).slice(0,15)
  let n=0,txt=''
  const display=()=>draw('Распредели продукты и посторонние предметы по назначению.',`<div class="cargo">${deck[n].name}</div>`+grid(3,bins.map(([x],i)=>cell(i,x))),n+' / 15',txt)
  action=i=>{
   if(i===deck[n].b){txt=ok;n++}
   else{txt='Тётя Зина забраковала партию. Ещё раз.';deck.push(deck.splice(n,1)[0])}
   if(n===deck.length)done();else display()
  };display()
 }else if(id===3){
  let round=0,index=0,sequence:number[]=[],flash=-1
  const display=(text='Повтори по памяти.')=>draw(text,grid(3,range(6).map(i=>cell(i,symbols[i],flash===i?'selected':''))), 'Радиограмма '+(round+1)+' / 3 • '+index+' из '+sequence.length)
  function show(i:number){
   flash=sequence[i];display('Смотри на сигналы…')
   later(()=>{flash=-1;display('Смотри на сигналы…');later(()=>{if(i+1===sequence.length)display();else show(i+1)},170)},530)
  }
  const reset=()=>{index=0;sequence=range(3+round).map(()=>random(6));show(0)}
  action=i=>{
   if(i!==sequence[index]){index=0;display('Помехи. Слушай ещё раз.');later(()=>show(0));return}
   index++;flash=i;display()
   later(()=>{if(index===sequence.length){round++;if(round===3)done();else reset()}else{flash=-1;display()}},180)
  };reset()
 }else if(id===4){
  const values=range(9).map(()=>false),steps=new Set<number>()
  const flip=(i:number)=>{
   for(let j=0;j<9;j++)if(Math.abs(i%3-j%3)+Math.abs(Math.floor(i/3)-Math.floor(j/3))<=1)values[j]=!values[j]
   if(steps.has(i))steps.delete(i);else steps.add(i)
  }
  shuffle(range(9)).slice(0,3+random(4)).forEach(flip)
  const display=(txt='')=>draw('Поверни всех лицом вперёд ▲. Нажатие разворачивает бойца и соседей по вертикали и горизонтали.',grid(3,values.map((v,i)=>cell(i,(i+1)+' · '+(v?'▼':'▲'),v?'selected':'picked')))+btn('answer-9','Подсказка','','quiet'),values.filter(v=>!v).length+' / 9 в строю',txt)
  action=i=>{if(i===9){display('Попробуй бойца № '+([...steps][0]+1));return}flip(i);if(!values.some(Boolean))done();else display()};display()


 }else if(id===5){
  const posts=shuffle(stationNames).slice(0,3)
  const units=range(6).map(()=>1+random(5))
  const need=range(3).map(i=>units[i]+units[i+3]),pool=shuffle(units)
  const assigned=range(6).map(()=>-1)
  let chosen=0
  const display=()=>{
   const got=range(3).map(i=>pool.reduce((a,v,j)=>a+(assigned[j]===i?v:0),0))
   if(need.every((n,i)=>got[i]===n)){done();return}
   draw('Выбери пост, затем направь туда группу. Нужна точная численность на каждом посту. Повторный щелчок возвращает группу.',grid(3,posts.map((name,i)=>cell(i,name+' • '+got[i]+' / '+need[i],chosen===i?'selected':'')))+grid(3,pool.map((n,j)=>cell(3+j,n+' чел. • '+(posts[assigned[j]]||'Резерв'),assigned[j]>=0?'picked':''))),'Распределение смены')
  }
  action=i=>{if(i<3)chosen=i;else assigned[i-3]=assigned[i-3]===chosen?-1:chosen;display()};display()
 }else if(id===6){
  const cards=shuffle(range(9)).slice(0,7).map(i=>({i,n:people[i].name}))
  const picked:number[]=[]
  let mistakes=0
  const display=(txt='')=>draw('Вызови офицеров и солдат по старшинству от высшего к низшему. В учебной ведомости звания назначены случайно.',grid(2,cards.map(({i,n},j)=>cell(j,n+' • '+ranks[i].title,picked.includes(i)?'picked':'')))+btn('answer-9','Посмотреть устав','','quiet'),picked.length+' / 7 • Ошибок '+mistakes,txt)
  action=j=>{
   if(j===9){display(ranks.slice(0,9).reverse().map(v=>v.title).join(' → '));return}
   const i=cards[j].i
   if(picked.includes(i))return
   if(cards.some(c=>!picked.includes(c.i)&&c.i>i)){mistakes++;display('Старшие ждут приглашения.');return}
   picked.push(i);if(picked.length===cards.length)done();else display(ok)
  };display()
 }else if(id===7||id===12){
  const pile=shuffle(incidents).slice(0,7),balance=[5,5,5]
  let turn=0,last=''
  const labels=['Дисциплина','Снабжение','Уважение']
  const changes=[[2,-1,-1],[-1,2,-1],[-1,-1,2]]
  const display=()=>{
   const row=pile[turn]
   draw('Проведи семь заседаний. Следи, чтобы каждый показатель оставался выше нуля.',grid(3,balance.map((n,i)=>'<div class="balance '+(n<3?'low':'')+'">'+labels[i]+'<b>'+n+'</b></div>'))+
   '<h3>'+esc(row[0])+'</h3><div class="choices">'+row.slice(1,4).map((text,i)=>cell(i,esc(text)+' • '+changes[i].map(n=>n>0?'+'+n:n).join(' / '))).join('')+'</div>',(turn+1)+' / 7',last)
  }
  action=i=>{
   for(let j=0;j<3;j++)balance[j]+=changes[i][j]
   last=pile[turn][4+i]
   if(balance.some(n=>n<=0)){turn=0;balance.fill(5);last='Комиссия распущена. Начни заново и чередуй решения.';display();return}
   turn++
   if(turn===7){draw('Заседание закрыто.',esc(last),'7 / 7');later(done,1800)}else display()
  };display()
 }else if(id===8){
  const list=shuffle(assets).slice(0,12),wrong=shuffle(range(12)).slice(0,4)
  const rows=list.map((name,i)=>{
   const n=19+random(940),m=wrong.includes(i)?n+random(5)+1:n
   return name+' • '+n+' / '+m
  })
  const chosen=new Set<number>()
  const display=(txt='')=>draw('Слева количество по описи, справа на складе. Отметь четыре расхождения и утверди акт.',grid(3,rows.map((r,i)=>cell(i,r,chosen.has(i)?'selected':'')))+btn('answer-15','Утвердить акт','paper'),'Недостача • '+chosen.size+' / 4',txt)
  action=i=>{
   if(i===15){if(chosen.size===4&&wrong.every(n=>chosen.has(n)))done();else display('Не сходится. Где-то ошибка в акте.');return}
   if(chosen.has(i))chosen.delete(i);else chosen.add(i);display()
  };display()
 }else if(id===9){
  // Generate a connected spanning tree, then turn its pieces.
  const count=16,bits=range(count).map(()=>0),seen=new Set([0])
  const dirs=[-4,1,4,-1]
  function near(i:number,j:number){const k=i+dirs[j];return k>=0&&k<count&&Math.abs(i%4-k%4)<=1?k:-1}
  while(seen.size<count){
   const links=shuffle([...seen].flatMap(i=>range(4).map(j=>[i,j,near(i,j)]))).filter(v=>v[2]>=0&&!seen.has(v[2]))
   const [i,j,k]=links[0];bits[i]|=1<<j;bits[k]|=1<<((j+2)%4);seen.add(k)
  }
  const solution=[...bits]
  const rotate=(i:number)=>{bits[i]=(bits[i]*2)%16+(bits[i]>>3)}
  bits.forEach((_,i)=>{for(let a=random(4);a>0;a--)rotate(i)})
  const display=()=>{
   const lit=new Set([0])
   for(const i of lit)for(let j=0;j<4;j++){
    const k=near(i,j)
    if(k>=0&&(bits[i]&(1<<j))&&(bits[k]&(1<<((j+2)%4))))lit.add(k)
   }
   if(lit.size===count){later(done,80);return}
   const cells=bits.map((v,i)=>cell(i,'<svg viewBox="0 0 40 40"><path fill="none" stroke="currentColor" stroke-width="5" d="'+['M20 20V0','M20 20H40','M20 20V40','M20 20H0'].filter((_,j)=>v&(1<<j)).join('')+'"/><circle cx="20" cy="20" r="'+(i===0?10:5)+'" fill="currentColor"/></svg>',lit.has(i)?'lit':'wire'))
   draw('Питание идёт от верхнего левого узла. Поворачивай контакты по часовой стрелке, чтобы подключить всю сеть.','<div class="circuit">'+grid(4,cells)+'</div>'+btn('answer-20','Вызвать связиста • один контакт','','quiet'),lit.size+' / 16 на связи')
  }
  action=i=>{if(i===20){const k=bits.findIndex((v,j)=>solution[j]!==v);if(k>=0)bits[k]=solution[k]}else rotate(i);display()};display()
 }else{
  const subjects=shuffle(names).slice(0,4),sites=shuffle(stationNames).slice(0,4)
  const culprit=random(4),order=shuffle(range(4))
  const crimes=['спиздил шлагбаум','подписал кота на журнал «За рулём»','продал эхо за полцены','побрил берёзу','съел сургучную печать','засунул доклад в пельмень']
  const clues=shuffle(range(4).map(i=>subjects[i]+' сменил на посту «'+sites[i]+'» бойца '+subjects[(i+1)%4]+'.'))
  const crime=crimes[random(crimes.length)]
  const display=(txt='')=>draw('Кто '+crime+'? Нарушитель сдал пост «'+sites[culprit]+'», а затем ушёл в баню. Найди именно того, кто сдал пост.',clues.map(c=>'<div class="entry">'+c+'</div>').join('')+grid(2,order.map(i=>cell(i,subjects[i]))),'Показания свидетелей',txt)
  action=i=>{if(i===(culprit+1)%4)done();else display('Есть алиби. Выясни, кого сменили на этом посту.')};display()
 }
 return {input:(n:number)=>{if(active&&!disabled)action(n)},end:()=>{active=false}}
}
