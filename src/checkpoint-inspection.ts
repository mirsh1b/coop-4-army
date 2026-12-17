import {checkpointCheck as check} from './checkpoint-layout.ts'
import {dist,gate,local,roomAt,type Point} from './map.ts'

type Participant=Point & {slot:number,eye:number,pitch:number}
type InspectionFrame={
 host:Participant,
 remotes:readonly {avatar:Participant}[],
 /** In active paired play only; false during dialogue, cutscenes, menus or disconnect. */
 enabled:boolean
}
const marks=[local(gate,...check.a),local(gate,...check.b)] as const
const onMark=(p:Participant,role:0|1)=>p.slot===role&&roomAt(p,.12)===gate&&dist(p,marks[role])<=check.radius
const inspecting=(p:Participant)=>p.eye<1.28||p.pitch<-.54
const neutral=(p:Participant)=>p.eye>1.34&&p.pitch>-.31
const getGuest=(f:InspectionFrame)=>f.remotes.find(r=>r.avatar.slot===1)?.avatar

/** Host E opens the form after normal world interactions have had a chance. */
export const atCheckpointDesk=(p:Participant)=>onMark(p,0)

/** Local host state; the only outputs are texts for the existing 'note' channel. */
export function createCheckpointInspection(){
 let stage:'idle'|'open'|'done'='idle',guestSteppedIn=false,prepared=false
 function interrupt(){
  if(stage==='open')stage='idle'
  guestSteppedIn=prepared=false
 }
 return {
  toggle(f:InspectionFrame):string|undefined{
   const guest=getGuest(f)
   if(!f.enabled||!atCheckpointDesk(f.host)||!guest||stage==='done')return
   if(stage==='open'){interrupt();return check.cancel}
   stage='open'
   guestSteppedIn=onMark(guest,1)
   prepared=guestSteppedIn&&neutral(guest)
   return check.open
  },
  tick(f:InspectionFrame):string|undefined{
   if(stage!=='open')return
   const guest=getGuest(f)
   if(!f.enabled||!guest||f.host.slot!==0){interrupt();return}
   if(!atCheckpointDesk(f.host)){interrupt();return check.cancel}
   if(!onMark(guest,1)){
    if(guestSteppedIn){interrupt();return check.cancel}
    return
   }
   guestSteppedIn=true
   if(neutral(guest)){prepared=true;return}
   if(!prepared||!inspecting(guest))return
   stage='done';guestSteppedIn=prepared=false
   return check.done
  },
  observe(text:string){
   if(text===check.done)stage='done'
   if(text===check.cancel)interrupt()
  },
  prompt(p:Participant){
   const role=p.slot===0?0:p.slot===1?1:undefined
   if(role===undefined||!onMark(p,role))return
   if(stage==='done')return {title:'✓ Нижняя строка сверена',key:''}
   if(role===0)return {title:stage==='open'?'Закрыть ведомость':'Открыть ведомость для двоих',key:'E / F'}
   return {title:'Прочесть нижнюю строку после сигнала ведущего',key:'Ctrl / ↓'}
  },
  interrupt,
  reset(){stage='idle';guestSteppedIn=prepared=false}
 }
}
export const checkpointInspection=createCheckpointInspection()
