import assert from 'node:assert/strict'
import {test} from 'node:test'
import {LAN_VERSION,ROOM_SEATS} from '../src/net.ts'
import {LAN_PROBE_TIMEOUT_MS,serverIsLan} from '../src/lan-probe.ts'

const correct=()=>Response.json({version:LAN_VERSION,players:ROOM_SEATS})
const waitForAbort=signal=>new Promise((resolve,reject)=>{
 if(signal.aborted)reject(signal.reason)
 else signal.addEventListener('abort',()=>reject(signal.reason),{once:true})
})

test('cold LAN descriptor retries once if the response body stalls after headers',async()=>{
 let requests=0
 const controller=new AbortController()
 const match=await serverIsLan(controller.signal,async (path,options)=>{
  assert.equal(path,'./lan.json');assert.equal(options.cache,'no-store')
  if(++requests===1)return {ok:true,json:()=>waitForAbort(options.signal)}
  return correct()
 },15)
 assert.equal(match,true);assert.equal(requests,2)
 assert.ok(LAN_PROBE_TIMEOUT_MS>=8000)
})

test('closed lobby aborts the active LAN probe and does not retry',async()=>{
 const controller=new AbortController()
 let requests=0,active
 const result=serverIsLan(controller.signal,async (_path,{signal})=>{
  requests++;active=signal
  return waitForAbort(signal)
 },100)
 controller.abort()
 assert.equal(await result,false);assert.equal(active.aborted,true);assert.equal(requests,1)
})

test('wrong lobby version, missing descriptor or actual offline error do not retry',async()=>{
 for(const get of [
  ()=>Response.json({version:LAN_VERSION+1,players:ROOM_SEATS}),
  ()=>new Response('',{status:404}),
  ()=>{throw new TypeError('Network unavailable')},
 ]){
  let requests=0
  assert.equal(await serverIsLan(new AbortController().signal,async()=>{requests++;return get()},100),false)
  assert.equal(requests,1)
 }
})
