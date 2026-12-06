const root=document.querySelector('#choose');
if(document.documentElement.classList.contains('variant-embed')&&root){
 const id=location.pathname.split('/').filter(Boolean).at(-1);let scheduled=false;
 const publish=()=>{scheduled=false;parent.postMessage({type:'programme-preview-size',id,width:innerWidth,height:Math.ceil(root.getBoundingClientRect().height)},location.origin);};
 const schedule=()=>{if(!scheduled){scheduled=true;requestAnimationFrame(publish);}};
 window.addEventListener('message',e=>{if(e.origin===location.origin&&e.source===parent&&e.data?.type==='programme-preview-measure')schedule();});new ResizeObserver(schedule).observe(root);document.fonts.ready.then(schedule);window.addEventListener('load',schedule);schedule();
 root.querySelectorAll('a.programme-option-link').forEach(a=>a.target='_top');
}
