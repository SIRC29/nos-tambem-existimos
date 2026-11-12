/* =====================================================================
   VOZES DA RESISTÊNCIA — motor da história em quadrinhos
   Ilustrações vetoriais originais geradas em SVG a partir de uma
   descrição de cena. Os mesmos personagens (Ayo, Vó Benedita e as
   figuras históricas) são desenhados sempre pelas mesmas funções, o
   que garante consistência visual entre os quadros. O "modo mangá"
   usa outra direção de arte: preto e branco, retículas (screentone),
   olhos grandes, linhas de velocidade e onomatopeias.
   ===================================================================== */
(function(){
'use strict';

var MODO='hq'; // 'hq' | 'manga'
var INK='#141211';

/* ---------- cor e modo ---------- */
var MANGA_MAP={
  '#6B4226':'url(#hq-tM)','#5A3A2A':'url(#hq-tM)','#4E2E1C':'url(#hq-tD)','#8A5A3A':'url(#hq-tL)','#D9B38C':'#fff',
  '#2F5D3A':'#fff','#2A3A5C':'url(#hq-tD)','#541F29':'url(#hq-tD)','#C6A46A':'url(#hq-tL)','#E9DFCF':'#fff','#F5F0E8':'#fff',
  '#72513D':'url(#hq-tM)','#D9C9A8':'#fff','#C98A5A':'url(#hq-tL)','#1F2538':'#111','#7A8A4A':'url(#hq-tL)','#2E5A6B':'url(#hq-tM)',
  '#A89880':'url(#hq-tL)','#C9C2B4':'#fff','#B8A98C':'url(#hq-tL)','#E8C9A0':'#fff','#4A3A2A':'url(#hq-tD)','#8A7A6A':'url(#hq-tL)',
  '#F2C14E':'#fff','#9A6B3A':'url(#hq-tM)','#5C7A3A':'url(#hq-tM)','#3B5A2A':'url(#hq-tD)','#CFC2A5':'#fff','#6A5A4A':'url(#hq-tM)',
  '#B9654A':'url(#hq-tL)','#3A1A1A':'#111','#D8CFC0':'#fff','#E0A040':'url(#hq-tL)','#8C2F2F':'url(#hq-tD)','#4F9B6B':'url(#hq-tM)'
};
function lum(h){var r=parseInt(h.slice(1,3),16),g=parseInt(h.slice(3,5),16),b=parseInt(h.slice(5,7),16);return (0.299*r+0.587*g+0.114*b)/255}
function F(h){
  if(MODO!=='manga'||!h||h[0]!=='#') return h;
  if(MANGA_MAP[h]) return MANGA_MAP[h];
  var l=lum(h); return l<.14?'#000':l<.36?'url(#hq-tD)':l<.6?'url(#hq-tM)':l<.82?'url(#hq-tL)':'#fff';
}
function ink(){return MODO==='manga'?'#000':INK}
function sw(){return MODO==='manga'?3:2.4}
function O(w){return ' stroke="'+ink()+'" stroke-width="'+(w||sw())+'" stroke-linejoin="round" stroke-linecap="round"'}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}

/* ---------- primitivas ---------- */
function rect(x,y,w,h,c,o){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+F(c)+'"'+(o||'')+'/>'}
function circ(cx,cy,r,c,o){return '<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="'+F(c)+'"'+(o||'')+'/>'}
function ell(cx,cy,rx,ry,c,o){return '<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" fill="'+F(c)+'"'+(o||'')+'/>'}
function path(d,c,o){return '<path d="'+d+'" fill="'+(c==null?'none':F(c))+'"'+(o||'')+'/>'}
function line(x1,y1,x2,y2,c,w,o){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+F(c)+'" stroke-width="'+w+'" stroke-linecap="round"'+(o||'')+'/>'}
function poly(pts,c,o){return '<polygon points="'+pts+'" fill="'+F(c)+'"'+(o||'')+'/>'}
function g(inner,o){return '<g'+(o||'')+'>'+inner+'</g>'}
function limb(x1,y1,x2,y2,c,w){return line(x1,y1,x2,y2,ink(),w+5)+line(x1,y1,x2,y2,c,w)}
function txt(x,y,t,o){return '<text x="'+x+'" y="'+y+'"'+(o||'')+'>'+esc(t)+'</text>'}

/* ---------- personagens (elenco fixo) ---------- */
var PERS={
  ayo:{skin:'#6B4226',hair:'afro',hairC:'#1A1412',top:'#2F5D3A',shirt:'#F5F0E8',bottom:'#2A3A5C',shoes:'#F5F0E8',acc:['faixa']},
  vo:{skin:'#5A3A2A',hair:'coque',hairC:'#C9C2B4',top:'#541F29',dress:true,shawl:'#E9DFCF',acc:['oculos']},
  zumbi:{skin:'#4E2E1C',hair:'curto',hairC:'#1A1412',top:null,bottom:'#E9DFCF',acc:['colar'],prop:'lanca'},
  dandara:{skin:'#5A3A2A',hair:'turbante',hairC:'#C6A46A',top:'#E9DFCF',dress:true,acc:['colar'],prop:'lanca'},
  gama:{skin:'#4E2E1C',hair:'curto',hairC:'#1A1412',beard:true,top:'#1B1816',shirt:'#F5F0E8',bottom:'#1B1816',acc:['oculos'],prop:'livro'},
  machado:{skin:'#5A3A2A',hair:'curto',hairC:'#1A1412',beard:true,top:'#1B1816',shirt:'#F5F0E8',bottom:'#1B1816',acc:['oculos']},
  carolina:{skin:'#5A3A2A',hair:'lenco',hairC:'#E9DFCF',top:'#72513D',dress:true,prop:'caderno'},
  abdias:{skin:'#4E2E1C',hair:'curto',hairC:'#1A1412',top:'#2A3A5C',shirt:'#F5F0E8',bottom:'#1B1816'},
  chiquinha:{skin:'#8A5A3A',hair:'coque',hairC:'#1A1412',top:'#541F29',dress:true,prop:'batuta'},
  milton:{skin:'#5A3A2A',hair:'grisalho',hairC:'#C9C2B4',top:'#4A3A2A',shirt:'#F5F0E8',bottom:'#1B1816',acc:['oculos'],prop:'livro'},
  lelia:{skin:'#6B4226',hair:'afro',hairC:'#1A1412',top:'#C6A46A',dress:true},
  conceicao:{skin:'#5A3A2A',hair:'cabelo-longo',hairC:'#1A1412',top:'#E9DFCF',dress:true,prop:'livro'},
  marielle:{skin:'#6B4226',hair:'cabelo-longo',hairC:'#1A1412',top:'#8C2F2F',shirt:'#F5F0E8',bottom:'#1B1816'},
  sueli:{skin:'#5A3A2A',hair:'trancas',hairC:'#1A1412',top:'#2A3A5C',dress:true},
  pele:{skin:'#5A3A2A',hair:'curto',hairC:'#1A1412',top:'#F2C14E',bottom:'#2A3A5C',shoes:'#1B1816',prop:'bola'},
  /* figuras genéricas */
  mercador:{skin:'#6B4226',hair:'gorro',hairC:'#C6A46A',top:'#C6A46A',dress:true},
  sabio:{skin:'#4E2E1C',hair:'turbante',hairC:'#F5F0E8',top:'#F5F0E8',dress:true,beard:true,prop:'livro'},
  rei:{skin:'#4E2E1C',hair:'coroa',hairC:'#C6A46A',top:'#541F29',dress:true,acc:['colar']},
  artesao:{skin:'#5A3A2A',hair:'curto',hairC:'#1A1412',top:'#72513D',bottom:'#A89880'},
  escravizado:{skin:'#4E2E1C',hair:'curto',hairC:'#1A1412',top:null,bottom:'#A89880'},
  escravizada:{skin:'#5A3A2A',hair:'lenco',hairC:'#A89880',top:'#A89880',dress:true},
  mulher:{skin:'#6B4226',hair:'turbante',hairC:'#E9DFCF',top:'#E9DFCF',dress:true,acc:['colar']},
  quilombola:{skin:'#4E2E1C',hair:'curto',hairC:'#1A1412',top:null,bottom:'#72513D',prop:'lanca'},
  quilombola2:{skin:'#6B4226',hair:'trancas',hairC:'#1A1412',top:'#E9DFCF',dress:true,prop:'cesto'},
  liberto:{skin:'#4E2E1C',hair:'curto',hairC:'#1A1412',top:'#A89880',bottom:'#4A3A2A'},
  liberta:{skin:'#5A3A2A',hair:'lenco',hairC:'#E9DFCF',top:'#8A7A6A',dress:true},
  crianca:{skin:'#6B4226',hair:'afro',hairC:'#1A1412',top:'#A89880',bottom:'#8A7A6A'},
  policial:{skin:'#D9B38C',hair:'chapeu',hairC:'#2A3A5C',top:'#2A3A5C',bottom:'#2A3A5C',shoes:'#1B1816'},
  capoeirista:{skin:'#4E2E1C',hair:'curto',hairC:'#1A1412',top:'#F5F0E8',bottom:'#F5F0E8'},
  sambista:{skin:'#6B4226',hair:'chapeu',hairC:'#F5F0E8',top:'#F5F0E8',bottom:'#F5F0E8',prop:'pandeiro'},
  sambista2:{skin:'#5A3A2A',hair:'turbante',hairC:'#C6A46A',top:'#C6A46A',dress:true},
  operario:{skin:'#4E2E1C',hair:'curto',hairC:'#1A1412',top:'#8A7A6A',bottom:'#4A3A2A'},
  operaria:{skin:'#6B4226',hair:'lenco',hairC:'#C6A46A',top:'#B8A98C',dress:true},
  ator:{skin:'#4E2E1C',hair:'curto',hairC:'#1A1412',top:'#E9DFCF',dress:true},
  atriz:{skin:'#6B4226',hair:'coque',hairC:'#1A1412',top:'#C6A46A',dress:true},
  manif1:{skin:'#5A3A2A',hair:'afro',hairC:'#1A1412',top:'#F5F0E8',bottom:'#2A3A5C',prop:'cartaz'},
  manif2:{skin:'#4E2E1C',hair:'curto',hairC:'#1A1412',top:'#8C2F2F',bottom:'#1B1816',prop:'cartaz'},
  manif3:{skin:'#6B4226',hair:'trancas',hairC:'#1A1412',top:'#C6A46A',dress:true,prop:'cartaz'},
  colega1:{skin:'#D9B38C',hair:'cabelo-longo',hairC:'#9A6B3A',top:'#F5F0E8',bottom:'#2A3A5C'},
  colega2:{skin:'#8A5A3A',hair:'curto',hairC:'#1A1412',top:'#F5F0E8',bottom:'#2A3A5C'},
  colega3:{skin:'#6B4226',hair:'trancas',hairC:'#1A1412',top:'#F5F0E8',bottom:'#2A3A5C'},
  colega4:{skin:'#E8C9A0',hair:'curto',hairC:'#4A3A2A',top:'#F5F0E8',bottom:'#2A3A5C'},
  professora:{skin:'#5A3A2A',hair:'coque',hairC:'#1A1412',top:'#541F29',dress:true,acc:['oculos']},
  jogador:{skin:'#4E2E1C',hair:'curto',hairC:'#1A1412',top:'#F5F0E8',bottom:'#2A3A5C',shoes:'#1B1816'},
  capoeirista2:{skin:'#6B4226',hair:'curto',hairC:'#1A1412',top:'#F5F0E8',bottom:'#F5F0E8'},
  baiana:{skin:'#5A3A2A',hair:'turbante',hairC:'#F5F0E8',top:'#F5F0E8',dress:true,acc:['colar']},
  ganhadeira:{skin:'#4E2E1C',hair:'lenco',hairC:'#E9DFCF',top:'#A89880',dress:true,prop:'cesto'}
};

var POSES={
  parado:{l:[[-9,-82,-11,0],[9,-82,11,0]],a:[[-22,-126,-28,-76],[22,-126,28,-76]]},
  andando:{l:[[-9,-82,-28,0],[9,-82,16,-2]],a:[[-22,-126,-4,-84],[22,-126,42,-102]]},
  correndo:{l:[[-9,-82,-46,-10],[9,-82,24,-2]],a:[[-22,-126,-48,-110],[22,-126,46,-146]],lean:-10},
  punho:{l:[[-9,-82,-11,0],[9,-82,11,0]],a:[[-22,-126,-28,-76],[22,-126,30,-188]]},
  apontar:{l:[[-9,-82,-11,0],[9,-82,11,0]],a:[[-22,-126,-28,-76],[22,-126,76,-134]]},
  bracos:{l:[[-9,-82,-11,0],[9,-82,11,0]],a:[[-22,-126,-66,-166],[22,-126,66,-166]]},
  segurar:{l:[[-9,-82,-11,0],[9,-82,11,0]],a:[[-22,-126,-12,-98],[22,-126,12,-98]]},
  boca:{l:[[-9,-82,-11,0],[9,-82,11,0]],a:[[-22,-126,-28,-76],[22,-126,8,-158]]},
  sentado:{l:[[-9,-58,-36,-56],[-36,-56,-36,0],[9,-58,-22,-54],[-22,-54,-22,0]],a:[[-22,-102,-34,-62],[22,-102,14,-68]],dy:24},
  dancando:{l:[[-9,-82,-32,-6],[9,-82,26,-14]],a:[[-22,-126,-58,-152],[22,-126,52,-102]],lean:6},
  ginga:{l:[[-9,-82,-50,-18],[9,-82,30,-2]],a:[[-22,-126,-60,-120],[22,-126,24,-170]],lean:-16},
  cabeca:{l:[[-9,-82,-11,0],[9,-82,11,0]],a:[[-22,-126,-30,-180],[22,-126,30,-180]]},
  abraco:{l:[[-9,-82,-11,0],[9,-82,11,0]],a:[[-22,-126,-40,-118],[22,-126,40,-118]]}
};

function cabelo(h,c,o){
  var s='';
  switch(h){
    case 'afro': s+=circ(0,-172,34,c,o)+circ(-26,-156,12,c,o)+circ(26,-156,12,c,o)+circ(-30,-182,11,c,o)+circ(30,-182,11,c,o)+circ(-16,-200,12,c,o)+circ(16,-200,12,c,o)+circ(0,-204,12,c,o); return {back:s,front:''};
    case 'curto': case 'grisalho': return {back:'',front:path('M-22.6,-176 A24,24 0 0 1 22.6,-176 Q0,-170 -22.6,-176 Z',c,o)};
    case 'coque': return {back:circ(0,-197,9,c,o),front:path('M-22.6,-176 A24,24 0 0 1 22.6,-176 Q0,-170 -22.6,-176 Z',c,o)};
    case 'turbante': return {back:'',front:path('M-26,-176 Q-32,-214 0,-212 Q32,-214 26,-176 Z',c,o)+circ(22,-200,6,c,o)+path('M-24,-186 Q0,-178 24,-186',null,O(1.6))};
    case 'lenco': return {back:'',front:path('M-25,-176 A25,25 0 0 1 25,-176 Q0,-168 -25,-176 Z',c,o)+path('M24,-178 l10,-8 -2,12 Z',c,o)};
    case 'chapeu': return {back:'',front:rect(-18,-214,36,30,c,o)+ell(0,-186,32,5,c,o)};
    case 'gorro': return {back:'',front:path('M-22,-176 L-17,-204 L17,-204 L22,-176 Z',c,o)};
    case 'coroa': return {back:'',front:path('M-22.6,-176 A24,24 0 0 1 22.6,-176 Q0,-170 -22.6,-176 Z','#1A1412',o)+path('M-22,-186 l0,-14 7,8 8,-12 7,12 8,-8 0,14 Z',c,o)};
    case 'trancas': return {back:line(-22,-176,-26,-130,c,5)+line(-14,-186,-18,-128,c,5)+line(22,-176,26,-130,c,5)+line(14,-186,18,-128,c,5),front:path('M-22.6,-176 A24,24 0 0 1 22.6,-176 Q0,-170 -22.6,-176 Z',c,o)};
    case 'cabelo-longo': return {back:path('M-26,-176 Q-34,-140 -26,-120 L-14,-124 Q-18,-150 -12,-176 Z',c,o)+path('M26,-176 Q34,-140 26,-120 L14,-124 Q18,-150 12,-176 Z',c,o),front:path('M-22.6,-176 A24,24 0 0 1 22.6,-176 Q0,-170 -22.6,-176 Z',c,o)};
    default: return {back:'',front:''};
  }
}

function rosto(emo,fl){
  var I=ink(), s='';
  var ex=1.5*fl; // olhar para a frente
  if(MODO==='manga'){
    s+=ell(-9,-169,6,8.5,'#fff',O(1.4))+ell(9,-169,6,8.5,'#fff',O(1.4));
    s+=ell(-9+ex,-168,3.8,6.4,'#000')+ell(9+ex,-168,3.8,6.4,'#000');
    s+=circ(-10.5+ex,-171,1.6,'#fff')+circ(7.5+ex,-171,1.6,'#fff');
    s+=path('M1,-166 l-2,5',null,O(1.2));
    var br=emo==='raiva'||emo==='determinado'?'M-16,-183 l12,4 M16,-183 l-12,4':emo==='triste'||emo==='surpresa'?'M-16,-180 l12,-3 M16,-180 l-12,-3':'M-16,-181 q7,-3 13,0 M16,-181 q-7,-3 -13,0';
    s+=path(br,null,O(1.8));
    switch(emo){
      case 'feliz': s+=path('M-5,-156 Q0,-151 5,-156',null,O(1.6))+path('M-20,-160 l4,2 M-21,-157 l4,2 M16,-160 l4,2 M17,-157 l4,2',null,O(1)); break;
      case 'triste': s+=path('M-4,-153 Q0,-157 4,-153',null,O(1.6))+path('M11,-160 q3,6 0,10 q-3,-4 0,-10 Z','#fff',O(1)); break;
      case 'surpresa': s+=ell(0,-154,3,4.5,'#111')+path('M20,-186 q4,7 0,12 q-4,-5 0,-12 Z','#fff',O(1)); break;
      case 'raiva': s+=path('M-6,-154 l12,0',null,O(1.8))+path('M18,-192 l6,0 M21,-195 l0,6 M17,-189 l-3,-3 M25,-189 l3,-3',null,O(1.4)); break;
      case 'grito': s+=ell(0,-153,6,7,'#111')+rect(-4,-158,8,2.5,'#fff'); break;
      case 'determinado': s+=path('M-6,-155 Q0,-152 6,-156',null,O(1.6)); break;
      default: s+=path('M-5,-155 l10,0',null,O(1.5));
    }
    return s;
  }
  s+=ell(-9,-170,4.6,3.8,'#fff',O(1.2))+ell(9,-170,4.6,3.8,'#fff',O(1.2))+circ(-9+ex,-170,2,I)+circ(9+ex,-170,2,I);
  var b=emo==='raiva'||emo==='determinado'?'M-15,-180 l11,3 M15,-180 l-11,3':emo==='triste'||emo==='surpresa'?'M-15,-178 l11,-3 M15,-178 l-11,-3':'M-15,-179 l11,0 M15,-179 l-11,0';
  s+=path(b,null,O(2));
  s+=path('M0,-166 l2,6 -4,0',null,O(1.2));
  switch(emo){
    case 'feliz': s+=path('M-7,-156 Q0,-148 7,-156',null,O(2)); break;
    case 'triste': s+=path('M-7,-152 Q0,-158 7,-152',null,O(2)); break;
    case 'surpresa': s+=ell(0,-154,3.5,5,'#3A1A1A',O(1.2)); break;
    case 'raiva': s+=path('M-7,-154 l14,0',null,O(2.2)); break;
    case 'grito': s+=ell(0,-152,6,7,'#3A1A1A',O(1.5)); break;
    case 'determinado': s+=path('M-7,-155 Q0,-151 7,-156',null,O(2)); break;
    default: s+=path('M-6,-154 l12,0',null,O(2));
  }
  return s;
}

function prop(nome,hx,hy,p,fl){
  var s='';
  switch(nome){
    case 'lanca': s+=line(hx,hy+70,hx,hy-120,ink(),7.5)+line(hx,hy+70,hx,hy-120,'#72513D',4.5)+poly((hx-6)+','+(hy-120)+' '+hx+','+(hy-146)+' '+(hx+6)+','+(hy-120),'#C9C2B4',O(1.6)); break;
    case 'livro': s+=rect(hx-12,hy-16,26,20,'#541F29',O(1.6))+rect(hx-9,hy-13,20,14,'#F5F0E8',O(1))+path('M'+(hx-6)+','+(hy-9)+' l14,0 M'+(hx-6)+','+(hy-5)+' l12,0',null,O(1)); break;
    case 'caderno': s+=rect(hx-12,hy-16,26,20,'#C6A46A',O(1.6))+rect(hx-12,hy-16,5,20,'#1B1816'); break;
    case 'cartaz': s+=line(hx,hy,hx,hy-62,'#72513D',4)+rect(hx-42,hy-112,84,52,'#F5F0E8',O(2));
      var ls=(p.cartaz||'').split('|'); for(var i=0;i<ls.length;i++) s+=txt(hx,hy-96+i*14,ls[i],' text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-size="11" font-weight="800" fill="'+ink()+'"'+(fl<0?' transform="translate('+(2*hx)+',0) scale(-1,1)"':''));
      break;
    case 'pandeiro': s+=circ(hx,hy-6,15,'#E9DFCF',O(2))+circ(hx,hy-6,11,'#F5F0E8',O(1))+circ(hx-10,hy-12,2,'#C6A46A')+circ(hx+11,hy-10,2,'#C6A46A')+circ(hx+2,hy+8,2,'#C6A46A'); break;
    case 'bola': s+=circ(hx+8,hy+4,12,'#F5F0E8',O(1.8))+poly((hx+8)+','+(hy-2)+' '+(hx+13)+','+(hy+2)+' '+(hx+11)+','+(hy+8)+' '+(hx+5)+','+(hy+8)+' '+(hx+3)+','+(hy+2),'#1B1816'); break;
    case 'cesto': s+=path('M-26,-206 Q-24,-190 0,-190 Q24,-190 26,-206 Z','#C6A46A',O(1.6))+ell(0,-206,27,6,'#9A6B3A',O(1.6)); break;
    case 'batuta': s+=line(hx,hy,hx+30,hy-40,'#F5F0E8',3)+line(hx,hy,hx+30,hy-40,ink(),1); break;
    case 'pena': s+=path('M'+(hx)+','+(hy)+' q6,-14 2,-26 q-8,10 -2,26 Z','#F5F0E8',O(1.2)); break;
  }
  return s;
}

/* desenha uma pessoa; origem = ponto entre os pés */
function pessoa(id,o){
  var p=PERS[id]; if(!p) return '';
  var s=o.s||.75, fl=o.flip?-1:1, pose=POSES[o.pose||'parado']||POSES.parado, dy=pose.dy||0, emo=o.emo||'neutro';
  var skin=p.skin, top=p.top, bottom=p.bottom||'#A89880', hair=cabelo(p.hair,p.hairC,O());
  var out='';
  // sombra
  out+=ell(0,0,30,6,MODO==='manga'?'#000':'#141211',' opacity=".18"');
  out+=hair.back;
  // braço de trás (esquerdo)
  var aL=pose.a[0], aR=pose.a[1];
  out+=limb(aL[0],aL[1]+dy,aL[2],aL[3]+dy,top||skin,12)+circ(aL[2],aL[3]+dy,7,skin,O(1.8));
  // pernas
  if(p.dress){
    if(pose.dy){ out+=path('M-24,'+(-130+dy)+' L24,'+(-130+dy)+' L40,'+(-50+dy)+' L-40,'+(-50+dy)+' Z',top,O()); for(var i=0;i<pose.l.length;i++){var L=pose.l[i]; out+=limb(L[0],L[1],L[2],L[3],bottom,13);} }
    else { out+=limb(-10,-30,-12,0,skin,12)+limb(10,-30,12,0,skin,12)+path('M-24,-130 L24,-130 L36,-10 L-36,-10 Z',top,O()); }
  } else {
    for(var j=0;j<pose.l.length;j++){var L2=pose.l[j]; out+=limb(L2[0],L2[1],L2[2],L2[3],bottom,13); if(j%2===1||pose.l.length<=2) out+=ell(L2[2],L2[3]+2,9,5,p.shoes||'#1B1816',O(1.5));}
    out+=rect(-24,-132+dy,48,56,top||skin,O()+' rx="10"');
    if(top&&p.shirt) out+=path('M-9,'+(-132+dy)+' L9,'+(-132+dy)+' L0,'+(-104+dy)+' Z',p.shirt);
  }
  if(p.shawl) out+=path('M-24,'+(-130+dy)+' Q0,'+(-100+dy)+' 24,'+(-130+dy)+' L30,'+(-96+dy)+' Q0,'+(-70+dy)+' -30,'+(-96+dy)+' Z',p.shawl,O());
  // braço da frente (direito)
  out+=limb(aR[0],aR[1]+dy,aR[2],aR[3]+dy,top||skin,12)+circ(aR[2],aR[3]+dy,7,skin,O(1.8));
  // pescoço e cabeça
  out+=rect(-7,-152+dy,14,24,skin,O(1.5))+circ(0,-168+dy,24,skin,O());
  out+=g(hair.front+rosto(emo,fl),dy?' transform="translate(0,'+dy+')"':'');
  if(p.beard) out+=g(path('M-21,-166 Q-20,-140 0,-137 Q20,-140 21,-166 Q11,-153 0,-151 Q-11,-153 -21,-166 Z',p.hairC,O(1.6)),dy?' transform="translate(0,'+dy+')"':'');
  var acc=(o.acc||p.acc||[]);
  for(var k=0;k<acc.length;k++){
    if(acc[k]==='oculos') out+=g(circ(-9,-170,7.5,null,O(1.8))+circ(9,-170,7.5,null,O(1.8))+line(-1.5,-170,1.5,-170,ink(),1.8),dy?' transform="translate(0,'+dy+')"':'');
    if(acc[k]==='faixa') out+=g(path('M-24,-182 Q0,-188 24,-182 L24,-176 Q0,-182 -24,-176 Z','#C6A46A',O(1.4)),dy?' transform="translate(0,'+dy+')"':'');
    if(acc[k]==='colar') out+=g(path('M-16,-140 Q0,-128 16,-140',null,O(2))+circ(0,-130,3,'#C6A46A',O(1)),dy?' transform="translate(0,'+dy+')"':'');
  }
  var pr=o.prop!==undefined?o.prop:p.prop;
  if(pr) out+=prop(pr,aR[2],aR[3]+dy,o,fl);
  var tr='translate('+o.x+','+o.y+') scale('+(s*fl)+','+s+')'+(pose.lean?' rotate('+pose.lean+')':'');
  return g(out,' transform="'+tr+'"');
}

/* ---------- objetos de cena ---------- */
var OBJ={
  mesa:function(x,y,w){w=w||140;return rect(x-w/2,y-66,w,8,'#72513D',O())+rect(x-w/2+8,y-58,8,58,'#5B402F',O(1.5))+rect(x+w/2-16,y-58,8,58,'#5B402F',O(1.5))},
  tambor:function(x,y,s){s=s||1;return g(path('M-22,-60 L22,-60 L18,0 L-18,0 Z','#72513D',O())+ell(0,-60,22,7,'#E8C9A0',O())+path('M-20,-50 l40,0 M-19,-30 l38,0',null,O(1.4))+path('M-21,-56 l5,22 M-10,-58 l4,24 M10,-58 l-4,24 M21,-56 l-5,22',null,O(1.2)),' transform="translate('+x+','+y+') scale('+s+')"')},
  cadeira:function(x,y){return rect(x-16,y-78,32,40,'#72513D',O())+rect(x-18,y-40,36,6,'#72513D',O())+line(x-14,y-34,x-14,y,'#5B402F',5)+line(x+14,y-34,x+14,y,'#5B402F',5)},
  papel:function(x,y,w,h,titulo,linhas){var s=rect(x,y,w,h,'#F5F0E8',O(1.6));if(titulo)s+=txt(x+w/2,y+16,titulo,' text-anchor="middle" font-family="Playfair Display,serif" font-weight="900" font-size="11" fill="'+ink()+'"');for(var i=0;i<(linhas||3);i++)s+=line(x+8,y+28+i*8,x+w-8-(i%2)*10,y+28+i*8,'#8A7A6A',1.5);return s},
  arvore:function(x,y,s,c){s=s||1;c=c||'#5C7A3A';return g(rect(-7,-70,14,70,'#72513D',O())+circ(0,-92,34,c,O())+circ(-26,-76,22,c,O())+circ(26,-76,22,c,O())+circ(0,-116,20,c,O()),' transform="translate('+x+','+y+') scale('+s+')"')},
  baoba:function(x,y,s){s=s||1;return g(path('M-18,0 L-14,-70 Q-30,-96 -56,-110 M-14,-70 Q0,-100 4,-130 M-10,-72 Q20,-96 50,-104 M14,0 L10,-72',null,O(5))+path('M-18,0 L-14,-72 L10,-72 L14,0 Z','#72513D',O())+circ(-56,-112,12,'#5C7A3A',O())+circ(4,-134,14,'#5C7A3A',O())+circ(50,-106,12,'#5C7A3A',O()),' transform="translate('+x+','+y+') scale('+s+')"')},
  fogueira:function(x,y){return line(x-14,y,x+14,y-6,'#72513D',6)+line(x+14,y,x-14,y-6,'#72513D',6)+path('M'+x+','+(y-6)+' q-12,-18 -2,-34 q4,10 10,8 q0,-14 8,-18 q-2,22 6,30 q-6,18 -22,14 Z','#E0A040',O(1.6))+path('M'+x+','+(y-8)+' q-5,-10 0,-20 q5,10 0,20 Z','#F2C14E')},
  panela:function(x,y){return path('M'+(x-20)+','+(y-30)+' l40,0 l-4,30 l-32,0 Z','#4A3A2A',O())+ell(x,y-30,20,5,'#6A5A4A',O())+path('M'+(x-6)+','+(y-40)+' q3,-8 0,-14 M'+(x+6)+','+(y-42)+' q3,-8 0,-14',null,O(1.5).replace(ink(),'#8A7A6A'))},
  radio:function(x,y){return rect(x-22,y-30,44,30,'#72513D',O()+' rx="4"')+circ(x+12,y-15,6,'#C6A46A',O(1.2))+rect(x-16,y-24,20,18,'#1B1816',O(1.2))},
  quadro:function(x,y,w,h,texto){var s=rect(x,y,w,h,'#2E4A3A',O())+rect(x-3,y-3,w+6,h+6,null,O(2));if(texto){var ls=texto.split('|');for(var i=0;i<ls.length;i++)s+=txt(x+10,y+22+i*16,ls[i],' font-family="Cormorant Garamond,serif" font-size="13" font-weight="700" fill="#F5F0E8"');}return s},
  pilha:function(x,y){return rect(x-18,y-10,36,10,'#541F29',O(1.5))+rect(x-16,y-20,34,10,'#2A3A5C',O(1.5))+rect(x-19,y-30,32,10,'#C6A46A',O(1.5))},
  caderno:function(x,y,aberto){return aberto?path('M'+(x-40)+','+y+' L'+x+','+(y-6)+' L'+(x+40)+','+y+' L'+x+','+(y+8)+' Z','#F5F0E8',O(1.6))+line(x,y-6,x,y+8,ink(),1)+line(x-32,y-1,x-6,y+2,'#8A7A6A',1.2)+line(x+6,y+2,x+32,y-1,'#8A7A6A',1.2):rect(x-20,y-6,40,8,'#C6A46A',O(1.4))},
  cano:function(x,y){return path('M'+x+','+y+' l0,-80',null,O(3).replace(ink(),'#5C7A3A'))+path('M'+x+','+(y-80)+' l-10,-26 M'+x+','+(y-80)+' l10,-26 M'+x+','+(y-80)+' l0,-30',null,O(2).replace(ink(),'#7A8A4A'))},
  placa:function(x,y,t){return line(x,y,x,y-50,'#72513D',4)+rect(x-44,y-78,88,30,'#F5F0E8',O(1.8))+txt(x,y-58,t,' text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-size="11" font-weight="800" fill="'+ink()+'"')},
  estrela:function(x,y,r){return circ(x,y,r,'#F5F0E8')},
  bandeira:function(x,y,c){return line(x,y,x,y-110,'#72513D',4)+path('M'+x+','+(y-110)+' l50,8 l-50,16 Z',c||'#C6A46A',O(1.4))},
  berimbau:function(x,y){return path('M'+x+','+y+' q-30,-70 0,-140',null,O(3).replace(ink(),'#72513D'))+line(x,y,x,y-140,ink(),1)+circ(x-6,y-36,12,'#C6A46A',O(1.4))},
  atabaque:function(x,y,s){return OBJ.tambor(x,y,s)},
  palco_luz:function(x,y,ang){return path('M'+x+','+y+' l-70,210 l140,0 Z','#F2C14E',' opacity="'+(MODO==='manga'?'.08':'.22')+'"')}
};

/* ---------- cenários ---------- */
function ceu(W,H,hora){
  if(hora==='noite'){ var s=rect(0,0,W,H,'#1F2538'); for(var i=0;i<26;i++){var x=(i*97+13)%W, y=(i*53+7)%(H*0.6); s+=circ(x,y,i%3?1:1.8,'#F5F0E8',' opacity=".9"');} s+=circ(W-70,46,16,'#F5F0E8')+circ(W-78,40,14,'#1F2538'); return s; }
  if(hora==='tarde') return rect(0,0,W,H,'#C98A5A')+circ(W*0.72,88,34,'#F2C14E',O(2));
  return rect(0,0,W,H,'#D9C9A8');
}
function chao(W,H,c){return rect(0,200,W,H-200,c)}
var BG={
  sala:function(W,H,h){var s=rect(0,0,W,H,h==='noite'?'#6A5A4A':'#E9DFCF')+rect(0,200,W,100,'#72513D')+path('M0,200 l'+W+',0',null,O(2));
    s+=rect(W-120,40,80,90,h==='noite'?'#1F2538':'#D9C9A8',O(2))+line(W-80,40,W-80,130,ink(),2)+line(W-120,85,W-40,85,ink(),2);
    s+=rect(40,52,44,54,'#C6A46A',O(2))+circ(62,74,12,'#6B4226',O(1.4))+rect(100,60,44,46,'#541F29',O(2))+circ(122,80,10,'#4E2E1C',O(1.4));
    s+=rect(28,150,150,6,'#5B402F',O(1.5))+OBJ.radio(70,150)+OBJ.pilha(140,150);
    s+=ell(W/2,280,120,16,'#541F29',O(1.5));return s},
  savana:function(W,H,h){var s=ceu(W,H,h);if(h!=='noite')s+=circ(W*0.78,74,36,'#F2C14E',O(2));s+=path('M0,206 Q'+W*0.3+',170 '+W*0.55+',200 T'+W+',196 L'+W+','+H+' L0,'+H+' Z','#9A6B3A',O(2))+rect(0,230,W,H-230,'#C6A46A')+path('M0,230 l'+W+',0',null,O(2));
    s+=OBJ.baoba(W*0.2,232,0.9)+OBJ.arvore(W*0.86,230,0.6)+OBJ.arvore(W*0.62,222,0.35);return s},
  cidadeantiga:function(W,H,h){var s=ceu(W,H,h);
    var cx=W*0.55;s+=path('M'+(cx-120)+',210 L'+(cx-120)+',120 L'+(cx-90)+',70 L'+(cx-60)+',120 L'+(cx-60)+',90 L'+(cx-30)+',40 L'+cx+',90 L'+cx+',120 L'+(cx+30)+',70 L'+(cx+60)+',120 L'+(cx+60)+',130 L'+(cx+100)+',100 L'+(cx+140)+',130 L'+(cx+140)+',210 Z','#C6A46A',O(2));
    for(var i=0;i<14;i++)s+=line(cx-110+i*19,96+(i%3)*22,cx-104+i*19,96+(i%3)*22,'#72513D',4);
    s+=path('M'+(cx-20)+',210 L'+(cx-20)+',160 Q'+cx+',130 '+(cx+20)+',160 L'+(cx+20)+',210 Z','#72513D',O(1.6));
    s+=rect(0,210,W,H-210,'#E8C9A0')+path('M0,210 l'+W+',0',null,O(2));
    s+=rect(20,150,70,60,'#B8A98C',O(2))+path('M14,150 l82,0 l-10,-16 l-62,0 Z','#541F29',O(2))+rect(W-110,160,80,50,'#B8A98C',O(2))+path('M'+(W-118)+',160 l96,0 l-10,-16 l-76,0 Z','#C6A46A',O(2));
    s+=rect(34,166,16,44,'#541F29')+rect(60,166,22,22,'#F5F0E8',O(1.2));return s},
  biblioteca:function(W,H,h){var s=rect(0,0,W,H,'#B8A98C')+rect(0,214,W,H-214,'#72513D')+path('M0,214 l'+W+',0',null,O(2));
    for(var r=0;r<3;r++){s+=rect(16,46+r*52,W-32,6,'#5B402F',O(1.5));for(var i=0;i<Math.floor((W-40)/26);i++){var c=['#541F29','#2A3A5C','#C6A46A','#F5F0E8','#4A3A2A'][(i+r)%5];s+=rect(24+i*26,16+r*52+(i%2)*4,18,30-(i%2)*4,c,O(1.4));}}
    s+=rect(0,0,W,12,'#5B402F');s+=circ(W-60,120,10,'#F2C14E',O(1.4))+line(W-60,110,W-60,0,ink(),1.5);return s},
  palacio:function(W,H,h){var s=ceu(W,H,h)+rect(0,60,W,150,'#9A6B3A',O(2))+rect(0,210,W,H-210,'#E8C9A0')+path('M0,210 l'+W+',0',null,O(2));
    for(var i=0;i<Math.floor(W/58);i++){var x=24+i*58;s+=rect(x,84,40,40,'#C6A46A',O(1.6))+circ(x+20,104,11,'#72513D',O(1.2))+rect(x,140,40,40,'#C6A46A',O(1.6))+path('M'+(x+8)+',172 l12,-22 12,22 Z','#72513D',O(1.2));}
    s+=rect(0,60,W,10,'#72513D');return s},
  porto:function(W,H,h){var s=ceu(W,H,h)+rect(0,170,W,70,'#2E5A6B')+path('M0,170 l'+W+',0',null,O(2));
    for(var i=0;i<6;i++)s+=path('M'+(i*W/6)+','+(190+(i%2)*14)+' q'+(W/12)+',-6 '+(W/6)+',0',null,O(1.4).replace(ink(),'#F5F0E8'));
    var sx=W*0.62;s+=path('M'+(sx-110)+',176 L'+(sx-90)+',206 L'+(sx+100)+',206 L'+(sx+130)+',176 Z','#4A3A2A',O(2))+line(sx-40,176,sx-40,60,'#5B402F',5)+line(sx+40,176,sx+40,76,'#5B402F',5)+path('M'+(sx-38)+',70 l-50,70 l50,0 Z','#E9DFCF',O(1.6))+path('M'+(sx+42)+',84 l50,60 l-50,0 Z','#E9DFCF',O(1.6))+path('M'+(sx-40)+',60 l0,-10 l20,5 Z','#541F29');
    s+=rect(0,206,W*0.5,H-206,'#72513D',O(2))+rect(0,240,W,H-240,'#9A6B3A');for(var j=0;j<4;j++)s+=rect(14+j*22,206,8,40,'#5B402F',O(1.2));return s},
  porao:function(W,H,h){var s=rect(0,0,W,H,'#3A1A1A');for(var i=0;i<5;i++)s+=rect(0,40+i*52,W,8,'#4A3A2A',O(1.5));for(var j=0;j<Math.floor(W/90)+1;j++)s+=rect(j*90+30,0,10,H,'#4A3A2A',O(1.5));
    s+=path('M'+(W*0.5)+',0 l-30,0 l-70,'+H+' l60,0 Z','#F2C14E',' opacity=".14"')+rect(0,250,W,H-250,'#4A3A2A')+path('M0,250 l'+W+',0',null,O(2));return s},
  canavial:function(W,H,h){var s=ceu(W,H,h)+rect(0,190,W,H-190,'#7A8A4A')+path('M0,190 l'+W+',0',null,O(2));
    var mx=W*0.78;s+=rect(mx-50,120,100,70,'#E9DFCF',O(2))+path('M'+(mx-58)+',120 l116,0 l-20,-28 l-76,0 Z','#8C2F2F',O(2))+circ(mx-70,160,30,'#72513D',O(2))+circ(mx-70,160,10,'#E8C9A0',O(1.5))+path('M'+(mx-70)+',130 l0,60 M'+(mx-100)+',160 l60,0 M'+(mx-91)+',139 l42,42 M'+(mx-91)+',181 l42,-42',null,O(2));
    for(var i=0;i<Math.floor(W/34);i++)s+=OBJ.cano(10+i*34,246+(i%2)*20);return s},
  rua:function(W,H,h){var s=ceu(W,H,h);var cols=['#E9DFCF','#C6A46A','#B8A98C','#F5F0E8','#CFC2A5'];
    for(var i=0;i<Math.ceil(W/100);i++){var x=i*100,c=cols[i%5];s+=rect(x,70+(i%2)*20,100,140-(i%2)*20,c,O(2))+rect(x+16,110,22,34,'#2A3A5C',O(1.4))+rect(x+60,110,22,34,'#2A3A5C',O(1.4))+rect(x+16,160,22,50,'#541F29',O(1.4))+rect(x,66+(i%2)*20,100,8,'#8C2F2F',O(1.4));}
    s+=rect(0,210,W,H-210,'#8A7A6A')+path('M0,210 l'+W+',0',null,O(2));for(var r=0;r<4;r++)for(var k=0;k<Math.ceil(W/40);k++)s+=path('M'+(k*40+(r%2)*20)+','+(228+r*18)+' l30,0',null,O(1.2).replace(ink(),'#6A5A4A'));
    s+=line(W*0.5,210,W*0.5,120,'#1B1816',5)+rect(W*0.5-10,106,20,18,'#F2C14E',O(1.6));return s},
  mata:function(W,H,h){var s=rect(0,0,W,H,h==='noite'?'#1F2538':'#3B5A2A');
    for(var i=0;i<Math.ceil(W/70)+1;i++){var x=i*70+15;s+=rect(x-9,60,18,180,'#4A3A2A',O(1.6))+circ(x,56,42,'#5C7A3A',O(1.6))+circ(x+30,90,30,'#3B5A2A',O(1.6));}
    s+=rect(0,236,W,H-236,'#72513D')+path('M0,236 l'+W+',0',null,O(2))+path('M'+(W*0.2)+',300 Q'+(W*0.5)+',250 '+(W*0.8)+',236',null,O(10).replace(ink(),'#9A6B3A'));return s},
  quilombo:function(W,H,h){var s=ceu(W,H,h)+path('M0,180 Q'+W*0.25+',120 '+W*0.5+',170 T'+W+',150 L'+W+',230 L0,230 Z','#3B5A2A',O(2))+rect(0,226,W,H-226,'#9A6B3A')+path('M0,226 l'+W+',0',null,O(2));
    for(var i=0;i<Math.ceil(W/16);i++)s+=path('M'+(i*16)+',228 l0,-50 l8,-10 l8,10 l0,50 Z','#72513D',O(1.4));
    var hx=[W*0.2,W*0.5,W*0.8];for(var j=0;j<3;j++)s+=g(path('M-34,0 L-34,-30 L0,-62 L34,-30 L34,0 Z','#E8C9A0',O(2))+path('M-40,-28 L0,-66 L40,-28 Z','#9A6B3A',O(2))+rect(-9,-26,18,26,'#4A3A2A',O(1.4)),' transform="translate('+hx[j]+',172) scale(.8)"');
    return s},
  cortico:function(W,H,h){var s=ceu(W,H,h)+rect(W*0.6,40,36,150,'#8A7A6A',O(2))+path('M'+(W*0.6+18)+',40 q-10,-20 6,-34 q-14,-10 2,-26',null,O(2).replace(ink(),'#6A5A4A'))+rect(W*0.55,120,W*0.45,90,'#B8A98C',O(2));
    for(var i=0;i<4;i++)s+=rect(W*0.58+i*44,138,26,30,'#2A3A5C',O(1.4));
    s+=rect(0,100,W*0.5,110,'#CFC2A5',O(2))+rect(0,96,W*0.5,8,'#8C2F2F',O(1.4));for(var r=0;r<2;r++)for(var k=0;k<4;k++)s+=rect(14+k*48,116+r*44,28,30,'#541F29',O(1.4));
    s+=line(20,122,W*0.48,122,'#F5F0E8',2)+rect(60,124,14,18,'#F5F0E8',O(1))+rect(130,124,14,18,'#C6A46A',O(1))+rect(200,124,14,18,'#2A3A5C',O(1));
    s+=rect(0,210,W,H-210,'#8A7A6A')+path('M0,210 l'+W+',0',null,O(2));return s},
  teatro:function(W,H,h){var s=rect(0,0,W,H,'#3A1A1A')+rect(0,220,W,H-220,'#72513D')+path('M0,220 l'+W+',0',null,O(2));
    s+=path('M0,0 L80,0 Q60,120 90,220 L0,220 Z','#8C2F2F',O(2))+path('M'+W+',0 L'+(W-80)+',0 Q'+(W-60)+',120 '+(W-90)+',220 L'+W+',220 Z','#8C2F2F',O(2))+rect(0,0,W,24,'#8C2F2F',O(2));
    s+=OBJ.palco_luz(W*0.35,20)+OBJ.palco_luz(W*0.65,20);return s},
  escola:function(W,H,h){var s=rect(0,0,W,H,'#E9DFCF')+rect(0,210,W,H-210,'#B8A98C')+path('M0,210 l'+W+',0',null,O(2))+OBJ.quadro(30,40,W*0.5,100,'20 de novembro|Consciência Negra')+rect(W-120,40,80,90,'#D9C9A8',O(2))+line(W-80,40,W-80,130,ink(),2);
    s+=rect(30,140,W*0.5,8,'#72513D',O(1.5));return s},
  cidadehoje:function(W,H,h){var s=ceu(W,H,h);var hs=[150,90,120,60,130,100,80];for(var i=0;i<Math.ceil(W/60);i++){var x=i*60,ht=hs[i%7];s+=rect(x,210-ht,54,ht,i%2?'#B8A98C':'#8A7A6A',O(2));for(var r=0;r<Math.floor(ht/22);r++)for(var k=0;k<3;k++)s+=rect(x+8+k*16,218-ht+r*22,9,12,(r+k+i)%3?'#F2C14E':'#2A3A5C');}
    s+=rect(0,210,W,H-210,'#4A3A2A')+path('M0,210 l'+W+',0',null,O(2))+rect(0,250,W,4,'#F5F0E8')+line(W*0.5,210,W*0.5,110,'#1B1816',5)+rect(W*0.5-10,96,20,18,'#F2C14E',O(1.6));return s},
  manifestacao:function(W,H,h){var s=BG.cidadehoje(W,H,h);for(var i=0;i<Math.ceil(W/26);i++){var x=i*26+8,y=258-(i%3)*8;s+=circ(x,y-52,10,'#1B1816')+rect(x-11,y-42,22,42,i%2?'#1B1816':'#2A3A5C')}return s},
  estadio:function(W,H,h){var s=rect(0,0,W,H,'#2A3A5C');for(var r=0;r<5;r++)s+=rect(0,20+r*30,W,24,r%2?'#8A7A6A':'#B8A98C',O(1.2));for(var i=0;i<Math.ceil(W/12);i++)for(var r2=0;r2<5;r2++)s+=circ(i*12+6,32+r2*30,3.5,['#F5F0E8','#2A3A5C','#C6A46A','#8C2F2F'][(i+r2)%4]);
    s+=rect(0,170,W,H-170,'#5C7A3A')+path('M0,170 l'+W+',0',null,O(2))+path('M0,230 l'+W+',0 M'+(W*0.5)+',170 l0,130',null,O(3).replace(ink(),'#F5F0E8'))+circ(W*0.5,240,30,null,O(3).replace(ink(),'#F5F0E8'));
    s+=rect(W-70,0,8,60,'#8A7A6A')+rect(W-100,0,70,14,'#F5F0E8',O(1.2));return s},
  roda:function(W,H,h){var s=ceu(W,H,h)+rect(0,200,W,H-200,'#9A6B3A')+path('M0,200 l'+W+',0',null,O(2))+rect(0,120,W,80,'#B8A98C',O(2))+rect(0,116,W,8,'#541F29',O(1.4));
    for(var k=0;k<Math.ceil(W/60);k++)s+=rect(14+k*60,140,24,34,'#541F29',O(1.4));
    for(var i=0;i<Math.ceil(W/40);i++)s+=path('M'+(i*40)+',60 q20,20 40,0',null,O(1.6).replace(ink(),'#C6A46A'))+circ(i*40+20,70,5,['#F2C14E','#8C2F2F','#2A3A5C'][i%3],O(1));
    return s},
  cozinha:function(W,H,h){var s=rect(0,0,W,H,'#E8C9A0')+rect(0,210,W,H-210,'#72513D')+path('M0,210 l'+W+',0',null,O(2))+rect(0,0,W,80,'#C6A46A',O(2))+rect(W*0.6,120,W*0.4,90,'#9A6B3A',O(2))+OBJ.panela(W*0.78,120);
    for(var i=0;i<5;i++)s+=ell(30+i*40,66,12,8,['#8C2F2F','#F2C14E','#5C7A3A','#E0A040','#541F29'][i],O(1.2));
    s+=rect(20,130,60,80,'#B8A98C',O(2))+circ(50,170,10,'#541F29',O(1.2));return s},
  noite:function(W,H,h){return ceu(W,H,'noite')+rect(0,240,W,H-240,'#1B1816')+path('M0,240 l'+W+',0',null,O(2).replace(ink(),'#F5F0E8'))}
};

/* ---------- efeitos ---------- */
function fx(nome,W,H){
  var s='',i;
  if(nome==='radial'){var cx=W/2,cy=H/2,n=MODO==='manga'?64:36;for(i=0;i<n;i++){var a=i/n*Math.PI*2,r1=Math.max(W,H)*0.22+(i%3)*18,r2=Math.max(W,H);s+=line(cx+Math.cos(a)*r1,cy+Math.sin(a)*r1,cx+Math.cos(a)*r2,cy+Math.sin(a)*r2,MODO==='manga'?'#000':'#C6A46A',i%2?1:2,' opacity="'+(MODO==='manga'?'.85':'.45')+'"');}}
  if(nome==='velocidade'){for(i=0;i<22;i++){var y=12+i*(H/22),len=40+((i*37)%120);s+=line(W-len-((i*53)%140),y,W-((i*53)%140),y,MODO==='manga'?'#000':'#F5F0E8',1.4,' opacity=".7"');}}
  if(nome==='raios'){for(i=0;i<18;i++){var a2=i/18*Math.PI*2;s+=line(W*0.78+Math.cos(a2)*46,74+Math.sin(a2)*46,W*0.78+Math.cos(a2)*110,74+Math.sin(a2)*110,'#F2C14E',3,' opacity=".55"');}}
  if(nome==='vinheta'){s+='<rect width="'+W+'" height="'+H+'" fill="url(#hq-vinheta)"/>';}
  if(nome==='chuva'){for(i=0;i<40;i++){var x=(i*61)%W,y2=(i*37)%H;s+=line(x,y2,x-6,y2+18,'#D8CFC0',1.2,' opacity=".6"');}}
  return s;
}

/* ---------- texto, balões e legendas ---------- */
function quebra(t,max){var w=t.split(' '),ls=[],cur='';for(var i=0;i<w.length;i++){if((cur+' '+w[i]).trim().length>max&&cur){ls.push(cur);cur=w[i];}else cur=(cur+' '+w[i]).trim();}if(cur)ls.push(cur);return ls;}
function texto(x,y,ls,fs,o){var s='<text x="'+x+'" y="'+y+'"'+o+'>';for(var i=0;i<ls.length;i++)s+='<tspan x="'+x+'" dy="'+(i?fs*1.22:0)+'">'+esc(ls[i])+'</tspan>';return s+'</text>';}
function balao(b,pers,W,H,caixas){
  var manga=MODO==='manga', fs=b.fs||11.5, max=b.max||(W>500?30:24);
  var ls=quebra(b.t,max), cw=fs*0.56, tw=Math.max.apply(null,ls.map(function(l){return l.length}))*cw, lh=fs*1.22;
  var w=tw+26, h=ls.length*lh+18, x=b.x-w/2, y=b.y-h/2;
  if(x<6)x=6; if(x+w>W-6)x=W-6-w; if(y<6)y=6;
  (caixas||[]).forEach(function(c){ var cruzaX=x<c.x+c.w+6&&x+w>c.x-6, cruzaY=y<c.y+c.h+6&&y+h>c.y-6; if(cruzaX&&cruzaY){ if(c.y<H/2) y=c.y+c.h+8; else y=c.y-h-8; if(y<6)y=6; if(y+h>H-6)y=H-6-h; } });
  var tipo=b.tipo||'fala', s='', I=ink(), cx=x+w/2, cy=y+h/2;
  var alvo=null; if(b.de!=null&&pers[b.de]){var p=pers[b.de];alvo=[p.x+(p.flip?-6:6)*(p.s||.75),p.y-150*(p.s||.75)];}
  if(tipo==='pensa'){
    s+=ell(cx,cy,w/2+4,h/2+4,'#fff',O(2));
    if(alvo){var dx=(alvo[0]-cx),dy=(alvo[1]-cy);s+=circ(cx+dx*0.42,cy+dy*0.42,6,'#fff',O(1.6))+circ(cx+dx*0.62,cy+dy*0.62,4,'#fff',O(1.4))+circ(cx+dx*0.8,cy+dy*0.8,2.5,'#fff',O(1.2));}
  } else if(tipo==='grito'){
    var pts='';var n=18;for(var i=0;i<n;i++){var a=i/n*Math.PI*2,r=(i%2?1.0:1.28);pts+=(cx+Math.cos(a)*(w/2+6)*r)+','+(cy+Math.sin(a)*(h/2+6)*r)+' ';}
    s+=poly(pts,'#fff',O(2.4));
  } else {
    if(alvo){var ax=alvo[0],ay=alvo[1];var bx=Math.max(x+14,Math.min(x+w-14,ax)),by=ay>cy?y+h-2:y+2;s+=path('M'+(bx-8)+','+by+' L'+ax+','+ay+' L'+(bx+8)+','+by+' Z','#fff',O(2));}
    if(manga) s+=ell(cx,cy,w/2+6,h/2+5,'#fff',O(2.2)); else s+=rect(x,y,w,h,'#fff',O(2)+' rx="10"');
    if(alvo){var bx2=Math.max(x+14,Math.min(x+w-14,alvo[0])),by2=alvo[1]>cy?y+h:y;s+=path('M'+(bx2-7)+','+(by2+(alvo[1]>cy?-2:2))+' L'+(bx2+7)+','+(by2+(alvo[1]>cy?-2:2))+'',null,' stroke="#fff" stroke-width="4"');}
  }
  s+=texto(cx,y+13+fs*0.5,ls,fs,' text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-size="'+fs+'" font-weight="'+(manga?'700':'500')+'" fill="#111"');
  return s;
}
var SELOS={fato:['FATO DOCUMENTADO','#2E4A3A','#CFE9D8'],interp:['INTERPRETAÇÃO HISTÓRICA','#3C3A5C','#D6D4F1'],drama:['DRAMATIZAÇÃO','#541F29','#F4D9D2'],reflex:['REFLEXÃO','#5E4A1F','#F3E2BE']};
function legendaGeo(c,W,H){
  var fs=12, max=c.max||(W>500?60:34);
  var ls=quebra(c.t,max), cw=fs*0.5, tw=Math.min(W-28,Math.max.apply(null,ls.map(function(l){return l.length}))*cw), lh=fs*1.22;
  var w=tw+22, h=ls.length*lh+16+(c.selo?8:0), pos=c.pos||'tl';
  return {x:pos.indexOf('r')>=0?W-w-8:8, y:pos.indexOf('b')>=0?H-h-8:8, w:w, h:h, ls:ls, fs:fs, lh:lh};
}
function legenda(c,W,H){
  var manga=MODO==='manga', G=legendaGeo(c,W,H), fs=G.fs, ls=G.ls, w=G.w, h=G.h, x=G.x, y=G.y;
  var s=rect(x,y,w,h,manga?'#fff':'#E9DFCF',O(2.2));
  if(c.selo&&SELOS[c.selo]){var se=SELOS[c.selo];s+=rect(x,y,w,9,manga?'#000':se[1])+txt(x+6,y+7,se[0],' font-family="Inter,system-ui,sans-serif" font-size="5.6" font-weight="800" letter-spacing=".12em" fill="'+(manga?'#fff':se[2])+'"');}
  s+=texto(x+11,y+(c.selo?22:15)+fs*0.4,ls,fs,' font-family="Cormorant Garamond,Georgia,serif" font-size="'+fs+'" font-weight="700" fill="#111"');
  return s;
}
function sfx(o,W,H){
  var manga=MODO==='manga', fs=o.fs||34;
  var fill=manga?'#fff':'#F2C14E', st=manga?'#000':'#141211';
  return '<text x="'+o.x+'" y="'+o.y+'" text-anchor="middle" font-family="Playfair Display,serif" font-weight="900" font-style="italic" font-size="'+fs+'" fill="'+fill+'" stroke="'+st+'" stroke-width="'+(manga?4:3)+'" paint-order="stroke" transform="rotate('+(o.rot||-8)+' '+o.x+' '+o.y+')" letter-spacing=".04em">'+esc(o.t)+'</text>';
}

/* ---------- um quadro ---------- */
function painelSVG(p,modo){
  var old=MODO; if(modo) MODO=modo;
  var W=p.w==='largo'?800:400, H=300, s='';
  var bg=BG[p.bg]||BG.noite; s+=bg(W,H,p.hora||'dia');
  var fxs=p.fx||[]; for(var i=0;i<fxs.length;i++) if(fxs[i]!=='vinheta') s+=fx(fxs[i],W,H);
  var objs=p.obj||[]; for(var j=0;j<objs.length;j++){var ob=objs[j];if(OBJ[ob[0]])s+=OBJ[ob[0]].apply(null,ob.slice(1));}
  var pers=(p.pers||[]).slice().sort(function(a,b){return (a.y-(a.s||.75)*0)-(b.y-(b.s||.75)*0)});
  for(var k=0;k<pers.length;k++) s+=pessoa(pers[k].p,pers[k]);
  if(fxs.indexOf('vinheta')>=0) s+=fx('vinheta',W,H);
  if(MODO==='manga'&&fxs.indexOf('tone')>=0) s+='<rect width="'+W+'" height="'+H+'" fill="url(#hq-tL)" opacity=".5"/>';
  if(p.sfx) s+=sfx(p.sfx,W,H);
  var caixas=[]; if(p.cap) caixas.push(legendaGeo(p.cap,W,H)); if(p.cap2) caixas.push(legendaGeo(p.cap2,W,H));
  var bals=p.bal||[]; for(var m=0;m<bals.length;m++) s+=balao(bals[m],p.pers||[],W,H,caixas);
  if(p.cap) s+=legenda(p.cap,W,H);
  if(p.cap2) s+=legenda(p.cap2,W,H);
  var out='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc(p.alt||'Quadro da história em quadrinhos')+'">'+s+'</svg>';
  MODO=old; return out;
}

/* defs compartilhados (retículas e vinheta) inseridos uma vez no documento */
function defs(){
  return '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'+
   '<pattern id="hq-tD" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="#fff"/><circle cx="2" cy="2" r="1.55" fill="#000"/></pattern>'+
   '<pattern id="hq-tM" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="#fff"/><circle cx="2" cy="2" r="1.05" fill="#000"/></pattern>'+
   '<pattern id="hq-tL" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="#fff"/><circle cx="2" cy="2" r=".6" fill="#000"/></pattern>'+
   '<radialGradient id="hq-vinheta" cx="50%" cy="50%" r="70%"><stop offset="55%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#000" stop-opacity=".55"/></radialGradient>'+
   '</defs></svg>';
}

/* ---------- arte da capa ---------- */
function capaSVG(modo){
  var old=MODO; MODO=modo||'hq';
  var W=1200,H=700,s='';
  s+=rect(0,0,W,H,MODO==='manga'?'#fff':'#0C0A09');
  s+=fx('radial',W,H);
  var fig=[['sabio',150,560,1.1,'segurar'],['rei',320,520,1.0,'parado'],['zumbi',1040,560,1.15,'punho'],['dandara',900,520,1.0,'parado'],['gama',520,500,.9,'apontar'],['carolina',700,500,.9,'segurar'],['lelia',240,660,1.0,'bracos'],['pele',1100,680,.9,'andando'],['sambista',440,680,.95,'dancando'],['manif1',800,680,.95,'punho'],['ayo',600,690,1.7,'punho']];
  for(var i=0;i<fig.length;i++){var f=fig[i];s+=pessoa(f[0],{x:f[1],y:f[2],s:f[3],pose:f[4],emo:f[0]==='ayo'?'determinado':'feliz',flip:f[1]>600&&f[0]!=='ayo',cartaz:'NÓS|EXISTIMOS'});}
  MODO=old; return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+W+' '+H+'" aria-hidden="true">'+s+'</svg>';
}

/* ---------- roteiro: 6 capítulos ---------- */
var A=.75;
var CAPS=[
{n:1,t:"Antes de tudo, havia história",sub:"Reinos, ciência e comércio muito antes dos navios",pags:[
 [
  {w:'largo',bg:'sala',alt:'Ayo e a avó na sala, com um caderno antigo sobre a mesa',obj:[['mesa',400,290,220],['caderno',400,226,true]],
   pers:[{p:'ayo',x:300,y:290,s:A,pose:'sentado',emo:'triste'},{p:'vo',x:560,y:292,s:A,pose:'segurar',emo:'feliz',flip:true,prop:'livro'}],
   cap:{t:"Hoje. Uma casa qualquer no Brasil. Ayo, 15 anos, tem um trabalho de escola para entregar.",pos:'tl'},
   bal:[{de:0,x:200,y:70,t:"Vó, o trabalho é sobre consciência negra. Mas o livro só fala de escravidão..."},{de:1,x:620,y:80,t:"Então o livro começou a história pelo meio, minha filha."}]},
  {bg:'sala',alt:'A avó entrega o caderno a Ayo',pers:[{p:'vo',x:120,y:292,s:A,pose:'apontar',emo:'feliz'},{p:'ayo',x:290,y:290,s:A,pose:'segurar',emo:'surpresa',flip:true,prop:'caderno'}],
   bal:[{de:0,x:130,y:60,t:"Este caderno era da sua bisavó. Ela anotava tudo o que ouvia dos mais velhos."},{de:1,x:300,y:150,t:"Tem um mapa da África aqui!"}]},
  {bg:'savana',hora:'tarde',fx:['radial'],alt:'Ayo é puxada para dentro das páginas do caderno',pers:[{p:'ayo',x:200,y:300,s:.9,pose:'bracos',emo:'surpresa'}],sfx:{t:"FIUUUM",x:300,y:90,rot:-12},
   cap:{t:"Nas páginas seguintes, Ayo encontra o que o livro não contava.",pos:'bl'}}
 ],[
  {w:'largo',bg:'cidadeantiga',alt:'Ayo caminha por uma cidade de barro no Império do Mali, com um mercador',obj:[['placa',110,290,'TIMBUKTU']],
   pers:[{p:'mercador',x:560,y:292,s:A,pose:'apontar',emo:'feliz'},{p:'ayo',x:380,y:294,s:A,pose:'andando',emo:'surpresa',flip:true}],
   cap:{selo:'fato',t:"Império do Mali, século XIV. O império controlava rotas de ouro e sal. Em 1324, seu imperador Mansa Musa fez uma peregrinação a Meca tão rica que o preço do ouro caiu no Cairo.",pos:'tl'},
   bal:[{de:0,x:620,y:120,t:"Ouro de Bambuk, sal do deserto, livros de Timbuktu. Aqui tudo circula."},{de:1,x:250,y:160,t:"Livros?!"}]},
  {bg:'biblioteca',alt:'Um sábio mostra manuscritos a Ayo numa biblioteca de Timbuktu',pers:[{p:'sabio',x:120,y:294,s:A,pose:'segurar',emo:'feliz'},{p:'ayo',x:290,y:294,s:A,pose:'parado',emo:'feliz',flip:true}],
   cap:{selo:'fato',t:"Timbuktu reuniu dezenas de milhares de manuscritos sobre astronomia, matemática, medicina e direito. Muitos existem até hoje.",pos:'tl',max:40},
   bal:[{de:0,x:150,y:190,t:"Quem escreve não desaparece.",tipo:'fala'}]},
  {bg:'palacio',alt:'Ayo observa artesãos do Reino do Benin fundindo placas de bronze',pers:[{p:'artesao',x:110,y:294,s:A,pose:'segurar',emo:'neutro'},{p:'ayo',x:290,y:294,s:A,pose:'parado',emo:'feliz',flip:true}],
   cap:{selo:'fato',t:"Reino do Benin (atual Nigéria), séculos XV a XIX: artesãos fundiam placas de bronze com uma técnica que impressionou os europeus.",pos:'tl',max:40},
   bal:[{de:1,x:280,y:175,t:"Ciência, arte, comércio, universidades... tudo isso antes de qualquer navio."}]}
 ],[
  {w:'largo',bg:'savana',hora:'tarde',alt:'Ayo escreve no caderno diante de um baobá',obj:[['caderno',520,260,true]],pers:[{p:'ayo',x:560,y:296,s:A,pose:'sentado',emo:'determinado'}],
   cap:{selo:'interp',t:"Historiadores lembram: a África tinha milhares de povos, línguas e reinos diferentes. Não existia 'uma' África, e sim muitas.",pos:'tl'},
   bal:[{de:0,x:300,y:110,t:"A história não começou na escravidão. Começou muito antes.",tipo:'pensa'}]},
  {bg:'palacio',hora:'noite',alt:'O rei do Congo recebe embaixadores',pers:[{p:'rei',x:120,y:294,s:A,pose:'bracos',emo:'neutro'},{p:'ayo',x:300,y:294,s:A,pose:'parado',emo:'surpresa',flip:true}],
   cap:{selo:'fato',t:"Reino do Congo, 1491: o rei Nzinga a Nkuwu recebe os portugueses como soberano, troca embaixadores e cartas com Lisboa.",pos:'tl',max:40},
   bal:[{de:1,x:300,y:180,t:"Como iguais..."}]},
  {bg:'savana',hora:'noite',alt:'Ayo, de noite, olha as estrelas',pers:[{p:'ayo',x:200,y:300,s:.95,pose:'cabeca',emo:'feliz'}],
   cap:{selo:'reflex',t:"O que mais ficou de fora do seu livro?",pos:'br',max:30}}
 ]]},
{n:2,t:"A travessia e a escravidão",sub:"O tráfico transatlântico e a chegada forçada ao Brasil",pags:[
 [
  {w:'largo',bg:'porto',hora:'tarde',fx:['vinheta'],alt:'Um porto africano ao entardecer; um navio negreiro espera; Ayo leva a mão à boca',
   pers:[{p:'escravizado',x:190,y:296,s:.7,pose:'andando',emo:'triste'},{p:'escravizada',x:250,y:296,s:.7,pose:'andando',emo:'triste'},{p:'escravizado',x:310,y:296,s:.7,pose:'andando',emo:'triste'},{p:'ayo',x:640,y:296,s:A,pose:'boca',emo:'triste',flip:true}],
   cap:{selo:'fato',t:"Entre os séculos XVI e XIX, cerca de 4,8 milhões de africanos foram trazidos à força para o Brasil, o maior destino do tráfico transatlântico (Slave Voyages Database).",pos:'tl'},
   bal:[{de:3,x:640,y:110,t:"Eles não escolheram vir."}]},
  {bg:'porao',alt:'No porão escuro do navio, uma mulher fala com Ayo',fx:['tone'],pers:[{p:'mulher',x:130,y:300,s:A,pose:'sentado',emo:'determinado'},{p:'ayo',x:300,y:300,s:A,pose:'sentado',emo:'triste',flip:true}],
   cap:{selo:'drama',t:"A travessia durava entre 30 e 60 dias. Muitos morriam antes de chegar.",pos:'tl',max:38},
   bal:[{de:0,x:150,y:150,t:"Lembre do meu nome. Lembre da minha língua."}]},
  {bg:'porao',fx:['radial'],alt:'Rosto de Ayo em close, com lágrimas',pers:[{p:'ayo',x:200,y:420,s:1.5,pose:'parado',emo:'triste'}],
   cap:{selo:'interp',t:"Cada pessoa ali tinha nome, família, ofício, língua e religião.",pos:'bl',max:34}}
 ],[
  {w:'largo',bg:'canavial',alt:'Engenho de açúcar: pessoas escravizadas trabalham no canavial',obj:[],pers:[{p:'escravizado',x:150,y:298,s:A,pose:'segurar',emo:'neutro'},{p:'escravizada',x:260,y:298,s:A,pose:'parado',emo:'neutro',prop:'cesto'},{p:'crianca',x:340,y:298,s:.55,pose:'parado',emo:'triste'},{p:'ayo',x:600,y:298,s:A,pose:'parado',emo:'triste',flip:true}],
   cap:{selo:'fato',t:"No Brasil, a escravidão durou mais de 300 anos: no açúcar, nas minas, no café e nas cidades. Pessoas escravizadas construíram quase tudo o que existia.",pos:'tl'},
   bal:[{de:3,x:620,y:120,t:"E as crianças?"},{de:0,x:200,y:110,t:"Também. Nasciam escravizadas.",tipo:'fala'}]},
  {bg:'rua',alt:'Rua do Rio de Janeiro no século XIX; uma ganhadeira carrega um cesto',pers:[{p:'ganhadeira',x:120,y:296,s:A,pose:'parado',emo:'neutro'},{p:'escravizado',x:230,y:296,s:A,pose:'segurar',emo:'neutro',prop:'livro'},{p:'ayo',x:330,y:296,s:A,pose:'parado',emo:'surpresa',flip:true}],
   cap:{selo:'fato',t:"Nas cidades, os 'escravos de ganho' vendiam, carregavam e cozinhavam, e entregavam quase tudo o que ganhavam ao senhor.",pos:'tl',max:40}},
  {bg:'canavial',hora:'noite',fx:['vinheta'],alt:'Ayo sozinha à noite no canavial',pers:[{p:'ayo',x:200,y:300,s:.9,pose:'boca',emo:'triste'}],
   bal:[{de:0,x:200,y:70,t:"Como alguém resistia a isso?",tipo:'pensa'}]}
 ],[
  {w:'largo',bg:'noite',alt:'Sob as estrelas, a voz da avó fala com Ayo',pers:[{p:'ayo',x:300,y:296,s:A,pose:'parado',emo:'determinado'},{p:'vo',x:560,y:296,s:A,pose:'bracos',emo:'feliz',flip:true}],
   cap:{selo:'interp',t:"Historiadores chamam de 'resistência cotidiana': fugas, trabalho lento, sabotagens, preservação da língua e da religião, compra de alforrias, negociação.",pos:'tl'},
   bal:[{de:1,x:580,y:110,t:"Resistindo todo dia. Guardando a língua, o tambor, a comida, o nome."}]},
  {bg:'sala',alt:'Ayo escreve no caderno',obj:[['mesa',200,290,200],['caderno',200,226,true]],pers:[{p:'ayo',x:200,y:290,s:A,pose:'sentado',emo:'determinado'}],
   cap:{selo:'reflex',t:"Este capítulo não mostra cenas de violência explícita, por escolha editorial. A violência da escravidão foi real e está documentada: veja as fontes.",pos:'tl',max:40}},
  {bg:'mata',hora:'tarde',fx:['velocidade'],alt:'Alguém corre na mata em direção às montanhas',pers:[{p:'quilombola',x:220,y:300,s:.8,pose:'correndo',emo:'determinado',prop:null}],sfx:{t:"TUM TUM",x:120,y:70,rot:-10,fs:26},
   cap:{t:"Continua no capítulo 3.",pos:'br',max:30}}
 ]]},
{n:3,t:"A resistência nunca parou",sub:"Quilombos, Palmares, revoltas e a resistência do dia a dia",pags:[
 [
  {w:'largo',bg:'mata',fx:['velocidade'],alt:'Ayo corre pela mata com um quilombola; tambores ao fundo',pers:[{p:'quilombola',x:260,y:300,s:.8,pose:'correndo',emo:'determinado',prop:null},{p:'ayo',x:440,y:300,s:.8,pose:'correndo',emo:'surpresa'}],sfx:{t:"TUM TUM",x:650,y:80,rot:-8},
   cap:{selo:'fato',t:"Quilombos eram comunidades formadas por pessoas fugidas da escravidão. Existiram em todo o Brasil. O maior foi Palmares, na Serra da Barriga, no atual estado de Alagoas.",pos:'tl'},
   bal:[{de:0,x:200,y:120,t:"Corre! Lá em cima ninguém manda na gente."}]},
  {bg:'quilombo',alt:'Dentro de Palmares: Zumbi recebe Ayo',pers:[{p:'zumbi',x:130,y:296,s:A,pose:'apontar',emo:'determinado'},{p:'ayo',x:300,y:296,s:A,pose:'parado',emo:'feliz',flip:true}],
   cap:{selo:'fato',t:"Palmares resistiu por quase cem anos (c. 1597 a 1695), com milhares de habitantes, roças, oficinas e governo próprio.",pos:'tl',max:40},
   bal:[{de:0,x:150,y:190,t:"Aqui plantamos, rezamos e decidimos juntos."}]},
  {bg:'quilombo',hora:'tarde',alt:'Dandara conversa com Ayo',pers:[{p:'dandara',x:130,y:296,s:A,pose:'parado',emo:'determinado'},{p:'ayo',x:300,y:296,s:A,pose:'parado',emo:'surpresa',flip:true}],
   cap:{selo:'interp',t:"Dandara aparece na tradição oral e na literatura como guerreira de Palmares. Não há documentos do século XVII sobre ela. Em 2019, foi inscrita no Livro dos Heróis e Heroínas da Pátria.",pos:'tl',max:40},
   bal:[{de:0,x:150,y:200,t:"Resistir também é lembrar."}]}
 ],[
  {w:'largo',bg:'quilombo',hora:'tarde',fx:['radial','vinheta'],alt:'A paliçada de Palmares sob ataque; Zumbi ergue a lança',pers:[{p:'zumbi',x:420,y:300,s:.95,pose:'punho',emo:'grito'},{p:'quilombola2',x:220,y:300,s:A,pose:'correndo',emo:'surpresa',prop:null},{p:'quilombola',x:620,y:300,s:A,pose:'punho',emo:'raiva',flip:true}],sfx:{t:"BUUUM",x:140,y:80,rot:-14},
   cap:{selo:'fato',t:"Em 1694, uma expedição comandada por Domingos Jorge Velho destruiu o Cerco da Serra da Barriga. Zumbi continuou lutando até ser morto em 20 de novembro de 1695.",pos:'tr'}},
  {bg:'noite',alt:'Ayo e a avó sob as estrelas',pers:[{p:'ayo',x:120,y:296,s:A,pose:'parado',emo:'triste'},{p:'vo',x:290,y:296,s:A,pose:'abraco',emo:'neutro',flip:true}],
   bal:[{de:0,x:120,y:70,t:"Por isso o 20 de novembro."},{de:1,x:290,y:150,t:"Por isso. Não é só uma data. É um nome."}]},
  {bg:'rua',hora:'noite',fx:['vinheta'],alt:'Salvador, 1835: africanos muçulmanos se organizam à noite',pers:[{p:'escravizado',x:110,y:296,s:A,pose:'segurar',emo:'determinado',prop:'livro'},{p:'mulher',x:220,y:296,s:A,pose:'parado',emo:'determinado'},{p:'ayo',x:330,y:296,s:A,pose:'parado',emo:'surpresa',flip:true}],
   cap:{selo:'fato',t:"1835, Salvador: a Revolta dos Malês, organizada por africanos muçulmanos, foi o maior levante urbano de escravizados do país.",pos:'tl',max:40}}
 ],[
  {w:'largo',bg:'cozinha',alt:'Uma cozinha com panela no fogo e um tambor; uma mulher fala com Ayo',obj:[['tambor',640,296,.9]],pers:[{p:'baiana',x:260,y:296,s:A,pose:'apontar',emo:'feliz'},{p:'ayo',x:460,y:296,s:A,pose:'parado',emo:'feliz',flip:true}],
   cap:{selo:'interp',t:"Resistir também era cotidiano: manter religiões, línguas, comidas e músicas, comprar a própria liberdade, fugir, negociar e formar irmandades.",pos:'tl'},
   bal:[{de:0,x:240,y:110,t:"O tambor fala o que a boca não pode."}]},
  {bg:'rua',alt:'Luiz Gama diante de um tribunal, com um livro de leis na mão',obj:[['papel',300,110,70,60,'LEI 1831',4]],pers:[{p:'gama',x:130,y:296,s:A,pose:'apontar',emo:'determinado',prop:null},{p:'ayo',x:320,y:296,s:A,pose:'parado',emo:'feliz',flip:true}],
   cap:{selo:'fato',t:"Luiz Gama, vendido pelo próprio pai, aprendeu a ler aos 17 anos e libertou centenas de pessoas nos tribunais usando a lei de 1831, que proibia o tráfico.",pos:'tl',max:40},
   bal:[{de:0,x:130,y:200,t:"Trazida depois de 1831? Então é livre.",tipo:'fala'}]},
  {bg:'savana',hora:'tarde',alt:'Ayo escreve no caderno',obj:[['caderno',200,262,true]],pers:[{p:'ayo',x:200,y:300,s:A,pose:'sentado',emo:'determinado'}],
   bal:[{de:0,x:200,y:70,t:"A resistência nunca parou. Só mudou de forma.",tipo:'pensa'}]}
 ]]},
{n:4,t:"Abolição não significou igualdade",sub:"A Lei Áurea e o que veio depois de 1888",pags:[
 [
  {w:'largo',bg:'rua',alt:'13 de maio de 1888: uma multidão comemora a Lei Áurea na rua',obj:[['papel',60,100,90,70,'LEI 3.353',4]],pers:[{p:'liberto',x:260,y:296,s:A,pose:'punho',emo:'feliz'},{p:'liberta',x:360,y:296,s:A,pose:'bracos',emo:'feliz'},{p:'crianca',x:430,y:296,s:.55,pose:'bracos',emo:'feliz'},{p:'ayo',x:600,y:296,s:A,pose:'parado',emo:'feliz',flip:true}],sfx:{t:"VIVA!",x:680,y:90,rot:-10},
   cap:{selo:'fato',t:"13 de maio de 1888. A Lei Áurea, com apenas dois artigos, extingue a escravidão. O Brasil foi o último país das Américas a abolir.",pos:'tl'}},
  {bg:'rua',hora:'tarde',alt:'Uma família de libertos conversa com Ayo',pers:[{p:'liberto',x:110,y:296,s:A,pose:'bracos',emo:'triste'},{p:'liberta',x:200,y:296,s:A,pose:'parado',emo:'triste'},{p:'ayo',x:320,y:296,s:A,pose:'parado',emo:'triste',flip:true}],
   bal:[{de:0,x:150,y:70,t:"Livres. E agora? Sem terra, sem escola, sem casa."}],
   cap:{selo:'fato',t:"Não houve indenização, terra nem políticas para os libertos. A Lei de Terras, de 1850, já dificultava o acesso à propriedade.",pos:'bl',max:40}},
  {bg:'cortico',alt:'Cortiço e fábrica; imigrantes europeus entram no portão',pers:[{p:'colega4',x:110,y:296,s:.7,pose:'andando',emo:'neutro'},{p:'colega1',x:170,y:296,s:.7,pose:'andando',emo:'neutro'},{p:'operario',x:320,y:296,s:A,pose:'parado',emo:'triste',flip:true}],
   cap:{selo:'fato',t:"O governo incentivou a imigração europeia para o trabalho assalariado. A população negra foi empurrada para cortiços, morros e trabalhos informais.",pos:'tl',max:40}}
 ],[
  {w:'largo',bg:'rua',hora:'noite',fx:['velocidade'],alt:'Um policial persegue um capoeirista, que escapa com uma ginga',pers:[{p:'policial',x:260,y:296,s:A,pose:'apontar',emo:'raiva'},{p:'capoeirista',x:520,y:300,s:.85,pose:'ginga',emo:'feliz',flip:true},{p:'ayo',x:700,y:296,s:A,pose:'boca',emo:'surpresa',flip:true}],sfx:{t:"GINGA!",x:560,y:80,rot:-12},
   cap:{selo:'fato',t:"O Código Penal de 1890 criminalizou a capoeira e a 'vadiagem'. Práticas culturais negras viraram caso de polícia.",pos:'tl'},
   bal:[{de:0,x:250,y:120,t:"Capoeira é crime!",tipo:'grito'}]},
  {bg:'cortico',alt:'Sede da Frente Negra Brasileira em São Paulo, com jornal e bandeira',obj:[['bandeira',60,296,'#1B1816'],['papel',300,100,80,60,'A VOZ DA RAÇA',4]],pers:[{p:'operaria',x:150,y:296,s:A,pose:'segurar',emo:'feliz',prop:'livro'},{p:'operario',x:250,y:296,s:A,pose:'parado',emo:'feliz',flip:true}],
   cap:{selo:'fato',t:"1931: nasce em São Paulo a Frente Negra Brasileira, com escola, jornal ('A Voz da Raça') e milhares de membros. Foi fechada em 1937, no Estado Novo.",pos:'tl',max:40}},
  {bg:'noite',alt:'Ayo e a avó conversam sob as estrelas',pers:[{p:'ayo',x:120,y:296,s:A,pose:'parado',emo:'determinado'},{p:'vo',x:290,y:296,s:A,pose:'parado',emo:'neutro',flip:true}],
   bal:[{de:0,x:120,y:70,t:"A lei acabou com a escravidão, mas não com o racismo."},{de:1,x:290,y:160,t:"Uma assinatura não desfaz trezentos anos."}]}
 ],[
  {w:'largo',bg:'teatro',alt:'Abdias do Nascimento no palco do Teatro Experimental do Negro, com atores',pers:[{p:'abdias',x:400,y:296,s:A,pose:'apontar',emo:'determinado'},{p:'ator',x:250,y:296,s:A,pose:'bracos',emo:'feliz'},{p:'atriz',x:560,y:296,s:A,pose:'bracos',emo:'feliz',flip:true},{p:'ayo',x:700,y:296,s:A,pose:'parado',emo:'feliz',flip:true}],
   cap:{selo:'fato',t:"1944: Abdias do Nascimento funda no Rio o Teatro Experimental do Negro, que formava atores, alfabetizava adultos e publicava o jornal Quilombo.",pos:'tl'},
   bal:[{de:0,x:420,y:100,t:"No palco, no jornal, na escola: vamos ocupar."}]},
  {bg:'sala',alt:'Ayo escreve no caderno na sala',obj:[['mesa',200,290,200],['caderno',200,226,true]],pers:[{p:'ayo',x:200,y:290,s:A,pose:'sentado',emo:'determinado'}],
   bal:[{de:0,x:200,y:70,t:"A abolição foi um começo, não um fim.",tipo:'pensa'}],
   cap:{selo:'interp',t:"Muitos historiadores chamam o pós-abolição de 'abandono': liberdade sem cidadania.",pos:'bl',max:36}},
  {bg:'roda',hora:'tarde',fx:['velocidade'],alt:'Uma roda de samba se forma; continua no capítulo 5',obj:[['tambor',100,296,.8]],pers:[{p:'sambista',x:260,y:296,s:A,pose:'dancando',emo:'feliz'}],sfx:{t:"TUM-TUM-PÁ",x:220,y:70,rot:-8,fs:24},
   cap:{t:"Continua no capítulo 5.",pos:'br',max:30}}
 ]]},
{n:5,t:"Cultura, identidade e protagonismo",sub:"Música, literatura, esporte, ciência e educação",pags:[
 [
  {w:'largo',bg:'roda',hora:'noite',alt:'Roda de samba à noite: Ayo dança com sambistas',obj:[['tambor',120,296,.9]],pers:[{p:'sambista',x:300,y:296,s:A,pose:'dancando',emo:'feliz'},{p:'sambista2',x:440,y:296,s:A,pose:'bracos',emo:'feliz'},{p:'ayo',x:600,y:296,s:A,pose:'dancando',emo:'feliz',flip:true}],sfx:{t:"TUM-TUM-PÁ",x:700,y:80,rot:-8,fs:26},
   cap:{selo:'fato',t:"O samba nasceu de rodas de africanos e descendentes na Bahia e no Rio. 'Pelo Telefone', de 1917, foi o primeiro samba gravado.",pos:'tl'},
   bal:[{de:0,x:240,y:120,t:"Entra na roda, menina!"}]},
  {bg:'teatro',alt:'Chiquinha Gonzaga rege uma orquestra',pers:[{p:'chiquinha',x:160,y:296,s:A,pose:'punho',emo:'determinado',prop:'batuta'},{p:'ayo',x:320,y:296,s:A,pose:'parado',emo:'surpresa',flip:true}],
   cap:{selo:'fato',t:"Chiquinha Gonzaga (1847 a 1935), neta de uma mulher escravizada, foi a primeira mulher a reger uma orquestra no Brasil e compôs 'Ó Abre Alas' (1899), a primeira marchinha de carnaval.",pos:'tl',max:40}},
  {bg:'biblioteca',alt:'Machado de Assis na Academia Brasileira de Letras',pers:[{p:'machado',x:130,y:296,s:A,pose:'segurar',emo:'neutro',prop:'livro'},{p:'ayo',x:300,y:296,s:A,pose:'parado',emo:'raiva',flip:true}],
   cap:{selo:'fato',t:"Machado de Assis, neto de pessoas alforriadas, fundou a Academia Brasileira de Letras em 1897 e foi seu primeiro presidente.",pos:'tl',max:40},
   bal:[{de:1,x:290,y:190,t:"O maior escritor do país era negro. Por que clarearam as fotos dele?"}]}
 ],[
  {w:'largo',bg:'cortico',hora:'tarde',alt:'Carolina Maria de Jesus escreve em cadernos recolhidos do lixo',obj:[['pilha',520,296]],pers:[{p:'carolina',x:400,y:296,s:A,pose:'segurar',emo:'determinado'},{p:'ayo',x:600,y:296,s:A,pose:'parado',emo:'feliz',flip:true}],
   cap:{selo:'fato',t:"Carolina Maria de Jesus, catadora de papel na favela do Canindé, em São Paulo, escreveu 'Quarto de Despejo' (1960), traduzido para mais de dez línguas.",pos:'tl'},
   bal:[{de:0,x:380,y:110,t:"Escrevo porque sou. Não importa onde.",tipo:'fala'}],cap2:{selo:'drama',t:"Diálogo fictício.",pos:'br',max:20}},
  {bg:'estadio',alt:'Pelé em campo',pers:[{p:'pele',x:150,y:296,s:A,pose:'correndo',emo:'feliz'},{p:'ayo',x:320,y:296,s:A,pose:'punho',emo:'feliz',flip:true}],sfx:{t:"GOOOL",x:300,y:70,rot:-10,fs:28},
   cap:{selo:'fato',t:"No esporte, Pelé foi três vezes campeão mundial (1958, 1962 e 1970). Na ciência, Milton Santos recebeu o Prêmio Vautrin Lud (1994), o 'Nobel da geografia'.",pos:'bl',max:40}},
  {bg:'escola',alt:'Milton Santos e Lélia Gonzalez numa sala de aula',pers:[{p:'milton',x:110,y:296,s:A,pose:'segurar',emo:'feliz'},{p:'lelia',x:230,y:296,s:A,pose:'apontar',emo:'determinado'},{p:'ayo',x:340,y:296,s:A,pose:'parado',emo:'feliz',flip:true}],
   cap:{selo:'fato',t:"Lélia Gonzalez ajudou a fundar o Movimento Negro Unificado e criou o conceito de 'amefricanidade'.",pos:'tl',max:40},
   bal:[{de:2,x:320,y:190,t:"Representatividade não é favor. É história."}]}
 ],[
  {w:'largo',bg:'roda',hora:'tarde',alt:'Festa de cultura afro-brasileira: capoeira, baiana de acarajé e maracatu',obj:[['berimbau',80,296],['tambor',720,296,.9]],pers:[{p:'capoeirista',x:220,y:300,s:A,pose:'ginga',emo:'feliz'},{p:'capoeirista2',x:330,y:300,s:A,pose:'ginga',emo:'feliz',flip:true},{p:'baiana',x:480,y:296,s:A,pose:'parado',emo:'feliz'},{p:'ayo',x:620,y:296,s:A,pose:'bracos',emo:'feliz',flip:true}],
   cap:{selo:'fato',t:"Capoeira (UNESCO, 2014), samba de roda (2005), ofício das baianas de acarajé (IPHAN, 2005), jongo e maracatu: patrimônios culturais reconhecidos.",pos:'tl'},
   bal:[{de:3,x:640,y:110,t:"Tudo isso veio com eles. E ficou."}]},
  {bg:'cozinha',alt:'Ayo prova acarajé com uma baiana',pers:[{p:'baiana',x:130,y:296,s:A,pose:'segurar',emo:'feliz'},{p:'ayo',x:300,y:296,s:A,pose:'segurar',emo:'feliz',flip:true}],
   cap:{selo:'interp',t:"Comida, palavra, música, fé e ciência: a cultura brasileira é também afro-brasileira.",pos:'tl',max:40}},
  {bg:'savana',hora:'tarde',alt:'Ayo escreve no caderno',obj:[['caderno',200,262,true]],pers:[{p:'ayo',x:200,y:300,s:A,pose:'sentado',emo:'feliz'}],
   bal:[{de:0,x:200,y:70,t:"E o que acontece hoje?",tipo:'pensa'}]}
 ]]},
{n:6,t:"Uma história que continua",sub:"Movimentos, conquistas, desafios e a nossa responsabilidade",pags:[
 [
  {w:'largo',bg:'manifestacao',alt:'7 de julho de 1978: manifestação nas escadarias do Theatro Municipal de São Paulo',pers:[{p:'manif1',x:260,y:296,s:A,pose:'punho',emo:'grito',cartaz:'CONTRA O|RACISMO'},{p:'manif2',x:420,y:296,s:A,pose:'punho',emo:'determinado',cartaz:'MOVIMENTO|NEGRO'},{p:'manif3',x:580,y:296,s:A,pose:'punho',emo:'determinado',cartaz:'UNIFICADO'},{p:'ayo',x:720,y:296,s:A,pose:'punho',emo:'determinado',flip:true}],sfx:{t:"REAJA!",x:120,y:90,rot:-10},
   cap:{selo:'fato',t:"7 de julho de 1978: nas escadarias do Theatro Municipal de São Paulo, nasce o Movimento Negro Unificado, em protesto contra a discriminação e a violência policial.",pos:'tl'}},
  {bg:'cidadehoje',alt:'Um texto de lei colado num mural da cidade',obj:[['papel',40,90,120,90,'CONSTITUIÇÃO 1988',5]],pers:[{p:'ayo',x:290,y:296,s:A,pose:'apontar',emo:'surpresa',flip:true}],
   cap:{selo:'fato',t:"1988: a Constituição torna o racismo crime inafiançável e imprescritível. 1989: a Lei Caó define os crimes de racismo.",pos:'bl',max:40}},
  {bg:'escola',alt:'Sala de aula: a professora mostra a Lei 10.639',pers:[{p:'professora',x:120,y:296,s:A,pose:'apontar',emo:'feliz'},{p:'ayo',x:300,y:296,s:A,pose:'parado',emo:'feliz',flip:true}],
   cap:{selo:'fato',t:"2003: a Lei 10.639 obriga o ensino de história e cultura afro-brasileira e africana nas escolas. 2012: a Lei de Cotas abre as universidades federais.",pos:'tl',max:40},
   bal:[{de:1,x:300,y:200,t:"É por isso que estou fazendo este trabalho."}]}
 ],[
  {w:'largo',bg:'cidadehoje',alt:'Conceição Evaristo, Sueli Carneiro e Marielle Franco na cidade de hoje',pers:[{p:'conceicao',x:220,y:296,s:A,pose:'segurar',emo:'feliz'},{p:'sueli',x:400,y:296,s:A,pose:'apontar',emo:'determinado'},{p:'marielle',x:560,y:296,s:A,pose:'punho',emo:'determinado'},{p:'ayo',x:700,y:296,s:A,pose:'parado',emo:'feliz',flip:true}],
   cap:{selo:'fato',t:"Hoje: Conceição Evaristo e a 'escrevivência'; Sueli Carneiro e o Geledés; Marielle Franco, vereadora assassinada em 2018, cujo caso virou símbolo da luta por justiça.",pos:'tl'}},
  {bg:'cidadehoje',hora:'noite',fx:['radial'],alt:'Ayo diante dos números da desigualdade',obj:[['papel',30,90,150,80,'55,5%',5]],pers:[{p:'ayo',x:300,y:296,s:A,pose:'parado',emo:'determinado',flip:true}],
   cap:{selo:'fato',t:"Pretos e pardos são 55,5% da população (IBGE, 2022), mas têm renda menor e são a maioria das vítimas de homicídio (Atlas da Violência).",pos:'bl',max:40},
   bal:[{de:0,x:300,y:70,t:"Então a história não acabou."}]},
  {bg:'sala',alt:'A avó fala com Ayo na sala',pers:[{p:'vo',x:120,y:292,s:A,pose:'apontar',emo:'feliz'},{p:'ayo',x:290,y:292,s:A,pose:'parado',emo:'determinado',flip:true}],
   bal:[{de:0,x:140,y:70,t:"Nunca acaba. Cada geração escreve uma página."}]}
 ],[
  {w:'largo',bg:'escola',alt:'Ayo apresenta o trabalho na escola com os colegas; todos erguem o punho',pers:[{p:'colega1',x:150,y:296,s:.7,pose:'punho',emo:'feliz'},{p:'colega2',x:230,y:296,s:.7,pose:'punho',emo:'feliz'},{p:'colega3',x:310,y:296,s:.7,pose:'punho',emo:'feliz'},{p:'ayo',x:420,y:296,s:.85,pose:'punho',emo:'feliz'},{p:'colega4',x:530,y:296,s:.7,pose:'punho',emo:'feliz',flip:true},{p:'professora',x:660,y:296,s:.7,pose:'bracos',emo:'feliz',flip:true}],sfx:{t:"NÓS TAMBÉM EXISTIMOS!",x:400,y:70,rot:-4,fs:30},
   cap:{t:"Hoje, na escola de Ayo.",pos:'bl',max:30},
   bal:[{de:3,x:420,y:150,t:"Nossa história não começou na escravidão. E não termina aqui.",max:34}]},
  {bg:'sala',hora:'tarde',alt:'Ayo escreve a última página do caderno',obj:[['mesa',200,290,200],['caderno',200,226,true]],pers:[{p:'ayo',x:200,y:290,s:A,pose:'sentado',emo:'feliz'}],
   bal:[{de:0,x:200,y:70,t:"Agora é a minha vez de anotar.",tipo:'pensa'}]},
  {bg:'noite',alt:'Ayo e a avó olham as estrelas; fim',pers:[{p:'ayo',x:130,y:296,s:A,pose:'parado',emo:'feliz'},{p:'vo',x:280,y:296,s:A,pose:'abraco',emo:'feliz',flip:true}],
   cap:{selo:'reflex',t:"Combater o racismo é responsabilidade de todos. Conhecer a história é o primeiro passo. Fim.",pos:'tl',max:40}}
 ]]}
];

/* ---------- leitor ---------- */
function LS(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k));localStorage.setItem(k,JSON.stringify(v));}catch(e){return null}}
var est={cap:0,pag:0,modo:LS('hq-modo')||'hq',lendo:false};
var el={};
function q(id){return document.getElementById(id)}
function setModo(m,salvar){
  MODO=est.modo=m; if(salvar!==false) LS('hq-modo',m);
  document.querySelectorAll('[data-modo]').forEach(function(b){b.setAttribute('aria-pressed',String(b.getAttribute('data-modo')===m))});
  if(est.lendo) desenhar(false); desenharCapitulos(); desenharCapa();
}
function progresso(){return LS('hq-prog')||{}}
function marcar(c,p){var pr=progresso();pr.cap=c;pr.pag=p;pr.lidos=pr.lidos||{};pr.lidos[c]=Math.max(pr.lidos[c]||0,p+1);LS('hq-prog',pr);}
function desenharCapa(){
  if(!el.capaArte) return; el.capaArte.innerHTML=capaSVG(est.modo);
  var pr=progresso(); var cont=q('hq-continuar'); if(cont){ if(pr.cap!=null){cont.hidden=false;cont.textContent='Continuar: cap. '+(pr.cap+1)+', página '+(pr.pag+1);} else cont.hidden=true; }
}
function desenharCapitulos(){
  if(!el.grid) return; var pr=progresso(), lidos=pr.lidos||{}, h='';
  for(var i=0;i<CAPS.length;i++){var c=CAPS[i], tot=c.pags.length, feito=Math.min(tot,lidos[i]||0), pct=Math.round(feito/tot*100);
    h+='<li><button class="hq-cap'+(feito>=tot?' lido':'')+'" type="button" data-cap="'+i+'"><div class="vinheta">'+painelSVG(c.pags[0][0],est.modo)+'</div><div class="tx"><small>Capítulo '+c.n+'</small><h3>'+esc(c.t)+'</h3><p>'+esc(c.sub)+'</p></div><div class="pe"><span>'+tot+' páginas</span><span class="barra"><i style="width:'+pct+'%"></i></span><span class="st">'+(feito>=tot?'Lido':feito?pct+'%':'Começar')+'</span></div></button></li>';}
  el.grid.innerHTML=h;
}
function abrirLeitor(cap,pag,anim){
  est.cap=cap; est.pag=pag; est.lendo=true; MODO=est.modo;
  q('hq-inicio').hidden=true; el.leitor.hidden=false; document.body.classList.add('travado-hq');
  if(anim!==false) cartao(CAPS[cap]);
  desenhar(false); marcar(cap,pag);
  try{ window.scrollTo({top:0,behavior:'instant'}); }catch(e){ window.scrollTo(0,0); }
  var h='#hq/'+(cap+1)+'/'+(pag+1); if(location.hash!==h) history.replaceState(null,'',h);
}
function fecharLeitor(){
  est.lendo=false; el.leitor.hidden=true; q('hq-inicio').hidden=false; document.body.classList.remove('travado-hq');
  if(document.fullscreenElement) document.exitFullscreen().catch(function(){});
  desenharCapitulos(); desenharCapa();
  if(location.hash.indexOf('#hq/')===0) history.replaceState(null,'','#hq/capitulos');
  var sec=q('hq-capitulos'); if(sec) sec.scrollIntoView({block:'start'});
}
function cartao(c){
  if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var d=document.createElement('div'); d.className='cartao-cap'; d.setAttribute('aria-hidden','true');
  d.innerHTML='<div class="in"><small>Capítulo '+c.n+' de '+CAPS.length+'</small><h2>'+esc(c.t)+'</h2><p>'+esc(c.sub)+'</p></div>';
  document.body.appendChild(d); setTimeout(function(){d.remove()},2700);
}
function desenhar(volta){
  var c=CAPS[est.cap], pg=c.pags[est.pag], h='';
  for(var i=0;i<pg.length;i++){var p=pg[i]; h+='<div class="painel'+(p.w==='largo'?' largo':'')+'">'+painelSVG(p,est.modo)+'</div>';}
  el.pal.innerHTML='<div class="pagina'+(est.modo==='manga'?' manga':'')+(volta?' volta':'')+'">'+h+'</div>';
  var fim=est.pag===c.pags.length-1;
  if(fim){ var ult=est.cap===CAPS.length-1; el.pal.innerHTML+='<div class="hq-fim"><h2>'+(ult?'Fim da história. Não da luta.':'Fim do capítulo '+c.n)+'</h2><p>'+(ult?'Obrigado por ler. A história continua com você: explore o museu, teste o que aprendeu no quiz e conheça as fontes.':'Próximo: '+esc(CAPS[est.cap+1].t)+'.')+'</p><div class="acoes">'+(ult?'<a class="btn" href="#museu">Entrar no museu</a><a class="btn linha" href="#quiz">Fazer o quiz</a>':'<button class="btn" type="button" data-prox-cap>Próximo capítulo <span class="seta">→</span></button>')+'<button class="btn linha" type="button" data-sair>Todos os capítulos</button></div></div>'; }
  el.cap.innerHTML='<small>Cap. '+c.n+'</small><b>'+esc(c.t)+'</b>';
  var tot=CAPS.reduce(function(a,cc){return a+cc.pags.length},0), ate=0; for(var k=0;k<est.cap;k++) ate+=CAPS[k].pags.length; ate+=est.pag+1;
  el.prog.style.transform='scaleX('+(ate/tot)+')';
  el.pg.innerHTML='Página <b>'+(est.pag+1)+'</b> de '+c.pags.length+' · '+ate+'/'+tot+' no total';
  el.ant.disabled=(est.cap===0&&est.pag===0); el.prox.disabled=(est.cap===CAPS.length-1&&fim);
  el.prox.textContent=fim?(est.cap===CAPS.length-1?'Fim':'Próximo capítulo →'):'Próxima página →';
  el.pal.scrollTop=0; try{ window.scrollTo({top:0,behavior:'instant'}); }catch(e){ window.scrollTo(0,0); }
}
function proximo(){var c=CAPS[est.cap]; if(est.pag<c.pags.length-1){est.pag++;marcar(est.cap,est.pag);desenhar(false);} else if(est.cap<CAPS.length-1){abrirLeitor(est.cap+1,0,true);return;} history.replaceState(null,'','#hq/'+(est.cap+1)+'/'+(est.pag+1));}
function anterior(){if(est.pag>0){est.pag--;desenhar(true);} else if(est.cap>0){est.cap--;est.pag=CAPS[est.cap].pags.length-1;desenhar(true);} marcar(est.cap,est.pag); history.replaceState(null,'','#hq/'+(est.cap+1)+'/'+(est.pag+1));}

