export type Seat=0|1
export const isSeat=(value:unknown):value is Seat=>value===0||value===1

export type Ballot={options:number;votes:[number|null,number|null];tieSeat:Seat}
export function newBallot(options:number,tieSeat:Seat):Ballot{
 if(!Number.isInteger(options)||options<2||options>9||!isSeat(tieSeat))throw new RangeError('Invalid ballot')
 return {options,votes:[null,null],tieSeat}
}
export function castBallot(ballot:Ballot,seat:Seat,choice:number){
 if(!isSeat(seat)||ballot.votes[seat]!==null||!Number.isInteger(choice)||choice<0||choice>=ballot.options)return
 const votes:[number|null,number|null]=[...ballot.votes]
 votes[seat]=choice
 const updated:Ballot={...ballot,votes}
 const [host,guest]=votes
 if(host===null||guest===null)return {ballot:updated,winner:null,tied:false}
 return {ballot:updated,winner:votes[ballot.tieSeat],tied:host!==guest}
}

export type SceneChannel='dialogue'|'cutscene'
export type ResidentSceneWire=
 |{kind:'scene-state';channel:SceneChannel;revision:number;scene:unknown;pair?:string;recipient?:string;declinedErrand?:number}
 |{kind:'scene-input';channel:SceneChannel;input:unknown;pair?:string}
export type SharedDialogueSource='talk'|'report'|'errand'
export type DialogueCancellation='guest-left'|'cancelled'|'timeout'|'outdated'
export type SharedDialogueInput=
 |{kind:'dialogue-open';source:SharedDialogueSource;attempt:number;serial:number;npc?:number;report?:number;window?:number}
 |{kind:'dialogue-vote';id:string;choice:number}
 |{kind:'dialogue-cancel';id:string}
export type SharedDialogueDraft={
 source:SharedDialogueSource;title:string;prompt:string;options:readonly string[];npc?:number
 reactions:readonly string[]
}
type SceneBase={
 id:string;source:SharedDialogueSource;initiator:Seat;title:string;prompt:string;options:readonly string[];ballot:Ballot;npc?:number
}
export type SharedDialogueSnapshot=SceneBase&(
 |{phase:'voting'}
 |{phase:'resolved';winner:number;tied:boolean;reaction:string}
 |{phase:'cancelled';reason:DialogueCancellation})
export type DialogueVersion={revision:number;scene:SharedDialogueSnapshot|null;declinedErrand?:number}
export const DIALOGUE_WINDOW_MS=45000

const isIndex=(x:unknown):x is number=>typeof x==='number'&&Number.isSafeInteger(x)&&x>=0
const isId=(x:unknown):x is string=>typeof x==='string'&&/^[a-zA-Z0-9._-]{1,70}$/.test(x)
const text=(x:unknown):x is string=>typeof x==='string'&&x.length>0&&x.length<=4000
const source=(x:unknown):x is SharedDialogueSource=>x==='talk'||x==='report'||x==='errand'
const record=(x:unknown):x is Record<string,unknown>=>!!x&&typeof x==='object'&&!Array.isArray(x)

export function isSharedDialogueInput(x:unknown):x is SharedDialogueInput{
 if(!record(x))return false
 switch(x.kind){
  case 'dialogue-open':return source(x.source)&&isIndex(x.attempt)&&x.attempt>0&&isIndex(x.serial)
   &&(x.source==='talk'?isIndex(x.npc):x.source==='report'?isIndex(x.report):isIndex(x.window))
  case 'dialogue-vote':return isId(x.id)&&isIndex(x.choice)
  case 'dialogue-cancel':return isId(x.id)
  default:return false
 }
}
export function isSharedDialogueSnapshot(x:unknown):x is SharedDialogueSnapshot{
 if(!record(x)||!isId(x.id)||!source(x.source)||!isSeat(x.initiator)||!text(x.title)||!text(x.prompt)
  ||!Array.isArray(x.options)||x.options.length<2||x.options.length>9||!x.options.every(text))return false
 if(x.npc!==undefined&&(x.source!=='talk'||!isIndex(x.npc)||x.npc>99))return false
 const b=x.ballot
 if(!record(b)||b.options!==x.options.length||!isSeat(b.tieSeat)||!Array.isArray(b.votes)||b.votes.length!==2)return false
 const count=x.options.length
 if(!b.votes.every(v=>v===null||isIndex(v)&&v<count))return false
 if(x.phase==='voting')return b.votes.includes(null)
 if(x.phase==='cancelled')return x.reason==='guest-left'||x.reason==='cancelled'||x.reason==='timeout'||x.reason==='outdated'
 return x.phase==='resolved'&&isIndex(x.winner)&&x.winner<count&&typeof x.tied==='boolean'&&text(x.reaction)
  &&!b.votes.includes(null)&&x.winner===b.votes[b.tieSeat]&&x.tied===(b.votes[0]!==b.votes[1])
}
export function readDialogueVersion(next:{revision:unknown;scene:unknown;declinedErrand?:unknown}):DialogueVersion|undefined{
 if(!isIndex(next.revision)||next.scene!==null&&!isSharedDialogueSnapshot(next.scene)||
  next.declinedErrand!==undefined&&!isIndex(next.declinedErrand))return
 return {revision:next.revision,scene:next.scene,declinedErrand:next.declinedErrand}
}
export function acceptDialogueVersion(current:DialogueVersion,next:{revision:unknown;scene:unknown;declinedErrand?:unknown}){
 const version=readDialogueVersion(next)
 if(!version||version.revision<=current.revision)return
 const before=current.scene,after=version.scene
 if(before&&after&&before.id===after.id){
  // A later snapshot of one ballot cannot reopen a settled choice, rewrite options,
  // or withdraw a vote. Rejoining starts with a fresh local version and pair.
  if(before.phase!=='voting'||before.source!==after.source||before.initiator!==after.initiator||
   before.title!==after.title||before.prompt!==after.prompt||before.npc!==after.npc||
   before.options.length!==after.options.length||before.options.some((option,i)=>option!==after.options[i])||
   before.ballot.tieSeat!==after.ballot.tieSeat||
   before.ballot.votes.some((vote,i)=>vote!==null&&vote!==after.ballot.votes[i]))return
 }
 return version
}
export const emptyDialogueVersion=():DialogueVersion=>({revision:0,scene:null})

