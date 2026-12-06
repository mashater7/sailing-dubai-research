// Emil Kowalski: immediate feedback, purposeful short motion, no keyboard delays.
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const running=new Set();const closing=new WeakMap();const closingDialogs=new Set();let input='pointer';let ready=false;
const ease='cubic-bezier(.23,1,.32,1)';
function play(node,frames,options={}){const a=node.animate(frames,{duration:220,easing:ease,...options});running.add(a);a.finished.then(()=>running.delete(a),()=>running.delete(a));return a;}
export function closeDialog(dialog,{instant=false}={}){
 if(!dialog.open)return;
 if(instant||reduced.matches||input==='keyboard'){closing.get(dialog)?.cancel();dialog.close();return;}
 if(closing.has(dialog))return;
 const style=getComputedStyle(dialog);const a=play(dialog,[{opacity:style.opacity,transform:style.transform},{opacity:0,transform:'translateY(6px) scale(.985)'}],{duration:160,fill:'forwards'});closing.set(dialog,a);closingDialogs.add(dialog);
 a.finished.then(()=>{if(closing.get(dialog)===a&&dialog.open)dialog.close();},()=>{}).finally(()=>{if(closing.get(dialog)===a)closing.delete(dialog);closingDialogs.delete(dialog);a.cancel();});
}
export function initMotion(){
 if(ready)return;ready=true;document.documentElement.dataset.input=input;
 const settle=()=>{for(const dialog of closingDialogs){if(dialog.open)dialog.close();closing.get(dialog)?.cancel();}closingDialogs.clear();for(const a of running)a.cancel();running.clear();};
 document.addEventListener('keydown',()=>{input='keyboard';document.documentElement.dataset.input=input;settle();},true);
 document.addEventListener('pointerdown',()=>{input='pointer';document.documentElement.dataset.input=input;},true);
 reduced.addEventListener('change',e=>{if(e.matches)settle();});
 if(!reduced.matches){const hero=[...document.querySelectorAll('.variant-title .title-line,.variant-letter-outline .title-line,.air-title .title-line,.air-outline .title-line')];if(!hero.length)hero.push(...document.querySelectorAll('.hero-copy > .eyebrow,.hero-copy > h1,.hero-copy > .hero-intro,.hero-copy > .hero-actions'));
  const lines=document.querySelector('.variant-title,.air-title')?.querySelectorAll('.title-line').length||0;hero.forEach((el,i)=>{const end=getComputedStyle(el).transform;play(el,[{opacity:0,transform:`translateY(16px) ${end==='none'?'':end}`},{opacity:1,transform:end}],{duration:460,delay:(lines?i%lines:i)*45});});
  const observer=new IntersectionObserver(entries=>{for(const {target,isIntersecting} of entries){if(!isIntersecting)continue;observer.unobserve(target);if(input==='keyboard'||reduced.matches)continue;play(target,[{opacity:.2,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:360});}},{threshold:.08});
  document.querySelectorAll('.section,.booking-section').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight)observer.observe(el);});
 }
 const dialog=document.querySelector('.lightbox');if(dialog){new MutationObserver(()=>{if(!dialog.open){closing.get(dialog)?.cancel();closing.delete(dialog);return;}if(input==='pointer'&&!reduced.matches)play(dialog,[{opacity:0,transform:'translateY(8px) scale(.98)'},{opacity:1,transform:'none'}]);}).observe(dialog,{attributes:true,attributeFilter:['open']});}
}
