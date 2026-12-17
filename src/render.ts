import {prop} from './models.ts'
import * as T from 'three'
import {town} from './town.ts'
import {bake,ball,box,cyl,discard,group,rng} from './art.ts'
import {cat,cloth,human,type Human} from './person.ts'
import {people} from './content.ts'
import {clamp,dist,line,local,pt,roomAt,type Point} from './map.ts'
import {INTERIOR_LAYOUT} from './interior-layout.ts'
import type {State} from './sim.ts'
import {WebGLStartupError} from './startup-recovery.ts'
import {npcVisibleInFrame,type CutsceneCamera} from './cutscene-content.ts'
export type Avatar=Point & {yaw:number,pitch:number,eye:number,walk:boolean,sprint:boolean,slot:number,tool:string}
export type Remote={name:string,avatar:Avatar}
export function cameraPoint(p:Point,yaw:number,forward:number,side=0){return pt(p.x-Math.sin(yaw)*forward+Math.cos(yaw)*side,p.z-Math.cos(yaw)*forward-Math.sin(yaw)*side)}
// Attempt WebGL before fetching the world assets, so a failed context can be reported immediately.
export function createRenderer(canvas:HTMLCanvasElement){
 try{
  return new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'})
 }catch(error){
  throw new WebGLStartupError(error)
 }
}
export class View {
 gl:T.WebGLRenderer
 scene=new T.Scene()
 camera=new T.PerspectiveCamera(70,1,.038,165)
 land:ReturnType<typeof town>
 sun=new T.DirectionalLight('#fff0d3',2.4)
 skyLight=new T.HemisphereLight('#fff6de','#cba675',1.72)
 roomLights=[new T.PointLight('#ffe4b6',0,14,2),new T.PointLight('#ffe4b6',0,14,2)]
 night=new T.Color('#263548')
 day=new T.Color('#c0d8d5')
 fog=new T.FogExp2('#c0d8d5',.012)
 clouds=new T.Group()
 actors:Human[]=[]
 players=new Map<number,Human>()
 menuModels:Human[]=[]
 hands=new T.Group()
 lastHand=''
 photo=false
 inspect=false
 fov=71
 quality=1
 bob=0
 rain:T.Points
 rainOn=false
 sky:T.Mesh<T.SphereGeometry,T.ShaderMaterial>
 constructor(renderer:T.WebGLRenderer){
  this.gl=renderer
  this.gl.shadowMap.enabled=true;this.gl.shadowMap.type=T.PCFSoftShadowMap
  this.gl.outputColorSpace=T.SRGBColorSpace
  this.scene.fog=this.fog;this.scene.background=this.fog.color
  this.sun.position.set(-23,46,26);this.sun.castShadow=true
  Object.assign(this.sun.shadow.camera,{left:-47,right:47,top:50,bottom:-50,near:.1,far:135})
  this.sun.shadow.mapSize.set(2048,2048);this.sun.shadow.bias=-.00023;this.sun.shadow.normalBias=.027
  this.scene.add(this.skyLight,this.sun,this.sun.target,this.camera,this.clouds,...this.roomLights)
  this.sky=new T.Mesh(new T.SphereGeometry(139,24,16),new T.ShaderMaterial({
   side:T.BackSide,depthWrite:false,
   uniforms:{top:{value:new T.Color('#479bd2')},bottom:{value:this.fog.color}},
   vertexShader:'varying vec3 v; void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`varying vec3 v;uniform vec3 top;uniform vec3 bottom;
    void main(){gl_FragColor=vec4(mix(bottom,top,smoothstep(0.,.61,normalize(v).y)),1.);
    #include <colorspace_fragment>
    }`
  }))
  this.scene.add(this.sky)
  const random=rng(404)
  for(let i=0;i<42;i++){
   const x=(random()-.5)*140,z=(random()-.5)*140,y=17+random()*8
   for(let j=0;j<3;j++)ball(this.clouds,'#fff9ee',x+j*4,y+random(),z,5+random()*4,1.1+random()*2,4,7)
  }
  const sky=bake(this.clouds)!
  sky.castShadow=false;sky.receiveShadow=false
  const drops=new Float32Array(4000*3)
  for(let i=0;i<drops.length;i+=3){drops[i]=random()*56-28;drops[i+1]=random()*20;drops[i+2]=random()*56-28}
  this.rain=new T.Points(new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(drops,3)),new T.PointsMaterial({color:'#d9e8ec',transparent:true,opacity:.65,size:.046}))
  this.scene.add(this.rain)
  this.land=town(this.scene);this.camera.add(this.hands)
  this.menuModels=[human(this.scene,30,5),human(this.scene,31,8,true)]
  this.resize();window.addEventListener('resize',()=>this.resize())
 }
 resize(){
  this.gl.setPixelRatio(Math.min(window.devicePixelRatio,1.5)*this.quality)
  this.gl.shadowMap.enabled=this.quality>.575
  this.gl.setSize(innerWidth,innerHeight,false)
  this.camera.aspect=innerWidth/innerHeight;this.camera.updateProjectionMatrix()
 }
 screen(p:Point,h:number){
  const v=new T.Vector3(p.x,h,p.z).project(this.camera)
  return {x:(.5+v.x*.5)*innerWidth,y:(.5-v.y*.5)*innerHeight,seen:v.z<1&&v.z>0&&Math.abs(v.x)<1&&Math.abs(v.y)<1}
 }
 private light(t:number,s:State,menu:boolean,p:Point){
  const indoors=menu?undefined:roomAt(p,.12)
  this.roomLights.forEach((lamp,i)=>{
   lamp.intensity=indoors?24+indoors[4]*1.18:0
   if(indoors){
    const fixture=local(indoors,(i===0?-1:1)*indoors[4]*.24,0)
    lamp.position.set(fixture.x,2.94,fixture.z)
    lamp.color.set(INTERIOR_LAYOUT[indoors[0]].lamp)
   }
  })
  const day=menu?1:clamp((Math.sin(s.minutes/720*Math.PI-Math.PI/2)+.18)*1.99,0,1)
  this.rainOn=!menu&&s.minutes>785&&s.minutes<840
  const sun=this.rainOn?.41:day
  this.sun.intensity=2.224*sun+.17;this.skyLight.intensity=.685+day*.968
  this.skyLight.color.set('#8aa9dc').lerp(new T.Color('#fff5eb'),day)
  this.fog.color.copy(this.night).lerp(this.day,day)
  this.fog.density=this.rainOn?.026:.0112+(1-day)*.008
  this.sky.material.uniforms.top.value.set('#101732').lerp(new T.Color('#358bcd'),sun)
  this.clouds.position.x=Math.sin(t*.02)*9
  this.land.animate(t,s.rank)
  this.rain.visible=this.rainOn&&!indoors
  if(this.rainOn){
   this.rain.position.set(this.camera.position.x,0,this.camera.position.z)
   const pos=this.rain.geometry.attributes.position
   for(let i=0;i<pos.count;i++)pos.setY(i,(pos.getY(i)+19.61)%20)
   pos.needsUpdate=true
  }
 }

 private equip(s:State,p:Avatar){
  const key=s.rank+p.tool+p.slot
  if(this.lastHand===key)return
  this.lastHand=key
  discard(this.hands);this.hands=group(this.camera)
  const arm=group(this.hands,.312,-.273,-.428)
  arm.rotation.x=.446;arm.rotation.z=.294
  cyl(arm,cloth[s.rank],.039,-.093,.218,.088,.469,.074).rotation.x=-1.52
  cyl(arm,s.rank>=5?'#e1ac41':'#434632',0,-.049,.055,.083,.045).rotation.x=1.57
  ball(arm,s.rank>=9?'#292922':p.slot%2?'#e6a980':'#d89b6a',0,0,0,.074,.071,.104)
  if(p.tool==='Ёршик'&&prop(arm,'Brush',0,.047,0,.86)){
   arm.rotation.z+=.08
  }else if(p.tool==='Ёршик'||p.tool==='Золотой ёршик'){
   cyl(arm,'#734026',0,.106,0,.019,.443)
   cyl(arm,p.tool.startsWith('З')?'#ffd748':'#ba4231',0,.368,0,.069,.153)
   ball(arm,'#ede2c9',0,.456,0,.082,.069,.082)
   for(let i=0;i<5;i++)cyl(arm,'#fdf3dd',0,.328+i*.024,0,.082,.018)
  }else if(p.tool==='Валик'||p.tool==='Нож'){
   box(arm,'#65432e',0,.046,0,.045,.24,.046)
   box(arm,p.tool==='Нож'?'#ddd3b1':'#609137',0,.273,0,p.tool==='Нож'?.066:.264,.209,.029)
  }else if(p.tool==='Ведро'){
   cyl(arm,'#687779',0,.101,0,.106,.23,.157)
   cyl(arm,'#869caa',0,.219,0,.144,.009)
  }else{
   box(arm,'#70342c',0,.09,-.08,.177,.23,.022)
   box(arm,'#e1af55',0,.138,-.067,.067,.042,.005)
  }
  const m=bake(this.hands)!
  m.castShadow=false;m.receiveShadow=false
 }
 draw(t:number,dt:number,s:State,p:Avatar,remotes:Remote[],menu:boolean,target=-1,shot?:CutsceneCamera,cinematic=!!shot){
  const cam=this.camera
  this.menuModels.forEach(({root,pose},i)=>{
   root.visible=menu
   if(!menu)return
   root.position.set(i?-.43:-1.812,0,i?5.815:6.742)
   root.rotation.y=i?-.655:-.154
   pose(t,false,i?'':'salute')
  })
  let fov=menu?46:this.fov
  const shoulder=this.inspect?cameraPoint(p,p.yaw,2.4,0):cameraPoint(p,p.yaw,-3.15,.42)
  const currentRoom=roomAt(p,.08)
  const third=this.photo&&!menu&&!shot&&target<0&&currentRoom===roomAt(shoulder,.08)&&line(p,shoulder,s.rank,.17)
  if(shot){
   cam.position.set(...shot.position);cam.lookAt(...shot.look);fov=shot.fov
  }else if(menu){
   cam.position.set(-2.708+Math.sin(t*.173)*.092,1.215,9.42)
   cam.lookAt(-.75,2.822,-13)
   if(cam.aspect<1.6)cam.position.z+=Math.min(.83,(1.6-cam.aspect)*2.1)
  }else if(target>=0){
   const n=s.soldiers[target],height=target===9?.447:1.695
   const dir=Math.atan2(p.x-n.x,p.z-n.z)
   const range=target===9?1.39:1.481
   let pos=pt(n.x+range*Math.sin(dir),n.z+range*Math.cos(dir))
   if(!line(n,pos,s.rank,.16)||roomAt(pos,.08)!==currentRoom)pos=p
   cam.position.set(pos.x,height+.068,pos.z)
   cam.lookAt(n.x,height-.264,n.z);fov=47
   
  }else{
   this.bob+=dt*(p.sprint?13:9)
   const h=p.eye+(p.walk?Math.sin(this.bob*2)*.027:Math.sin(t*2.35)*.005)
   cam.position.set(third?shoulder.x:p.x,h+(third?.64:0),third?shoulder.z:p.z)
   if(third&&this.inspect){
    cam.position.y=h-.39;cam.lookAt(p.x,1.008,p.z)
   }else cam.rotation.set(third?Math.min(-.144,p.pitch):p.pitch,p.yaw,0,'YXZ')
   if(third&&this.inspect)fov=56;else if(p.sprint)fov+=4
  }
  if(cam.fov!==fov){cam.fov=fov;cam.updateProjectionMatrix()}
  this.light(t,s,menu,shot?cam.position:p)
  this.sky.position.copy(cam.position)
  this.hands.visible=!menu&&!shot&&!third&&target<0
  if(this.hands.visible){
   this.equip(s,p);this.hands.position.set(.03*Math.sin(this.bob)*(p.walk?1:.1),-.061+(p.walk?.022*Math.cos(this.bob*2):.009*Math.sin(t*2)),0)
  }
  for(const [i,n] of s.soldiers.entries()){
   const actor=shot?.actor?.id===i?shot.actor:undefined
   const visible=npcVisibleInFrame(cinematic,shot?.actor?.id,i,cinematic?false:menu?i!==3:dist(p,n)<58)
   let h=this.actors[i]
   if(!visible){if(h)h.root.visible=false;continue}
   const def=people[i]
   if(!h||h.rank!==n.rank){
    h?.destroy()
    this.actors[i]=h=def.look==='cat'?cat(this.scene):human(this.scene,i,n.rank,def.female,def.look)
   }
   h.root.visible=true
   if(actor){
    h.root.position.set(...actor.position);h.root.rotation.y=actor.yaw
    h.pose(actor.seconds,actor.walking,actor.still||actor.walking?'idle':'speaking',.68)
   }else{
    h.root.position.set(n.x,0,n.z)
    h.root.rotation.y=!shot&&i===target?Math.atan2(p.x-n.x,p.z-n.z):n.yaw
    h.pose(t+i,n.move,n.mode)
   }
  }
  const models=[...remotes.map(r=>r.avatar),p]
  for(const [i,h] of this.players)if(!models.some(m=>m.slot===i)){h.destroy();this.players.delete(i)}
  for(const m of models){
   let h=this.players.get(m.slot)
   if(!h||h.rank!==s.rank){
    h?.destroy();h=human(this.scene,30+m.slot,s.rank,m.slot%2===1)
    this.players.set(m.slot,h);h.root.position.set(m.x,0,m.z)
   }
   h.root.visible=!menu&&!shot&&(m!==p||third)
   if(!h.root.visible)continue
   h.root.position.lerp(new T.Vector3(m.x,Math.min(0,m.eye-1.6),m.z),m===p?1:Math.min(1,dt*14))
   h.root.rotation.y=m.yaw+Math.PI;h.pose(t,m.walk,'',m.sprint?1.4:1)
  }
  this.gl.render(this.scene,this.camera)
 }
}

