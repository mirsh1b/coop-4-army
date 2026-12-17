import '@fontsource/oswald/cyrillic-700.css'
import '@fontsource/oswald/latin-700.css'
import '@fontsource/pt-sans/cyrillic-400.css'
import '@fontsource/pt-sans/cyrillic-700.css'
import '@fontsource/pt-sans/latin-400.css'
import '@fontsource/pt-sans/latin-700.css'
import './style.css'
import {drill,watch} from './drills.ts'
import {incidents} from './jokes.ts'
import {newService,reportId,qualified,remaining,timeText} from './service.ts'
import {dist,places} from './map.ts'
import {loadModels} from './models.ts'
import {View,type Avatar} from './render.ts'
import type {Remote} from './render.ts'
import {apply,autoCrew,candidates,cur,formation,free,initial,tick,under,availableSlots,type Action,type State} from './sim.ts'
import {blocked,clamp,spawn,pt} from './map.ts'
import {Room,guestName,validAvatar,type NetMode,type Packet} from './net.ts'
import {btn,esc,key,menu,mapDraw} from './design.ts'
import {byId,hud,screen,initHud,updateHud,notice,nearest} from './hud.ts'
import {commandPanel,dossier,journal,phase,promotion,sheet} from './panels.ts'
import {conversation,lines} from './talk.ts'
import {Sound,minigame,tip} from './work.ts'
import {people,decrees,ranks} from './content.ts'

