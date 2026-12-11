export const moscowToday=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Moscow',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
export function validateEnquiry(data,{today=moscowToday(),maxGuests=99}={}){
 const errors=[];const contact=String(data.contact||'').trim();
 if(!/^[+\d\s()\-]+$/.test(contact)||!/^\d{10,15}$/.test(contact.replace(/\D/g,'')))errors.push({field:'contact',message:'Укажите телефон с кодом страны, например +7 999 123-45-67.'});
 if(data.date){const parsed=new Date(data.date+'T12:00:00Z');if(!/^\d{4}-\d{2}-\d{2}$/.test(data.date)||!Number.isFinite(+parsed)||parsed.toISOString().slice(0,10)!==data.date||data.date<today)errors.push({field:'date',message:'Выберите сегодняшнюю или будущую дату.'});}
 if(data.guests!==undefined&&data.guests!==''){const n=Number(data.guests);if(!Number.isInteger(n)||n<1||n>maxGuests)errors.push({field:'guests',message:`Укажите от 1 до ${maxGuests} гостей.`});}
 return errors;
}
export function buildTelegramUrl(data){
 const product=String(data.product||'');
 const lines=[/рыбал/i.test(product)?'Здравствуйте! Хочу записаться на рыбалку.':/аренд/i.test(product)?'Здравствуйте! Хочу арендовать борт для своей компании.':'Здравствуйте! Хочу записаться на прогулку.'];
 for(const [key,label] of [['product','Формат'],['boat','Яхта'],['name','Имя'],['contact','Телефон'],['date','Желаемая дата'],['period','Время'],['guests','Гостей']])if(String(data[key]||'').trim())lines.push(`${label}: ${String(data[key]).trim().slice(0,180)}`);
 if(String(data.message||'').trim())lines.push('Пожелания: '+String(data.message).trim().slice(0,500));
 lines.push('Подскажите, пожалуйста, наличие, полную стоимость, условия и место встречи.');
 return 'https://t.me/vlasovsail?text='+encodeURIComponent(lines.join('\n'));
}
