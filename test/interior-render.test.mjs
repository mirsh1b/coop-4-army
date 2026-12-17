import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import * as T from 'three'
import {View} from '../src/render.ts'
import {loadModels} from '../src/models.ts'
import {furnitureFootprints,roomFitOut} from '../src/furniture-layout.ts'
import {blocked,buildings,dist,local,places,roomAt,roomLocal,spawn} from '../src/map.ts'
import {entryPoints} from '../src/interiors.ts'
import {initial} from '../src/sim.ts'

test('the actual Three.js scene loads the game model and renders doors, room geometry, light and camera entry',async(t)=>{
 const saved=new Map()
 function install(key,value){
  saved.set(key,Object.getOwnPropertyDescriptor(globalThis,key))
  Object.defineProperty(globalThis,key,{value,writable:true,configurable:true})
 }
 t.after(()=>{
  for(const [key,descriptor] of saved)if(descriptor)Object.defineProperty(globalThis,key,descriptor);else delete globalThis[key]
 })
 const ctx=new Proxy({},{
  get:(o,k)=>Reflect.has(o,k)?o[k]:(()=>{})
 })
 const attrs={}
 install('document',{documentElement:{dataset:attrs},createElement:()=>({getContext:()=>ctx})})
 install('window',{devicePixelRatio:1,addEventListener(){}})
 install('innerWidth',1280)
 install('innerHeight',900)
 const NativeRequest=globalThis.Request
 install('Request',class extends NativeRequest{
  constructor(input,options){super(typeof input==='string'?new URL(input,'https://room-render.test/'):input,options)}
 })
 if(!globalThis.ProgressEvent)install('ProgressEvent',class extends Event{
  constructor(type,values={}){super(type);Object.assign(this,values)}
 })
 const model=await readFile(new URL('../public/models/garrison.glb',import.meta.url))
 install('fetch',async request=>{
  assert.equal(new URL(request.url).pathname,'/models/garrison.glb')
  return new Response(model,{headers:{'content-type':'model/gltf-binary','content-length':String(model.length)}})
 })
 await loadModels()
 assert(+attrs.assets>0,'the real game model fixture was parsed')
 const renderer={shadowMap:{},setPixelRatio(){},setSize(){},render(scene,camera){ scene.updateMatrixWorld(true);camera.updateMatrixWorld(true) }}
 const view=new View(renderer),s=initial()
 view.photo=true
 const loc=(p,b)=>({...p,yaw:b[6]*Math.PI/2,pitch:0,eye:1.689,slot:0,walk:false,sprint:false,tool:''})
 function ray(a,b,scene,y){
  const direction=new T.Vector3(b.x-a.x,0,b.z-a.z).normalize()
  return new T.Raycaster(new T.Vector3(a.x,y,a.z),direction,0,dist(a,b)).intersectObject(scene,true)
 }
 for(const b of buildings){
  const door=view.scene.getObjectByName('door:'+b[0])
  const interior=view.scene.getObjectByName('interior:'+b[0])
  assert(door&&interior,b[0])
  const {outer,inner}=entryPoints(b)
  s.rank=b[7]
  s.minutes=800 // Rain outside must not fall through an occupied room.
  view.draw(1,.016,s,loc(inner,b),[],false)
  assert(view.roomLights.every(l=>l.intensity>0),b[0]+' lights')
  assert.equal(view.rain.visible,false,b[0]+' interior rain')
  assert.equal(roomAt({x:view.camera.position.x,z:view.camera.position.z}),b,b[0]+' indoor camera stays indoors')
  assert(Math.abs(view.camera.position.x-inner.x)<.001&&Math.abs(view.camera.position.z-inner.z)<.001,b[0]+' safe first-person if shoulder is outside')
  assert.equal(door.children.length,2,b[0]+' both leaves have geometry')
  for(const lane of [-.54,.54]){
   const p=entryPoints(b,lane)
   for(const height of [1.12,1.69,2.4]){
    assert.equal(ray(p.outer,p.inner,door.parent,height).length,0,b[0]+' visible unobstructed entry')
    assert.equal(ray(p.inner,p.outer,door.parent,height).length,0,b[0]+' visible unobstructed exit')
   }
  }
  for(const [i,piece] of roomFitOut(b).entries()){
   const mesh=interior.getObjectByName('furnishing:'+b[0]+':'+i)
   assert(mesh?.children.length,b[0]+' visible furniture')
   const real=new T.Box3().setFromObject(mesh)
   const localBounds=[roomLocal(b,real.min),roomLocal(b,real.max)]
   const xs=localBounds.map(v=>v.x),zs=localBounds.map(v=>v.z)
   assert(Math.min(...xs)>=piece.x-piece.w/2-.055&&Math.max(...xs)<=piece.x+piece.w/2+.055,b[0]+' furniture width')
   assert(Math.min(...zs)>=piece.z-piece.d/2-.055&&Math.max(...zs)<=piece.z+piece.d/2+.055,b[0]+' furniture depth')
   assert(blocked(local(b,piece.x,piece.z),s.rank),b[0]+' visible furniture is solid')
  }
  if(b[7]>1){
   s.rank=b[7]-1
   view.draw(2,.016,s,loc(outer,b),[],false)
   const shut=entryPoints(b,.54)
   assert(ray(shut.outer,shut.inner,door,1.69).length>0,b[0]+' closed door has real geometry')
   assert(view.roomLights.every(l=>l.intensity===0),b[0]+' outside lights')
   assert.equal(view.rain.visible,true,b[0]+' outside rain')
  }
  const footprints=furnitureFootprints(b)
  assert(footprints.length,b[0]+' physical room features')
  const anchorKey=Object.keys(places).find(k=>k.startsWith('inside-')&&roomAt(places[k])===b)
  assert(anchorKey&&!blocked(places[anchorKey],b[7]),b[0]+' usable indoor anchor after ornamentation')
 }
 view.draw(3,.016,s,loc(spawn,buildings[0]),[],true)
 assert(view.roomLights.every(l=>l.intensity===0),'main menu not lit by the last interior')
})
