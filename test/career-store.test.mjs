import assert from 'node:assert/strict'
import test from 'node:test'
import {LAN_SAVE,TEAM_SAVE_V1,SOLO_SAVE_V1,hasCareerBytes,readCareer,writeCareer} from '../src/career-store.ts'
import {initial} from '../src/sim.ts'

function makeCareer(){
 return {s:initial(),p:{slot:0,x:0,z:0,walk:false,sprint:false,tool:'',eye:1.6,yaw:0,pitch:0}}
}
test('legacy saves can be read and copied without touching either original slot',()=>{
 const old=makeCareer()
 delete old.s.service
 const original=JSON.stringify(old)
 const bytes=new Map([[TEAM_SAVE_V1,original],[SOLO_SAVE_V1,original]])
 const writes=[]
 const storage={
  getItem:key=>bytes.get(key)??null,
  setItem(key,value){writes.push(key);bytes.set(key,value)}
 }
 assert.equal(hasCareerBytes(storage),false)
 const copy=readCareer(storage,TEAM_SAVE_V1)
 assert.ok(copy?.s.service)
 assert.deepEqual(writes,[])
 writeCareer(storage,copy)
 assert.deepEqual(writes,[LAN_SAVE])
 assert.equal(bytes.get(TEAM_SAVE_V1),original)
 assert.equal(bytes.get(SOLO_SAVE_V1),original)
 assert.deepEqual(readCareer(storage),copy)
})
test('unreadable current data still counts as a slot and is never reset on read',()=>{
 const data='{partial data'
 const storage={getItem:()=>data,setItem(){throw Error('must not write')}}
 assert.equal(hasCareerBytes(storage),true)
 assert.equal(readCareer(storage),undefined)
 assert.equal(storage.getItem(LAN_SAVE),data)
})
