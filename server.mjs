import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {extname,resolve,sep} from 'node:path'
import {fileURLToPath,pathToFileURL} from 'node:url'
import {isIP} from 'node:net'
import {networkInterfaces} from 'node:os'
import {WebSocketServer,WebSocket} from 'ws'

const root=fileURLToPath(new URL('./dist/',import.meta.url))
export const lanVersion=3
export const roomSeats=2
const roomCode=/^[A-HJ-NP-Z2-9]{7}$/
const types={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.woff2':'font/woff2','.woff':'font/woff','.glb':'model/gltf-binary','.txt':'text/plain; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.mp3':'audio/mpeg','.wav':'audio/wav','.ogg':'audio/ogg'}
export function lanPolicy(host=''){
 const sameSocket=/^[a-z0-9.-]+(?::[0-9]{1,5})?$/i.test(host)
  ?' ws://'+host+' wss://'+host:''
 return [
  "default-src 'self'",
  "connect-src 'self'"+sameSocket,
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "media-src 'self' blob:",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'none'",
  "frame-ancestors 'none'"
 ].join('; ')
}
export function createGameServer({launcherId,allowRemote}={}){
 const rooms=new Map()
 let nextPeer=0
 const server=createServer(async(req,res)=>{
  if(allowRemote&&!allowRemote(req.socket.remoteAddress)){res.writeHead(403).end();return}
  res.setHeader('X-Content-Type-Options','nosniff')
  res.setHeader('Referrer-Policy','no-referrer')
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405).end();return}
  try{
   let path=decodeURIComponent(new URL(req.url,'http://localhost').pathname)
   if(path==='/vch404-launcher'){
    if(req.method!=='HEAD'||!launcherId||req.headers['x-vch404-instance']!==launcherId){
     res.writeHead(404).end();return
    }
    res.writeHead(204,{'x-vch404-instance':launcherId,'Cache-Control':'no-store'}).end();return
   }
   if(path==='/lan.json'){
    res.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'})
    res.end(req.method==='HEAD'?undefined:JSON.stringify({version:lanVersion,players:roomSeats}));return
   }
   if(path==='/')path='/index.html'
   if(path==='/index.html')res.setHeader('Content-Security-Policy',lanPolicy(req.headers.host))
   const file=resolve(root,'.'+path)
   const type=types[extname(file)]
   if(!type||!file.startsWith(root)||path.includes('\\')||path.includes(':')||path.includes('..'+sep))throw Error()
   const data=await readFile(file)
   res.writeHead(200,{'Content-Type':type,'Cache-Control':'no-cache'})
   res.end(req.method==='HEAD'?undefined:data)
  }catch{res.writeHead(404).end('Not found')}
 })
 const sockets=new WebSocketServer({noServer:true,maxPayload:256*1024})
 const heartbeat=setInterval(()=>{
  for(const ws of sockets.clients){
   if(ws.readyState!==WebSocket.OPEN)continue
   if(!ws.alive){ws.terminate();continue}
   ws.alive=false;ws.ping()
  }
 },9000)
 heartbeat.unref()
 server.on('close',()=>{clearInterval(heartbeat);sockets.close()})
 server.on('upgrade',(req,socket,head)=>{
  try{
   if(allowRemote&&!allowRemote(req.socket.remoteAddress))throw Error()
   if(req.headers.origin&&new URL(req.headers.origin).host!==req.headers.host)throw Error()
   if(req.url!=='/room')throw Error()
   sockets.handleUpgrade(req,socket,head,ws=>sockets.emit('connection',ws))
  }catch{socket.destroy()}
 })
 const post=(ws,payload)=>{if(ws?.readyState===WebSocket.OPEN&&ws.bufferedAmount<512*1024)ws.send(JSON.stringify(payload))}
 sockets.on('connection',ws=>{
  let room,code,id,assignedPeer
  ws.alive=true;ws.on('pong',()=>{ws.alive=true})
  const watchdog=setTimeout(()=>{if(!room)ws.close(4003,'timeout')},9000)
  let windowStart=Date.now(),count=0
  ws.on('error',()=>ws.terminate())
  ws.on('message',wire=>{
   try{
    if(Date.now()-windowStart>1000){windowStart=Date.now();count=0}
    if(++count>130)throw Error()
    const msg=JSON.parse(wire.toString())
    if(!room){
     if(msg?.version!==lanVersion){ws.close(4006,'version');return}
     if(typeof msg.code!=='string'||!roomCode.test(msg.code)||typeof msg.host!=='boolean')throw Error()
     code=msg.code
     if(msg.host){
      if(rooms.has(code))return ws.close(4001,'busy')
      rooms.set(code,{clients:new Map(),peer:undefined})
     }
     const next=rooms.get(code)
     if(!next)return ws.close(4002,'missing')
     if(next.clients.size>=roomSeats)return ws.close(4004,'full')
     room=next;id=msg.host?0:1
     if(id===1)assignedPeer=room.peer=++nextPeer
     room.clients.set(id,ws);clearTimeout(watchdog)
     post(ws,id===0?{slot:id}:{slot:id,peer:assignedPeer})
     if(id===1)post(room.clients.get(0),{join:id,peer:assignedPeer})
    }else{
     // A guest vacancy can be filled while the host's older packets are still in flight.
     // Relay only envelopes stamped for the currently attached peer, in either direction.
     if(!room.peer||msg?.peer!==room.peer||!msg.data||typeof msg.data!=='object')return
     if(room.clients.get(id)!==ws)return
     if(id===0){
      if(!msg.to||msg.to===1)post(room.clients.get(1),{from:0,peer:room.peer,data:msg.data})
     }else{
      if(wire.length>8192)throw Error()
      post(room.clients.get(0),{from:1,peer:room.peer,data:msg.data})
     }
    }
   }catch{ws.close(4003,'bad message')}
  })
  ws.on('close',()=>{
   clearTimeout(watchdog)
   if(!room||room.clients.get(id)!==ws)return
   room.clients.delete(id)
   if(id===0){
    if(rooms.get(code)===room)rooms.delete(code)
    for(const guest of room.clients.values())guest.close(4005,'end')
   }else{
    room.peer=undefined
    post(room.clients.get(0),{left:id,peer:assignedPeer})
   }
  })
 })
 return server
}
/** An interface listing is just a hint; the OS still validates every listen address. */
export function localIPv4Adapters(query=networkInterfaces){
 try{
  return Object.entries(query()).flatMap(([name,items])=>
   (items||[]).filter(item=>item.family==='IPv4'&&!item.internal).map(({address})=>({name,address})))
 }catch{return undefined}
}

