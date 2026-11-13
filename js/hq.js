/* =====================================================================
   VOZES DA RESISTÊNCIA — motor da história em quadrinhos
   Ilustrações vetoriais originais geradas em SVG a partir de uma
   descrição de cena, em estilo de nanquim: contorno a pena, pretos
   chapados, hachuras cruzadas para as sombras e papel creme. Os mesmos
   personagens (Ayo, Vó Benedita e as figuras históricas) são desenhados
   sempre pelas mesmas funções, o que garante consistência visual entre
   os quadros; diálogos ganham enquadramento em close. O "modo mangá"
   troca hachuras por retículas (screentone), papel branco, olhos
   grandes, linhas de velocidade e onomatopeias.
   ===================================================================== */
(function(){
'use strict';

var MODO='hq'; // 'hq' | 'manga'
var INK='#141211', PAPEL='#F7F1E6';
var UID=0; function uid(){return 'hqc'+(++UID)}

/* ---------- tons: toda cor da cena vira tinta, hachura ou papel ----------
   O desenho é "a nanquim": preto chapado, hachuras de densidades diferentes
   sobre papel creme (modo HQ) ou retículas sobre papel branco (modo mangá). */
var MANGA_MAP={
  '#6B4226':'url(#hq-tM)','#5A3A2A':'url(#hq-tM)','#4E2E1C':'url(#hq-tD)','#8A5A3A':'url(#hq-tL)','#D9B38C':'#fff',
  '#2F5D3A':'#fff','#2A3A5C':'url(#hq-tD)','#541F29':'url(#hq-tD)','#C6A46A':'url(#hq-tL)','#E9DFCF':'#fff','#F5F0E8':'#fff',
  '#72513D':'url(#hq-tM)','#D9C9A8':'#fff','#C98A5A':'url(#hq-tL)','#1F2538':'#111','#7A8A4A':'url(#hq-tL)','#2E5A6B':'url(#hq-tM)',
  '#A89880':'url(#hq-tL)','#C9C2B4':'#fff','#B8A98C':'url(#hq-tL)','#E8C9A0':'#fff','#4A3A2A':'url(#hq-tD)','#8A7A6A':'url(#hq-tL)',
  '#F2C14E':'#fff','#9A6B3A':'url(#hq-tM)','#5C7A3A':'url(#hq-tM)','#3B5A2A':'url(#hq-tD)','#CFC2A5':'#fff','#6A5A4A':'url(#hq-tM)',
  '#B9654A':'url(#hq-tL)','#3A1A1A':'#111','#D8CFC0':'#fff','#E0A040':'url(#hq-tL)','#8C2F2F':'url(#hq-tD)','#4F9B6B':'url(#hq-tM)'
};
var FIXOS={'#fff':'#fff','#ffffff':'#fff'};
function lum(h){var r=parseInt(h.slice(1,3),16),g=parseInt(h.slice(3,5),16),b=parseInt(h.slice(5,7),16);return (0.299*r+0.587*g+0.114*b)/255}
function nivel(h){if(!h||h[0]!=='#'||h.length<7)return 3;var l=lum(h);return l<.12?0:l<.22?1:l<.4?2:l<.62?3:l<.84?4:5}
/* a hachura precisa ter a mesma densidade em qualquer escala de figura:
   há um conjunto de padrões por faixa de escala (ESC é a escala da figura em desenho) */
var ESC=1, ESCALAS=[0.5,0.75,1,1.5,2,2.6,3.3,4.2];
function sufEsc(){var b=ESCALAS[0],d=1e9;for(var i=0;i<ESCALAS.length;i++){var e=Math.abs(ESCALAS[i]-ESC);if(e<d){d=e;b=ESCALAS[i];}}return b===1?'':'-'+String(b).replace('.','_')}
function tom(n){n=Math.max(0,Math.min(5,Math.round(n)));
  if(MODO==='manga'){ if(n===0) return '#000'; if(n===5) return '#fff'; return 'url(#hq-'+['','tX','tD','tM','tL'][n]+sufEsc()+')'; }
  if(n===0) return INK; if(n===5) return PAPEL; return 'url(#hq-'+['','xX','xD','xM','xL'][n]+sufEsc()+')';
}
function F(h){
  if(h==null) return 'none'; if(!h) return h; if(h[0]==='=') return h.slice(1); if(h[0]!=='#') return h;
  if(FIXOS[h]) return FIXOS[h];
  if(MODO==='manga'&&MANGA_MAP[h]) return MANGA_MAP[h];
  return tom(nivel(h));
}
function peleTom(sk){return MODO==='manga'?'#fff':tom(Math.max(nivel(sk)+1,3))}
function peleLuz(sk){return MODO==='manga'?'#fff':tom(5)}
function peleSombra(sk){return MODO==='manga'?tom(4):tom(nivel(sk)-1)}
function ink(){return MODO==='manga'?'#000':INK}
function sw(){return MODO==='manga'?2.4:2.1}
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
function txt(x,y,t,o){return '<text x="'+x+'" y="'+y+'"'+(o||'')+'>'+esc(t)+'</text>'}
/* traço só de contorno (sem preenchimento) */
function st(d,w,c,o){return '<path d="'+d+'" fill="none" stroke="'+F(c||ink())+'" stroke-width="'+(w||sw())+'" stroke-linecap="round" stroke-linejoin="round"'+(o||'')+'/>'}
/* hachura manual: n traços paralelos de comprimento len, centrados em (cx,cy), girados ang graus */
function hach(cx,cy,len,n,gap,ang,wd){var d='';for(var i=0;i<n;i++){var off=((i-(n-1)/2)*gap).toFixed(1);d+='M'+(-len/2)+','+off+' l'+len+',0 ';}return '<path d="'+d+'" fill="none" stroke="'+ink()+'" stroke-width="'+(wd||.7)+'" stroke-linecap="round" transform="translate('+cx+','+cy+') rotate('+ang+')"/>'}
function limb(x1,y1,x2,y2,c,w){return line(x1,y1,x2,y2,ink(),w+5)+line(x1,y1,x2,y2,c,w)}

/* ---------- personagens (elenco fixo) ----------
   skin/hair/roupas são cores de referência; viram tons de tinta.
   rosto: 'oval' | 'quadrado' | 'fino'; idade: 'velho' acrescenta rugas. */
var PERS={
  ayo:{skin:'#6B4226',hair:'afro',hairC:'#1A1412',top:'#2F5D3A',shirt:'#F5F0E8',bottom:'#2A3A5C',shoes:'#F5F0E8',acc:['faixa'],rosto:'fino'},
  vo:{skin:'#5A3A2A',hair:'coque',hairC:'#C9C2B4',top:'#541F29',dress:true,shawl:'#E9DFCF',acc:['oculos'],idade:'velho'},
  zumbi:{skin:'#4E2E1C',hair:'curto',hairC:'#1A1412',top:null,bottom:'#E9DFCF',acc:['colar'],prop:'lanca',rosto:'quadrado'},
  dandara:{skin:'#5A3A2A',hair:'turbante',hairC:'#C6A46A',top:'#E9DFCF',dress:true,acc:['colar'],prop:'lanca'},
  gama:{skin:'#4E2E1C',hair:'curto',hairC:'#1A1412',beard:true,top:'#1B1816',shirt:'#F5F0E8',bottom:'#1B1816',acc:['oculos'],prop:'livro',rosto:'quadrado'},
  machado:{skin:'#5A3A2A',hair:'curto',hairC:'#1A1412',beard:true,top:'#1B1816',shirt:'#F5F0E8',bottom:'#1B1816',acc:['oculos'],idade:'velho'},
  carolina:{skin:'#5A3A2A',hair:'lenco',hairC:'#E9DFCF',top:'#72513D',dress:true,prop:'caderno',rosto:'fino'},
  abdias:{skin:'#4E2E1C',hair:'curto',hairC:'#1A1412',top:'#2A3A5C',shirt:'#F5F0E8',bottom:'#1B1816',rosto:'quadrado'},
  chiquinha:{skin:'#8A5A3A',hair:'coque',hairC:'#1A1412',top:'#541F29',dress:true,prop:'batuta'},
  milton:{skin:'#5A3A2A',hair:'grisalho',hairC:'#C9C2B4',top:'#4A3A2A',shirt:'#F5F0E8',bottom:'#1B1816',acc:['oculos'],prop:'livro',idade:'velho'},
  lelia:{skin:'#6B4226',hair:'afro',hairC:'#1A1412',top:'#C6A46A',dress:true,rosto:'fino'},
  conceicao:{skin:'#5A3A2A',hair:'cabelo-longo',hairC:'#1A1412',top:'#E9DFCF',dress:true,prop:'livro',rosto:'fino'},
  marielle:{skin:'#6B4226',hair:'cabelo-longo',hairC:'#1A1412',top:'#8C2F2F',shirt:'#F5F0E8',bottom:'#1B1816'},
  sueli:{skin:'#5A3A2A',hair:'trancas',hairC:'#1A1412',top:'#2A3A5C',dress:true},
  firmina:{skin:'#8A5A3A',hair:'coque',hairC:'#1A1412',top:'#1B1816',dress:true,rosto:'fino',idade:'velho'},
  pele:{skin:'#5A3A2A',hair:'curto',hairC:'#1A1412',top:'#F2C14E',bottom:'#2A3A5C',shoes:'#1B1816',prop:'bola',rosto:'quadrado'},
  /* figuras genéricas */
  mercador:{skin:'#6B4226',hair:'gorro',hairC:'#C6A46A',top:'#C6A46A',dress:true},
  sabio:{skin:'#4E2E1C',hair:'turbante',hairC:'#F5F0E8',top:'#F5F0E8',dress:true,beard:true,prop:'livro',idade:'velho'},
  rei:{skin:'#4E2E1C',hair:'coroa',hairC:'#C6A46A',top:'#541F29',dress:true,acc:['colar'],rosto:'quadrado'},
  artesao:{skin:'#5A3A2A',hair:'curto',hairC:'#1A1412',top:'#72513D',bottom:'#A89880'},
  escravizado:{skin:'#4E2E1C',hair:'curto',hairC:'#1A1412',top:null,bottom:'#A89880',rosto:'quadrado'},
  escravizada:{skin:'#5A3A2A',hair:'lenco',hairC:'#A89880',top:'#A89880',dress:true},
  mulher:{skin:'#6B4226',hair:'turbante',hairC:'#E9DFCF',top:'#E9DFCF',dress:true,acc:['colar']},
  quilombola:{skin:'#4E2E1C',hair:'curto',hairC:'#1A1412',top:null,bottom:'#72513D',prop:'lanca'},
  quilombola2:{skin:'#6B4226',hair:'trancas',hairC:'#1A1412',top:'#E9DFCF',dress:true,prop:'cesto'},
  liberto:{skin:'#4E2E1C',hair:'curto',hairC:'#1A1412',top:'#A89880',bottom:'#4A3A2A'},
  liberta:{skin:'#5A3A2A',hair:'lenco',hairC:'#E9DFCF',top:'#8A7A6A',dress:true},
  crianca:{skin:'#6B4226',hair:'afro',hairC:'#1A1412',top:'#A89880',bottom:'#8A7A6A',rosto:'fino'},
  policial:{skin:'#D9B38C',hair:'chapeu',hairC:'#2A3A5C',top:'#2A3A5C',bottom:'#2A3A5C',shoes:'#1B1816',rosto:'quadrado'},
  capoeirista:{skin:'#4E2E1C',hair:'curto',hairC:'#1A1412',top:'#F5F0E8',bottom:'#F5F0E8'},
  sambista:{skin:'#6B4226',hair:'chapeu',hairC:'#F5F0E8',top:'#F5F0E8',bottom:'#F5F0E8',prop:'pandeiro'},
  sambista2:{skin:'#5A3A2A',hair:'turbante',hairC:'#C6A46A',top:'#C6A46A',dress:true},
  operario:{skin:'#4E2E1C',hair:'curto',hairC:'#1A1412',top:'#8A7A6A',bottom:'#4A3A2A',rosto:'quadrado'},
  operaria:{skin:'#6B4226',hair:'lenco',hairC:'#C6A46A',top:'#B8A98C',dress:true},
  ator:{skin:'#4E2E1C',hair:'curto',hairC:'#1A1412',top:'#E9DFCF',dress:true},
  atriz:{skin:'#6B4226',hair:'coque',hairC:'#1A1412',top:'#C6A46A',dress:true,rosto:'fino'},
  manif1:{skin:'#5A3A2A',hair:'afro',hairC:'#1A1412',top:'#F5F0E8',bottom:'#2A3A5C',prop:'cartaz'},
  manif2:{skin:'#4E2E1C',hair:'curto',hairC:'#1A1412',top:'#8C2F2F',bottom:'#1B1816',prop:'cartaz',rosto:'quadrado'},
  manif3:{skin:'#6B4226',hair:'trancas',hairC:'#1A1412',top:'#C6A46A',dress:true,prop:'cartaz'},
  colega1:{skin:'#D9B38C',hair:'cabelo-longo',hairC:'#9A6B3A',top:'#F5F0E8',bottom:'#2A3A5C',rosto:'fino'},
  colega2:{skin:'#8A5A3A',hair:'curto',hairC:'#1A1412',top:'#F5F0E8',bottom:'#2A3A5C'},
  colega3:{skin:'#6B4226',hair:'trancas',hairC:'#1A1412',top:'#F5F0E8',bottom:'#2A3A5C',rosto:'fino'},
  colega4:{skin:'#E8C9A0',hair:'curto',hairC:'#4A3A2A',top:'#F5F0E8',bottom:'#2A3A5C'},
  professora:{skin:'#5A3A2A',hair:'coque',hairC:'#1A1412',top:'#541F29',dress:true,acc:['oculos']},
  jogador:{skin:'#4E2E1C',hair:'curto',hairC:'#1A1412',top:'#F5F0E8',bottom:'#2A3A5C',shoes:'#1B1816',rosto:'quadrado'},
  capoeirista2:{skin:'#6B4226',hair:'curto',hairC:'#1A1412',top:'#F5F0E8',bottom:'#F5F0E8'},
  baiana:{skin:'#5A3A2A',hair:'turbante',hairC:'#F5F0E8',top:'#F5F0E8',dress:true,acc:['colar']},
  ganhadeira:{skin:'#4E2E1C',hair:'lenco',hairC:'#E9DFCF',top:'#A89880',dress:true,prop:'cesto'}
};

/* poses: a = alvos das mãos (trás, frente), l = alvos dos pés (ou [joelho x,y, pé x,y] explícitos),
   giro = torção do tronco (graus), cab = inclinação da cabeça, qd = deslocamento do quadril (contraposto),
   lean = inclinação do corpo inteiro, dy = corpo abaixado (sentado), vista = quanto o rosto está em 3/4 */
var POSES={
  parado:{l:[[-15,0],[13,0]],a:[[-29,-80],[29,-78]],giro:3,cab:-4,qd:3},
  andando:{l:[[-26,-2],[22,0]],a:[[-8,-96],[34,-90]],lean:-4,cab:-2,giro:4},
  correndo:{l:[[-50,-14],[30,-4]],a:[[-44,-120],[40,-150]],lean:-14,giro:-8,cab:4},
  punho:{l:[[-16,0],[14,0]],a:[[-30,-72],[32,-196]],giro:-6,cab:-6,qd:-2},
  apontar:{l:[[-14,0],[16,0]],a:[[-28,-72],[80,-140]],giro:10,cab:2,qd:2},
  bracos:{l:[[-16,0],[16,0]],a:[[-70,-176],[70,-176]],cab:-3},
  segurar:{l:[[-13,0],[13,0]],a:[[-12,-110],[14,-110]],cab:8,giro:3},
  boca:{l:[[-14,0],[13,0]],a:[[-30,-72],[10,-176]],cab:-5,giro:-4},
  sentado:{l:[[-38,-54,-38,0],[-24,-52,-24,0]],a:[[-36,-54],[16,-62]],dy:24,cab:6},
  dancando:{l:[[-34,-6],[28,-14]],a:[[-60,-160],[56,-96]],lean:6,giro:12,cab:-10,qd:-4},
  ginga:{l:[[-54,-18],[32,-2]],a:[[-64,-116],[26,-180]],lean:-16,giro:-14,cab:6},
  cabeca:{l:[[-15,0],[15,0]],a:[[-28,-196],[28,-196]],cab:0},
  abraco:{l:[[-14,0],[14,0]],a:[[-20,-104],[22,-100]],cab:6,giro:2}
};

/* ---------- anatomia ---------- */
function rot(x,y,deg,cx,cy){var r=deg*Math.PI/180,c=Math.cos(r),s=Math.sin(r),dx=x-cx,dy=y-cy;return [cx+dx*c-dy*s,cy+dx*s+dy*c]}
/* cinemática inversa de dois segmentos: devolve [articulação x,y, ponta x,y]; prefX escolhe o lado da dobra */
function ik(ax,ay,bx,by,l1,l2,prefX){
  var dx=bx-ax,dy=by-ay,d=Math.sqrt(dx*dx+dy*dy)||.001,L=(l1+l2)*.995;
  if(d>L){var k=L/d;dx*=k;dy*=k;d=L;bx=ax+dx;by=ay+dy;}
  var a=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-a*a)),mx=ax+a*dx/d,my=ay+a*dy/d,nx=-dy/d,ny=dx/d;
  var e1=[mx+h*nx,my+h*ny],e2=[mx-h*nx,my-h*ny],e=(e1[0]-e2[0])*prefX>=0?e1:e2;
  return [e[0],e[1],bx,by];
}
function nrm(x1,y1,x2,y2){var dx=x2-x1,dy=y2-y1,d=Math.sqrt(dx*dx+dy*dy)||1;return [-dy/d,dx/d]}
function fx1(n){return (+n).toFixed(1)}
/* caminho fechado suave por pontos (Catmull-Rom -> Bézier) */
function suave(pts){
  var n=pts.length,d='M'+fx1(pts[0][0])+','+fx1(pts[0][1]);
  for(var i=0;i<n;i++){var p0=pts[(i-1+n)%n],p1=pts[i],p2=pts[(i+1)%n],p3=pts[(i+2)%n];
    d+=' C'+fx1(p1[0]+(p2[0]-p0[0])/6)+','+fx1(p1[1]+(p2[1]-p0[1])/6)+' '+fx1(p2[0]-(p3[0]-p1[0])/6)+','+fx1(p2[1]-(p3[1]-p1[1])/6)+' '+fx1(p2[0])+','+fx1(p2[1]);}
  return d+' Z';
}
/* membro com articulação: contorno curvo (músculo), sombra num lado e hachura de contorno perto da articulação */
function membro(ax,ay,ex,ey,bx,by,w1,w2,w3,c,base,sombra){
  var n1=nrm(ax,ay,ex,ey),n2=nrm(ex,ey,bx,by),m1=[(ax+ex)/2,(ay+ey)/2],m2=[(ex+bx)/2,(ey+by)/2],nm=[(n1[0]+n2[0])/2,(n1[1]+n2[1])/2];
  function pt(p,n,w){return fx1(p[0]+n[0]*w)+','+fx1(p[1]+n[1]*w)}
  var d='M'+pt([ax,ay],n1,w1)+' Q'+pt(m1,n1,(w1+w2)/2*1.35)+' '+pt([ex,ey],n1,w2)+' Q'+pt([ex,ey],nm,w2*1.15)+' '+pt([ex,ey],n2,w2)+' Q'+pt(m2,n2,(w2+w3)/2*1.3)+' '+pt([bx,by],n2,w3)+' L'+pt([bx,by],n2,-w3)+' Q'+pt(m2,n2,-(w2+w3)/2*1.12)+' '+pt([ex,ey],n2,-w2)+' L'+pt([ex,ey],n1,-w2)+' Q'+pt(m1,n1,-(w1+w2)/2*1.2)+' '+pt([ax,ay],n1,-w1)+' Z';
  var sh='M'+pt([ax,ay],n1,-w1*.3)+' Q'+pt(m1,n1,-(w1+w2)/2*.45)+' '+pt([ex,ey],n1,-w2*.3)+' L'+pt([ex,ey],n2,-w2*.3)+' Q'+pt(m2,n2,-(w2+w3)/2*.42)+' '+pt([bx,by],n2,-w3*.3)+' L'+pt([bx,by],n2,-w3)+' Q'+pt(m2,n2,-(w2+w3)/2*1.12)+' '+pt([ex,ey],n2,-w2)+' L'+pt([ex,ey],n1,-w2)+' Q'+pt(m1,n1,-(w1+w2)/2*1.2)+' '+pt([ax,ay],n1,-w1)+' Z';
  var hs='';for(var i=1;i<=4;i++){var t=i/5*.5,px=ex+(bx-ex)*t,py=ey+(by-ey)*t,ww=w2+(w3-w2)*t;hs+='M'+fx1(px-n2[0]*ww*.3)+','+fx1(py-n2[1]*ww*.3)+' L'+fx1(px-n2[0]*ww*.95)+','+fx1(py-n2[1]*ww*.95)+' ';}
  for(var j=1;j<=3;j++){var t2=1-j/5*.5,qx=ax+(ex-ax)*t2,qy=ay+(ey-ay)*t2,w4=w1+(w2-w1)*t2;hs+='M'+fx1(qx-n1[0]*w4*.3)+','+fx1(qy-n1[1]*w4*.3)+' L'+fx1(qx-n1[0]*w4*.95)+','+fx1(qy-n1[1]*w4*.95)+' ';}
  return path(d,base||c,' stroke="none"')+path(sh,sombra||tom(nivel(c)-1),' stroke="none"')+st(hs,.45)+path(d,null,O());
}
/* mão na ponta do antebraço, seguindo a direção (dx,dy) */
function mao(x,y,dx,dy,tipo,c,sombra){
  var a=Math.atan2(dy,dx)*180/Math.PI,s;
  if(tipo==='punho') s=path('M-6.5,0 C-8,4 -7,10.5 -1.5,12.5 C4.5,13.5 8,9.5 7.5,3 L6.5,-.5 Z',c,O(1.3))+st('M-4.5,3.5 l10,0 M-5,6.5 l10.5,0 M-4,9.5 l8,0 M-6.5,1.5 q-3,3 -2,7',.7);
  else s=path('M-5.5,0 C-7,5 -6.5,9 -5,12 L-3.5,15.5 L-1,16.5 L1.5,16 L3.5,14.5 L5.5,10 C6.5,6 6,2 5,0 Z',c,' stroke="none"')+path('M1,9 L5.5,10 L3.5,14.5 L1.5,16 Z',sombra||c,' stroke="none"')+path('M-5.5,0 C-7,5 -6.5,9 -5,12 L-3.5,15.5 L-1,16.5 L1.5,16 L3.5,14.5 L5.5,10 C6.5,6 6,2 5,0 Z',null,O(1.3))+st('M-2.2,9.5 L-1.8,16 M.8,9.5 L1.2,16 M3.2,9 L3.6,14.5 M-4.6,8.5 q-3.2,-1.8 -2.6,-6.6',.7);
  return g(s,' transform="translate('+fx1(x)+','+fx1(y)+') rotate('+fx1(a-90)+') scale(.85)"');
}
function pe(x,y,c,dir){return g(path('M-7,0 L-8,-8 C-6,-10.5 -2,-10.5 2,-9 L10,-4 C13,-3 14,-1 13,0 Z',c,O(1.3))+st('M-6,-4 C-2,-5.5 3,-5.5 8,-3 M-7,-1.2 L13,-1.2',.7),' transform="translate('+fx1(x)+','+fx1(y)+') scale('+(dir||1)+',1)"')}
/* braço: ombro (sx,sy) -> alvo da mão t; devolve svg e a posição do punho */
function braco(sx,sy,t,dy,c,skin,poseName,lado){
  var k=ik(sx,sy,t[0],t[1]+dy,40,36,lado),nu=c===skin;
  var tipo=((poseName==='punho'||poseName==='correndo')&&lado>0)||poseName==='correndo'?'punho':'aberta';
  var s=membro(sx,sy,k[0],k[1],k[2],k[3],6.2,5,3.9,c,nu?peleTom(skin):null,nu?peleSombra(skin):null);
  s+=mao(k[2],k[3],k[2]-k[0],k[3]-k[1],tipo,peleTom(skin),peleSombra(skin));
  return {svg:s,hx:k[2],hy:k[3]};
}
/* tronco em coordenadas do corpo (ombros em y=-154, quadril em -84) */
function tronco(p,top,skin){
  var c=top||skin,n=nivel(c),s='',base=top?c:peleTom(skin),somb=top?tom(n-1):peleSombra(skin);
  var d=suave([[-9,-158],[-26,-153],[-25,-136],[-22,-118],[-17,-100],[-22,-84],[-11,-76],[11,-76],[22,-84],[17,-100],[22,-118],[25,-136],[26,-153],[9,-158]]);
  var sh='M9,-158 L26,-153 C27,-136 24,-118 22,-100 L22,-84 L11,-76 L9,-76 C13,-100 15,-125 13,-152 Z';
  s+=path(d,base,' stroke="none"')+path(sh,somb,' stroke="none"');
  if(top){
    if(p.shirt) s+=path('M-9,-158 L9,-158 L0,-130 Z',p.shirt,O(1.1))+st('M-9,-158 L-14.5,-147 M9,-158 L14.5,-147',1.1); else s+=st('M-9,-158 Q0,-148 9,-158',1.1);
    s+=st('M-13,-134 q4,10 1,22 M8,-124 q-3,10 0,20 M-21,-104 q6,2 10,8 M-7,-82 q6,3 13,2 M-23,-140 q4,6 2,14',.7)+hach(18,-114,7,5,2.2,-72,.5);
  } else s+=st('M-20,-136 Q-9,-128 0,-136 Q9,-128 20,-136 M0,-130 L0,-96 M-8,-118 q4,2 8,0 M-8,-108 q4,2 8,0 M-8,-98 q4,2 8,0 M-20,-150 q10,-4 20,-2 M-21,-118 q4,8 2,18',.9)+hach(18,-114,7,5,2.2,-72,.5);
  s+=path(d,null,O());
  return s;
}
function saia(top,sentado){
  var n=nivel(top),d=sentado?'M-20,-100 L20,-100 L42,-48 L-42,-48 Z':'M-20,-100 L20,-100 C30,-70 36,-40 38,-8 Q0,-2 -38,-8 C-36,-40 -30,-70 -20,-100 Z',sh=sentado?'M20,-100 L42,-48 L24,-48 L11,-100 Z':'M20,-100 C30,-70 36,-40 38,-8 Q30,-5 22,-5 C22,-40 16,-70 10,-100 Z';
  return path(d,top,' stroke="none"')+path(sh,tom(n-1),' stroke="none"')+st(sentado?'M-8,-96 L-12,-50 M6,-94 L10,-50':'M-9,-96 C-13,-60 -15,-30 -16,-10 M5,-94 C8,-60 10,-30 10,-10 M-2,-80 C-3,-50 -4,-25 -4,-10 M-30,-40 q3,10 2,28',.7)+path(d,null,O());
}
function xale(c){return path('M-27,-151 Q0,-122 27,-151 L31,-110 Q0,-86 -31,-110 Z',c,' stroke="none"')+path('M27,-151 L31,-110 Q16,-93 0,-86 Q10,-108 12,-134 Z',tom(nivel(c)-1),' stroke="none"')+st('M-14,-128 q2,14 -2,28 M10,-126 q-2,14 2,26',.7)+path('M-27,-151 Q0,-122 27,-151 L31,-110 Q0,-86 -31,-110 Z',null,O())}
function pescoco(skin){
  var s=path('M-8.5,-186 L-9.5,-156 L9.5,-156 L8.5,-186 Z',peleTom(skin),' stroke="none"')+path('M-8.5,-186 L8.5,-186 L8.5,-166 Q0,-161 -8.5,-166 Z',peleSombra(skin),' stroke="none"')+path('M2.5,-186 L2,-156 L9.5,-156 L8.5,-186 Z',peleSombra(skin),' stroke="none"');
  s+=st('M-8.5,-172 L-9.5,-156 M8.5,-172 L9.5,-156 M-9.5,-157 Q-18,-160 -26,-153 M9.5,-157 Q18,-160 26,-153',sw())+st('M-3.5,-168 l-1,10',.6);
  return s;
}

