import type {Block} from './map.ts'

export type PieceKind='cinema-seat'|'exam-cot'|'exam-screen'|'repair-bench'|'supply-cart'|'boot-rack'|'bath-bench'
export type Footprint={x:number,z:number,w:number,d:number}
export type FloorPiece=Footprint & {kind:PieceKind}
const rect=(x:number,z:number,w:number,d:number):Footprint=>({x,z,w,d})
const piece=(kind:PieceKind,x:number,z:number,w:number,d:number):FloorPiece=>({kind,...rect(x,z,w,d)})
// The checkpoint counter must leave an accessible aisle on both sides of the crates.
export const serviceCounterWidth=(b:Block)=>b[0]==='gate'?2.9:Math.min(5,b[4]-4)
// Outside seats tuck under the table so the aisle against the wall stays generous.
export const canteenChairs=(tableX:number)=>[tableX-Math.sign(tableX),tableX+Math.sign(tableX)*.55] as const

/** Visible additions use exactly these bounds for both meshes and collision. */
export function roomFitOut(b:Block):readonly FloorPiece[]{
 const [id,,,,w,d]=b
 switch(id){
 case 'club':
  return [-1,1].flatMap(sign=>[.42,1.8].map(z=>piece('cinema-seat',sign*4.55,z,1.82,.77)))
 case 'med':
  return [piece('exam-cot',3.43,1.43,1.35,2.38),piece('exam-screen',4.39,1.49,.18,2.54)]
 case 'garage':
  return [piece('repair-bench',0,-d/2+1.12,4.45,1.04),piece('supply-cart',-w*.31,.91,1.67,1.12),piece('supply-cart',w*.31,.58,1.67,1.12)]
 case 'beds':
  return [piece('boot-rack',w/2-.65,0,.7,1.48)]
 case 'bath':
  return [-1,1].map(s=>piece('bath-bench',s*(w/2-1.42),0,1.44,d-1.48))
 default:
  return []
 }
}

/** Align the original room furniture with the 2-D player collider. */
export function furnitureFootprints(b:Block):readonly Footprint[]{
 const [id,,,,w,d]=b
 const parts:Footprint[]=[...roomFitOut(b)]
 switch(id){
 case 'wc':
  for(const s of [-1,1])parts.push(rect(s*1.65,-2.45,.12,3))
  for(const x of [-3.3,0,3.3])parts.push(rect(x,-3,.85,1.2))
  parts.push(rect(-3,3.45,3,.8))
  break
 case 'beds':
  for(const s of [-1,1])for(const x of [-6.4,-4.3,-2.2,2.2,4.3,6.4])parts.push(rect(x,s*3.35,1.1,2.3))
  break
 case 'food':
  parts.push(rect(0,-3.1,6,1.2))
  for(const x of [-4.5,4.5]){
   parts.push(rect(x,.9,1.5,4))
   for(const seat of canteenChairs(x))for(const z of [-.4,.8,2.2])parts.push(rect(seat,z,.66,.66))
  }
  break
 case 'store':
 case 'gate':
  parts.push(rect(0,-d/2+1.9,serviceCounterWidth(b),1.25))
  for(const s of [-1,1])for(const z of [-d/2+1.7,0,d/2-1.7])parts.push(rect(s*(w/2-.9),z,1.24,1.24))
  break
 case 'med':
 case 'hq':
 case 'club':
 case 'estate':
  parts.push(rect(0,-d/2+1.9,5,1.26),rect(0,-d/2+.9,.68,.66))
  for(const s of [-1,1])for(const k of [-1,1])parts.push(rect(s*(w/2-.83),k*d*.225,1.12,d*.405))
  break
 case 'heat':
  for(const s of [-1,1])for(const z of [-2,1.8])parts.push(rect(s*(w/2-1.5),z,1.71,1.71))
  break
 }
 return parts
}
