// Idioma, cabecera y datos editables desde la app
(()=>{const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];let L='es';try{L=localStorage.idioma||(/^en/.test(navigator.language)?'en':'es')}catch{}
// Textos cambiados desde la app (datos/textos.js). Si no hay, queda el original
const X=window.TEXTOS||{};const M=window.MH={$,$$,get en(){return L==='en'},t:(e,n)=>{const o=X[e];return L==='en'?o?.en??n:o?.es??e},al:[],esc:s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')};
M.traduce=(r=document)=>{$$('[data-en]',r).forEach(e=>{e._es??=e.innerHTML;e.innerHTML=M.t(e._es,e.dataset.en)});$$('[data-ph-en]',r).forEach(e=>{e._ph??=e.placeholder;e.placeholder=L==='en'?e.dataset.phEn:e._ph})};
M.pon=l=>{L=l;try{localStorage.idioma=l}catch{}document.documentElement.lang=l;M.traduce();const b=$('.idioma');b.textContent=l==='en'?'ES':'EN';b.setAttribute('aria-label',l==='en'?'Cambiar a español':'Change to English');M.al.forEach(f=>f())};
$('.idioma').onclick=()=>M.pon(L==='en'?'es':'en');addEventListener('scroll',()=>$('.cab').classList.toggle('fija',scrollY>innerHeight*.12),{passive:true});
M.cfg={horario_semanal:'{"lun":{"abre":"08:30","cierra":"23:30"},"mar":{"abre":"08:30","cierra":"23:30"},"mie":{"abre":"08:30","cierra":"23:30"},"jue":{"abre":"08:30","cierra":"23:30"},"vie":{"abre":"08:30","cierra":"00:30"},"sab":{"abre":"10:00","cierra":"00:30"},"dom":{"abre":"10:00","cierra":"23:30"}}'};
M.cfgListo=fetch('https://albaranes.mamahuhu.es/api/web/config').then(r=>r.ok?r.json():Promise.reject()).then(c=>{M.cfg={...M.cfg,...c};if(c.telefono)$$('[data-telt]').forEach(e=>e.textContent=c.telefono);if(/^\+?\d+$/.test(c.telefono_link||''))$$('[data-tel]').forEach(e=>e.href='tel:'+c.telefono_link);if(c.direccion_principal)$$('[data-dir]').forEach(e=>e.textContent=c.direccion_principal)}).catch(()=>{}).then(()=>M.al.forEach(f=>f()));
M.eur=n=>n.toLocaleString(L==='en'?'en-GB':'es-ES',{minimumFractionDigits:2,maximumFractionDigits:2})+' €';
M.madrid=(d=new Date())=>{const p=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'Europe/Madrid',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(d).map(x=>[x.type,x.value]));return{f:`${p.year}-${p.month}-${p.day}`,m:+p.hour*60+ +p.minute}};
queueMicrotask(()=>setTimeout(()=>M.pon(L)))})();
