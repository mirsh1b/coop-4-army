import {buildings,places,type Point} from './map.ts'
import {cur,type State} from './sim.ts'

function restricted(point:Point,rank:number){
 return buildings.some(b=>{
  if(rank>=b[7])return false
  const dx=point.x-b[2],dz=point.z-b[3],a=b[6]*Math.PI/2
  return Math.abs(Math.cos(a)*dx-Math.sin(a)*dz)<=b[4]/2 &&
         Math.abs(Math.sin(a)*dx+Math.cos(a)*dz)<=b[5]/2
 })
}

// The chart follows the journal's active task, not the minimap's patrol waypoint.
export function chartGoal(s:State):{label:string,point?:Point}{
 const t=cur(s)
 if(!t)return {label:'Текущей цели нет.'}
 const label='Текущая цель: '+t.title
 if(t.kind==='duty'||t.kind==='sign'||t.kind==='replace'){
  return {label:label+'. '+t.detail+' Отметки на карте нет.'}
 }
 const point=typeof t.target==='number'?s.soldiers[t.target]:places[t.target]
 if(!point||!Number.isFinite(point.x)||!Number.isFinite(point.z))return {label:label+'. Местоположение не указано.'}
 if(restricted(point,s.rank))return {label:label+'. Метка скрыта: нужен допуск.'}
 return {label,point}
}
