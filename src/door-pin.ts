import {dist,type Point} from './map.ts'
import {entranceDirectory} from './interiors.ts'
import {createWalkPreview} from './walk-route.ts'
import {canWalkStraight} from './world-move.ts'

type DoorView=ReturnType<typeof entranceDirectory>[number]
export type DoorPinGuide=DoorView & {step?:Point,arrived:boolean}

export function createDoorPin(){
 let id:string|undefined
 const trace=createWalkPreview(1.05,.08)
 const current=(rank:number)=>id?entranceDirectory(rank).find(d=>d.id===id&&d.open):undefined
 return {
  select(value:string,rank:number){
   if(!entranceDirectory(rank).some(d=>d.id===value&&d.open))return false
   id=value
   return true
  },
  clear(){id=undefined},
  current,
  guide(from:Point,rank:number):DoorPinGuide|undefined{
   const target=current(rank)
   if(!target)return
   const arrived=dist(from,target.point)<.92
   const route=arrived?[]:trace(from,target.point,rank)
   const step=route.find(p=>dist(from,p)>.72&&canWalkStraight(from,p,rank))
   return {...target,step,arrived}
  }
 }
}