/* ---------- cabeça (coordenadas locais: centro 0,0; largura ±17; topo -20.5; queixo 21.5; v = vista em 3/4) ---------- */
var OLHOS=[-7,7,1];
function sobrancelha(emo,v){
  var b='M-13.5,-7 C-11,-10.8 -6,-10.2 -3,-8.2 L-3,-6.6 C-6,-8.2 -11,-8.4 -13.5,-5.6 Z';
  var tf=emo==='raiva'?' transform="translate(-8.5,-8) rotate(14) translate(8.5,8) translate(0,1.4)"':emo==='determinado'?' transform="translate(-8.5,-8) rotate(9) translate(8.5,8) translate(0,.8)"':emo==='triste'?' transform="translate(-8.5,-8) rotate(-11) translate(8.5,8) translate(0,-.6)"':emo==='surpresa'?' transform="translate(0,-3.4)"':emo==='feliz'?' transform="translate(0,-1)"':'';
  var L=g(path(b,ink()),tf);
  return g(L,' transform="translate('+fx1(1.5*v)+',0) scale('+fx1(1-.3*v)+',1)"')+g(g(L,' transform="scale(-1,1)"'),' transform="translate('+fx1(1.5*v)+',0) scale('+fx1(1+.04*v)+',1)"');
}
function olho(cx,emo,ex,I,sx){
  var manga=MODO==='manga',id=uid(),s='';
  if(manga){
    var alm='M'+(cx-6.5)+',-2.5 Q'+cx+',-10.5 '+(cx+6.5)+',-2.5 Q'+cx+',4.2 '+(cx-6.5)+',-2.5 Z';
    s+='<clipPath id="'+id+'"><path d="'+alm+'"/></clipPath>'+path(alm,'#fff',' stroke="none"');
    s+=g(circ(cx+ex,-2.2,4.6,I)+circ(cx+ex,-1.6,2.1,'#000')+circ(cx+ex-1.6,-4.6,1.5,'#fff')+circ(cx+ex+1.7,-.4,.8,'#fff'),' clip-path="url(#'+id+')"');
    s+=st('M'+(cx-6.5)+',-2.5 Q'+cx+',-10.5 '+(cx+6.5)+',-2.5',2)+st('M'+(cx-6.5)+',-2.5 Q'+cx+',4.2 '+(cx+6.5)+',-2.5',.7)+st('M'+(cx+5.5)+',-6.5 l1.8,-1.4 M'+(cx+6.6)+',-4.4 l2,-.8',1);
    s+=st('M'+(cx-6)+',-6.5 Q'+cx+',-12 '+(cx+6)+',-6.5',.6);
  } else {
    var al='M'+(cx-5.5)+',-2 Q'+cx+',-6.6 '+(cx+5.5)+',-2 Q'+cx+',1.7 '+(cx-5.5)+',-2 Z';
    s+='<clipPath id="'+id+'"><path d="'+al+'"/></clipPath>'+path(al,'#fff',' stroke="none"');
    s+=g(circ(cx+ex,-1.7,2.7,I)+circ(cx+ex-1,-2.7,.85,'#fff'),' clip-path="url(#'+id+')"');
    s+=st('M'+(cx-5.5)+',-2 Q'+cx+',-6.6 '+(cx+5.5)+',-2',1.5)+st('M'+(cx-5.5)+',-2 Q'+cx+',1.7 '+(cx+5.5)+',-2',.6)+st('M'+(cx-5.2)+',-5 Q'+cx+',-8.8 '+(cx+4.8)+',-5.4',.55);
  }
  var open=emo==='raiva'?.62:emo==='determinado'?.8:emo==='feliz'?.72:emo==='surpresa'?1.3:emo==='triste'?.85:1;
  var tf=' transform="translate('+cx+',-2) '+(emo==='triste'?'rotate('+(cx<0?-7:7)+') ':'')+'scale('+fx1(sx||1)+','+open+') translate('+(-cx)+',2)"';
  return g(s,tf);
}
function boca(emo,manga){
  var I=ink(),s='';
  if(manga){
    switch(emo){
      case 'feliz': s+=st('M-5,11 Q0,16.5 5,11',1.5)+st('M-13,5 l3,2 M-14,8 l3,2 M13,5 l-3,2 M14,8 l-3,2',.7); break;
      case 'triste': s+=st('M-4,14.5 Q0,11.5 4,14.5',1.4)+path('M11,-1 q3,6 0,10 q-3,-4 0,-10 Z','#fff',O(.8)); break;
      case 'surpresa': s+=ell(0,13.5,2.6,3.8,I); break;
      case 'raiva': s+=st('M-6,13 l12,0',1.6)+st('M-6,13 Q0,15.5 6,13',.8); break;
      case 'grito': s+=path('M-6.5,10 Q0,8.5 6.5,10 Q5.5,19.5 0,20.5 Q-5.5,19.5 -6.5,10 Z',I)+path('M-5.5,10.8 L5.5,10.8 L5,13 L-5,13 Z','#fff'); break;
      case 'determinado': s+=st('M-5.5,13 Q0,14.5 5.5,12',1.5); break;
      default: s+=st('M-4.5,13 l9,0',1.3);
    }
    return s;
  }
  switch(emo){
    case 'feliz': s+=path('M-7,11.2 Q0,18.5 7,11.2 Q0,13.6 -7,11.2 Z','#fff',' stroke="none"')+st('M-7,11.2 Q0,18.5 7,11.2',1.4)+st('M-7,11.2 Q0,13.8 7,11.2',.7)+st('M-8.5,10.5 q-1,1.4 -.3,2.8 M8.5,10.5 q1,1.4 .3,2.8',.8)+st('M-5,15.8 Q0,20.5 5,15.8',.55); break;
    case 'triste': s+=st('M-5.5,12 Q-2.5,10.6 0,11.6 Q2.5,10.6 5.5,12',1)+st('M-5.5,15 Q0,11.8 5.5,15',1.4)+st('M-4,16.5 Q0,19.2 4,16.5',.55); break;
    case 'surpresa': s+=ell(0,14,3.2,4.4,I)+path('M-2.6,15 Q0,18.2 2.6,15 Q0,17 -2.6,15 Z',tom(3)); break;
    case 'raiva': s+=st('M-6.5,13.4 L6.5,13.4',1.7)+st('M-6.5,13.4 l-1.6,2 M6.5,13.4 l1.6,2',1.1)+st('M-5.5,12 Q0,10.4 5.5,12',.8); break;
    case 'grito': s+=path('M-7,9.6 Q0,8 7,9.6 Q6,20 0,21.6 Q-6,20 -7,9.6 Z',I)+path('M-6,10.3 L6,10.3 L5.4,13 L-5.4,13 Z','#fff')+path('M-4,19.6 Q0,20.8 4,19.6 Q0,18 -4,19.6 Z',tom(3)); break;
    case 'determinado': s+=st('M-5.5,12 Q-2.5,10.6 0,11.6 Q2.5,10.6 5.5,12',1)+st('M-6,13.2 Q0,14.8 6,12.6',1.5)+st('M-4.5,16 Q0,18.8 4.5,15.6',.55); break;
    default: s+=st('M-5.5,12.2 Q-2.6,10.6 0,11.8 Q2.6,10.6 5.5,12.2',1)+st('M-5.8,12.8 Q0,14.3 5.8,12.8',1.4)+st('M-4.5,15.8 Q0,18.6 4.5,15.8',.55);
  }
  return s;
}
function cabeca(p,emo,fl,v){
  v=v||0; var manga=MODO==='manga',sk=p.skin,I=ink(),s='',base=peleTom(sk),hi=peleLuz(sk),sh=peleSombra(sk),forma=p.rosto||'oval',kx=forma==='fino'?.93:1,kf=1-.3*v;
  var pts=forma==='quadrado'?[[0,-20.5],[9.5,-19],[15.5,-12],[17,-4],[16.5,6],[14,14],[8.5,20],[0,21.5],[-8.5,20],[-14,14],[-16.5,6],[-17,-4],[-15.5,-12],[-9.5,-19]]
    :[[0,-20.5],[9,-19],[15.5,-12],[17,-4],[16,5],[13,13],[8,19],[0,21.5],[-8,19],[-13,13],[-16,5],[-17,-4],[-15.5,-12],[-9,-19]];
  pts=pts.map(function(q){var x=q[0]*kx,y=q[1];x=x<0?x*kf:x*(1+.04*v);if(y>6)x+=2.5*v*(y-6)/15;return [x,y];});
  var cont=suave(pts);
  // orelha afastada (e a próxima, só de frente)
  var ox=-17*kx*kf-.5;
  s+=path('M'+fx1(ox+.5)+',-5.5 C'+fx1(ox-4.5)+',-8 '+fx1(ox-5.5)+',2.5 '+fx1(ox)+',4.5 Z',base,O(1.1))+st('M'+fx1(ox-2.3)+',-3.8 q-1.6,3 -.2,5.6',.7);
  if(v<.35) s+=path('M16.5,-5.5 C21.5,-8 22.5,2.5 17,4.5 Z',sh,O(1.1))+st('M18.8,-3.8 q1.6,3 .2,5.6',.7);
  s+=path(cont,base,' stroke="none"');
  if(!manga) s+=ell(-2+3*v,-12,8,4.6,hi)+ell(9.5+1.5*v,3,3.6,2.3,hi)+ell(1+2.5*v,0,1.5,5.6,hi)+ell(1.5*v,16,4,1.8,hi);
  // sombra de modelagem: lado direito (de frente) ou lado afastado (3/4)
  if(v<.35) s+=path('M17,-6 C17,2 16,9 12,15 C8.5,19.5 4,21.5 0,21.5 C7,19 11.5,12 12,3 C12.3,-3 14,-9 17,-6 Z',sh,' stroke="none"');
  else s+=g(path('M-17,-6 C-17,2 -16,9 -12,15 C-8.5,19.5 -4,21.5 0,21.5 C-6,18 -9.5,11 -10,3 C-10.3,-3 -13,-9 -17,-6 Z',sh,' stroke="none"'),' transform="translate('+fx1(1.2*v)+',0) scale('+fx1(kf)+',1)"');
  var ft=' transform="translate('+fx1(1.8*v)+',0) scale('+fx1(1-.12*v)+',1)"';
  s+=g(path('M-9,19 C-4,21.5 4,21.5 9,19 C5,22.2 -5,22.2 -9,19 Z',sh,' stroke="none"')+path('M-3.4,6.2 C-1.6,8.9 1.6,8.9 3.4,6.2 L3.8,8.8 C1.6,10.2 -1.6,10.2 -3.8,8.8 Z',sh,' stroke="none"'),ft);
  if(!manga) s+=path('M2.5,-6.5 C6,-8.6 10.5,-8.2 13.5,-6.2 L13,-4.6 C10,-6 6.5,-6.2 3,-4.2 Z',sh,' stroke="none"');
  s+=path(cont,null,O(1.7));
  if(!manga) s+=(v<.35?hach(12.5,6,6.5,4,1.7,-62,.6):hach(-12.5*kf+1,6,6.5,4,1.7,62,.6))+hach(-13*kf,10,3.5,2,1.6,-62,.5);
  // olhos e sobrancelhas
  var ex=1.2*fl,farX=-7*kf+1.5*v,nearX=7*(1+.04*v)+1.5*v,sxF=1-.22*v;
  OLHOS=[farX,nearX,sxF];
  s+=olho(farX,emo,ex,I,sxF)+olho(nearX,emo,ex,I,1)+sobrancelha(emo,v);
  // nariz
  if(manga) s+=st('M'+fx1(1.2+2*v)+',2.5 l-1.8,3.6',.9);
  else if(v<.35) s+=st('M2.2,-6 C3.8,-1 4.9,3 4.3,6.4',1)+st('M-4.6,5.4 c-1.7,1.4 -.8,3.5 1.5,3.5 M4.6,5.4 c1.7,1.4 .8,3.5 -1.5,3.5',.9)+ell(-2.4,8.2,1.1,.6,I)+ell(2.4,8.2,1.1,.6,I);
  else s+=g(st('M-.5,-6.5 C1.5,-1 3.8,3 5.8,6.6 C7,8.6 5.6,9.8 3.8,9.6 M-3.6,6.8 c-1,1.3 -.3,2.6 1.5,2.6',1)+ell(-1.6,8.9,1.1,.6,I)+ell(3,9.1,1.2,.65,I),' transform="translate('+fx1((v-.35)*1.5)+',0)"');
  // boca
  s+=g(boca(emo,manga),ft);
  // idade
  if(p.idade==='velho') s+=g(st('M-8,-14.5 Q0,-16 8,-14.5 M-7,-12 Q0,-13.4 7,-12 M-6.5,5.5 Q-8.5,10.5 -6.5,15.5 M6.5,5.5 Q8.5,10.5 6.5,15.5 M-11.5,1.6 Q-7,3.6 -3,1.6 M11.5,1.6 Q7,3.6 3,1.6 M-14.5,-3 l-2.5,-1 M-14.5,-1 l-2.6,.6 M14.5,-3 l2.5,-1 M14.5,-1 l2.6,.6',.6),' transform="translate('+fx1(1.5*v)+',0) scale('+fx1(1-.1*v)+',1)"');
  return s;
}

