// Interruptible spring photo album. Native DOM, no autoplay, no frame loop at rest.
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const keys=['x','y','rotation','scale','opacity'];
for(const album of document.querySelectorAll('[data-rental-album]')){
 const stage=album.querySelector('.rental-photo-stack'),photos=[...album.querySelectorAll('[data-story-photo]')],panels=[...album.querySelectorAll('[data-story-panel]')],selectors=[...album.querySelectorAll('[data-story-select]')];
 let active=0,raf=0,last=0,revealed=false,drag=null,suppressClickUntil=0;
 const states=photos.map(()=>({current:{x:0,y:0,rotation:0,scale:.98,opacity:1},velocity:Object.fromEntries(keys.map(key=>[key,0])),target:null}));
 const relative=index=>{let n=(index-active+photos.length)%photos.length;if(n>photos.length/2)n-=photos.length;return n;};
 function pose(index){const n=relative(index),spread=stage.clientWidth<450?48:88;if(n===0)return{x:0,y:0,rotation:-3,scale:1,opacity:1};if(n===1)return{x:spread,y:-10,rotation:10,scale:.88,opacity:1};if(n===-1)return{x:-spread,y:14,rotation:-13,scale:.88,opacity:1};return{x:Math.sign(n)*spread*.8,y:20,rotation:n*4,scale:.8,opacity:0};}
 function paint(){states.forEach((state,index)=>{const p=state.current,photo=photos[index];photo.style.transform=`translate(-50%,-50%) translate3d(${p.x.toFixed(3)}px,${p.y.toFixed(3)}px,0) rotate(${p.rotation.toFixed(3)}deg) scale(${p.scale.toFixed(5)})`;photo.style.opacity=Math.max(0,Math.min(1,p.opacity));});}
 function stop(){cancelAnimationFrame(raf);raf=0;last=0;delete album.dataset.moving;}
 function settle(){stop();states.forEach(state=>{state.current={...state.target};keys.forEach(key=>state.velocity[key]=0);});paint();}
 function tick(time){
  const elapsed=last?Math.min((time-last)/1000,.032):1/60;last=time;let moving=false;
  const steps=Math.ceil(elapsed/.008),dt=elapsed/steps;
  states.forEach(state=>{for(let step=0;step<steps;step++)for(const key of keys){state.velocity[key]+=(-260*(state.current[key]-state.target[key])-30*state.velocity[key])*dt;state.current[key]+=state.velocity[key]*dt;}for(const key of keys){const tolerance=['scale','opacity'].includes(key)?0.0005:0.025;if(Math.abs(state.current[key]-state.target[key])>tolerance||Math.abs(state.velocity[key])>tolerance*10)moving=true;}});
  paint();if(moving)raf=requestAnimationFrame(tick);else settle();
 }
 function run(instant=false){if(instant||reduced.matches){settle();return;}if(!raf){album.dataset.moving='';last=0;raf=requestAnimationFrame(tick);}}
 function updateTargets(){states.forEach((state,index)=>{state.target=pose(index);const n=relative(index),front=n===0;photos[index].style.zIndex=front?10:Math.abs(n)===1?5:1;photos[index].toggleAttribute('data-front',front);photos[index].style.pointerEvents=front?'auto':'none';photos[index].setAttribute('aria-hidden',String(!front));photos[index].querySelector('a').tabIndex=front?0:-1;});}
 function select(index,{instant=false,user=true}={}){
  const next=(index+photos.length)%photos.length;if(next===active&&user)return;
  active=next;album.dataset.active=String(active);album.toggleAttribute('data-instant',instant||reduced.matches);
  panels.forEach((panel,i)=>{panel.classList.toggle('is-active',i===active);panel.setAttribute('aria-hidden',String(i!==active));});selectors.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===active)));
  updateTargets();run(instant);
  const nav=album.querySelector('.rental-story-selectors'),button=selectors[active];if(nav.scrollWidth>nav.clientWidth){const offset=button.offsetLeft-nav.offsetLeft-(nav.clientWidth-button.offsetWidth)/2;nav.scrollTo({left:offset,behavior:instant||reduced.matches?'instant':'smooth'});}
 }
 album.dataset.enhanced='';album.dataset.active='0';album.querySelector('.rental-story-selectors').hidden=false;album.querySelector('.rental-album-controls').hidden=false;
 updateTargets();states.forEach((state,index)=>{state.current={...state.target};if(!reduced.matches&&relative(index)!==0)state.current={...state.current,x:0,y:8,rotation:0,scale:.94};});paint();
 const observer=new IntersectionObserver(entries=>{if(entries.some(entry=>entry.isIntersecting)){revealed=true;observer.disconnect();run();}},{threshold:.25});observer.observe(stage);
 selectors.forEach((button,index)=>button.addEventListener('click',event=>select(index,{instant:event.detail===0})));
 album.querySelector('[data-story-prev]').addEventListener('click',event=>select(active-1,{instant:event.detail===0}));album.querySelector('[data-story-next]').addEventListener('click',event=>select(active+1,{instant:event.detail===0}));
 album.addEventListener('keydown',event=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key)||!event.target.closest('.rental-story-selectors,.rental-album-controls'))return;event.preventDefault();select(event.key==='Home'?0:event.key==='End'?photos.length-1:active+(event.key==='ArrowRight'?1:-1),{instant:true});selectors[active].focus({preventScroll:true});});
 stage.addEventListener('dragstart',event=>event.preventDefault());
 stage.addEventListener('pointerdown',event=>{if(event.button!==0||!event.target.closest('[data-front]'))return;drag={id:event.pointerId,startX:event.clientX,startY:event.clientY,x:states[active].current.x,y:states[active].current.y,rotation:states[active].current.rotation,moved:false};});
 stage.addEventListener('pointermove',event=>{if(!drag||drag.id!==event.pointerId)return;const dx=event.clientX-drag.startX,dy=event.clientY-drag.startY;if(!drag.moved){if(Math.abs(dy)>Math.abs(dx)&&Math.abs(dy)>8){drag=null;return;}if(Math.abs(dx)<8)return;drag.moved=true;stop();stage.setPointerCapture(event.pointerId);}const current=states[active].current;current.x=drag.x+dx*.75;current.y=drag.y+Math.abs(dx)*.06;current.rotation=drag.rotation+dx*.045;paint();});
 function finishDrag(event){if(!drag||drag.id!==event.pointerId)return;const previous=drag,dx=event.clientX-previous.startX;drag=null;if(stage.hasPointerCapture(event.pointerId))stage.releasePointerCapture(event.pointerId);if(!previous.moved)return;suppressClickUntil=Date.now()+400;if(event.type!=='pointercancel'&&Math.abs(dx)>Math.min(70,stage.clientWidth*.18))select(active+(dx<0?1:-1));else{updateTargets();run();}}
 stage.addEventListener('pointerup',finishDrag);stage.addEventListener('pointercancel',finishDrag);stage.addEventListener('click',event=>{if(Date.now()<suppressClickUntil){event.preventDefault();event.stopImmediatePropagation();}},true);
 const resize=new ResizeObserver(()=>{updateTargets();if(!drag&&revealed)run();});resize.observe(stage);
 reduced.addEventListener('change',()=>{album.toggleAttribute('data-instant',reduced.matches);updateTargets();run(reduced.matches);});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)settle();});window.addEventListener('pagehide',()=>{stop();observer.disconnect();resize.disconnect();},{once:true});
}
