import test from 'node:test'
import assert from 'node:assert/strict'
import {once} from 'node:events'
import {WebSocket} from 'ws'
import {createGameServer,lanPolicy,localIPv4Adapters,startGameServer} from '../server.mjs'

test('LAN page limits network requests to the serving host and startup rejects wildcard binding',()=>{
 const policy=lanPolicy('26.12.34.56:4040')
 assert.match(policy,/^default-src 'self'; connect-src 'self' ws:\/\/26\.12\.34\.56:4040 wss:\/\/26\.12\.34\.56:4040;/)
 assert.match(lanPolicy(''),/connect-src 'self';/)
 assert.throws(()=>startGameServer('0.0.0.0'),/конкретный IPv4/)
})
test('a blocked interface listing cannot break the host prompt, and the hint excludes loopback',()=>{
 assert.equal(localIPv4Adapters(()=>{throw Error('listing unavailable')}),undefined)
 const hints=localIPv4Adapters(()=>({
  'Radmin VPN':[{family:'IPv4',internal:false,address:'26.12.34.56'}],
  loopback:[{family:'IPv4',internal:true,address:'127.0.0.1'}]
 }))
 assert.deepEqual(hints,[{name:'Radmin VPN',address:'26.12.34.56'}])
})
test('LAN offers exactly two seats, relays between them, reconnects a guest and closes with the host',{timeout:8000},async t=>{
 const server=createGameServer()
 server.listen(0,'127.0.0.1')
 await once(server,'listening')
 const address='127.0.0.1:'+server.address().port
 const sockets=[]
 t.after(()=>{for(const socket of sockets)socket.terminate();server.close()})
 const {LAN_VERSION,ROOM_SEATS}=await import('../src/net.ts')
 const info=await fetch('http://'+address+'/lan.json')
 assert.equal(info.status,200)
 assert.deepEqual(await info.json(),{version:LAN_VERSION,players:ROOM_SEATS})
 async function join(host=false,code='ABCDF23',version=LAN_VERSION){
  const ws=new WebSocket('ws://'+address+'/room',{origin:'http://'+address});sockets.push(ws)
  const pending=[],messages=[]
  ws.on('message',wire=>{
   const value=JSON.parse(wire.toString())
   const resolve=pending.shift()
   if(resolve)resolve(value)
   else messages.push(value)
  })
  const closed=once(ws,'close')
  await once(ws,'open')
  ws.send(JSON.stringify({version,code,host}))
  return {ws,closed,next:()=>messages.length?Promise.resolve(messages.shift()):new Promise(resolve=>pending.push(resolve))}
 }
 const lead=await join(true), guest=await join()
 assert.deepEqual(await lead.next(),{slot:0})
 const first=await guest.next()
 assert.equal(first.slot,1)
 assert.ok(first.peer>0)
 assert.deepEqual(await lead.next(),{join:1,peer:first.peer})
 assert.equal((await (await join()).closed)[0],4004)
 assert.equal((await (await join(false,'ABDFF55')).closed)[0],4002)
 assert.equal((await (await join(false,'ABCDF23',LAN_VERSION-1)).closed)[0],4006)
 guest.ws.send(JSON.stringify({to:0,peer:first.peer,data:{kind:'chat',text:'Hi'}}))
 assert.deepEqual(await lead.next(),{from:1,peer:first.peer,data:{kind:'chat',text:'Hi'}})
 lead.ws.send(JSON.stringify({to:1,peer:first.peer,data:{kind:'sync',rank:4}}))
 assert.deepEqual(await guest.next(),{from:0,peer:first.peer,data:{kind:'sync',rank:4}})
 guest.ws.close()
 assert.deepEqual(await lead.next(),{left:1,peer:first.peer})
 const returning=await join()
 const second=await returning.next()
 assert.equal(second.slot,1)
 assert.notEqual(second.peer,first.peer)
 assert.deepEqual(await lead.next(),{join:1,peer:second.peer})
 // Older host envelopes cannot reach the replacement guest, even after the slot is reused.
 lead.ws.send(JSON.stringify({to:1,peer:first.peer,data:{kind:'note',text:'prior connection'}}))
 lead.ws.send(JSON.stringify({to:1,peer:second.peer,data:{kind:'note',text:'current connection'}}))
 assert.deepEqual(await returning.next(),{from:0,peer:second.peer,data:{kind:'note',text:'current connection'}})

 lead.ws.close()
 assert.equal((await returning.closed)[0],4005)
})

test('LAN browser room reports host exit separately from a failed join', {timeout:8000}, async t=>{
 const server=createGameServer()
 server.listen(0,'127.0.0.1')
 await once(server,'listening')
 const {Room}=await import('../src/net.ts')
 const original={window:globalThis.window,location:globalThis.location,WebSocket:globalThis.WebSocket}
 globalThis.window={setTimeout}
 globalThis.location=new URL('http://127.0.0.1:'+server.address().port+'/?test-only=1#previous-room')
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
 assert.equal(host.room.address,'http://127.0.0.1:'+server.address().port+'/')
 assert.equal(host.room.link,host.room.address+'#lan='+host.room.code)
 const guest=open(host.room.code)
 assert.equal(await guest.ready,1)
 host.room.close()
 assert.deepEqual(await guest.ended,{message:'Ведущий вышел из игры.',kind:'host-left'})
 const staleCode=open(host.room.code)
 assert.deepEqual(await staleCode.ended,{message:'Комната не найдена.',kind:'error'})
})
