import './cutscene.css'
import {choiceCamera,cutscenes,shotCamera,type CutsceneCamera} from './cutscene-content.ts'
import {cutsceneFrame,CutsceneClock,type CutsceneInput,type CutsceneSnapshot} from './cutscene.ts'
import {esc} from './design.ts'
import {focusCutsceneSkip,revealCutsceneCaption,trapCutsceneTab} from './cutscene-focus.ts'
import type {Seat} from './shared-dialogue.ts'

type ButtonAction='ready'|'skip'|'decline'|'leave'|'pick-0'|'pick-1'
type VoiceAction='replay'|'silence'
type VoiceCue={speakerId:string;lineId:string;eventId:string}
const sceneBtn=(action:ButtonAction,label:string,disabled:boolean,extra='')=>
 `<button type="button" class="${action==='skip'||action==='decline'||action==='leave'?'cutscene-skip':'cutscene-primary'}" data-scene-action="${action}"${disabled?' disabled':''}${extra}>${label}</button>`
const tally=(votes:boolean[])=>votes.filter(Boolean).length
const position=(seat:Seat)=>seat===0?'ведущего':'напарника'
const choiceLabel=(seat:Seat)=>seat===0?'Ведущий':'Напарник'

export class CutsceneOverlay{
 private root:HTMLElement|null=null
 private content:HTMLElement|null=null
 private announcer:HTMLElement|null=null
 private captionAnnouncer:HTMLElement|null=null
 private snapshot:CutsceneSnapshot|null=null
 private seat:Seat=0
 private clock=new CutsceneClock()
 private signature=''
 private currentCue:VoiceCue|null=null
 private motion!:MediaQueryList
 private submit:(input:CutsceneInput)=>void
 private leave:()=>void
 constructor(submit:(input:CutsceneInput)=>void,leave:()=>void){this.submit=submit;this.leave=leave}
 get active(){return this.snapshot!==null}
 show(next:CutsceneSnapshot,seat:Seat,now:number){
  const prev=this.snapshot
  const scene=cutscenes[next.sceneId]
  const beat=cutsceneFrame(next)
  this.clock.observe(next,now)
  this.snapshot=next;this.seat=seat
  if(!this.root)this.mount()

  const signature=JSON.stringify([next.id,next.step,next.phase,next.ready,next.skip,next.vote?.votes,next.resolution,next.tie,seat])
  if(signature!==this.signature){
   this.signature=signature
   const focusData=(document.activeElement as HTMLElement|null)?.dataset
   const offered=next.phase==='ready'&&scene.optional
   const status=next.phase==='ready'?`Готовы: ${tally(next.ready)} из 2.`
    :next.phase==='choice'?`Голоса: ${next.vote!.votes.filter(v=>v!==null).length} из 2. При разногласии решает голос ${position(next.vote!.tieSeat)}.`
    :next.phase==='complete'?`Решение принято: ${scene.choice.options[next.resolution!]}${next.tie?`. Решил голос ${position(next.vote!.tieSeat)}`:''}.`
    :next.skip[seat]?'Ожидаем согласия второго игрока на пропуск.':''
   const individual=next.phase==='ready'?next.ready[seat]?'Вы готовы. Ждём второго игрока.':'Начнём, когда оба будут готовы.'
    :next.phase==='choice'?next.vote!.votes[seat]!==null?'Ваш голос принят. Ждём второй.':'Выберите один вариант.'
    :''
   const choices=next.phase==='choice'?scene.choice.options.map((option,i)=>
    sceneBtn(i===0?'pick-0':'pick-1',`<kbd>${i+1}</kbd> ${esc(option)}`,next.vote!.votes[seat]!==null,` aria-keyshortcuts="${i+1}"`)).join(''):''
   const spokenBeat=beat.line&&next.phase!=='ready'
   const caption=spokenBeat?`<p class="cutscene-caption" data-scene-caption tabindex="0"><b>${esc(beat.line!.speaker)}</b><span>${esc(beat.line!.text)}</span></p>`:''
   const audio=spokenBeat?`<button type="button" class="cutscene-audio" data-scene-voice="replay">Повторить реплику</button>
    <button type="button" class="cutscene-audio" data-scene-voice="silence">Остановить звук</button>`:''
   this.content!.innerHTML=`
    <div class="cutscene-slate">
     <p class="cutscene-kicker">В/Ч 404 · ${scene.optional?'НЕОБЯЗАТЕЛЬНАЯ':'СОВМЕСТНАЯ'} СЦЕНА</p>
     <h2 id="cutscene-title" tabindex="-1">${esc(scene.title)}</h2>
     <p class="cutscene-location">${esc(scene.location)}</p>
    </div>
    <div class="cutscene-bottom">
     ${next.phase==='choice'?`<h3>${esc(scene.choice.prompt)}</h3>`:''}
     ${caption}
     ${status?`<p class="cutscene-status">${esc(status)}</p>`:''}
     ${individual?`<p class="cutscene-instruction">${esc(individual)}</p>`:''}
     <div class="cutscene-actions">
      ${next.phase==='ready'?sceneBtn('ready','Готов',next.ready[seat]):''}
      ${choices}
      ${offered?sceneBtn('decline','Не смотреть',false):sceneBtn('skip',next.skip[seat]?'Пропуск предложен':'Предложить пропуск',next.skip[seat])}
      ${audio}
      ${seat===1?sceneBtn('leave','Выйти из комнаты',false,' aria-describedby="cutscene-exit-help"'):''}
     </div>
     ${seat===1?'<span class="cutscene-sr" id="cutscene-exit-help">Не ждёт ответа ведущего. Чтобы вернуться, снова введите код комнаты.</span>':''}
     ${next.phase==='ready'?'<p class="cutscene-instruction">'+(offered?'До запуска любой игрок может отказаться.':'Пропуск возможен только по согласию обоих.')+'</p>':''}
    </div>`
   const retained=focusData?.sceneAction?this.content!.querySelector<HTMLButtonElement>(`[data-scene-action="${focusData.sceneAction}"]:not(:disabled)`)
    :focusData?.sceneVoice?this.content!.querySelector<HTMLButtonElement>(`[data-scene-voice="${focusData.sceneVoice}"]`)
    :focusData?.sceneCaption!==undefined?this.content!.querySelector<HTMLElement>('[data-scene-caption]'):undefined
   const freshStage=!prev||prev.id!==next.id||prev.phase!==next.phase
   if(retained)retained.focus({preventScroll:true})
   else if(freshStage&&(next.phase==='ready'||next.phase==='choice')){
    this.content!.querySelector<HTMLButtonElement>('.cutscene-primary:not(:disabled)')?.focus()
   }else if(!this.content!.contains(document.activeElement)){
    this.content!.querySelector<HTMLElement>('#cutscene-title')?.focus({preventScroll:true})
   }
   if(spokenBeat&&(freshStage||prev?.step!==next.step)&&(!retained||focusData?.sceneCaption!==undefined)){
    revealCutsceneCaption(this.content!)
   }
   const ownVote=next.phase==='choice'?next.vote!.votes[seat]:null
   const spoken=beat.line&&next.phase!=='ready'?`${beat.line.speaker}: ${beat.line.text}`:''
   const label=[freshStage?scene.title:'',status,individual,ownVote!==null?`${choiceLabel(seat)}: ${scene.choice.options[ownVote]}.`:'']
    .filter(Boolean).join(' ')
   if(this.announcer!.textContent!==label)this.announcer!.textContent=label
   if(this.captionAnnouncer!.textContent!==spoken)this.captionAnnouncer!.textContent=spoken
  }

  const dialogue=next.phase==='playing'||next.phase==='complete'?beat.line:undefined
  const eventId=dialogue?`${next.id}:${next.sceneId}:${next.phase}:${dialogue.id}`:''
  if(eventId!==(this.currentCue?.eventId??'')){
   if(this.currentCue)this.voiceStop()
   this.currentCue=dialogue?{speakerId:dialogue.speakerId,lineId:dialogue.id,eventId}:null
   if(this.currentCue)window.dispatchEvent(new CustomEvent('404-cutscene-voice',{detail:this.currentCue}))
  }
 }
 camera(now:number):CutsceneCamera|undefined{
  const snapshot=this.snapshot
  if(!snapshot||snapshot.phase==='ready')return
  if(snapshot.phase==='choice')return choiceCamera(cutscenes[snapshot.sceneId],this.motion.matches)
  const beat=cutsceneFrame(snapshot)
  const elapsed=this.clock.elapsed(now)
  return shotCamera(beat.shot,beat.ms?elapsed/beat.ms:.55,this.motion.matches,beat.line,beat.ms)
 }
 end(){
  if(this.currentCue)this.voiceStop()
  this.root?.remove()
  this.root=this.content=this.announcer=this.captionAnnouncer=null
  this.snapshot=null;this.signature='';this.currentCue=null;this.clock.reset()
 }
 handleKey(event:KeyboardEvent){
  if(!this.snapshot||!this.root)return
  if(event.key==='Tab'){trapCutsceneTab(this.root,event);return}
  if(event.repeat){
   if(['Enter','Space','Digit1','Digit2'].includes(event.code))event.preventDefault()
   return
  }
  if(event.ctrlKey||event.metaKey||event.altKey||event.shiftKey)return
  if(event.code==='Escape'){
   event.preventDefault()
   focusCutsceneSkip(this.root)
   return
  }
  if(this.snapshot.phase==='choice'&&['Digit1','Digit2'].includes(event.code)){
   event.preventDefault()
   this.choose(event.code==='Digit1'?'pick-0':'pick-1')
  }
 }
 private mount(){
  const root=document.createElement('section')
  root.id='cutscene';root.setAttribute('role','dialog');root.setAttribute('aria-modal','true')
  root.setAttribute('aria-labelledby','cutscene-title')
  const live=()=>{
   const el=document.createElement('div')
   el.className='cutscene-sr';el.setAttribute('role','status');el.setAttribute('aria-atomic','true')
   return el
  }
  const announcer=live(),captions=live()
  const content=document.createElement('div');content.className='cutscene-content'
  root.append(content,announcer,captions)
  root.addEventListener('click',e=>{
   const button=(e.target as Element).closest<HTMLButtonElement>('[data-scene-action],[data-scene-voice]')
   if(!button||button.disabled)return
   if(button.dataset.sceneVoice)this.localVoice(button.dataset.sceneVoice as VoiceAction)
   else this.choose(button.dataset.sceneAction as ButtonAction)
  })
  document.body.append(root)
  this.motion=window.matchMedia('(prefers-reduced-motion: reduce)')
  this.root=root;this.content=content;this.announcer=announcer;this.captionAnnouncer=captions
 }
 private choose(action:ButtonAction){
  const s=this.snapshot
  if(!s)return
  if(action==='leave'){if(this.seat===1)this.leave();return}
  if(action==='ready'&&s.phase==='ready'&&!s.ready[this.seat])this.submit({kind:'cutscene-ready',id:s.id,step:s.step})
  if(action==='decline'&&s.phase==='ready'&&cutscenes[s.sceneId].optional)this.submit({kind:'cutscene-decline',id:s.id,step:s.step})
  if(action==='skip'&&!s.skip[this.seat])this.submit({kind:'cutscene-skip',id:s.id,step:s.step})
  if((action==='pick-0'||action==='pick-1')&&s.phase==='choice'&&s.vote!.votes[this.seat]===null){
   this.submit({kind:'cutscene-choice',id:s.id,step:s.step,choice:action==='pick-0'?0:1})
  }
 }
 private localVoice(action:VoiceAction){
  if(!this.currentCue)return
  if(action==='replay')window.dispatchEvent(new CustomEvent('404-cutscene-voice-replay',{detail:this.currentCue}))
  else if(action==='silence')window.dispatchEvent(new Event('404-cutscene-voice-silence'))
 }
 private voiceStop(){window.dispatchEvent(new Event('404-cutscene-voice-stop'))}
}
