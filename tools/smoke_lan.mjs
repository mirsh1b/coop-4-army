// Runs the shipped Windows entry's underlying Node launcher from a clean extraction.
import assert from 'node:assert/strict'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import {readFile,readdir,realpath} from 'node:fs/promises'
import {resolve,sep} from 'node:path'

const root=resolve(process.argv[2]||'.')
const vendor=await realpath(resolve(root,'node_modules/ws/LICENSE'))
assert.equal(vendor,[await realpath(root),'node_modules','ws','LICENSE'].join(sep))
const server=spawn(process.execPath,['host.mjs','127.0.0.1'],{
 cwd:root,env:{...process.env,PORT:'0'},stdio:['ignore','pipe','pipe']
})
const sockets=[]
const exited=once(server,'exit')
const deadline=setTimeout(()=>{server.kill();process.exitCode=1;console.error('LAN smoke timed out')},15000)
try{
 let output=''
 const base=await new Promise((ok,fail)=>{
  server.once('error',fail)
  server.once('exit',code=>fail(Error('Host stopped before ready (exit '+code+')')))
  server.stderr.on('data',bytes=>console.error(String(bytes)))
  server.stdout.on('data',bytes=>{
   output+=String(bytes)
   const m=output.match(/http:\/\/127\.0\.0\.1:(\d+)\//)
   if(m)ok(m[0])
  })
 })
 const load=async path=>{
  const response=await fetch(new URL(path,base),{signal:AbortSignal.timeout(3500)})
  assert.equal(response.status,200,path)
  assert.equal(new URL(response.url).origin,new URL(base).origin)
  return response
 }
 const home=await load('/')
 const policy=home.headers.get('content-security-policy')
 assert.ok(policy?.includes("default-src 'self'"))
 assert.ok(policy?.includes('ws://'+new URL(base).host))
 const doc=await home.text()
 assert.match(doc,/id="startup-recovery"/)
 const entry=doc.match(/<script type="module"[^>]*src="([^"]+)"/)[1]
 await (await load(entry)).arrayBuffer()
 const assetFolder=resolve(root,'dist/assets')
 const assets=await readdir(assetFolder)
 for(const name of assets.filter(name=>/\.(?:js|css|woff2)$/.test(name))){
  const asset=await load('assets/'+name)
  if(name.endsWith('.js')){
   const code=await asset.text()
   assert.ok(!/peerjs|RTCPeerConnection|(^|["'])stun:/i.test(code),'Internet networking was bundled in '+name)
  }else await asset.arrayBuffer()
 }
 const model=Buffer.from(await (await load('/models/garrison.glb')).arrayBuffer())
 assert.equal(model.subarray(0,4).toString('ascii'),'glTF')
 const voices=await readdir(resolve(root,'dist/voices/ru')).catch(()=>[])
 if(voices.length){
  const voiceNames=voices.filter(name=>name.endsWith('.mp3')).sort()
  for(let i=0;i<voiceNames.length;i+=8){
   await Promise.all(voiceNames.slice(i,i+8).map(async name=>{
    const response=await load('voices/ru/'+encodeURIComponent(name))
    assert.match(response.headers.get('content-type'),/^audio\/mpeg/)
    const actual=Buffer.from(await response.arrayBuffer())
    assert.ok(actual.byteLength>50&&actual.equals(await readFile(resolve(root,'dist/voices/ru',name))),name)
   }))
  }
  await (await load('voices/ATTRIBUTION.txt')).text()
  console.log('Audio and attribution available from the LAN server:',voiceNames.length,'clips.')
 }
 const info=await (await load('/lan.json')).json()
 assert.deepEqual(info,{version:3,players:2})
 const wsURL=new URL('/room',base)
 wsURL.protocol='ws:'
 async function join(host){
  const ws=new WebSocket(wsURL);sockets.push(ws)
  const waiting=[],messages=[]
  ws.addEventListener('message',e=>{
   const value=JSON.parse(e.data)
   const next=waiting.shift()
   if(next)next(value);else messages.push(value)
  })
  const closed=new Promise(ok=>ws.addEventListener('close',ok,{once:true}))
  await new Promise((ok,fail)=>{
   ws.addEventListener('open',ok,{once:true})
   ws.addEventListener('error',()=>fail(Error('Could not open LAN WebSocket')),{once:true})
  })
  assert.equal(new URL(ws.url).origin,wsURL.origin)
  ws.send(JSON.stringify({version:info.version,code:'QWERTY9',host}))
  return {ws,closed,next:()=>messages.length?Promise.resolve(messages.shift()):new Promise(ok=>waiting.push(ok))}
 }
 const lead=await join(true), guest=await join(false)
 assert.deepEqual(await lead.next(),{slot:0})
 const first=await guest.next()
 assert.equal(first.slot,1)
 assert.ok(first.peer>0)
 assert.deepEqual(await lead.next(),{join:1,peer:first.peer})
 assert.equal((await (await join(false)).closed).code,4004)
 guest.ws.send(JSON.stringify({to:0,peer:first.peer,data:{kind:'chat',text:'LAN smoke'}}))
 assert.deepEqual(await lead.next(),{from:1,peer:first.peer,data:{kind:'chat',text:'LAN smoke'}})
 lead.ws.send(JSON.stringify({to:1,peer:first.peer,data:{kind:'note',text:'LAN smoke'}}))
 assert.deepEqual(await guest.next(),{from:0,peer:first.peer,data:{kind:'note',text:'LAN smoke'}})
 guest.ws.close()
 assert.deepEqual(await lead.next(),{left:1,peer:first.peer})
 const returning=await join(false)
 const second=await returning.next()
 assert.equal(second.slot,1)
 assert.notEqual(second.peer,first.peer)
 assert.deepEqual(await lead.next(),{join:1,peer:second.peer})
 lead.ws.close()
 assert.equal((await returning.closed).code,4005)
 // Verify extraction carries its own docs and the patch, not a local node_modules symlink.
 assert.ok((await readFile(resolve(root,'README_RU.md'),'utf8')).includes('Radmin VPN'))
 console.log('Extracted host launcher, HTTP assets, CSP, and host/guest/reconnect LAN smoke passed.')
}finally{
 clearTimeout(deadline)
 if(server.exitCode===null)server.kill()
 for(const ws of sockets)if(ws.readyState===WebSocket.OPEN)ws.close()
 await exited
}
