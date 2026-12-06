const reduce=matchMedia('(prefers-reduced-motion:reduce)');
let editorialReady=false;

// A once-only editorial cadence. Native styles always remain the resting state.
function initEditorialReveals(){
 if(reduce.matches||document.documentElement.dataset.input==='keyboard'||!('IntersectionObserver' in window)||!Element.prototype.animate)return;
 const targets=[...document.querySelectorAll('.editorial-experiences-intro h2,.family-title,.family-portrait img,.editorial-booking h2')];
 if(!targets.length)return;
 const pending=new Set(targets),running=new Set();
 let stopped=false;
 const release=()=>{
  document.removeEventListener('keydown',stop,true);
  window.removeEventListener('pagehide',stop);
  reduce.removeEventListener('change',onPreference);
 };
 const finish=()=>{if(!pending.size&&!running.size){observer.disconnect();release();}};
 function stop(){
  if(stopped)return;stopped=true;observer.disconnect();pending.clear();
  for(const animation of running)animation.cancel();
  running.clear();release();
 }
 function onPreference(event){if(event.matches)stop();}
 const observer=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
   if(stopped||!isIntersecting||!pending.has(target))continue;
   observer.unobserve(target);pending.delete(target);
   if(reduce.matches||document.documentElement.dataset.input==='keyboard'){stop();return;}
   const style=getComputedStyle(target),image=target.tagName==='IMG';
   const frames=image?
    [{clipPath:'inset(0 0 80% 0)'},{clipPath:style.clipPath==='none'?'inset(0 0 0 0)':style.clipPath}]:
    [{opacity:.3,transform:`translateY(24px)${style.transform==='none'?'':` ${style.transform}`}`},{opacity:style.opacity,transform:style.transform}];
   const animation=target.animate(frames,{duration:image?680:560,easing:'cubic-bezier(.16,1,.3,1)'});
   running.add(animation);
   const settle=()=>{running.delete(animation);finish();};
   animation.finished.then(settle,settle);
  }
  finish();
 },{threshold:.12});
 document.addEventListener('keydown',stop,true);
 window.addEventListener('pagehide',stop);
 reduce.addEventListener('change',onPreference);
 targets.forEach(target=>observer.observe(target));
}

export function initEditorial(){
 if(editorialReady)return;editorialReady=true;
 document.querySelectorAll('[data-editorial-section]').forEach(section=>{
  const rail=section.querySelector('[data-editorial-rail]'),cards=[...rail?.querySelectorAll('.editorial-service')||[]];
  if(!rail||!cards.length)return;
  const previous=section.querySelector('[data-editorial-prev]'),next=section.querySelector('[data-editorial-next]'),status=section.querySelector('[data-editorial-status]');
  let scheduled=false;
  function update(){scheduled=false;previous.disabled=rail.scrollLeft<2;next.disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-2;const left=rail.getBoundingClientRect().left;let index=0,distance=Infinity;cards.forEach((card,i)=>{const d=Math.abs(card.getBoundingClientRect().left-left);if(d<distance){distance=d;index=i}});status.textContent=`${index+1} / ${cards.length}`;}
  function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(update)}}
  function move(direction,keyboard){const stride=cards.length>1?cards[1].offsetLeft-cards[0].offsetLeft:cards[0].clientWidth;rail.scrollBy({left:direction*stride,behavior:keyboard||reduce.matches?'instant':'smooth'});}
  previous.addEventListener('click',e=>move(-1,e.detail===0));next.addEventListener('click',e=>move(1,e.detail===0));rail.addEventListener('scroll',schedule,{passive:true});rail.addEventListener('keydown',e=>{if(e.target===rail&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();move(e.key==='ArrowLeft'?-1:1,true)}});new ResizeObserver(schedule).observe(rail);update();
 });
 document.querySelectorAll('[data-reserve-product]').forEach(link=>link.addEventListener('click',()=>{const details=document.querySelector('#reserve-form'),select=details?.querySelector('select[name="product"]');if(details){details.open=true;if(select&&[...select.options].some(option=>option.value===link.dataset.reserveProduct)){select.value=link.dataset.reserveProduct;select.dispatchEvent(new Event('input',{bubbles:true}))}}}));
 document.querySelectorAll('.editorial-booking-details').forEach(details=>{
  if(location.hash==='#'+details.id)details.open=true;
  details.addEventListener('toggle',()=>{if(!details.open||reduce.matches||document.documentElement.dataset.input==='keyboard')return;details.querySelector('form')?.animate([{opacity:.35,transform:'translateY(10px)'},{opacity:1,transform:'none'}],{duration:260,easing:'cubic-bezier(.23,1,.32,1)'});});
 });
 initEditorialReveals();
}
