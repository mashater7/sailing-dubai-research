import {initVisibleFormFocus} from './form-visibility.mjs?v=20261212';
initVisibleFormFocus();
// The indicator follows actual aria-pressed state, including keyboard and resize.
// Sliding behavior adapted to native filter buttons from 21st Sliding Tabs:
// https://21st.dev/@shadcnstore/components/motion-sliding-tabs
document.body.setAttribute('data-fleet-enhanced','');
document.querySelectorAll('.filter-bar').forEach(bar=>{
 const buttons=[...bar.querySelectorAll('button[data-filter]')];if(!buttons.length)return;
 const indicator=document.createElement('span');indicator.className='filter-indicator';indicator.setAttribute('aria-hidden','true');bar.prepend(indicator);bar.dataset.slidingFilter='';
 let resizeFrame;
 const sync=()=>{
  const active=buttons.find(b=>b.getAttribute('aria-pressed')==='true')||buttons[0];
  bar.style.setProperty('--filter-left',`${active.offsetLeft}px`);bar.style.setProperty('--filter-width',`${active.offsetWidth}px`);
 };
 buttons.forEach((button,i)=>button.addEventListener('keydown',event=>{
  const target=event.key==='Home'?0:event.key==='End'?buttons.length-1:event.key==='ArrowRight'?(i+1)%buttons.length:event.key==='ArrowLeft'?(i-1+buttons.length)%buttons.length:null;
  if(target===null)return;event.preventDefault();buttons[target].focus();buttons[target].click();
 }));
 new MutationObserver(sync).observe(bar,{subtree:true,attributes:true,attributeFilter:['aria-pressed']});
 new ResizeObserver(()=>{bar.dataset.filterResizing='';sync();cancelAnimationFrame(resizeFrame);resizeFrame=requestAnimationFrame(()=>delete bar.dataset.filterResizing);}).observe(bar);
 sync();requestAnimationFrame(()=>{sync();bar.dataset.filterReady='';});
 document.fonts.ready.then(sync);
});

// Fit the active photo's native ratio, including portrait family photographs.
// The build supplies the first ratio before paint; no crop or matte is needed.
document.querySelectorAll('[data-boat-gallery]').forEach(gallery=>{
 const frames=[...gallery.querySelectorAll('.catalog-frame')];
 const sync=()=>{
  const frame=frames.find(f=>f.getAttribute('tabindex')==='0')||frames[0],img=frame?.querySelector('img');
  const width=Number(img?.getAttribute('width')),height=Number(img?.getAttribute('height'));
  if(width>0&&height>0)gallery.style.setProperty('--boat-ratio',`${width}/${height}`);
 };
 new MutationObserver(sync).observe(gallery,{subtree:true,attributes:true,attributeFilter:['tabindex']});sync();
});

// A portrait elsewhere in the rail must not leave blank space below this boat.
document.querySelectorAll('[data-fleet-panels]').forEach(rail=>{
 const cards=[...rail.querySelectorAll('.catalog-card')],desktop=matchMedia('(min-width:1101px)');let scheduled=false;
 const measure=()=>{
  scheduled=false;if(desktop.matches){rail.style.removeProperty('height');return;}
  const bounds=rail.getBoundingClientRect();let height=0;
  for(const card of cards){const box=card.getBoundingClientRect();if(box.right>bounds.left+1&&box.left<bounds.right-1)height=Math.max(height,box.height);}
  const style=getComputedStyle(rail);const total=Math.ceil(height+parseFloat(style.paddingTop||0)+parseFloat(style.paddingBottom||0));
  if(height&&rail.style.height!==`${total}px`)rail.style.height=`${total}px`;
 };
 const schedule=()=>{if(!scheduled){scheduled=true;requestAnimationFrame(measure);}};
 const resize=new ResizeObserver(schedule);cards.forEach(card=>resize.observe(card));rail.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);desktop.addEventListener('change',schedule);schedule();
});
