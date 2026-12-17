import '@fontsource/oswald/cyrillic-700.css'
import '@fontsource/oswald/latin-700.css'
import '@fontsource/pt-sans/cyrillic-400.css'
import '@fontsource/pt-sans/cyrillic-700.css'
import '@fontsource/pt-sans/latin-400.css'
import '@fontsource/pt-sans/latin-700.css'
import {drill,dutyClockLabel,watch} from './drills.ts'
import {reportId} from './service.ts'
import {readCareer,writeCareer,hasCareerBytes,TEAM_SAVE_V1,SOLO_SAVE_V1} from './career-store.ts'
import {currentGoal,syncGoalCard} from './goal.ts'
import {currentRankErrand,ERRAND_CHOICES} from './rank-errands.ts'
import {syncRankLife} from './rank-life-ui.ts'
import {dist,places} from './map.ts'
import {loadModels} from './models.ts'
import {createRenderer,View,type Avatar} from './render.ts'
import type {Remote} from './render.ts'
import {apply,autoCrew,candidates,cur,formation,free,initial,tick,under,availableSlots,type Action,type State} from './sim.ts'
import {clamp,spawn,pt} from './map.ts'
import {entranceDirectory,pairArrival,recoverWalkPoint,walkAvatar} from './interiors.ts'
import {createWalkPreview} from './walk-route.ts'
import {walkDistance} from './field-map.ts'
import {createDoorPin} from './door-pin.ts'
import {interiorActivity} from './interior-activity.ts'
import {sharedInteriorStamps} from './interior-stamps.ts'
import {atCheckpointDesk,checkpointInspection} from './checkpoint-inspection.ts'
import {createInteriorVoiceCues} from './interior-voice.ts'
import {paAnnouncement} from './pa-content.ts'
import {ALARM_BADGE,BaseAlarmHost,alarmChime,alarmPacketState,byAlarmDesk,grantAlarmBadge,newerAlarmState,type AlarmInput,type AlarmSeat,type AlarmState} from './base-alarm.ts'
import {alarmMarkup} from './base-alarm-ui.ts'
import './base-alarm.css'
import {Room,guestName,validAvatar,ROOM_CODE,ROOM_SEATS,type Packet,type RoomEndKind} from './net.ts'
import {serverIsLan} from './lan-probe.ts'
import {copySelectedInvite,lobbyCopy,rosterAside,tryCopyInvite,type InviteKind} from './lobby-copy.ts'
import './lan-room.css'
import {btn,esc,key,menu,mapDraw} from './design.ts'
import {chartGoal} from './chart.ts'
import {byId,hud,screen,initHud,updateHud,notice,nearest} from './hud.ts'
import {commandPanel,dossier,journal,phase,promotion,sheet} from './panels.ts'
import {pauseMarkup,focusPauseDialog,wrapPauseTab} from './pause-ui.ts'
import {pairedGameplay} from './pair-game.ts'
import {Sound,minigame,tip} from './work.ts'
import {configureVoice,getVoicePrefs,hasVoiceClip,npcPlaybackCue,playPublicAddress,playVoice,replayVoice,setVoiceVisible,silenceVoice,stopPublicAddress,stopVoice,voiceDurationMs,voiceUnlock} from './voice.ts'
import {createPairArrival,pairArrivalCaption} from './voice-arrival.ts'
import {createNpcAmbient} from './npc-life.ts'
import type {VoiceCue} from './voice-player.ts'
import {people,decrees,ranks} from './content.ts'
import {CutsceneSession} from './cutscene-session.ts'
import {CutsceneOverlay} from './cutscene-view.ts'
import {SharedDialogueHost,DIALOGUE_WINDOW_MS,acceptDialogueVersion,emptyDialogueVersion,
 type DialogueCancellation,type DialogueVersion,type ResidentSceneWire,type Seat,type SharedDialogueInput,type SharedDialogueSource} from './shared-dialogue.ts'
import {sharedDialogueMarkup,sharedDialogueShortcut} from './shared-dialogue-ui.ts'
import {SharedDialogueLink} from './shared-dialogue-link.ts'
import {applySharedDecision,prepareSharedDialogue,requiresSharedVote} from './shared-dialogue-game.ts'
import {sharedDialogueCue,sharedDialogueVoiceChange} from './shared-dialogue-voice.ts'