/* cabelos em coordenadas da cabeça; back fica atrás do corpo, front sobre o rosto */
function cabelo(h,c){
  var hi=tom(nivel(c)+3),back='',front='';
  var cap='M-17.8,-5 C-18,-17 -10,-22.5 0,-22.5 C10,-22.5 18,-17 17.8,-5 L17.5,-2 C14,-9 8,-12.5 0,-12.5 C-8,-12.5 -14,-9 -17.5,-2 Z';
  var cost=path('M-17.5,-3 L-17.8,3 L-15.2,3 Z',c,' stroke="none"')+path('M17.5,-3 L17.8,3 L15.2,3 Z',c,' stroke="none"');
  switch(h){
    case 'afro': var pts='';for(var i=0;i<34;i++){var a=i/34*Math.PI*2,r=23.5+(i%2?1.6:-1.3)+(i%5===0?1.4:0);pts+=(Math.cos(a)*r*1.05).toFixed(1)+','+(Math.sin(a)*r-7.5).toFixed(1)+' ';}
      back=poly(pts,c,O(1.8))+st('M-15,-23 q3,-3 6,-1 M-6,-28 q3,-2 6,0 M-19,-15 q2,-3 5,-2 M5,-27 q3,-1 5,1 M-10,-30 q2,1 4,-1',1.1,hi); break;
    case 'curto': front=path(cap,c,O(1.5))+cost+st('M-12,-16 q4,-3 8,-2 M-4,-19.5 q4,-1 8,1',.9,hi); break;
    case 'grisalho': front=path(cap,c,O(1.5))+cost+st('M-13,-10 q5,-7 12,-9 M-8,-7 q5,-6 12,-8 M2,-20 q5,0 9,3 M-15,-5 q3,-5 8,-7',.7); break;
    case 'coque': back=circ(0,-19.5,7.5,c,O(1.5))+st('M-5,-22 q5,-3 10,0',.7,hi); front=path(cap,c,O(1.5))+st('M-12,-14 q6,-6 12,-6 M-8,-18.5 q6,-3 12,-2',.7,hi); break;
    case 'turbante': front=path('M-19.5,-4 C-22,-18 -11,-27.5 0,-27.5 C11,-27.5 22,-18 19.5,-4 L17.5,-2 C14,-9.5 8,-13 0,-13 C-8,-13 -14,-9.5 -17.5,-2 Z',c,O(1.7))+st('M-17,-10 Q0,-17 17,-10 M-14,-17 Q0,-23 14,-17 M-8,-24 q8,-3 16,0',.9)+circ(17,-15.5,4.5,c,O(1.3)); break;
    case 'lenco': front=path(cap,c,O(1.5))+path('M16,-7 l9.5,-8 -1.5,11.5 Z',c,O(1.3))+st('M-15,-9 Q0,-15 15,-9 M-13,-14 Q0,-19 13,-14',.8); break;
    case 'chapeu': front=ell(0,-11,25,4.6,c,O(1.5))+path('M-14,-11 L-12,-29.5 L12,-29.5 L14,-11 Z',c,O(1.5))+rect(-13,-17.5,26,3.2,tom(nivel(c)-1)); break;
    case 'gorro': front=path('M-18,-5 L-13,-25.5 L13,-25.5 L18,-5 Z',c,O(1.5))+st('M-15.5,-10 L15.5,-10',.9); break;
    case 'coroa': front=path(cap,'#1A1412',O(1.5))+path('M-16,-15 l0,-11 5,6 6,-9 5,9 6,-6 0,11 Z','#C6A46A',O(1.3)); break;
    case 'trancas': for(var k=0;k<4;k++){var x0=[-15,-8,8,15][k],x1=[-21,-12,12,21][k],d='M'+x0+',-8 Q'+(x1-2)+',10 '+x1+',34';back+=st(d,6.6,ink())+st(d,4.4,c)+st(d,1,hi,' stroke-dasharray="1.2 4.6"');}
      front=path(cap,c,O(1.5))+st('M-12,-15 q4,-3 8,-2 M-4,-19 q4,-1 8,1',.8,hi); break;
    case 'cabelo-longo': var lado=function(m){return path('M'+(m*18)+',-6 C'+(m*24.5)+',8 '+(m*23.5)+',28 '+(m*17)+',42 L'+(m*8.5)+',42 C'+(m*12)+',26 '+(m*11)+',8 '+(m*9)+',-9 Z',c,O(1.5))+st('M'+(m*15)+',-2 C'+(m*19.5)+',12 '+(m*18.5)+',26 '+(m*14)+',38',.8,hi)};
      back=lado(-1)+lado(1); front=path(cap,c,O(1.5))+st('M-10,-17 q6,-4 12,-3',.8,hi); break;
  }
  return {back:back,front:front};
}
function barba(c){return path('M-15,-1 C-15.5,11 -8,21.8 0,22.8 C8,21.8 15.5,11 15,-1 C12,8 6,13.2 0,13.2 C-6,13.2 -12,8 -15,-1 Z',c,O(1.3))+st('M-6.5,10.4 Q0,8.2 6.5,10.4',2.3,c)+st('M-10,8 q2,4 1,8 M9,8 q-2,4 -1,8',.6,tom(nivel(c)+3))}
function acessorio(a){
  if(a==='oculos'){var f=OLHOS[0],n=OLHOS[1],k=OLHOS[2];return ell(f,-2,6.6*k,6.6,null,O(1.3))+ell(n,-2,6.6,6.6,null,O(1.3))+st('M'+fx1(f+6.6*k)+',-2.5 L'+fx1(n-6.6)+',-2.5 M'+fx1(f-6.6*k)+',-3 l-3.6,-.4 M'+fx1(n+6.6)+',-3 l3.6,-.4',1.3);}
  if(a==='faixa') return path('M-18.5,-12.5 Q0,-17.5 18.5,-12.5 L18.5,-8 Q0,-13 -18.5,-8 Z','#C6A46A',O(1.2));
  return '';
}

