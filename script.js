const langButton=document.getElementById('lang');let language='pt';
function setLanguage(next){language=next;document.documentElement.lang=next==='pt'?'pt-BR':'en';document.querySelectorAll('[data-pt]').forEach(el=>{el.innerHTML=el.dataset[next]});langButton.textContent=next==='pt'?'EN':'PT'}
langButton.addEventListener('click',()=>setLanguage(language==='pt'?'en':'pt'));
document.getElementById('year').textContent=new Date().getFullYear();
const menu=document.getElementById('menu'),nav=document.getElementById('nav');
menu.addEventListener('click',()=>nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));