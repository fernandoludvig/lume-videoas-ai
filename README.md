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

1. Salve o arquivo (vertical `9:16` ou horizontal `16:9`) em `assets/videos/` e as fotos originais em `assets/images/`.
2. Em `config.js`, duplique um item de `videos` e preencha `videoUrl`, `posterUrl` e `sourceImages`.

Itens com `videoUrl` vazio não aparecem no site. Para vídeo deitado (16:9), adicione `horizontal: true`.

O clipe da tela inicial (`burger-hero.mp4`) é uma versão curta, sem áudio e mais leve do vídeo do burger.

## Conferir o design antes de publicar

O site traz o [Olho Clínico](https://github.com/ailsonjrf/olho-clinico) (licença MIT), que mostra o nome de cada parte da tela e aponta problemas como texto apagado, botão pequeno e conteúdo que passa da largura.

1. Na pasta do projeto, rode `python3 -m http.server 8000` e abra http://localhost:8000.
2. Clique no olho no canto da tela ou use `Alt+X`. Para conferir o celular, diminua a largura da janela.

Ele só mostra prévias, não altera arquivos. Só carrega em `localhost`, e o `.vercelignore` deixa a pasta fora do site publicado.

## Publicar na Vercel

1. Conecte este repositório em [vercel.com/new](https://vercel.com/new).
2. Deixe **Framework Preset** como **Other** (estático, sem build command).
3. Clique em **Deploy**. O arquivo `vercel.json` já configura URLs limpas e cache de longo prazo para `/assets/*`.
