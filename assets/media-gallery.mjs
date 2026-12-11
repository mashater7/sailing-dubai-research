import {closeDialog} from './interface-motion.mjs?v=20261207-scroll';
// Shared native viewer for the mixed album and existing yacht photo galleries.
export function initMediaGalleries(){
 // Equal item counts produce very unequal row widths when portrait videos and
 // landscape photos share a mobile rail. Balance their rendered widths instead.
 const mobile=matchMedia('(max-width:760px)');
 document.querySelectorAll('.media-mosaic[data-media-gallery]').forEach(gallery=>{
  const rows=[...gallery.querySelectorAll('.media-row')];if(rows.length!==3)return;
  const original=rows.map(row=>[...row.children]);
  const ordered=original.flat().sort((a,b)=>Number(a.dataset.mediaOrder)-Number(b.dataset.mediaOrder));
  const layout=()=>{
   if(!mobile.matches){original.forEach((items,i)=>rows[i].append(...items));return;}
   const widths=rows.map(()=>0),groups=rows.map(()=>[]);
   const style=getComputedStyle(gallery),height=parseFloat(style.getPropertyValue('--media-row-height'))||190,gap=parseFloat(style.getPropertyValue('--media-gap'))||0;
   for(const item of ordered){const index=widths.indexOf(Math.min(...widths));groups[index].push(item);widths[index]+=height*(parseFloat(item.style.getPropertyValue('--media-width-ratio'))||1)+gap;}
   groups.forEach((items,i)=>rows[i].append(...items));
  };
  layout();mobile.addEventListener('change',layout);
 });
 const dialog=document.querySelector('.lightbox');if(!dialog)return;
 const image=dialog.querySelector('.lightbox-image');
 const video=document.createElement('video');video.className='lightbox-video';video.controls=true;video.playsInline=true;video.hidden=true;video.preload='metadata';dialog.insertBefore(video,dialog.querySelector('.lightbox-controls'));
 const caption=document.createElement('p');caption.className='lightbox-caption';dialog.insertBefore(caption,dialog.querySelector('.lightbox-controls'));
 let items=[],index=0,origin=null;
 const stop=()=>{video.pause();video.removeAttribute('src');video.load();video.hidden=true;};
 const render=()=>{
  stop();const item=items[index];const isVideo=item.dataset.media==='video';
  image.hidden=isVideo;image.removeAttribute('src');caption.textContent=item.dataset.caption||'';
  if(isVideo){video.hidden=false;video.poster=item.querySelector('video')?.poster||'';video.src=item.href;video.play().catch(()=>{});}
  else{image.src=item.href;image.alt=item.querySelector('img')?.alt||'Фотография с прогулки';}
  dialog.querySelector('.lightbox-count').textContent=`${index+1} / ${items.length}`;
 };
 const step=n=>{if(items.length){index=(index+n+items.length)%items.length;render();}};
 document.querySelectorAll('[data-gallery]').forEach(gallery=>gallery.addEventListener('click',event=>{
  const a=event.target.closest('a[data-photo],a[data-media]');if(!a||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
  event.preventDefault();items=[...gallery.querySelectorAll('a[data-photo],a[data-media]')].sort((a,b)=>Number(a.dataset.mediaOrder||0)-Number(b.dataset.mediaOrder||0));index=items.indexOf(a);origin=gallery.dataset.viewerOrigin==='expand'?(gallery.querySelector('[data-boat-expand]')||a):a;delete gallery.dataset.viewerOrigin;dialog.setAttribute('aria-label','Фото и видео с наших прогулок');dialog.showModal();render();updatePreviews();
 }));
 dialog.querySelector('[data-prev]').setAttribute('aria-label','Предыдущий кадр');dialog.querySelector('[data-next]').setAttribute('aria-label','Следующий кадр');
 dialog.querySelector('[data-prev]').addEventListener('click',()=>step(-1));dialog.querySelector('[data-next]').addEventListener('click',()=>step(1));dialog.querySelector('.lightbox-close').addEventListener('click',e=>{video.pause();closeDialog(dialog,{instant:e.detail===0});});
 dialog.addEventListener('keydown',e=>{if(e.target===video)return;if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();step(e.key==='ArrowLeft'?-1:1);}});
 dialog.addEventListener('close',()=>{stop();origin?.focus({preventScroll:true});updatePreviews();});
 dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();});
 let touch=null;image.addEventListener('pointerdown',e=>{touch={x:e.clientX,y:e.clientY};});image.addEventListener('pointerup',e=>{if(touch&&Math.abs(e.clientX-touch.x)>60&&Math.abs(e.clientY-touch.y)<80)step(e.clientX<touch.x?1:-1);touch=null;});
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');const previews=[...document.querySelectorAll('[data-media-gallery] video')];
 const visible=new Set(),nearby=new Set();
 function updatePreviews(){
  const enabled=!reduced.matches&&!document.hidden&&!dialog.open;
  for(const v of previews){
   // Warm the approaching row, but play every visible tile across all rows.
   // A global two-video limit starved later rows of both their src and playback.
   if(enabled&&(nearby.has(v)||visible.has(v))&&!v.getAttribute('src')){v.preload='auto';v.src=v.dataset.previewSrc;v.load();}
   if(enabled&&visible.has(v))v.play().catch(()=>{});else v.pause();
  }
 }
 const observer=new IntersectionObserver(entries=>{for(const {target,isIntersecting} of entries){if(isIntersecting)visible.add(target);else visible.delete(target);}updatePreviews();},{threshold:.25});
 const preloader=new IntersectionObserver(entries=>{for(const {target,isIntersecting} of entries){if(isIntersecting)nearby.add(target);else nearby.delete(target);}updatePreviews();},{rootMargin:'320px 0px',threshold:0});
 previews.forEach(v=>{observer.observe(v);preloader.observe(v);});reduced.addEventListener('change',updatePreviews);document.addEventListener('visibilitychange',updatePreviews);dialog.addEventListener('click',updatePreviews);
 document.querySelectorAll('[data-media-gallery]').forEach(gallery=>{
  const section=gallery.closest('section');const prev=section.querySelector('[data-gallery-prev]');const next=section.querySelector('[data-gallery-next]');if(!prev||!next)return;const state=()=>{prev.disabled=gallery.scrollLeft<2;next.disabled=gallery.scrollLeft+gallery.clientWidth>=gallery.scrollWidth-2;};
  prev.addEventListener('click',()=>gallery.scrollBy({left:-gallery.clientWidth*.75,behavior:reduced.matches||document.documentElement.dataset.input==='keyboard'?'instant':'smooth'}));next.addEventListener('click',()=>gallery.scrollBy({left:gallery.clientWidth*.75,behavior:reduced.matches||document.documentElement.dataset.input==='keyboard'?'instant':'smooth'}));gallery.addEventListener('scroll',state,{passive:true});new ResizeObserver(state).observe(gallery);state();
 });
}
