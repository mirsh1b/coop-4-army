import type {SharedDialogueSnapshot} from './shared-dialogue.ts'
import {captionVoiceCue,npcPlaybackCue,npcVoiceCue} from './voice.ts'
import type {VoiceCue} from './voice-player.ts'

export const sharedDialogueCaptions={
 report:'Внимание. Поступил общий рапорт. Выберите решение.',
 resolved:'Решение принято.'
}
export type SharedDialogueVoiceCue=
 |(VoiceCue&{eventId:string})
 |{eventId:string;npc:number;caption:string}

export function sharedDialogueCue(scene:SharedDialogueSnapshot):SharedDialogueVoiceCue|undefined{
 const eventId=scene.id+':'+scene.phase
 if(scene.phase==='cancelled')return
 const caption=scene.phase==='resolved'?scene.reaction:scene.prompt
 const exact=scene.source==='talk'&&scene.npc!==undefined
  ?npcVoiceCue(scene.npc,caption)
  :captionVoiceCue('narrator',caption)
 if(exact)return {...exact,eventId}
 if(scene.source==='talk'&&scene.npc!==undefined&&npcPlaybackCue(scene.npc,caption))return {eventId,npc:scene.npc,caption}
 if(scene.phase==='resolved')return {eventId,speakerId:'narrator',lineId:'shared-ballot-resolved'}
 if(scene.source==='report')return {eventId,speakerId:'narrator',lineId:'shared-report-open'}
 if(scene.npc!==undefined)return {eventId,npc:scene.npc,caption:scene.prompt}
}

/** The local browser may hear a new phase once, regardless of same-phase snapshot revisions. */
export function sharedDialogueVoiceChange(scene:SharedDialogueSnapshot,last:string){
 const eventId=scene.id+':'+scene.phase
 if(last!==eventId)return {eventId,cue:sharedDialogueCue(scene)}
}
