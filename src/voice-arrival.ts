import {dialogueVoiceKey} from './voice-key.ts'

export const pairArrivalCaption='Воинская часть четыреста четыре. Начало службы. Дежурный ждёт у ворот.'
const historyKey='404-voice-arrival-v1'
type PairArrival={roomCode:string,seat:0|1,paired:boolean,rank:number,serial:number}
type Store=Pick<Storage,'getItem'|'setItem'>

export function createPairArrival(storage?:Store){
 const seen=new Set<string>()
 try{
  const saved=JSON.parse(storage?.getItem(historyKey)??'[]')
  if(Array.isArray(saved))for(const hash of saved.slice(-32)){
   if(typeof hash==='string'&&/^seat-[01]\/[a-z\d]{1,7}$/.test(hash))seen.add(hash)
  }
 }catch{ /* The current tab still guards arrivals without storage. */ }
 return ({roomCode,seat,paired,rank,serial}:PairArrival)=>{
  if(!paired||rank!==1||serial!==0||!/^[A-Z2-9]{7}$/.test(roomCode))return
  // Nothing here stores a reusable invite URL or even the clear room code.
  const hash=dialogueVoiceKey('seat-'+seat,roomCode)
  if(seen.has(hash))return
  seen.add(hash)
  if(seen.size>32){const first=seen.values().next().value;if(first!==undefined)seen.delete(first)}
  try{storage?.setItem(historyKey,JSON.stringify([...seen]))}catch{ /* In-memory guard remains. */ }
  return {speakerId:'narrator',lineId:'service-intro',eventId:'arrival:'+hash}
 }
}
