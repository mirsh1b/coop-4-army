import {places,roomAt,type Point} from './map.ts'
import {cur,type State} from './sim.ts'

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
 if(s.rank<(roomAt(point,-.04)?.[7]??1))return {label:label+'. Метка скрыта: нужен допуск.'}
 return {label,point}
}