const canvas=byId('world') as HTMLCanvasElement
await Promise.all([document.fonts.load('700 40px Oswald','ЧАСТЬ 404'),loadModels()])
const view=new View(canvas)
const sound=new Sound()
let exercise:ReturnType<typeof drill>|undefined
let touched=performance.now(),lastPing=0,lastVisit=0
function activity(){touched=performance.now()}
window.addEventListener('keydown',activity)
window.addEventListener('pointerdown',activity)
window.addEventListener('mousemove',activity)
let s=initial()
function fresh(slot=0):Avatar{return {...spawn,x:slot*1.25,slot,walk:false,sprint:false,tool:'',eye:1.655,yaw:0,pitch:0}}
let p=fresh(),remotes:Remote[]=[]
let mode='menu',playing=false,promote=false,coop=false,guest=false
let target=-1,reply:string[]=[],reactions:string[]=[],sequence=0,quote=0
let tab='career',selected:number[]=[],side=0,focused=2
let game:ReturnType<typeof minigame>|undefined
const keys=new Set<string>()
let sensitivity=+(localStorage.getItem('404-mouse')||100)
view.quality=+(localStorage.getItem('404-scale')||1);view.resize()
const solo='unit404-1',multi='unit404-team-1'
let room:Room|undefined,netType:NetMode='online',chat:string[]=[],pending='',netLast=0,netFull=0
let hasLAN=false
function readSave(saveKey=solo){
 try{
  const v=JSON.parse(localStorage.getItem(saveKey)||'null')
  if(v?.s?.version===1&&!v.s.service)v.s.service=newService()
  if(v?.s?.service&&v.s.jobs?.some((j:{career:boolean})=>j.career)&&cur(v.s)?.kind==='duty')v.s.service.certified=true
  if(v?.s?.version===1&&v.s.rank>0&&v.s.rank<=10&&v.s.soldiers?.length===people.length)return v as {s:State,p:Avatar}
 }catch{ /* A broken slot should not prevent a new game. */ }
}
function save(){
 if(playing&&!guest)try{localStorage.setItem(coop?multi:solo,JSON.stringify({s,p}))}catch{notice('Сохранение недоступно в этом браузере.')}
}
function start(load=false){
 const v=load&&readSave()
 s=v?v.s:initial()
 p=v?{...v.p,slot:0}:fresh()
 playing=true;promote=false;height=velocity=0;initHud();close();save()
}
function lock(){
 if(!playing||mode||document.pointerLockElement===canvas)return
 try{canvas.requestPointerLock()?.catch(()=>{})}catch{ /* A drag is available without pointer lock. */ }
}
function open(next:string,html:string){
 if(next!=='exercise'){exercise?.end();exercise=undefined}
 mode=next;screen.innerHTML=html;keys.clear();hud.hidden=true
 if(next!=='manual')game=undefined
 if(!['talk','answer'].includes(next))target=-1
 if(document.pointerLockElement)document.exitPointerLock()
}
function home(){
 save();room?.close();room=undefined;chat=[];playing=false;promote=false;coop=false;guest=false;remotes=[]
 open('menu',menu(!!readSave(),sound.on))
}
function close(){
 if(!playing){home();return}
 if(promote){promote=false;open('promotion',promotion(s));sound.noise('stamp');return}
 exercise?.end();exercise=undefined;mode='';target=-1;game=undefined;screen.innerHTML='';hud.hidden=false;keys.clear();lock()
}
function pause(){
 open('pause',sheet('Перерыв','<p>'+(coop?'В общей комнате время продолжает идти.':'Прогресс сохранён в этом браузере.')+'</p><div class="choices">'+(room?btn('room','Комната • '+room.code,'team'):'')+btn('close','Продолжить','play')+btn('options','Настройки и управление','options')+btn('home','В главное меню','back')+'</div>'))
 save()
}
function settings(){
 const keys=[['WASD','Движение'],['Shift','Бег'],['Ctrl','Присесть'],['Пробел','Прыжок'],['E','Действие'],['V','Программа смены'],['B','Входящий рапорт'],['Q','Приказы'],['M','Карта'],['J','Журнал'],['R','Личное дело'],['Tab','Вещи'],['C','Камера / форма'],['T','Чат в коопе'],['Esc','Меню / закрыть'],['← →','Поворот']]
 open('options',sheet('Настройки',`<div class="actions">${btn('sound','Звук '+(sound.on?'вкл.':'выкл.'),sound.on?'sound':'mute')}${btn('full','На весь экран','full')}</div>
 <div class="ledger"><div><b>Мышь</b><input type="range" min="25" max="200" value="${sensitivity}" id="sens"></div>
 <div><b>Детализация</b><input type="range" min="50" max="125" step="5" value="${view.quality*100}" id="quality"></div></div>
 <h3>Управление</h3><div class="controls">${keys.map(([a,b])=>'<div>'+key(a)+' '+b+'</div>').join('')}</div>
 <p class="fine">Щелчок по сцене захватывает мышь. Можно также вести мышью с зажатой кнопкой.</p>${btn('close','Назад','back')}`))
}
function orders(reset=true,id=-1){
 if(s.rank<2){notice('Отдавать приказы можно со второго звания.');return}
 if(reset){
  tab=id>=0?'unit':s.rank===10?'side':'career'
  selected=[];focused=under(s).includes(id)?id:under(s)[0]
 }
 open('orders',commandPanel(s,tab,selected,side,focused))
}
function inventory(){
 open('items',sheet('Вещмешок','<h3>В кармане '+s.rub+' ₽</h3><p>Выбери предмет для руки. Для задания нужный инструмент берётся автоматически.</p><div class="actions">'+s.items.map((v,i)=>btn('item-'+i,v,'',v===p.tool?'selected':'quiet')).join('')+'</div>'))
}
function chart(){
 open('map',sheet('Схема части','<canvas id="chart" width="1100" height="850"></canvas><div class="fine">◆ Цель  /  ▲ Ты  /  • Личный состав  /  Рыжие здания — нужен допуск</div>',true))
 mapDraw(byId('chart') as HTMLCanvasElement,s,p,remotes,true)
}

