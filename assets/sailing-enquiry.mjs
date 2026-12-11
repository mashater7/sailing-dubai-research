import {validateEnquiry,buildTelegramUrl} from './enquiry.mjs?v=20261209-booking';

export function initSailingEnquiries(scope=document){
 for(const form of scope.querySelectorAll('.sailing-enquiry-form')){
  if(form.dataset.sailingReady==='true')continue;
  const fields=['name','contact'],feedback=form.querySelector('.sailing-enquiry-feedback'),reopen=form.querySelector('.sailing-enquiry-reopen');
  const errorsFor=data=>{
   const errors=validateEnquiry(data);
   if(!String(data.name||'').trim())errors.unshift({field:'name',message:'Укажите, как к вам обращаться.'});
   return errors;
  };
  const showFieldError=(name,message='')=>{const input=form.elements.namedItem(name),error=form.ownerDocument.getElementById(`${input.id}-error`);error.textContent=message;if(message)input.setAttribute('aria-invalid','true');else input.removeAttribute('aria-invalid');};
  // Inline blur errors must not move the submit button during a press.
  let submitPress=false;
  form.addEventListener('pointerdown',event=>{submitPress=Boolean(event.target.closest('[type="submit"]'));},true);
  form.addEventListener('pointerup',()=>queueMicrotask(()=>{submitPress=false;}));
  form.addEventListener('pointercancel',()=>{submitPress=false;});
  form.addEventListener('input',event=>{reopen.hidden=true;feedback.textContent='';if(fields.includes(event.target.name))showFieldError(event.target.name);});
  for(const name of fields){const input=form.elements.namedItem(name);input.addEventListener('blur',event=>{if(submitPress||event.relatedTarget?.closest('[type="submit"]'))return;const error=errorsFor(Object.fromEntries(new FormData(form))).find(error=>error.field===name);showFieldError(name,error?.message);});}
  form.addEventListener('submit',event=>{
   event.preventDefault();
   const data=Object.fromEntries(new FormData(form)),errors=errorsFor(data);fields.forEach(name=>showFieldError(name));
   if(errors.length){reopen.hidden=true;for(const error of errors)showFieldError(error.field,error.message);feedback.textContent='Проверьте отмеченные поля.';form.elements.namedItem(errors[0].field).focus();return;}
   const href=buildTelegramUrl(data);reopen.href=href;reopen.hidden=false;window.open(href,'_blank','noopener,noreferrer');feedback.textContent='Проверьте черновик в Telegram и отправьте его менеджеру.';
  });
  form.dataset.sailingReady='true';form.querySelector('[type="submit"]').disabled=false;
 }
}
initSailingEnquiries();
