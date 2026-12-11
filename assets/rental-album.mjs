/* Native scrolling supplies touch momentum, reversible motion and a usable no-JS rail. */
for (const section of document.querySelectorAll('[data-rental-stories]')) {
 const rail=section.querySelector('[data-story-rail]');
 const stories=[...rail.querySelectorAll('[data-story-index]')];
 const links=[...section.querySelectorAll('[data-story-link]')];
 const prev=section.querySelector('[data-story-prev]');
 const next=section.querySelector('[data-story-next]');
 const position=section.querySelector('[data-story-position]');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let target=0, requested=false, settleTimer, drag=null, suppressClick=false;
 const clamp=index=>Math.max(0,Math.min(stories.length-1,index));
 const points=()=>stories.map(item=>item.offsetLeft-stories[0].offsetLeft);
 const nearest=()=>points().reduce((best,point,index,all)=>Math.abs(point-rail.scrollLeft)<Math.abs(all[best]-rail.scrollLeft)?index:best,0);
 function indicate(index){
  links.forEach((link,i)=>i===index?link.setAttribute('aria-current','true'):link.removeAttribute('aria-current'));
  prev.disabled=index===0;
  next.disabled=index===stories.length-1;
  position.textContent=`${String(index+1).padStart(2,'0')} / ${String(stories.length).padStart(2,'0')}`;
 }
 function go(index,instant=false){
  target=clamp(index);
  requested=true;
  indicate(target);
  rail.scrollTo({left:points()[target],behavior:instant||reduced.matches?'instant':'smooth'});
 }
 function settle(){
  clearTimeout(settleTimer);
  if(drag)return;
  target=nearest();
  requested=false;
  indicate(target);
 }
 section.querySelector('.rental-story-controls').hidden=false;
 section.dataset.enhanced='';
 links.forEach((link,index)=>link.addEventListener('click',event=>{event.preventDefault();go(index);}));
 prev.addEventListener('click',()=>go(target-1));
 next.addEventListener('click',()=>go(target+1));
 rail.addEventListener('scroll',()=>{
  if(!requested&&!drag){target=nearest();indicate(target);}
  clearTimeout(settleTimer);
  settleTimer=setTimeout(settle,160);
 },{passive:true});
 rail.addEventListener('scrollend',settle);
 rail.addEventListener('keydown',event=>{
  if(event.target!==rail)return;
  const index=event.key==='ArrowRight'?target+1:event.key==='ArrowLeft'?target-1:event.key==='Home'?0:event.key==='End'?stories.length-1:null;
  if(index!==null){event.preventDefault();go(index,true);}
 });
 // Touch and trackpads keep the browser's own inertia. Mouse drag tracks the hand 1:1.
 rail.addEventListener('pointerdown',event=>{
  if(event.target.closest('.rental-memory-gallery'))return;
  if(event.pointerType!=='mouse'||event.button!==0)return;
  rail.scrollTo({left:rail.scrollLeft,behavior:'instant'});
  requested=false;
  target=nearest();
  clearTimeout(settleTimer);
  drag={id:event.pointerId,x:event.clientX,left:rail.scrollLeft,moved:false};
 });
 rail.addEventListener('pointermove',event=>{
  if(!drag||event.pointerId!==drag.id)return;
  const distance=event.clientX-drag.x;
  if(!drag.moved&&Math.abs(distance)<6)return;
  if(!drag.moved){drag.moved=true;rail.dataset.dragging='';rail.setPointerCapture(event.pointerId);}
  event.preventDefault();
  rail.scrollLeft=drag.left-distance;
 });
 function endDrag(event){
  if(!drag||event.pointerId!==drag.id)return;
  const moved=drag.moved;
  const index=nearest();
  drag=null;
  delete rail.dataset.dragging;
  if(rail.hasPointerCapture(event.pointerId))rail.releasePointerCapture(event.pointerId);
  if(moved){suppressClick=true;go(index);setTimeout(()=>{suppressClick=false;},0);}
 }
 rail.addEventListener('pointerup',endDrag);
 rail.addEventListener('pointercancel',endDrag);
 rail.addEventListener('lostpointercapture',endDrag);
 rail.addEventListener('pointerleave',event=>{if(drag&&!drag.moved)drag=null;});
 rail.addEventListener('dragstart',event=>event.preventDefault());
 rail.addEventListener('click',event=>{
  if(suppressClick){event.preventDefault();event.stopImmediatePropagation();}
 },true);
 // Resize retains the chosen story instead of leaving a half-aligned photograph.
 let width=rail.clientWidth;
 new ResizeObserver(()=>{
  if(width===rail.clientWidth)return;
  width=rail.clientWidth;
  go(target,true);
 }).observe(rail);
 indicate(0);
}

