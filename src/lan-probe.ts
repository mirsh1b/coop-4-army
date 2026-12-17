import {LAN_VERSION,ROOM_SEATS} from './net.ts'

export const LAN_PROBE_TIMEOUT_MS=9000

/** Cold WebGL startup can delay handling a response body even after headers have arrived. */
export async function serverIsLan(signal:AbortSignal,read:typeof fetch=fetch,wait=LAN_PROBE_TIMEOUT_MS):Promise<boolean>{
 for(let attempt=0;attempt<2&&!signal.aborted;attempt++){
  const request=new AbortController()
  const cancel=()=>request.abort()
  signal.addEventListener('abort',cancel,{once:true})
  let timedOut=false
  const deadline=setTimeout(()=>{timedOut=true;request.abort()},wait)
  try{
   const response=await read('./lan.json',{cache:'no-store',signal:request.signal})
   if(!response.ok||signal.aborted)return false
   const descriptor=await response.json()
   return !signal.aborted&&descriptor?.version===LAN_VERSION&&descriptor?.players===ROOM_SEATS
  }catch{
   if(signal.aborted||!timedOut)return false
  }finally{
   clearTimeout(deadline);signal.removeEventListener('abort',cancel)
  }
 }
 return false
}
