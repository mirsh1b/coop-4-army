import {PA_CAPTIONS,PA_IDS} from '../src/pa-content.ts'
import {existsSync} from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {chapters,people} from '../src/content.ts'
import {extra,incidents} from '../src/jokes.ts'
import {ambientReactions,story} from '../src/talk.ts'
import {ERRANDS} from '../src/rank-errands.ts'
import {INTERIOR_LAYOUT} from '../src/interior-layout.ts'
import {dialogueVoiceKey} from '../src/voice-key.ts'
import {pairArrivalCaption} from '../src/voice-arrival.ts'

const raw=[]
function line(speakerId,lineId,text,{dialogue=false,maxMs}={}){
 raw.push({speakerId,lineId,text,dialogue,maxMs})
}
const record=(speakerId,id,text)=>line(speakerId,id,text,{dialogue:true})
const sceneNames={0:'arrival',1:'supplies',4:'inspection',5:'kitchen',8:'promotion',9:'grass'}
const tasks=chapters.flatMap(v=>v.tasks)
for(const [scene,lines] of Object.entries(story)){
 const task=tasks[Number(scene)],name=sceneNames[scene]
 if(!name||task?.kind!=='talk')continue
 const id='npc-'+task.target
 record(id,'story.'+name+'.intro',lines[0])
 lines[2].forEach((reaction,i)=>record(id,'story.'+name+'.reply-'+i,reaction+' '+task.done))
}
for(const [i,p] of people.entries()){
 if(i===9)continue // Nonverbal cat captions are not read as dialogue.
 ;[...extra[i],...p.quotes].slice(0,3).forEach((text,j)=>record('npc-'+i,'ambient.'+j,text))
}
// Static dialogue IDs stay ASCII and named; look-up matches exact visible captions.
const cast={
 0:['boss'],1:['boss'],2:['peer','lower'],3:['boss','lower'],
 4:['boss'],5:['boss'],7:['peer'],8:['peer'],11:['peer','lower'],
}
for(const [id,roles] of Object.entries(cast)){
 for(const role of roles)ambientReactions[role].forEach((text,j)=>{
  // Bracketed stage directions by themselves are not spoken dialogue.
  if(!text.startsWith('['))record('npc-'+id,'ambient.'+role+'.reply-'+j,text)
 })
}
const reports=['divorce','register','salad','soil','soup','formation','alimony','ceiling',
 'parade','future','pockets','kettle','truck','buffet','plan-b','initiative']
for(const [i,[prompt,,,,...outcomes]] of incidents.entries()){
 const id='report.'+reports[i]
 if(!reports[i])throw Error('Missing stable report id for '+i)
 record('narrator',id+'.intro',prompt)
 outcomes.forEach((text,j)=>record('narrator',id+'.reply-'+j,text))
}
const errands=['tea','folders','day-off','chair','rulebook','draft','soup','quiet','punch','meeting','grass','thursday','chalk','queue-ticket','empty-cupboard']
for(const [i,{setup,finish}] of ERRANDS.entries()){
 if(!errands[i])throw Error('Missing stable errand id for '+i)
 record('narrator','errand.'+errands[i]+'.intro',setup)
 record('narrator','errand.'+errands[i]+'.finish',finish)
}
record('narrator','errand.declined','Поручение идёт своим чередом. Ресурсы и прогресс не изменились.')
for(const [id,room] of Object.entries(INTERIOR_LAYOUT)){
 if(room.pair?.shared)record('narrator','interior.'+id+'.stamp',room.pair.readout)
}
line('narrator','service-intro',pairArrivalCaption)
line('narrator','voice-preview','Проверка голоса. Громкость настроена только на этом устройстве.')
line('narrator','shared-report-open','Внимание. Поступил общий рапорт. Выберите решение.')
line('narrator','shared-ballot-resolved','Решение принято.')

for(const [i,text] of PA_CAPTIONS.entries())line('pa','pa.'+PA_IDS[i],text)

const path=resolve(process.argv[2]??'src/cutscene-content.ts')
if(existsSync(path)){
 const {cutscenes}=await import(pathToFileURL(path))
 for(const scene of Object.values(cutscenes)){
  for(const beat of [...scene.beats,...scene.outcomes]){
   if(beat.line)line(beat.line.speakerId,beat.line.id,beat.line.text,{maxMs:beat.ms})
  }
 }
}
const lifePath=resolve(process.argv[3]??'src/npc-life-catalog.ts')
if(existsSync(lifePath)){
 const {npcLifeVoiceLines}=await import(pathToFileURL(lifePath))
 // Ship one complete, fixed two-line episode per rank; other variants are captions/local synthesis.
 for(const row of npcLifeVoiceLines())if(/^life-r\d+-1-/.test(row.lineId))record(row.speakerId,row.lineId,row.text)
}
const keys=new Set(),captionKeys=new Set()
for(const clip of raw){
 const key=clip.speakerId+'/'+clip.lineId
 if(!/^(npc-\d+|narrator|pa)\/[a-z\d][a-z\d.-]*$/.test(key)||keys.has(key))throw Error('Invalid or duplicate key: '+key)
 keys.add(key)
 if(clip.dialogue){
  clip.dialogueKey=dialogueVoiceKey(clip.speakerId,clip.text)
  if(captionKeys.has(clip.dialogueKey))throw Error('Duplicate caption mapping: '+clip.dialogueKey)
  captionKeys.add(clip.dialogueKey)
 }
}
process.stdout.write(JSON.stringify(raw,null,2))
