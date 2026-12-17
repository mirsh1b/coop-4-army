/** Native fallback is allowed only if the browser reports an installed Russian voice. */
export function installedRussianVoices<T extends {localService:boolean,lang:string,name:string}>(voices:readonly T[]){
 return voices.filter(v=>v.localService===true&&/^ru(?:[-_]|$)/i.test(v.lang))
  .sort((a,b)=>a.name.localeCompare(b.name))
}
function synthesis(){return typeof window!=='undefined'?window.speechSynthesis:undefined}
export function localSpeechPath(speakerId:string,caption:string|undefined){
 if(!/^npc-\d{1,2}$/.test(speakerId)||typeof caption!=='string')return
 const text=caption.trim()
 if(!text||text.length>360||/^[\[<]/.test(text)||!/[а-яё]/i.test(text))return
 if(!synthesis()||!installedRussianVoices(synthesis()!.getVoices()).length)return
 return 'local-ru:'+JSON.stringify([speakerId,text])
}
export function startLocalSpeech(source:string,volume:number){
 const synth=synthesis()
 const voices=synth?installedRussianVoices(synth.getVoices()):[]
 if(!synth||!voices.length||typeof SpeechSynthesisUtterance==='undefined')throw Error('Local Russian voice unavailable')
 const [id,text]=JSON.parse(source.slice('local-ru:'.length)) as [string,string]
 const profile=Number(id.slice(4))
 const utterance=new SpeechSynthesisUtterance(text)
 utterance.voice=voices[profile%voices.length];utterance.lang=utterance.voice.lang
 utterance.rate=.96+(profile%5)*.045;utterance.pitch=.82+(profile%6)*.06
 utterance.volume=volume*.74
 let active=true
 utterance.onend=utterance.onerror=()=>{active=false}
 synth.speak(utterance)
 return ()=>{if(active){active=false;synth.cancel()}}
}