function prop(nome,hx,hy,p,fl){
  var s='';
  switch(nome){
    case 'lanca': s+=line(hx,hy+70,hx,hy-120,ink(),7.5)+line(hx,hy+70,hx,hy-120,'#72513D',4.5)+poly((hx-6)+','+(hy-120)+' '+hx+','+(hy-146)+' '+(hx+6)+','+(hy-120),'#C9C2B4',O(1.6)); break;
    case 'livro': s+=rect(hx-12,hy-16,26,20,'#541F29',O(1.6))+rect(hx-9,hy-13,20,14,'#F5F0E8',O(1))+path('M'+(hx-6)+','+(hy-9)+' l14,0 M'+(hx-6)+','+(hy-5)+' l12,0',null,O(1)); break;
    case 'caderno': s+=rect(hx-12,hy-16,26,20,'#C6A46A',O(1.6))+rect(hx-12,hy-16,5,20,'#1B1816'); break;
    case 'cartaz': s+=line(hx,hy,hx,hy-62,'#72513D',4)+rect(hx-42,hy-112,84,52,'#fff',O(2));
      var ls=(p.cartaz||'').split('|'); for(var i=0;i<ls.length;i++) s+=txt(hx,hy-96+i*14,ls[i],' text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-size="11" font-weight="800" fill="'+ink()+'"'+(fl<0?' transform="translate('+(2*hx)+',0) scale(-1,1)"':''));
      break;
    case 'pandeiro': s+=circ(hx,hy-6,15,'#E9DFCF',O(2))+circ(hx,hy-6,11,'#F5F0E8',O(1))+circ(hx-10,hy-12,2,'#C6A46A')+circ(hx+11,hy-10,2,'#C6A46A')+circ(hx+2,hy+8,2,'#C6A46A'); break;
    case 'bola': s+=circ(hx+8,hy+4,12,'#F5F0E8',O(1.8))+poly((hx+8)+','+(hy-2)+' '+(hx+13)+','+(hy+2)+' '+(hx+11)+','+(hy+8)+' '+(hx+5)+','+(hy+8)+' '+(hx+3)+','+(hy+2),'#1B1816'); break;
    case 'cesto': s+=path('M-26,-226 Q-24,-210 0,-210 Q24,-210 26,-226 Z','#C6A46A',O(1.6))+ell(0,-226,27,6,'#9A6B3A',O(1.6))+st('M-18,-224 l3,12 M-6,-223 l1,13 M6,-223 l-1,13 M18,-224 l-3,12',.7); break;
    case 'batuta': s+=line(hx,hy,hx+30,hy-40,'#F5F0E8',3)+line(hx,hy,hx+30,hy-40,ink(),1); break;
    case 'pena': s+=path('M'+(hx)+','+(hy)+' q6,-14 2,-26 q-8,10 -2,26 Z','#F5F0E8',O(1.2)); break;
  }
  return s;
}

