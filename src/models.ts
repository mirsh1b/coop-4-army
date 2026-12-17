import * as T from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {bake,group} from './art.ts'

const library=new Map<string,T.Group>()
export async function loadModels(){
 try{
  const gltf=await new GLTFLoader().loadAsync('./models/garrison.glb')
  for(const node of [...gltf.scene.children]){
   const asset=new T.Group()
   asset.add(node)
   // All copies share one geometry per rigid asset.
   const merged=bake(asset)
   if(merged)merged.userData.owned=false
   library.set(node.name,asset)
  }
  document.documentElement.dataset.assets=String(library.size)
 }catch(e){console.warn('Оставлена облегчённая графика',e)}
}
export function prop(parent:T.Object3D,name:string,x:number,y:number,z:number,scale=1,yaw=0){
 const src=library.get(name)
 if(!src)return false
 const g=group(parent,x,y,z,yaw)
 g.add(src.clone(true));g.scale.setScalar(scale)
 return true
}
