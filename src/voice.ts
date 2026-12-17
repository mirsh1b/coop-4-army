import {localSpeechPath,startLocalSpeech} from './local-voice.ts'
import {voiceAssets,voiceDialogue,voiceTimes} from './voice-assets.ts'
import {dialogueVoiceKey} from './voice-key.ts'
import {createVoicePlayer,type VoiceCue,type VoicePrefs} from './voice-player.ts'

const key='404-voice-prefs'
function savedPrefs():Partial<VoicePrefs>{
 try{
  const value=JSON.parse(localStorage.getItem(key)??'{}')
  if(value&&typeof value==='object')return value
 }catch{ /* Playback does not require persistent storage. */ }
 return {}
}
function webAudio(){
 let ctx:AudioContext|undefined,gain:GainNode|undefined,level=0
 const cache=new Map<string,AudioBuffer>()
 return {
  async unlock(){
   if(!ctx){
    if(!('AudioContext' in window))throw Error('Web Audio unavailable')
    ctx=new AudioContext()
    gain=ctx.createGain();gain.gain.value=level;gain.connect(ctx.destination)
   }
   if(ctx.state!=='running')await ctx.resume()
   if(ctx.state!=='running')throw Error('Web Audio not running')
  },
  async start(path:string,signal:AbortSignal){
   if(path.startsWith('local-ru:'))return signal.aborted?()=>{}:startLocalSpeech(path,level)
   if(!ctx||!gain)throw Error('Web Audio not ready')
   let buffer=cache.get(path)
   if(!buffer){
    // Only the static same-origin catalogue is playable, never a network-supplied URL.
    const response=await fetch(new URL(path,document.baseURI),{mode:'same-origin',redirect:'error',signal})
    if(!response.ok)throw Error('Voice clip missing')
    buffer=await ctx.decodeAudioData(await response.arrayBuffer())
    if(signal.aborted)return ()=>{}
    if(cache.size>=20){const first=cache.keys().next().value;if(first!==undefined)cache.delete(first)}
    cache.set(path,buffer)
   }
   if(signal.aborted)return ()=>{}
   const source=ctx.createBufferSource()
   source.buffer=buffer;source.connect(gain);source.start()
   let ended=false
   source.onended=()=>{ended=true;source.disconnect()}
   return ()=>{if(!ended)source.stop();source.disconnect()}
  },
  setVolume(volume:number){level=volume;if(gain&&ctx)gain.gain.setTargetAtTime(volume,ctx.currentTime,.015)}
 }
}

function voicePath(cue:VoiceCue){
 return voiceAssets[cue.speakerId+'/'+cue.lineId]??localSpeechPath(cue.speakerId,cue.caption)
}
let lastUnavailable=-Infinity
const player=createVoicePlayer(webAudio(),voicePath,savedPrefs(),()=>{
 if(typeof window==='undefined'||performance.now()-lastUnavailable<5000)return
 lastUnavailable=performance.now()
 window.dispatchEvent(new Event('404-voice-unavailable'))
})

// A PA bulletin never stops a conversation, and a conversation never cancels a bulletin.
const paPlayer=createVoicePlayer(webAudio(),cue=>voiceAssets[cue.speakerId+'/'+cue.lineId],paPrefs(player.getPrefs()))
function paPrefs(prefs:VoicePrefs):VoicePrefs{return {...prefs,volume:prefs.volume*.62}}
export const playPublicAddress=(cue:VoiceCue)=>paPlayer.play(cue)
export const stopPublicAddress=()=>paPlayer.stop()
export const voiceUnlock=()=>{player.unlock();paPlayer.unlock()}
export const stopVoice=()=>player.stop()
export const silenceVoice=()=>{player.silence();paPlayer.silence()}
export const replayVoice=(expected?:VoiceCue)=>player.replay(expected)
export const setVoiceVisible=(visible:boolean)=>{player.setVisible(visible);paPlayer.setVisible(visible)}
export const hasVoiceClip=(cue:VoiceCue|undefined)=>!!cue&&!!voicePath(cue)
export const getVoicePrefs=()=>player.getPrefs()
export function voiceDurationMs(cue:VoiceCue):number|undefined{return voiceTimes[cue.speakerId+'/'+cue.lineId]}
export function captionVoiceCue(speakerId:string,text:string):VoiceCue|undefined{
 const lineId=voiceDialogue[dialogueVoiceKey(speakerId,text)]
 return lineId?{speakerId,lineId}:undefined
}
export function npcVoiceCue(id:number,text:string):VoiceCue|undefined{return captionVoiceCue('npc-'+id,text)}
export function npcPlaybackCue(id:number,text:string):VoiceCue|undefined{
 const exact=npcVoiceCue(id,text)
 if(exact)return exact
 const cue={speakerId:'npc-'+id,lineId:'local-caption',caption:text}
 if(voicePath(cue))return cue
}
export function playVoice(cue:VoiceCue){player.play(cue)}
export function configureVoice(next:Partial<VoicePrefs>){
 const prefs=player.configure(next)
 paPlayer.configure(paPrefs(prefs))
 try{localStorage.setItem(key,JSON.stringify(prefs))}catch{ /* Keep the setting for this run. */ }
 return prefs
}
