// Optional live-loopback soak at ordinary game update rates. No browser storage is used.
import assert from 'node:assert/strict'
import {once} from 'node:events'
import {setTimeout as delay} from 'node:timers/promises'
import {createGameServer} from '../server.mjs'
import {Room} from '../src/net.ts'
import {pairedGameplay} from '../src/pair-game.ts'
import {initial,tick} from '../src/sim.ts'
import {spawn} from '../src/map.ts'
import {WebSocket} from 'ws'

const duration=Number(process.argv[2]||180_000)
assert(Number.isInteger(duration)&&duration>=20_000&&duration<=900_000)
const server=createGameServer()
server.listen(0,'127.0.0.1')
await once(server,'listening')
Object.assign(globalThis,{
 WebSocket,window:{setTimeout},location:new URL('http://127.0.0.1:'+server.address().port)
})
const rooms=[]
let joined,haveSnapshot=false,lastSnap=0,snapshotCount=0,maxBytes=0,localTicks=0,rejoins=0,unexpectedClose=0
const s=initial()
const hostAvatar={...spawn,slot:0,walk:false,sprint:false,tool:'',eye:1.65,yaw:0,pitch:0}
const guestAvatar={...hostAvatar,slot:1,x:spawn.x+1.25}
const isPair=()=>pairedGameplay(true,0,lead?.slot,joined)
async function until(check,label){
 for(let i=0;i<200;i++){
  if(check())return
  await delay(12)
 }
 assert.fail('Timed out: '+label)
}
const full=()=>({kind:'sync',avatars:[hostAvatar,guestAvatar],state:s})
const lead=new Room('lan','',{
 ready(){},
 join(id){joined=id;lead.send(full(),id);lastSnap=performance.now()},
 left(){joined=undefined},
 data(id,packet){if(id===1&&packet.kind==='move')assert.equal(packet.avatar.slot,1)},
 end(){unexpectedClose++}
})
rooms.push(lead)
async function openGuest(){
 haveSnapshot=false
 const room=new Room('lan',lead.code,{
  ready(){},join(){},left(){},
  data(id,packet){
   if(id!==0||packet.kind!=='sync'||!packet.state)return
   haveSnapshot=true;snapshotCount++
   const bytes=Buffer.byteLength(JSON.stringify(packet))
   if(bytes>maxBytes)maxBytes=bytes
  },
  end(){unexpectedClose++}
 })
 rooms.push(room)
 await until(()=>room.slot===1&&isPair()&&haveSnapshot,'two healthy seats')
 return room
}
try{
 await until(()=>lead.slot===0,'leading seat')
 let guest=await openGuest()
 let last=performance.now(),from=last
 let nextDrop=from+Math.max(8000,duration/3)
 while(performance.now()-from<duration){
  await delay(65)
  const now=performance.now()
  if(now>=nextDrop){
   guest.close()
   await until(()=>!isPair(),'guest leaves')
   const time=s.minutes
   await delay(550)
   assert.equal(s.minutes,time)
   guest=await openGuest()
   rejoins++
   nextDrop=now+Math.max(8000,duration/3)
   last=performance.now()
   continue
  }
  assert(isPair())
  tick(s,Math.min(.13,(now-last)/1000),hostAvatar,-1,true)
  localTicks++
  last=now
  guest.send({kind:'move',avatar:guestAvatar})
  if(now-lastSnap>=650){lead.send(full(),1);lastSnap=now}
 }
 assert.equal(unexpectedClose,0)
 assert(rejoins>=1&&snapshotCount>=8&&localTicks>=100)
 assert(maxBytes>0&&maxBytes<128*1024)
 console.log(JSON.stringify({durationMs:duration,snapshotCount,maxBytes,localTicks,rejoins,unexpectedClose}))
}finally{
 for(const room of rooms)room.close()
 await new Promise(resolve=>server.close(resolve))
}
