import {people} from './content.ts'
import type {Avatar} from './render.ts'
import {newService} from './service.ts'
import {cur,type State} from './sim.ts'

export const LAN_SAVE='unit404-lan-2'
export const TEAM_SAVE_V1='unit404-team-1'
export const SOLO_SAVE_V1='unit404-1'

export type Career={s:State,p:Avatar}
type ReadStorage=Pick<Storage,'getItem'>
type WriteStorage=Pick<Storage,'setItem'>

export function hasCareerBytes(storage:ReadStorage,key=LAN_SAVE){
 try{return storage.getItem(key)!==null}catch{return false}
}

export function readCareer(storage:ReadStorage,key=LAN_SAVE):Career|undefined{
 try{
  const v=JSON.parse(storage.getItem(key)||'null')
  if(v?.s?.version!==1||!Number.isInteger(v.s.rank)||v.s.rank<1||v.s.rank>10
   ||v.s.soldiers?.length!==people.length||!Array.isArray(v.s.jobs)||!Array.isArray(v.s.log)
   ||!v.p||![v.p.x,v.p.z,v.p.yaw,v.p.pitch].every(Number.isFinite))return
  // Only the parsed copy is normalised. Original slots remain untouched.
  if(!v.s.service)v.s.service=newService()
  if(v.s.jobs.some((j:{career:boolean})=>j.career)&&cur(v.s)?.kind==='duty')v.s.service.certified=true
  return v as Career
 }catch{ /* Corrupt or inaccessible legacy data is never rewritten by reading it. */ }
}

export function writeCareer(storage:WriteStorage,career:Career){
 storage.setItem(LAN_SAVE,JSON.stringify(career))
}
