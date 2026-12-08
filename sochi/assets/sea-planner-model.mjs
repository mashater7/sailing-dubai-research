export const experiences={
 sailing:{label:'Под парусом',product:'Прогулка под парусом',title:'Поймать ветер',detail:'Место в группе · 90 минут',description:'Смотреть на берег с воды, слушать море и просто быть здесь.',image:'3ecdbe6621a38a05.jpg',dayImage:'20fb8857bc564bfb.jpg',alt:'Гости на палубе парусной яхты на закате',dayAlt:'Яхта с гостями на дневной морской прогулке',url:'progulki/'},
 fishing:{label:'За уловом',product:'Морская рыбалка',title:'А вдруг клюнет?',detail:'Морская рыбалка · 3 часа',description:'Попробовать себя с удочкой и привезти с моря свою историю.',image:'19fda0a17f402092.jpg',alt:'Гость на морской рыбалке с удочкой и уловом',url:'rybalka/'},
 charter:{label:'Только свои',product:'Аренда яхты для своей компании',title:'Свои люди. Свой день.',detail:'Весь борт · с капитаном',description:'Собрать близких и провести время вместе, вдали от берега.',image:'22a2140eeff331dc.jpg',alt:'Парусная яхта с гостями в открытом море, вид сверху',url:'arenda/'}
};
export function normaliseSelection({format='sailing',guests=2,time=75}={}){
 return {format:Object.hasOwn(experiences,format)?format:'sailing',guests:Number.isFinite(Number(guests))?Math.max(1,Math.min(10,Math.round(Number(guests)))):2,time:Number.isFinite(Number(time))?Math.max(0,Math.min(100,Math.round(Number(time)))):75};
}
export function periodFor(time){return time<34?'Утром':time<67?'Днём':'На закате';}
export function guestLabel(count){return count===1?'1 гость':count<5?`${count} гостя`:`${count} гостей`;}
export function selectionMessage(selection){const state=normaliseSelection(selection);return {product:experiences[state.format].product,guests:state.guests,period:periodFor(state.time),message:'Это пожелания к прогулке. Дату и доступное время хочу согласовать с менеджером.'};}
export function surpriseSelection(current,random=Math.random){const others=Object.keys(experiences).filter(key=>key!==current.format);const pick=items=>items[Math.min(items.length-1,Math.floor(random()*items.length))];return normaliseSelection({format:pick(others),time:pick([10,50,90]),guests:pick([2,3,4,5,6])});}
