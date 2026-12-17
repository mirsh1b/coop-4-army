import type * as T from 'three'
import {box,group,label} from './art.ts'
import {WAYPOST_WIDTH,yardPosts,yardTrails} from './courtyard-layout.ts'

export function dressCourtyard(ground:T.Group,props:T.Group){
 for(const trail of yardTrails){
  for(let i=1;i<trail.points.length;i++){
   const a=trail.points[i-1],b=trail.points[i],dx=b.x-a.x,dz=b.z-a.z,length=Math.hypot(dx,dz)
   const g=group(ground,(a.x+b.x)*.5,0,(a.z+b.z)*.5,Math.atan2(dx,dz))
   box(g,'#7f785d',0,.007,0,1.3,.019,length+.13)
   box(g,trail.tint,0,.022,0,1.14,.016,length+.08)
   for(let z=-length*.5+.32;z<length*.5-.24;z+=.61){
    // Weathered joints and a broken edge rather than a solid painted stripe.
    box(g,'#e1d3a9',.442,.035,z,.107,.008,.337)
    box(g,'#7d7965',-.325,.035,z+.21,.37,.006,.029)
   }
  }
 }
 for(const p of yardPosts){
  const g=group(props,p.x,0,p.z,p.angle)
  g.name='yard-post:'+p.id
  box(g,'#43483f',0,1.17,0,WAYPOST_WIDTH,2.34,WAYPOST_WIDTH)
  box(g,'#645a49',0,2.461,0,2.72,.57,.125)
  label(g,p.caption,0,2.476,.075,2.58,.44,p.color)
  label(g,p.caption,0,2.476,-.075,2.58,.44,p.color).rotation.y=Math.PI
  label(g,p.tag,0,2.122,.086,1.78,.22,'#4e4e41')
  label(g,p.tag,0,2.122,-.086,1.78,.22,'#4e4e41').rotation.y=Math.PI
 }
}
