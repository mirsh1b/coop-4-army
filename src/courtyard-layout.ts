import type {Point} from './map.ts'

export type YardTrail={id:string,tint:string,points:readonly Point[]}
const trace=(id:string,tint:string,points:readonly (readonly [number,number])[]):YardTrail=>
 ({id,tint,points:points.map(([x,z])=>({x,z}))})

// Ground markings only. They trace real, walkable courtyard lines, not new collision lanes.
export const yardTrails=[
 trace('west','#b79573',[[-18.15,-13],[-18.15,19]]),
 trace('east','#a8ae87',[[18.15,-14],[18.15,17]]),
 trace('crossing','#c9b486',[[-18.15,4],[-16,3],[18.15,2]]),
 trace('arrival','#c4ab80',[[0,30],[-11,23.5],[-11,21],[-18.15,19]]),
 trace('workshop','#a79983',[[-18.15,-13],[-19.5,-22],[-35.9,-25.65]]),
 trace('bath','#a8aaa0',[[18.15,17],[19.5,9.5],[36,10],[35.8,17]]),
 trace('utility','#ada080',[[18.15,-14],[19.5,-23],[36,-22.5],[35.8,-16]])
] as const

export const WAYPOST_WIDTH=.19
export const yardPosts=[
 {id:'welcome',x:-6.7,z:27.2,angle:.08,caption:'КАЗАРМА • СТОЛОВАЯ',tag:'ДВОР 404',color:'#70513c'},
 {id:'west',x:-16.5,z:6.8,angle:Math.PI*.48,caption:'ЗАПАДНЫЙ РЯД',tag:'СТОЛОВАЯ • СКЛАД',color:'#80563b'},
 {id:'east',x:16.36,z:12.7,angle:-Math.PI*.5,caption:'САНЧАСТЬ • БАНЯ',tag:'ВОСТОЧНЫЙ РЯД',color:'#4b6457'},
 {id:'garage',x:-34,z:-23.9,angle:.15,caption:'МАСТЕРСКАЯ',tag:'ПЕШКОМ К ВХОДУ',color:'#5c6261'},
 {id:'bath',x:34.5,z:10.96,angle:Math.PI,caption:'ДОРОЖКА К БАНЕ',tag:'ПРОХОД ОТКРЫТ',color:'#646a63'}
] as const
