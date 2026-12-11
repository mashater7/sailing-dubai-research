import {initFleetSelector} from './fleet-selector.mjs?v=20261207-choice';
import {initFleetGalleries} from './fleet-gallery.mjs?v=20261207-scroll';
import {initProgrammePicker} from './programme-picker.mjs?v=20261206-options';
import {initMotion} from './interface-motion.mjs?v=20261207-scroll';
import {initMediaGalleries} from './media-gallery.mjs?v=e9e28f28e3bb';
import {validateEnquiry,buildTelegramUrl,moscowToday} from './enquiry.mjs?v=20261209-booking';
import {initEditorial} from './editorial.mjs?v=20261207-layout';
import {initScrollCollections} from './scroll-collections.mjs?v=20261210-shared-hero';
initProgrammePicker();
const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.main-nav');
const closeMenu=()=>{nav?.removeAttribute('data-open');toggle?.setAttribute('aria-expanded','false');};
toggle?.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));nav.toggleAttribute('data-open',open);});
nav?.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&toggle?.getAttribute('aria-expanded')==='true'){closeMenu();toggle.focus();}});
document.addEventListener('click',e=>{if(!e.target.closest('.site-header'))closeMenu();});
matchMedia('(min-width:1025px)').addEventListener('change',e=>{if(e.matches)closeMenu();});
document.querySelectorAll('[data-open-booking]').forEach(a=>a.addEventListener('click',()=>{const url=new URL(a.href,location.href);if(url.pathname!==location.pathname||url.origin!==location.origin)return;const target=document.getElementById(decodeURIComponent(url.hash.slice(1)));if(target?.tagName==='DETAILS')target.open=true;}));
document.querySelectorAll('.enquiry-form').forEach(form=>{
 if(form.hasAttribute('data-simple-enquiry')){
  const errorBox=form.querySelector('.form-error');
  form.addEventListener('input',()=>{errorBox.textContent='';for(const input of form.querySelectorAll('[aria-invalid]'))input.removeAttribute('aria-invalid');});
  form.addEventListener('submit',event=>{
   event.preventDefault();const data=Object.fromEntries(new FormData(form));const errors=validateEnquiry(data);
   if(!String(data.name||'').trim())errors.unshift({field:'name',message:'Укажите имя.'});
   if(errors.length){errorBox.textContent=errors.map(e=>e.message).join(' ');for(const error of errors)form.elements.namedItem(error.field)?.setAttribute('aria-invalid','true');form.elements.namedItem(errors[0].field)?.focus();return;}
   window.open(buildTelegramUrl(data),'_blank','noopener,noreferrer');
  });
  form.querySelector('[type=submit]').disabled=false;return;
 }
 const date=form.elements.namedItem('date');if(date)date.min=moscowToday();
 form.addEventListener('input',()=>{form.querySelector('.enquiry-result').hidden=true;form.querySelector('.form-error').textContent='';for(const input of form.querySelectorAll('[aria-invalid]'))input.removeAttribute('aria-invalid');});
 form.addEventListener('submit',event=>{
  event.preventDefault();const data=Object.fromEntries(new FormData(form));const errorBox=form.querySelector('.form-error');const errors=validateEnquiry(data,{maxGuests:Number(form.dataset.maxGuests)||99});
  if(errors.length){errorBox.textContent=errors.map(e=>e.message).join(' ');for(const e of errors)form.elements.namedItem(e.field)?.setAttribute('aria-invalid','true');const firstInvalid=form.elements.namedItem(errors[0].field);const extra=firstInvalid?.closest('.editorial-booking-extra');if(extra)extra.open=true;firstInvalid?.focus();return;}
  errorBox.textContent='';const href=buildTelegramUrl(data);const result=form.querySelector('.enquiry-result');result.hidden=false;const message=new URL(href).searchParams.get('text');result.querySelector('pre').textContent=message;result.querySelector('[data-telegram]').href=href;result.querySelector('[role=status]').textContent='Сообщение готово. Откройте чат и отправьте его менеджеру в Telegram.';result.querySelector('[data-telegram]').focus();
 });
 form.querySelector('.copy-message').addEventListener('click',async()=>{const status=form.querySelector('.enquiry-result [role=status]');try{await navigator.clipboard.writeText(form.querySelector('pre').textContent);status.textContent='Текст скопирован. Отправьте его менеджеру @vlasovsail.';}catch{status.textContent='Выделите и скопируйте текст сообщения ниже.';}});
 // Native form submission remains disabled until our preventDefault handler is ready.
 form.querySelector('[type=submit]').disabled=false;
});
const filters=document.querySelectorAll('[data-filter]');filters.forEach(button=>button.addEventListener('click',()=>{filters.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));let count=0;document.querySelectorAll('[data-boat-type]').forEach(card=>{card.hidden=button.dataset.filter!=='all'&&card.dataset.boatType!==button.dataset.filter;if(!card.hidden)count++;});document.querySelector('[data-filter-status]').textContent=`Показано карточек: ${count}.`;}));
initMotion();
initFleetGalleries();
initMediaGalleries();
initEditorial();
initScrollCollections();
initFleetSelector();
