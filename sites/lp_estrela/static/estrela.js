(function(){
'use strict';
var $=function(i){return document.getElementById(i)};
var WA=(document.body.dataset.wa||'').replace(/\D/g,'');
function waUrl(t){return WA?'https://wa.me/'+WA+(t?'?text='+encodeURIComponent(t):''):''}

// links do WhatsApp com mensagem pronta
document.querySelectorAll('[data-wa-msg]').forEach(function(a){var u=waUrl(a.dataset.waMsg);if(u)a.href=u});

// ano no rodapé
var yr=$('year');if(yr)yr.textContent=new Date().getFullYear();

// menu (item ativo + abrir/fechar no mobile)
var nav=document.querySelector('nav'),links=[].slice.call(document.querySelectorAll('nav a'));
links.forEach(function(link){link.addEventListener('click',function(){
  links.forEach(function(x){x.classList.remove('active')});link.classList.add('active');nav.classList.remove('show')})});
var mb=$('menuToggle');
if(mb&&nav)mb.addEventListener('click',function(){nav.classList.toggle('show')});

// animação da hero (só existe quando NÃO há foto de fundo no painel)
var hero=$('inicio');
if(hero&&hero.querySelector('.hero-scene')){
  var t=[];
  var at=function(ms,c){t.push(setTimeout(function(){hero.classList.add(c)},ms))};
  var endIntro=function(){document.documentElement.classList.remove('intro');window.scrollTo(0,0)};
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){hero.classList.add('hs-draw','hs-wood-on','hs-sweep-on')}
  else{
    at(150,'hs-draw');at(2000,'hs-wood-on');at(3300,'hs-sweep-on');
    t.push(setTimeout(endIntro,5700));
    var sk=$('introSkip');
    if(sk)sk.addEventListener('click',function(){t.forEach(clearTimeout);hero.classList.add('hs-draw','hs-wood-on','hs-sweep-on');endIntro()});
  }
}

// Instagram: posts reais (lista em data-posts no index.html)
var g=$('instaGrid');
if(g&&g.dataset.posts){
  g.dataset.posts.split(',').forEach(function(id){
    id=id.trim();if(!id)return;
    var d=document.createElement('div');d.className='insta-embed';
    var url='https://www.instagram.com/p/'+id+'/';
    d.innerHTML='<a class="insta-link" href="'+url+'" target="_blank" rel="noopener" aria-label="Ver post no Instagram"></a>'+
      '<iframe src="'+url+'embed/" loading="lazy" scrolling="no" allowtransparency="true" allowfullscreen title="Post do Instagram @moveis_estreladoceu"></iframe>';
    g.appendChild(d);
  });
}

// formulário -> /lead (painel) + WhatsApp
var form=$('contactForm');
if(form){
  var nome=form.elements.nome,tel=form.elements.telefone,msg=$('fcMsg'),btn=form.querySelector('button[type=submit]');
  tel.addEventListener('input',function(){var d=tel.value.replace(/\D/g,'').slice(0,11);
    tel.value=d.length>7?'('+d.slice(0,2)+') '+d.slice(2,7)+'-'+d.slice(7):d.length>2?'('+d.slice(0,2)+') '+d.slice(2):d});
  var erro=function(el,txt){el.setAttribute('aria-invalid','true');msg.textContent=txt;msg.className='fc-msg err';el.focus()};
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var n=nome.value.trim(),d=tel.value.replace(/\D/g,'');
    nome.removeAttribute('aria-invalid');tel.removeAttribute('aria-invalid');msg.className='fc-msg';
    if(n.length<2)return erro(nome,'Digite seu nome.');
    if(d.length<10)return erro(tel,'Digite seu WhatsApp com DDD.');
    var email=form.elements.email.value.trim(),amb=form.elements.ambiente.value,txt=form.elements.msg.value.trim();
    var texto='Olá! Meu nome é '+n+'.\nWhatsApp: '+tel.value+(email?'\nE-mail: '+email:'')+'\nAmbiente: '+amb+(txt?'\nMensagem: '+txt:'');
    var win=WA?window.open('','_blank'):null;btn.disabled=true;
    var fd=new FormData();
    fd.set('website',form.elements.website.value);fd.set('nome',n);fd.set('telefone',tel.value);
    fd.set('mensagem','Ambiente: '+amb+(email?'\nE-mail: '+email:'')+(txt?'\nMensagem: '+txt:''));
    fd.set('pagina',location.href);fd.set('origem','Formulário do site');
    fetch('/lead',{method:'POST',body:fd,headers:{'X-Requested-With':'XMLHttpRequest',Accept:'application/json'}})
    .then(function(r){return r.json().catch(function(){return{}}).then(function(j){return r.ok&&j.ok!==false})}).catch(function(){return false})
    .then(function(ok){btn.disabled=false;
      if(!ok){if(win)win.close();msg.textContent='Não foi possível enviar agora. Tente novamente.';msg.classList.add('err');return}
      var u=waUrl(texto);if(win&&u)win.location.href=u;
      msg.textContent='Obrigado, '+n.split(' ')[0]+'! '+(u?'Abrimos o WhatsApp para você enviar seus dados.':'Recebemos seu contato e retornaremos em breve.');
      msg.classList.add('ok');form.reset()});
  });
}
})();
