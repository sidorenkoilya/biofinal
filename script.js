const $=(s,root=document)=>root.querySelector(s);const $$=(s,root=document)=>[...root.querySelectorAll(s)];
$('#year').textContent=new Date().getFullYear();
const burger=$('.burger'),nav=$('.nav');burger.addEventListener('click',()=>{const open=nav.classList.toggle('open');burger.setAttribute('aria-expanded',String(open));burger.textContent=open?'×':'☰'});$$('.nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');burger.setAttribute('aria-expanded','false');burger.textContent='☰'}));
function setLanguage(lang){document.documentElement.lang=lang;$$('[data-'+lang+']').forEach(el=>{const value=el.getAttribute('data-'+lang);if(value!==null)el.innerHTML=value});$$('.lang').forEach(b=>b.classList.toggle('active',b.dataset.lang===lang));localStorage.setItem('briketmarket-lang',lang)}
$$('.lang').forEach(b=>b.addEventListener('click',()=>setLanguage(b.dataset.lang)));setLanguage(localStorage.getItem('briketmarket-lang')||'uk');

$$('.order-product').forEach(b=>b.addEventListener('click',()=>{window.location.href='tel:+380672221220'}));

// Animate sections and cards as they enter the viewport.
const revealTargets=document.querySelectorAll('.reveal,.reveal-item');
if('IntersectionObserver' in window){const revealObserver=new IntersectionObserver((entries,observer)=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}})},{threshold:.12,rootMargin:'0px 0px -35px 0px'});revealTargets.forEach(el=>revealObserver.observe(el))}else{revealTargets.forEach(el=>el.classList.add('is-visible'))}
