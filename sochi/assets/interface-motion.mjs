// Emil: one marketing entrance, short feedback, instant keyboard interactions.
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const ease='cubic-bezier(.23,1,.32,1)';
const running=new Set(),active=new WeakMap(),closing=new WeakMap(),closingDialogs=new Set();
let input='pointer',ready=false;
function cancel(node){active.get(node)?.cancel();}
function play(node,frames,options={}){
  cancel(node);
  const animation=node.animate(frames,{duration:220,easing:ease,fill:'backwards',...options});
  active.set(node,animation);running.add(animation);
  const release=()=>{running.delete(animation);if(active.get(node)===animation)active.delete(node);};
  animation.finished.then(release,release);return animation;
}
function enter(node,{duration=600,delay=0,distance=20}={}){
  const style=getComputedStyle(node),end=style.transform;
  return play(node,[{opacity:0,transform:`translateY(${distance}px)${end==='none'?'':` ${end}`}`},{opacity:style.opacity,transform:end}],{duration,delay});
}
// Viewer API remains stable: keyboard/reduced motion settle a pending close immediately.
export function closeDialog(dialog,{instant=false}={}){
  if(!dialog.open)return;
  if(instant||reduced.matches||input==='keyboard'){
    closing.get(dialog)?.cancel();cancel(dialog);dialog.close();return;
  }
  if(closing.has(dialog))return;
  const style=getComputedStyle(dialog);
  const animation=play(dialog,[{opacity:style.opacity,transform:style.transform},{opacity:0,transform:'translateY(6px) scale(.985)'}],{duration:160,fill:'forwards'});
  closing.set(dialog,animation);closingDialogs.add(dialog);
  const finish=()=>{if(closing.get(dialog)!==animation)return;closing.delete(dialog);closingDialogs.delete(dialog);animation.cancel();};
  animation.finished.then(()=>{if(closing.get(dialog)===animation&&dialog.open)dialog.close();finish();},finish);
}
export function initMotion(){
  if(ready)return;ready=true;document.documentElement.dataset.input=input;
  const mainHero=document.querySelector('.air-copy')?.closest('.air-hero');
  const settleHero=()=>{if(mainHero)document.documentElement.dataset.heroMotion='settled';};
  const heroStillEntering=()=>mainHero?.getAnimations({subtree:true}).some(animation=>
    animation.animationName?.startsWith('sochi-hero-')&&animation.playState!=='finished');
  // CSS already ran at first paint. Observing completion must not replay it.
  if(mainHero){
    if(reduced.matches||!heroStillEntering())settleHero();
    else mainHero.addEventListener('animationend',()=>{if(!heroStillEntering())settleHero();});
  }
  const settle=()=>{
    settleHero();
    for(const dialog of closingDialogs){const animation=closing.get(dialog);closing.delete(dialog);animation?.cancel();if(dialog.open)dialog.close();}
    closingDialogs.clear();for(const animation of running)animation.cancel();running.clear();
    // Also finish CSS control/menu transitions already in flight.
    for(const animation of document.getAnimations())animation.cancel();
  };
  document.addEventListener('keydown',()=>{input='keyboard';document.documentElement.dataset.input=input;settle();},true);
  document.addEventListener('pointerdown',()=>{input='pointer';document.documentElement.dataset.input=input;},true);
  reduced.addEventListener('change',event=>{if(event.matches)settle();});
  if(!reduced.matches&&!mainHero){
    document.querySelectorAll('.hero-copy > .eyebrow,.hero-copy > h1,.hero-copy > .hero-intro,.hero-copy > .hero-actions')
      .forEach((element,i)=>enter(element,{duration:550,delay:i*70,distance:16}));
  }
  const choices=[...document.querySelectorAll('.programme-choice,.programme-option-link,.editorial-service')].filter(element=>!element.closest('[data-scroll-collection]'));
  const observer=new IntersectionObserver(entries=>{
    for(const {target,isIntersecting} of entries){
      if(!isIntersecting)continue;observer.unobserve(target);
      if(input==='keyboard'||reduced.matches)continue;
      enter(target,{duration:400,delay:choices.indexOf(target)*55,distance:18});
    }
  },{threshold:.15});
  choices.forEach(choice=>observer.observe(choice));
  document.querySelectorAll('.catalog-more').forEach(details=>{
    const grid=details.querySelector(':scope > .fleet');if(!grid)return;
    details.addEventListener('toggle',()=>{
      if(!details.open){cancel(grid);return;}
      if(input!=='keyboard'&&!reduced.matches)enter(grid,{duration:220,distance:8});
    });
  });
  const dialog=document.querySelector('.lightbox');
  if(dialog)new MutationObserver(()=>{
    if(!dialog.open){closing.get(dialog)?.cancel();closing.delete(dialog);closingDialogs.delete(dialog);cancel(dialog);return;}
    if(input!=='keyboard'&&!reduced.matches)play(dialog,[{opacity:0,transform:'translateY(8px) scale(.985)'},{opacity:1,transform:'none'}]);
  }).observe(dialog,{attributes:true,attributeFilter:['open']});
}
