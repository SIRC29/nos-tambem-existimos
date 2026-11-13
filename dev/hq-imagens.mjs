/* Gera js/hq-imagens.js (manifesto das ilustrações prontas) e img/hq/ROTEIRO.md
   (descrição de cada quadro, capa e retrato, para ilustrador ou gerador de imagens).
   Uso: npm run hq:imagens   — rode sempre que adicionar ou remover arquivos em img/hq/. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dirImg = path.join(raiz, 'img', 'hq');
const EXT = /\.(png|jpe?g|webp|avif)$/i;

/* ---------- 1) manifesto ---------- */
const manifesto = {};
function varre(dir, prefixo) {
  if (!fs.existsSync(dir)) return;
  for (const nome of fs.readdirSync(dir).sort()) {
    const p = path.join(dir, nome);
    if (fs.statSync(p).isDirectory()) continue;
    if (!EXT.test(nome)) continue;
    const chave = prefixo + nome.replace(EXT, '');
    manifesto[chave] = path.relative(raiz, p).split(path.sep).join('/');
  }
}
varre(dirImg, '');
varre(path.join(dirImg, 'retratos'), 'retrato-');
const js = `/* Gerado por \`npm run hq:imagens\` a partir dos arquivos em img/hq/ — não edite à mão.
   Chave -> caminho da ilustração pronta. Quando a chave de um quadro, da capa ou de um retrato
   existe aqui, o site mostra a imagem no lugar do desenho gerado por js/hq.js. */
window.HQ_IMG=${JSON.stringify(manifesto, null, 1).replace(/\n/g, '\n')};
`;
fs.writeFileSync(path.join(raiz, 'js', 'hq-imagens.js'), js);

/* ---------- 2) roteiro ---------- */
// carrega js/hq.js num navegador de mentira só para ler CAPS/PERS/POSES
const sandbox = {
  window: { addEventListener() {} },
  document: { getElementById() { return null; }, addEventListener() {}, querySelector() { return null; }, body: {} },
  localStorage: { getItem() { return null; }, setItem() {} },
};
sandbox.window.HQ_IMG = manifesto;
const src = fs.readFileSync(path.join(raiz, 'js', 'hq.js'), 'utf8');
new Function('window', 'document', 'localStorage', src)(sandbox.window, sandbox.document, sandbox.localStorage);
const HQ = sandbox.window.HQ;
// cenas das falas (js/app.js) — extraídas pelo texto, sem executar o app
const app = fs.readFileSync(path.join(raiz, 'js', 'app.js'), 'utf8');
const mFalas = app.match(/CENAS_FALAS=\[([\s\S]*?)\n\s*\];/);
let FALAS = [];
if (mFalas) { try { FALAS = new Function('A', 'return [' + mFalas[1] + ']')(0.75); } catch (e) { FALAS = []; } }

