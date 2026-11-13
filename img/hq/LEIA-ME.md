# Ilustrações prontas da HQ

O site desenha os quadros por código (`js/hq.js`). Para usar ilustrações de verdade (feitas por um
ilustrador ou por um gerador de imagens), basta salvar os arquivos nesta pasta com o nome certo e
rodar um comando. Onde houver imagem, ela substitui o desenho gerado; onde não houver, o desenho
gerado continua. Balões de fala, legendas e onomatopeias continuam sendo desenhados pelo site por
cima da imagem, então não escreva texto dentro da ilustração.

## Passo a passo

1. Veja em `img/hq/ROTEIRO.md` a descrição de cada quadro (cena, personagens, poses, falas) e em `img/hq/PROMPTS.md`
   os prompts prontos, em inglês, para geradores de imagem (com fichas dos personagens para manter a mesma aparência).
2. Salve cada imagem aqui com o nome da chave do quadro, por exemplo `2-1-1.png`
   (capítulo 2, página 1, quadro 1). Formatos aceitos: `.png`, `.jpg`, `.webp`, `.avif`.
3. Rode na pasta do projeto:

   ```
   npm run hq:imagens
   ```

   Isso atualiza `js/hq-imagens.js` (a lista que o site lê) e regenera o `ROTEIRO.md` marcando o que já existe.
4. Confira com `npm run dev` (http://localhost:8765/#hq) e publique com `git push`.

## Nomes e tamanhos

| O quê | Arquivo | Tamanho sugerido |
| --- | --- | --- |
| Quadro comum | `img/hq/<cap>-<pág>-<quadro>.png` | 800 × 600 px (4:3) |
| Quadro largo | idem (o roteiro indica quais são largos) | 1600 × 600 px (8:3) |
| Versão em preto e branco para o modo mangá (opcional) | `img/hq/<cap>-<pág>-<quadro>-manga.png` | igual ao quadro |
| Capa | `img/hq/capa.png` (opcional `capa-manga.png`) | 2400 × 1400 px |
| Cenas da seção "Nossa história" | `img/hq/fala-1.png` … `fala-7.png` | 800 × 600 px |
| Retrato do museu | `img/hq/retratos/<id>.png` (ex.: `dandara.png`) | 600 × 800 px (3:4) |

- A imagem é ajustada para cobrir o quadro inteiro (cortando as bordas se a proporção for outra), então mantenha o que importa longe das margens.
- No modo mangá, se não houver a versão `-manga`, o site mostra a mesma imagem em preto e branco automaticamente.
- Deixe espaço livre no alto (quadros largos) ou no alto e embaixo (quadros comuns) para os balões e legendas.
- Peso: até cerca de 300 KB por quadro já fica ótimo; use PNG para traço e WebP/JPG para pinturas.

## Estilo

Mangá/HQ com traço limpo, cinzas chapados ou sépia sóbria, personagens negros retratados com dignidade e realismo,
sem caricatura. Ayo (15 anos, black power com faixa dourada) e Vó Benedita (coque grisalho, óculos, xale) aparecem em
vários capítulos e precisam ser reconhecíveis em todos. Só o conteúdo histórico documentado deve ser mostrado como fato;
as cenas dramatizadas já estão identificadas pelas legendas do site.
