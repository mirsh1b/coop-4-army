import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {focusCutsceneSkip,revealCutsceneCaption,trapCutsceneTab} from '../src/cutscene-focus.ts'
import {cutscenes,shotCamera} from '../src/cutscene-content.ts'

test('caption is a tab stop and wrapping lets focus scroll it or its controls into view',()=>{
 const doc={activeElement:null}
 const option=(name)=>({name,focus(...args){assert.equal(args.length,0);doc.activeElement=this}})
 const caption=option('caption'),firstButton=option('first'),lastButton=option('last')
 const stops=[caption,firstButton,lastButton]
 const root={ownerDocument:doc,querySelectorAll(selector){
  assert.match(selector,/\[data-scene-caption\]/)
  assert.match(selector,/button:not\(:disabled\)/)
  return stops
 }}
 let prevented=0
 const key=shiftKey=>({shiftKey,preventDefault(){prevented++}})
 doc.activeElement=lastButton;trapCutsceneTab(root,key(false))
 assert.equal(doc.activeElement,caption)
 doc.activeElement=caption;trapCutsceneTab(root,key(true))
 assert.equal(doc.activeElement,lastButton)
 doc.activeElement=firstButton;trapCutsceneTab(root,key(false))
 assert.equal(doc.activeElement,firstButton,'normal intermediate Tab is left to the browser')
 assert.equal(prevented,2)
})

test('Escape moves focus to the available skip or decline control without submitting it',()=>{
 let focused=0
 focusCutsceneSkip({querySelector(selector){
  assert.match(selector,/data-scene-action="decline"/)
  assert.match(selector,/data-scene-action="skip"\]:not\(:disabled\)/)
  return {focus(...args){assert.equal(args.length,0);focused++}}
 }})
 assert.equal(focused,1)
 focusCutsceneSkip({querySelector:()=>null})
 assert.equal(focused,1,'nothing is submitted when no eligible control remains')
})

test('in a short window a fresh caption scrolls into view without animation or nested clipping',()=>{
 const called=[]
 const content={clientHeight:240,scrollHeight:374,querySelector(selector){
  assert.equal(selector,'[data-scene-caption]')
  return {scrollIntoView(options){called.push(options)}}
 }}
 revealCutsceneCaption(content)
 assert.deepEqual(called,[{block:'start',inline:'nearest',behavior:'instant'}])
 content.scrollHeight=240
 revealCutsceneCaption(content)
 assert.equal(called.length,1,'ordinary-height view stays still')
 const css=readFileSync(new URL('../src/cutscene.css',import.meta.url),'utf8')
 const captionRules=[...css.matchAll(/#cutscene \.cutscene-caption\s*\{([^}]*)\}/g)]
 assert(captionRules.length)
 for(const match of captionRules){
  assert.doesNotMatch(match[1],/max-height|overflow\s*:/,'caption must not be a second scroll pane')
 }
 assert.match(css,/\.cutscene-content\{[^}]*overflow:auto;/)
 const view=readFileSync(new URL('../src/cutscene-view.ts',import.meta.url),'utf8')
 assert.match(view,/class="cutscene-caption" data-scene-caption tabindex="0"/)
 assert.match(view,/key==='Tab'\)\{trapCutsceneTab/)
 assert.match(view,/code==='Escape'\)\{\s+event.preventDefault\(\)\s+focusCutsceneSkip\(this.root\)/)
})

test('reduced-motion already freezes the camera and actor throughout each take',()=>{
 for(const scene of Object.values(cutscenes)){
  for(const beat of [...scene.beats,...scene.outcomes]){
   for(const ratio of [.1,.45,.9,1]){
    assert.deepEqual(shotCamera(beat.shot,0,true,beat.line,beat.ms),shotCamera(beat.shot,ratio,true,beat.line,beat.ms))
   }
  }
 }
})
