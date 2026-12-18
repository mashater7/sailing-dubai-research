// Mobile carousel swipes browse boats, including gestures starting on photos.
// Standalone galleries keep photo swipes; photo buttons work in either context.
const readyPhotos=new WeakSet(),readyRails=new WeakSet();
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const instant=()=>reduced.matches||document.documentElement.dataset.input==='keyboard';

export function initFleetGalleries(){
  document.querySelectorAll('[data-boat-gallery]').forEach(gallery=>{
    if(readyPhotos.has(gallery))return;
    const strip=gallery.querySelector('[data-boat-photos]');
    const frames=[...gallery.querySelectorAll('a[data-photo]')];
    if(!strip||!frames.length)return;
    readyPhotos.add(gallery);
    const previous=gallery.querySelector('[data-boat-prev]');
    const next=gallery.querySelector('[data-boat-next]');
    const expand=gallery.querySelector('[data-boat-expand]');
    const count=gallery.querySelector('[data-photo-count]');
    let index=0;
    const render=(immediate=false)=>{
      strip.style.transitionDuration=immediate||instant()?'0ms':'';
      strip.style.transform=`translateX(${-index*100}%)`;
      frames.forEach((frame,i)=>{
        frame.tabIndex=i===index?0:-1;
        if(i===index)frame.removeAttribute('aria-hidden');else frame.setAttribute('aria-hidden','true');
      });
      if(count)count.textContent=`${index+1} / ${frames.length}`;
      if(previous)previous.disabled=index===0;
      if(next)next.disabled=index===frames.length-1;
    };
    previous?.addEventListener('click',event=>{index=Math.max(0,index-1);render(event.detail===0);});
    next?.addEventListener('click',event=>{index=Math.min(frames.length-1,index+1);render(event.detail===0);});
    let gesture=null,suppressUntil=0;
    gallery.addEventListener('pointerdown',event=>{
      suppressUntil=0;
      if(event.pointerType!=='touch'||!event.isPrimary||event.target.closest('button'))return;
      if(gallery.closest('[data-fleet-gallery]')&&matchMedia('(max-width:1100px)').matches)return;
      gesture={id:event.pointerId,x:event.clientX,y:event.clientY,dragging:false};
    });
    gallery.addEventListener('pointermove',event=>{
      if(!gesture||gesture.id!==event.pointerId)return;
      const dx=event.clientX-gesture.x,dy=event.clientY-gesture.y;
      if(!gesture.dragging&&Math.abs(dx)>12&&Math.abs(dx)>Math.abs(dy)*1.2){gesture.dragging=true;gallery.setPointerCapture(event.pointerId);}
      if(!gesture.dragging)return;
      event.preventDefault();strip.style.transitionDuration='0ms';
      const edge=(index===0&&dx>0)||(index===frames.length-1&&dx<0),offset=edge?dx*.2:dx;
      strip.style.transform=`translateX(calc(${-index*100}% + ${offset}px))`;
    },{passive:false});
    gallery.addEventListener('pointerup',event=>{
      if(!gesture||gesture.id!==event.pointerId)return;
      const dx=event.clientX-gesture.x,dy=event.clientY-gesture.y,swiped=gesture.dragging&&Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.2;
      if(swiped){index=Math.max(0,Math.min(frames.length-1,index+(dx<0?1:-1)));suppressUntil=performance.now()+600;}
      gesture=null;render();
    });
    gallery.addEventListener('pointercancel',()=>{gesture=null;render(true);});
    gallery.addEventListener('click',event=>{if(event.detail!==0&&performance.now()<suppressUntil){event.preventDefault();event.stopImmediatePropagation();suppressUntil=0;}},true);
    if(expand){
      expand.disabled=!document.querySelector('.lightbox');
      expand.addEventListener('click',()=>{
        gallery.dataset.viewerOrigin='expand';
        try{frames[index].click();}finally{delete gallery.dataset.viewerOrigin;}
      });
    }
    // Finish an in-flight transition when input preferences change. The index
    // remains intact; a later pointer click restores the stylesheet duration.
    document.addEventListener('keydown',()=>render(true),{capture:true});
    reduced.addEventListener('change',()=>{if(reduced.matches)render(true);});
    render(true);
  });

  document.querySelectorAll('[data-fleet-gallery]').forEach(rail=>{
    if(rail.closest('[data-scroll-collection]'))return;
    if(readyRails.has(rail))return;
    const section=rail.closest('[data-fleet-section]');
    const cards=[...rail.querySelectorAll(':scope > .catalog-card')];
    if(!section||!cards.length)return;
    readyRails.add(rail);
    const previous=section.querySelector('[data-fleet-prev]');
    const next=section.querySelector('[data-fleet-next]');
    const status=section.querySelector('[data-fleet-status]');
    let scheduled=false;
    const state=()=>{
      scheduled=false;
      if(previous)previous.disabled=rail.scrollLeft<=2;
      if(next)next.disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-2;
      if(status){
        const bounds=rail.getBoundingClientRect(),left=bounds.left+rail.clientLeft,right=left+rail.clientWidth;
        // A narrow next-card peek is navigation context, not a second visible card.
        const visible=cards.flatMap((card,index)=>{
          const r=card.getBoundingClientRect();
          return Math.max(0,Math.min(right,r.right)-Math.max(left,r.left))>=r.width*.5?[index+1]:[];
        });
        if(visible.length){const first=visible[0],last=visible.at(-1);status.textContent=`${first===last?first:`${first}–${last}`} / ${cards.length}`;}
      }
    };
    const schedule=()=>{if(!scheduled){scheduled=true;requestAnimationFrame(state);}};
    const step=(direction,keyboard=false)=>{
      const first=cards[0].getBoundingClientRect(),second=cards[1]?.getBoundingClientRect();
      const stride=second?second.left-first.left:first.width;
      const slots=Math.max(1,Math.floor((rail.clientWidth+Math.max(0,stride-first.width))/stride+.01));
      rail.scrollBy({left:direction*stride*slots,behavior:keyboard||instant()?'instant':'smooth'});
      schedule();
    };
    previous?.addEventListener('click',event=>step(-1,event.detail===0));
    next?.addEventListener('click',event=>step(1,event.detail===0));
    rail.addEventListener('keydown',event=>{
      if(event.target!==rail||!['ArrowLeft','ArrowRight'].includes(event.key))return;
      event.preventDefault();step(event.key==='ArrowLeft'?-1:1,true);
    });
    rail.addEventListener('scroll',schedule,{passive:true});
    new ResizeObserver(schedule).observe(rail);
    state();
  });
}
