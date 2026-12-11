const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.main-nav');
if(toggle&&nav){
 const mobile=matchMedia('(max-width:1024px)'),background=[...document.querySelectorAll('body>main,body>footer')];
 const originalInert=new Map(background.map(el=>[el,el.inert]));
 const close=(focus=false)=>{
  nav.removeAttribute('data-open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Меню');document.documentElement.removeAttribute('data-menu-open');
  background.forEach(el=>el.inert=originalInert.get(el));if(focus)toggle.focus({preventScroll:true});
 };
 toggle.addEventListener('click',()=>{
  if(toggle.getAttribute('aria-expanded')==='true'){close(true);return;}
  if(!mobile.matches)return;
  nav.setAttribute('data-open','');toggle.setAttribute('aria-expanded','true');toggle.setAttribute('aria-label','Закрыть меню');document.documentElement.setAttribute('data-menu-open','');background.forEach(el=>el.inert=true);
  nav.querySelector('a')?.focus({preventScroll:true});
 });
 nav.addEventListener('click',e=>{if(e.target.closest('a'))close();});
 document.addEventListener('keydown',e=>{
  if(toggle.getAttribute('aria-expanded')!=='true')return;
  if(e.key==='Escape'){e.preventDefault();close(true);return;}
  if(e.key!=='Tab')return;
  const controls=[...document.querySelectorAll('.site-header a,.site-header button')].filter(el=>el.getClientRects().length&&!el.disabled);
  const first=controls[0],last=controls.at(-1);
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
  else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
 });
 mobile.addEventListener('change',()=>close());
 document.documentElement.setAttribute('data-nav-enhanced','');
}
