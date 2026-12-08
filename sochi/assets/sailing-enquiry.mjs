import {validateEnquiry,buildTelegramUrl,moscowToday} from './enquiry.mjs?v=20261207-editorial';

export function initSailingEnquiries(scope=document){
 for(const form of scope.querySelectorAll('.sailing-enquiry-form')){
  if(form.dataset.sailingReady==='true')continue;
  const date=form.elements.namedItem('date'),result=form.querySelector('.sailing-enquiry-result'),feedback=form.querySelector('.sailing-enquiry-feedback');
  const fields=['date','guests','contact','name'];
  const refreshMinimum=()=>{date.min=moscowToday();};refreshMinimum();
  const errorsFor=data=>{
   const errors=validateEnquiry(data,{today:moscowToday(),maxGuests:10});
   if(!data.date)errors.push({field:'date',message:'Выберите желаемую дату прогулки.'});
   if(!data.guests)errors.push({field:'guests',message:'Выберите число гостей — от 1 до 10.'});
   return errors.sort((a,b)=>fields.indexOf(a.field)-fields.indexOf(b.field));
  };
  const showFieldError=(name,message='')=>{const input=form.elements.namedItem(name),error=document.getElementById(`${input.id}-error`);error.textContent=message;if(message)input.setAttribute('aria-invalid','true');else input.removeAttribute('aria-invalid');};
  form.addEventListener('focusin',refreshMinimum);
  // Defer blur errors to submit when pressing its button: inserting an error
  // between pointer-down and pointer-up would move the button out of reach.
  let submitPress=false;
  form.addEventListener('pointerdown',event=>{submitPress=Boolean(event.target.closest('[type="submit"]'));},true);
  form.addEventListener('pointerup',()=>queueMicrotask(()=>{submitPress=false;}));
  form.addEventListener('pointercancel',()=>{submitPress=false;});
  form.addEventListener('input',event=>{result.hidden=true;feedback.textContent='';if(fields.includes(event.target.name))showFieldError(event.target.name);});
  form.addEventListener('change',event=>{result.hidden=true;feedback.textContent='';if(fields.includes(event.target.name))showFieldError(event.target.name);});
  for(const name of fields){const input=form.elements.namedItem(name);input.addEventListener('blur',event=>{if(submitPress||event.relatedTarget?.closest('[type="submit"]'))return;const error=errorsFor(Object.fromEntries(new FormData(form))).find(error=>error.field===name);showFieldError(name,error?.message);});}
  form.addEventListener('submit',event=>{
   event.preventDefault();refreshMinimum();
   const data=Object.fromEntries(new FormData(form)),errors=errorsFor(data);fields.forEach(name=>showFieldError(name));
   if(errors.length){result.hidden=true;for(const error of errors)showFieldError(error.field,error.message);feedback.textContent='Проверьте отмеченные поля — затем подготовим сообщение.';form.elements.namedItem(errors[0].field).focus();return;}
   const href=buildTelegramUrl(data);result.querySelector('pre').textContent=new URL(href).searchParams.get('text');const link=result.querySelector('.sailing-enquiry-open');link.href=href;result.hidden=false;window.open(href,'_blank','noopener,noreferrer');feedback.textContent='Черновик подготовлен. Если Telegram не открылся, воспользуйтесь ссылкой ниже. Сообщение отправите вы сами.';link.focus();
  });
  form.dataset.sailingReady='true';form.querySelector('[type="submit"]').disabled=false;
 }
}
initSailingEnquiries();
