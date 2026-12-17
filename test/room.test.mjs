import test from 'node:test'
import assert from 'node:assert/strict'
import {once} from 'node:events'
import {WebSocket} from 'ws'
import {createGameServer} from '../server.mjs'

test('LAN room assigns slots, relays to host only, reuses vacancies and closes with host', {timeout:8000}, async t=>{
 const server=createGameServer()
 server.listen(0,'127.0.0.1')
 await once(server,'listening')
 const url='ws://127.0.0.1:'+server.address().port+'/room'
 const sockets=[]
 t.after(()=>{for(const socket of sockets)socket.terminate();server.close()})
 const read=async ws=>JSON.parse((await once(ws,'message'))[0].toString())
 async function join(host=false,code='ABCDF23'){
  const ws=new WebSocket(url);sockets.push(ws)
  await once(ws,'open')
  ws.send(JSON.stringify({code,host}));return ws
 }
 const w=await join(true)
 assert.deepEqual(await read(w),{slot:0})
 const guest=[]
 for(let i=1;i<=3;i++){
  const joined=read(w)
  const g=await join()
  guest.push(g)
  assert.deepEqual(await read(g),{slot:i})
  assert.deepEqual(await joined,{join:i})
 }
 assert.equal((await once(await join(),'close'))[0],4004)
 assert.equal((await once(await join(false,'ABDFF55'),'close'))[0],4002)
 const ask=read(w)
 guest[0].send(JSON.stringify({from:2,data:{kind:'chat',text:'Hi'}}))
 assert.deepEqual(await ask,{from:1,data:{kind:'chat',text:'Hi'}})
 const recipients=guest.map(g=>read(g))
 w.send(JSON.stringify({data:{kind:'sync',rank:4}}))
 for(const task of recipients)assert.deepEqual(await task,{from:0,data:{kind:'sync',rank:4}})
 const left=read(w)
 guest[0].close();assert.deepEqual(await left,{left:1})
 const replacement=await join()
 assert.deepEqual(await read(replacement),{slot:1})
 const close=once(replacement,'close');w.close()
 assert.equal((await close)[0],4005)
})

test('LAN browser room reports host exit separately from a failed join', {timeout:8000}, async t=>{
 const server=createGameServer()
 server.listen(0,'127.0.0.1')
 await once(server,'listening')
 const {Room}=await import('../src/net.ts')
 const original={window:globalThis.window,location:globalThis.location,WebSocket:globalThis.WebSocket}
 globalThis.window={setTimeout}
 globalThis.location=new URL('http://127.0.0.1:'+server.address().port)
 globalThis.WebSocket=WebSocket
 const rooms=[]
 t.after(()=>{
  for(const room of rooms)room.close()
  Object.assign(globalThis,original)
  server.close()
 })
 const open=code=>{
  const ready=Promise.withResolvers(),ended=Promise.withResolvers()
  const room=new Room('lan',code,{
   ready:ready.resolve,
   join(){},left(){},data(){},
   end:(message,kind)=>ended.resolve({message,kind})
  })
  rooms.push(room)
  return {room,ready:ready.promise,ended:ended.promise}
 }
 const host=open('')
 assert.equal(await host.ready,0)
 const guest=open(host.room.code)
 assert.equal(await guest.ready,1)
 host.room.close()
 assert.deepEqual(await guest.ended,{message:'Ведущий вышел из игры.',kind:'host-left'})
 const staleCode=open(host.room.code)
 assert.deepEqual(await staleCode.ended,{message:'Комната не найдена.',kind:'error'})
})
