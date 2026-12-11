// Thumbnails select the existing carousel; without JS they open the real photo.
document.querySelectorAll('.fleet-page .catalog-card').forEach(card=>{
 const frames=[...card.querySelectorAll('[data-boat-photos] [data-photo]')];
 const thumbs=[...card.querySelectorAll('[data-fleet-thumb]')];
 const current=()=>Math.max(0,frames.findIndex(frame=>frame.tabIndex===0));
 const sync=()=>thumbs.forEach((thumb,i)=>{if(i===current())thumb.setAttribute('aria-current','true');else thumb.removeAttribute('aria-current');});
 thumbs.forEach((thumb,target)=>thumb.addEventListener('click',event=>{
  if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  const previous=card.querySelector('[data-boat-prev]'),next=card.querySelector('[data-boat-next]');
  if(!previous||!next||!frames.some(frame=>frame.hasAttribute('tabindex')))return;
  event.preventDefault();let index=current();
  while(index!==target){(index<target?next:previous).click();index+=index<target?1:-1;}
  sync();
 }));
 card.querySelectorAll('[data-boat-prev],[data-boat-next]').forEach(button=>button.addEventListener('click',()=>queueMicrotask(sync)));
 new MutationObserver(sync).observe(card.querySelector('[data-boat-gallery]'),{subtree:true,attributes:true,attributeFilter:['tabindex']});
 queueMicrotask(sync);
});
