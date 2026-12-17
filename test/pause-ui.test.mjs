import {test} from 'node:test'
import assert from 'node:assert/strict'
import {pauseMarkup,focusPauseDialog,wrapPauseTab} from '../src/pause-ui.ts'

test('solo pauses while co-op warns that the world continues',()=>{
 const solo=pauseMarkup(false,true)
 const coop=pauseMarkup(true,true,'ABC2345')
 assert.match(solo,/<h2>Пауза<\/h2>/)
 assert.match(solo,/Игра на паузе/)
 assert.doesNotMatch(solo,/Мир продолжает жить/)
 assert.match(coop,/<h2>Меню<\/h2>/)
 assert.match(coop,/Мир продолжает жить/)
 assert.match(coop,/ABC2345/)
})

test('the pause menu offers an explicit fallback and keeps keyboard hints in drag mode',()=>{
 assert.match(pauseMarkup(false,true),/data-a="drag"/)
 const drag=pauseMarkup(false,false)
 assert.doesNotMatch(drag,/data-a="drag"/)
 assert.match(drag,/удерживайте кнопку мыши или используйте стрелки/)
})

test('the pause sheet identifies the dialog and focuses the requested button',()=>{
 const title={}
 const attrs={}
 let focused=0
 const button={focus(){focused++}}
 const dialog={
  querySelector(selector){return {'h2':title,'#pause-status':{},'[data-a="close"]:not(.exit)':button}[selector]},
  setAttribute(name,val){attrs[name]=val},
 }
 focusPauseDialog({querySelector:()=>dialog},'close')
 assert.deepEqual(attrs,{
  role:'dialog','aria-modal':'true','aria-labelledby':title.id,'aria-describedby':'pause-status',
 })
 assert.equal(focused,1)
})

test('Tab wraps at both dialog boundaries without intercepting intermediate navigation',()=>{
 const first={focus(){doc.activeElement=first}}
 const last={focus(){doc.activeElement=last}}
 const middle={},doc={activeElement:last}
 const screen={querySelectorAll:()=>[first,middle,last],ownerDocument:doc,contains:()=>true}
 let prevented=0
 const event={shiftKey:false,preventDefault(){prevented++}}
 wrapPauseTab(screen,event)
 assert.equal(doc.activeElement,first)
 event.shiftKey=true
 wrapPauseTab(screen,event)
 assert.equal(doc.activeElement,last)
 doc.activeElement=middle
 wrapPauseTab(screen,event)
 assert.equal(doc.activeElement,middle)
 assert.equal(prevented,2)
})
