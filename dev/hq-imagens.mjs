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