export function newDialogueEpoch(){
 return Array.from(crypto.getRandomValues(new Uint8Array(8)),n=>n.toString(16).padStart(2,'0')).join('')
}
export class SharedDialogueHost{
 private revision=0
 private ordinal=0
 private applying=false
 private tieSeat:Seat=1
 private attempts:[number,number]=[0,0]
 private pending?:{endAt:number;reactions:readonly string[];commit:(choice:number)=>boolean}
 private latest:SharedDialogueSnapshot|null=null
 private epoch:string
 constructor(epoch=newDialogueEpoch()){this.epoch=epoch}
 get current():DialogueVersion{return {revision:this.revision,scene:this.latest}}
 get active(){return this.latest?.phase==='voting'}
 resetGuest(){this.attempts[1]=0}
 acceptOpen(seat:Seat,attempt:number){
  if(!isSeat(seat)||!Number.isSafeInteger(attempt)||attempt<=this.attempts[seat])return false
  this.attempts[seat]=attempt
  return true
 }
 open(initiator:Seat,draft:SharedDialogueDraft,now:number,commit:(choice:number)=>boolean){
  if(this.active||this.applying||!isSeat(initiator)||draft.options.length<2||draft.options.length>9||draft.options.length!==draft.reactions.length)return
  const scene:SharedDialogueSnapshot={id:this.epoch+'.'+(++this.ordinal),source:draft.source,initiator,title:draft.title,prompt:draft.prompt,
   options:[...draft.options],ballot:newBallot(draft.options.length,this.tieSeat),phase:'voting',npc:draft.npc}
  if(!isSharedDialogueSnapshot(scene)||!draft.reactions.every(text))return
  this.pending={endAt:now+DIALOGUE_WINDOW_MS,reactions:[...draft.reactions],commit}
  return this.record(scene)
 }
 vote(seat:Seat,id:string,choice:number,now:number){
  const scene=this.latest,pending=this.pending
  if(!pending||scene?.phase!=='voting'||scene.id!==id)return
  if(now>=pending.endAt)return this.cancel('timeout')
  const result=castBallot(scene.ballot,seat,choice)
  if(!result)return
  if(result.winner===null)return this.record({...scene,ballot:result.ballot})
  this.pending=undefined
  // Close the admission gate before applying any game effect, including re-entrant callbacks.
  const final={...scene,ballot:result.ballot,phase:'resolved' as const,winner:result.winner,tied:result.tied,reaction:pending.reactions[result.winner]}
  this.latest=final
  this.applying=true
  let applied:boolean
  try{applied=pending.commit(result.winner)}finally{this.applying=false}
  if(!applied)return this.record({...scene,ballot:result.ballot,phase:'cancelled',reason:'outdated'})
  if(result.tied)this.tieSeat=this.tieSeat===0?1:0
  return this.record(final)
 }
 cancel(reason:DialogueCancellation,id?:string){
  const scene=this.latest
  if(scene?.phase!=='voting'||id!==undefined&&scene.id!==id)return
  this.pending=undefined
  return this.record({...scene,phase:'cancelled',reason})
 }
 expire(now:number){
  if(this.pending&&now>=this.pending.endAt)return this.cancel('timeout')
 }
 clear(){
  this.pending=undefined
  return this.record(null)
 }
 private record(scene:SharedDialogueSnapshot|null):DialogueVersion{
  this.latest=scene;this.revision++
  return this.current
 }
}
