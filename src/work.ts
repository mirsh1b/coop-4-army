import type {Task} from './content.ts'
import {clamp} from './map.ts'
import {rng} from './art.ts'

export class Sound {
 on=localStorage.getItem('404-mute')!=='yes'
 ctx?:AudioContext
 start(){
  if(!this.on)return
  this.ctx??=new AudioContext()
  if(this.ctx.state==='suspended')void this.ctx.resume()
 }
 noise(type:'step'|'click'|'stamp'|'brush'|'paper'|'water'){
  const c=this.ctx
  if(!this.on||!c)return
  const [cut,dur,level]=({step:[230,.13,.21],click:[1520,.04,.063],stamp:[570,.22,.33],brush:[2100,.077,.044],paper:[2600,.17,.041],water:[1070,.31,.084]})[type]
  const n=c.createBufferSource(),g=c.createGain(),f=c.createBiquadFilter()
  const b=c.createBuffer(1,Math.floor(c.sampleRate*dur),c.sampleRate),a=b.getChannelData(0)
  for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*(1-i/a.length)**1.5
  n.buffer=b;f.type='lowpass';f.frequency.value=cut*(.8+Math.random()*.4)
  g.gain.value=level;n.connect(f).connect(g).connect(c.destination);n.start()
 }
}

export const tip=(t:Task)=>t.kind==='time'?'Нажми пробел или щёлкни, когда метка в зелёной зоне. Нужно 3 попадания.':
 t.kind==='tap'?'Нажимай пробел или щёлкай по крану, чтобы наполнить ведро.':'Зажми левую кнопку и води по тёмным пятнам. Пробел тоже включает инструмент.'
export function minigame(canvas:HTMLCanvasElement,task:Task,audio:Sound,finish:()=>void){
 const c=canvas.getContext('2d')!,kind=task.kind,random=rng(404),potato=task.tool==='Нож'
 let x=300,y=210,down=false,done=false,value=0,aim=.5,mark=.58,pressed=false
 const spots=Array.from({length:96},(_,i)=>{
  const a=i/96*6.28,r=Math.sqrt(random())
  return {x:300+160*Math.cos(a)*r,y:155+(potato?106:82)*Math.sin(a)*r,r:18+random()*15,c:['#62361b','#88572d','#714720','#a6743a'][i%4],on:true}
 })
 function circle(x:number,y:number,w:number,h:number,col:string){
  c.fillStyle=col;c.beginPath();c.ellipse(x,y,w,h,0,0,6.284);c.fill()
 }
 function rect(x:number,y:number,w:number,h:number,col:string){c.fillStyle=col;c.fillRect(x,y,w,h)}
 function update(delta:number){
  value=clamp(value+delta,0,1)
  if(value>.999&&!done){value=1;done=true;setTimeout(finish,260)}
 }
 function rub(){
  if(!(down||pressed)||kind!=='scrub'||done)return
  let dirt=0
  for(const s of spots)if(s.on&&Math.hypot(s.x-x,s.y-y)<48){s.on=false;dirt++}
  if(dirt){audio.noise('brush');update(dirt/91)}
 }
 function press(){
  if(done)return
  if(kind==='tap'){audio.noise('water');update(.125)}
  if(kind==='time'){
   if(Math.abs(aim-mark)<.155){audio.noise('stamp');update(1/3);mark=mark>.5?.26:.73}
   else audio.noise('click')
  }
 }
 function move(e:PointerEvent){
  const r=canvas.getBoundingClientRect()
  x=(e.clientX-r.left)*600/r.width;y=(e.clientY-r.top)*342/r.height;rub()
 }
 canvas.onpointermove=move
 canvas.onpointerdown=e=>{down=true;canvas.setPointerCapture(e.pointerId);move(e);press()}
 canvas.onpointerup=canvas.onpointercancel=()=>{down=false}
 function draw(t:number){
  rect(0,0,600,342,'#9baca0')
  for(let j=0;j<20;j++){rect(66*j,0,2,342,'#c7cdbc');rect(0,j*66,600,2,'#c7cdbc')}
  if(kind==='scrub'){
   if(!potato){
    circle(300,170,248,144,'#606f60');circle(300,154,248,145,'#ebe7cd')
    circle(300,154,203,116,'#96b5af');circle(300,154,184,100,'#bcd6cd')
   }else{circle(300,162,210,137,'#79522f');circle(300,152,209,135,'#f9d782')}
   for(const s of spots)if(s.on&&!done)circle(s.x,s.y,s.r,s.r*.78,s.c)
   c.save();c.translate(x,y);c.rotate(-.74)
   rect(-9,0,18,202,'#70422b')
   if(potato){rect(-19,-77,28,115,'#eeeece');rect(4,-76,5,114,'#a4a59e')}
   else{
    circle(0,0,39,47,'#d7cdb3')
    for(let i=0;i<6;i++)rect(-38,-31+12*i,76,6,'#fff6dd')
    rect(-24,37,48,13,'#b13828')
   }
   c.restore()
  }else if(kind==='tap'){
   rect(218,141,164,135,'#404a48');rect(229,153+111*(1-value),142,111*value,'#65c4db')
   rect(206,134,188,12,'#626d64');rect(145,41,169,29,'#374644')
   rect(285,55,29,30,'#374644');rect(213,1,16,49,'#404740')
   rect(221-53*Math.sin(value*14),15,106*Math.sin(value*14),11,'#aa271e')
   for(let i=0;i<7;i++)circle(298+Math.sin(i+t*17)*3,88+(t*255+19*i)%171*(1-value*.49),5,14,'#7fd8e9')
  }else{
   aim=.5+.46*Math.sin(t*2.85)
   rect(36,103,528,94,'#444931');rect(36+528*(mark-.155),103,528*.31,94,'#89b440')
   rect(29+528*aim,75,14,150,'#ac2218')
  }
  rect(28,298,544,24,'#1c2b21');rect(32,302,536*value,16,'#ffcb59')
  c.fillStyle='#192e1e';c.font='700 20px Oswald';c.fillText(Math.round(value*100)+'%',535,288)
 }
 return {draw,press:(v:boolean)=>{pressed=v;if(v){rub();press()}}}
}
