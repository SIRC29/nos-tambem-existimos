/* =====================================================================
   NÓS TAMBÉM EXISTIMOS — aplicação
   Rotas por hash, menu, museu digital, vídeos (YouTube via /api/youtube),
   quiz, história interativa, cultura, linha do tempo, apresentação e fontes.
   Depende de js/data.js e js/hq.js.
   ===================================================================== */
(function(){
'use strict';
document.documentElement.classList.add('js');
function $(s,c){return (c||document).querySelector(s)}
function $$(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function LS(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(v));}catch(e){return null}}
function toast(t){var d=document.createElement('div');d.className='aviso-toast';d.setAttribute('role','status');d.textContent=t;document.body.appendChild(d);setTimeout(function(){d.remove()},2600);}
function embaralhar(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}

/* ============ ROTAS ============ */
var TITULOS={inicio:'',"nossa-historia":'Nossa história',hq:'Vozes da Resistência · HQ',museu:'Museu digital',cultura:'Cultura que vive',videos:'Assista, conheça e reflita',quiz:'Você conhece essa história?',"e-se-fosse-com-voce":'E se fosse com você?',"linha-do-tempo":'Linha do tempo',fontes:'Fontes e créditos'};
var ALIAS={home:'inicio',historia:'e-se-fosse-com-voce',apresentacao:'nossa-historia'};
var observer;
function observar(){
  var els=$$('.view.on .rv:not(.in)'); if(!els.length) return;
  if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return;}
  observer=observer||new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');observer.unobserve(en.target);}})},{rootMargin:'0px 0px -8% 0px',threshold:.08});
  els.forEach(function(e){observer.observe(e)});
}
function rota(){
  var h=(location.hash||'#inicio').slice(1), partes=h.split('/'), v=partes[0]||'inicio', sub=partes.slice(1).join('/');
  if(ALIAS[v]) v=ALIAS[v]; if(!(v in TITULOS)) v='inicio';
  var mudou=false;
  $$('.view').forEach(function(s){var on=s.getAttribute('data-view')===v; if(on&&!s.classList.contains('on')) mudou=true; s.classList.toggle('on',on);});
  $$('.topo nav a, .gaveta a').forEach(function(a){var alvo=(a.getAttribute('href')||'').slice(1).split('/')[0]; if(alvo===v) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current');});
  document.title=(v==='inicio'?'':TITULOS[v]+' · ')+'Nós Também Existimos';
  fecharMenu();
  if(v==='hq'){ window.HQ&&HQ.rota(sub); }
  else if(mudou){ try{ window.scrollTo({top:0,behavior:'instant'}); }catch(e){ window.scrollTo(0,0); } }
  if(v==='videos'&&sub){ var n=parseInt(sub,10); if(!isNaN(n)&&VIDEO_TEMAS[n]) VIDEOS.tema(n); }
  if(v==='nossa-historia'&&sub){ var alvo=document.getElementById(sub); if(alvo) setTimeout(function(){alvo.scrollIntoView({block:'start'})},50); }
  barra(); observar();
}
function barra(){var t=$('.topo'); if(!t) return; var home=$('#v-inicio').classList.contains('on'); t.classList.toggle('solida',!home||window.scrollY>60);}
window.addEventListener('hashchange',rota);
window.addEventListener('scroll',barra,{passive:true});

/* ============ MENU ============ */
function abrirMenu(){var g=$('#gaveta');g.hidden=false;document.body.classList.add('travado');$('#fechar-menu').focus();}
function fecharMenu(){var g=$('#gaveta');if(!g||g.hidden)return;g.hidden=true;document.body.classList.remove('travado');}
document.addEventListener('click',function(e){
  if(e.target.closest('#abrir-menu')) abrirMenu();
  else if(e.target.closest('#fechar-menu')) fecharMenu();
  else if(e.target.closest('.gaveta a')) fecharMenu();
});
document.addEventListener('keydown',function(e){if(e.key==='Escape') fecharMenu();});

/* ============ MUSEU ============ */
var MUSEU=(function(){
  var pessoas={}, lista=[], filtro='Todas', busca='', atual=null;
  PESSOAS.forEach(function(p){pessoas[p.id]=p});
  lista=ORDEM.filter(function(id){return pessoas[id]});
  function periodo(p){ if(p.periodo) return p.periodo; var b=p.birth?p.birth.y:null, d=p.death?p.death.y:null; if(b==null&&d==null) return 'datas não conhecidas'; return (b!=null?b:'?')+' – '+(d!=null?d:'hoje'); }
  function foto(p,classe){ var pr=window.HQ_IMG&&window.HQ_IMG['retrato-'+p.id]; if(pr) return '<img src="'+esc(pr)+'" alt="'+esc(p.label)+'" loading="lazy">'; if(p.ilus&&window.HQ){ return '<svg viewBox="0 0 300 400" aria-hidden="true"><rect width="300" height="400" fill="#F7F1E6"/>'+HQ.F('hq',function(){return HQ.pessoa(p.ilus,{x:150,y:175+176*2.9,s:2.9,pose:'parado',emo:'determinado',prop:null})})+'</svg>'; } return '<img src="img/'+p.id+'.jpg" alt="'+esc(p.label)+'" loading="lazy"'+(p.pos?' style="object-position:'+p.pos+'"':'')+'>'; }
  function cats(p){return (EXTRA[p.id]&&EXTRA[p.id].cats)||[]}
  function visivel(p){ var x=EXTRA[p.id]||{}; if(filtro!=='Todas'&&cats(p).indexOf(filtro)<0) return false; if(!busca) return true; var t=(p.label+' '+p.desc+' '+(p.occupationLabels||[]).join(' ')+' '+(x.cat||'')+' '+(p.birthplaceLabel||'')).toLowerCase(); return busca.split(/\s+/).every(function(w){return t.indexOf(w)>=0}); }
  function grade(){
    var g=$('#museu-grid'); if(!g) return; var vis=lista.filter(function(id){return visivel(pessoas[id])}), h='';
    vis.forEach(function(id){var p=pessoas[id],x=EXTRA[id]||{}; h+='<li><button type="button" data-pessoa="'+id+'"><div class="foto">'+foto(p)+'<span class="per">'+esc(periodo(p))+'</span></div><div class="tx"><small>'+esc(x.cat||'')+'</small><h3>'+esc(p.label)+'</h3><p>'+esc(p.desc)+'</p></div></button></li>';});
    g.innerHTML=h; var vz=$('#museu-vazio'); if(vz) vz.hidden=vis.length>0; var ct=$('#museu-cont'); if(ct) ct.textContent=vis.length+' de '+lista.length;
  }
  function filtros(){ var f=$('#filtros'); if(!f) return; var todas=['Todas'].concat(CATS.filter(function(c){return lista.some(function(id){return cats(pessoas[id]).indexOf(c)>=0})})); f.innerHTML=todas.map(function(c){return '<button class="chip" type="button" data-filtro="'+esc(c)+'" aria-pressed="'+(c===filtro)+'">'+esc(c)+'</button>'}).join(''); }
  function faixa(){ var f=$('#faixa-rostos'); if(!f) return; f.innerHTML=DESTAQUE.map(function(id){var p=pessoas[id],x=EXTRA[id]||{}; return '<a href="#museu" data-pessoa="'+id+'"><img src="img/'+id+'.jpg" alt="'+esc(p.label)+'" loading="lazy"'+(p.pos?' style="object-position:'+p.pos+'"':'')+'><span><small>'+esc(x.cat||'')+'</small>'+esc(p.label)+'</span></a>'}).join(''); }
  function abrir(id){
    var p=pessoas[id]; if(!p) return; atual=id; var x=EXTRA[id]||{}; var d=$('#sala');
    $('#s-foto').innerHTML=foto(p); $('#s-cred').textContent='Imagem: '+p.credit;
    $('#s-cat').textContent=cats(p).join(' · ')||x.cat||''; $('#s-nome').textContent=p.label;
    var meta='<span><b>'+esc(periodo(p))+'</b></span>'; if(p.birthplaceLabel) meta+='<span>Nasceu em <b>'+esc(p.birthplaceLabel)+'</b></span>'; $('#s-meta').innerHTML=meta;
    $('#s-tags').innerHTML=(p.occupationLabels||[]).map(function(o){return '<span>'+esc(o)+'</span>'}).join('');
    $('#s-bio').textContent=p.extract||p.desc;
    $('#s-imp').textContent=x.imp||''; $('#s-imp-b').hidden=!x.imp;
    var inc=$('#s-incerteza'); inc.hidden=!x.incerteza; inc.textContent=x.incerteza||'';
    $('#s-sabia').innerHTML=x.sabia?'<b>Você sabia?</b>'+esc(x.sabia):''; $('#s-sabia').hidden=!x.sabia;
    $('#s-conq').innerHTML=(x.conq||[]).map(function(c){return '<li>'+esc(c)+'</li>'}).join(''); $('#s-conq-b').hidden=!(x.conq&&x.conq.length);
    var links=[]; if(p.wikiurl) links.push('<a href="'+esc(p.wikiurl)+'" target="_blank" rel="noopener">Wikipédia</a>'); if(p.qid) links.push('<a href="https://www.wikidata.org/wiki/'+esc(p.qid)+'" target="_blank" rel="noopener">Wikidata</a>'); links.push('<a href="https://enciclopedia.itaucultural.org.br/busca?q='+encodeURIComponent(p.label)+'" target="_blank" rel="noopener">Itaú Cultural</a>'); links.push('<a href="https://www.geledes.org.br/?s='+encodeURIComponent(p.label)+'" target="_blank" rel="noopener">Geledés</a>');
    $('#s-links').innerHTML='<span>Fontes e referências:</span> '+links.join(' · ');
    var vis=lista.filter(function(i){return visivel(pessoas[i])}); var i=vis.indexOf(id); if(i<0){vis=lista;i=lista.indexOf(id);}
    var ant=vis[(i-1+vis.length)%vis.length], prox=vis[(i+1)%vis.length];
    $('#s-ant').setAttribute('data-pessoa',ant); $('#s-ant').textContent='← '+pessoas[ant].label; $('#s-prox').setAttribute('data-pessoa',prox); $('#s-prox').textContent=pessoas[prox].label+' →';
    if(!d.open) d.showModal(); $('.sala-tx').scrollTop=0;
  }
  document.addEventListener('click',function(e){
    var f=e.target.closest('[data-filtro]'); if(f){filtro=f.getAttribute('data-filtro');filtros();grade();return;}
    var b=e.target.closest('[data-pessoa]'); if(b){ if(b.tagName==='A'){ e.preventDefault(); if(location.hash!=='#museu') location.hash='#museu'; } abrir(b.getAttribute('data-pessoa')); return; }
    if(e.target.closest('#s-fechar')){$('#sala').close();return;}
    var d=e.target.closest('dialog.sala'); if(d&&e.target===d) d.close();
  });
  document.addEventListener('keydown',function(e){var d=$('#sala'); if(!d||!d.open) return; if(e.key==='ArrowRight') $('#s-prox').click(); if(e.key==='ArrowLeft') $('#s-ant').click();});
  var inp=$('#museu-busca'); if(inp) inp.addEventListener('input',function(){busca=inp.value.trim().toLowerCase();grade();});
  filtros(); grade(); faixa();
  return {abrir:abrir};
})();

/* ============ VÍDEOS (YouTube Data API v3 via /api/youtube) ============ */
var VIDEOS=(function(){
  var grid=$('#videos-grid'), estado=$('#videos-estado'), mais=$('#videos-mais'), form=$('#videos-form'), inp=$('#videos-q'), temas=$('#videos-temas');
  if(!grid) return {tema:function(){}};
  var q='', token=null, itens=[], carregando=false, temaAtual=-1;
  var TTL=6*3600*1000;
  // A Vercel corrompe acentos na query string; a busca vai em base64url (só ASCII).
  function b64url(s){ var bytes=new TextEncoder().encode(s), bin=''; for(var i=0;i<bytes.length;i++) bin+=String.fromCharCode(bytes[i]); return btoa(bin).replace(/[+]/g,'-').replace(/[/]/g,'_').replace(/=+$/,''); }
  function cacheGet(k){try{var c=JSON.parse(sessionStorage.getItem('yt:'+k)); if(c&&Date.now()-c.t<TTL) return c.v;}catch(e){} return null;}
  function cacheSet(k,v){try{sessionStorage.setItem('yt:'+k,JSON.stringify({t:Date.now(),v:v}));}catch(e){}}
  function chips(){ temas.innerHTML=VIDEO_TEMAS.map(function(t,i){return '<button class="chip" type="button" data-tema="'+i+'" aria-pressed="'+(i===temaAtual)+'">'+esc(t.t)+'</button>'}).join(''); }
  function esqueleto(n){var h='';for(var i=0;i<n;i++)h+='<div class="video-card esq" aria-hidden="true"><div class="thumb"></div><div class="tx"><i style="width:90%"></i><i style="width:60%"></i><i style="width:40%"></i></div></div>';return h;}
  function mostrarEstado(tipo,msg){
    estado.hidden=false; mais.hidden=true;
    if(tipo==='nao-configurado') estado.innerHTML='<h3>Integração com o YouTube ainda não ativada</h3><p>Esta seção busca vídeos reais pela YouTube Data API v3 por meio de uma função no servidor, para que a chave da API nunca fique exposta no site. Para ativar, crie uma chave no Google Cloud e defina a variável de ambiente <code>YOUTUBE_API_KEY</code> no projeto da Vercel (veja o README).</p><p>Enquanto isso, você pode pesquisar o tema diretamente no YouTube:</p><a class="btn linha pq" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query='+encodeURIComponent(q||'consciência negra história')+'">Abrir no YouTube ↗</a>';
    else if(tipo==='vazio') estado.innerHTML='<h3>Nenhum vídeo encontrado</h3><p>Tente outras palavras, como "quilombo", "abolição" ou "Lélia Gonzalez", ou escolha um dos temas acima.</p>';
    else estado.innerHTML='<h3>Não foi possível carregar os vídeos</h3><p>'+esc(msg||'Houve um problema na comunicação com o YouTube. Tente novamente em alguns instantes.')+'</p><button class="btn linha pq" type="button" id="videos-retry">Tentar de novo</button>';
  }
  function card(v){return '<button class="video-card" type="button" data-video="'+esc(v.id)+'" data-titulo="'+esc(v.title)+'" data-canal="'+esc(v.channel)+'"><div class="thumb"><img src="'+esc(v.thumb)+'" alt="" loading="lazy"><span class="play" aria-hidden="true"></span>'+(v.duration?'<span class="dur">'+esc(v.duration)+'</span>':'')+'</div><div class="tx"><p class="tit">'+esc(v.title)+'</p><span class="canal">'+esc(v.channel)+'</span>'+(v.publishedAt?'<span class="data">'+esc(formatar(v.publishedAt))+'</span>':'')+'<p>'+esc(v.description||'')+'</p></div></button>';}
  function formatar(iso){try{var d=new Date(iso);return d.toLocaleDateString('pt-BR',{day:'2-digit',month:'short',year:'numeric'});}catch(e){return ''}}
  function render(){ grid.innerHTML=itens.map(card).join(''); estado.hidden=true; mais.hidden=!token; }
  function buscar(novaQ,proxima){
    if(carregando) return; q=novaQ; if(!proxima){token=null;itens=[];}
    if(!q){ mostrarEstado('vazio'); grid.innerHTML=''; return; }
    var k=q+'|'+(token||''); var c=cacheGet(k);
    if(c){ aplicar(c); return; }
    carregando=true; estado.hidden=true; mais.hidden=true; if(!proxima) grid.innerHTML=esqueleto(6); else mais.querySelector('button').disabled=true;
    var ctrl=('AbortController' in window)?new AbortController():null; var tm=setTimeout(function(){ctrl&&ctrl.abort()},15000);
    fetch('/api/youtube?qb='+b64url(q)+(token?'&pageToken='+encodeURIComponent(token):''),{signal:ctrl?ctrl.signal:undefined,headers:{'Accept':'application/json'}})
     .then(function(r){ clearTimeout(tm); return r.text().then(function(t){ var j=null; try{ j=JSON.parse(t); }catch(e){} return {ok:r.ok,status:r.status,j:j}; }); })
     .then(function(r){
        carregando=false;
        if(r.status===404||(r.j&&r.j.error==='not_configured')||(r.status===503)){ grid.innerHTML=''; mostrarEstado('nao-configurado'); return; }
        if(!r.ok||!r.j){ grid.innerHTML=''; mostrarEstado('erro',r.j&&r.j.message); return; }
        cacheSet(k,r.j); aplicar(r.j);
     })
     .catch(function(err){ carregando=false; grid.innerHTML=''; mostrarEstado('erro',err&&err.name==='AbortError'?'A busca demorou demais. Verifique sua conexão.':null); });
  }
  function aplicar(j){ var novos=(j.items||[]).filter(function(v){return v.embeddable!==false}); itens=itens.concat(novos); token=j.nextPageToken||null; if(!itens.length){grid.innerHTML='';mostrarEstado('vazio');return;} render(); if(mais.querySelector('button')) mais.querySelector('button').disabled=false; }
  function tema(i){ temaAtual=i; chips(); inp.value=''; buscar(VIDEO_TEMAS[i].q,false); }
  form.addEventListener('submit',function(e){e.preventDefault(); temaAtual=-1; chips(); buscar(inp.value.trim(),false);});
  document.addEventListener('click',function(e){
    var t=e.target.closest('[data-tema]'); if(t){ tema(+t.getAttribute('data-tema')); if(location.hash.indexOf('#videos')!==0) location.hash='#videos'; return; }
    if(e.target.closest('#videos-mais button')){ buscar(q,true); return; }
    if(e.target.closest('#videos-retry')){ buscar(q,false); return; }
    var v=e.target.closest('[data-video]'); if(v){ tocar(v.getAttribute('data-video'),v.getAttribute('data-titulo'),v.getAttribute('data-canal')); return; }
    if(e.target.closest('#player-fechar')){ fecharPlayer(); return; }
    var d=e.target.closest('dialog.player'); if(d&&e.target===d) fecharPlayer();
  });
  function tocar(id,titulo,canal){ var d=$('#player'); $('#player-tela').innerHTML='<iframe src="https://www.youtube-nocookie.com/embed/'+encodeURIComponent(id)+'?autoplay=1&rel=0&hl=pt-BR" title="'+esc(titulo)+'" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>'; $('#player-titulo').textContent=titulo; $('#player-canal').textContent=canal; d.showModal(); }
  function fecharPlayer(){ var d=$('#player'); if(d.open) d.close(); $('#player-tela').innerHTML=''; }
  $('#player').addEventListener('close',function(){ $('#player-tela').innerHTML=''; });
  chips();
  var vazio=$('#v-videos'); if(vazio){ var once=false; var obs=function(){ if(once) return; if(vazio.classList.contains('on')){ once=true; if(!itens.length&&temaAtual<0&&!q) tema(0); } }; window.addEventListener('hashchange',obs); obs(); }
  return {tema:tema};
})();

/* ============ QUIZ ============ */
(function(){
  var caixa=$('#quiz-caixa'); if(!caixa) return;
  var perguntas=[], i=0, pontos=0, acertos=0, seq=0, melhorSeq=0, porCat={}, cat='Todas', tam=10, respondido=false;
  function intro(){
    var melhor=LS('quiz-melhor');
    caixa.innerHTML='<div class="quiz-intro"><p class="eyebrow sem">Você conhece essa história?</p><h2 class="t3" style="margin-top:8px">'+QUIZ.length+' perguntas, quatro alternativas, uma explicação depois de cada resposta.</h2><p class="lead" style="margin-top:10px">Cada acerto vale 10 pontos, mais um bônus por sequência. O importante não é a pontuação: é o contexto de cada resposta.</p>'+
      '<div class="conf"><div><p class="eyebrow sem" style="margin-bottom:8px">Tema</p><div class="chips" id="quiz-cats">'+['Todas'].concat(QCATS).map(function(c){return '<button class="chip" type="button" data-qcat="'+esc(c)+'" aria-pressed="'+(c===cat)+'">'+esc(c)+'</button>'}).join('')+'</div></div>'+
      '<div><p class="eyebrow sem" style="margin-bottom:8px">Tamanho da rodada</p><div class="chips" id="quiz-tam"><button class="chip" type="button" data-qtam="10" aria-pressed="'+(tam===10)+'">10 perguntas</button><button class="chip" type="button" data-qtam="0" aria-pressed="'+(tam===0)+'">Todas do tema</button></div></div></div>'+
      '<div class="acoes" style="margin-top:26px"><button class="btn" type="button" id="quiz-comecar">Começar <span class="seta">→</span></button>'+(melhor?'<span class="lead" style="font-size:.9rem">Seu melhor: '+melhor.p+' pontos ('+melhor.a+'/'+melhor.n+')</span>':'')+'</div></div>';
  }
  function comecar(){
    var base=cat==='Todas'?QUIZ:QUIZ.filter(function(q){return q.cat===cat}); perguntas=embaralhar(base); if(tam) perguntas=perguntas.slice(0,tam);
    i=0;pontos=0;acertos=0;seq=0;melhorSeq=0;porCat={}; pergunta();
  }
  function pergunta(){
    respondido=false; var p=perguntas[i], ordem=embaralhar([0,1,2,3]);
    caixa.innerHTML='<div class="topo-q"><span>Pergunta <b>'+(i+1)+'</b> de '+perguntas.length+'</span><div class="pontos"><span><i>'+pontos+'</i> pontos</span><span><i>'+seq+'</i> em sequência</span></div></div><div class="barra-prog"><i style="transform:scaleX('+(i/perguntas.length)+')"></i></div>'+
      '<p class="eyebrow cat-q">'+esc(p.cat)+'</p><h2 class="pergunta">'+esc(p.q)+'</h2><div class="opcoes" id="opcoes">'+ordem.map(function(o,k){return '<button type="button" data-op="'+o+'"><i>'+'ABCD'[k]+'</i><span>'+esc(p.o[o])+'</span></button>'}).join('')+'</div><div id="explica"></div><div class="pe-q" id="pe-q"></div>';
  }
  function responder(o){
    if(respondido) return; respondido=true; var p=perguntas[i], certo=o===p.c;
    porCat[p.cat]=porCat[p.cat]||{a:0,n:0}; porCat[p.cat].n++;
    if(certo){acertos++;seq++;melhorSeq=Math.max(melhorSeq,seq);pontos+=10+Math.min(seq-1,5)*2;porCat[p.cat].a++;} else seq=0;
    $$('#opcoes button').forEach(function(b){var v=+b.getAttribute('data-op'); b.disabled=true; if(v===p.c) b.classList.add('certa'); else if(v===o) b.classList.add('errada');});
    $('#explica').innerHTML='<div class="explica"><b>'+(certo?'Certo! ':'Não é essa. ')+'</b><p>'+esc(p.e)+'</p>'+(p.f?'<span class="fonte-q">Fonte: '+esc(p.f)+'</span>':'')+'</div>';
    $('#pe-q').innerHTML='<button class="btn" type="button" id="quiz-prox">'+(i<perguntas.length-1?'Próxima pergunta →':'Ver resultado →')+'</button>';
    $('.topo-q .pontos').innerHTML='<span><i>'+pontos+'</i> pontos</span><span><i>'+seq+'</i> em sequência</span>';
    $('#quiz-prox').focus();
  }
  function resultado(){
    var n=perguntas.length, pct=acertos/n, msg=pct===1?'Impecável. Você conhece essa história.':pct>=.7?'Muito bom. Agora conte para alguém o que aprendeu.':pct>=.4?'Bom começo. As explicações são o melhor do jogo: releia e tente de novo.':'A história ainda tem muito a te contar. Explore o museu e a linha do tempo e volte aqui.';
    var melhor=LS('quiz-melhor'); if(!melhor||pontos>melhor.p) LS('quiz-melhor',{p:pontos,a:acertos,n:n});
    caixa.innerHTML='<div class="resultado"><p class="eyebrow sem" style="justify-content:center">Resultado</p><div class="num-grande">'+pontos+'</div><h2>'+acertos+' de '+n+' acertos'+(melhorSeq>=3?' · sequência máxima de '+melhorSeq:'')+'</h2><p>'+msg+'</p><ul class="cats">'+Object.keys(porCat).map(function(c){return '<li><b>'+porCat[c].a+'/'+porCat[c].n+'</b>'+esc(c)+'</li>'}).join('')+'</ul><div class="acoes"><button class="btn" type="button" id="quiz-denovo">Jogar de novo</button><button class="btn linha" type="button" id="quiz-share">Copiar resultado</button><a class="btn texto" href="#museu">Explorar o museu →</a></div></div>';
  }
  document.addEventListener('click',function(e){
    var c=e.target.closest('[data-qcat]'); if(c){cat=c.getAttribute('data-qcat');intro();return;}
    var t=e.target.closest('[data-qtam]'); if(t){tam=+t.getAttribute('data-qtam');intro();return;}
    if(e.target.closest('#quiz-comecar')){comecar();return;}
    var o=e.target.closest('#opcoes button'); if(o){responder(+o.getAttribute('data-op'));return;}
    if(e.target.closest('#quiz-prox')){ i++; if(i<perguntas.length) pergunta(); else resultado(); caixa.scrollIntoView({block:'start',behavior:'smooth'}); return; }
    if(e.target.closest('#quiz-denovo')){intro();return;}
    if(e.target.closest('#quiz-share')){ var t2='Fiz '+pontos+' pontos ('+acertos+'/'+perguntas.length+') no quiz "Você conhece essa história?" do site Nós Também Existimos. '+location.origin+location.pathname+'#quiz'; copiar(t2); return; }
  });
  function copiar(t){ if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(t).then(function(){toast('Resultado copiado')},function(){prompt('Copie o texto:',t)}); } else prompt('Copie o texto:',t); }
  intro();
})();

/* ============ E SE FOSSE COM VOCÊ? ============ */
(function(){
  var cx=$('#cena'); if(!cx) return;
  var i=0, emp=0, max=CENAS.length*2;
  function intro(){ cx.innerHTML='<p class="onde">História interativa</p><p class="narr">Seis situações fictícias, inspiradas em relatos reais de escolas brasileiras. Em cada uma, você escolhe como reagir. Não existe nota: existe o que cada escolha provoca em quem está do outro lado.</p><p class="lead" style="margin-top:14px">O objetivo não é culpar ninguém, e sim treinar o olhar: reconhecer o racismo, apoiar quem é atingido e saber intervir com segurança.</p><div class="acoes" style="margin-top:22px"><button class="btn" type="button" id="cena-comecar">Começar <span class="seta">→</span></button></div>'; }
  function cena(){
    var c=CENAS[i];
    cx.innerHTML='<p class="onde">Cena '+(i+1)+' de '+CENAS.length+' · '+esc(c.onde)+'</p><p class="narr">'+esc(c.txt)+'</p><p class="perg">'+esc(c.perg)+'</p><div class="opcoes" id="cena-op">'+c.op.map(function(o,k){return '<button type="button" data-cop="'+k+'"><i>'+'ABCD'[k]+'</i><span>'+esc(o.t)+'</span></button>'}).join('')+'</div><div id="cena-cons"></div><div class="empatia"><span>Empatia</span><span class="m"><i style="transform:scaleX('+(emp/max)+')"></i></span><span>'+emp+'/'+max+'</span></div>';
  }
  function escolher(k){
    var c=CENAS[i], o=c.op[k]; emp+=o.p;
    $$('#cena-op button').forEach(function(b){b.disabled=true; if(+b.getAttribute('data-cop')===k) b.classList.add(o.p===2?'certa':o.p===1?'':'errada');});
    $('#cena-cons').innerHTML='<div class="consequencia"><div class="c"><small>O que acontece</small>'+esc(o.c)+'</div><div class="e"><b>'+(o.p===2?'Essa é a melhor saída.':o.p===1?'Ajuda, mas pode ir além.':'Repare no efeito.')+'</b>'+esc(o.e)+'</div><div class="acoes"><button class="btn" type="button" id="cena-prox">'+(i<CENAS.length-1?'Próxima cena →':'Ver o final →')+'</button></div></div>';
    $('.empatia .m i').style.transform='scaleX('+(emp/max)+')'; $('.empatia span:last-child').textContent=emp+'/'+max; $('#cena-prox').focus();
  }
  function fim(){
    var pct=emp/max, msg=pct>=.85?'Você agiu como aliado: nomeou o problema, apoiou quem foi atingido e não deixou passar.':pct>=.5?'Você se importou e agiu em várias situações. O próximo passo é se posicionar na hora, para que o grupo ouça.':'Muitas vezes o silêncio pareceu mais fácil. Ele é, para quem não é alvo. Volte às cenas e repare em quem fica sozinho quando ninguém fala.';
    cx.innerHTML='<div class="hist-fim"><p class="onde">Fim</p><p class="narr">'+msg+'</p><div class="empatia"><span>Empatia</span><span class="m"><i style="transform:scaleX('+pct+')"></i></span><span>'+emp+'/'+max+'</span></div><div class="lei"><b>O que a lei diz</b>Racismo é crime inafiançável e imprescritível (Constituição, art. 5º, XLII; Lei 7.716/1989). Desde 2023, a injúria racial também é racismo (Lei 14.532). Na escola, a Lei 10.639/2003 garante o ensino da história afro-brasileira.</div><div class="lei"><b>Como denunciar</b>Disque 100 (Direitos Humanos), delegacia ou Ministério Público. Na escola, procure a coordenação, um professor de confiança ou o grêmio. Guarde prints e registre datas: isso protege a vítima.</div><div class="acoes" style="margin-top:20px"><button class="btn" type="button" id="cena-denovo">Jogar de novo</button><a class="btn linha" href="#quiz">Ir para o quiz</a></div></div>';
  }
  document.addEventListener('click',function(e){
    if(e.target.closest('#cena-comecar')){i=0;emp=0;cena();return;}
    var o=e.target.closest('[data-cop]'); if(o){escolher(+o.getAttribute('data-cop'));return;}
    if(e.target.closest('#cena-prox')){i++; if(i<CENAS.length) cena(); else fim(); cx.scrollIntoView({block:'start',behavior:'smooth'}); return;}
    if(e.target.closest('#cena-denovo')){intro();return;}
  });
  intro();
})();

/* ============ CULTURA ============ */
(function(){
  var l=$('#cult-lista'); if(l){
    l.innerHTML=CULTURA.map(function(c,i){return '<li class="cult-item rv" id="cultura-'+i+'"><figure><img src="img/'+c.img+'.jpg" alt="'+esc(c.t)+'" loading="lazy"'+(c.pos?' style="object-position:'+c.pos+'"':'')+'><figcaption>'+esc(c.cred)+'</figcaption></figure><div><span class="n">'+(i<9?'0':'')+(i+1)+'</span><h3>'+esc(c.t)+'</h3><p class="intro">'+esc(c.intro)+'</p><dl><dt>Origem e contexto</dt><dd>'+esc(c.origem)+'</dd><dt>Importância cultural</dt><dd>'+esc(c.imp)+'</dd></dl><p class="eyebrow sem" style="margin-top:14px">Curiosidades</p><ul class="curios">'+c.cur.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul><div class="mais">'+c.mais.map(function(m){return '<a class="btn linha pq" href="'+esc(m.u)+'" target="_blank" rel="noopener">'+esc(m.t)+' ↗</a>'}).join('')+'</div></div></li>'}).join('');
  }
  var h=$('#cultura-home-lista'); if(h) h.innerHTML=CULTURA.slice(0,6).map(function(c,i){return '<a href="#cultura"><small>0'+(i+1)+'</small><b>'+esc(c.t)+'</b><span>'+esc(c.cur[0].slice(0,42))+'…</span></a>'}).join('');
  var nuvem=$('#nuvem'); if(nuvem){
    nuvem.innerHTML=embaralhar(PALAVRAS).map(function(p,i){return '<button type="button" data-palavra="'+esc(p[0])+'">'+esc(p[0])+'</button>'}).join('');
    nuvem.addEventListener('click',function(e){var b=e.target.closest('[data-palavra]'); if(!b) return; var w=b.getAttribute('data-palavra'), p=PALAVRAS.filter(function(x){return x[0]===w})[0]; $$('button',nuvem).forEach(function(x){x.classList.toggle('on',x===b)}); $('#sig').innerHTML='<b>'+esc(p[0])+'</b><small>'+esc(p[1])+'</small>'+esc(p[2]);});
  }
})();

/* ============ LINHA DO TEMPO ============ */
(function(){
  var tl=$('#tl'); if(!tl) return;
  tl.innerHTML=TEMPO.map(function(e){
    if(e.era) return '<li class="era rv"><span class="ano">'+esc(e.ano)+'</span><h3>'+esc(e.t)+'</h3><p>'+esc(e.d)+'</p>'+(e.ctx?'<p class="ctx" style="max-width:60ch;margin:12px auto 0;text-align:left"><small>Relação</small>'+esc(e.ctx)+'</p>':'')+(e.fonte?'<p class="fonte">Fonte: <a href="'+esc(e.fonte.u)+'" target="_blank" rel="noopener">'+esc(e.fonte.t)+'</a></p>':'')+(e.img?'<figure style="max-width:520px;margin:16px auto 0"><img src="img/'+e.img+'.jpg" alt="" loading="lazy"><figcaption>'+esc(e.cred||'')+'</figcaption></figure>':'')+'</li>';
    return '<li class="rv"><div class="ev"><span class="ano">'+esc(e.ano)+'</span><h3>'+esc(e.t)+'</h3><p>'+esc(e.d)+'</p>'+(e.ctx?'<p class="ctx"><small>Relação com outros acontecimentos</small>'+esc(e.ctx)+'</p>':'')+(e.img?'<figure><img src="img/'+e.img+'.jpg" alt="" loading="lazy"><figcaption>'+esc(e.cred||'')+'</figcaption></figure>':'')+(e.fonte?'<p class="fonte">Fonte: <a href="'+esc(e.fonte.u)+'" target="_blank" rel="noopener">'+esc(e.fonte.t)+'</a></p>':'')+'</div></li>';
  }).join('');
})();

/* ============ FONTES ============ */
(function(){
  var f=$('#fontes-lista'); if(f) f.innerHTML=FONTES.map(function(x){return '<li class="rv"><b>'+esc(x.t)+'</b><p>'+esc(x.d)+'</p><a href="'+esc(x.u)+'" target="_blank" rel="noopener">'+esc(x.u.replace(/^https?:\/\//,'').replace(/\/$/,''))+' ↗</a></li>'}).join('');
  var c=$('#creditos-img'); if(c) c.innerHTML=CREDITOS_IMG.map(function(x){return '<p>'+esc(x)+'</p>'}).join('')+PESSOAS.map(function(p){return '<p>'+esc(p.label)+': '+esc(p.credit)+'.</p>'}).join('');
  var r=$('#rodape-creditos'); if(r) r.textContent='Imagens do Wikimedia Commons e do Arquivo Nacional, com licenças livres indicadas na página de fontes. Dados biográficos: Wikidata (CC0) e Wikipédia em português (CC BY-SA 4.0), consultados em 12 de novembro de 2026.';
})();

/* ============ NOSSA HISTÓRIA: roteiro, participantes e modo apresentação ============ */
(function(){
  var pl=$('#participantes'); if(pl) pl.innerHTML=PARTICIPANTES.map(function(p,i){return '<li><b>'+esc(p.nome)+'</b><span>'+esc(p.tema)+'</span></li>'}).join('');
  document.addEventListener('click',function(e){var b=e.target.closest('[data-ir]'); if(!b) return; var alvo=document.getElementById(b.getAttribute('data-ir')); if(alvo) alvo.scrollIntoView({block:'start',behavior:'smooth'});});
  var modo=$('#modo'); if(!modo) return;
  var slides=[], i=0;
  function montar(){
    slides=$$('.fala').map(function(f){return {num:f.getAttribute('data-num'),nome:f.getAttribute('data-nome'),tema:f.getAttribute('data-tema'),l:$$('.l',f).map(function(p){return p.textContent}),chave:($('.chave',f)||{}).textContent||''}});
    slides.push({todos:true});
  }
  function mostrar(){
    var s=slides[i], h;
    if(s.todos) h='<div class="in"><span class="num">Encerramento · Todos juntos</span><p class="grito" style="margin-top:14px">Nós também existimos!</p><p class="l">Nossa história merece ser conhecida, nossa cultura valorizada e nossos direitos respeitados! Contar a nossa história também é combater o racismo!</p></div>';
    else h='<div class="in"><span class="num">Fala '+esc(s.num)+' de 7</span><h2>'+esc(s.nome)+'</h2><p class="tema">'+esc(s.tema)+'</p>'+s.l.map(function(t){return '<p class="l">'+esc(t)+'</p>'}).join('')+'<p class="chave">'+esc(s.chave)+'</p></div>';
    $('#slide').innerHTML=h; $('#contador').textContent=(i+1)+' / '+slides.length;
    $('#pontos').innerHTML=slides.map(function(_,k){return '<i class="'+(k===i?'on':'')+'"></i>'}).join('');
    $('#ant').disabled=i===0; $('#prox').disabled=i===slides.length-1;
  }
  function abrir(){ montar(); i=0; modo.hidden=false; document.body.classList.add('travado'); mostrar(); $('#fechar').focus(); if(modo.requestFullscreen) modo.requestFullscreen().catch(function(){}); }
  function fechar(){ modo.hidden=true; document.body.classList.remove('travado'); if(document.fullscreenElement) document.exitFullscreen().catch(function(){}); }
  document.addEventListener('click',function(e){ if(e.target.closest('[data-abrir]')) abrir(); else if(e.target.closest('#fechar')) fechar(); else if(e.target.closest('#prox')){i=Math.min(slides.length-1,i+1);mostrar();} else if(e.target.closest('#ant')){i=Math.max(0,i-1);mostrar();} });
  document.addEventListener('keydown',function(e){ if(modo.hidden) return; if(e.key==='ArrowRight'||e.key===' '){e.preventDefault();i=Math.min(slides.length-1,i+1);mostrar();} else if(e.key==='ArrowLeft'){e.preventDefault();i=Math.max(0,i-1);mostrar();} else if(e.key==='Escape') fechar(); });
})();

/* ============ NOSSA HISTÓRIA: ilustrações das falas (motor da HQ) ============ */
(function(){
  if(!window.HQ) return;
  var A=.75, CENAS_FALAS=[
    {id:'fala-1',bg:'teatro',alt:'Uma atriz negra no centro do palco, sob a luz',pers:[{p:'atriz',x:200,y:300,s:.95,pose:'bracos',emo:'feliz'},{p:'ayo',x:330,y:296,s:.6,pose:'punho',emo:'feliz',flip:true}]},
    {id:'fala-2',bg:'savana',hora:'tarde',alt:'Um sábio mostra um manuscrito a Ayo diante de um baobá',pers:[{p:'sabio',x:140,y:296,s:A,pose:'segurar',emo:'feliz'},{p:'ayo',x:300,y:296,s:A,pose:'parado',emo:'surpresa',flip:true}]},
    {id:'fala-3',bg:'cidadehoje',alt:'Lélia Gonzalez, Sueli Carneiro e Conceição Evaristo lado a lado',pers:[{p:'lelia',x:90,y:296,s:A,pose:'apontar',emo:'determinado'},{p:'sueli',x:200,y:296,s:A,pose:'parado',emo:'feliz'},{p:'conceicao',x:310,y:296,s:A,pose:'segurar',emo:'feliz',flip:true}]},
    {id:'fala-4',bg:'escola',alt:'Na sala de aula, Ayo se posiciona diante de um comentário racista',pers:[{p:'colega4',x:110,y:296,s:A,pose:'apontar',emo:'raiva'},{p:'colega3',x:230,y:296,s:A,pose:'boca',emo:'triste'},{p:'ayo',x:330,y:296,s:A,pose:'punho',emo:'determinado',flip:true}],bal:[{de:2,x:300,y:70,t:'Isso não é piada. É ofensa.'}]},
    {id:'fala-5',bg:'roda',hora:'tarde',alt:'Roda de samba e capoeira',obj:[['tambor',70,296,.8]],pers:[{p:'sambista',x:170,y:296,s:A,pose:'dancando',emo:'feliz'},{p:'capoeirista',x:300,y:300,s:A,pose:'ginga',emo:'feliz',flip:true}]},
    {id:'fala-6',bg:'escola',alt:'Uma professora e uma criança diante do quadro',pers:[{p:'professora',x:120,y:296,s:A,pose:'apontar',emo:'feliz'},{p:'crianca',x:250,y:296,s:.6,pose:'bracos',emo:'feliz',flip:true},{p:'colega2',x:330,y:296,s:.6,pose:'punho',emo:'feliz',flip:true}]},
    {id:'fala-7',bg:'manifestacao',alt:'Ayo e colegas erguem o punho numa manifestação',pers:[{p:'manif1',x:120,y:296,s:A,pose:'punho',emo:'determinado',cartaz:'NÓS|EXISTIMOS'},{p:'ayo',x:250,y:296,s:A,pose:'punho',emo:'feliz'},{p:'manif3',x:340,y:296,s:A,pose:'punho',emo:'feliz',flip:true,cartaz:'RESPEITO'}]}
  ];
  $$('.fala figure[data-cena]').forEach(function(f){var c=CENAS_FALAS[+f.getAttribute('data-cena')]; if(c) f.innerHTML=HQ.painelSVG(c,'hq');});
})();

/* ============ INÍCIO: prévia da HQ ============ */
(function(){
  var q=$('#hq-previa'); if(q&&window.HQ) q.innerHTML=HQ.painelSVG(HQ.CAPS[2].pags[0][1],'hq','3-1-2');
  var t=$('#videos-home-temas'); if(t) t.innerHTML=VIDEO_TEMAS.slice(0,6).map(function(x,i){return '<a class="chip" href="#videos/'+i+'">'+esc(x.t)+'</a>'}).join('');
})();

if(window.HQ) HQ.init();
rota();
})();
