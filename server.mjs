import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {extname,resolve,sep} from 'node:path'
import {fileURLToPath,pathToFileURL} from 'node:url'
import {networkInterfaces} from 'node:os'
import {WebSocketServer,WebSocket} from 'ws'

const root=fileURLToPath(new URL('./dist/',import.meta.url))
const types={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.woff2':'font/woff2','.woff':'font/woff','.glb':'model/gltf-binary','.txt':'text/plain; charset=utf-8','.svg':'image/svg+xml','.png':'image/png'}
export function createGameServer(){
 const rooms=new Map()
 const server=createServer(async(req,res)=>{
  res.setHeader('X-Content-Type-Options','nosniff')
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405).end();return}
  try{
   let path=decodeURIComponent(new URL(req.url,'http://localhost').pathname)
   if(path==='/lan.json'){
    res.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'})
    res.end(JSON.stringify({version:1}));return
   }
   if(path==='/')path='/index.html'
   const file=resolve(root,'.'+path)
   const type=types[extname(file)]
   if(!type||!file.startsWith(root)||path.includes('\\')||path.includes(':')||path.includes('..'+sep))throw Error()
   const data=await readFile(file)
   res.writeHead(200,{'Content-Type':type,'Cache-Control':'no-cache'})
   res.end(req.method==='HEAD'?undefined:data)
  }catch{res.writeHead(404).end('Not found')}
 })
 const sockets=new WebSocketServer({noServer:true,maxPayload:128*1024})
 server.on('upgrade',(req,socket,head)=>{
  try{
   if(req.headers.origin&&new URL(req.headers.origin).host!==req.headers.host)throw Error()
   if(req.url!=='/room')throw Error()
   sockets.handleUpgrade(req,socket,head,ws=>sockets.emit('connection',ws))
  }catch{socket.destroy()}
 })
 const post=(ws,payload)=>{if(ws?.readyState===WebSocket.OPEN&&ws.bufferedAmount<512*1024)ws.send(JSON.stringify(payload))}
 sockets.on('connection',ws=>{
  let clients,code,id
  const watchdog=setTimeout(()=>{if(!clients)ws.close(4003,'timeout')},9000)
  let windowStart=Date.now(),count=0
  ws.on('error',()=>ws.terminate())
  ws.on('message',wire=>{
   try{
    if(Date.now()-windowStart>1000){windowStart=Date.now();count=0}
    if(++count>130)throw Error()
    const msg=JSON.parse(wire.toString())
    if(!clients){
     if(!/^[A-Z2-9]{7}$/.test(msg.code)||typeof msg.host!=='boolean')throw Error()
     code=msg.code
     if(msg.host){
      if(rooms.has(code))return ws.close(4001,'busy')
      rooms.set(code,new Map())
     }
     const room=rooms.get(code)
     if(!room)return ws.close(4002,'missing')
     if(room.size>=4)return ws.close(4004,'full')
     clients=room;id=0
     while(clients.has(id))id++
     clients.set(id,ws);clearTimeout(watchdog)
     post(ws,{slot:id})
     if(id)post(clients.get(0),{join:id})
    }else if(id===0){
     for(const [slot,guest] of clients)if(slot&&(!msg.to||slot===msg.to))post(guest,{from:0,data:msg.data})
    }else{
     if(wire.length>4096)throw Error()
     post(clients.get(0),{from:id,data:msg.data})
    }
   }catch{ws.close(4003,'bad message')}
  })
  ws.on('close',()=>{
   clearTimeout(watchdog)
   if(!clients)return
   clients.delete(id)
   if(id===0){
    rooms.delete(code)
    for(const guest of clients.values())guest.close(4005,'end')
   }else post(clients.get(0),{left:id})
  })
 })
 return server
}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
 const port=Number(process.env.PORT||4040)
 const bind=process.env.HOST||'127.0.0.1'
 createGameServer().listen(port,bind,()=>{
  console.log('В/Ч 404 • http://127.0.0.1:'+port)
  if(bind==='0.0.0.0'){
   for(const list of Object.values(networkInterfaces()))for(const ip of list)
    if(!ip.internal&&ip.family==='IPv4')console.log('Локальная сеть • http://'+ip.address+':'+port)
  }
 })
}
