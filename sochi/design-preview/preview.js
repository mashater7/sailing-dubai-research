const variants=['editorial','wabi'];
function select(style,update=false){
  const chosen=variants.includes(style)?style:'editorial';
  document.documentElement.dataset.variant=chosen;
  document.querySelectorAll('.variant').forEach(el=>el.hidden=el.id!==chosen);
  document.querySelectorAll('[data-style]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.style===chosen)));
  document.querySelectorAll('[data-section]').forEach(el=>el.href=`#${chosen==='wabi'?'w':'e'}-${el.dataset.section}`);
  document.title=`${chosen==='wabi'?'Ваби-саби':'Editorial'} — VLASOVSAIL`;
  if(update){const url=new URL(location.href);url.searchParams.set('variant',chosen);url.hash='';history.pushState({},'',url);window.scrollTo({top:0,behavior:'instant'});document.querySelector('#style-status').textContent=`Стиль: ${chosen==='wabi'?'Ваби-саби':'Editorial'}`;}
}
document.querySelectorAll('[data-style]').forEach(el=>el.addEventListener('click',()=>select(el.dataset.style,true)));
window.addEventListener('popstate',()=>select(new URLSearchParams(location.search).get('variant')));
document.addEventListener('keydown',event=>{if(!['ArrowLeft','ArrowRight'].includes(event.key)||event.altKey||event.ctrlKey||event.metaKey||event.shiftKey||event.target.closest('input,textarea,select,[contenteditable="true"]'))return;event.preventDefault();const next=document.documentElement.dataset.variant==='editorial'?'wabi':'editorial';select(next,true);document.querySelector(`[data-style="${next}"]`).focus({preventScroll:true});});
select(new URLSearchParams(location.search).get('variant'));
