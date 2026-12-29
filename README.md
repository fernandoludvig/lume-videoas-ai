# Lume Vídeos IA

Site one-page editorial da **Lume Vídeos IA**, pronto para publicar na Vercel sem etapa de build.

## Como editar tudo em um único arquivo

Abra [`config.js`](./config.js) para personalizar:

- **WhatsApp, e-mail e redes sociais** (`contact`)
- **Vídeo do Hero** (`hero.backgroundVideo` e `hero.backgroundPoster`)
- **Galeria "Vídeos recentes"** (`videos` — basta adicionar/editar objetos no array)
- **Preços e mensagens prontas do WhatsApp** (`pricing`)
- **Prova social e bairros atendidos** (`socialProof`)
- **Perguntas frequentes** (`faq`)

## Como adicionar o vídeo do burger (e novos vídeos)

1. Salve o arquivo vertical `9:16` em `assets/videos/burger.mp4`.
2. Ele já está apontado no Hero e no primeiro card da galeria em `config.js`.
3. Para adicionar mais vídeos nos outros slots, salve o `.mp4` em `assets/videos/` e preencha `videoUrl` no item correspondente em `config.js`.

> Enquanto um slot estiver sem arquivo `.mp4`, o site exibe automaticamente a imagem de capa (`posterUrl`) sem quebrar o layout.

## Publicar na Vercel

1. Conecte este repositório em [vercel.com/new](https://vercel.com/new).
2. Deixe **Framework Preset** como **Other** (estático, sem build command).
3. Clique em **Deploy**. O arquivo `vercel.json` já configura URLs limpas e cache de longo prazo para `/assets/*`.
