import {cutscenes,cutsceneIds,type CutsceneBeat,type CutsceneId} from './cutscene-content.ts'
import {castBallot,isSeat,newBallot,newDialogueEpoch,type Ballot,type ResidentSceneWire,type Seat} from './shared-dialogue.ts'

export {cutsceneAt} from './cutscene-content.ts'
type Phase='ready'|'playing'|'choice'|'complete'
type Seats<T>=[T,T]
export type CutsceneSnapshot={
 kind:'cutscene';id:string;sceneId:CutsceneId;step:number;phase:Phase;elapsedMs:number;
 ready:Seats<boolean>;skip:Seats<boolean>;vote?:Ballot;resolution?:number;tie?:boolean;
}
export type CutsceneInput=
 |{kind:'cutscene-ready'|'cutscene-skip'|'cutscene-decline';id:string;step:number}
 |{kind:'cutscene-choice';id:string;step:number;choice:number}
export type CutsceneEndReason='finished'|'skipped'|'declined'|'ready-timeout'|'vote-timeout'|'disconnect'
export type CutsceneEnd={kind:'cutscene-closed';id:string;reason:CutsceneEndReason}
export type CutsceneAuthority={snapshot:CutsceneSnapshot;since:number}
type Transition={state:CutsceneAuthority}|{end:CutsceneEnd}
export type CutsceneVersion={revision:number;scene:CutsceneSnapshot|CutsceneEnd|null}
export const READY_WINDOW_MS=60000
export const OPTIONAL_READY_WINDOW_MS=30000
export const CHOICE_WINDOW_MS=60000
export const CUTSCENE_SYNC_MS=400
const readyWindow=(scene:CutsceneId)=>cutscenes[scene].optional?OPTIONAL_READY_WINDOW_MS:READY_WINDOW_MS

const record=(x:unknown):x is Record<string,unknown>=>!!x&&typeof x==='object'&&!Array.isArray(x)
const isId=(x:unknown):x is string=>typeof x==='string'&&/^[a-zA-Z0-9._-]{1,70}$/.test(x)
const index=(x:unknown):x is number=>typeof x==='number'&&Number.isSafeInteger(x)&&x>=0
const isSceneId=(x:unknown):x is CutsceneId=>typeof x==='string'&&(cutsceneIds as readonly string[]).includes(x)
const seats=(x:unknown):x is Seats<boolean>=>Array.isArray(x)&&x.length===2&&x.every(v=>typeof v==='boolean')
const mark=(values:Seats<boolean>,seat:Seat):Seats<boolean>=>seat===0?[true,values[1]]:[values[0],true]
const both=(values:Seats<boolean>)=>values[0]&&values[1]
const tieSeatFor=(id:CutsceneId):Seat=>cutsceneIds.indexOf(id)%2===0?0:1

