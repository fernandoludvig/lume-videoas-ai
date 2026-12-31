# Lume Vídeos IA

Site one-page da **Lume Vídeos IA**, pronto para publicar na Vercel sem etapa de build.

## Como editar tudo em um único arquivo

Abra [`config.js`](./config.js) para personalizar:

- **WhatsApp, e-mail e redes sociais** (`contact`)
- **Tela inicial** (`hero`: título, clipe em `video`, capa em `poster` e a foto de origem em `sourcePhoto`)
- **Exemplos** (`videos`, basta adicionar ou editar objetos no array)
- **Globo 3D** (`globe` para os textos; os vídeos vêm do próprio array `videos`)
- **Como funciona** (`steps`)
- **Preços e mensagens prontas do WhatsApp** (`pricing`)
- **Perguntas frequentes** (`faq`)

## Como adicionar um vídeo

1. Salve o arquivo (vertical `9:16` ou horizontal `16:9`) em `assets/videos/` e as fotos originais em `assets/images/`.
2. Em `config.js`, duplique um item de `videos` e preencha `videoUrl`, `posterUrl` e `sourceImages`.

Vídeo sem foto de origem? Adicione `fromScratch: true` e ele vai para o bloco "criado do zero", que usa o clipe leve do `globe` (veja abaixo).

Itens com `videoUrl` vazio não aparecem no site. Para vídeo deitado (16:9), adicione `horizontal: true`.

## Como colocar um vídeo no globo

O globo usa um clipe curto e leve, para carregar rápido, e abre o vídeo completo no clique. Gere os arquivos com o ffmpeg (para vídeo deitado, troque `360:640` por `640:360`):

```bash
ffmpeg -ss 0 -t 8 -i assets/videos/novo.mp4 -an -vf "scale=360:640,fps=24" -c:v libx264 -crf 28 -pix_fmt yuv420p -movflags +faststart assets/globo/novo.mp4
ffmpeg -ss 2 -i assets/videos/novo.mp4 -frames:v 1 -vf "scale=360:640" -q:v 4 assets/globo/novo-1.jpg
ffmpeg -ss 6 -i assets/videos/novo.mp4 -frames:v 1 -vf "scale=360:640" -q:v 4 assets/globo/novo-2.jpg
```

Depois preencha `globe: { clip, stills }` no item do vídeo em `config.js`. Com `onlyGlobe: true` ele aparece só no globo, fora da lista de exemplos.

O clipe da tela inicial (`burger-hero.mp4`) é uma versão curta, sem áudio e mais leve do vídeo do burger.

## Publicar na Vercel

1. Conecte este repositório em [vercel.com/new](https://vercel.com/new).
2. Deixe **Framework Preset** como **Other** (estático, sem build command).
3. Clique em **Deploy**. O arquivo `vercel.json` já configura URLs limpas e cache de longo prazo para `/assets/*`.
