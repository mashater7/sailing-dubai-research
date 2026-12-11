// The indicator follows actual aria-pressed state, including keyboard and resize.
// Sliding behavior adapted to native filter buttons from 21st Sliding Tabs:
// https://21st.dev/@shadcnstore/components/motion-sliding-tabs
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
