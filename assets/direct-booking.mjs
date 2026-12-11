import {validateEnquiry,buildTelegramUrl} from './enquiry.mjs?v=20261209-booking';
document.querySelectorAll('[data-direct-enquiry]').forEach(form=>{
 const contact=form.elements.namedItem('contact'),error=form.querySelector('.form-error');
 form.addEventListener('input',()=>{error.textContent='';contact.removeAttribute('aria-invalid');});
 form.addEventListener('submit',event=>{
  event.preventDefault();const data=Object.fromEntries(new FormData(form)),errors=validateEnquiry(data);
  if(errors.length){error.textContent=errors[0].message;contact.setAttribute('aria-invalid','true');contact.focus();return;}
  error.textContent='';contact.removeAttribute('aria-invalid');window.open(buildTelegramUrl(data),'_blank','noopener,noreferrer');
 });
 form.querySelector('[type=submit]').disabled=false;
});
