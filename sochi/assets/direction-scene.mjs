// The real sail is composited above the headline; the photo itself is unchanged.
const photo=document.querySelector('.variant-photo,.air-photo');const sail=document.querySelector('.variant-sail,.air-sail');
if(photo&&sail){
 const paths=photo.closest('[data-sail-scene="open-water"]')?[[[173,221],[188,298],[201,353],[217,413],[220,424],[177,440],[157,461],[159,408],[164,310]],[[435,141],[438,219],[438,297],[430,364],[421,387],[379,414],[378,365],[390,293],[415,207]]]:[[[416,52],[424,149],[434,250],[445,344],[458,430],[478,527],[487,542],[452,518],[413,494],[393,484],[400,372],[408,249],[412,146]],[[410,54],[397,129],[382,220],[363,307],[344,385],[322,447],[357,462],[386,481],[395,394],[403,269],[408,151]]];
 const update=()=>{if(!photo.naturalWidth)return;const r=photo.getBoundingClientRect();const style=getComputedStyle(photo);const scale=style.objectFit==='cover'?Math.max(r.width/photo.naturalWidth,r.height/photo.naturalHeight):Math.min(r.width/photo.naturalWidth,r.height/photo.naturalHeight);const pos=style.objectPosition.split(' ').map(x=>parseFloat(x)/100);const ox=(r.width-photo.naturalWidth*scale)*(pos[0]||0);const oy=(r.height-photo.naturalHeight*scale)*(pos[1]||0);
  paths.forEach((points,i)=>document.querySelector('#sail-piece-'+i).setAttribute('points',points.map(([x,y])=>`${x*scale+ox},${y*scale+oy}`).join(' ')));document.documentElement.classList.add('scene-ready');
 };
 photo.addEventListener('load',update);new ResizeObserver(update).observe(photo);update();document.fonts.ready.then(update);
}