const canvas=byId('world') as HTMLCanvasElement
const renderer=createRenderer(canvas)
await Promise.all([document.fonts.load('700 40px Oswald','ЧАСТЬ 404'),loadModels()])
const view=new View(renderer)
const sound=new Sound()
let exercise:ReturnType<typeof drill>|undefined
let touched=performance.now(),lastPing=0,lastVisit=0
function activity(){touched=performance.now()}
window.addEventListener('keydown',activity)
window.addEventListener('pointerdown',activity)
window.addEventListener('mousemove',activity)
function unlockFromInput(event:Event){
 if(event.isTrusted&&!(event instanceof KeyboardEvent&&event.repeat))voiceUnlock()
}
window.addEventListener('pointerdown',unlockFromInput,{capture:true,passive:true})
window.addEventListener('keydown',unlockFromInput,{capture:true,passive:true})
window.addEventListener('click',unlockFromInput,{capture:true,passive:true})
type DialogueVoice=VoiceCue|{npc:number,caption:string,eventId?:string}
function cueFromVoiceDetail(detail:DialogueVoice|undefined){
 if(!detail||typeof detail!=='object')return
 if('npc' in detail){
  const cue=npcPlaybackCue(detail.npc,detail.caption)
  if(cue)return {...cue,eventId:detail.eventId}
 }else if(typeof detail.speakerId==='string'&&typeof detail.lineId==='string')return detail
}
function playVoiceEvent(event:Event){
 const cue=cueFromVoiceDetail((event as CustomEvent<DialogueVoice>).detail)
 if(cue)playVoice(cue)
 else stopVoice()
}
function replayVisibleVoice(expected?:VoiceCue){
 if(replayVoice(expected))return
 const {enabled,volume}=getVoicePrefs()
 notice(!enabled||volume===0?'Голоса выключены на этом устройстве. Включите их в настройках.':'В этой реплике нет озвучки.')
}
window.addEventListener('404-cutscene-voice',playVoiceEvent)
window.addEventListener('404-cutscene-voice-stop',stopVoice)
window.addEventListener('404-cutscene-voice-replay',event=>replayVisibleVoice((event as CustomEvent<VoiceCue>).detail))
window.addEventListener('404-cutscene-voice-silence',silenceVoice)
window.addEventListener('404-dialogue-voice',playVoiceEvent)
window.addEventListener('404-dialogue-voice-stop',stopVoice)
window.addEventListener('404-voice-unavailable',()=>notice('Не удалось воспроизвести голос. Текст реплики остаётся на экране.'))
document.addEventListener('visibilitychange',()=>setVoiceVisible(!document.hidden))
setVoiceVisible(!document.hidden)
let s=initial()
function fresh(slot=0):Avatar{return {...spawn,x:slot*1.25,slot,walk:false,sprint:false,tool:'',eye:1.655,yaw:0,pitch:0}}
let p=fresh(),remotes:Remote[]=[]
let mode='menu',playing=false,promote=false,coop=false,guest=false
const target=-1
let tab='career',selected:number[]=[],side=0,focused=2
let game:ReturnType<typeof minigame>|undefined
const keys=new Set<string>()
let sensitivity=+(localStorage.getItem('404-mouse')||100)
let captureCursor=localStorage.getItem('404-pointer-lock')!=='off'
let releasingLock=false,lockWarning=false,dragging=false
view.quality=+(localStorage.getItem('404-scale')||1);view.resize()
let room:Room|undefined,chat:string[]=[],pending='',netLast=0,netFull=0
let lanStatus:'checking'|'ready'|'missing'='checking',lanRequest:AbortController|undefined,guestSyncTimer=0,inviteCopyAttempt=0
let startedAsPair=false
function readSave(key?:string){
 const saved=readCareer(localStorage,key)
 if(!saved)return
 const position=recoverWalkPoint(saved.p,saved.s.rank)
 return {...saved,p:{...saved.p,x:position.x,z:position.z}}
}
function pairReady(){return pairedGameplay(playing,p.slot,room?.slot,remotes.length===1?remotes[0].avatar.slot:undefined)}
let cutsceneUIBlocked=false,preSceneFocus:HTMLElement|null=null,preSceneCanvasInert=false
const cutsceneOverlay=new CutsceneOverlay(input=>{
 if(!room||!coop||!playing)return
 cutsceneSession.submit(input,guest?1:0,performance.now())
},()=>{
 if(guest&&room)cutsceneSession.leaveLocal(1,home)
})
const cutsceneSession=new CutsceneSession({
 send:(wire,to)=>room?.send(wire,to),
 show(scene,seat,now){
  if(!cutsceneUIBlocked){
   cutsceneUIBlocked=true
   preSceneFocus=document.activeElement instanceof HTMLElement?document.activeElement:null
   preSceneCanvasInert=canvas.inert
   canvas.inert=true;screen.inert=true;dragging=false;keys.clear()
   screen.dataset.sceneOwner='cutscene'
   screen.classList.add('cutscene-underlay');hud.classList.add('cutscene-underlay')
   if(document.pointerLockElement===canvas){releasingLock=true;document.exitPointerLock()}
  }
  cutsceneOverlay.show(scene,seat,now)
 },
 hide(reason){
  cutsceneOverlay.end();cutsceneUIBlocked=false;keys.clear()
  canvas.inert=preSceneCanvasInert||!!mode;screen.inert=false
  if(screen.dataset.sceneOwner==='cutscene')delete screen.dataset.sceneOwner
  screen.classList.remove('cutscene-underlay');hud.classList.remove('cutscene-underlay')
  if(mode){
   const fallback=screen.querySelector<HTMLElement>('button:not(:disabled),input:not(:disabled),[tabindex="-1"]')
   ;(preSceneFocus?.isConnected?preSceneFocus:fallback)?.focus({preventScroll:true})
  }else if(playing)canvas.focus({preventScroll:true})
  preSceneFocus=null
  if(reason==='ready-timeout'||reason==='vote-timeout')notice('Сцена закрыта: не дождались обоих игроков. Выбор не применён.')
  if(reason==='skipped')notice('Сцену пропустили по согласию обоих.')
  if(reason==='declined')notice('Необязательную сцену не запустили. Служба продолжается.')
  if(reason==='disconnect')notice('Совместная сцена прервана: напарник отключился.')
 },
})
let alarmHost=new BaseAlarmHost()
let alarmState:AlarmState|undefined,alarmClock=0
function alarmIsActive(){return alarmState?.phase==='ready'||alarmState?.phase==='rush'}
function alarmShow(next:AlarmState){
 const previous=alarmState
 alarmState=next;alarmClock=performance.now()+next.ms
 if(next.phase==='won'||next.phase==='stopped'){
  if(screen.dataset.sceneOwner==='alarm')delete screen.dataset.sceneOwner
  if(mode==='alarm')close(false)
  if(next.phase==='won'){
   alarmChime(sound.ctx,sound.on,true)
   notice('Бумажный потоп остановлен. Утёнка назначили архивариусом. ★ Общая награда: '+ALARM_BADGE,8000)
  }else notice('Бумажная тревога завершена без награды. Служба продолжается.',4800)
  return
 }
 const focused=mode==='alarm'&&document.activeElement instanceof HTMLElement?document.activeElement.dataset.a:undefined
 const headerFocus=previous?.round!==next.round||previous?.phase!==next.phase
 if(!previous||previous.id!==next.id){stopVoice();alarmChime(sound.ctx,sound.on,false)}
 open('alarm',alarmMarkup(next,guest?1:0));screen.dataset.sceneOwner='alarm'
 focusPauseDialog(screen,headerFocus?(next.phase==='ready'?'alarm:ready':'alarm:hint'):(focused||'alarm:hint'))
 if(!headerFocus&&focused&&!screen.querySelector(`[data-a="${focused}"]`)){
  screen.querySelector<HTMLButtonElement>('[data-a="alarm:0"],[data-a="alarm:hint"],[data-a="alarm:stop"]')?.focus()
 }
}
function alarmPublish(next:AlarmState|undefined){
 if(!next)return
 if(next.phase==='won'&&grantAlarmBadge(s)){save();broadcast(true)}
 alarmShow(next);room?.send({kind:'alarm-state',state:next},1)
}
function alarmHandle(seat:AlarmSeat,input:unknown){
 if(!room||guest||!pairReady()||!input||typeof input!=='object')return
 if((input as AlarmInput).op==='offer'){
  const avatar=seat===0?p:remotes.find(r=>r.avatar.slot===seat)?.avatar
  if(!avatar||!byAlarmDesk(avatar)||mode||cutsceneIsActive()||sharedDialogueIsVoting()||s.medals.includes(ALARM_BADGE))return
  const id=Array.from(crypto.getRandomValues(new Uint8Array(12)),x=>x.toString(16).padStart(2,'0')).join('')
  alarmPublish(alarmHost.offer(id,Array.from(crypto.getRandomValues(new Uint8Array(6)),x=>x%3),performance.now()));return
 }
 alarmPublish(alarmHost.input(seat,input,performance.now()))
}
function alarmSend(input:AlarmInput){
 if(guest)room?.send({kind:'alarm-input',input},0)
 else alarmHandle(0,input)
}
function alarmAction(value:string){
 if(!alarmState||!alarmIsActive())return
 if(value==='alarm:leave'&&guest){home();return}
 sound.start()
 if(value==='close'||value==='alarm:stop')alarmSend({op:'stop',id:alarmState.id})
 else if(value==='alarm:ready')alarmSend({op:'ready',id:alarmState.id})
 else if(value==='alarm:hint')alarmSend({op:'hint',id:alarmState.id,round:alarmState.round})
 else if(/^alarm:[0-2]$/.test(value))alarmSend({op:'pick',id:alarmState.id,round:alarmState.round,symbol:Number(value.at(-1))})
}
function cutsceneIsActive(){return cutsceneSession.active}
function cutscenePair(){return pairReady()}
let sharedHost=new SharedDialogueHost(),sharedDialogue=emptyDialogueVersion()
let sharedAttempt=0,sharedTimer=0,pendingSharedVote='',lastSharedVoiceEvent=''
let sharedLink:SharedDialogueLink|undefined
let declinedSharedErrand:number|undefined
function save(){
 if(playing&&!guest&&startedAsPair)try{writeCareer(localStorage,{s,p})}catch{notice('Сохранение недоступно в этом браузере.')}
}
const claimPairArrival=(()=>{
 try{return createPairArrival(sessionStorage)}catch{return createPairArrival()}
})()
const interiorVoiceCue=createInteriorVoiceCues()
function announceRoomNote(text:string){
 const cue=room?interiorVoiceCue(room,text,playing&&coop&&!mode&&!cutsceneIsActive()&&!sharedDialogueIsVoting()):undefined
 notice(text,cue?Math.max(4100,(voiceDurationMs(cue)??0)+350):undefined)
 if(cue)playVoice(cue)
}
function announcePublicAddress(previous:number){
 if(s.event===previous||previous===-1)return
 const cue=paAnnouncement(previous,s.event,s.news)
 if(!cue)return
 notice('Громкая связь  /  '+s.news,Math.max(6200,(voiceDurationMs(cue)??0)+600))
 playPublicAddress(cue)
}
function playPairArrival(){
 if(!room||!pairReady())return
 const seat=guest?1:0
 const paired=pairReady()
 const cue=claimPairArrival({roomCode:room.code,seat,paired,rank:s.rank,serial:s.serial})
 if(!cue)return
 notice(pairArrivalCaption,7500);playVoice(cue)
}
function setCaptureCursor(value:boolean){
 captureCursor=value;lockWarning=false
 try{localStorage.setItem('404-pointer-lock',value?'on':'off')}catch{ /* The current session can still use the setting. */ }
}
function lockDenied(){
 if(!playing||mode||!captureCursor||lockWarning)return
 lockWarning=true
 notice('Захват курсора недоступен. Для обзора удерживайте кнопку мыши или используйте стрелки.',5500)
}
function lock(){
 if(!captureCursor||!playing||mode||document.pointerLockElement===canvas)return
 try{canvas.requestPointerLock()?.catch(lockDenied)}catch{lockDenied()}
}
function open(next:string,html:string){
 if(next!=='shared-dialogue')releaseSharedDialogueUI()
 if(mode==='options')stopVoice()
 if(next!=='exercise'){exercise?.end();exercise=undefined}
 mode=next;screen.innerHTML=html;keys.clear();hud.hidden=true;dragging=false;canvas.inert=true
 if(next!=='manual')game=undefined
 if(document.pointerLockElement===canvas){releasingLock=true;document.exitPointerLock()}
}
function leaveSession(){
 lanRequest?.abort();lanRequest=undefined
 sharedInteriorStamps.reset()
 checkpointInspection.reset()
 stopPublicAddress();stopVoice()
 cutsceneSession.reset()
 alarmHost=new BaseAlarmHost();alarmState=undefined
 if(screen.dataset.sceneOwner==='alarm')delete screen.dataset.sceneOwner
 resetSharedDialogue()
 save();activityLastRead.clear();clearTimeout(guestSyncTimer);guestSyncTimer=0
 const previous=room;room=undefined;previous?.close()
 chat=[];playing=false;promote=false;coop=false;guest=false;remotes=[];startedAsPair=false;inviteCopyAttempt++
}
function home(){
 doorPin.clear();leaveSession()
 open('menu',menu(!!readSave(),sound.on))
}
function abortConnection(){
 leaveSession();lobby()
}
function close(capture=true){
 if(mode==='shared-dialogue'&&sharedDialogueIsVoting())return
 if(mode==='options')stopVoice()
 if(mode==='options'){
  if(playing)pause('options')
  else{home();screen.querySelector<HTMLButtonElement>('[data-a="options"]')?.focus()}
  return
 }
 if(mode==='connecting'){abortConnection();return}
 if(mode==='room'&&!pairReady()){notice('Ждём напарника. Отправьте ему адрес игры и код комнаты.');return}
 if(!playing){home();return}
 if(promote){promote=false;open('promotion',promotion(s));sound.noise('stamp');return}
 releaseSharedDialogueUI()
 exercise?.end();exercise=undefined;mode='';game=undefined;screen.innerHTML='';hud.hidden=false;keys.clear()
 canvas.inert=false;canvas.focus({preventScroll:true});if(capture)lock()
}
function pause(focus='close'){
 stopVoice()
 open('pause',pauseMarkup(coop,captureCursor,room?.code))
 focusPauseDialog(screen,focus);save()
}
function settings(focus='close'){
 const voice=getVoicePrefs()
 const keys=[['WASD','Движение'],['Shift','Бег'],['Ctrl','Присесть'],['Пробел','Прыжок'],['E','Действие'],['V','Программа смены'],['B','Входящий рапорт'],['Q','Приказы'],['M','Карта'],['J','Журнал'],['R','Личное дело'],['Tab','Вещи'],['C','Камера / форма'],['T','Чат в коопе'],['Esc','Меню / закрыть'],['← ↑ ↓ →','Обзор']]
 open('options',sheet('Настройки',`<div class="actions">${btn('sound','Эффекты '+(sound.on?'вкл.':'выкл.'),sound.on?'sound':'mute')}${btn('full','На весь экран','full')}</div>
 <div class="ledger"><div><label for="sens"><b>Мышь</b></label><input type="range" min="25" max="200" value="${sensitivity}" id="sens"></div>
 <div><label for="quality"><b>Детализация</b></label><input type="range" min="50" max="125" step="5" value="${view.quality*100}" id="quality"></div></div>
 <p><label><input type="checkbox" id="pointerCapture" aria-describedby="pointer-help"${captureCursor?' checked':''}> Захватывать курсор в игре</label></p>
 <p id="pointer-help" class="fine">Без захвата: удерживайте кнопку мыши или используйте стрелки для обзора.</p>
 <h3>Озвучка</h3>
 <p><label><input id="voiceEnabled" type="checkbox"${voice.enabled?' checked':''}> Голоса персонажей и громкая связь</label></p>
 <div class="ledger"><div><label for="voiceVolume"><b>Громкость голосов</b></label><input id="voiceVolume" type="range" min="0" max="100" step="5" value="${Math.round(voice.volume*100)}"></div></div>
 <div class="actions">${btn('voicePreview','Проверить голос','sound')}${btn('voiceStop','Остановить озвучку','mute','quiet')}</div>
 <p class="fine">Настройки действуют только на этом устройстве. Текст реплик всегда виден.</p>
 <h3>Управление</h3><div class="controls">${keys.map(([a,b])=>'<div>'+key(a)+' '+b+'</div>').join('')}</div>
 ${btn('close','Назад','back')}`))
 focusPauseDialog(screen,focus)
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
const chartPreview=createWalkPreview(.075,.6),doorPin=createDoorPin()
function refreshChart(){
 const goal=chartGoal(s),status=byId('chartGoal'),routeText=byId('chartRoute'),list=byId('chartDoors')
 const pin=doorPin.current(s.rank),point=pin?.point??goal.point
 const walk=point?chartPreview(p,point,s.rank):[],meters=walkDistance(p,walk)
 const routeLabel=walk.length===0?point?'К метке нет доступного маршрута.':'':meters<1?pin?'Выбранный вход рядом.':'Цель рядом.':
  `${pin?'Ко входу «'+pin.name+'»':'Путь через проходы'} • ${Math.ceil(meters)} м`
 if(status.textContent!==goal.label)status.textContent=goal.label
 if(routeText.textContent!==routeLabel)routeText.textContent=routeLabel
 if(list.dataset.rank!==String(s.rank)){
  const doors=entranceDirectory(s.rank)
  list.dataset.rank=String(s.rank)
  byId('chartCount').textContent='Входы • '+doors.filter(d=>d.open).length+' / '+doors.length+' доступны'
  list.innerHTML=doors.map(d=>d.open?
   `<li><button type="button" class="chart-door-button" data-a="chartdoor-${d.id}" aria-pressed="false"><b>${esc(d.name)}</b><span>${esc(d.identifier)}${d.pair?' · А+Б':''}</span></button></li>`:
   `<li class="chart-locked"><b>${esc(d.name)}</b> · допуск с ${d.rank} звания</li>`).join('')
 }
 const clear=byId('resetDoorPin') as HTMLButtonElement
 clear.hidden=!pin
 for(const button of list.querySelectorAll<HTMLButtonElement>('[data-a^="chartdoor-"]')){
  const pressed=String(!!pin&&button.dataset.a==='chartdoor-'+pin.id)
  if(pressed!==button.getAttribute('aria-pressed'))button.setAttribute('aria-pressed',pressed)
 }
 mapDraw(byId('chart') as HTMLCanvasElement,s,p,remotes,true,goal.point??null,walk,pin?.point)
}
function chart(focusObjective=false){
 if(focusObjective)doorPin.clear()
 open('map',sheet('Схема части',`<div class="chart-overview">
  <div class="chart-paper"><canvas id="chart" width="1100" height="850" aria-label="Схема двора и дверей" role="img"></canvas></div>
  <div class="chart-sidebar">
   <h3>Ориентиры</h3><p id="chartGoal" role="status"></p><p id="chartRoute" class="chart-route"></p>
   <div class="chart-key"><span>▲ Вы здесь</span><span>◇ Текущая цель</span><span>□ Напарник</span><span>· · · Проходимый путь</span><span>⌃ Открытый вход</span><span>× Нужен допуск</span><span>⊙ Выбранный вход</span></div>
   <details class="chart-directory"><summary id="chartCount">Входы</summary><p class="chart-directory-help">Выбери открытый вход, чтобы проложить путь.</p><ul id="chartDoors"></ul></details>
   <button id="resetDoorPin" class="quiet chart-reset" data-a="chartdoor-reset" hidden>Снять метку входа</button>
  </div></div>`,true))
 refreshChart()
}

function progress(oldRank:number,serial:number,jobCount:number,previousLog:string){
 if(s.rank>oldRank){
  promote=true;sound.noise('stamp')
  if(!mode||mode==='orders')close()
 }
 if(jobCount>s.jobs.length&&s.log[0]!==previousLog)notice(s.log[0],6500)
 if(s.serial>serial){
  if(!guest&&cutscenePair())cutsceneSession.queue(s.serial)
  if(cur(s)?.tool&&s.items.includes(cur(s).tool!))p.tool=cur(s).tool!
  if(s.rank===10)p.tool='Золотой ёршик'
  if(mode==='orders'&&!promote)orders()
  if(mode==='journal')refreshJournal()
  save()
 }
}
function send(a:Action){
 if(!pairReady()){notice('Для продолжения нужен напарник.');return false}
 if(cutsceneIsActive()||alarmIsActive())return false
 if(sharedDialogueIsVoting()||requiresSharedVote(s,a)){
  notice('Это действие требует общего решения.');return false
 }
 if(guest){room?.send({kind:'act',action:a});return true}
 const before=[s.rank,s.serial,s.jobs.length,s.log[0]] as const
 if(!apply(s,a,p.slot)){notice('Обстановка изменилась. Проверь журнал или состав наряда.');return false}
 progress(...before)
 broadcast(true)
 return true
}
const activityLastRead=new Map<string,number>()
function checkpointNotice(text:string|undefined){
 if(text){notice(text);room?.send({kind:'note',text},1)}
}
function interact(){
 if(!pairReady()){notice('Для продолжения нужен напарник.');return}
 const hit=nearest(s,p)
 if(!hit){
  const enabled=!guest&&pairReady()&&!mode&&!cutsceneIsActive()&&!sharedDialogueIsVoting()
  if(enabled&&atCheckpointDesk(p)){
   checkpointNotice(checkpointInspection.toggle({host:p,remotes,enabled}));return
  }
  const pair=interiorActivity(p,remotes,s.rank,coop)
  if(pair){
   const now=performance.now()
   if(now-(activityLastRead.get(pair.id)??-Infinity)>3200){
    activityLastRead.set(pair.id,now)
    notice(pair.ready?pair.readout:pair.wait,pair.ready?5650:2600)
   }
   return
  }
  notice('Подойди поближе и посмотри на человека или предмет.',1800);return
 }
 const task=cur(s)
 if(hit.id==='talk'){
  requestSharedDialogue('talk',hit.npc)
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
function radioReport(){
 if(!pairReady()){notice('Рапорт можно рассмотреть только вдвоём.');return}
 const id=reportId(s)
 if(id<0){notice('Новых рапортов нет.');return}
 requestSharedDialogue('report',id)
}
function program(){open('watch',watch(s))}
function refreshJournal(){
 const scroll=screen.querySelector('article')?.scrollTop||0
 screen.innerHTML=journal(s,!!room,declinedSharedErrand)
 const article=screen.querySelector('article')
 if(article)article.scrollTop=scroll
}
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
 if(mode==='alarm'){alarmAction(value);return}
 if(cutsceneIsActive())return
 if(value.startsWith('shared:')){sharedDialogueAction(value);return}
 sound.start();sound.noise('click')
 const [a,k]=value.split('-'),n=Number(k)
 switch(a){
 case 'watch':program();break
 case 'journal':open('journal',journal(s,!!room,declinedSharedErrand));break
 case 'routine':{
  if(mode!=='journal')break
  const e=currentRankErrand(s)
  if(room){if(k==='discuss'&&e?.ready)requestSharedDialogue('errand',e.key);break}
  const choice=ERRAND_CHOICES.find(item=>item.id===k)
  if(!e?.ready||!choice||s.rank<choice.rank||s.rub<choice.cost)break
  if(send({type:'routine',window:e.key,choice:choice.id})&&!guest){refreshJournal();save()}
  break}
 case 'exercise':launch(n);break
 case 'answer':exercise?.input(n);break
 case 'certify':
  if(mode!=='watch'||!currentGoal(s).canSubmit)break
  if(send({type:'certify',rank:s.rank})){
   if(guest)notice('Запрос на сдачу смены отправлен ведущему.')
   else{save();close();notice('Смена сдана. Выполни последнее задание.')}
  }
  break
 case 'coop':lobby();if(lanStatus!=='ready'&&!lanRequest)void checkLan();break
 case 'checklan':void checkLan();break
 case 'rejoin':lobby();document.getElementById('code')?.focus();break
 case 'room':roomInfo();break
 case 'pauseinvite':if(mode==='pause'&&room){roomInfo();void copyInvite('link')}break
 case 'connect':connect(k);break
 case 'abort':abortConnection();break
 case 'share':void copyInvite(k==='link'?'link':k==='address'?'address':'code');break
 case 'chat':writeChat();break
 case 'home':home();break
 case 'close':close();break
 case 'drag':setCaptureCursor(false);close();break
 case 'sound':
  sound.on=!sound.on;localStorage.setItem('404-mute',sound.on?'no':'yes')
  if(mode==='menu')home();else settings('sound')
  break
 case 'full':
  if(!document.fullscreenElement)void document.documentElement.requestFullscreen().catch(()=>notice('Полноэкранный режим недоступен.'))
  else void document.exitFullscreen()
  break
 case 'voicePreview':
  if(getVoicePrefs().enabled&&getVoicePrefs().volume>0){
   notice('Проверка голоса. Громкость настроена только на этом устройстве.',6000)
   playVoice({speakerId:'narrator',lineId:'voice-preview'})
  }
  else notice('Включите голоса и установите громкость выше нуля.')
  break
 case 'voiceReplay':replayVisibleVoice();break
 case 'voiceStop':silenceVoice();break
 case 'options':settings();break
 case 'map':chart(mode==='journal');break
 case 'chartdoor':
  if(mode==='map'){
   if(k==='reset')doorPin.clear();else doorPin.select(k,s.rank)
   refreshChart()
   if(k==='reset')byId('chartCount').focus({preventScroll:true})
  }
  break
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
 if(input.id==='pointerCapture')setCaptureCursor(input.checked)
 if(input.id==='voiceEnabled'){configureVoice({enabled:input.checked});if(input.checked)voiceUnlock()}
 if(input.id==='voiceVolume')configureVoice({volume:Number(input.value)/100})
 if(input.id==='sens'){sensitivity=+input.value;localStorage.setItem('404-mouse',input.value)}
 if(input.id==='quality'){view.quality=+input.value/100;view.resize();localStorage.setItem('404-scale',String(view.quality))}
 if(input.id==='stance'){send({type:'stance',value:input.value as State['stance']});orders(false)}
 if(input.id==='decree'){side=+input.value;orders(false)}
 if(input.id==='code'&&input.hasAttribute('aria-invalid')){
  input.removeAttribute('aria-invalid');byId('code-status').textContent='Введите код, который прислал ведущий.'
 }
})


window.addEventListener('keydown',e=>{
 if(cutsceneIsActive()){cutsceneOverlay.handleKey(e);return}
 const code=e.code
 if(code==='Enter'&&mode==='chat'){e.preventDefault();writeChat();return}
 if(code==='Enter'&&mode==='lobby'&&e.target instanceof HTMLInputElement&&e.target.id==='code'){e.preventDefault();connect('join');return}
 if(mode==='shared-dialogue'){sharedDialogueKey(e);return}
 if(mode==='alarm'){
  if(code==='Tab')wrapPauseTab(screen,e)
  if(code==='Escape'&&!e.repeat){e.preventDefault();alarmAction('close')}
  if(/^(Digit|Numpad)[1-3]$/.test(code)&&!e.repeat){
   const value='alarm:'+(Number(code.at(-1))-1)
   if(screen.querySelector(`button[data-a="${value}"]`)){e.preventDefault();alarmAction(value)}
  }
  return
 }
 if(code==='Escape'&&!e.repeat){
  if(mode==='pause'||mode==='options')e.preventDefault()
  if(mode&&mode!=='menu')close()
  else if(!mode)pause()
  return
 }
 if(mode==='pause'||mode==='options'){if(code==='Tab')wrapPauseTab(screen,e);return}
 if(mode==='room'||mode==='lobby'||mode==='connecting'||mode==='room-ended'||mode==='reset')return
 if(!playing||e.target instanceof HTMLInputElement||e.target instanceof HTMLSelectElement)return
 if((mode==='journal'||mode==='map')&&(code==='Tab'||(code==='Space'&&e.target instanceof HTMLElement&&e.target.matches('button, summary'))))return
 if(code==='Tab'||code==='Space'||code.startsWith('Arrow'))e.preventDefault()
 if(e.repeat)return
 if(mode){
  if(mode==='journal'&&code==='KeyM')chart(true)
  else if(mode==='map'&&code==='KeyJ')open('journal',journal(s,!!room,declinedSharedErrand))
  else if(mode==='promotion'&&['Digit1','Enter','Space','KeyE'].includes(code))close()
  else if(mode==='manual'&&code==='Space')game?.press(true)
  else if(({watch:'KeyV',orders:'KeyQ',map:'KeyM',journal:'KeyJ',dossier:'KeyR',items:'Tab'} as Record<string,string>)[mode]===code)close()
  return
 }
 keys.add(code)
 switch(code){
 case 'KeyG':if(pairReady()&&byAlarmDesk(p)&&!s.medals.includes(ALARM_BADGE)){sound.start();alarmSend({op:'offer'})}break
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
 case 'KeyJ':open('journal',journal(s,!!room,declinedSharedErrand));break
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
canvas.addEventListener('pointerdown',e=>{
 if(e.button!==0||mode||!playing||cutsceneIsActive())return
 dragging=true;canvas.focus({preventScroll:true});sound.start();lock()
})
window.addEventListener('pointerup',e=>{if(e.button===0)dragging=false})
window.addEventListener('pointercancel',()=>{dragging=false})
document.addEventListener('mousemove',e=>{
 if(mode||!playing||cutsceneIsActive()||(document.pointerLockElement!==canvas&&!(dragging&&(e.buttons&1))))return
 p.yaw-=e.movementX*sensitivity*.000022
 p.pitch=clamp(p.pitch-e.movementY*sensitivity*.000022,-1.34,1.26)
})
document.addEventListener('pointerlockerror',lockDenied)
document.addEventListener('pointerlockchange',()=>{
 if(document.pointerLockElement===canvas){releasingLock=false;lockWarning=false;return}
 if(releasingLock){releasingLock=false;return}
 if(captureCursor&&playing&&!mode&&!cutsceneIsActive()&&document.hasFocus())pause()
})
window.addEventListener('blur',()=>{keys.clear();dragging=false;save();if(!mode&&playing&&!coop)pause()})
window.addEventListener('pagehide',()=>{stopPublicAddress();stopVoice();save();room?.close()})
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
 walkAvatar(p,dx,dz,s.rank)
 velocity-=dt*11.4;height=Math.max(0,height+velocity*dt)
 if(height===0)velocity=0
 p.eye=(crouch?1.119:p.slot%2?1.592:1.689)+height
 if(t>nextStep&&p.walk&&!height){sound.noise('step');nextStep=t+(p.sprint?.28:.395)}
}
const npcAmbient=createNpcAmbient()
let last=0,lastPaint=0,lastSave=0
function frame(ms:number){
 const t=ms/1000,dt=Math.min(.13,t-last);last=t
 if(!guest&&coop)cutsceneSession.tick(ms,s.serial,cutscenePair(),!mode&&!sharedDialogueIsVoting()&&screen.dataset.sceneOwner!=='dialogue')
 if(!guest&&room)alarmPublish(alarmHost.tick(ms))
 if(mode==='alarm'){
  const clock=document.getElementById('alarm-clock'),text=Math.max(0,Math.ceil((alarmClock-ms)/1000))+' с'
  if(clock&&clock.textContent!==text)clock.textContent=text
 }
 const scenePlaying=cutsceneIsActive()
 if(!guest&&room&&sharedHost.expire(ms))publishSharedDialogue()
 if(playing){
  if(!mode&&!scenePlaying&&pairReady())move(dt,t);else p.sprint=p.walk=false
  if(p.walk)activity()
  const check=s.service.patrol[0]
  if(!mode&&!scenePlaying&&pairReady()&&check&&t-lastVisit>1&&dist(p,places[check])<2.2){
   lastVisit=t;send({type:'visit',rank:s.rank,key:check});notice('Пункт пройден • '+places[check].name,1600)
  }
  if(guest&&t-lastPing>3&&ms-touched<4000){room?.send({kind:'active'});lastPing=t}
  if(!guest&&pairReady()&&!scenePlaying&&!alarmIsActive()&&!sharedDialogueIsVoting()){
   const prevReport=reportId(s)
   const event=s.event
   const before=[s.rank,s.serial,s.jobs.length,s.log[0]] as const
   tick(s,dt,p,target,ms-touched<30000)
   if(reportId(s)>=0&&reportId(s)!==prevReport)notice('Входящий рапорт • B',3000)
   announcePublicAddress(event)
   if(before[1]!==s.serial||s.jobs.length!==before[2])progress(...before)
  }
  if(room&&t-netLast>=.065){
   netLast=t
   if(guest)room.send({kind:'move',avatar:p})
   else{const full=t-netFull>.65;broadcast(full);if(full)netFull=t}
  }
  if(t>lastSave+5){lastSave=t;save()}
 }
 // Passing NPC chatter is local ambience; the authoritative state stays untouched.
 const ambient=npcAmbient(s,p,ms,playing&&pairReady()&&!scenePlaying&&!mode&&!sharedDialogueIsVoting(),target)
 if(ambient){
  notice(ambient.name+' • '+ambient.text,Math.max(4100,(voiceDurationMs(ambient)??0)+350))
  const speech={...ambient,caption:ambient.text}
  if(hasVoiceClip(speech))playVoice(speech)
 }
 const interiorEnabled=!guest&&pairReady()&&!scenePlaying&&!mode&&!sharedDialogueIsVoting()
 checkpointNotice(checkpointInspection.tick({host:p,remotes,enabled:interiorEnabled}))
 const stamp=sharedInteriorStamps.tick({host:p,remotes,rank:s.rank,now:ms,enabled:interiorEnabled})
 if(stamp){announceRoomNote(stamp);room?.send({kind:'note',text:stamp},1)}
 view.draw(t,dt,s,p,remotes,!playing&&!scenePlaying,target,cutsceneOverlay.camera(ms),scenePlaying)
 if(t>lastPaint+.065){
  lastPaint=t
  if(playing&&!mode&&!scenePlaying){
   updateHud(s,p,remotes,view,coop,doorPin.guide(p,s.rank),declinedSharedErrand)
   const hint=byId('alarm-hint')
   if(pairReady()&&!s.medals.includes(ALARM_BADGE)&&byAlarmDesk(p)){
    if(!hint)byId('mission').insertAdjacentHTML('beforeend','<div id="alarm-hint" class="serviceLine">'+key('G')+' Бумажная тревога · вдвоём</div>')
   }else hint?.remove()
  }
  else if(mode==='map')refreshChart()
  else if(mode==='orders'||mode==='journal')for(const el of screen.querySelectorAll<HTMLElement>('[data-job]'))el.textContent=phase(s,+el.dataset.job!)
  if(mode==='watch'||mode==='journal'){
   const goal=syncGoalCard(screen,s)
   if(mode==='journal')syncRankLife(screen,s,!!room,declinedSharedErrand)
   const submit=byId('submitDuty') as HTMLButtonElement|null
   if(submit)submit.hidden=submit.disabled=!goal.canSubmit
  }
 }
 if(mode==='watch'||mode==='exercise'){
  const clock=byId(mode==='watch'?'until':'drillTime')
  if(clock&&s.rank<10)clock.textContent=dutyClockLabel(s,!guest&&ms-touched>30000)
 }
 game?.draw(t)
 byId('loading')?.remove()
 requestAnimationFrame(frame)
}
function readLanInvite(){
 const invite=location.hash.match(/^#lan=(.+)$/)
 const hostShortcut=location.hash==='#host'
 if(!['menu','lobby','room-ended'].includes(mode)||!hostShortcut&&(!invite||!ROOM_CODE.test(invite[1])))return false
 pending=hostShortcut?'':invite![1]
 history.replaceState(null,'',location.pathname+location.search)
 lobby()
 if(!hostShortcut)document.getElementById('code')?.focus()
 return true
}
window.addEventListener('hashchange',()=>{
 if(readLanInvite()&&lanStatus!=='ready'&&!lanRequest)void checkLan()
})
function boot(){
 canvas.tabIndex=-1;canvas.setAttribute('aria-label','Игровая сцена')
 home();requestAnimationFrame(frame)
 readLanInvite()
 void checkLan()
}

async function checkLan(){
 lanRequest?.abort()
 const current=lanRequest=new AbortController()
 if(mode==='lobby')pending=(document.querySelector<HTMLInputElement>('#code')?.value||pending).trim().toUpperCase()
 lanStatus='checking'
 if(mode==='lobby')lobby()
 const ready=await serverIsLan(current.signal)
 if(current!==lanRequest)return
 lanRequest=undefined
 lanStatus=ready?'ready':'missing'
 if(mode==='lobby'){
  pending=(document.querySelector<HTMLInputElement>('#code')?.value||pending).trim().toUpperCase()
  lobby()
 }
}

function lobby(){
 const v=readSave(),legacy=readSave(TEAM_SAVE_V1),single=readSave(SOLO_SAVE_V1)
 const available=lanStatus==='ready'
 const stored=hasCareerBytes(localStorage)
 open('lobby',sheet('Совместная служба • LAN',`
 <p>Два игрока: ведущий и напарник. Здесь одна общая карьера. Игра идёт через сервер ведущего в вашей сети Radmin VPN.</p>
 <p class="fine">${lobbyCopy.greeting}</p>
 ${location.hostname==='127.0.0.1'||location.hostname==='localhost'?'<p class="fine">Локальный режим. Для игры с другого ПК включите Radmin VPN, подключитесь к общей сети и перезапустите Start-404.cmd.</p>':''}
 <p role="status">${available?'Сервер LAN готов.':lanStatus==='checking'?'Проверяем сервер LAN…':'Сервер LAN не найден или версия сборки не совпадает. Запустите Start-404.cmd на ПК ведущего и откройте показанный адрес.'}</p>
 ${!available?btn('checklan','Проверить ещё раз','next'):''}
 ${available?`<h3>Ведущему</h3>
 <div class="actions">
 ${v?btn('connect-resume','Продолжить общую игру','next','cta'):''}
 ${btn('connect-host',stored?'Начать общую игру заново':'Создать комнату','team',stored?'quiet':'cta')}
 ${legacy&&!stored?btn('connect-legacy','Взять копию прежней общей игры','','quiet'):''}
 ${single&&!stored?btn('connect-solo','Взять копию одиночной игры','','quiet'):''}</div>
 ${v?'<p class="fine">Звание: '+esc(ranks[v.s.rank-1].title)+'. Общая игра хранится у ведущего в этом браузере по этому адресу.</p>':''}
 <h3>Напарнику</h3><label for="code">Код из приглашения</label>
 <div class="join"><input type="text" id="code" maxlength="7" placeholder="7 символов" value="${esc(pending)}" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-describedby="code-status">${btn('connect-join','Войти','arrow')}</div>
 <p id="code-status" class="fine" role="status">Введите код, который прислал ведущий.</p>
 <p class="fine">${lobbyCopy.codeHint}</p>`:''}`))
}
function roomInfo(){
 if(!room)return
 const link=room.link
 const avatars=[p,...remotes.map(r=>r.avatar)].sort((a,b)=>a.slot-b.slot)
 const feedback=mode==='room'?document.getElementById('invite-feedback')?.textContent:''
 const ready=pairReady()
 open('room',sheet('Комната • '+room.code,`
 <p>Локальная сеть • Общее сохранение хранится у ведущего.</p>
 <p id="room-status" class="lan-room-status" data-ready="${ready}" role="status" tabindex="-1"><b>${ready?'Оба на связи':'Нужен ещё 1 игрок'}</b><span>${avatars.length} из ${ROOM_SEATS} · ${ready?'Комната готова':'Прогресс на паузе'}</span></p>
 <div class="roster">${avatars.map(a=>'<p>★ '+guestName(a.slot)+(a===p?' • ты':'')+(a.slot===0?' • ведущий':'')+'</p>').join('')}</div>
 <p class="fine">${rosterAside(avatars.length)}</p>
 <p class="fine">Напарнику не нужен архив. Пусть откроет приглашение в браузере или введёт код по полному адресу.</p>
 <label class="fine" for="invite-address">Полный адрес сервера</label><input id="invite-address" readonly type="text" value="${esc(room.address)}">
 <label class="fine" for="invite-code">Код комнаты</label><input id="invite-code" readonly type="text" value="${esc(room.code)}">
 <label class="fine" for="invite">Ссылка приглашения</label><input id="invite" readonly type="text" value="${esc(link)}">
 ${location.hostname==='127.0.0.1'||location.hostname==='localhost'?'<p class="fine">Этот адрес работает только на этом ПК. Для игры с другого ПК включите Radmin VPN, подключитесь к общей сети и перезапустите Start-404.cmd.</p>':''}
 <div class="actions">${btn('share-link','Копировать приглашение','paper',ready?'':'cta')}${btn('share-address','Скопировать адрес','paper')}${btn('share-code','Скопировать код','paper')}${ready?btn('close','В часть','play','cta'):''}${btn('home',guest?'Выйти из комнаты':'Закрыть комнату','back','quiet')}</div>
 <p id="invite-feedback" class="fine" role="status">${esc(feedback||'Отправляйте код и ссылку только напарнику.')}</p>`))
 byId('room-status').focus({preventScroll:true})
}
async function copyInvite(kind:InviteKind){
 const active=room
 if(mode!=='room'||!active)return
 const attempt=++inviteCopyAttempt
 const focused=document.activeElement instanceof HTMLElement?document.activeElement:undefined
 const clipboard=navigator.clipboard
 const text=kind==='code'?active.code:kind==='address'?active.address:active.link
 // On HTTP there is no async clipboard: call the legacy copy in this same trusted click.
 const copied=clipboard&&await tryCopyInvite(clipboard,text)
 if(room!==active||mode!=='room'||attempt!==inviteCopyAttempt)return
 const status=byId('invite-feedback')
 const field=byId(kind==='code'?'invite-code':kind==='address'?'invite-address':'invite') as HTMLInputElement
 if(copied||copySelectedInvite(document,field,focused)){status.textContent=lobbyCopy.copied[kind];return}
 status.textContent='Автокопирование недоступно. Текст выделен: скопируйте его вручную (Ctrl+C или ⌘C).'
}
function roomEnded(message:string,kind:RoomEndKind,joining:boolean){
 const recovering=joining&&(kind!=='error'||playing)
 const disconnected=playing||recovering
 const retry=joining&&kind!=='host-left'&&ROOM_CODE.test(pending)
 leaveSession()
 if(kind==='host-left')pending=''
 const next=recovering
  ?'Общий прогресс хранится у ведущего. Если комнаты больше нет, ведущему нужно продолжить игру в том же браузере по тому же адресу и прислать новый код.'
  :joining?'Проверьте адрес из Radmin VPN и код ведущего перед повторным входом.'
  :disconnected&&readSave()?'Проверьте сервер и выберите в лобби «Продолжить общую игру».'
  :'Проверьте, что окно сервера открыто и вы используете адрес ведущего.'
 open('room-ended',sheet(disconnected?'Связь с комнатой потеряна':'Не удалось подключиться',`
 <p id="room-end" role="alert" tabindex="-1">${esc(message)}</p>
 <p>${next}</p>
 <div class="actions">${retry?btn('connect-join','Повторить вход','arrow','cta'):''}${btn(recovering?'rejoin':'coop',recovering?'Ввести новый код':'Вернуться в лобби','back',recovering?'cta':'quiet')}</div>`))
 byId('room-end').focus()
}
function connect(which:string){
 if(lanStatus!=='ready'){void checkLan();return}
 if(mode==='lobby'){
  pending=(byId('code') as HTMLInputElement).value.trim().toUpperCase()
 }else if(!(mode==='reset'&&which==='fresh')&&!(mode==='room-ended'&&which==='join'))return
 if(!['join','host','fresh','resume','legacy','solo'].includes(which))return
 const joining=which==='join'
 if(joining&&!ROOM_CODE.test(pending)){
  const field=byId('code') as HTMLInputElement|null
  if(field){field.setAttribute('aria-invalid','true');byId('code-status').textContent='Нужны семь символов из приглашения.';field.focus()}
  return
 }
 if(which==='host'&&hasCareerBytes(localStorage)){
  open('reset',sheet('Заменить текущее LAN-сохранение?',`<p>Новое прохождение заменит текущий LAN-слот только после входа напарника. Сохранения прежней версии останутся.</p><div class="actions">${btn('connect-fresh','Создать','team','cta')}${btn('coop','Назад')}</div>`));return
 }
 const importing=which==='legacy'||which==='solo'
 if(importing&&hasCareerBytes(localStorage)){lobby();notice('Сначала продолжите или явно замените текущую общую игру.');return}
 const load=which==='resume'?readSave():which==='legacy'?readSave(TEAM_SAVE_V1):which==='solo'?readSave(SOLO_SAVE_V1):undefined
 if((which==='resume'||importing)&&!load){lobby();notice('Сохранение недоступно. Новая комната не создана.');return}
 room?.close()
 startedAsPair=false
 open('connecting',sheet('Связь с частью…',`
 <p id="connection-status" role="status" aria-live="polite">${joining?'Подключаемся к комнате '+esc(pending)+'…':'Создаём комнату…'}</p>
 <p class="fine">Локальная сеть • Radmin VPN</p>
 <p class="fine">${lobbyCopy.connecting}</p>${btn('abort','Отмена','back')}`))
 room=new Room('lan',joining?pending:'',{
  ready(slot){
   guest=slot!==0;coop=true;p=fresh(slot);height=velocity=0
   if(guest){
    const active=room
    byId('connection-status').textContent='Связь установлена. Ждём данные общей игры от ведущего…'
    const hello=dialogueLink().hello()
    if(hello)room?.send(hello)
    room?.send({kind:'move',avatar:p})
    guestSyncTimer=window.setTimeout(()=>{
     if(room===active&&!playing)roomEnded('Ведущий не передал данные общей игры вовремя.','error',true)
    },16000)
    return
   }
   s=load?.s||initial();if(load)p={...load.p,slot:0}
   playing=true;initHud();roomInfo()
  },
  join(id){
   remotes=remotes.filter(r=>r.avatar.slot!==id)
   remotes.push({name:guestName(id),avatar:fresh(id)})
   const firstArrival=!startedAsPair
   startedAsPair=true
   if(mode==='room')close(false)
   notice(guestName(id)+' в части.');save();broadcast(true)
   if(id===1)onSharedDialogueGuestJoin()
   if(firstArrival)playPairArrival()
  },
  left(id){
   if(id===1){sharedInteriorStamps.interrupt();checkpointInspection.interrupt()}
   if(id===1){
    cutsceneSession.disconnect(true,s.serial,performance.now())
    const ended=alarmHost.stop(performance.now());if(ended)alarmShow(ended)
   }
   remotes=remotes.filter(r=>r.avatar.slot!==id)
   const canceled=id===1&&onSharedDialogueGuestLeft()
   save()
   notice(canceled?'Голосование отменено: напарник отключился. Прогресс не изменился.':'Напарник отключился. Прогресс ждёт повторного входа.')
   if(playing)roomInfo()
  },
  data:receive,
  end(message,kind){roomEnded(message,kind,joining)}
 })
}
function sharedDialogueIsVoting(){
 return sharedDialogue.scene?.phase==='voting'
}
function resetSharedDialogue(){
 clearTimeout(sharedTimer);sharedTimer=0;sharedHost=new SharedDialogueHost()
 sharedDialogue=emptyDialogueVersion();sharedLink=undefined;sharedAttempt=0;pendingSharedVote='';lastSharedVoiceEvent='';declinedSharedErrand=undefined
 releaseSharedDialogueUI()
}
function releaseSharedDialogueUI(){
 if(screen.dataset.sceneOwner!=='dialogue')return
 delete screen.dataset.sceneOwner
 window.dispatchEvent(new Event('404-dialogue-voice-stop'))
}
function dialogueLink(){return sharedLink??=new SharedDialogueLink(guest?1:0)}
function onSharedDialogueGuestJoin(){
 dialogueLink().guestJoined();sharedHost.resetGuest()
}
function onSharedDialogueGuestLeft(){
 dialogueLink().guestLeft()
 return cancelSharedDialogue('guest-left')
}
function renderSharedDialogue(){
 const scene=sharedDialogue.scene
 if(!playing||!scene)return
 const selected=screen.contains(document.activeElement)?(document.activeElement as HTMLElement)?.dataset.a:undefined
 screen.dataset.sceneOwner='dialogue'
 const prefs=getVoicePrefs()
 const voiced=prefs.enabled&&prefs.volume>0&&hasVoiceClip(cueFromVoiceDetail(sharedDialogueCue(scene)))
 open('shared-dialogue',sharedDialogueMarkup(scene,guest?1:0,pendingSharedVote===scene.id,voiced))
 const button=selected?Array.from(screen.querySelectorAll<HTMLButtonElement>('button:not(:disabled)')).find(el=>el.dataset.a===selected):undefined
 ;(button||byId('shared-dialogue-title')).focus({preventScroll:true})
 const voice=sharedDialogueVoiceChange(scene,lastSharedVoiceEvent)
 if(voice){
  lastSharedVoiceEvent=voice.eventId
  if(voice.cue)window.dispatchEvent(new CustomEvent('404-dialogue-voice',{detail:voice.cue}))
  else window.dispatchEvent(new Event('404-dialogue-voice-stop'))
 }
}
function setSharedDialogue(next:DialogueVersion){
 const previous=sharedDialogue.scene
 sharedDialogue=next
 declinedSharedErrand=next.declinedErrand
 const scene=next.scene
 if(!scene){
  pendingSharedVote=''
  if(mode==='shared-dialogue')close()
  return
 }
 if(scene.id!==previous?.id||scene.phase!=='voting'||scene.ballot.votes[guest?1:0]!==null)pendingSharedVote=''
 if(scene.phase==='resolved'&&(previous?.id!==scene.id||previous.phase!=='resolved'))sound.noise('stamp')
 renderSharedDialogue()
}
function publishSharedDialogue(to?:Seat){
 const snapshot={...sharedHost.current,declinedErrand:declinedSharedErrand}
 if(to===undefined)setSharedDialogue(snapshot)
 else if(snapshot.scene?.phase!=='voting')snapshot.scene=null
 const wire=dialogueLink().sendState(snapshot)
 if(wire)room?.send(wire,to??1)
}
function cancelSharedDialogue(reason:DialogueCancellation,id?:string){
 if(!sharedHost.cancel(reason,id))return false
 clearTimeout(sharedTimer);sharedTimer=0;publishSharedDialogue()
 return true
}
function tellDialogue(seat:Seat,message:string){
 if(seat===0)notice(message)
 else room?.send({kind:'note',text:message},seat)
}
function requestSharedDialogue(source:SharedDialogueSource,id?:number){
 if(!pairReady()){notice('Для общего решения нужен напарник.');return}
 const context={kind:'dialogue-open' as const,attempt:++sharedAttempt,serial:s.serial}
 const input:SharedDialogueInput=source==='talk'?{...context,source,npc:id}
  :source==='report'?{...context,source,report:id}:{...context,source,window:id}
 if(guest){
  const wire=dialogueLink().sendInput(input)
  if(!wire){notice('Комната ещё синхронизируется. Попробуйте через секунду.');return}
  // The host checks its latest acknowledged pose before accepting a conversation.
  if(source==='talk')room?.send({kind:'move',avatar:p})
  room?.send(wire)
 }else handleSharedDialogue(0,input)
}
function receiveSharedDialogue(id:number,msg:ResidentSceneWire){
 const accepted=dialogueLink().receive(id,msg)
 if(accepted?.kind==='state'){
  const next=acceptDialogueVersion(sharedDialogue,accepted.version)
  if(next)setSharedDialogue(next)
 }else if(accepted?.kind==='hello')publishSharedDialogue(1)
 else if(accepted?.kind==='input')handleSharedDialogue(1,accepted.input)
}
function handleSharedDialogue(seat:Seat,input:SharedDialogueInput){
 if(!room||guest||!pairReady())return
 if(cutsceneIsActive()||alarmIsActive()){
  if(input.kind==='dialogue-open')tellDialogue(seat,'Дождитесь окончания общей сцены.')
  return
 }
 const remote=remotes.find(r=>r.avatar.slot===1)
 if(!remote){tellDialogue(seat,'Для общего решения нужны оба игрока. Дождитесь напарника.');return}
 if(input.kind==='dialogue-cancel'){
  cancelSharedDialogue('cancelled',input.id);return
 }
 if(input.kind==='dialogue-vote'){
  if(sharedHost.vote(seat,input.id,input.choice,performance.now())){
   if(!sharedHost.active){clearTimeout(sharedTimer);sharedTimer=0}
   publishSharedDialogue()
  }
  return
 }
 if(!sharedHost.acceptOpen(seat,input.attempt))return
 if(sharedHost.active){if(seat===1)publishSharedDialogue(1);return}
 if(mode==='connecting'){tellDialogue(seat,'Сначала оба игрока должны войти в часть.');return}
 if(screen.dataset.sceneOwner==='cutscene'){tellDialogue(seat,'Дождитесь окончания общей сцены.');return}
 if(input.source==='errand'&&input.window!==undefined&&input.window===declinedSharedErrand){
  tellDialogue(seat,'Вы уже решили не вмешиваться. Ресурсы не изменились.');return
 }
 const actor=seat===0?p:remote.avatar
 const hit=input.source==='talk'?nearest(s,actor):undefined
 const prepared=prepareSharedDialogue(s,input,hit?.id==='talk'?hit.npc:undefined,actor.tool)
 if('error' in prepared){tellDialogue(seat,prepared.error);return}
 if(!sharedHost.open(seat,prepared.draft,performance.now(),choice=>{
  const action=prepared.readAction(s,choice)
  if(!pairReady())return false
  if(action==='decline'){
   declinedSharedErrand=input.window
   return true
  }
  const before=[s.rank,s.serial,s.jobs.length,s.log[0]] as const
  if(!action||!applySharedDecision(s,action,seat))return false
  progress(...before);save();broadcast(true)
  return true
 }))return
 const startedHost=sharedHost
 clearTimeout(sharedTimer)
 sharedTimer=window.setTimeout(()=>{
  if(room&&!guest&&startedHost===sharedHost&&sharedHost.expire(performance.now()))publishSharedDialogue()
 },DIALOGUE_WINDOW_MS+5)
 publishSharedDialogue()
}
function sharedDialogueAction(value:string){
 const scene=sharedDialogue.scene
 const [,id,choice]=value.split(':')
 if(mode!=='shared-dialogue'||!scene||scene.id!==id)return
 if(choice==='close'){if(scene.phase!=='voting')close();return}
 if(choice==='leave'){if(guest&&scene.phase==='voting')home();return}
 if(scene.phase!=='voting'||!pairReady())return
 const seat=guest?1:0
 const input:SharedDialogueInput=choice==='cancel'
  ?{kind:'dialogue-cancel',id}
  :{kind:'dialogue-vote',id,choice:Number(choice)}
 if(input.kind==='dialogue-vote'&&(!/^[0-8]$/.test(choice)||input.choice>=scene.options.length||
  scene.ballot.votes[seat]!==null||pendingSharedVote===id))return
 sound.start();sound.noise('click')
 if(guest){
  const wire=dialogueLink().sendInput(input)
  if(!wire)return
  if(input.kind==='dialogue-vote'){pendingSharedVote=id;renderSharedDialogue()}
  room?.send(wire)
 }else handleSharedDialogue(0,input)
}
function sharedDialogueKey(e:KeyboardEvent){
 const scene=sharedDialogue.scene
 if(!scene)return
 if(e.code==='Tab'){
  if(document.activeElement instanceof HTMLButtonElement)wrapPauseTab(screen,e)
  else{
   const buttons=screen.querySelectorAll<HTMLButtonElement>('.sheet button:not(:disabled)')
   const target=buttons[e.shiftKey?buttons.length-1:0]
   if(target){e.preventDefault();target.focus()}
  }
  return
 }
 const shortcut=sharedDialogueShortcut(scene,e,e.target instanceof HTMLButtonElement)
 if(shortcut){e.preventDefault();sharedDialogueAction(shortcut)}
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
 if(msg.kind==='alarm-input'){if(!guest&&id===1)alarmHandle(1,msg.input);return}
 if(msg.kind==='alarm-state'){
  if(guest&&id===0&&pairReady()&&alarmPacketState(msg.state)&&newerAlarmState(alarmState,msg.state))alarmShow(msg.state)
  return
 }
 if((msg.kind==='scene-input'||msg.kind==='scene-state')&&msg.channel==='cutscene'){
  cutsceneSession.receive(id,msg,guest?1:0,cutscenePair(),performance.now());return
 }
 if((msg.kind==='scene-input'||msg.kind==='scene-state')&&msg.channel==='dialogue'){
  receiveSharedDialogue(id,msg);return
 }
 if(!guest&&msg.kind==='active'){activity();return}
 if(msg.kind==='chat'&&typeof msg.text==='string'){
  const slot=guest?(msg.slot??0):id
  incoming(slot,msg.text)
  if(!guest)room.send({kind:'chat',slot,text:msg.text.slice(0,170)})
  return
 }
 if(guest){
  if(id!==0)return
  if(msg.kind==='note'){if(typeof msg.text==='string')announceRoomNote(msg.text);return}
  if(msg.kind!=='sync'||!Array.isArray(msg.avatars))return
  const prev=remotes.length
  remotes=msg.avatars.filter(a=>validAvatar(a,a.slot)&&a.slot!==p.slot).map(avatar=>({name:guestName(avatar.slot),avatar}))
  if(mode==='room'&&remotes.length!==prev)roomInfo()
  if(msg.state&&msg.state.version===1&&msg.state.soldiers?.length===people.length){
   const before=[s.rank,s.serial,s.jobs.length,s.log[0]] as const
   const event=s.event
   const oldScore=s.service.score,oldPass=s.service.certified,oldCredit=s.service.sharedCredit
   const oldErrand=s.rankErrand?.choice
   s=msg.state
   if(mode==='watch'&&(before[0]!==s.rank||oldScore!==s.service.score||oldPass!==s.service.certified||oldCredit!==s.service.sharedCredit))program()
   if(mode==='journal'&&(oldPass!==s.service.certified||oldErrand!==s.rankErrand?.choice)&&before[1]===s.serial)refreshJournal()
   if(playing&&!oldPass&&s.service.certified)notice('Смена сдана. Выполни последнее задание.')
   if(!playing){
    clearTimeout(guestSyncTimer);guestSyncTimer=0
    const lead=remotes.find(r=>r.avatar.slot===0)?.avatar
    if(lead){
     const arrival=pairArrival(lead,s.rank,[lead])
     p.x=arrival.x;p.z=arrival.z;p.yaw=lead.yaw
    }
    playing=true;initHud();mode='';close(false);notice('Ты в части • '+guestName(p.slot)+'   /   T — чат, P — состав комнаты')
    if(sharedDialogue.scene)renderSharedDialogue()
    else playPairArrival()
   }else{
    announcePublicAddress(event)
    if(s.serial!==before[1]&&mode==='manual')close()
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
   if(!pairReady()||!a||typeof a!=='object'||cutsceneIsActive()||alarmIsActive()||sharedDialogueIsVoting()||requiresSharedVote(s,a))return
   if('id' in a&&!Number.isSafeInteger(a.id))return
   if(a.type==='order'&&(!Array.isArray(a.crew)||a.crew.length>19||!a.crew.every(Number.isSafeInteger)||a.decree!==undefined&&(!Number.isInteger(a.decree)||!decrees[a.decree])))return
   if(a.type==='cancel'&&!Number.isSafeInteger(a.index))return
   if(a.type==='swap'&&!Number.isSafeInteger(a.replace))return
   const before=[s.rank,s.serial,s.jobs.length,s.log[0]] as const
   if(apply(s,a,id)){
    if(mode==='watch')program()
    if(mode==='journal'&&(a.type==='certify'||a.type==='routine'))refreshJournal()
    if(a.type==='routine')save()
    if(before[1]!==s.serial&&mode==='manual')close()
    progress(...before)
    if(a.type==='order'&&mode==='orders')orders()
   }else room.send({kind:'note',text:a.type==='routine'?'Поручение уже закрыто или условия изменились.':'Задание или состав уже изменились. Сверься с журналом.'},id)
   broadcast(true)
  }
 }
}
boot()