// Each occasion has its own photo collection; the outer rail still chooses occasions.
for(const card of document.querySelectorAll('.rental-memory[data-gallery]')){
 const photos=card.querySelector('[data-memory-photo-rail]'),items=[...photos.children],prev=card.querySelector('[data-memory-photo-prev]'),next=card.querySelector('[data-memory-photo-next]'),count=card.querySelector('[data-memory-photo-count]'),reduced=matchMedia('(prefers-reduced-motion:reduce)');
 let selected=0,drag=null,suppressUntil=0,requested=false,timer;
 const nearest=()=>Math.max(0,Math.min(items.length-1,Math.round(photos.scrollLeft/photos.clientWidth)));
 const indicate=()=>{prev.disabled=selected===0;next.disabled=selected===items.length-1;count.textContent=(selected+1)+' / '+items.length;};
 function go(index,instant=false){selected=Math.max(0,Math.min(items.length-1,index));requested=true;indicate();photos.scrollTo({left:selected*photos.clientWidth,behavior:instant||reduced.matches?'instant':'smooth'});}
 function settle(){clearTimeout(timer);if(drag)return;selected=nearest();requested=false;indicate();}
 prev.addEventListener('click',event=>go(selected-1,event.detail===0));next.addEventListener('click',event=>go(selected+1,event.detail===0));
 photos.addEventListener('scroll',()=>{if(!requested&&!drag){selected=nearest();indicate();}clearTimeout(timer);timer=setTimeout(settle,160);},{passive:true});photos.addEventListener('scrollend',settle);
 photos.addEventListener('keydown',event=>{if(event.altKey||event.ctrlKey||event.metaKey)return;const index=event.key==='ArrowRight'?selected+1:event.key==='ArrowLeft'?selected-1:event.key==='Home'?0:event.key==='End'?items.length-1:null;if(index!==null){event.preventDefault();event.stopPropagation();go(index,true);}});
 photos.addEventListener('pointerdown',event=>{if(event.pointerType!=='mouse'||event.button!==0)return;photos.scrollTo({left:photos.scrollLeft,behavior:'instant'});requested=false;selected=nearest();clearTimeout(timer);drag={id:event.pointerId,x:event.clientX,left:photos.scrollLeft,moved:false};});
 photos.addEventListener('pointermove',event=>{if(!drag||event.pointerId!==drag.id)return;const delta=event.clientX-drag.x;if(!drag.moved&&Math.abs(delta)<6)return;if(!drag.moved){drag.moved=true;photos.dataset.photoDragging='';photos.setPointerCapture(event.pointerId);}event.preventDefault();photos.scrollLeft=drag.left-delta;});
 function end(event){if(!drag||event.pointerId!==drag.id)return;const moved=drag.moved,index=nearest();drag=null;delete photos.dataset.photoDragging;if(photos.hasPointerCapture(event.pointerId))photos.releasePointerCapture(event.pointerId);if(moved){suppressUntil=performance.now()+500;go(index);}}
 photos.addEventListener('pointerup',end);photos.addEventListener('pointercancel',end);photos.addEventListener('lostpointercapture',end);photos.addEventListener('pointerleave',()=>{if(drag&&!drag.moved)drag=null;});photos.addEventListener('dragstart',event=>event.preventDefault());
 photos.addEventListener('click',event=>{if(performance.now()<suppressUntil){event.preventDefault();event.stopImmediatePropagation();}},true);
 let width=photos.clientWidth;new ResizeObserver(()=>{if(width===photos.clientWidth)return;width=photos.clientWidth;go(selected,true);}).observe(photos);indicate();
}
