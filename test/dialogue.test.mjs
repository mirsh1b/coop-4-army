import test from 'node:test'
import assert from 'node:assert/strict'
import {initial} from '../src/sim.ts'
import {conversation,dialogueShortcut} from '../src/talk.ts'

const key=(code,fields={})=>({code,repeat:false,altKey:false,ctrlKey:false,metaKey:false,shiftKey:false,...fields})

test('dialogue numbers dispatch the same actions as the visible choices',()=>{
 const html=conversation(initial(),0,'Вопрос',['Первая','Вторая','Третья'])
 for(const n of [1,2,3]){
  const action=dialogueShortcut('talk',key('Digit'+n))
  assert.equal(action,'say-'+(n-1))
  assert(html.includes('aria-keyshortcuts="'+n+'" data-a="'+action+'"><kbd>'+n+'</kbd>'))
 }
 assert.equal(dialogueShortcut('talk',key('Digit4')),undefined)
 assert.equal(dialogueShortcut('talk',key('Digit1',{ctrlKey:true})),undefined)
 assert.equal(dialogueShortcut('pause',key('Digit1')),undefined)
})

test('a held digit cannot choose or continue the next dialogue panel',()=>{
 assert.equal(dialogueShortcut('talk',key('Digit1')),'say-0')
 for(const mode of ['talk','answer']){
  for(const n of [1,2,3])assert.equal(dialogueShortcut(mode,key('Digit'+n,{repeat:true})),undefined)
 }
 assert.equal(dialogueShortcut('answer',key('Digit2')),undefined)
 assert.equal(dialogueShortcut('answer',key('Digit1')),'close')
 assert.equal(dialogueShortcut('answer',key('Enter')),'close')
})

test('reaction echoes exactly the selected reply, escaping it, then offers continuation',()=>{
 const html=conversation(initial(),0,'Реакция',['Дальше'],{index:2,text:'Ответ <3'})
 assert.match(html,/class="dialogSelection" role="status"><kbd>3<\/kbd><span><b>Ваш ответ<\/b>Ответ &#60;3<\/span>/)
 assert.match(html,/<p>Реакция<\/p>/)
 assert.match(html,/data-a="close"><kbd>1<\/kbd><span>Дальше/)
 assert.doesNotMatch(html,/data-a="say-/)
})