function rota(sub){
  if(!el.leitor) return;
  var m=/^(\d+)(?:\/(\d+))?$/.exec(sub||'');
  if(m){var c=Math.min(CAPS.length,Math.max(1,+m[1]))-1, p=Math.min(CAPS[c].pags.length,Math.max(1,+(m[2]||1)))-1; if(!est.lendo||est.cap!==c||est.pag!==p) abrirLeitor(c,p,!est.lendo||est.cap!==c); return;}
  if(est.lendo){est.lendo=false; el.leitor.hidden=true; q('hq-inicio').hidden=false; document.body.classList.remove('travado-hq');}
  desenharCapa(); desenharCapitulos();
  if(sub==='capitulos'){var sec=q('hq-capitulos'); if(sec) setTimeout(function(){sec.scrollIntoView({block:'start'})},30);}
}

function init(){
  el.leitor=q('leitor'); if(!el.leitor) return;
  el.pal=q('leitor-palco'); el.cap=q('leitor-cap'); el.pg=q('leitor-pg'); el.prog=q('leitor-prog'); el.ant=q('hq-ant'); el.prox=q('hq-prox'); el.grid=q('hq-grid'); el.capaArte=q('hq-arte');
  document.body.insertAdjacentHTML('afterbegin',defs());
  setModo(est.modo,false);
  document.addEventListener('click',function(e){
    var t=e.target.closest('[data-modo]'); if(t){setModo(t.getAttribute('data-modo'));return;}
    var b=e.target.closest('[data-cap]'); if(b){var c=+b.getAttribute('data-cap'); var pr=progresso(); var pag=(pr.cap===c&&pr.lidos&&pr.lidos[c]<CAPS[c].pags.length)?pr.pag:0; abrirLeitor(c,pag,true); return;}
    if(e.target.closest('#hq-comecar')){abrirLeitor(0,0,true);return;}
    if(e.target.closest('#hq-continuar')){var p2=progresso();abrirLeitor(p2.cap||0,p2.pag||0,true);return;}
    if(e.target.closest('[data-sair]')){fecharLeitor();return;}
    if(e.target.closest('[data-prox-cap]')){proximo();return;}
    if(e.target.closest('#hq-tela')){ if(document.fullscreenElement) document.exitFullscreen().catch(function(){}); else if(el.leitor.requestFullscreen) el.leitor.requestFullscreen().catch(function(){}); return; }
  });
  el.ant.addEventListener('click',anterior); el.prox.addEventListener('click',proximo);
  document.addEventListener('keydown',function(e){ if(!est.lendo||el.leitor.hidden) return; if(e.key==='ArrowRight'){e.preventDefault();proximo();} else if(e.key==='ArrowLeft'){e.preventDefault();anterior();} else if(e.key==='Escape'&&!document.fullscreenElement){fecharLeitor();} });
  var tx=null; el.pal.addEventListener('touchstart',function(e){tx=e.touches[0].clientX},{passive:true}); el.pal.addEventListener('touchend',function(e){ if(tx==null) return; var dx=e.changedTouches[0].clientX-tx; tx=null; if(Math.abs(dx)>60){ if(dx<0) proximo(); else anterior(); } },{passive:true});
}

window.HQ={CAPS:CAPS,painelSVG:painelSVG,capaSVG:capaSVG,defs:defs,rota:rota,init:init,setModo:setModo,modo:function(){return est.modo},pessoa:pessoa,F:function(m,fn){var o=MODO;MODO=m||'hq';var r=fn();MODO=o;return r}};
})();
