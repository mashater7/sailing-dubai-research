// Native focus checks viewport bounds but cannot account for an overlaid header.
export function initVisibleFormFocus(){
 let frame;
 const ensureVisible=()=>{
  const input=document.activeElement;
  if(!input?.matches('.photo-enquiry input,.sailing-enquiry input,.direct-enquiry input'))return;
  const box=input.getBoundingClientRect(),header=document.querySelector('.site-header')?.getBoundingClientRect();
  const viewport=window.visualViewport,offset=viewport?.offsetTop||0;
  const top=Math.max(offset,header?.bottom||0)+16,bottom=offset+(viewport?.height||innerHeight)-16;
  if(box.top<top)window.scrollBy({top:box.top-top,behavior:'instant'});
  else if(box.bottom>bottom)window.scrollBy({top:box.bottom-bottom,behavior:'instant'});
 };
 const schedule=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(ensureVisible);};
 document.addEventListener('focusin',schedule);window.visualViewport?.addEventListener('resize',schedule);
}