function validBallot(ballot:unknown,id:CutsceneId,phase:'choice'|'complete'):ballot is Ballot{
 if(!record(ballot)||ballot.options!==2||ballot.tieSeat!==tieSeatFor(id)||!Array.isArray(ballot.votes)||ballot.votes.length!==2)return false
 if(!ballot.votes.every(v=>v===null||v===0||v===1))return false
 return ballot.votes.includes(null)===(phase==='choice')
}
export function isCutsceneSnapshot(value:unknown):value is CutsceneSnapshot{
 if(!record(value)||value.kind!=='cutscene'||!isId(value.id)||!isSceneId(value.sceneId)
  ||!index(value.step)||!index(value.elapsedMs)||!seats(value.ready)||!seats(value.skip)||both(value.skip))return false
 const scene=cutscenes[value.sceneId]
 if(value.phase==='ready')return value.step===0&&value.elapsedMs===0&&!both(value.ready)&&value.vote===undefined&&value.resolution===undefined&&value.tie===undefined
 if(!both(value.ready))return false
 if(value.phase==='playing')return value.step<scene.beats.length&&value.elapsedMs<scene.beats[value.step].ms&&value.vote===undefined&&value.resolution===undefined&&value.tie===undefined
 if(value.phase==='choice')return value.step===scene.beats.length&&value.elapsedMs===0&&validBallot(value.vote,value.sceneId,'choice')&&value.resolution===undefined&&value.tie===undefined
 if(value.phase!=='complete'||value.step!==scene.beats.length+1||!validBallot(value.vote,value.sceneId,'complete')||!isSeat(value.resolution))return false
 return value.elapsedMs<scene.outcomes[value.resolution].ms&&value.resolution===value.vote.votes[value.vote.tieSeat]
  &&value.tie===(value.vote.votes[0]!==value.vote.votes[1])
}
export function isCutsceneInput(value:unknown):value is CutsceneInput{
 if(!record(value)||!isId(value.id)||!index(value.step))return false
 return value.kind==='cutscene-ready'||value.kind==='cutscene-skip'||value.kind==='cutscene-decline'||value.kind==='cutscene-choice'&&isSeat(value.choice)
}
export function isCutsceneEnd(value:unknown):value is CutsceneEnd{
 return record(value)&&value.kind==='cutscene-closed'&&isId(value.id)
  &&['finished','skipped','declined','ready-timeout','vote-timeout','disconnect'].some(reason=>reason===value.reason)
}
export const emptyCutsceneVersion=():CutsceneVersion=>({revision:0,scene:null})
export function acceptCutsceneVersion(previous:CutsceneVersion,revision:unknown,scene:unknown):CutsceneVersion|undefined{
 if(!index(revision)||revision<=previous.revision||
  scene!==null&&!isCutsceneSnapshot(scene)&&!isCutsceneEnd(scene))return
 // Only a newer host sequence can replace a shot. An end message only closes its own scene.
 if(isCutsceneEnd(scene)&&isCutsceneSnapshot(previous.scene)&&scene.id!==previous.scene.id)return
 // A delayed sample of the same shot never winds back the shared camera or captions.
 if(isCutsceneSnapshot(scene)&&isCutsceneSnapshot(previous.scene)&&scene.id===previous.scene.id
  &&(scene.step<previous.scene.step||scene.step===previous.scene.step&&(scene.elapsedMs<previous.scene.elapsedMs
   ||previous.scene.phase!=='ready'&&scene.phase==='ready')))return
 return {revision,scene}
}
export function startCutscene(sceneId:CutsceneId,id:string,now:number):CutsceneAuthority{
 return {since:now,snapshot:{kind:'cutscene',id,sceneId,step:0,phase:'ready',elapsedMs:0,ready:[false,false],skip:[false,false]}}
}
const update=(state:CutsceneAuthority,snapshot:CutsceneSnapshot):Transition=>({state:{...state,snapshot}})
const begin=(snapshot:CutsceneSnapshot,now:number):Transition=>({state:{snapshot,since:now}})
const end=(snapshot:CutsceneSnapshot,reason:CutsceneEndReason):Transition=>({end:{kind:'cutscene-closed',id:snapshot.id,reason}})