/* desenha uma pessoa; origem = ponto entre os pés; altura total ≈ 205 unidades × s */
function pessoa(id,o){
  var p=PERS[id]; if(!p) return '';
  var s=o.s||.75, fl=o.flip?-1:1, poseN=o.pose||'parado', pose=POSES[poseN]||POSES.parado, dy=pose.dy||0, emo=o.emo||'neutro';
  var v=o.vista!=null?o.vista:(pose.vista!=null?pose.vista:.6), giro=pose.giro||0, cab=(pose.cab||0)+(o.cab||0), qd=pose.qd||0;
  var skin=p.skin, top=p.top, bottom=p.bottom||'#A89880', braco_c=top||skin;
  var escAnt=ESC; ESC=s; var hair=cabelo(p.hair,p.hairC), out='';
  out+=ell(0,0,32,6,'#141211',' opacity=".16"');
  var cx=qd, cy=-84+dy, hb=rot(qd,-171+dy,giro,cx,cy);
  var headT=' transform="translate('+fx1(hb[0])+','+fx1(hb[1])+') rotate('+cab+') translate(0,-17) scale(.9)"';
  var hairT=' transform="translate('+fx1(-3.5*v)+',0)"', corpoT=' transform="translate('+qd+','+dy+') rotate('+giro+' 0 -84)"';
  out+=g(g(hair.back,hairT),headT);
  var sL=rot(qd-24,-150+dy,giro,cx,cy), sR=rot(qd+24,-150+dy,giro,cx,cy);
  var bL=braco(sL[0],sL[1],pose.a[0],dy,braco_c,skin,poseN,-1); out+=bL.svg;
  for(var i=0;i<2;i++){var L=pose.l[i],hx=qd+(i?11:-11),hy=-80+dy,k=L.length===4?[L[0],L[1],L[2],L[3]]:ik(hx,hy,L[0],L[1],41.5,38.5,1);
    out+=membro(hx,hy,k[0],k[1],k[2],k[3],8.5,6.3,4.6,p.dress?skin:bottom,p.dress?peleTom(skin):null,p.dress?peleSombra(skin):null)+pe(k[2],k[3],p.shoes||'#1B1816',1);}
  if(p.dress) out+=g(saia(top||skin,!!pose.dy),' transform="translate('+qd+','+dy+')"');
  out+=g(pescoco(skin)+tronco(p,top,skin)+(p.shawl?xale(p.shawl):''),corpoT);
  var acc=(o.acc||p.acc||[]), cabS='';
  for(i=0;i<acc.length;i++){ if(acc[i]==='colar') out+=g(st('M-13,-156 Q0,-142 13,-156',1.8)+circ(0,-145,3,'#C6A46A',O(1)),corpoT); }
  var bR=braco(sR[0],sR[1],pose.a[1],dy,braco_c,skin,poseN,1); out+=bR.svg;
  cabS=cabeca(p,emo,fl,v)+g(hair.front,hairT)+(p.beard?g(barba(p.hairC),' transform="translate('+fx1(1.5*v)+',0) scale('+fx1(1-.1*v)+',1)"'):'');
  for(i=0;i<acc.length;i++) if(acc[i]!=='colar') cabS+=acessorio(acc[i]);
  out+=g(cabS,headT);
  var pr=o.prop!==undefined?o.prop:p.prop;
  if(pr) out+=prop(pr,bR.hx,bR.hy,o,fl);
  var tr='translate('+o.x+','+o.y+') scale('+(s*fl)+','+s+')'+(pose.lean?' rotate('+pose.lean+')':'');
  ESC=escAnt;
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
  panela:function(x,y){return path('M'+(x-20)+','+(y-30)+' l40,0 l-4,30 l-32,0 Z','#4A3A2A',O())+ell(x,y-30,20,5,'#6A5A4A',O())+path('M'+(x-6)+','+(y-40)+' q3,-8 0,-14 M'+(x+6)+','+(y-42)+' q3,-8 0,-14',null,O(1.5).replace(ink(),F('#8A7A6A')))},
  radio:function(x,y){return rect(x-22,y-30,44,30,'#72513D',O()+' rx="4"')+circ(x+12,y-15,6,'#C6A46A',O(1.2))+rect(x-16,y-24,20,18,'#1B1816',O(1.2))},
  quadro:function(x,y,w,h,texto){var s=rect(x,y,w,h,'#2E4A3A',O())+rect(x-3,y-3,w+6,h+6,null,O(2));if(texto){var ls=texto.split('|');for(var i=0;i<ls.length;i++)s+=txt(x+10,y+22+i*16,ls[i],' font-family="Cormorant Garamond,serif" font-size="13" font-weight="700" fill="#F5F0E8"');}return s},
  pilha:function(x,y){return rect(x-18,y-10,36,10,'#541F29',O(1.5))+rect(x-16,y-20,34,10,'#2A3A5C',O(1.5))+rect(x-19,y-30,32,10,'#C6A46A',O(1.5))},
  caderno:function(x,y,aberto){return aberto?path('M'+(x-40)+','+y+' L'+x+','+(y-6)+' L'+(x+40)+','+y+' L'+x+','+(y+8)+' Z','#F5F0E8',O(1.6))+line(x,y-6,x,y+8,ink(),1)+line(x-32,y-1,x-6,y+2,'#8A7A6A',1.2)+line(x+6,y+2,x+32,y-1,'#8A7A6A',1.2):rect(x-20,y-6,40,8,'#C6A46A',O(1.4))},
  cano:function(x,y){return path('M'+x+','+y+' l0,-80',null,O(3).replace(ink(),F('#5C7A3A')))+path('M'+x+','+(y-80)+' l-10,-26 M'+x+','+(y-80)+' l10,-26 M'+x+','+(y-80)+' l0,-30',null,O(2).replace(ink(),F('#7A8A4A')))},
  placa:function(x,y,t){return line(x,y,x,y-50,'#72513D',4)+rect(x-44,y-78,88,30,'#F5F0E8',O(1.8))+txt(x,y-58,t,' text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-size="11" font-weight="800" fill="'+ink()+'"')},
  estrela:function(x,y,r){return circ(x,y,r,'#F5F0E8')},
  bandeira:function(x,y,c){return line(x,y,x,y-110,'#72513D',4)+path('M'+x+','+(y-110)+' l50,8 l-50,16 Z',c||'#C6A46A',O(1.4))},
  berimbau:function(x,y){return path('M'+x+','+y+' q-30,-70 0,-140',null,O(3).replace(ink(),F('#72513D')))+line(x,y,x,y-140,ink(),1)+circ(x-6,y-36,12,'#C6A46A',O(1.4))},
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
    for(var i=0;i<6;i++)s+=path('M'+(i*W/6)+','+(190+(i%2)*14)+' q'+(W/12)+',-6 '+(W/6)+',0',null,O(1.4).replace(ink(),F('#F5F0E8')));
    var sx=W*0.62;s+=path('M'+(sx-110)+',176 L'+(sx-90)+',206 L'+(sx+100)+',206 L'+(sx+130)+',176 Z','#4A3A2A',O(2))+line(sx-40,176,sx-40,60,'#5B402F',5)+line(sx+40,176,sx+40,76,'#5B402F',5)+path('M'+(sx-38)+',70 l-50,70 l50,0 Z','#E9DFCF',O(1.6))+path('M'+(sx+42)+',84 l50,60 l-50,0 Z','#E9DFCF',O(1.6))+path('M'+(sx-40)+',60 l0,-10 l20,5 Z','#541F29');
    s+=rect(0,206,W*0.5,H-206,'#72513D',O(2))+rect(0,240,W,H-240,'#9A6B3A');for(var j=0;j<4;j++)s+=rect(14+j*22,206,8,40,'#5B402F',O(1.2));return s},
  porao:function(W,H,h){var s=rect(0,0,W,H,'#3A1A1A');for(var i=0;i<5;i++)s+=rect(0,40+i*52,W,8,'#4A3A2A',O(1.5));for(var j=0;j<Math.floor(W/90)+1;j++)s+=rect(j*90+30,0,10,H,'#4A3A2A',O(1.5));
    s+=path('M'+(W*0.5)+',0 l-30,0 l-70,'+H+' l60,0 Z','#F2C14E',' opacity=".14"')+rect(0,250,W,H-250,'#4A3A2A')+path('M0,250 l'+W+',0',null,O(2));return s},
  canavial:function(W,H,h){var s=ceu(W,H,h)+rect(0,190,W,H-190,'#7A8A4A')+path('M0,190 l'+W+',0',null,O(2));
    var mx=W*0.78;s+=rect(mx-50,120,100,70,'#E9DFCF',O(2))+path('M'+(mx-58)+',120 l116,0 l-20,-28 l-76,0 Z','#8C2F2F',O(2))+circ(mx-70,160,30,'#72513D',O(2))+circ(mx-70,160,10,'#E8C9A0',O(1.5))+path('M'+(mx-70)+',130 l0,60 M'+(mx-100)+',160 l60,0 M'+(mx-91)+',139 l42,42 M'+(mx-91)+',181 l42,-42',null,O(2));
    for(var i=0;i<Math.floor(W/34);i++)s+=OBJ.cano(10+i*34,246+(i%2)*20);return s},
  rua:function(W,H,h){var s=ceu(W,H,h);var cols=['#E9DFCF','#C6A46A','#B8A98C','#F5F0E8','#CFC2A5'];
    for(var i=0;i<Math.ceil(W/100);i++){var x=i*100,c=cols[i%5];s+=rect(x,70+(i%2)*20,100,140-(i%2)*20,c,O(2))+rect(x+16,110,22,34,'#2A3A5C',O(1.4))+rect(x+60,110,22,34,'#2A3A5C',O(1.4))+rect(x+16,160,22,50,'#541F29',O(1.4))+rect(x,66+(i%2)*20,100,8,'#8C2F2F',O(1.4));}
    s+=rect(0,210,W,H-210,'#8A7A6A')+path('M0,210 l'+W+',0',null,O(2));for(var r=0;r<4;r++)for(var k=0;k<Math.ceil(W/40);k++)s+=path('M'+(k*40+(r%2)*20)+','+(228+r*18)+' l30,0',null,O(1.2).replace(ink(),F('#6A5A4A')));
    s+=line(W*0.5,210,W*0.5,120,'#1B1816',5)+rect(W*0.5-10,106,20,18,'#F2C14E',O(1.6));return s},
  mata:function(W,H,h){var s=rect(0,0,W,H,h==='noite'?'#1F2538':'#3B5A2A');
    for(var i=0;i<Math.ceil(W/70)+1;i++){var x=i*70+15;s+=rect(x-9,60,18,180,'#4A3A2A',O(1.6))+circ(x,56,42,'#5C7A3A',O(1.6))+circ(x+30,90,30,'#3B5A2A',O(1.6));}
    s+=rect(0,236,W,H-236,'#72513D')+path('M0,236 l'+W+',0',null,O(2))+path('M'+(W*0.2)+',300 Q'+(W*0.5)+',250 '+(W*0.8)+',236',null,O(10).replace(ink(),F('#9A6B3A')));return s},
  quilombo:function(W,H,h){var s=ceu(W,H,h)+path('M0,180 Q'+W*0.25+',120 '+W*0.5+',170 T'+W+',150 L'+W+',230 L0,230 Z','#3B5A2A',O(2))+rect(0,226,W,H-226,'#9A6B3A')+path('M0,226 l'+W+',0',null,O(2));
    for(var i=0;i<Math.ceil(W/16);i++)s+=path('M'+(i*16)+',228 l0,-50 l8,-10 l8,10 l0,50 Z','#72513D',O(1.4));
    var hx=[W*0.2,W*0.5,W*0.8];for(var j=0;j<3;j++)s+=g(path('M-34,0 L-34,-30 L0,-62 L34,-30 L34,0 Z','#E8C9A0',O(2))+path('M-40,-28 L0,-66 L40,-28 Z','#9A6B3A',O(2))+rect(-9,-26,18,26,'#4A3A2A',O(1.4)),' transform="translate('+hx[j]+',172) scale(.8)"');
    return s},
  cortico:function(W,H,h){var s=ceu(W,H,h)+rect(W*0.6,40,36,150,'#8A7A6A',O(2))+path('M'+(W*0.6+18)+',40 q-10,-20 6,-34 q-14,-10 2,-26',null,O(2).replace(ink(),F('#6A5A4A')))+rect(W*0.55,120,W*0.45,90,'#B8A98C',O(2));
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
    s+=rect(0,170,W,H-170,'#5C7A3A')+path('M0,170 l'+W+',0',null,O(2))+path('M0,230 l'+W+',0 M'+(W*0.5)+',170 l0,130',null,O(3).replace(ink(),F('#F5F0E8')))+circ(W*0.5,240,30,null,O(3).replace(ink(),F('#F5F0E8')));
    s+=rect(W-70,0,8,60,'#8A7A6A')+rect(W-100,0,70,14,'#F5F0E8',O(1.2));return s},
  roda:function(W,H,h){var s=ceu(W,H,h)+rect(0,200,W,H-200,'#9A6B3A')+path('M0,200 l'+W+',0',null,O(2))+rect(0,120,W,80,'#B8A98C',O(2))+rect(0,116,W,8,'#541F29',O(1.4));
    for(var k=0;k<Math.ceil(W/60);k++)s+=rect(14+k*60,140,24,34,'#541F29',O(1.4));
    for(var i=0;i<Math.ceil(W/40);i++)s+=path('M'+(i*40)+',60 q20,20 40,0',null,O(1.6).replace(ink(),F('#C6A46A')))+circ(i*40+20,70,5,['#F2C14E','#8C2F2F','#2A3A5C'][i%3],O(1));
    return s},
  cozinha:function(W,H,h){var s=rect(0,0,W,H,'#E8C9A0')+rect(0,210,W,H-210,'#72513D')+path('M0,210 l'+W+',0',null,O(2))+rect(0,0,W,80,'#C6A46A',O(2))+rect(W*0.6,120,W*0.4,90,'#9A6B3A',O(2))+OBJ.panela(W*0.78,120);
    for(var i=0;i<5;i++)s+=ell(30+i*40,66,12,8,['#8C2F2F','#F2C14E','#5C7A3A','#E0A040','#541F29'][i],O(1.2));
    s+=rect(20,130,60,80,'#B8A98C',O(2))+circ(50,170,10,'#541F29',O(1.2));return s},
  noite:function(W,H,h){return ceu(W,H,'noite')+rect(0,240,W,H-240,'#1B1816')+path('M0,240 l'+W+',0',null,O(2).replace(ink(),F('#F5F0E8')))}
};

