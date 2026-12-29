# Instalar o Olho Clínico com a sua IA

Outros idiomas: [English](INSTALAR-COM-IA.en.md) · [简体中文](INSTALAR-COM-IA.zh.md)

O Olho Clínico mostra o nome de cada parte da sua tela e aponta problemas de design. Ele nunca altera seus arquivos: o que muda na tela é só prévia.

## Em 3 passos

1. Coloque a pasta `olho-clinico` dentro da pasta do seu projeto, junto do `package.json` ou do `index.html`.
2. Copie o texto da seção abaixo e cole na sua IA (Claude, Cursor, Windsurf, Gemini ou outra).
3. Responda qual atalho você quer. Depois abra o projeto no seu computador: o olho aparece no canto da tela.

## Texto para copiar

````markdown
Olá! Coloquei a pasta `olho-clinico/` na raiz deste projeto. Instale o plugin Olho Clínico seguindo estas regras:

1. **Antes de mexer, me pergunte qual atalho eu quero** (por exemplo, Alt+X ou Ctrl+Shift+O) e espere a resposta. Troque o `Alt+X` dos exemplos pela minha escolha.
2. **Não edite, renomeie nem apague nada dentro de `olho-clinico/`.**
3. **Descubra qual é a tecnologia do projeto** e me diga. Use só o exemplo que corresponde a ela, ajustando o caminho até a pasta.
4. **Carregue o plugin só em desenvolvimento.** Ele não pode entrar na versão publicada.
5. **Não mude mais nada no projeto:** nem layout, nem textos, nem estilos, nem pacotes.

**Vite (React, Vue ou só JavaScript).** No fim do arquivo principal (`src/main.jsx`, `src/main.tsx`, `src/main.js`...):

```js
if (import.meta.env.DEV) {
  import('../olho-clinico/olho-clinico.js').then((olho) => olho.configurar({ atalho: 'Alt+X' }));
}
```

**Next.js.** Crie `components/OlhoClinicoDev.jsx`:

```jsx
'use client';
import { useEffect } from 'react';

export default function OlhoClinicoDev() {
  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      import('../olho-clinico/olho-clinico.js').then((olho) => olho.configurar({ atalho: 'Alt+X' }));
    }
  }, []);
  return null;
}
```

Depois inclua `<OlhoClinicoDev />` antes de `</body>` em `app/layout`. Se o projeto usa a pasta `pages`, inclua logo depois de `<Component {...pageProps} />` em `pages/_app`. Se usa as duas, inclua nos dois lugares.

**HTML puro.** Antes de `</body>`:

```html
<script type="module" src="./olho-clinico/olho-clinico.js" data-atalho="Alt+X"></script>
```

Se a página é aberta com dois cliques, sem servidor, use este no lugar:

```html
<script src="./olho-clinico/olho-clinico.unico.js" data-atalho="Alt+X"></script>
```

Aqui não existe versão de desenvolvimento separada. O plugin não liga em site publicado, mas avise-me para tirar essa linha antes de publicar.

**Nuxt e outras tecnologias.** Siga a mesma ideia: importe `olho-clinico/olho-clinico.js` só no navegador e só em desenvolvimento, e chame `configurar({ atalho: 'Alt+X' })`.

Ao terminar, confira e me conte:

- quais arquivos você criou ou alterou;
- como abrir o projeto em desenvolvimento e qual atalho ficou;
- o resultado desta conferência: gere a versão publicada e procure por `olho-clinico` nos arquivos que vão para o navegador (`dist/` no Vite, `.next/static/` no Next.js). Não pode aparecer nenhum.
````

## Depois de instalar

- **Trocar o atalho, o idioma ou o canto da tela:** clique no olho e depois em Ajustes. O que você escolher ali vale mais do que a instalação.
- **O olho não apareceu?** Ele só liga no seu computador ou na rede de casa (`localhost`, `127.0.0.1`, `192.168...`). Em prévias na internet, como as do Lovable, Bolt e v0, ele ainda não liga.
- **Desinstalar:** apague a linha ou o componente que a IA criou e a pasta `olho-clinico`.

## Onde já foi testado

No Chrome, com React 19 e Vue 3 (Vite 8), Next.js 16 (pastas `app` e `pages`) e HTML puro. No Next.js, o pedido para a IA leva o nome do componente, sem o nome do arquivo.
