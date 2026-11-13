# Prompts para gerar as ilustrações da HQ

Gerado por `npm run hq:imagens` a partir do roteiro em `js/hq.js`. Os prompts estão em inglês porque os geradores
de imagem (Midjourney, DALL·E, Stable Diffusion, Flux, Ideogram, Leonardo…) respondem melhor assim; a descrição em português de cada
quadro está em `ROTEIRO.md`. Salve o resultado com o nome indicado em `img/hq/` e rode `npm run hq:imagens`.

## Como usar

1. Gere primeiro as **fichas dos personagens fixos** (abaixo) e guarde a imagem de referência de cada um. Nos geradores que
   aceitam imagem de referência (Midjourney `--cref`, Flux/SD com IP-Adapter, Leonardo "character reference"), use-a em todos os
   quadros em que o personagem aparece, para manter a mesma cara.
2. Copie o prompt do quadro. Se o gerador tiver campo próprio de "negative prompt", cole a linha *Negative prompt* lá; senão, deixe no texto.
3. Gere em 4:3 (quadro comum) ou 8:3 / 21:9 (quadro largo) e exporte em PNG. Não deixe texto, letras nem balões na imagem: o site desenha isso.
4. Confira o resultado: anatomia (mãos, olhos), dignidade na representação, coerência histórica das roupas e do cenário.