function progress(oldRank:number,serial:number,jobCount:number,previousLog:string){
 if(s.rank>oldRank){
  promote=true;sound.noise('stamp')
  if(!mode||mode==='orders')close()
 }
 if(jobCount>s.jobs.length&&s.log[0]!==previousLog)notice(s.log[0],6500)
 if(s.serial>serial){
  if(cur(s)?.tool&&s.items.includes(cur(s).tool!))p.tool=cur(s).tool!
  if(s.rank===10)p.tool='Золотой ёршик'
  if(mode==='orders'&&!promote)orders()
  save()
 }
}
function send(a:Action){
 if(guest){room?.send({kind:'act',action:a});return true}
 const before=[s.rank,s.serial,s.jobs.length,s.log[0]] as const
 if(!apply(s,a,p.slot)){notice('Обстановка изменилась. Проверь журнал или состав наряда.');return false}
 progress(...before)
 broadcast(true)
 return true
}
function interact(){
 const hit=nearest(s,p)
 if(!hit){notice('Подойди поближе и посмотри на человека или предмет.',1800);return}
 const task=cur(s)
 sequence=s.serial
 if(hit.id==='talk'){
  target=hit.npc!
  quote=s.soldiers[target].quotes
  let text:string
  ;[text,reply,reactions]=lines(s,target,p.tool)
  open('talk',conversation(s,target,text,reply))
 }else if(hit.id==='manual'&&task){
  p.tool=task.tool||p.tool
  open('manual',sheet(task.title,'<p>'+tip(task)+'</p><canvas id="manual" width="600" height="342"></canvas>'))
  const seq=s.serial
  const instance=minigame(byId('manual') as HTMLCanvasElement,task,sound,()=>{
   if(mode!=='manual'||instance!==game)return
   if(send({type:'advance',seq})){sound.noise('stamp');notice(task.done,5800)}
   if(mode==='manual')close()
  })
  game=instance
 }else if(hit.id==='lock')notice(hit.name)
 else if(['desk','chair'].includes(hit.id))orders()
 else if(send({type:'rest',site:hit.id}))notice('Готово • '+hit.name)
}
function answer(i:number){
 if(mode!=='talk'||!reply[i])return
 const task=cur(s),id=target
 const main=task?.kind==='talk'&&task.target===id
 const text=reactions[i]+(main?' '+task.done:'')
 open('answer',conversation(s,id,text,['Дальше'],true))
 const ok=main?send({type:'advance',seq:sequence,style:i}):send({type:'bond',id,style:i,n:quote})
 if(!ok)close()
}
function choose(id:number){
 const t=cur(s)
 if(tab==='unit')focused=id
 else if(selected.includes(id))selected=selected.filter(n=>n!==id)
 else if(tab==='career'&&t?.kind==='replace')selected=[id]
 else if(selected.length<(tab==='career'?t?.count||0:availableSlots(s)))selected.push(id)
 else notice('Лимит наряда. Сними выделение с другого бойца.',1700)
 orders(false)
}
function auto(){
 const t=cur(s),fire=tab==='career'&&t?.kind==='replace'
 selected=fire?candidates(s).slice(0,1):autoCrew(s,tab==='career'?t?.count||1:1)
 orders(false)
}
function issue(){
 const task=cur(s),main=tab==='career'
 const a:Action=main&&task?.kind==='replace'?{type:'replace',id:selected[0],seq:s.serial}:{type:'order',crew:selected,seq:s.serial,decree:main?undefined:side}
 if(send(a)){
  sound.noise('stamp')
  notice(a.type==='replace'?task.done:'Приказ принят • '+(main?task.title:decrees[side][1]),4900)
  if(mode==='orders')close()
 }
}
function units(cmd:string){
 if(cmd==='dismiss'||cmd==='form'){
  const ready=free(s).slice(0,ranks[s.rank-1].slots)
  const spot=pt(p.x-Math.sin(p.yaw)*4,p.z-Math.cos(p.yaw)*4)
  ready.forEach((id,k)=>send({type:'unit',id,command:cmd==='form'?'assemble':'free',point:formation(spot,k,ready.length)}))
 }else if(['post','follow','salute','free','assemble'].includes(cmd))send({type:'unit',id:focused,command:cmd as Extract<Action,{type:'unit'}>['command'],point:pt(p.x-Math.sin(p.yaw)*1.8,p.z-Math.cos(p.yaw)*1.8)})
 notice('Есть!');close()
}
let currentReport=-1
function radioReport(){
 currentReport=reportId(s)
 if(currentReport<0){notice('Новых рапортов нет.');return}
 const q=incidents[currentReport]
 open('report',sheet('Входящий рапорт','<h3>'+esc(q[0])+'</h3><div class="choices">'+q.slice(1,4).map((text,i)=>btn('ruling-'+i,esc(text)+' • '+['дисциплина','снабжение','уважение'][i])).join('')+'</div><p class="fine">Решение одного игрока действует для всей комнаты.</p>'))
}
function program(){open('watch',watch(s))}
function launch(id:number){
 if(id===1){if(!s.service.patrol.length)send({type:'patrol',rank:s.rank});close();return}
 if(id===11){orders();tab='side';orders(false);return}
 const rank=s.rank,token=s.service.tokens[p.slot]
 open('exercise','')
 exercise=drill(id,rank,html=>{screen.innerHTML=html},()=>{
  if(send({type:'drill',rank,id,token})){
   sound.noise('stamp');notice('Зачтено • +2 ₽',1900);save()
  }
  program()
 })
}
function action(value:string){
 sound.start();sound.noise('click')
 const [a,k]=value.split('-'),n=Number(k)
 switch(a){
 case 'ruling':
  if(send({type:'report',id:currentReport,choice:n,rank:s.rank})){
   open('decision',sheet('Резолюция','<p>'+esc(incidents[currentReport][4+n])+'</p>'+btn('close','Подшить в дело','check')))
   save()
  }else close()
  break
 case 'watch':program();break
 case 'exercise':launch(n);break
 case 'answer':exercise?.input(n);break
 case 'certify':
  if(send({type:'certify',rank:s.rank})){save();close();notice('Смена сдана. Выполни последнее задание.')}
  break
 case 'coop':lobby();break
 case 'room':roomInfo();break
 case 'connect':connect(k);break
 case 'abort':room?.close();room=undefined;lobby();break
 case 'share':copyInvite();break
 case 'chat':writeChat();break
 case 'new':
  if(readSave())open('reset',sheet('Начать заново?',`<p>Предыдущее сохранение в этом браузере заменится, включая звание и наряды.</p><div class="actions">${btn('confirm','Начать заново','next','cta')}${btn('close','Отмена')}</div>`))
  else start()
  break
 case 'confirm':start();break
 case 'continue':start(true);break
 case 'home':home();break
 case 'close':close();break
 case 'sound':
  sound.on=!sound.on;localStorage.setItem('404-mute',sound.on?'no':'yes')
  if(mode==='menu')home();else settings()
  break
 case 'full':
  if(!document.fullscreenElement)void document.documentElement.requestFullscreen().catch(()=>notice('Полноэкранный режим недоступен.'))
  else void document.exitFullscreen()
  break
 case 'options':settings();break
 case 'say':answer(n);break
 case 'map':chart();break
 case 'rank':open('dossier',dossier(s,n));break
 case 'item':p.tool=s.items[n];close();break
 case 'orders':orders();break
 case 'pick':choose(n);break
 case 'auto':auto();break
 case 'tab':tab=k;selected=[];orders(false);break
 case 'send':issue();break
 case 'delegate':auto();issue();break
 case 'swap':
  if(send({type:'swap',id:focused,replace:Number((byId('successor') as HTMLSelectElement).value)})){notice('Кадровый приказ подписан.');orders(false)}
  break
 case 'sign':{
  const t=cur(s)
  if(t?.kind==='sign'&&send({type:'advance',seq:s.serial})){notice(t.done,5000);if(mode==='orders')close()}
  break}
 case 'cancel':send({type:'cancel',index:n});selected=[];orders(false);break
 case 'cmd':units(k);break
 case 'form':case 'dismiss':units(a);break
 }
}
screen.addEventListener('click',e=>{
 const button=(e.target as Element).closest<HTMLButtonElement>('[data-a]')
 if(button&&!button.disabled)action(button.dataset.a!)
})
screen.addEventListener('input',e=>{
 const input=e.target as HTMLInputElement
 if(input.id==='sens'){sensitivity=+input.value;localStorage.setItem('404-mouse',input.value)}
 if(input.id==='quality'){view.quality=+input.value/100;view.resize();localStorage.setItem('404-scale',String(view.quality))}
 if(input.id==='stance'){send({type:'stance',value:input.value as State['stance']});orders(false)}
 if(input.id==='decree'){side=+input.value;orders(false)}
})