export function cutsceneFrame(snapshot:CutsceneSnapshot):CutsceneBeat{
 const scene=cutscenes[snapshot.sceneId]
 if(snapshot.phase==='choice')return {ms:0,shot:scene.choice.shot}
 if(snapshot.phase==='complete')return scene.outcomes[snapshot.resolution!]
 return scene.beats[snapshot.step]
}
export class CutsceneClock{
 private key=''
 private observedAt=0
 private observedElapsed=0
 private duration=0
 observe(snapshot:CutsceneSnapshot,now:number){
  const key=snapshot.id+':'+snapshot.phase+':'+snapshot.step
  const projected=key===this.key?this.elapsed(now):0
  this.key=key;this.observedAt=now;this.duration=cutsceneFrame(snapshot).ms
  this.observedElapsed=Math.min(this.duration,Math.max(projected,snapshot.elapsedMs))
 }
 elapsed(now:number){
  return Math.min(this.duration,this.observedElapsed+Math.max(0,now-this.observedAt))
 }
 reset(){this.key='';this.observedAt=this.observedElapsed=this.duration=0}
}
export function tickCutscene(state:CutsceneAuthority,now:number):Transition|undefined{
 const s=state.snapshot
 const elapsed=Math.max(0,Math.floor(now-state.since))
 if(s.phase==='ready')return elapsed>=readyWindow(s.sceneId)?end(s,'ready-timeout'):undefined
 if(s.phase==='choice')return elapsed>=CHOICE_WINDOW_MS?end(s,'vote-timeout'):undefined
 const total=cutsceneFrame(s).ms
 if(elapsed<total)return elapsed-s.elapsedMs>=CUTSCENE_SYNC_MS?update(state,{...s,elapsedMs:elapsed}):undefined
 if(s.phase==='complete')return end(s,'finished')
 const step=s.step+1,scene=cutscenes[s.sceneId]
 if(step<scene.beats.length)return begin({...s,step,elapsedMs:0},now)
 return begin({...s,step,phase:'choice',elapsedMs:0,vote:newBallot(scene.choice.options.length,tieSeatFor(s.sceneId))},now)
}
export function applyCutsceneInput(state:CutsceneAuthority,seat:Seat,input:CutsceneInput,now:number):Transition|undefined{
 const s=state.snapshot
 if(!isSeat(seat)||!isCutsceneInput(input)||input.id!==s.id||input.step>s.step)return
 if(s.phase==='ready'&&now-state.since>=readyWindow(s.sceneId))return end(s,'ready-timeout')
 if(s.phase==='choice'&&now-state.since>=CHOICE_WINDOW_MS)return end(s,'vote-timeout')
 if(input.kind==='cutscene-skip'){
  if(s.skip[seat])return
  const skip=mark(s.skip,seat)
  return both(skip)?end(s,'skipped'):update(state,{...s,skip})
 }
 if(input.step!==s.step)return
 if(input.kind==='cutscene-decline'&&s.phase==='ready'&&cutscenes[s.sceneId].optional)return end(s,'declined')
 if(input.kind==='cutscene-ready'&&s.phase==='ready'){
  if(s.ready[seat])return
  const ready=mark(s.ready,seat)
  return both(ready)?begin({...s,ready,phase:'playing'},now):update(state,{...s,ready})
 }
 if(input.kind!=='cutscene-choice'||s.phase!=='choice'||!s.vote)return
 const result=castBallot(s.vote,seat,input.choice)
 if(!result)return
 if(result.winner===null)return update(state,{...s,vote:result.ballot})
 return begin({...s,phase:'complete',step:s.step+1,vote:result.ballot,resolution:result.winner,tie:result.tied},now)
}

export class CutsceneHost{
 private state:CutsceneAuthority|null=null
 private version=emptyCutsceneVersion()
 private ordinal=0
 private epoch:string
 constructor(epoch=newDialogueEpoch()){this.epoch=epoch}
 get current(){return this.version}
 get active(){return this.state!==null}
 start(sceneId:CutsceneId,now:number){
  if(this.active)return
  this.state=startCutscene(sceneId,this.epoch+'.'+(++this.ordinal),now)
  return this.record(this.state.snapshot)
 }
 input(seat:Seat,input:CutsceneInput,now:number){
  if(this.state)return this.consume(applyCutsceneInput(this.state,seat,input,now))
 }
 tick(now:number){
  if(this.state)return this.consume(tickCutscene(this.state,now))
 }
 close(reason:CutsceneEndReason='disconnect'){
  if(this.state)return this.consume(end(this.state.snapshot,reason))
 }
 packet(version=this.version):ResidentSceneWire{
  return {kind:'scene-state',channel:'cutscene',...version}
 }
 private consume(next:Transition|undefined){
  if(!next)return
  if('state' in next){this.state=next.state;return this.record(next.state.snapshot)}
  this.state=null
  return this.record(next.end)
 }
 private record(scene:CutsceneVersion['scene']){
  this.version={revision:this.version.revision+1,scene}
  return this.version
 }
}