const PESS = {
  ayo: 'Ayo, 15 anos, menina negra, cabelo black power (afro) com faixa dourada na testa, camiseta verde-escura por cima de camisa branca, calça azul-marinho, tênis brancos',
  vo: 'Vó Benedita, senhora negra idosa, cabelo grisalho em coque, óculos redondos, vestido vinho com xale claro nos ombros',
  zumbi: 'Zumbi dos Palmares, homem negro adulto, forte, cabelo curto, torso nu, calça clara, colar com conta dourada, lança',
  dandara: 'Dandara dos Palmares, mulher negra guerreira, turbante dourado, vestido claro, colar, lança',
  gama: 'Luiz Gama (séc. XIX), homem negro adulto, barba cheia, óculos, terno escuro com camisa branca, segura um livro',
  machado: 'Machado de Assis idoso, homem negro, barba e bigode, óculos, terno escuro com camisa branca',
  carolina: 'Carolina Maria de Jesus, mulher negra, lenço claro na cabeça, vestido simples marrom, caderno na mão',
  abdias: 'Abdias Nascimento, homem negro adulto, cabelo curto, paletó azul-marinho com camisa branca',
  chiquinha: 'Chiquinha Gonzaga, mulher negra de pele mais clara, cabelo em coque, vestido vinho de época, batuta de maestrina',
  milton: 'Milton Santos idoso, homem negro, cabelo grisalho, óculos, paletó marrom com camisa branca, livro',
  lelia: 'Lélia Gonzalez, mulher negra, cabelo black power, vestido dourado',
  conceicao: 'Conceição Evaristo, mulher negra, cabelo longo, vestido claro, livro na mão',
  marielle: 'Marielle Franco, mulher negra, cabelo longo, blusa vermelha, calça preta',
  sueli: 'Sueli Carneiro, mulher negra, tranças, vestido azul-marinho',
  firmina: 'Maria Firmina dos Reis (séc. XIX), mulher negra de pele mais clara, cabelo em coque, vestido preto de época',
  pele: 'Pelé jovem, homem negro, cabelo curto, camisa amarela, calção azul, bola de futebol',
  mercador: 'mercador africano antigo, gorro e túnica dourada',
  sabio: 'sábio africano idoso, turbante e túnica brancos, barba, segura um manuscrito',
  rei: 'rei africano, coroa dourada, túnica vinho, colar',
  artesao: 'artesão africano, túnica marrom',
  escravizado: 'homem negro escravizado, torso nu, calça rústica clara',
  escravizada: 'mulher negra escravizada, lenço na cabeça, vestido rústico claro',
  mulher: 'mulher africana, turbante claro, vestido claro, colar',
  quilombola: 'homem quilombola, torso nu, calça marrom, lança',
  quilombola2: 'mulher quilombola, tranças, vestido claro, cesto na cabeça',
  liberto: 'homem negro liberto (séc. XIX), camisa clara, calça escura',
  liberta: 'mulher negra liberta (séc. XIX), lenço claro, vestido cinza',
  crianca: 'criança negra, cabelo afro, roupa simples',
  policial: 'policial branco (1890), quepe e farda azul-marinho',
  capoeirista: 'capoeirista negro, roupa branca',
  capoeirista2: 'capoeirista negro, roupa branca',
  sambista: 'sambista negro, chapéu-panamá branco, roupa branca, pandeiro',
  sambista2: 'sambista negra, turbante dourado, vestido dourado',
  baiana: 'baiana, turbante e vestido brancos, colar',
  ganhadeira: 'ganhadeira (séc. XIX), lenço claro, vestido rústico, cesto na cabeça',
  operario: 'operário negro, camisa cinza, calça escura',
  operaria: 'operária negra, lenço na cabeça, vestido bege',
  ator: 'ator negro de teatro, túnica clara',
  atriz: 'atriz negra de teatro, cabelo em coque, vestido dourado',
  manif1: 'manifestante negro, cabelo afro, camiseta branca, cartaz',
  manif2: 'manifestante negro, cabelo curto, camiseta vermelha, cartaz',
  manif3: 'manifestante negra, tranças, vestido dourado, cartaz',
  colega1: 'colega de escola branca, cabelo castanho longo, uniforme (camiseta branca, calça azul)',
  colega2: 'colega de escola negro de pele mais clara, uniforme',
  colega3: 'colega de escola negra, tranças, uniforme',
  colega4: 'colega de escola branco, cabelo castanho curto, uniforme',
  professora: 'professora negra, cabelo em coque, óculos, vestido vinho',
  jogador: 'jogador de futebol negro, camisa branca, calção azul',
};
const POSE = {
  parado: 'de pé', andando: 'andando', correndo: 'correndo', punho: 'punho erguido', apontar: 'apontando', bracos: 'braços abertos',
  segurar: 'segurando algo à frente do peito', boca: 'mão perto da boca', sentado: 'sentado(a)', dancando: 'dançando', ginga: 'gingando (capoeira)',
  cabeca: 'mãos na cabeça', abraco: 'abraçando',
};
const EMO = { neutro: 'expressão serena', feliz: 'sorrindo', triste: 'triste', raiva: 'com raiva', surpresa: 'surpreso(a)', determinado: 'determinado(a)', grito: 'gritando' };
const BG = {
  sala: 'sala de estar simples de uma casa brasileira', savana: 'savana africana com baobá', cidadeantiga: 'cidade africana antiga (Mali/Benin), construções de barro', biblioteca: 'biblioteca antiga de manuscritos (Timbuktu)',
  palacio: 'palácio de reino africano', porto: 'porto com navio negreiro ao fundo', porao: 'porão de navio negreiro', canavial: 'canavial e engenho colonial', rua: 'rua de cidade brasileira do séc. XIX',
  mata: 'mata fechada', quilombo: 'quilombo entre matas e paliçadas', cortico: 'cortiço/favela do séc. XX', teatro: 'palco de teatro com luz', escola: 'sala de aula',
  cidadehoje: 'cidade brasileira atual', manifestacao: 'manifestação de rua com cartazes', estadio: 'estádio de futebol', roda: 'roda de samba e capoeira ao ar livre', cozinha: 'cozinha simples', noite: 'céu noturno',
};
const ESC = p => (p.w === 'largo' ? '1600 × 600 px (quadro largo, 8:3)' : '800 × 600 px (quadro comum, 4:3)');
function pessoaTxt(q) {
  const d = PESS[q.p] || q.p;
  const extra = [POSE[q.pose || 'parado'], EMO[q.emo || 'neutro']].filter(Boolean).join(', ');
  const cartaz = q.cartaz ? `, cartaz com o texto "${q.cartaz.replace(/\|/g, ' ')}"` : '';
  return `${d} — ${extra}${cartaz}${q.flip ? ' (virado para a esquerda)' : ''}`;
}
function quadroTxt(chave, p, tituloExtra) {
  const tem = manifesto[chave] ? ` ✅ já existe: \`${manifesto[chave]}\`` : ' ⬜ falta';
  let t = `### ${chave}${tituloExtra || ''}${tem}\n\n`;
  t += `- **Arquivo:** \`img/hq/${chave}.png\` · **tamanho:** ${ESC(p)}\n`;
  t += `- **Cena:** ${p.alt || '(sem descrição)'}\n`;
  if (p.bg) t += `- **Cenário:** ${BG[p.bg] || p.bg}${p.hora ? ` (${p.hora})` : ''}\n`;
  if (p.pers && p.pers.length) { t += `- **Personagens:**\n`; for (const q of p.pers) t += `  - ${pessoaTxt(q)}\n`; }
  const bal = (p.bal || []).map(b => `"${b.t}"${b.de != null && p.pers && p.pers[b.de] ? ` (${(PESS[p.pers[b.de].p] || p.pers[b.de].p).split(',')[0]})` : ''}`);
  if (bal.length) t += `- **Falas (o site desenha os balões por cima):** ${bal.join(' · ')}\n`;
  const caps = [p.cap, p.cap2].filter(Boolean).map(c => `[${({fato:'Fato documentado',interp:'Interpretação histórica',drama:'Dramatização',reflex:'Reflexão'})[c.selo] || 'Narração'}] ${c.t}`);
  if (caps.length) t += `- **Legendas (desenhadas por cima):** ${caps.join(' · ')}\n`;
  if (p.sfx) t += `- **Onomatopeia (desenhada por cima):** ${p.sfx.t}\n`;
  if ((p.bal || []).length || caps.length) t += `- Deixe espaço livre ${p.w === 'largo' ? 'no alto' : 'no alto e embaixo'} para balões e legendas.\n`;
  return t + '\n';
}

