export type VoiceCue={speakerId:string,lineId:string,eventId?:string,caption?:string}
export type VoicePrefs={enabled:boolean,volume:number}
type Stop=()=>void
type VoiceOutput={
 unlock:()=>Promise<void>
 start:(path:string,signal:AbortSignal)=>Promise<Stop>
 setVolume:(volume:number)=>void
}

export const voiceDefaults:VoicePrefs={enabled:true,volume:.8}
export function normalizedVoicePrefs(value:Partial<VoicePrefs>):VoicePrefs{
 const volume=typeof value.volume==='number'&&Number.isFinite(value.volume)?Math.min(1,Math.max(0,value.volume)):voiceDefaults.volume
 return {enabled:typeof value.enabled==='boolean'?value.enabled:voiceDefaults.enabled,volume}
}

export function createVoicePlayer(output:VoiceOutput,resolve:(cue:VoiceCue)=>string|undefined,initial:Partial<VoicePrefs>={},onUnavailable:(path:string)=>void=()=>{}){
 let prefs=normalizedVoicePrefs(initial)
 let unlocked=false,visible=true,current:string|undefined,currentEventId:string|undefined,pending:string|undefined
 let abort:AbortController|undefined,stopCurrent:Stop|undefined
 // Room/scene ids are opaque to the player. Keep replay protection through reconnect.
 const seen=new Set<string>()
 output.setVolume(prefs.enabled?prefs.volume:0)

 function silence(){
  pending=undefined
  abort?.abort();abort=undefined
  stopCurrent?.();stopCurrent=undefined
 }
 function stop(){current=currentEventId=undefined;silence()}
 function flush(){
  if(!visible||!unlocked||!pending)return
  const path=pending
  pending=undefined
  const controller=abort=new AbortController()
  void output.start(path,controller.signal).then(cleanup=>{
   if(controller.signal.aborted)cleanup()
   else stopCurrent=cleanup
  },()=>{
   if(!controller.signal.aborted)onUnavailable(path)
  })
 }
 function unlock(onFailure:()=>void=()=>{}){
  // A prior resume() may still be pending; a later trusted click must get its own attempt.
  void output.unlock().then(()=>{unlocked=true;flush()},onFailure)
 }
 function replay(expected?:VoiceCue){
  if(!visible||!current||!prefs.enabled||!prefs.volume)return false
  if(expected&&(resolve(expected)!==current||expected.eventId&&expected.eventId!==currentEventId))return false
  const path=current
  silence();pending=path
  unlock(()=>{if(!unlocked&&pending===path)onUnavailable(path)});flush()
  return true
 }
 function setVisible(next:boolean){
  visible=next
  if(!visible)silence()
 }
 function play(cue:VoiceCue){
  if(cue.eventId){
   if(seen.has(cue.eventId))return
   if(seen.size>=512){const first=seen.values().next().value;if(first!==undefined)seen.delete(first)}
   seen.add(cue.eventId)
  }
  stop()
  current=resolve(cue);currentEventId=cue.eventId
  if(visible&&current&&prefs.enabled&&prefs.volume>0){pending=current;flush()}
 }
 function configure(next:Partial<VoicePrefs>){
  prefs=normalizedVoicePrefs({...prefs,...next})
  output.setVolume(prefs.enabled?prefs.volume:0)
  if(!prefs.enabled||!prefs.volume)silence()
  return {...prefs}
 }
 return {unlock,play,replay,stop,silence,setVisible,configure,getPrefs:()=>({...prefs})}
}
