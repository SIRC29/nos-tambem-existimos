# Nós Também Existimos

> Muito além de uma data. Uma história que merece ser conhecida.

Plataforma educativa sobre consciência negra, história afro-brasileira, cultura, resistência e protagonismo negro. Nasceu de uma apresentação escolar para o 20 de novembro (sete falas, sete participantes) e virou um portal com história em quadrinhos, museu digital, vídeos, quiz, história interativa, cultura e linha do tempo.

Site publicado: https://forca-iota.vercel.app/

## O que o site tem

| Seção | Rota | O que faz |
|---|---|---|
| Início | `#inicio` | Hero em tela cheia com fotografia, introdução editorial, destaque da HQ, personalidades, cultura, vídeos, quiz, linha do tempo e reflexão final. |
| Nossa história | `#nossa-historia` | As sete falas originais dos participantes, os cartões "Para lembrar", o fecho coletivo, dicas de apresentação e o modo apresentação em tela cheia. |
| História em quadrinhos | `#hq`, `#hq/capitulos`, `#hq/3/2` | "Vozes da Resistência": 6 capítulos, 18 páginas, 48 quadros com ilustrações vetoriais originais. Capa, seleção de capítulos, balões, legendas com selo (fato, interpretação, dramatização, reflexão), progresso, número de página, cartão de abertura de capítulo, tela cheia, teclado e gesto de deslizar no celular. O progresso fica salvo no navegador. |
| Modo mangá | botão "Mangá" | Mesma narrativa com outra direção de arte: preto e branco, retículas, olhos grandes, linhas de velocidade e onomatopeias. Alternar não perde o capítulo nem a página. |
| Museu digital | `#museu` | 24 personalidades com foto, período, biografia (Wikipédia), dados (Wikidata), importância histórica, curiosidade, contribuições, nota de incerteza quando existe, fontes, busca e filtro por categoria. |
| Cultura que vive | `#cultura` | 10 manifestações (samba, capoeira, maracatu, jongo, congada, culinária, religiões de matriz africana, literatura negra, música e quilombos) com origem, importância, curiosidades e links, mais o jogo "Você fala africano todo dia". |
| Vídeos | `#videos`, `#videos/3` | Busca real na YouTube Data API v3 (10 temas + busca livre), cards com miniatura, canal, data, duração, player embutido, paginação, cache e estados de carregamento, vazio e erro. Exige a chave da API (abaixo). |
| Quiz | `#quiz` | "Você conhece essa história?": 44 perguntas em 7 temas, quatro alternativas, correção imediata, explicação e fonte, pontuação, sequência, barra de progresso, resultado por tema e compartilhamento. |
| E se fosse com você? | `#e-se-fosse-com-voce` | Seis situações de preconceito cotidiano com quatro escolhas, consequências, explicações, medidor de empatia e um fecho com o que a lei diz e como denunciar. |
| Linha do tempo | `#linha-do-tempo` | 24 marcos, dos reinos africanos ao feriado de 2023, cada um com descrição, relação com outros acontecimentos, fonte e, em alguns, imagem. |
| Fontes | `#fontes` | Legenda de confiabilidade, 14 fontes consultadas e créditos de todas as imagens. |

## Stack

HTML, CSS e JavaScript puros, sem build. Uma função serverless (Node) para o YouTube.

```
index.html        página única com todas as vistas (rotas por hash)
css/site.css      identidade visual (preto, vinho, dourado envelhecido, areia, branco quente, terroso)
js/data.js        dados: personalidades, quiz, cenas, cultura, linha do tempo, fontes, temas de vídeo
js/hq.js          motor da HQ: personagens, cenários, balões, modo mangá, leitor
js/app.js         rotas, menu, museu, vídeos, quiz, história interativa, cultura, linha do tempo, apresentação
api/youtube.js    função serverless (Vercel) que consulta a YouTube Data API v3
dev/serve.mjs     servidor local que serve os arquivos e a função /api/youtube
img/              fotografias (Wikimedia Commons e Arquivo Nacional, licenças livres)
```

Fontes: Playfair Display (títulos), Inter (texto) e Cormorant Garamond (destaques), via Google Fonts.

## Rodar localmente

Precisa de Node 18 ou mais novo.

```bash
npm run dev
```

Abre em http://localhost:8765. Para testar a busca de vídeos, defina a variável antes de rodar:

```bash
YOUTUBE_API_KEY=sua-chave npm run dev
```

No PowerShell: `$env:YOUTUBE_API_KEY="sua-chave"; npm run dev`.

## Publicar na Vercel

O projeto é estático e a Vercel detecta a pasta `api/` automaticamente. Basta conectar o repositório e publicar; cada push em `main` gera uma nova versão.

## Ativar a integração com o YouTube

1. No [Google Cloud Console](https://console.cloud.google.com/), crie um projeto e ative a **YouTube Data API v3**.
2. Em *APIs e serviços > Credenciais*, crie uma **chave de API**. Restrinja a chave à YouTube Data API v3.
3. Na Vercel, abra o projeto, vá em *Settings > Environment Variables* e crie `YOUTUBE_API_KEY` com o valor da chave (ambientes Production e Preview).
4. Faça um novo deploy. A seção Vídeos passa a funcionar.

A chave nunca vai para o navegador: a página chama `/api/youtube?q=...`, e a função no servidor fala com o Google. Enquanto a variável não existe, a seção mostra um aviso claro e um link para pesquisar no YouTube.

Consumo de cota: cada busca custa 100 unidades (search.list) + 1 (videos.list). A cota gratuita é de 10.000 unidades por dia. A função guarda os resultados por 6 horas em memória e nos servidores de borda da Vercel, e a página guarda na sessão do navegador, o que reduz muito as chamadas repetidas.

Variáveis de ambiente estão documentadas em `.env.example`.

## Fontes e confiabilidade

Todo conteúdo separa fato documentado, interpretação histórica, dramatização e reflexão. Dados biográficos vêm do Wikidata (CC0) e da Wikipédia em português (CC BY-SA 4.0), consultados em 12 de novembro de 2026. As fotografias são do Wikimedia Commons e do Arquivo Nacional, com licenças livres indicadas na página de fontes. As ilustrações da HQ, do modo mangá e os retratos de Dandara e Maria Firmina são originais do projeto.

## O que ainda não existe

- Chave do YouTube: precisa ser criada e configurada na Vercel (passos acima).
- Mapa interativo da resistência: fora do escopo desta versão.
