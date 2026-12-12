document.querySelectorAll('a[href^="#"]').forEach(a=>a.dataset.previewHash=a.getAttribute('href'));
function select(style,update=false){
 const chosen=style==='wabi'?'wabi':'editorial';
 document.documentElement.dataset.stylePreview=chosen;
 document.querySelectorAll('[data-style]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.style===chosen)));
 if(update){const url=new URL(location.href);url.searchParams.set('variant',chosen);url.hash='';history.pushState({},'',url);window.scrollTo({top:0,behavior:'instant'});document.querySelector('#style-preview-status').textContent=chosen==='wabi'?'Ваби-саби':'Editorial';}
 document.querySelectorAll('[data-preview-hash]').forEach(a=>{const url=new URL(location.href);url.hash=a.dataset.previewHash;a.href=url.href;});
}
select(new URLSearchParams(location.search).get('variant'));
// The original site's content and working controls remain in place.
const spread=document.querySelector('#choose');
if(spread){spread.querySelectorAll('[data-scroll-stage],[data-scroll-viewport],[data-scroll-track],[data-scroll-intro],[data-scroll-item]').forEach(el=>{for(const a of [...el.attributes])if(a.name.startsWith('data-scroll-'))el.removeAttribute(a.name);});}
// Scroll collections enhancement is disabled for this static editorial spread only.
for(const button of document.querySelectorAll('[data-style]'))button.addEventListener('click',()=>select(button.dataset.style,true));
window.addEventListener('popstate',()=>select(new URLSearchParams(location.search).get('variant')));
