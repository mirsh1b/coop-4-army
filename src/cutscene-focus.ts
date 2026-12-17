const captionSelector='[data-scene-caption]'
const tabStops=captionSelector+',button:not(:disabled)'

export function trapCutsceneTab(root:HTMLElement,event:KeyboardEvent){
 const stops=[...root.querySelectorAll<HTMLElement>(tabStops)]
 if(!stops.length){event.preventDefault();return}
 const first=stops[0],last=stops.at(-1)!
 const active=root.ownerDocument.activeElement
 if(!stops.some(stop=>stop===active)||(event.shiftKey?active===first:active===last)){
  event.preventDefault()
  // Let native focus bring the wrapped-to stop into the same, outer scroll area.
  ;(event.shiftKey?last:first).focus()
 }
}

export function focusCutsceneSkip(root:HTMLElement){
 root.querySelector<HTMLButtonElement>('[data-scene-action="decline"],[data-scene-action="skip"]:not(:disabled)')?.focus()
}

export function revealCutsceneCaption(content:HTMLElement){
 if(!(content.scrollHeight>content.clientHeight))return
 content.querySelector<HTMLElement>(captionSelector)?.scrollIntoView({block:'start',inline:'nearest',behavior:'instant'})
}
