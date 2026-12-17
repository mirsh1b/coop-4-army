import {dist,line,local,roomAt,type Point} from './map.ts'
import {INTERIOR_LAYOUT} from './interior-layout.ts'

type Partner=Point & {slot:number}
const PAD_RADIUS=.86

/**
 * No progression or network messages. Two distinct avatar positions already shared
 * by co-op are enough; each participant may read the joint result on their own.
 */
export function interiorActivity(p:Partner,others:readonly {avatar:Partner}[],rank:number,coop:boolean){
 if(!coop)return
 const b=roomAt(p,.12)
 if(!b||rank<b[7])return
 const pair=INTERIOR_LAYOUT[b[0]].pair
 if(!pair)return
 const a=local(b,...pair.a),other=local(b,...pair.b)
 const onA=dist(p,a)<=PAD_RADIUS,onB=dist(p,other)<=PAD_RADIUS
 if(!onA&&!onB)return
 const opposite=onA?other:a
 const together=others.some(({avatar})=>avatar.slot!==p.slot&&roomAt(avatar,.12)===b&&
  dist(avatar,opposite)<=PAD_RADIUS&&line(p,avatar,rank,.08))
 return {id:b[0],title:pair.title,wait:pair.wait,
  readout:pair.shared?'Постойте вдвоём на метках ещё секунду. Отметка выдаётся один раз за совместную игру.':pair.readout,
  shared:!!pair.shared,ready:together,standing:onA?'А':'Б',opposite:onA?'Б':'А'}
}
