# Lume Vídeos IA

Site one-page da **Lume Vídeos IA**, pronto para publicar na Vercel sem etapa de build.

## Como editar tudo em um único arquivo

Abra [`config.js`](./config.js) para personalizar:

- **WhatsApp, e-mail e redes sociais** (`contact`)
- **Tela inicial** (`hero`: título, clipe em `video`, capa em `poster` e a foto de origem em `sourcePhoto`)
- **Exemplos** (`videos`, basta adicionar ou editar objetos no array)
- **Como funciona** (`steps`)
- **Preços e mensagens prontas do WhatsApp** (`pricing`)
- **Perguntas frequentes** (`faq`)

## Como adicionar um vídeo

1. Salve o arquivo vertical `9:16` em `assets/videos/` e as fotos originais em `assets/images/`.
2. Em `config.js`, duplique um item de `videos` e preencha `videoUrl`, `posterUrl` e `sourceImages`.

Itens com `videoUrl` vazio não aparecem no site. O bolo de confeitaria está cadastrado assim, esperando o vídeo.

O clipe da tela inicial (`burger-hero.mp4`) é uma versão curta, sem áudio e mais leve do vídeo do burger.

## Antes de divulgar

Troque `whatsappNumber` em `config.js`: o número atual é fictício e todos os botões do site apontam para ele.

## Publicar na Vercel

1. Conecte este repositório em [vercel.com/new](https://vercel.com/new).
2. Deixe **Framework Preset** como **Other** (estático, sem build command).
3. Clique em **Deploy**. O arquivo `vercel.json` já configura URLs limpas e cache de longo prazo para `/assets/*`.
