import {experiences,normaliseSelection,periodFor,guestLabel,selectionMessage,surpriseSelection} from './sea-planner-model.mjs?v=20261208-play';
import {buildTelegramUrl} from './enquiry.mjs?v=20261207-editorial';
for(const root of document.querySelectorAll('[data-sea-planner]')){
 let selection=normaliseSelection();
 const time=root.querySelector('#sea-time'),sun=root.querySelector('[data-sea-sun]');
 const minus=root.querySelector('[data-sea-minus]'),plus=root.querySelector('[data-sea-plus]');
 function render(){
  const experience=experiences[selection.format],period=periodFor(selection.time);
  const photo=selection.format==='sailing'&&selection.time<67?'sailing-day':selection.format;
  root.querySelectorAll('[data-sea-photo]').forEach(image=>{const current=image.dataset.seaPhoto===photo;image.classList.toggle('is-current',current);image.setAttribute('aria-hidden',String(!current));});
  root.querySelector('[data-sea-title]').textContent=experience.title;
  root.querySelector('[data-sea-detail]').textContent=experience.detail;
  root.querySelector('[data-sea-description]').textContent=experience.description;
  root.querySelector('[data-sea-programme]').href=experience.url;
  root.querySelectorAll('[name=sea-format]').forEach(input=>{input.checked=input.value===selection.format;});
  time.value=selection.time;time.setAttribute('aria-valuetext',period);
  root.querySelector('[data-sea-time-label]').textContent=period;
  root.querySelector('[data-sea-guests]').textContent=selection.guests;
  minus.disabled=selection.guests===1;plus.disabled=selection.guests===10;
  root.querySelectorAll('.sea-passengers span').forEach((person,i)=>person.classList.toggle('is-aboard',i<selection.guests));
  const t=selection.time/100;const x=20+360*t,y=94-316*t*(1-t);
  sun.setAttribute('transform',`translate(${x} ${y})`);
  root.style.setProperty('--sea-sun-color',selection.time>66?'#c66d2b':'#a97918');
  root.querySelectorAll('[data-sea-time]').forEach(button=>button.setAttribute('aria-pressed',String(periodFor(Number(button.dataset.seaTime))===period)));
  root.querySelector('[data-sea-summary]').textContent=`${experience.label} · ${guestLabel(selection.guests)} · ${period.toLowerCase()}`;
  root.querySelector('[data-sea-send]').href=buildTelegramUrl(selectionMessage(selection));
 }
 function update(patch){selection=normaliseSelection({...selection,...patch});render();}
 root.querySelectorAll('[name=sea-format]').forEach(input=>input.addEventListener('change',()=>update({format:input.value})));
 time.addEventListener('input',()=>update({time:time.value}));
 const sky=root.querySelector('.sea-sky'),svg=sky.querySelector('svg');
 const moveSun=event=>{const point=svg.createSVGPoint();point.x=event.clientX;point.y=event.clientY;const matrix=svg.getScreenCTM();if(matrix)update({time:(point.matrixTransform(matrix.inverse()).x-20)/360*100});};
 sky.addEventListener('pointerdown',event=>{if(!event.isPrimary||event.button!==0)return;sky.setPointerCapture(event.pointerId);moveSun(event);});
 sky.addEventListener('pointermove',event=>{if(sky.hasPointerCapture(event.pointerId))moveSun(event);});
 root.querySelectorAll('[data-sea-time]').forEach(button=>button.addEventListener('click',()=>update({time:button.dataset.seaTime})));
 minus.addEventListener('click',()=>update({guests:selection.guests-1}));plus.addEventListener('click',()=>update({guests:selection.guests+1}));
 root.querySelector('[data-sea-shuffle]').addEventListener('click',()=>{selection=surpriseSelection(selection);render();});
 root.setAttribute('data-ready','');render();
}
