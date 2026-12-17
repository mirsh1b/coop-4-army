// Optional QA: actual browser entry controllers + real LAN Room; DOM, GPU, and audio are stand-ins.
import assert from 'node:assert/strict'
import {fork} from 'node:child_process'
import {once} from 'node:events'
import {registerHooks} from 'node:module'
import {resolve} from 'node:path'
import {fileURLToPath,pathToFileURL} from 'node:url'
import {setTimeout as delay} from 'node:timers/promises'

const here=fileURLToPath(import.meta.url)
const root=fileURLToPath(new URL('../',import.meta.url))
const game=name=>import(pathToFileURL(resolve(root,'src',name)).href)

async function runClient(role,address){
 const fake=source=>({url:'data:text/javascript,'+encodeURIComponent(source),shortCircuit:true})
 registerHooks({resolve(spec,context,next){
  if(spec.endsWith('.css'))return fake('export {}')
  if(context.parentURL?.endsWith('/src/main.ts')&&spec==='./render.ts'){
   return fake('export const createRenderer=()=>({});export class View{resize(){} draw(_t,_dt,s){globalThis.probeSerial=s.serial} screen(){return {seen:false,x:0,y:0}}}')
  }
  if(context.parentURL?.endsWith('/src/main.ts')&&spec==='./models.ts')return fake('export const loadModels=async()=>{}')
  if(context.parentURL?.endsWith('/src/main.ts')&&spec==='./cutscene-view.ts'){
   return fake("export class CutsceneOverlay{constructor(input,exit){globalThis.probeOverlayInput=input;globalThis.probeOverlayExit=exit} show(scene){globalThis.probeOverlay=scene} end(){globalThis.probeOverlay=null} camera(){} handleKey(){}}")
  }
  return next(spec,context)
 }})
 const fixed=new Map(),parts=new Map()
 const media=()=>({matches:false,addEventListener(){},removeEventListener(){}})
 const brush=new Proxy({},{get:(target,key)=>target[key]??(()=>{})})
 let document,focused=null
 class Surface{
  constructor(id='',dataset={}){
   this.id=id;this.dataset=dataset;this.attrs=new Map();this.listeners=new Map()
   this.hidden=false;this.inert=false;this.disabled=false;this.checked=false
   this.width=id==='chart'?1100:270;this.height=id==='chart'?850:270
   this.textContent='';this._html='';this.style={};this.children=[];this.value=''
   this.classList={add(){},remove(){}};this.isConnected=true
  }
  addEventListener(type,fn){if(!this.listeners.has(type))this.listeners.set(type,[]);this.listeners.get(type).push(fn)}
  fire(type,details={}){for(const fn of this.listeners.get(type)??[])fn({target:this,preventDefault(){},stopPropagation(){},...details})}
  dispatchEvent(event){for(const fn of this.listeners.get(event.type)??[])fn(event);return true}
  set innerHTML(html){
   this._html=html
   if(this.id!=='screen'&&this.id!=='hud')return
   const owned=new Map()
   for(const tag of html.matchAll(/<([a-z][\w-]*)\b[^>]*\bid="([^"]+)"[^>]*>/gi)){
    const [,name,id]=tag
    const node=name==='input'?new Input(id):name==='button'?new Button(id):new Surface(id)
    node.value=tag[0].match(/\bvalue="([^"]*)"/)?.[1]??''
    owned.set(id,node)
   }
   parts.set(this.id,owned)
  }
  get innerHTML(){return this._html}
  insertAdjacentHTML(where,html){assert.equal(where,'beforeend');this.innerHTML+=html}
  get ownerDocument(){return document}
  getContext(){return brush}
  setAttribute(key,v){this.attrs.set(key,String(v))}
  getAttribute(key){return this.attrs.get(key)??null}
  hasAttribute(key){return this.attrs.has(key)}
  removeAttribute(key){this.attrs.delete(key)}
  focus(){focused=this}
  closest(){return this.dataset.a?this:null}
  contains(node){return node===this||[...(parts.get(this.id)?.values()??[])].includes(node)||this.children.includes(node)}
  querySelector(selector){return selector.startsWith('#')?parts.get(this.id)?.get(selector.slice(1))??null:null}
  querySelectorAll(selector){
   if(selector.startsWith('[data-a^='))return [...this._html.matchAll(/data-a="(chartdoor-[a-z]+)"/g)].map(m=>new Button('',{a:m[1]}))
   if(selector.includes('button'))return [...this._html.matchAll(/<button[^>]*data-a="([^"]+)"/g)].map(m=>new Button('',{a:m[1]}))
   return []
  }
  matches(query){return this instanceof Button&&query.includes('button')}
  append(child){this.children.push(child);child.owner=this}
  get childElementCount(){return this.children.length}
  get firstElementChild(){return this.children[0]}
  remove(){if(this.owner)this.owner.children=this.owner.children.filter(e=>e!==this)}
 }
 class Button extends Surface{}
 class Input extends Surface{}
 class Select extends Surface{}
 class DocumentSurface extends Surface{
  getElementById(id){for(const owned of parts.values())if(owned.has(id))return owned.get(id);return fixed.get(id)??null}
  get activeElement(){return focused}
  querySelector(selector){return selector.startsWith('#')?this.getElementById(selector.slice(1)):null}
  hasFocus(){return true}
  createElement(){return new Surface()}
 }
 for(const id of ['screen','hud','world','notices','loading'])fixed.set(id,new Surface(id))
 document=new DocumentSurface()
 const window=new Surface(),memory=new Map([['404-mute','yes'],['404-pointer-lock','off'],['404-voice-prefs',JSON.stringify({enabled:false,volume:0})]])
 document.fonts={load:async()=>{}}
 document.documentElement={dataset:{}}
 Object.assign(window,{matchMedia:media,setTimeout,clearTimeout})
 let frameFn,clock=10000
 const nativeFetch=globalThis.fetch
 Object.assign(globalThis,{
  document,window,location:new URL(address),innerWidth:1280,innerHeight:900,
  history:{replaceState(_state,_title,path){globalThis.location=new URL(path,address)}},
  HTMLElement:Surface,HTMLButtonElement:Button,HTMLInputElement:Input,HTMLSelectElement:Select,
  requestAnimationFrame:fn=>{frameFn=fn;return 1},
  fetch:(url,init)=>nativeFetch(new URL(url,address),init),
  localStorage:{getItem:key=>memory.get(key)??null,setItem:(key,value)=>memory.set(key,String(value))},
 })
 Object.defineProperty(globalThis,'performance',{value:{now:()=>clock},configurable:true})
 const {readCareer,writeCareer}=await game('career-store.ts')
 const {initial,cur}=await game('sim.ts')
 const {dist,line,route,spawn}=await game('map.ts')
 const {cutsceneFrame}=await game('cutscene.ts')
 if(role==='host'){
  const s=initial(),goal=s.soldiers[Number(cur(s).target)]
  const point=route(spawn,goal).at(-1)
  assert(point&&dist(point,goal)<=2.57&&line(point,goal,s.rank),'opening NPC has a reachable approach')
  writeCareer(localStorage,{s,p:{...point,slot:0,x:point.x,z:point.z,yaw:0,pitch:0,walk:false,sprint:false,eye:1.689,tool:''}})
 }
 await game('main.ts')
 const screen=document.getElementById('screen')
 const handlers={
  snap(){
   const scene=globalThis.probeOverlay
   return {
    lan:/Сервер LAN готов/.test(screen.innerHTML),
    waiting:/Нужен ещё 1 игрок/.test(screen.innerHTML),
    hostLeft:/Ведущий вышел из игры/.test(screen.innerHTML),
    invite:document.getElementById('invite-code')?.value,
    joining:document.getElementById('code')?.value,
    world:!document.getElementById('hud').hidden&&!screen.innerHTML,
    ballot:/data-a="shared:[^"]+:\d"/.test(screen.innerHTML),
    settled:/Общее решение/.test(screen.innerHTML),
    saved:readCareer(localStorage)?.s.serial,
    drawn:globalThis.probeSerial,
    scene:scene?{id:scene.id,phase:scene.phase,step:scene.step,ready:scene.ready,votes:scene.vote?.votes,
     resolution:scene.resolution,duration:cutsceneFrame(scene)?.ms}:null,
   }
  },
  click(action){screen.fire('click',{target:new Button('',{a:action})})},
  key(code){window.fire('keydown',{code,repeat:false,target:document.getElementById('world')})},
  frame(delta=10){clock+=delta;frameFn(clock)},
  scene(kind,choice){const scene=globalThis.probeOverlay;assert.ok(scene);globalThis.probeOverlayInput({kind,id:scene.id,step:scene.step,choice})},
  followInvite(href){globalThis.location=new URL(href,address);window.fire('hashchange')},
  close(){window.fire('pagehide')},
 }
 process.on('message',async ({id,command,args})=>{
  try{const value=await handlers[command](...args);process.send({id,value})}
  catch(error){process.send({id,error:error?.stack||String(error)})}
 })
 process.send({boot:true})
}

