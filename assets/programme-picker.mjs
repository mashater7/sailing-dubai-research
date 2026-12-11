export function initProgrammePicker(){
 const select=document.querySelector('select[data-programme]');if(!select)return;
 const title=document.querySelector('[data-programme-title]'),summary=document.querySelector('[data-programme-summary]');
 const programmes={sailing:{value:'Групповая прогулка на парусной яхте',title:'Групповая прогулка',summary:'90 минут · от 2 000 ₽ за человека'},fishing:{value:'Групповая черноморская рыбалка, 3 часа',title:'Рыбалка',summary:'3 часа · 2 500 ₽ за человека'}};
 const render=()=>{const p=Object.values(programmes).find(p=>p.value===select.value)||programmes.sailing;title.textContent=p.title;summary.textContent=p.summary;};
 select.addEventListener('change',render);render();
 document.querySelectorAll('[data-pick-programme]').forEach(link=>link.addEventListener('click',event=>{if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;const p=programmes[link.dataset.pickProgramme];if(!p)return;event.preventDefault();select.value=p.value;select.dispatchEvent(new Event('input',{bubbles:true}));render();location.hash='booking';select.focus({preventScroll:true});}));
}
