(()=>{
 const root=document.getElementById('booking');if(!root||root.dataset.ready)return;root.dataset.ready='true';
 const nodes=[...root.querySelectorAll('[data-step]')],route=root.querySelector('.cb-route'),compass=root.querySelector('.cb-compass'),needle=root.querySelector('.cb-needle'),path=root.querySelector('.cb-path'),stem=root.querySelector('.cb-stem'),label=root.querySelector('.cb-note-label'),text=root.querySelector('.cb-note-text');
 const notes=[['Первое сообщение','Напишите желаемую дату и число гостей — предложим подходящую яхту и расскажем о прогулке.'],['В день прогулки','Заранее пришлём точку и время встречи. Если нужен трансфер до порта, договоримся о нём при записи.'],['Перед выходом','Расскажем о безопасности и правилах на борту. После инструктажа отправимся на прогулку.']];
 let current=0;
 function draw(){const area=route.getBoundingClientRect(),c=compass.getBoundingClientRect(),points=nodes.map(node=>{const r=node.getBoundingClientRect();return{x:r.left+r.width/2-area.left,y:r.top+r.height/2-area.top};});path.setAttribute('d',points.map((p,i)=>(i?'L':'M')+p.x+' '+p.y).join(' '));const middle=points[1],cx=c.left+c.width/2-area.left,cy=c.top+c.height/2-area.top;stem.setAttribute('d','M'+cx+' '+(cy+c.height/2)+' L'+middle.x+' '+middle.y);const target=points[current],angle=Math.atan2(target.x-cx,-(target.y-cy))*180/Math.PI;needle.style.transform='rotate('+angle+'deg)';}
 function choose(index){current=index;nodes.forEach((node,i)=>node.setAttribute('aria-pressed',String(i===index)));label.textContent=notes[index][0];text.textContent=notes[index][1];draw();}
 root.addEventListener('keydown',()=>root.setAttribute('data-keyboard',''));
 root.addEventListener('pointerdown',()=>root.removeAttribute('data-keyboard'));
 nodes.forEach((node,index)=>{node.addEventListener('click',()=>choose(index));node.addEventListener('focus',()=>choose(index));node.addEventListener('keydown',event=>{let next;if(['ArrowRight','ArrowDown'].includes(event.key))next=(index+1)%3;if(['ArrowLeft','ArrowUp'].includes(event.key))next=(index+2)%3;if(event.key==='Home')next=0;if(event.key==='End')next=2;if(next!==undefined){event.preventDefault();nodes[next].focus();}});});
 new ResizeObserver(draw).observe(root);draw();
})();