## Estilo (prefixo comum a todos os prompts)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes
```

## Fichas dos personagens fixos (referência de aparência)

### ayo

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Character reference sheet, front view and three-quarter view, neutral white background, full body and a close-up of the face: Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, calm expression. Aspect ratio 3:2.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### vo

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Character reference sheet, front view and three-quarter view, neutral white background, full body and a close-up of the face: Grandma Benedita, an elderly Black woman, gray hair in a bun, round glasses, burgundy dress with a light shawl over her shoulders, calm expression. Aspect ratio 3:2.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### zumbi

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Character reference sheet, front view and three-quarter view, neutral white background, full body and a close-up of the face: Zumbi dos Palmares, a strong adult Black man, short hair, bare torso, light trousers, necklace with a single bead, holding a spear, calm expression. Aspect ratio 3:2.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### dandara

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Character reference sheet, front view and three-quarter view, neutral white background, full body and a close-up of the face: Dandara dos Palmares, a Black warrior woman, gold head wrap, light dress, necklace, holding a spear, calm expression. Aspect ratio 3:2.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### gama

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Character reference sheet, front view and three-quarter view, neutral white background, full body and a close-up of the face: Luiz Gama (19th century), adult Black man with a full beard and glasses, dark suit with white shirt, holding a book, calm expression. Aspect ratio 3:2.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### carolina

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Character reference sheet, front view and three-quarter view, neutral white background, full body and a close-up of the face: Carolina Maria de Jesus, a Black woman with a light headscarf, simple brown dress, holding a notebook, calm expression. Aspect ratio 3:2.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### machado

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Character reference sheet, front view and three-quarter view, neutral white background, full body and a close-up of the face: Machado de Assis as an old man, Black Brazilian writer with beard and moustache, glasses, dark 19th-century suit, calm expression. Aspect ratio 3:2.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### abdias

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Character reference sheet, front view and three-quarter view, neutral white background, full body and a close-up of the face: Abdias Nascimento, adult Black man, short hair, navy jacket with white shirt, calm expression. Aspect ratio 3:2.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### chiquinha

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Character reference sheet, front view and three-quarter view, neutral white background, full body and a close-up of the face: Chiquinha Gonzaga, a light-skinned Black woman, hair in a bun, burgundy 19th-century dress, holding a conductor baton, calm expression. Aspect ratio 3:2.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### milton

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Character reference sheet, front view and three-quarter view, neutral white background, full body and a close-up of the face: Milton Santos as an elderly Black geographer, gray hair, glasses, brown jacket with white shirt, holding a book, calm expression. Aspect ratio 3:2.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### lelia

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Character reference sheet, front view and three-quarter view, neutral white background, full body and a close-up of the face: Lelia Gonzalez, a Black woman with afro hair, gold dress, calm expression. Aspect ratio 3:2.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### conceicao

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Character reference sheet, front view and three-quarter view, neutral white background, full body and a close-up of the face: Conceicao Evaristo, a Black woman with long hair, light dress, holding a book, calm expression. Aspect ratio 3:2.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### marielle

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Character reference sheet, front view and three-quarter view, neutral white background, full body and a close-up of the face: Marielle Franco, a Black woman with long hair, red blouse, black trousers, calm expression. Aspect ratio 3:2.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### sueli

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Character reference sheet, front view and three-quarter view, neutral white background, full body and a close-up of the face: Sueli Carneiro, a Black woman with braids, navy dress, calm expression. Aspect ratio 3:2.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### firmina

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Character reference sheet, front view and three-quarter view, neutral white background, full body and a close-up of the face: Maria Firmina dos Reis (19th century), a light-skinned Black woman, hair in a bun, black period dress, calm expression. Aspect ratio 3:2.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### pele

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Character reference sheet, front view and three-quarter view, neutral white background, full body and a close-up of the face: young Pele, a Black footballer, short hair, yellow shirt, blue shorts, with a football, calm expression. Aspect ratio 3:2.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

## Capa

arquivo `img/hq/capa.png` · 2400×1400 (12:7)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Dramatic comic book cover art: a group portrait, waist up, of five Black Brazilian figures looking at the viewer — Zumbi dos Palmares, a strong adult Black man, short hair, bare torso, light trousers, necklace with a single bead, holding a spear in the center and in front; Luiz Gama (19th century), adult Black man with a full beard and glasses, dark suit with white shirt, holding a book and Carolina Maria de Jesus, a Black woman with a light headscarf, simple brown dress, holding a notebook on the left behind him; Dandara dos Palmares, a Black warrior woman, gold head wrap, light dress, necklace, holding a spear and Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers on the right. Dark background with golden light rays radiating from behind the group. Keep the left third of the frame mostly empty and dark for the title. Aspect ratio 12:7.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

## Capítulo 1 — Antes de tudo, havia história

### 1-1-1 (cap. 1, pág. 1, quadro 1)

*Ayo e a avó na sala, com um caderno antigo sobre a mesa* · arquivo `img/hq/1-1-1.png` · 1600×600 (8:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Wide establishing shot, full figures, characters in the lower two thirds of the frame. Scene: a simple Brazilian living room. Characters: Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, sitting, sad; Grandma Benedita, an elderly Black woman, gray hair in a bun, round glasses, burgundy dress with a light shawl over her shoulders, holding something in front of the chest, smiling, facing left. Leave the top of the frame uncluttered for captions. Aspect ratio 8:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### 1-1-2 (cap. 1, pág. 1, quadro 2)

*A avó entrega o caderno a Ayo* · arquivo `img/hq/1-1-2.png` · 800×600 (4:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Medium close-up, head and shoulders, faces in focus. Scene: a simple Brazilian living room. Characters: Grandma Benedita, an elderly Black woman, gray hair in a bun, round glasses, burgundy dress with a light shawl over her shoulders, pointing, smiling; Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, holding something in front of the chest, surprised, facing left. Leave the top and bottom of the frame uncluttered for captions. Aspect ratio 4:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### 1-1-3 (cap. 1, pág. 1, quadro 3)

*Ayo é puxada para dentro das páginas do caderno* · arquivo `img/hq/1-1-3.png` · 800×600 (4:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Medium shot, full figures. Scene: an African savanna with a baobab tree, late afternoon golden light. Characters: Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, arms wide open, surprised. Leave the top and bottom of the frame uncluttered for captions. Aspect ratio 4:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### 1-2-1 (cap. 1, pág. 2, quadro 1)

*Ayo caminha por uma cidade de barro no Império do Mali, com um mercador* · arquivo `img/hq/1-2-1.png` · 1600×600 (8:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Wide establishing shot, full figures, characters in the lower two thirds of the frame. Scene: an ancient West African city of mud-brick buildings. Characters: an ancient West African merchant, cap and golden tunic, pointing, smiling; Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, walking, surprised, facing left. Leave the top of the frame uncluttered for captions. Aspect ratio 8:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### 1-2-2 (cap. 1, pág. 2, quadro 2)

*Um sábio mostra manuscritos a Ayo numa biblioteca de Timbuktu* · arquivo `img/hq/1-2-2.png` · 800×600 (4:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Medium close-up, head and shoulders, faces in focus. Scene: an ancient manuscript library in Timbuktu. Characters: an elderly African scholar, white turban and robe, beard, holding a manuscript, holding something in front of the chest, smiling; Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, standing, smiling, facing left. Leave the top and bottom of the frame uncluttered for captions. Aspect ratio 4:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### 1-2-3 (cap. 1, pág. 2, quadro 3)

*Ayo observa artesãos do Reino do Benin fundindo placas de bronze* · arquivo `img/hq/1-2-3.png` · 800×600 (4:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Medium close-up, head and shoulders, faces in focus. Scene: the court of an African kingdom. Characters: an African craftsman in a brown tunic, holding something in front of the chest, calm expression; Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, standing, smiling, facing left. Leave the top and bottom of the frame uncluttered for captions. Aspect ratio 4:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### 1-3-1 (cap. 1, pág. 3, quadro 1)

*Ayo escreve no caderno diante de um baobá* · arquivo `img/hq/1-3-1.png` · 1600×600 (8:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Wide establishing shot, full figures, characters in the lower two thirds of the frame. Scene: an African savanna with a baobab tree, late afternoon golden light. Characters: Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, sitting, determined. Leave the top of the frame uncluttered for captions. Aspect ratio 8:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### 1-3-2 (cap. 1, pág. 3, quadro 2)

*O rei do Congo recebe embaixadores* · arquivo `img/hq/1-3-2.png` · 800×600 (4:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Medium shot, full figures. Scene: the court of an African kingdom, night. Characters: an African king, gold crown, burgundy robe, necklace, arms wide open, calm expression; Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, standing, surprised, facing left. Leave the top and bottom of the frame uncluttered for captions. Aspect ratio 4:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### 1-3-3 (cap. 1, pág. 3, quadro 3)

*Ayo, de noite, olha as estrelas* · arquivo `img/hq/1-3-3.png` · 800×600 (4:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Medium shot, full figures. Scene: an African savanna with a baobab tree, night. Characters: Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, hands on the head, smiling. Leave the top and bottom of the frame uncluttered for captions. Aspect ratio 4:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

## Capítulo 2 — A travessia e a escravidão

### 2-1-1 (cap. 2, pág. 1, quadro 1)

*Um porto africano ao entardecer; um navio negreiro espera; Ayo leva a mão à boca* · arquivo `img/hq/2-1-1.png` · 1600×600 (8:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Wide establishing shot, full figures, characters in the lower two thirds of the frame. Scene: a harbor with a slave ship in the background, late afternoon golden light. Characters: an enslaved Black man, bare torso, rough light trousers, walking, sad; an enslaved Black woman, headscarf, rough light dress, walking, sad; an enslaved Black man, bare torso, rough light trousers, walking, sad; Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, hand near the mouth, sad, facing left. Leave the top of the frame uncluttered for captions. Aspect ratio 8:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### 2-1-2 (cap. 2, pág. 1, quadro 2)

*No porão escuro do navio, uma mulher fala com Ayo* · arquivo `img/hq/2-1-2.png` · 800×600 (4:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Medium close-up, head and shoulders, faces in focus. Scene: the dark hold of a slave ship. Characters: an African woman, light head wrap, light dress, necklace, sitting, determined; Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, sitting, sad, facing left. Leave the top and bottom of the frame uncluttered for captions. Aspect ratio 4:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### 2-1-3 (cap. 2, pág. 1, quadro 3)

*Rosto de Ayo em close, com lágrimas* · arquivo `img/hq/2-1-3.png` · 800×600 (4:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Medium shot, full figures. Scene: the dark hold of a slave ship. Characters: Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, standing, sad. Leave the top and bottom of the frame uncluttered for captions. Aspect ratio 4:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### 2-2-1 (cap. 2, pág. 2, quadro 1)

*Engenho de açúcar: pessoas escravizadas trabalham no canavial* · arquivo `img/hq/2-2-1.png` · 1600×600 (8:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Wide establishing shot, full figures, characters in the lower two thirds of the frame. Scene: a colonial sugar-cane plantation with a mill. Characters: an enslaved Black man, bare torso, rough light trousers, holding something in front of the chest, calm expression; an enslaved Black woman, headscarf, rough light dress, standing, calm expression; a Black child with afro hair, simple clothes, standing, sad; Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, standing, sad, facing left. Leave the top of the frame uncluttered for captions. Aspect ratio 8:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### 2-2-2 (cap. 2, pág. 2, quadro 2)

*Rua do Rio de Janeiro no século XIX; uma ganhadeira carrega um cesto* · arquivo `img/hq/2-2-2.png` · 800×600 (4:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Medium shot, full figures. Scene: a street of a 19th-century Brazilian city. Characters: a 19th-century ganhadeira street vendor, light headscarf, rough dress, basket on her head, standing, calm expression; an enslaved Black man, bare torso, rough light trousers, holding something in front of the chest, calm expression; Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, standing, surprised, facing left. Leave the top and bottom of the frame uncluttered for captions. Aspect ratio 4:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### 2-2-3 (cap. 2, pág. 2, quadro 3)

*Ayo sozinha à noite no canavial* · arquivo `img/hq/2-2-3.png` · 800×600 (4:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Medium close-up, head and shoulders, faces in focus. Scene: a colonial sugar-cane plantation with a mill, night. Characters: Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, hand near the mouth, sad. Leave the top and bottom of the frame uncluttered for captions. Aspect ratio 4:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### 2-3-1 (cap. 2, pág. 3, quadro 1)

*Sob as estrelas, a voz da avó fala com Ayo* · arquivo `img/hq/2-3-1.png` · 1600×600 (8:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Wide establishing shot, full figures, characters in the lower two thirds of the frame. Scene: a night sky. Characters: Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, standing, determined; Grandma Benedita, an elderly Black woman, gray hair in a bun, round glasses, burgundy dress with a light shawl over her shoulders, arms wide open, smiling, facing left. Leave the top of the frame uncluttered for captions. Aspect ratio 8:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### 2-3-2 (cap. 2, pág. 3, quadro 2)

*Ayo escreve no caderno* · arquivo `img/hq/2-3-2.png` · 800×600 (4:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Medium shot, full figures. Scene: a simple Brazilian living room. Characters: Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, sitting, determined. Leave the top and bottom of the frame uncluttered for captions. Aspect ratio 4:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### 2-3-3 (cap. 2, pág. 3, quadro 3)

*Alguém corre na mata em direção às montanhas* · arquivo `img/hq/2-3-3.png` · 800×600 (4:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Medium shot, full figures. Scene: dense forest, late afternoon golden light. Characters: a quilombola man, bare torso, brown trousers, spear, running, determined. Leave the top and bottom of the frame uncluttered for captions. Aspect ratio 4:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

## Capítulo 3 — A resistência nunca parou

### 3-1-1 (cap. 3, pág. 1, quadro 1)

*Ayo corre pela mata com um quilombola; tambores ao fundo* · arquivo `img/hq/3-1-1.png` · 1600×600 (8:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Wide establishing shot, full figures, characters in the lower two thirds of the frame. Scene: dense forest. Characters: a quilombola man, bare torso, brown trousers, spear, running, determined; Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, running, surprised. Leave the top of the frame uncluttered for captions. Aspect ratio 8:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### 3-1-2 (cap. 3, pág. 1, quadro 2)

*Dentro de Palmares: Zumbi recebe Ayo* · arquivo `img/hq/3-1-2.png` · 800×600 (4:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Medium close-up, head and shoulders, faces in focus. Scene: a quilombo village among forest and wooden palisades. Characters: Zumbi dos Palmares, a strong adult Black man, short hair, bare torso, light trousers, necklace with a single bead, holding a spear, pointing, determined; Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, standing, smiling, facing left. Leave the top and bottom of the frame uncluttered for captions. Aspect ratio 4:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### 3-1-3 (cap. 3, pág. 1, quadro 3)

*Dandara conversa com Ayo* · arquivo `img/hq/3-1-3.png` · 800×600 (4:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Medium close-up, head and shoulders, faces in focus. Scene: a quilombo village among forest and wooden palisades, late afternoon golden light. Characters: Dandara dos Palmares, a Black warrior woman, gold head wrap, light dress, necklace, holding a spear, standing, determined; Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, standing, surprised, facing left. Leave the top and bottom of the frame uncluttered for captions. Aspect ratio 4:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### 3-2-1 (cap. 3, pág. 2, quadro 1)

*A paliçada de Palmares sob ataque; Zumbi ergue a lança* · arquivo `img/hq/3-2-1.png` · 1600×600 (8:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Wide establishing shot, full figures, characters in the lower two thirds of the frame. Scene: a quilombo village among forest and wooden palisades, late afternoon golden light. Characters: Zumbi dos Palmares, a strong adult Black man, short hair, bare torso, light trousers, necklace with a single bead, holding a spear, raising a fist, shouting; a quilombola woman with braids, light dress, basket on her head, running, surprised; a quilombola man, bare torso, brown trousers, spear, raising a fist, angry, facing left. Leave the top of the frame uncluttered for captions. Aspect ratio 8:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### 3-2-2 (cap. 3, pág. 2, quadro 2)

*Ayo e a avó sob as estrelas* · arquivo `img/hq/3-2-2.png` · 800×600 (4:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Medium shot, full figures. Scene: a night sky. Characters: Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, standing, sad; Grandma Benedita, an elderly Black woman, gray hair in a bun, round glasses, burgundy dress with a light shawl over her shoulders, hugging, calm expression, facing left. Leave the top and bottom of the frame uncluttered for captions. Aspect ratio 4:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### 3-2-3 (cap. 3, pág. 2, quadro 3)

*Salvador, 1835: africanos muçulmanos se organizam à noite* · arquivo `img/hq/3-2-3.png` · 800×600 (4:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Medium shot, full figures. Scene: a street of a 19th-century Brazilian city, night. Characters: an enslaved Black man, bare torso, rough light trousers, holding something in front of the chest, determined; an African woman, light head wrap, light dress, necklace, standing, determined; Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, standing, surprised, facing left. Leave the top and bottom of the frame uncluttered for captions. Aspect ratio 4:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### 3-3-1 (cap. 3, pág. 3, quadro 1)

*Uma cozinha com panela no fogo e um tambor; uma mulher fala com Ayo* · arquivo `img/hq/3-3-1.png` · 1600×600 (8:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Wide establishing shot, full figures, characters in the lower two thirds of the frame. Scene: a simple kitchen. Characters: a baiana woman in white head wrap and white dress, necklace, pointing, smiling; Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, standing, smiling, facing left. Leave the top of the frame uncluttered for captions. Aspect ratio 8:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### 3-3-2 (cap. 3, pág. 3, quadro 2)

*Luiz Gama diante de um tribunal, com um livro de leis na mão* · arquivo `img/hq/3-3-2.png` · 800×600 (4:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Medium shot, full figures. Scene: a street of a 19th-century Brazilian city. Characters: Luiz Gama (19th century), adult Black man with a full beard and glasses, dark suit with white shirt, holding a book, pointing, determined; Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, standing, smiling, facing left. Leave the top and bottom of the frame uncluttered for captions. Aspect ratio 4:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### 3-3-3 (cap. 3, pág. 3, quadro 3)

*Ayo escreve no caderno* · arquivo `img/hq/3-3-3.png` · 800×600 (4:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Medium shot, full figures. Scene: an African savanna with a baobab tree, late afternoon golden light. Characters: Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, sitting, determined. Leave the top and bottom of the frame uncluttered for captions. Aspect ratio 4:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

## Capítulo 4 — Abolição não significou igualdade

### 4-1-1 (cap. 4, pág. 1, quadro 1)

*13 de maio de 1888: uma multidão comemora a Lei Áurea na rua* · arquivo `img/hq/4-1-1.png` · 1600×600 (8:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Wide establishing shot, full figures, characters in the lower two thirds of the frame. Scene: a street of a 19th-century Brazilian city. Characters: a freed Black man (19th century), light shirt, dark trousers, raising a fist, smiling; a freed Black woman (19th century), light headscarf, gray dress, arms wide open, smiling; a Black child with afro hair, simple clothes, arms wide open, smiling; Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, standing, smiling, facing left. Leave the top of the frame uncluttered for captions. Aspect ratio 8:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### 4-1-2 (cap. 4, pág. 1, quadro 2)

*Uma família de libertos conversa com Ayo* · arquivo `img/hq/4-1-2.png` · 800×600 (4:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Medium shot, full figures. Scene: a street of a 19th-century Brazilian city, late afternoon golden light. Characters: a freed Black man (19th century), light shirt, dark trousers, arms wide open, sad; a freed Black woman (19th century), light headscarf, gray dress, standing, sad; Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, standing, sad, facing left. Leave the top and bottom of the frame uncluttered for captions. Aspect ratio 4:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### 4-1-3 (cap. 4, pág. 1, quadro 3)

*Cortiço e fábrica; imigrantes europeus entram no portão* · arquivo `img/hq/4-1-3.png` · 800×600 (4:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Medium shot, full figures. Scene: a 20th-century Brazilian tenement / favela. Characters: a white schoolboy with short brown hair in school uniform, walking, calm expression; a white schoolgirl with long brown hair in school uniform (white t-shirt, blue trousers), walking, calm expression; a Black factory worker, gray shirt, dark trousers, standing, sad, facing left. Leave the top and bottom of the frame uncluttered for captions. Aspect ratio 4:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### 4-2-1 (cap. 4, pág. 2, quadro 1)

*Um policial persegue um capoeirista, que escapa com uma ginga* · arquivo `img/hq/4-2-1.png` · 1600×600 (8:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Wide establishing shot, full figures, characters in the lower two thirds of the frame. Scene: a street of a 19th-century Brazilian city, night. Characters: a white policeman of 1890 Brazil, kepi and navy uniform, pointing, angry; a Black capoeira player dressed in white, in a capoeira ginga stance, smiling, facing left; Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, hand near the mouth, surprised, facing left. Leave the top of the frame uncluttered for captions. Aspect ratio 8:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### 4-2-2 (cap. 4, pág. 2, quadro 2)

*Sede da Frente Negra Brasileira em São Paulo, com jornal e bandeira* · arquivo `img/hq/4-2-2.png` · 800×600 (4:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Medium shot, full figures. Scene: a 20th-century Brazilian tenement / favela. Characters: a Black woman factory worker, headscarf, beige dress, holding something in front of the chest, smiling; a Black factory worker, gray shirt, dark trousers, standing, smiling, facing left. Leave the top and bottom of the frame uncluttered for captions. Aspect ratio 4:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### 4-2-3 (cap. 4, pág. 2, quadro 3)

*Ayo e a avó conversam sob as estrelas* · arquivo `img/hq/4-2-3.png` · 800×600 (4:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Medium close-up, head and shoulders, faces in focus. Scene: a night sky. Characters: Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, standing, determined; Grandma Benedita, an elderly Black woman, gray hair in a bun, round glasses, burgundy dress with a light shawl over her shoulders, standing, calm expression, facing left. Leave the top and bottom of the frame uncluttered for captions. Aspect ratio 4:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### 4-3-1 (cap. 4, pág. 3, quadro 1)

*Abdias do Nascimento no palco do Teatro Experimental do Negro, com atores* · arquivo `img/hq/4-3-1.png` · 1600×600 (8:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Wide establishing shot, full figures, characters in the lower two thirds of the frame. Scene: a theater stage under a spotlight. Characters: Abdias Nascimento, adult Black man, short hair, navy jacket with white shirt, pointing, determined; a Black stage actor in a light tunic, arms wide open, smiling; a Black stage actress, hair in a bun, gold dress, arms wide open, smiling, facing left; Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, standing, smiling, facing left. Leave the top of the frame uncluttered for captions. Aspect ratio 8:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### 4-3-2 (cap. 4, pág. 3, quadro 2)

*Ayo escreve no caderno na sala* · arquivo `img/hq/4-3-2.png` · 800×600 (4:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Medium shot, full figures. Scene: a simple Brazilian living room. Characters: Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, sitting, determined. Leave the top and bottom of the frame uncluttered for captions. Aspect ratio 4:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### 4-3-3 (cap. 4, pág. 3, quadro 3)

*Uma roda de samba se forma; continua no capítulo 5* · arquivo `img/hq/4-3-3.png` · 800×600 (4:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Medium shot, full figures. Scene: an outdoor samba and capoeira circle, late afternoon golden light. Characters: a Black samba musician with a white panama hat, white clothes, tambourine, dancing, smiling. Leave the top and bottom of the frame uncluttered for captions. Aspect ratio 4:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

## Capítulo 5 — Cultura, identidade e protagonismo

### 5-1-1 (cap. 5, pág. 1, quadro 1)

*Roda de samba à noite: Ayo dança com sambistas* · arquivo `img/hq/5-1-1.png` · 1600×600 (8:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Wide establishing shot, full figures, characters in the lower two thirds of the frame. Scene: an outdoor samba and capoeira circle, night. Characters: a Black samba musician with a white panama hat, white clothes, tambourine, dancing, smiling; a Black samba woman, gold head wrap and gold dress, arms wide open, smiling; Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, dancing, smiling, facing left. Leave the top of the frame uncluttered for captions. Aspect ratio 8:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### 5-1-2 (cap. 5, pág. 1, quadro 2)

*Chiquinha Gonzaga rege uma orquestra* · arquivo `img/hq/5-1-2.png` · 800×600 (4:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Medium shot, full figures. Scene: a theater stage under a spotlight. Characters: Chiquinha Gonzaga, a light-skinned Black woman, hair in a bun, burgundy 19th-century dress, holding a conductor baton, raising a fist, determined; Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, standing, surprised, facing left. Leave the top and bottom of the frame uncluttered for captions. Aspect ratio 4:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### 5-1-3 (cap. 5, pág. 1, quadro 3)

*Machado de Assis na Academia Brasileira de Letras* · arquivo `img/hq/5-1-3.png` · 800×600 (4:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Medium close-up, head and shoulders, faces in focus. Scene: an ancient manuscript library in Timbuktu. Characters: Machado de Assis as an old man, Black Brazilian writer with beard and moustache, glasses, dark 19th-century suit, holding something in front of the chest, calm expression; Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, standing, angry, facing left. Leave the top and bottom of the frame uncluttered for captions. Aspect ratio 4:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### 5-2-1 (cap. 5, pág. 2, quadro 1)

*Carolina Maria de Jesus escreve em cadernos recolhidos do lixo* · arquivo `img/hq/5-2-1.png` · 1600×600 (8:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Wide establishing shot, full figures, characters in the lower two thirds of the frame. Scene: a 20th-century Brazilian tenement / favela, late afternoon golden light. Characters: Carolina Maria de Jesus, a Black woman with a light headscarf, simple brown dress, holding a notebook, holding something in front of the chest, determined; Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, standing, smiling, facing left. Leave the top of the frame uncluttered for captions. Aspect ratio 8:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### 5-2-2 (cap. 5, pág. 2, quadro 2)

*Pelé em campo* · arquivo `img/hq/5-2-2.png` · 800×600 (4:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Medium shot, full figures. Scene: a football stadium. Characters: young Pele, a Black footballer, short hair, yellow shirt, blue shorts, with a football, running, smiling; Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, raising a fist, smiling, facing left. Leave the top and bottom of the frame uncluttered for captions. Aspect ratio 4:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### 5-2-3 (cap. 5, pág. 2, quadro 3)

*Milton Santos e Lélia Gonzalez numa sala de aula* · arquivo `img/hq/5-2-3.png` · 800×600 (4:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Medium shot, full figures. Scene: a Brazilian classroom. Characters: Milton Santos as an elderly Black geographer, gray hair, glasses, brown jacket with white shirt, holding a book, holding something in front of the chest, smiling; Lelia Gonzalez, a Black woman with afro hair, gold dress, pointing, determined; Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, standing, smiling, facing left. Leave the top and bottom of the frame uncluttered for captions. Aspect ratio 4:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### 5-3-1 (cap. 5, pág. 3, quadro 1)

*Festa de cultura afro-brasileira: capoeira, baiana de acarajé e maracatu* · arquivo `img/hq/5-3-1.png` · 1600×600 (8:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Wide establishing shot, full figures, characters in the lower two thirds of the frame. Scene: an outdoor samba and capoeira circle, late afternoon golden light. Characters: a Black capoeira player dressed in white, in a capoeira ginga stance, smiling; a Black capoeira player dressed in white, in a capoeira ginga stance, smiling, facing left; a baiana woman in white head wrap and white dress, necklace, standing, smiling; Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, arms wide open, smiling, facing left. Leave the top of the frame uncluttered for captions. Aspect ratio 8:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### 5-3-2 (cap. 5, pág. 3, quadro 2)

*Ayo prova acarajé com uma baiana* · arquivo `img/hq/5-3-2.png` · 800×600 (4:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Medium shot, full figures. Scene: a simple kitchen. Characters: a baiana woman in white head wrap and white dress, necklace, holding something in front of the chest, smiling; Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, holding something in front of the chest, smiling, facing left. Leave the top and bottom of the frame uncluttered for captions. Aspect ratio 4:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### 5-3-3 (cap. 5, pág. 3, quadro 3)

*Ayo escreve no caderno* · arquivo `img/hq/5-3-3.png` · 800×600 (4:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Medium shot, full figures. Scene: an African savanna with a baobab tree, late afternoon golden light. Characters: Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, sitting, smiling. Leave the top and bottom of the frame uncluttered for captions. Aspect ratio 4:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

## Capítulo 6 — Uma história que continua

### 6-1-1 (cap. 6, pág. 1, quadro 1)

*7 de julho de 1978: manifestação nas escadarias do Theatro Municipal de São Paulo* · arquivo `img/hq/6-1-1.png` · 1600×600 (8:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Wide establishing shot, full figures, characters in the lower two thirds of the frame. Scene: a street protest with placards. Characters: a Black protester with afro hair, white t-shirt, holding a blank placard, raising a fist, shouting; a Black protester, short hair, red t-shirt, holding a blank placard, raising a fist, determined; a Black woman protester with braids, gold dress, holding a blank placard, raising a fist, determined; Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, raising a fist, determined, facing left. Leave the top of the frame uncluttered for captions. Aspect ratio 8:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### 6-1-2 (cap. 6, pág. 1, quadro 2)

*Um texto de lei colado num mural da cidade* · arquivo `img/hq/6-1-2.png` · 800×600 (4:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Medium shot, full figures. Scene: a present-day Brazilian city street. Characters: Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, pointing, surprised, facing left. Leave the top and bottom of the frame uncluttered for captions. Aspect ratio 4:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### 6-1-3 (cap. 6, pág. 1, quadro 3)

*Sala de aula: a professora mostra a Lei 10.639* · arquivo `img/hq/6-1-3.png` · 800×600 (4:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Medium close-up, head and shoulders, faces in focus. Scene: a Brazilian classroom. Characters: a Black woman teacher, hair in a bun, glasses, burgundy dress, pointing, smiling; Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, standing, smiling, facing left. Leave the top and bottom of the frame uncluttered for captions. Aspect ratio 4:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### 6-2-1 (cap. 6, pág. 2, quadro 1)

*Conceição Evaristo, Sueli Carneiro e Marielle Franco na cidade de hoje* · arquivo `img/hq/6-2-1.png` · 1600×600 (8:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Wide establishing shot, full figures, characters in the lower two thirds of the frame. Scene: a present-day Brazilian city street. Characters: Conceicao Evaristo, a Black woman with long hair, light dress, holding a book, holding something in front of the chest, smiling; Sueli Carneiro, a Black woman with braids, navy dress, pointing, determined; Marielle Franco, a Black woman with long hair, red blouse, black trousers, raising a fist, determined; Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, standing, smiling, facing left. Leave the top of the frame uncluttered for captions. Aspect ratio 8:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### 6-2-2 (cap. 6, pág. 2, quadro 2)

*Ayo diante dos números da desigualdade* · arquivo `img/hq/6-2-2.png` · 800×600 (4:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Medium shot, full figures. Scene: a present-day Brazilian city street, night. Characters: Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, standing, determined, facing left. Leave the top and bottom of the frame uncluttered for captions. Aspect ratio 4:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### 6-2-3 (cap. 6, pág. 2, quadro 3)

*A avó fala com Ayo na sala* · arquivo `img/hq/6-2-3.png` · 800×600 (4:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Medium close-up, head and shoulders, faces in focus. Scene: a simple Brazilian living room. Characters: Grandma Benedita, an elderly Black woman, gray hair in a bun, round glasses, burgundy dress with a light shawl over her shoulders, pointing, smiling; Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, standing, determined, facing left. Leave the top and bottom of the frame uncluttered for captions. Aspect ratio 4:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### 6-3-1 (cap. 6, pág. 3, quadro 1)

*Ayo apresenta o trabalho na escola com os colegas; todos erguem o punho* · arquivo `img/hq/6-3-1.png` · 1600×600 (8:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Wide establishing shot, full figures, characters in the lower two thirds of the frame. Scene: a Brazilian classroom. Characters: a white schoolgirl with long brown hair in school uniform (white t-shirt, blue trousers), raising a fist, smiling; a light-skinned Black schoolboy in school uniform, raising a fist, smiling; a Black schoolgirl with braids in school uniform, raising a fist, smiling; Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, raising a fist, smiling; a white schoolboy with short brown hair in school uniform, raising a fist, smiling, facing left; a Black woman teacher, hair in a bun, glasses, burgundy dress, arms wide open, smiling, facing left. Leave the top of the frame uncluttered for captions. Aspect ratio 8:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### 6-3-2 (cap. 6, pág. 3, quadro 2)

*Ayo escreve a última página do caderno* · arquivo `img/hq/6-3-2.png` · 800×600 (4:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Medium shot, full figures. Scene: a simple Brazilian living room, late afternoon golden light. Characters: Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, sitting, smiling. Leave the top and bottom of the frame uncluttered for captions. Aspect ratio 4:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### 6-3-3 (cap. 6, pág. 3, quadro 3)

*Ayo e a avó olham as estrelas; fim* · arquivo `img/hq/6-3-3.png` · 800×600 (4:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Medium shot, full figures. Scene: a night sky. Characters: Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, standing, smiling; Grandma Benedita, an elderly Black woman, gray hair in a bun, round glasses, burgundy dress with a light shawl over her shoulders, hugging, smiling, facing left. Leave the top and bottom of the frame uncluttered for captions. Aspect ratio 4:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

## Cenas da seção "Nossa história"

### fala-1

*Uma atriz negra no centro do palco, sob a luz* · arquivo `img/hq/fala-1.png` · 800×600 (4:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Medium shot, full figures. Scene: a theater stage under a spotlight. Characters: a Black stage actress, hair in a bun, gold dress, arms wide open, smiling; Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, raising a fist, smiling, facing left. Leave the top and bottom of the frame uncluttered for captions. Aspect ratio 4:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### fala-2

*Um sábio mostra um manuscrito a Ayo diante de um baobá* · arquivo `img/hq/fala-2.png` · 800×600 (4:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Medium shot, full figures. Scene: an African savanna with a baobab tree, late afternoon golden light. Characters: an elderly African scholar, white turban and robe, beard, holding a manuscript, holding something in front of the chest, smiling; Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, standing, surprised, facing left. Leave the top and bottom of the frame uncluttered for captions. Aspect ratio 4:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### fala-3

*Lélia Gonzalez, Sueli Carneiro e Conceição Evaristo lado a lado* · arquivo `img/hq/fala-3.png` · 800×600 (4:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Medium shot, full figures. Scene: a present-day Brazilian city street. Characters: Lelia Gonzalez, a Black woman with afro hair, gold dress, pointing, determined; Sueli Carneiro, a Black woman with braids, navy dress, standing, smiling; Conceicao Evaristo, a Black woman with long hair, light dress, holding a book, holding something in front of the chest, smiling, facing left. Leave the top and bottom of the frame uncluttered for captions. Aspect ratio 4:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### fala-4

*Na sala de aula, Ayo se posiciona diante de um comentário racista* · arquivo `img/hq/fala-4.png` · 800×600 (4:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Medium shot, full figures. Scene: a Brazilian classroom. Characters: a white schoolboy with short brown hair in school uniform, pointing, angry; a Black schoolgirl with braids in school uniform, hand near the mouth, sad; Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, raising a fist, determined, facing left. Leave the top and bottom of the frame uncluttered for captions. Aspect ratio 4:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### fala-5

*Roda de samba e capoeira* · arquivo `img/hq/fala-5.png` · 800×600 (4:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Medium shot, full figures. Scene: an outdoor samba and capoeira circle, late afternoon golden light. Characters: a Black samba musician with a white panama hat, white clothes, tambourine, dancing, smiling; a Black capoeira player dressed in white, in a capoeira ginga stance, smiling, facing left. Leave the top and bottom of the frame uncluttered for captions. Aspect ratio 4:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### fala-6

*Uma professora e uma criança diante do quadro* · arquivo `img/hq/fala-6.png` · 800×600 (4:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Medium shot, full figures. Scene: a Brazilian classroom. Characters: a Black woman teacher, hair in a bun, glasses, burgundy dress, pointing, smiling; a Black child with afro hair, simple clothes, arms wide open, smiling, facing left; a light-skinned Black schoolboy in school uniform, raising a fist, smiling, facing left. Leave the top and bottom of the frame uncluttered for captions. Aspect ratio 4:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### fala-7

*Ayo e colegas erguem o punho numa manifestação* · arquivo `img/hq/fala-7.png` · 800×600 (4:3)

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Medium shot, full figures. Scene: a street protest with placards. Characters: a Black protester with afro hair, white t-shirt, holding a blank placard, raising a fist, determined; Ayo, a 15-year-old Black Brazilian girl, round afro hair with a thin gold headband, dark green t-shirt over a white shirt, navy trousers, white sneakers, raising a fist, smiling; a Black woman protester with braids, gold dress, holding a blank placard, raising a fist, smiling, facing left. Leave the top and bottom of the frame uncluttered for captions. Aspect ratio 4:3.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

## Retratos do museu (opcional)

arquivo `img/hq/retratos/<id>.png` · 600×800 (3:4)

### dandara

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Portrait, head and shoulders, three-quarter view, looking slightly past the viewer, plain light background: Dandara dos Palmares, a Black warrior woman, gold head wrap, light dress, necklace, holding a spear, determined expression. Aspect ratio 3:4.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

### firmina

```
black and white manga illustration, clean confident ink linework, flat gray cel shading and screentone, realistic anatomy and proportions, dignified and respectful depiction of Black Brazilian people, no caricature, cinematic composition, light from the upper left, detailed background. Portrait, head and shoulders, three-quarter view, looking slightly past the viewer, plain light background: Maria Firmina dos Reis (19th century), a light-skinned Black woman, hair in a bun, black period dress, determined expression. Aspect ratio 3:4.
Negative prompt: no text, no letters, no speech bubbles, no captions, no watermark, no signature, no color, no blurry faces, no extra limbs, no caricature, no stereotypes.
```

