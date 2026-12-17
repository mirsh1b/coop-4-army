/** A small exact-text lookup for existing dialogue; changing the caption invalidates the clip. */
export function dialogueVoiceKey(speakerId:string,text:string){
 let hash=2166136261
 for(let i=0;i<text.length;i++)hash=Math.imul(hash^text.charCodeAt(i),16777619)
 return speakerId+'/'+(hash>>>0).toString(36)
}
