import {validateEnquiry,buildTelegramUrl,moscowToday} from './enquiry.mjs';
const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.main-nav');
const closeMenu=()=>{nav?.removeAttribute('data-open');toggle?.setAttribute('aria-expanded','false');};
toggle?.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));nav.toggleAttribute('data-open',open);});
nav?.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&toggle?.getAttribute('aria-expanded')==='true'){closeMenu();toggle.focus();}});
document.addEventListener('click',e=>{if(!e.target.closest('.site-header'))closeMenu();});
matchMedia('(min-width:1025px)').addEventListener('change',e=>{if(e.matches)closeMenu();});
document.querySelectorAll('[data-open-booking]').forEach(a=>a.addEventListener('click',()=>{const target=document.querySelector(a.getAttribute('href'));if(target?.tagName==='DETAILS')target.open=true;}));
document.querySelectorAll('.enquiry-form').forEach(form=>{
 const date=form.elements.namedItem('date');if(date)date.min=moscowToday();
 form.addEventListener('input',()=>{form.querySelector('.enquiry-result').hidden=true;form.querySelector('.form-error').textContent='';for(const input of form.querySelectorAll('[aria-invalid]'))input.removeAttribute('aria-invalid');});
 form.addEventListener('submit',event=>{
  event.preventDefault();const data=Object.fromEntries(new FormData(form));const errorBox=form.querySelector('.form-error');const errors=validateEnquiry(data,{maxGuests:Number(form.dataset.maxGuests)||99});
  if(errors.length){errorBox.textContent=errors.map(e=>e.message).join(' ');for(const e of errors)form.elements.namedItem(e.field)?.setAttribute('aria-invalid','true');form.elements.namedItem(errors[0].field)?.focus();return;}
  errorBox.textContent='';const href=buildTelegramUrl(data);const result=form.querySelector('.enquiry-result');result.hidden=false;const message=new URL(href).searchParams.get('text');result.querySelector('pre').textContent=message;result.querySelector('[data-telegram]').href=href;result.querySelector('[role=status]').textContent='Сообщение готово. Откройте чат и отправьте его менеджеру в Telegram.';result.querySelector('[data-telegram]').focus();
 });
 form.querySelector('.copy-message').addEventListener('click',async()=>{const status=form.querySelector('.enquiry-result [role=status]');try{await navigator.clipboard.writeText(form.querySelector('pre').textContent);status.textContent='Текст скопирован. Отправьте его менеджеру @vlasovsail.';}catch{status.textContent='Выделите и скопируйте текст сообщения ниже.';}});
 // Native form submission remains disabled until our preventDefault handler is ready.
 form.querySelector('[type=submit]').disabled=false;
});
const filters=document.querySelectorAll('[data-filter]');filters.forEach(button=>button.addEventListener('click',()=>{filters.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));let count=0;document.querySelectorAll('[data-boat-type]').forEach(card=>{card.hidden=button.dataset.filter!=='all'&&card.dataset.boatType!==button.dataset.filter;if(!card.hidden)count++;});document.querySelector('[data-filter-status]').textContent=`Показано карточек: ${count}.`;}));
const dialog=document.querySelector('.lightbox');
if(dialog){let images=[],index=0,origin=null;const render=()=>{const a=images[index];dialog.querySelector('img').src=a.href;dialog.querySelector('img').alt=a.querySelector('img')?.alt||'Фотография с прогулки';dialog.querySelector('.lightbox-count').textContent=`${index+1} / ${images.length}`;};
 document.querySelectorAll('[data-gallery]').forEach(gallery=>gallery.addEventListener('click',event=>{const a=event.target.closest('a[data-photo]');if(!a)return;event.preventDefault();images=[...gallery.querySelectorAll('a[data-photo]')];index=images.indexOf(a);origin=a;render();dialog.showModal();}));
 const step=n=>{index=(index+n+images.length)%images.length;render();};dialog.querySelector('[data-prev]').addEventListener('click',()=>step(-1));dialog.querySelector('[data-next]').addEventListener('click',()=>step(1));dialog.querySelector('.lightbox-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();step(-1);}if(e.key==='ArrowRight'){e.preventDefault();step(1);}});dialog.addEventListener('close',()=>origin?.focus());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
}