export function startGameServer(bind=process.env.HOST||'127.0.0.1',port=Number(process.env.PORT||4040)){
 if(isIP(bind)!==4||bind==='0.0.0.0')throw new Error('Укажите конкретный IPv4 из Radmin VPN или 127.0.0.1 для проверки на одном ПК.')
 if(!Number.isInteger(port)||port<0||port>65535)throw new Error('PORT должен быть целым числом от 0 до 65535.')
 const unavailable='Такого IPv4 на этом компьютере нет. Откройте Radmin VPN на ПК ведущего и скопируйте его собственный адрес.'
 const adapters=bind==='127.0.0.1'?undefined:localIPv4Adapters()
 if(adapters&&!adapters.some(item=>item.address===bind))throw new Error(unavailable)
 const server=createGameServer()
 server.once('error',error=>{
  const message=error.code==='EADDRINUSE'?'Порт уже занят. Закройте второй экземпляр или выберите другой PORT.'
   :error.code==='EADDRNOTAVAIL'?unavailable:error.message
  console.error('Не удалось открыть игру: '+message)
  process.exitCode=1
 })
 server.listen(port,bind,()=>{
  const address='http://'+bind+':'+server.address().port+'/'
  console.log('В/Ч 404 • '+address)
  console.log(bind==='127.0.0.1'
   ?'Режим проверки на одном ПК. Чтобы играть по Radmin VPN, перезапустите и укажите IPv4 ведущего.'
   :'Откройте этот адрес на обоих ПК в одной сети Radmin VPN. Оставьте это окно открытым.')
 })
 return server
}

if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
 try{startGameServer()}catch(error){console.error(error.message);process.exitCode=1}
}
