(function(){
'use strict';
var $=function(i){return document.getElementById(i)};
var WA=(document.body.dataset.wa||'').replace(/\D/g,'');
function waUrl(t){return WA?'https://wa.me/'+WA+(t?'?text='+encodeURIComponent(t):''):''}
// links do WhatsApp com mensagem
document.querySelectorAll('[data-wa-msg]').forEach(function(a){var u=waUrl(a.dataset.waMsg);if(u)a.href=u});
// menu mobile + ano
var mb=$('menuToggle'),nav=$('navlinks');
if(mb&&nav){mb.addEventListener('click',function(){var o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',String(o))});
nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open')})})}
var yr=$('year');if(yr)yr.textContent=new Date().getFullYear();
// formulário -> /lead (painel) + WhatsApp
var form=$('leadForm');
if(form){
var nome=form.elements.nome,tel=form.elements.telefone,msg=$('lfMsg'),btn=form.querySelector('button');
tel.addEventListener('input',function(){var d=tel.value.replace(/\D/g,'').slice(0,11);
tel.value=d.length>7?'('+d.slice(0,2)+') '+d.slice(2,7)+'-'+d.slice(7):d.length>2?'('+d.slice(0,2)+') '+d.slice(2):d});
form.addEventListener('submit',function(e){
e.preventDefault();
var n=nome.value.trim(),d=tel.value.replace(/\D/g,'');
nome.removeAttribute('aria-invalid');tel.removeAttribute('aria-invalid');msg.className='lf-msg';
if(n.length<2){nome.setAttribute('aria-invalid','true');msg.textContent='Digite seu nome.';msg.classList.add('err');nome.focus();return}
if(d.length<10){tel.setAttribute('aria-invalid','true');msg.textContent='Digite seu WhatsApp com DDD.';msg.classList.add('err');tel.focus();return}
var ctx=document.body.dataset.contexto;
var texto='Olá! Vim pelo site da GM Óculos.\nNome: '+n+'\nWhatsApp: '+tel.value+(ctx?'\nEstou vendo: '+ctx:'')+'\nGostaria de ser atendido.';
var win=WA?window.open('','_blank'):null;btn.disabled=true;
var fd=new FormData(form);fd.set('nome',n);fd.append('pagina',location.href);fd.append('origem','Formulário do site');
fetch('/lead',{method:'POST',body:fd,headers:{'X-Requested-With':'XMLHttpRequest',Accept:'application/json'}})
.then(function(r){return r.json().catch(function(){return{}}).then(function(j){return r.ok&&j.ok!==false})}).catch(function(){return false})
.then(function(ok){btn.disabled=false;
if(!ok){if(win)win.close();msg.textContent='Não foi possível enviar agora. Tente novamente.';msg.classList.add('err');return}
var u=waUrl(texto);if(win&&u)win.location.href=u;
msg.textContent='Obrigado, '+n.split(' ')[0]+'! '+(u?'Abrimos o WhatsApp para você enviar seus dados.':'Recebemos seu contato e retornaremos em breve.');msg.classList.add('ok');form.reset()})})}
// produto: galeria
var gm=$('g-main'),gt=$('g-thumbs');
if(gm&&gt)gt.addEventListener('click',function(e){var b=e.target.closest('.p-th');if(!b)return;
gt.querySelectorAll('.p-th').forEach(function(t){t.setAttribute('aria-current',String(t===b))});
var im=gm.querySelector('img');if(!im){im=document.createElement('img');gm.appendChild(im)}im.src=b.dataset.src});
})();

(function(){
 var intro=document.getElementById('intro'),ring=document.getElementById('ring'),
     site=document.querySelector('main'),opened=false,timer;
 if(!intro)return;
 var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 function ease(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
 function openIris(){
  if(opened)return;opened=true;clearTimeout(timer);
  var w=innerWidth,h=innerHeight,max=Math.hypot(w,h)/2+40,dur=reduce?1:900,t0=null;
  ring.style.display='block';ring.style.opacity=1;
  site.style.transition='transform '+dur+'ms cubic-bezier(.2,.7,.2,1), filter '+dur+'ms ease-out';
  site.classList.add('in');
  (function frame(ts){
   if(!t0)t0=ts;
   var pr=Math.min((ts-t0)/dur,1),r=ease(pr)*max;
   var m='radial-gradient(circle at 50% 50%, transparent '+r+'px, #000 '+(r+2)+'px)';
   intro.style.webkitMaskImage=m;intro.style.maskImage=m;
   ring.style.width=ring.style.height=(r*2)+'px';
   ring.style.opacity=pr<.85?1:(1-(pr-.85)/.15);
   if(pr<1)requestAnimationFrame(frame);
   else{intro.remove();ring.remove();document.body.classList.remove('locked');site.style.transition='';site.classList.remove('in');window.scrollTo(0,0)}
  })(performance.now());
 }
 timer=setTimeout(openIris,reduce?600:3000);
 intro.addEventListener('click',openIris);
 addEventListener('keydown',function(){if(!opened)openIris()});
})();