async function run(){
 const {createGameServer}=await import('../server.mjs')
 const server=createGameServer()
 server.listen(0,'127.0.0.1')
 await once(server,'listening')
 const address='http://127.0.0.1:'+server.address().port+'/'
 const workers=[]
 async function spawn(role,url){
  const child=fork(here,['client',role,url],{execArgv:['--experimental-strip-types'],stdio:['ignore','inherit','inherit','ipc']})
  workers.push(child)
  let id=0
  const queue=new Map(),boot=Promise.withResolvers()
  child.on('message',message=>{
   if(message.boot){boot.resolve();return}
   const item=queue.get(message.id)
   if(!item)return
   clearTimeout(item.timer);queue.delete(message.id)
   if(message.error)item.reject(Error(message.error));else item.resolve(message.value)
  })
  child.once('error',boot.reject)
  child.once('exit',code=>{
   const error=Error(role+' probe exited ('+code+')')
   boot.reject(error)
   for(const item of queue.values()){clearTimeout(item.timer);item.reject(error)}
   queue.clear()
  })
  const timer=setTimeout(()=>boot.reject(Error(role+' entry failed to boot')),6500)
  try{await boot.promise}finally{clearTimeout(timer)}
  return (command,...args)=>new Promise((resolve,reject)=>{
   const key=++id
   const timer=setTimeout(()=>{queue.delete(key);reject(Error(role+' did not complete '+command))},3500)
   queue.set(key,{resolve,reject,timer});child.send({id:key,command,args})
  })
 }
 async function waitFor(client,condition,label){
  for(let n=0;n<150;n++){
   const snapshot=await client('snap')
   if(condition(snapshot))return snapshot
   await delay(15)
  }
  assert.fail('Timed out waiting for '+label)
 }
 try{
  const host=await spawn('host',address)
  await host('click','coop')
  await waitFor(host,x=>x.lan,'LAN descriptor at the real host entry')
  await host('click','connect-resume')
  const waiting=await waitFor(host,x=>x.waiting&&x.invite,'host invitation')
  await host('key','KeyJ')
  assert((await host('snap')).waiting,'host-only room cannot enter gameplay')
  let guest=await spawn('guest',address+'#lan='+waiting.invite)
  await waitFor(guest,x=>x.lan&&x.joining===waiting.invite,'guest reads invitation in the real entry')
  await guest('click','connect-join')
  await waitFor(host,x=>x.world,'host enters once paired')
  await waitFor(guest,x=>x.world,'guest enters after authoritative sync')
  await host('key','KeyE')
  await waitFor(host,x=>x.ballot,'host opens the first common dialogue')
  await waitFor(guest,x=>x.ballot,'guest gets the same dialogue')
  await host('key','Digit1');await delay(60)
  assert.equal((await host('snap')).saved,0,'one vote did not advance the career')
  assert.equal((await guest('snap')).settled,false)
  await guest('key','Digit1')
  await waitFor(host,x=>x.settled&&x.saved===1,'joint dialogue advances and is saved once')
  await waitFor(guest,x=>x.settled,'guest reads the same resolution')
  await host('key','Enter');await guest('key','Enter')
  await host('frame')
  await waitFor(guest,x=>x.scene?.phase==='ready','first scene is offered by the real entry')
  await host('scene','cutscene-ready')
  await waitFor(guest,x=>x.scene?.phase==='ready'&&x.scene.ready[0],'host readiness alone does not start the scene')
  await guest('scene','cutscene-ready')
  await waitFor(guest,x=>x.scene?.phase==='playing','both start the same scene')
  const id=(await host('snap')).scene.id
  while((await host('snap')).scene?.phase==='playing'){
   const take=(await host('snap')).scene
   await host('frame',take.duration)
   await waitFor(guest,x=>x.scene?.step>take.step,'guest advances to the same take')
  }
  await host('scene','cutscene-choice',0)
  await waitFor(guest,x=>x.scene?.votes?.[0]===0&&x.scene.phase==='choice','one scene vote is not final')
  await guest('scene','cutscene-choice',0)
  const ending=await waitFor(guest,x=>x.scene?.phase==='complete','two votes resolve the scene')
  assert.equal(ending.scene.id,id);assert.equal(ending.scene.resolution,0)
  assert.deepEqual(ending.scene,(await host('snap')).scene)
  await host('frame',ending.scene.duration)
  await waitFor(guest,x=>!x.scene,'joint scene closes')
  await guest('close')
  await waitFor(host,x=>x.waiting,'host waits after a real guest socket closes')
  assert.equal((await host('snap')).saved,1)
  guest=await spawn('guest',address+'#lan='+waiting.invite)
  await waitFor(guest,x=>x.lan&&x.joining===waiting.invite,'rejoining invite remains valid')
  await guest('click','connect-join')
  await waitFor(guest,x=>x.world,'replacement guest receives the career')
  await guest('frame')
  const newcomer=await guest('snap')
  assert.equal(newcomer.drawn,1)
  assert.equal(newcomer.scene,null)
  assert.equal(newcomer.ballot,false)
  const restored=await waitFor(host,x=>x.world,'same career on both sides')
  assert.equal(restored.saved,1)
  assert.equal(restored.scene,null)
  await guest('followInvite',address+'#lan=ABCDEFG')
  assert((await guest('snap')).world,'changing the URL cannot replace an active LAN room')
  await host('key','KeyP')
  assert((await host('snap')).invite,'host can close the active room from its roster')
  await host('click','home')
  await waitFor(guest,x=>x.hostLeft,'host closed the room from its own game screen')
  await host('click','coop')
  await waitFor(host,x=>x.lan,'returning host sees the LAN lobby')
  await host('click','connect-resume')
  const resumed=await waitFor(host,x=>x.waiting&&x.invite,'resume creates a fresh room code')
  assert.notEqual(resumed.invite,waiting.invite)
  await guest('followInvite',address+'#lan='+resumed.invite)
  await waitFor(guest,x=>x.lan&&x.joining===resumed.invite,'new invitation works in the same disconnected tab')
  assert.equal((await guest('snap')).world,false,'a new invite fills the code without silent joining')
  await guest('click','connect-join')
  await waitFor(guest,x=>x.world,'guest joins the resumed room')
  await guest('frame')
  assert.equal((await guest('snap')).drawn,1)
  assert.equal((await host('snap')).saved,1)
  console.log('Actual entry controllers over two real LAN clients: lobby, paired opening, two votes, shared scene, reconnect and same-tab new invite with one saved advancement. DOM, WebGL and audio rendering are mocked.')
 }finally{
  await Promise.all(workers.map(child=>{
   if(child.exitCode!==null||child.signalCode!==null)return
   const exited=once(child,'exit');child.kill();return exited
  }))
  await new Promise(resolve=>server.close(resolve))
 }
}

if(process.argv[2]==='client')await runClient(process.argv[3],process.argv[4])
else await run()
