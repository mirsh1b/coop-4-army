import {interiorActivity} from './interior-activity.ts'
import {INTERIOR_LAYOUT} from './interior-layout.ts'
import type {Block,Point} from './map.ts'

type Player=Point & {slot:number}
type StampFrame={
 host:Player,remotes:readonly {avatar:Player}[],rank:number,now:number,
 /** False during solo, disconnect, pause, or a shared scene/dialogue. */
 enabled:boolean
}
const HOLD_MS=1090,MAX_FRAME_GAP=540
const notes=new Map<string,Block[0]>(
 (Object.keys(INTERIOR_LAYOUT) as Block[0][]).flatMap(id=>{
  const pair=INTERIOR_LAYOUT[id].pair
  return pair?.shared?[[pair.readout,id]]:[]
 })
)

/** Pure per-room dwell latch. It emits only text for the existing host 'note' message. */
export function createDuoStamps(){
 const completed=new Set<Block[0]>()
 let room:Block[0]|undefined,since=0,last=0
 const interrupt=()=>{room=undefined;since=0;last=0}
 return {
  tick({host,remotes,rank,now,enabled}:StampFrame):string|undefined{
   const guest=remotes.find(r=>r.avatar.slot===1)
   if(!enabled||host.slot!==0||!guest||!Number.isFinite(now)){interrupt();return}
   const activity=interiorActivity(host,[guest],rank,true)
   if(!activity?.shared||!activity.ready||completed.has(activity.id)){interrupt();return}
   if(room!==activity.id||now<last||now-last>MAX_FRAME_GAP){
    room=activity.id;since=now
   }
   last=now
   if(now-since<HOLD_MS)return
   const pair=INTERIOR_LAYOUT[activity.id].pair
   if(!pair?.shared)return
   completed.add(activity.id);interrupt()
   return pair.readout
  },
  // Existing authenticated host note already reaches both clients' notice UI.
  observe(text:string){
   const id=notes.get(text)
   if(id)completed.add(id)
  },
  done(id:Block[0]){return completed.has(id)},
  interrupt,
  reset(){completed.clear();interrupt()}
 }
}
export const sharedInteriorStamps=createDuoStamps()