/* ---------- efeitos ---------- */
function fx(nome,W,H){
  var s='',i;
  if(nome==='radial'){var cx=W/2,cy=H/2,n=MODO==='manga'?64:36;for(i=0;i<n;i++){var a=i/n*Math.PI*2,r1=Math.max(W,H)*0.22+(i%3)*18,r2=Math.max(W,H);s+=line(cx+Math.cos(a)*r1,cy+Math.sin(a)*r1,cx+Math.cos(a)*r2,cy+Math.sin(a)*r2,ink(),i%2?1:2,' opacity="'+(MODO==='manga'?'.85':'.5')+'"');}}
  if(nome==='velocidade'){for(i=0;i<22;i++){var y=12+i*(H/22),len=40+((i*37)%120);s+=line(W-len-((i*53)%140),y,W-((i*53)%140),y,ink(),1.4,' opacity=".7"');}}
  if(nome==='raios'){for(i=0;i<18;i++){var a2=i/18*Math.PI*2;s+=line(W*0.78+Math.cos(a2)*46,74+Math.sin(a2)*46,W*0.78+Math.cos(a2)*110,74+Math.sin(a2)*110,'=#C6A46A',3,' opacity=".6"');}}
  if(nome==='vinheta'){s+='<rect width="'+W+'" height="'+H+'" fill="url(#hq-vinheta)"/>';}
  if(nome==='chuva'){for(i=0;i<40;i++){var x=(i*61)%W,y2=(i*37)%H;s+=line(x,y2,x-6,y2+18,ink(),1,' opacity=".45"');}}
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
  var alvo=null; if(b.de!=null&&pers[b.de]){var p=pers[b.de];alvo=[p.x+(p.flip?-6:6)*(p.s||.75),p.y-166*(p.s||.75)];}
  if(tipo==='pensa'){
    s+=ell(cx,cy,w/2+4,h/2+4,'#fff',O(2));
    if(alvo){var dx=(alvo[0]-cx),dy=(alvo[1]-cy);s+=circ(cx+dx*0.42,cy+dy*0.42,6,'#fff',O(1.6))+circ(cx+dx*0.62,cy+dy*0.62,4,'#fff',O(1.4))+circ(cx+dx*0.8,cy+dy*0.8,2.5,'#fff',O(1.2));}
  } else if(tipo==='grito'){
    var pts='';var n=18;for(var i=0;i<n;i++){var a=i/n*Math.PI*2,r=(i%2?1.0:1.28);pts+=(cx+Math.cos(a)*(w/2+6)*r)+','+(cy+Math.sin(a)*(h/2+6)*r)+' ';}
    s+=poly(pts,'#fff',O(2.4));
  } else {
    if(alvo){var ax=alvo[0],ay=alvo[1];var bx=Math.max(x+14,Math.min(x+w-14,ax)),by=ay>cy?y+h-2:y+2;var fr=Math.min(1,22/Math.max(1,Math.hypot(ax-bx,ay-by))+.35);ax=bx+(ax-bx)*fr;ay=by+(ay-by)*fr;s+=path('M'+(bx-6)+','+by+' L'+ax+','+ay+' L'+(bx+6)+','+by+' Z','#fff',O(2));}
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
  var s=rect(x,y,w,h,'#fff',O(2.2));
  if(c.selo&&SELOS[c.selo]){var se=SELOS[c.selo];s+=rect(x,y,w,9,manga?'#000':'='+se[1])+txt(x+6,y+7,se[0],' font-family="Inter,system-ui,sans-serif" font-size="5.6" font-weight="800" letter-spacing=".12em" fill="'+(manga?'#fff':se[2])+'"');}
  s+=texto(x+11,y+(c.selo?22:15)+fs*0.4,ls,fs,' font-family="Cormorant Garamond,Georgia,serif" font-size="'+fs+'" font-weight="700" fill="#111"');
  return s;
}
function sfx(o,W,H){
  var manga=MODO==='manga', fs=o.fs||34;
  var fill=manga?'#fff':'#F2C14E', st=manga?'#000':'#141211';
  return '<text x="'+o.x+'" y="'+o.y+'" text-anchor="middle" font-family="Playfair Display,serif" font-weight="900" font-style="italic" font-size="'+fs+'" fill="'+fill+'" stroke="'+st+'" stroke-width="'+(manga?4:3)+'" paint-order="stroke" transform="rotate('+(o.rot||-8)+' '+o.x+' '+o.y+')" letter-spacing=".04em">'+esc(o.t)+'</text>';
}

/* ---------- um quadro ---------- */
var POSES_CORPO=['correndo','dancando','ginga','bracos','andando','abraco'];
function autoCam(p){
  var pr=p.pers||[];
  if(p.cam) return p.cam;
  if(p.w!=='largo'&&pr.length>=1&&pr.length<=2&&!(p.obj&&p.obj.length)&&!p.sfx&&p.bal&&p.bal.length&&!pr.some(function(x){return POSES_CORPO.indexOf(x.pose)>=0})) return 'busto';
  return 'corpo';
}
/* reposiciona pessoas e balões para um close de busto */
function enquadrar(p,W,H){
  var pers=(p.pers||[]).map(function(q){var c={};for(var k in q)c[k]=q[k];return c;}), bal=(p.bal||[]).map(function(b){var c={};for(var k in b)c[k]=b[k];return c;});
  if(autoCam(p)!=='busto') return {pers:pers,bal:bal,cap:p.cap,cap2:p.cap2};
  var n=pers.length, xs=n===1?[W*0.5]:n===2?[W*0.29,W*0.71]:[W*0.2,W*0.5,W*0.8], esc=W>500?2.6:2.3, vez={};
  pers.forEach(function(q,i){ var ps=POSES[q.pose||'parado']||POSES.parado; q.s=esc; q.x=xs[Math.min(i,xs.length-1)]; q.y=162+(176-(ps.dy||0))*esc; });
  bal.forEach(function(b){ if(b.de==null||!pers[b.de]) return; var v=vez[b.de]||0; vez[b.de]=v+1; b.x=pers[b.de].x+(n===1?(pers[b.de].flip?70:-70):0); b.y=40+v*54; b.max=b.max||(W>500?26:18); });
  function baixo(c){ if(!c) return c; var d={}; for(var k in c) d[k]=c[k]; d.pos=(c.pos||'tl').replace('t','b'); return d; }
  return {pers:pers,bal:bal,cap:baixo(p.cap),cap2:baixo(p.cap2)};
}
function painelSVG(p,modo){
  var old=MODO; if(modo) MODO=modo;
  var W=p.w==='largo'?800:400, H=300, s='';
  var enq=enquadrar(p,W,H);
  var bg=BG[p.bg]||BG.noite; s+=bg(W,H,p.hora||'dia');
  var fxs=p.fx||[]; for(var i=0;i<fxs.length;i++) if(fxs[i]!=='vinheta') s+=fx(fxs[i],W,H);
  var objs=p.obj||[]; for(var j=0;j<objs.length;j++){var ob=objs[j];if(OBJ[ob[0]])s+=OBJ[ob[0]].apply(null,ob.slice(1));}
  var pers=enq.pers.slice().sort(function(a,b){return a.y-b.y});
  for(var k=0;k<pers.length;k++) s+=pessoa(pers[k].p,pers[k]);
  if(fxs.indexOf('vinheta')>=0) s+=fx('vinheta',W,H);
  if(MODO==='manga'&&fxs.indexOf('tone')>=0) s+='<rect width="'+W+'" height="'+H+'" fill="url(#hq-tL)" opacity=".5"/>';
  if(p.sfx) s+=sfx(p.sfx,W,H);
  var caixas=[]; if(enq.cap) caixas.push(legendaGeo(enq.cap,W,H)); if(enq.cap2) caixas.push(legendaGeo(enq.cap2,W,H));
  var bals=enq.bal; for(var m=0;m<bals.length;m++) s+=balao(bals[m],enq.pers,W,H,caixas);
  if(enq.cap) s+=legenda(enq.cap,W,H);
  if(enq.cap2) s+=legenda(enq.cap2,W,H);
  var out='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc(p.alt||'Quadro da história em quadrinhos')+'">'+s+'</svg>';
  MODO=old; return out;
}

/* defs compartilhados (retículas e vinheta) inseridos uma vez no documento */
function defs(){
  var d='';
  for(var i=0;i<ESCALAS.length;i++){
    var b=ESCALAS[i], suf=b===1?'':'-'+String(b).replace('.','_'), k=1/b;
    function hx(id,w,base,sw,cruz){ var W=(w*k).toFixed(2), h=(w*k/2).toFixed(2); return '<pattern id="hq-'+id+suf+'" width="'+W+'" height="'+W+'" patternUnits="userSpaceOnUse" patternTransform="rotate(-34)"><rect width="'+W+'" height="'+W+'" fill="'+base+'"/><path d="M0,'+h+' L'+W+','+h+(cruz?' M'+h+',0 L'+h+','+W:'')+'" stroke="#141211" stroke-width="'+(sw*k).toFixed(2)+'"/></pattern>'; }
    function dt(id,w,r){ var W=(w*k).toFixed(2), h=(w*k/2).toFixed(2); return '<pattern id="hq-'+id+suf+'" width="'+W+'" height="'+W+'" patternUnits="userSpaceOnUse"><rect width="'+W+'" height="'+W+'" fill="#fff"/><circle cx="'+h+'" cy="'+h+'" r="'+(r*k).toFixed(2)+'" fill="#000"/></pattern>'; }
    d+=hx('xL',7,'#EEE5D2',.65,false)+hx('xM',5.2,'#E0D2B6',.95,false)+hx('xD',4.6,'#CDBB99',1,true)+hx('xX',3.8,'#A48E6C',1.15,true);
    d+=dt('tX',3.6,1.6)+dt('tD',4,1.55)+dt('tM',4,1.05)+dt('tL',4,.6);
  }
  d+='<radialGradient id="hq-vinheta" cx="50%" cy="50%" r="70%"><stop offset="55%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#000" stop-opacity=".55"/></radialGradient>';
  return '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'+d+'</defs></svg>';
}

/* ---------- arte da capa ---------- */
function capaSVG(modo){
  var old=MODO; MODO=modo||'hq';
  var W=1200,H=700,s='';
  s+=rect(0,0,W,H,MODO==='manga'?'#fff':'=#0C0A09');
  var cx=W*0.72,cy=H*0.42,n=72;for(var r=0;r<n;r++){var a=r/n*Math.PI*2,r1=120+(r%3)*30,r2=1400;s+=line(cx+Math.cos(a)*r1,cy+Math.sin(a)*r1,cx+Math.cos(a)*r2,cy+Math.sin(a)*r2,MODO==='manga'?'#000':'=#C6A46A',r%2?1:2.2,' opacity="'+(MODO==='manga'?'.8':'.38')+'"');}
  // galeria de rostos: bustos em escala grande, Zumbi ao centro e à frente
  var fig=[['carolina',560,2.8,'segurar','determinado',false],['ayo',1150,2.9,'parado','feliz',true],['gama',700,3.2,'segurar','determinado',false],['dandara',1030,3.2,'parado','determinado',true],['zumbi',860,4.0,'punho','determinado',false]];
  for(var i=0;i<fig.length;i++){var f=fig[i];s+=pessoa(f[0],{x:f[1],y:cy+176*f[2],s:f[2],pose:f[3],emo:f[4],flip:f[5],prop:f[0]==='zumbi'?null:undefined});}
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