window.addEventListener('keydown',e=>{
 const code=e.code
 if(code==='Enter'&&mode==='chat'){e.preventDefault();writeChat();return}
 if(code==='Enter'&&mode==='lobby'&&e.target instanceof HTMLInputElement){connect('join');return}
 if(code==='Escape'&&!e.repeat){
  if(mode&&mode!=='menu')close()
  else if(!mode)pause()
  return
 }
 if(!playing||e.target instanceof HTMLInputElement||e.target instanceof HTMLSelectElement)return
 if(code==='Tab'||code==='Space'||code.startsWith('Arrow'))e.preventDefault()
 if(e.repeat)return
 if(mode){
  if((mode==='answer'||mode==='promotion')&&['Digit1','Enter','Space','KeyE'].includes(code))close()
  else if(mode==='talk'&&code.startsWith('Digit'))answer(Number(code.slice(-1))-1)
  else if(mode==='manual'&&code==='Space')game?.press(true)
  else if(({watch:'KeyV',orders:'KeyQ',map:'KeyM',journal:'KeyJ',dossier:'KeyR',items:'Tab'} as Record<string,string>)[mode]===code)close()
  return
 }
 keys.add(code)
 switch(code){
 case 'KeyB':radioReport();break
 case 'KeyV':program();break
 case 'KeyE':interact();break
 case 'KeyT':if(coop)chatPanel();break
 case 'KeyP':if(coop)roomInfo();break
 case 'KeyQ':{
  const id=nearest(s,p)?.npc
  orders(true,id!==undefined&&under(s).includes(id)&&!['order','replace','sign'].includes(cur(s)?.kind)?id:-1)
  break}
 case 'KeyM':chart();break
 case 'KeyJ':open('journal',journal(s));break
 case 'KeyR':open('dossier',dossier(s,s.rank));break
 case 'Tab':inventory();break
 case 'KeyC':
  if(!view.photo)view.photo=true
  else if(!view.inspect)view.inspect=true
  else view.photo=view.inspect=false
  break
 case 'Space':if(height===0)velocity=4;break
 case 'KeyF':interact();break
 }
})
window.addEventListener('keyup',e=>{keys.delete(e.code);if(e.code==='Space')game?.press(false)})
canvas.addEventListener('pointerdown',()=>{sound.start();lock()})
document.addEventListener('mousemove',e=>{
 if(mode||!playing||(!document.pointerLockElement&&!(e.buttons&1)))return
 p.yaw-=e.movementX*sensitivity*.000022
 p.pitch=clamp(p.pitch-e.movementY*sensitivity*.000022,-1.34,1.26)
})
document.addEventListener('pointerlockchange',()=>{
 if(!document.pointerLockElement&&playing&&!mode&&document.hasFocus())pause()
})
window.addEventListener('blur',()=>{keys.clear();save();if(!mode&&playing&&!coop)pause()})
window.addEventListener('pagehide',()=>{save();room?.close()})
window.addEventListener('pageshow',e=>{if(e.persisted&&coop)home()})
const held=(name:string)=>Number(keys.has(name))
let height=0,velocity=0,nextStep=0
function move(dt:number,t:number){
 const crouch=held('ControlLeft')||held('ControlRight')
 p.yaw+=(held('ArrowLeft')-held('ArrowRight'))*dt*2.2
 p.pitch=clamp(p.pitch+(held('ArrowUp')-held('ArrowDown'))*dt*1.6,-1.34,1.26)
 const f=held('KeyW')-held('KeyS'),r=held('KeyD')-held('KeyA')
 const len=Math.hypot(f,r)||1
 p.walk=!!(f||r);p.sprint=!!(p.walk&&!crouch&&held('ShiftLeft')&&s.food>1&&s.energy>1)
 const speed=(p.sprint?7.4:crouch?1.8:4.3)*dt/len
 const sn=Math.sin(p.yaw),cs=Math.cos(p.yaw)
 const dx=(r*cs-f*sn)*speed,dz=(-r*sn-f*cs)*speed
 const steps=Math.ceil(Math.max(Math.abs(dx),Math.abs(dz))/.15)
 for(let i=0;i<steps;i++){
  if(!blocked(pt(p.x+dx/steps,p.z),s.rank))p.x+=dx/steps
  if(!blocked(pt(p.x,p.z+dz/steps),s.rank))p.z+=dz/steps
 }
 velocity-=dt*11.4;height=Math.max(0,height+velocity*dt)
 if(height===0)velocity=0
 p.eye=(crouch?1.119:p.slot%2?1.592:1.689)+height
 if(t>nextStep&&p.walk&&!height){sound.noise('step');nextStep=t+(p.sprint?.28:.395)}
}
let last=0,lastPaint=0,lastSave=0
function frame(ms:number){
 const t=ms/1000,dt=Math.min(.13,t-last);last=t
 if(playing){
  if(!mode)move(dt,t);else p.sprint=p.walk=false
  if(p.walk)activity()
  const check=s.service.patrol[0]
  if(!mode&&check&&t-lastVisit>1&&dist(p,places[check])<2.2){
   lastVisit=t;send({type:'visit',rank:s.rank,key:check});notice('Пункт пройден • '+places[check].name,1600)
  }
  if(mode==='report'&&reportId(s)!==currentReport){close();notice('Рапорт закрыт.')}
  if(guest&&t-lastPing>3&&ms-touched<4000){room?.send({kind:'active'});lastPing=t}
  if(!guest&&(coop||!['pause','options','promotion','reset'].includes(mode))){
   const prevReport=reportId(s)
   const event=s.event
   const before=[s.rank,s.serial,s.jobs.length,s.log[0]] as const
   tick(s,dt,p,target,ms-touched<30000)
   if(reportId(s)>=0&&reportId(s)!==prevReport)notice('Входящий рапорт • B',3000)
   if(s.event!==event&&event!==-1)notice('Громкая связь  /  '+s.news,6200)
   if(before[1]!==s.serial||s.jobs.length!==before[2])progress(...before)
  }
  if(room&&t-netLast>=.065){
   netLast=t
   if(guest)room.send({kind:'move',avatar:p})
   else{const full=t-netFull>.65;broadcast(full);if(full)netFull=t}
  }
  if(t>lastSave+5){lastSave=t;save()}
 }
 view.draw(t,dt,s,p,remotes,!playing,target)
 if(t>lastPaint+.065){
  lastPaint=t
  if(playing&&!mode)updateHud(s,p,remotes,view,coop)
  else if(mode==='map')mapDraw(byId('chart') as HTMLCanvasElement,s,p,remotes,true)
  else if(mode==='orders'||mode==='journal')for(const el of screen.querySelectorAll<HTMLElement>('[data-job]'))el.textContent=phase(s,+el.dataset.job!)
 }
 if(mode==='watch'||mode==='exercise'){
  const clock=byId(mode==='watch'?'until':'drillTime')
  if(clock&&s.rank<10)clock.textContent=remaining(s)?'Осталось • '+timeText(remaining(s))+(ms-touched>30000&&!guest?' • пауза':''):'Время отслужено'
  const submit=byId('submitDuty') as HTMLButtonElement|null
  if(submit)submit.disabled=!qualified(s)
 }
 game?.draw(t)
 byId('loading')?.remove()
 requestAnimationFrame(frame)
}
function boot(){
 home();requestAnimationFrame(frame)
 const invite=location.hash.match(/^#(lan|online)=([A-Z2-9]{7})$/)
 if(invite){
  pending=invite[2];netType=invite[1] as NetMode
  history.replaceState(null,'',location.pathname+location.search)
  lobby()
 }
 if(!location.hostname.endsWith('github.io'))void fetch('./lan.json').then(r=>r.ok?r.json():null).then(m=>{
  if(m?.version===1){hasLAN=true;if(!invite)netType='lan'}
 }).catch(()=>{})
}


function lobby(){
 const v=readSave(multi),single=readSave()
 open('lobby',sheet('Совместная служба',`
 <p>До четырёх игроков. Одна карьера, общий опыт и приказы. Прогресс комнаты хранится у ведущего отдельно от одиночного.</p>
 <select id="transport">
 <option value="online" ${netType==='online'?'selected':''}>Интернет • WebRTC</option>
 ${hasLAN||netType==='lan'?'<option value="lan" '+(netType==='lan'?'selected':'')+'>Локальная сеть • LAN</option>':''}
 </select>
 <div class="fine">Интернет использует PeerJS для установки соединения. Играй с теми, кому доверяешь. LAN работает через один сервер игры.</div>
 <h3>Ведущему</h3>
 <div class="actions">
 ${v?btn('connect-resume','Продолжить • '+ranks[v.s.rank-1].title,'next'):''}
 ${btn('connect-host',v?'Новая комната':'Создать комнату','team','cta')}
 ${single&&!v?btn('connect-solo','Взять копию одиночной игры','','quiet'):''}</div>
 <h3>Напарнику</h3><div class="join"><input type="text" id="code" maxlength="7" placeholder="Код комнаты" value="${pending}" autocomplete="off" spellcheck="false">${btn('connect-join','Войти','arrow')}</div>
 <p class="fine">Второй слот — Вера. В комнате общее звание, вещи и назначенцы. Переписка по T, приглашение по P.</p>`))
}
function roomInfo(){
 if(!room)return
 const link=room.link
 open('room',sheet('Комната • '+room.code,`
 <p>${room.type==='lan'?'Локальная сеть':'Интернет'} • Ведущий хранит общее сохранение.</p>
 <div class="roster">${[p,...remotes.map(r=>r.avatar)].sort((a,b)=>a.slot-b.slot).map(a=>'<p>★ '+guestName(a.slot)+(a===p?' • ты':'')+(a.slot===0?' • ведущий':'')+'</p>').join('')}</div>
 <div class="fine">Приглашение</div><input id="invite" readonly type="text" value="${esc(link)}">
 ${location.hostname==='127.0.0.1'||location.hostname==='localhost'?'<p class="fine">Адрес этой вкладки доступен только на этом ПК. Для второго ПК откройте одинаковый сетевой адрес игры и введите код.</p>':''}
 <div class="actions">${btn('share','Скопировать код','paper')}${btn('close','В часть','play','cta')}</div>`))
}
function copyInvite(){
 const code=room?.code||''
 if(navigator.clipboard)void navigator.clipboard.writeText(code).then(()=>notice('Код скопирован.')).catch(()=>notice(code))
 else{
  const field=byId('invite') as HTMLInputElement
  field.focus();field.setSelectionRange(field.value.length-7,field.value.length)
  notice('Нажми Ctrl+C')
 }
}
function connect(which:string){
 if(mode==='lobby'){
  netType=(byId('transport') as HTMLSelectElement).value as NetMode
  pending=(byId('code') as HTMLInputElement).value.trim().toUpperCase()
 }
 if(which==='join'&&!/^[A-Z2-9]{7}$/.test(pending)){notice('Нужны семь символов из приглашения.');return}
 if(which==='host'&&readSave(multi)){
  open('reset',sheet('Заменить сохранение комнаты?',`<p>Предыдущая совместная карьера заменится после создания комнаты. Одиночная останется.</p><div class="actions">${btn('connect-fresh','Создать','team','cta')}${btn('coop','Назад')}</div>`));return
 }
 room?.close()
 open('connecting',sheet('Связь с частью…','<p>Подключение. Если сеть не пропускает прямое соединение, используй LAN.</p>'+btn('abort','Отмена','back')))
 const load=which==='resume'?readSave(multi):which==='solo'?readSave():undefined
 room=new Room(netType,which==='join'?pending:'',{
  ready(slot){
   guest=slot!==0;coop=true;p=fresh(slot);height=velocity=0
   if(guest){room?.send({kind:'move',avatar:p});return}
   s=load?.s||initial();if(load)p={...load.p,slot:0}
   playing=true;initHud();roomInfo();save()
  },
  join(id){
   remotes=remotes.filter(r=>r.avatar.slot!==id)
   remotes.push({name:guestName(id),avatar:fresh(id)})
   notice(guestName(id)+' в части.');broadcast(true)
   if(mode==='room')roomInfo()
  },
  left(id){
   remotes=remotes.filter(r=>r.avatar.slot!==id)
   notice(guestName(id)+' покидает часть.');broadcast(true)
   if(playing)updateHud(s,p,remotes,view,coop)
   if(mode==='room')roomInfo()
  },
  data:receive,
  end(message){home();notice(message,5600)}
 })
}
function chatPanel(){
 open('chat',sheet('Связь с отрядом',`<div id="chatlog">${chat.map(t=>'<p>'+esc(t)+'</p>').join('')}</div>
 <div class="join"><input type="text" id="message" maxlength="170" placeholder="Сообщение" autocomplete="off">${btn('chat','Отправить','chat')}</div>`))
 byId('message').focus()
}
function incoming(slot:number,text:string){
 const line=guestName(slot)+' • '+text.slice(0,170)
 chat.push(line);chat=chat.slice(-12)
 if(mode==='chat'){const log=byId('chatlog');log.innerHTML=chat.map(t=>'<p>'+esc(t)+'</p>').join('');log.scrollTop=log.scrollHeight}
 else notice(line,6000)
}
function writeChat(){
 const text=(byId('message') as HTMLInputElement).value.trim()
 if(text){room?.send({kind:'chat',slot:p.slot,text});if(!guest)incoming(0,text)}
 close()
}
function broadcast(full:boolean){
 if(!room||guest||!remotes.length)return
 const avatars=[p,...remotes.map(r=>r.avatar)]
 room.send(full?{kind:'sync',avatars,state:s}:{kind:'sync',avatars,actors:s.soldiers.map(n=>[n.x,n.z,n.yaw,n.move,n.mode])})
}


function receive(id:number,msg:Packet){
 if(!msg||typeof msg!=='object'||!room||!coop)return
 if(!guest&&msg.kind==='active'){activity();return}
 if(msg.kind==='chat'&&typeof msg.text==='string'){
  const slot=guest?(msg.slot??0):id
  incoming(slot,msg.text)
  if(!guest)room.send({kind:'chat',slot,text:msg.text.slice(0,170)})
  return
 }
 if(guest){
  if(id!==0)return
  if(msg.kind==='note'){notice(msg.text);return}
  if(msg.kind!=='sync'||!Array.isArray(msg.avatars))return
  const prev=remotes.length
  remotes=msg.avatars.filter(a=>validAvatar(a,a.slot)&&a.slot!==p.slot).map(avatar=>({name:guestName(avatar.slot),avatar}))
  if(mode==='room'&&remotes.length!==prev)roomInfo()
  if(msg.state&&msg.state.version===1&&msg.state.soldiers?.length===people.length){
   const before=[s.rank,s.serial,s.jobs.length,s.log[0]] as const
   const event=s.event
   const oldScore=s.service.score,oldPass=s.service.certified
   s=msg.state
   if(mode==='watch'&&(oldScore!==s.service.score||oldPass!==s.service.certified))program()
   if(!playing){
    const lead=remotes.find(r=>r.avatar.slot===0)?.avatar
    if(lead){p.x=lead.x;p.z=lead.z;p.yaw=lead.yaw
     for(const dx of [1.32,-1.32,2.4,-2.4])if(!blocked(pt(p.x+dx,p.z),s.rank)){p.x+=dx;break}
    }
    playing=true;initHud();close();notice('Ты в части • '+guestName(p.slot)+'   /   T — чат, P — состав комнаты')
   }else{
    if(event!==s.event&&event!==-1)notice('Громкая связь  /  '+s.news,6200)
    if(s.serial!==before[1]&&(mode==='manual'||mode==='talk'))close()
    progress(...before)
   }
  }else if(playing&&msg.actors?.length===s.soldiers.length){
   msg.actors.forEach(([x,z,yaw,move,mode],i)=>Object.assign(s.soldiers[i],{x,z,yaw,move,mode}))
  }
 }else{
  const actor=remotes.find(r=>r.avatar.slot===id)
  if(!actor)return
  if(msg.kind==='move'&&validAvatar(msg.avatar,id))actor.avatar=msg.avatar
  if(msg.kind==='act'){
   const a=msg.action
   if(!a||typeof a!=='object')return
   if('id' in a&&!Number.isSafeInteger(a.id))return
   if(a.type==='order'&&(!Array.isArray(a.crew)||a.crew.length>19||!a.crew.every(Number.isSafeInteger)||a.decree!==undefined&&(!Number.isInteger(a.decree)||!decrees[a.decree])))return
   if(a.type==='cancel'&&!Number.isSafeInteger(a.index))return
   if(a.type==='swap'&&!Number.isSafeInteger(a.replace))return
   const before=[s.rank,s.serial,s.jobs.length,s.log[0]] as const
   if(apply(s,a,id)){
    if(mode==='watch')program()
    if(before[1]!==s.serial&&['talk','manual'].includes(mode))close()
    progress(...before)
    if(a.type==='order'&&mode==='orders')orders()
   }else room.send({kind:'note',text:'Задание или состав уже изменились. Сверься с журналом.'},id)
   broadcast(true)
  }
 }
}
boot()

