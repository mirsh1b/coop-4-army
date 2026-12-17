import {INTERIOR_LAYOUT} from './interior-layout.ts'
import {hasVoiceClip} from './voice.ts'

const stamps=new Map<string,string>()
for(const id of ['store','estate'] as const){
 const sentence=INTERIOR_LAYOUT[id].pair?.readout
 if(sentence)stamps.set(sentence,'interior.'+id+'.stamp')
}

/** The existing room notice is not a voice command; only these two exact authored captions have clips. */
export function createInteriorVoiceCues(){
 let next=0
 const roomEpochs=new WeakMap<object,number>()
 return (room:object,text:string,maySpeak:boolean)=>{
  if(!maySpeak)return
  const lineId=stamps.get(text)
  if(!lineId)return
  const cue={speakerId:'narrator',lineId}
  if(!hasVoiceClip(cue))return
  let epoch=roomEpochs.get(room)
  if(epoch===undefined){epoch=++next;roomEpochs.set(room,epoch)}
  return {...cue,eventId:'interior:'+epoch+':'+cue.lineId}
 }
}