let md = `# Roteiro das ilustrações da HQ "Vozes da Resistência"

Gerado automaticamente por \`npm run hq:imagens\` (não edite à mão; edite o roteiro em \`js/hq.js\`).
Leia primeiro \`img/hq/LEIA-ME.md\` (nomes de arquivo, tamanhos, estilo).

Resumo: ${Object.keys(manifesto).length} imagem(ns) encontrada(s) em \`img/hq/\`.

## Estilo (vale para todas)

Mangá/HQ em preto e branco com cinzas chapados (ou colorido sóbrio em sépia), traço limpo e firme, personagens negros
desenhados com dignidade e realismo, sem caricatura. Luz vinda do alto à esquerda. Os personagens fixos (Ayo e Vó Benedita)
precisam ter a mesma aparência em todos os quadros.

## Capa

### capa ${manifesto.capa ? `✅ já existe: \`${manifesto.capa}\`` : '⬜ falta'}

- **Arquivo:** \`img/hq/capa.png\` · **tamanho:** 2400 × 1400 px (12:7). Opcional: \`capa-manga.png\` em preto e branco.
- **Cena:** galeria de rostos em meio-corpo — Zumbi ao centro, à frente; Luiz Gama e Carolina Maria de Jesus à esquerda; Dandara e Ayo à direita.
  Fundo escuro com raios dourados saindo de trás do grupo. O título "VOZES DA RESISTÊNCIA" fica à esquerda, desenhado pelo site: deixe o terço esquerdo mais vazio.

`;
for (const c of HQ.CAPS) {
  md += `## Capítulo ${c.n} — ${c.t}\n\n*${c.sub}*\n\n`;
  c.pags.forEach((pg, pi) => pg.forEach((p, qi) => { md += quadroTxt(`${c.n}-${pi + 1}-${qi + 1}`, p, ` (cap. ${c.n}, pág. ${pi + 1}, quadro ${qi + 1})`); }));
}
md += `## Cenas da seção "Nossa história" (falas dos alunos)\n\n`;
FALAS.forEach((p, i) => { md += quadroTxt(p.id || `fala-${i + 1}`, p); });
md += `## Retratos do museu (opcional)\n\n`;
md += `Substituem o retrato desenhado ou a foto de um card do museu. Arquivo: \`img/hq/retratos/<id>.png\`, 600 × 800 px (3:4), rosto e ombros.\n\n`;
const dados = fs.readFileSync(path.join(raiz, 'js', 'data.js'), 'utf8');
for (const m of dados.matchAll(/"id":"([a-z0-9]+)","qid":"[^"]*","label":"([^"]*)"/g)) {
  const ch = 'retrato-' + m[1];
  md += `- \`${m[1]}\` — ${m[2]}${manifesto[ch] ? ` ✅ \`${manifesto[ch]}\`` : ''}\n`;
}
fs.mkdirSync(dirImg, { recursive: true });
fs.writeFileSync(path.join(dirImg, 'ROTEIRO.md'), md);
console.log(`manifesto: ${Object.keys(manifesto).length} imagem(ns) -> js/hq-imagens.js; roteiro -> img/hq/ROTEIRO.md`);

/* ---------- 3) prompts para geradores de imagem (img/hq/PROMPTS.md) ---------- */
const STYLE = 'black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background';
const NEG = 'no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes';
const PESS_EN = {
  ayo: 'Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers',
  vo: 'Grandma Benedita, an elderly Black woman, gray hair in a bun, round glasses, burgundy dress with a light shawl over her shoulders',
  zumbi: 'Zumbi dos Palmares, a strong adult Black man, short hair, bare torso, light trousers, necklace with a single bead, holding a spear',
  dandara: 'Dandara dos Palmares, a Black warrior woman, gold head wrap, light dress, necklace, holding a spear',
  gama: 'Luiz Gama (19th century), adult Black man with a full beard and glasses, dark suit with white shirt, holding a book',
  machado: 'Machado de Assis as an old man, Black Brazilian writer with beard and moustache, glasses, dark 19th-century suit',
  carolina: 'Carolina Maria de Jesus, a Black woman with a light headscarf, simple brown dress, holding a notebook',
  abdias: 'Abdias Nascimento, adult Black man, short hair, navy jacket with white shirt',
  chiquinha: 'Chiquinha Gonzaga, a light-skinned Black woman, hair in a bun, burgundy 19th-century dress, holding a conductor baton',
  milton: 'Milton Santos as an elderly Black geographer, gray hair, glasses, brown jacket with white shirt, holding a book',
  lelia: 'Lelia Gonzalez, a Black woman with afro hair, gold dress',
  conceicao: 'Conceicao Evaristo, a Black woman with long hair, light dress, holding a book',
  marielle: 'Marielle Franco, a Black woman with long hair, red blouse, black trousers',
  sueli: 'Sueli Carneiro, a Black woman with braids, navy dress',
  firmina: 'Maria Firmina dos Reis (19th century), a light-skinned Black woman, hair in a bun, black period dress',
  pele: 'young Pele, a Black footballer, short hair, yellow shirt, blue shorts, with a football',
  mercador: 'an ancient West African merchant, cap and golden tunic', sabio: 'an elderly African scholar, white turban and robe, beard, holding a manuscript',
  rei: 'an African king, gold crown, burgundy robe, necklace', artesao: 'an African craftsman in a brown tunic',
  escravizado: 'an enslaved Black man, bare torso, rough light trousers', escravizada: 'an enslaved Black woman, headscarf, rough light dress',
  mulher: 'an African woman, light head wrap, light dress, necklace', quilombola: 'a quilombola man, bare torso, brown trousers, spear',
  quilombola2: 'a quilombola woman with braids, light dress, basket on her head', liberto: 'a freed Black man (19th century), light shirt, dark trousers',
  liberta: 'a freed Black woman (19th century), light headscarf, gray dress', crianca: 'a Black child with afro hair, simple clothes',
  policial: 'a white policeman of 1890 Brazil, kepi and navy uniform', capoeirista: 'a Black capoeira player dressed in white', capoeirista2: 'a Black capoeira player dressed in white',
  sambista: 'a Black samba musician with a white panama hat, white clothes, tambourine', sambista2: 'a Black samba woman, gold head wrap and gold dress',
  baiana: 'a baiana woman in white head wrap and white dress, necklace', ganhadeira: 'a 19th-century ganhadeira street vendor, light headscarf, rough dress, basket on her head',
  operario: 'a Black factory worker, gray shirt, dark trousers', operaria: 'a Black woman factory worker, headscarf, beige dress',
  ator: 'a Black stage actor in a light tunic', atriz: 'a Black stage actress, hair in a bun, gold dress',
  manif1: 'a Black protester with afro hair, white t-shirt, holding a blank placard', manif2: 'a Black protester, short hair, red t-shirt, holding a blank placard', manif3: 'a Black woman protester with braids, gold dress, holding a blank placard',
  colega1: 'a white schoolgirl with long brown hair in school uniform (white t-shirt, blue trousers)', colega2: 'a light-skinned Black schoolboy in school uniform',
  colega3: 'a Black schoolgirl with braids in school uniform', colega4: 'a white schoolboy with short brown hair in school uniform',
  professora: 'a Black woman teacher, hair in a bun, glasses, burgundy dress', jogador: 'a Black football player, white shirt, blue shorts',
};
const POSE_EN = { parado: 'standing', andando: 'walking', correndo: 'running', punho: 'raising a fist', apontar: 'pointing', bracos: 'arms wide open', segurar: 'holding something in front of the chest', boca: 'hand near the mouth', sentado: 'sitting', dancando: 'dancing', ginga: 'in a capoeira ginga stance', cabeca: 'hands on the head', abraco: 'hugging' };
const EMO_EN = { neutro: 'calm expression', feliz: 'smiling', triste: 'sad', raiva: 'angry', surpresa: 'surprised', determinado: 'determined', grito: 'shouting' };
const BG_EN = { sala: 'a simple Brazilian living room', savana: 'an African savanna with a baobab tree', cidadeantiga: 'an ancient West African city of mud-brick buildings', biblioteca: 'an ancient manuscript library in Timbuktu', palacio: 'the court of an African kingdom', porto: 'a harbor with a slave ship in the background', porao: 'the dark hold of a slave ship', canavial: 'a colonial sugar-cane plantation with a mill', rua: 'a street of a 19th-century Brazilian city', mata: 'dense forest', quilombo: 'a quilombo village among forest and wooden palisades', cortico: 'a 20th-century Brazilian tenement / favela', teatro: 'a theater stage under a spotlight', escola: 'a Brazilian classroom', cidadehoje: 'a present-day Brazilian city street', manifestacao: 'a street protest with placards', estadio: 'a football stadium', roda: 'an outdoor samba and capoeira circle', cozinha: 'a simple kitchen', noite: 'a night sky' };
const HORA_EN = { dia: 'daylight', tarde: 'late afternoon golden light', noite: 'night' };
const POSES_CORPO = ['correndo', 'dancando', 'ginga', 'bracos', 'andando', 'abraco'];
function promptQuadro(chave, p, titulo) {
  const largo = p.w === 'largo';
  const pers = (p.pers || []).map(q => `${PESS_EN[q.p] || q.p}, ${POSE_EN[q.pose || 'parado']}, ${EMO_EN[q.emo || 'neutro']}${q.flip ? ', facing left' : ''}`);
  const close = !largo && (p.pers || []).length <= 2 && (p.bal || []).length && !(p.obj && p.obj.length) && !p.sfx && !(p.pers || []).some(q => POSES_CORPO.includes(q.pose));
  const comp = close ? 'Medium close-up, head and shoulders, faces in focus' : largo ? 'Wide establishing shot, full figures, characters in the lower two thirds of the frame' : 'Medium shot, full figures';
  const espaco = largo ? 'Leave the top of the frame uncluttered for captions' : 'Leave the top and bottom of the frame uncluttered for captions';
  const cena = `Scene: ${BG_EN[p.bg] || p.bg || 'neutral background'}${p.hora ? `, ${HORA_EN[p.hora] || p.hora}` : ''}.`;
  const tem = manifesto[chave] ? ' ✅' : '';
  return `### ${chave}${titulo || ''}${tem}\n\n*${p.alt || ''}* · arquivo \`img/hq/${chave}.png\` · ${largo ? '1600×600 (8:3)' : '800×600 (4:3)'}\n\n\`\`\`\n${STYLE}. ${comp}. ${cena}${pers.length ? ' Characters: ' + pers.join('; ') + '.' : ''} ${espaco}. Aspect ratio ${largo ? '8:3' : '4:3'}.\nNegative prompt: ${NEG}.\n\`\`\`\n\n`;
}
let pm = `# Prompts para gerar as ilustrações da HQ

Gerado por \`npm run hq:imagens\` a partir do roteiro em \`js/hq.js\`. Os prompts estão em inglês porque os geradores
de imagem (Midjourney, DALL·E, Stable Diffusion, Flux, Ideogram, Leonardo…) respondem melhor assim; a descrição em português de cada
quadro está em \`ROTEIRO.md\`. Salve o resultado com o nome indicado em \`img/hq/\` e rode \`npm run hq:imagens\`.

## Como usar

1. Gere primeiro as **fichas dos personagens fixos** (abaixo) e guarde a imagem de referência de cada um. Nos geradores que
   aceitam imagem de referência (Midjourney \`--cref\`, Flux/SD com IP-Adapter, Leonardo "character reference"), use-a em todos os
   quadros em que o personagem aparece, para manter a mesma cara.
2. Copie o prompt do quadro. Se o gerador tiver campo próprio de "negative prompt", cole a linha *Negative prompt* lá; senão, deixe no texto.
3. Gere em 4:3 (quadro comum) ou 8:3 / 21:9 (quadro largo) e exporte em PNG. Não deixe texto, letras nem balões na imagem: o site desenha isso.
4. Confira o resultado: anatomia (mãos, olhos), dignidade na representação, coerência histórica das roupas e do cenário.

## Estilo (prefixo comum a todos os prompts)

\`\`\`
${STYLE}
Negative prompt: ${NEG}
\`\`\`

## Fichas dos personagens fixos (referência de aparência)

`;
for (const id of ['ayo', 'vo', 'zumbi', 'dandara', 'gama', 'carolina', 'machado', 'abdias', 'chiquinha', 'milton', 'lelia', 'conceicao', 'marielle', 'sueli', 'firmina', 'pele']) {
  pm += `### ${id}\n\n\`\`\`\n${STYLE}. Character reference sheet, front view and three-quarter view, neutral white background, full body and a close-up of the face: ${PESS_EN[id]}, calm expression. Aspect ratio 3:2.\nNegative prompt: ${NEG}.\n\`\`\`\n\n`;
}
pm += `## Capa

arquivo \`img/hq/capa.png\` · 2400×1400 (12:7)

\`\`\`
${STYLE}. Dramatic comic book cover art: a group portrait, waist up, of five Black Brazilian figures looking at the viewer — ${PESS_EN.zumbi} in the center and in front; ${PESS_EN.gama} and ${PESS_EN.carolina} on the left behind him; ${PESS_EN.dandara} and ${PESS_EN.ayo} on the right. Dark background with golden light rays radiating from behind the group. Keep the left third of the frame mostly empty and dark for the title. Aspect ratio 12:7.
Negative prompt: ${NEG}.
\`\`\`

`;
for (const c of HQ.CAPS) {
  pm += `## Capítulo ${c.n} — ${c.t}\n\n`;
  c.pags.forEach((pg, pi) => pg.forEach((p, qi) => { pm += promptQuadro(`${c.n}-${pi + 1}-${qi + 1}`, p, ` (cap. ${c.n}, pág. ${pi + 1}, quadro ${qi + 1})`); }));
}
pm += `## Cenas da seção "Nossa história"\n\n`;
FALAS.forEach((p, i) => { pm += promptQuadro(p.id || `fala-${i + 1}`, p); });
pm += `## Retratos do museu (opcional)\n\narquivo \`img/hq/retratos/<id>.png\` · 600×800 (3:4)\n\n`;
for (const id of ['dandara', 'firmina']) {
  pm += `### ${id}\n\n\`\`\`\n${STYLE}. Portrait, head and shoulders, three-quarter view, looking slightly past the viewer, plain light background: ${PESS_EN[id]}, determined expression. Aspect ratio 3:4.\nNegative prompt: ${NEG}.\n\`\`\`\n\n`;
}
fs.writeFileSync(path.join(dirImg, 'PROMPTS.md'), pm);
console.log('prompts -> img/hq/PROMPTS.md');
