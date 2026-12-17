import test from 'node:test'
import assert from 'node:assert/strict'
import {Object3D,PerspectiveCamera} from 'three'
import {View} from '../src/render.ts'
import {initial} from '../src/sim.ts'
import {cutscenes,choiceCamera,shotCamera} from '../src/cutscene-content.ts'

test('both actual frame renderers hide extras, retain stage cast, and restore NPC transforms without mutating State',()=>{
 const world=initial()
 const avatar={x:world.soldiers[0].x,z:world.soldiers[0].z,yaw:0,pitch:0,walk:false,sprint:false,tool:'',eye:1.689}
 const snapshot=structuredClone(world)
 // Real View.draw and Object3D transforms; only the GPU and model construction are omitted.
 const model=rank=>({rank,root:new Object3D(),pose(){},destroy(){assert.fail('cinematic destroyed an existing NPC') }})
 const views=[0,1].map(slot=>Object.assign(Object.create(View.prototype),{
  camera:new PerspectiveCamera(70,1,.038,165),scene:{},menuModels:[],
  sky:new Object3D(),hands:new Object3D(),light(){},equip(){},bob:0,fov:71,photo:false,inspect:false,
  actors:world.soldiers.map(soldier=>model(soldier.rank)),players:new Map([[slot,model(world.rank)]]),
  gl:{render(){}}
 }))
 const visible=view=>view.actors.flatMap((actor,id)=>actor.root.visible?[id]:[])
 function draw(shot,cinematic){
  for(const [slot,view] of views.entries())view.draw(0,0,world,{...avatar,slot},[],false,-1,shot,cinematic)
 }

 draw(undefined,true)
 for(const view of views)assert.deepEqual(visible(view),[])
 const frame=cutscenes.gate.beats[1]
 const shot=shotCamera(frame.shot,.5,false,frame.line,frame.ms)
 draw(shot,true)
 for(const view of views){
  assert.deepEqual(visible(view),[shot.actor.id])
  assert.deepEqual(view.actors[shot.actor.id].root.position.toArray(),shot.actor.position)
 }
 const choosing=choiceCamera(cutscenes.gate)
 draw(choosing,true)
 for(const view of views)assert.deepEqual(visible(view),[choosing.actor.id])

 draw(undefined,false)
 for(const view of views){
  assert.ok(visible(view).length>1)
  assert.deepEqual(view.actors[shot.actor.id].root.position.toArray(),[world.soldiers[shot.actor.id].x,0,world.soldiers[shot.actor.id].z])
 }
 assert.deepEqual(world,snapshot)
})
