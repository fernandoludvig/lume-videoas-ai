// Gerado por ferramentas/juntar.mjs a partir de src/. Não edite este arquivo.
(() => {
'use strict';
// src/ambiente.js
const m0 = (() => {
// Só liga em desenvolvimento: máquina local, rede de casa/escritório ou arquivo aberto direto do disco.
const LOCAL = [
  /^localhost$/, /\.localhost$/, /\.local$/, /\.test$/,
  /^127(\.\d{1,3}){3}$/, /^0\.0\.0\.0$/, /^\[?::1\]?$/,
  /^10(\.\d{1,3}){3}$/, /^192\.168(\.\d{1,3}){2}$/, /^172\.(1[6-9]|2\d|3[01])(\.\d{1,3}){2}$/, /^169\.254(\.\d{1,3}){2}$/,
];

// "liberado" é um endereço exato (ex.: usuario.github.io), usado pela página de demonstração.
function ehDesenvolvimento({ protocol, hostname }, liberado) {
  if (protocol === 'file:') return true;
  const endereco = hostname.toLowerCase();
  return LOCAL.some((padrao) => padrao.test(endereco)) || (Boolean(liberado) && endereco === liberado.toLowerCase());
}
return { ehDesenvolvimento };
})();

// src/preferencias.js
const m1 = (() => {
// Preferências da pessoa. Ordem de quem manda: escolha no painel > linha de instalação > padrão.
// Tudo fica no navegador; nada é enviado para fora.
const CHAVE = 'olho-clinico:preferencias';

const MODOS = ['desligado', 'monitorando', 'raio-x'];
const IDIOMAS = ['pt', 'en', 'zh'];
const CANTOS = ['superior-esquerdo', 'superior-direito', 'inferior-esquerdo', 'inferior-direito'];

const PADRAO = {
  atalho: { key: 'KeyX', alt: true, ctrl: false, shift: false, meta: false },
  atalhoDesliga: false,
  estado: 'monitorando',
  idioma: null, // null = ainda não escolheu: vale o idioma do navegador
  cantoBotao: 'inferior-direito',
  ignorados: [], // avisos que a pessoa dispensou
};

const VALIDO = {
  atalho: (v) => Boolean(v) && typeof v.key === 'string' && v.key !== '',
  atalhoDesliga: (v) => typeof v === 'boolean',
  estado: (v) => MODOS.includes(v),
  idioma: (v) => IDIOMAS.includes(v),
  cantoBotao: (v) => CANTOS.includes(v),
  ignorados: (v) => Array.isArray(v) && v.every((item) => typeof item === 'string'),
};

const instalacao = {};
let memoria = {}; // usada quando o navegador bloqueia o localStorage

function salvas() {
  try {
    const lido = JSON.parse(localStorage.getItem(CHAVE));
    return lido && typeof lido === 'object' && !Array.isArray(lido) ? lido : {};
  } catch {
    return memoria;
  }
}

function soValidas(origem) {
  return Object.fromEntries(Object.entries(origem).filter(([nome, valor]) => VALIDO[nome]?.(valor)));
}

function preferencias() {
  return { ...PADRAO, ...instalacao, ...soValidas(salvas()) };
}

function gravar(parcial) {
  // Lê antes de gravar para não apagar o que outra aba salvou.
  memoria = { ...salvas(), ...parcial };
  try {
    localStorage.setItem(CHAVE, JSON.stringify(memoria));
  } catch {
    // Sem localStorage, a preferência vale até recarregar.
  }
}

function definirInstalacao(parcial) {
  Object.assign(instalacao, soValidas(parcial));
}
return { MODOS, IDIOMAS, CANTOS, preferencias, gravar, definirInstalacao };
})();

// src/i18n/pecas-pt.js
const m2 = (() => {
// Peças do Raio-X: nome | explicação | três sugestões curtas (viram botões e entram no prompt).
const pecasPt = {
  'peca.navbar': 'Menu do topo|A faixa no topo com o logo e os links do site.|Deixar mais baixa|Fixar no topo|Menos links',
  'peca.header': 'Cabeçalho|O bloco de cima da página ou de uma área.|Deixar mais baixo|Mudar o fundo|Alinhar os itens',
  'peca.hero': 'Abertura|A primeira grande área, com a mensagem mais importante.|Deixar mais baixo|Centralizar|Mudar o fundo',
  'peca.eyebrow': 'Textinho de cima|O textinho curto acima do título.|Diminuir|Espaçar as letras|Mudar a cor',
  'peca.headline': 'Título principal|O título mais importante da página.|Aumentar|Diminuir|Encurtar o texto',
  'peca.title': 'Título de seção|O título que abre uma parte da página.|Aumentar|Diminuir|Mudar a cor',
  'peca.subheadline': 'Frase de apoio|A frase de apoio logo abaixo do título.|Aumentar|Encurtar o texto|Escurecer',
  'peca.cta': 'Botão principal|O botão mais importante, que chama para a ação.|Mais destaque|Mudar o texto|Arredondar',
  'peca.button': 'Botão|Um botão de apoio, com menos destaque.|Aumentar|Mudar o texto|Arredondar',
  'peca.badge': 'Etiqueta|Etiqueta pequena com um status ou destaque.|Diminuir|Mudar a cor|Arredondar',
  'peca.breadcrumb': 'Caminho da página|O caminho até a página, como Início > Loja.|Diminuir|Mudar o separador|Mudar a cor',
  'peca.container': 'Área do conteúdo|A caixa que limita a largura e centraliza o conteúdo.|Mais larga|Mais estreita|Mais borda lateral',
  'peca.section': 'Seção|Um bloco grande de conteúdo da página.|Mais respiro|Menos respiro|Mudar o fundo',
  'peca.grid': 'Colunas|A organização em colunas e linhas.|Menos colunas|Mais colunas|Igualar as larguras',
  'peca.gutter': 'Espaço entre colunas|O vão entre os cards, sem contar a borda de fora.|Aumentar o vão|Diminuir o vão|Igualar os vãos',
  'peca.padding': 'Espaço de dentro|O espaço entre a borda da caixa e o que está dentro.|Mais espaço|Menos espaço|Igualar os lados',
  'peca.margin': 'Espaço de fora|O espaço fora da caixa, até os vizinhos.|Mais espaço|Menos espaço|Igualar os lados',
  'peca.card': 'Cartão|Bloco com fundo, borda ou sombra que junta um conteúdo.|Arredondar|Sombra mais leve|Mais respiro',
  'peca.sidebar': 'Coluna lateral|A coluna do lado, com menu ou filtros.|Mais estreita|Fixar na rolagem|Mudar o fundo',
  'peca.modal': 'Janela por cima|A janela que abre por cima da página.|Deixar menor|Escurecer atrás|Arredondar',
  'peca.toast': 'Aviso rápido|A mensagem curta que aparece e some sozinha.|Mudar de canto|Durar mais|Mudar a cor',
  'peca.form': 'Formulário|A área com campos para preencher e enviar.|Menos campos|Mais espaço|Pôr em uma coluna',
  'peca.input': 'Campo|O lugar onde a pessoa digita ou escolhe.|Aumentar|Mudar a borda|Pôr um exemplo',
  'peca.empty': 'Área vazia|O que aparece quando ainda não há conteúdo.|Pôr um botão|Explicar melhor|Pôr um desenho',
  'peca.skeleton': 'Carregando|Blocos cinza que imitam o conteúdo enquanto carrega.|Mais discreto|Igualar ao conteúdo|Mais lento',
  'peca.sticky': 'Barra fixa|A barra que fica presa enquanto a página rola.|Deixar mais baixa|Soltar da tela|Mudar o fundo',
  'peca.footer': 'Rodapé|O final da página, com links e informações.|Deixar mais baixo|Organizar os links|Mudar o fundo',
  'peca.tabs': 'Abas|Botões que trocam o conteúdo no mesmo lugar.|Marcar a ativa|Mais espaço|Mudar a cor',
  'peca.accordion': 'Sanfona|Lista que abre e fecha para mostrar respostas.|Abrir a primeira|Mais espaço|Mudar o ícone',
  'peca.tooltip': 'Balão de dica|O balãozinho que explica algo.|Encurtar o texto|Mudar a posição|Mudar a cor',
  'peca.avatar': 'Foto de perfil|A imagem redonda de uma pessoa ou marca.|Aumentar|Diminuir|Pôr uma borda',
  'peca.image': 'Imagem|Uma foto ou ilustração da página.|Aumentar|Arredondar|Mudar o corte',
};
return { pecasPt };
})();

// src/i18n/pt.js
const m3 = (() => {
const { pecasPt } = m2;

const pt = {
  'botao.nome': 'Olho Clínico: {situacao}',
  'botao.avisos.um': '1 melhoria',
  'botao.avisos.varios': '{n} melhorias',

  'painel.fechar': 'Fechar painel',
  'painel.ajustes': 'Ajustes',
  'painel.regra': 'É só prévia. Seus arquivos não mudam.',
  'idioma.rotulo': 'Idioma',

  'modo.rotulo': 'Estado do Olho Clínico',
  'modo.desligado': 'Desligado',
  'modo.monitorando': 'Vigiando',
  'modo.raio-x': 'Raio-X',

  'painel.melhorias': 'Melhorias',
  'painel.vazio': 'Nenhum problema aqui',
  'painel.vazio.apoio': 'Olhei textos, título, botões, cartões e imagens.',
  'painel.raio-x': 'Raio-X ligado',
  'painel.raio-x.apoio': 'Clique no que você quer mudar, na página ou aqui.',
  'painel.desligado': 'Desligado',
  'painel.desligado.apoio': 'Nada roda por trás.',

  'atalho.rotulo': 'Atalho',
  'atalho.trocar': 'Trocar',
  'atalho.cancelar': 'Cancelar',
  'atalho.aperte': 'Aperte a nova combinação',
  'atalho.salvo': 'Pronto. Seu atalho agora é {teclas}.',
  'atalho.sem-modificador': 'Junte {modificadores} a essa tecla, para não atrapalhar a digitação.',
  'atalho.reservado': 'O navegador já usa {teclas}. Tente outra combinação.',
  'atalho.desliga': 'O atalho também desliga',
  'atalho.desliga.explica': 'Fechar o Raio-X desliga tudo, em vez de voltar a vigiar.',

  'canto.rotulo': 'Canto do botão',
  'canto.explica': 'Também dá para arrastar o olho.',
  'canto.superior-esquerdo': 'Em cima, à esquerda',
  'canto.superior-direito': 'Em cima, à direita',
  'canto.inferior-esquerdo': 'Embaixo, à esquerda',
  'canto.inferior-direito': 'Embaixo, à direita',

  'lista.ou': 'ou',
  'tecla.espaco': 'Espaço',

  'painel.olhando': 'Olhando a página',
  'painel.olhando.apoio': 'Só um instante.',

  'melhoria.contraste': 'Escurecer o texto',
  'melhoria.contraste.clarear': 'Clarear o texto',
  'melhoria.titulo': 'Aumentar o título',
  'melhoria.botoes': 'Destacar um botão só',
  'melhoria.alturas': 'Igualar os cartões',
  'melhoria.espacos': 'Igualar os espaços',
  'melhoria.imagem': 'Imagem não carregou',
  'melhoria.imagem.varias': '{n} imagens quebradas',
  'melhoria.lugares': '{n} lugares',
  'medida.botao': '1 botão',
  'medida.botoes': '{n} botões',
  'medida.imagem': 'sem prévia',
  'meta.contraste': 'mínimo {n}',
  'meta.titulo': 'subtítulo tem {n} px',
  'meta.botoes': 'com destaque total',
  'meta.alturas': 'de diferença na altura',
  'meta.espacos': 'de diferença no espaço',
  'meta.imagem': 'falta o arquivo certo',
  'medidor.antes': 'Melhoria anterior',
  'medidor.depois': 'Próxima melhoria',
  'medidor.ver': 'Ver na tela',
  'medidor.tirar.este': 'Tirar da tela',
  'medidor.copiar.este': 'Copiar este',
  'medidor.tirar': 'Tirar tudo da prévia',
  'medidor.copiar': 'Copiar pedido',
  'medidor.previa': 'em prévia',
  'recibo.copiado': 'Pedido copiado',
  'recibo.copie': 'Copie o texto abaixo',
  'recibo.explica': 'Cole na sua IA. Só ela muda os seus arquivos.',
  'recibo.texto': 'Texto do pedido',
  'recibo.voltar': 'Voltar',
  'problema.contraste': 'contraste baixo entre o texto e o fundo.',
  'problema.titulo': 'o título principal não é maior que o título das seções.',
  'problema.botoes': '{n} botões principais disputam a atenção no mesmo lugar.',
  'problema.alturas': 'os cards da mesma linha têm alturas diferentes.',
  'problema.espacos': 'os espaços entre os cards são diferentes.',
  'problema.imagem': 'a imagem não carregou.',
  'mudanca.cor': 'use a cor {cor} neste texto.',
  'mudanca.tamanho': 'use {valor} px no título, com altura de linha 1,1.',
  'mudanca.botao': 'mantenha só "{nome}" preenchido e deixe os outros com contorno.',
  'mudanca.esticar': 'use align-items: stretch na linha de cards.',
  'mudanca.minima': 'use altura mínima de {valor} px nesses cards.',
  'mudanca.espaco': 'use {valor} px entre todos os cards.',
  'mudanca.espacos': 'use o mesmo espaço entre todos os cards.',
  'mudanca.imagem': 'confira o caminho da imagem e se o arquivo existe.',
  'prompt.inicio.um': 'Aplique esta melhoria neste projeto:',
  'prompt.inicio': 'Aplique estas {n} melhorias neste projeto:',
  'prompt.pagina': 'Página: {pagina}',
  'prompt.onde': 'Onde:',
  'prompt.mais': 'e mais {n} com o mesmo estilo',
  'prompt.problema': 'Problema:',
  'prompt.medido': 'Medido: {antes}. Na prévia ficou: {depois}.',
  'prompt.medido.so': 'Medido: {antes}.',
  'prompt.mudanca': 'Mudança:',
  'prompt.fim': 'Altere somente esses pontos e mantenha o restante como está.',

  'ficha.nada': 'Não reconheci nada aqui',
  'ficha.nada.apoio': 'Esta página não tem partes que eu conheça.',
  'ficha.lista': 'Partes da página',
  'ficha.voltar': 'Todas as partes',
  'ficha.sugestoes': 'Sugestões',
  'ficha.pedido': 'Ou escreva do seu jeito',
  'ficha.dentro': 'Faz parte de: {peca}',
  'pedido.ajuste': 'Ajuste esta parte: {nome}. {explica}',
  'pedido.pedido': 'Pedido:',
  'pedido.atual': 'Como está hoje:',
  'pedido.fim': 'Altere somente essa parte e mantenha o restante do layout como está.',
  'pedido.texto': 'Texto dela:',
  'pedido.componente': 'Componente:',
  'detalhe.fonte': 'fonte {n}',
  'detalhe.cor': 'cor {n}',
  'detalhe.fundo': 'fundo {n}',
  'detalhe.vao': 'vão {n}',

  'tecnico.rotulo': 'Detalhes técnicos',
  'ficha.pergunta': 'O que você quer mudar?',
  'ficha.escolha': 'Escolha ou escreva uma mudança',
  'ficha.copiar': 'Copiar pedido para a IA',
  'medidor.ligue': 'Ligue uma melhoria para copiar.',
  'agora.hoje': 'hoje',
  'agora.previa': 'na prévia',
  'estado.contraste.antes': 'Difícil de ler',
  'estado.contraste.leve': 'Meio apagado',
  'estado.contraste.depois': 'Fácil de ler',
  'estado.titulo.antes': 'Pouco destaque',
  'estado.titulo.depois': 'Chama atenção',
  'estado.botoes.antes': '{n} botões brigando',
  'estado.botoes.depois': 'Um só em destaque',
  'estado.alturas.antes': 'Fora de linha',
  'estado.alturas.depois': 'Alinhados',
  'estado.espacos.antes': 'Espaços desiguais',
  'estado.espacos.depois': 'Espaços iguais',
  'estado.imagem.antes': 'Não aparece',
  'lugar.navlink': 'Link do menu',
  'lugar.link': 'Link',
  'lugar.subtitulo': 'Título menor',
  'lugar.label': 'Nome do campo',
  'lugar.item': 'Item da lista',
  'lugar.tabela': 'Tabela',
  'lugar.texto': 'Texto',

  'melhoria.largura': 'Fazer caber na tela',
  'melhoria.toque': 'Aumentar para o dedo',
  'meta.largura': 'a mais na largura',
  'meta.toque': 'o ideal é 44 px',
  'estado.largura.antes': 'Sobra para o lado',
  'estado.largura.depois': 'Cabe na tela',
  'estado.toque.antes': 'Difícil de tocar',
  'estado.toque.depois': 'Fácil de tocar',
  'lugar.sobra': 'Sobra lateral',
  'lugar.alvo': 'Área de toque',
  'problema.largura': 'com a tela em {tela} px, o conteúdo passa {n} px da largura e cria rolagem para o lado.',
  'problema.toque': 'com a tela em {tela} px, a área de toque é pequena demais para o dedo.',
  'mudanca.caber': 'limite esses elementos a 100% da largura disponível (max-width: 100%), sem largura fixa.',
  'mudanca.quebrar': 'deixe os itens quebrarem de linha (flex-wrap: wrap) e limite a largura a 100%.',
  'mudanca.coluna': 'nessa largura de tela, use uma coluna só na grade.',
  'mudanca.rolar': 'deixe só esse elemento rolar para o lado (overflow-x: auto), sem alargar a página.',
  'mudanca.toque': 'use uma área clicável de pelo menos 44 × 44 px no celular, com padding ou min-width e min-height.',
  'medidor.ignorar': 'Ignorar aviso',
  'medidor.ignorado': 'Ignorado. Para trazer de volta, abra Ajustes.',
  'ignorados.um': '1 aviso ignorado',
  'ignorados.varios': '{n} avisos ignorados',
  'ignorados.explica': 'Só nesta página.',
  'ignorados.voltar': 'Mostrar',
  'busca.rotulo': 'Buscar pelo seu jeito de falar',
  'busca.exemplo': 'Ex.: menu de cima',
  'busca.mostrar': 'Mostrar na página',
  'busca.fora': 'Não está nesta página',
  'busca.nada': 'Não achei. Tente descrever com outras palavras.',
  ...pecasPt,
};
return { pt };
})();

// src/i18n/pecas-en.js
const m4 = (() => {
// X-ray parts: name | explanation | three short suggestions (they become buttons and go into the prompt).
const pecasEn = {
  'peca.navbar': 'Top menu|The strip at the top with the logo and site links.|Make it shorter|Stick to the top|Fewer links',
  'peca.header': 'Header|The top block of the page or of an area.|Make it shorter|New background|Align the items',
  'peca.hero': 'Opening|The first big area, with the most important message.|Make it shorter|Center it|New background',
  'peca.eyebrow': 'Small text on top|The short little text above the title.|Smaller|Space the letters|Change color',
  'peca.headline': 'Main title|The most important title on the page.|Bigger|Smaller|Shorten the text',
  'peca.title': 'Section title|The title that opens a part of the page.|Bigger|Smaller|Change color',
  'peca.subheadline': 'Supporting text|The supporting line right below the title.|Bigger|Shorten the text|Darker',
  'peca.cta': 'Main button|The most important button, the one you want clicked.|Stand out more|Change the text|Rounder',
  'peca.button': 'Button|A supporting button, with less emphasis.|Bigger|Change the text|Rounder',
  'peca.badge': 'Tag|A small tag with a status or highlight.|Smaller|Change color|Rounder',
  'peca.breadcrumb': 'Page path|The path to this page, like Home > Shop.|Smaller|New separator|Change color',
  'peca.container': 'Content area|The box that limits the width and centers the content.|Wider|Narrower|More side space',
  'peca.section': 'Section|A large block of page content.|More room|Less room|New background',
  'peca.grid': 'Columns|The arrangement in columns and rows.|Fewer columns|More columns|Equal widths',
  'peca.gutter': 'Space between columns|The gap between cards, not counting the outer edge.|Bigger gap|Smaller gap|Equal gaps',
  'peca.padding': 'Space inside|The space between the edge of a box and what is inside.|More space|Less space|Equal sides',
  'peca.margin': 'Space outside|The space outside the box, up to its neighbors.|More space|Less space|Equal sides',
  'peca.card': 'Card|A block with a background, border or shadow that groups content.|Rounder|Lighter shadow|More room',
  'peca.sidebar': 'Side column|The side column with a menu or filters.|Narrower|Stick on scroll|New background',
  'peca.modal': 'Pop-up window|The window that opens on top of the page.|Make it smaller|Darken behind|Rounder',
  'peca.toast': 'Quick notice|The short message that shows up and goes away.|Another corner|Stay longer|Change color',
  'peca.form': 'Form|The area with fields to fill in and send.|Fewer fields|More space|Single column',
  'peca.input': 'Field|Where people type or choose something.|Bigger|Change the border|Add an example',
  'peca.empty': 'Empty area|What shows up when there is no content yet.|Add a button|Explain better|Add a drawing',
  'peca.skeleton': 'Loading|Gray blocks that imitate the content while it loads.|More subtle|Match the content|Slower',
  'peca.sticky': 'Fixed bar|The bar that stays in place while the page scrolls.|Make it shorter|Let it scroll|New background',
  'peca.footer': 'Footer|The end of the page, with links and information.|Make it shorter|Organize links|New background',
  'peca.tabs': 'Tabs|Buttons that switch the content in the same place.|Mark the active|More space|Change color',
  'peca.accordion': 'Expandable list|A list that opens and closes to show answers.|Open the first|More space|Change the icon',
  'peca.tooltip': 'Hint bubble|The little bubble that explains something.|Shorten the text|Move it|Change color',
  'peca.avatar': 'Profile picture|The round image of a person or brand.|Bigger|Smaller|Add a border',
  'peca.image': 'Image|A photo or illustration on the page.|Bigger|Rounder|Change the crop',
};
return { pecasEn };
})();

// src/i18n/en.js
const m5 = (() => {
const { pecasEn } = m4;

const en = {
  'botao.nome': 'Olho Clínico: {situacao}',
  'botao.avisos.um': '1 improvement',
  'botao.avisos.varios': '{n} improvements',

  'painel.fechar': 'Close panel',
  'painel.ajustes': 'Settings',
  'painel.regra': 'Preview only. Your files don’t change.',
  'idioma.rotulo': 'Language',

  'modo.rotulo': 'Olho Clínico status',
  'modo.desligado': 'Off',
  'modo.monitorando': 'Watching',
  'modo.raio-x': 'X-ray',

  'painel.melhorias': 'Improvements',
  'painel.vazio': 'No problems here',
  'painel.vazio.apoio': 'I checked texts, title, buttons, cards and images.',
  'painel.raio-x': 'X-ray is on',
  'painel.raio-x.apoio': 'Click what you want to change, on the page or here.',
  'painel.desligado': 'Off',
  'painel.desligado.apoio': 'Nothing runs in the background.',

  'atalho.rotulo': 'Shortcut',
  'atalho.trocar': 'Change',
  'atalho.cancelar': 'Cancel',
  'atalho.aperte': 'Press the new combination',
  'atalho.salvo': 'Done. Your shortcut is now {teclas}.',
  'atalho.sem-modificador': 'Add {modificadores} to that key, so it does not get in the way of typing.',
  'atalho.reservado': 'The browser already uses {teclas}. Try another combination.',
  'atalho.desliga': 'Shortcut also turns it off',
  'atalho.desliga.explica': 'Closing X-ray turns everything off instead of going back to watching.',

  'canto.rotulo': 'Button corner',
  'canto.explica': 'You can also drag the eye.',
  'canto.superior-esquerdo': 'Top left',
  'canto.superior-direito': 'Top right',
  'canto.inferior-esquerdo': 'Bottom left',
  'canto.inferior-direito': 'Bottom right',

  'lista.ou': 'or',
  'tecla.espaco': 'Space',

  'painel.olhando': 'Looking at the page',
  'painel.olhando.apoio': 'Just a moment.',

  'melhoria.contraste': 'Darken the text',
  'melhoria.contraste.clarear': 'Lighten the text',
  'melhoria.titulo': 'Make the title bigger',
  'melhoria.botoes': 'Highlight one button',
  'melhoria.alturas': 'Match the cards',
  'melhoria.espacos': 'Even out the spacing',
  'melhoria.imagem': 'Image didn’t load',
  'melhoria.imagem.varias': '{n} broken images',
  'melhoria.lugares': '{n} places',
  'medida.botao': '1 button',
  'medida.botoes': '{n} buttons',
  'medida.imagem': 'no preview',
  'meta.contraste': 'minimum {n}',
  'meta.titulo': 'subtitle is {n} px',
  'meta.botoes': 'at full emphasis',
  'meta.alturas': 'height difference',
  'meta.espacos': 'spacing difference',
  'meta.imagem': 'the file is missing',
  'medidor.antes': 'Previous improvement',
  'medidor.depois': 'Next improvement',
  'medidor.ver': 'Show on page',
  'medidor.tirar.este': 'Remove',
  'medidor.copiar.este': 'Copy this one',
  'medidor.tirar': 'Remove all previews',
  'medidor.copiar': 'Copy request',
  'medidor.previa': 'in preview',
  'recibo.copiado': 'Request copied',
  'recibo.copie': 'Copy the text below',
  'recibo.explica': 'Paste it into your AI. Only it changes your files.',
  'recibo.texto': 'Request text',
  'recibo.voltar': 'Back',
  'problema.contraste': 'low contrast between the text and the background.',
  'problema.titulo': 'the main title is not larger than the section titles.',
  'problema.botoes': '{n} primary buttons compete for attention in the same spot.',
  'problema.alturas': 'cards in the same row have different heights.',
  'problema.espacos': 'the spaces between the cards are different.',
  'problema.imagem': 'the image did not load.',
  'mudanca.cor': 'use the color {cor} for this text.',
  'mudanca.tamanho': 'use {valor} px for the title, with a line height of 1.1.',
  'mudanca.botao': 'keep only "{nome}" filled and make the others outlined.',
  'mudanca.esticar': 'use align-items: stretch on the card row.',
  'mudanca.minima': 'use a minimum height of {valor} px on these cards.',
  'mudanca.espaco': 'use {valor} px between all cards.',
  'mudanca.espacos': 'use the same space between all cards.',
  'mudanca.imagem': 'check the image path and whether the file exists.',
  'prompt.inicio.um': 'Apply this improvement to this project:',
  'prompt.inicio': 'Apply these {n} improvements to this project:',
  'prompt.pagina': 'Page: {pagina}',
  'prompt.onde': 'Where:',
  'prompt.mais': 'and {n} more with the same style',
  'prompt.problema': 'Problem:',
  'prompt.medido': 'Measured: {antes}. In the preview: {depois}.',
  'prompt.medido.so': 'Measured: {antes}.',
  'prompt.mudanca': 'Change:',
  'prompt.fim': 'Change only these points and keep everything else as it is.',

  'ficha.nada': 'Nothing I recognize here',
  'ficha.nada.apoio': 'This page has no parts I know.',
  'ficha.lista': 'Parts of the page',
  'ficha.voltar': 'All parts',
  'ficha.sugestoes': 'Suggestions',
  'ficha.pedido': 'Or write it your way',
  'ficha.dentro': 'Part of: {peca}',
  'pedido.ajuste': 'Adjust this part: {nome}. {explica}',
  'pedido.pedido': 'Request:',
  'pedido.atual': 'How it is today:',
  'pedido.fim': 'Change only this part and keep the rest of the layout as it is.',
  'pedido.texto': 'Text in it:',
  'pedido.componente': 'Component:',
  'detalhe.fonte': 'font {n}',
  'detalhe.cor': 'color {n}',
  'detalhe.fundo': 'background {n}',
  'detalhe.vao': 'gap {n}',

  'tecnico.rotulo': 'Technical details',
  'ficha.pergunta': 'What do you want to change?',
  'ficha.escolha': 'Pick or write a change',
  'ficha.copiar': 'Copy request for the AI',
  'medidor.ligue': 'Turn one on to copy.',
  'agora.hoje': 'today',
  'agora.previa': 'in preview',
  'estado.contraste.antes': 'Hard to read',
  'estado.contraste.leve': 'A bit faded',
  'estado.contraste.depois': 'Easy to read',
  'estado.titulo.antes': 'Gets lost',
  'estado.titulo.depois': 'Stands out',
  'estado.botoes.antes': '{n} buttons competing',
  'estado.botoes.depois': 'One stands out',
  'estado.alturas.antes': 'Out of line',
  'estado.alturas.depois': 'Lined up',
  'estado.espacos.antes': 'Uneven gaps',
  'estado.espacos.depois': 'Even gaps',
  'estado.imagem.antes': 'Not showing',
  'lugar.navlink': 'Menu link',
  'lugar.link': 'Link',
  'lugar.subtitulo': 'Smaller title',
  'lugar.label': 'Field name',
  'lugar.item': 'List item',
  'lugar.tabela': 'Table',
  'lugar.texto': 'Text',

  'melhoria.largura': 'Make it fit the screen',
  'melhoria.toque': 'Bigger for fingers',
  'meta.largura': 'too wide',
  'meta.toque': '44 px is ideal',
  'estado.largura.antes': 'Spills sideways',
  'estado.largura.depois': 'Fits the screen',
  'estado.toque.antes': 'Hard to tap',
  'estado.toque.depois': 'Easy to tap',
  'lugar.sobra': 'Sideways spill',
  'lugar.alvo': 'Tap area',
  'problema.largura': 'on a {tela} px screen, the content is {n} px too wide and makes the page scroll sideways.',
  'problema.toque': 'on a {tela} px screen, the tap area is too small for a finger.',
  'mudanca.caber': 'limit these elements to 100% of the available width (max-width: 100%), with no fixed width.',
  'mudanca.quebrar': 'let the items wrap (flex-wrap: wrap) and limit the width to 100%.',
  'mudanca.coluna': 'at this screen width, use a single column in the grid.',
  'mudanca.rolar': 'let only this element scroll sideways (overflow-x: auto), without widening the page.',
  'mudanca.toque': 'use a clickable area of at least 44 × 44 px on phones, with padding or min-width and min-height.',
  'medidor.ignorar': 'Ignore this',
  'medidor.ignorado': 'Ignored. To bring it back, open Settings.',
  'ignorados.um': '1 ignored notice',
  'ignorados.varios': '{n} ignored notices',
  'ignorados.explica': 'On this page only.',
  'ignorados.voltar': 'Show',
  'busca.rotulo': 'Search in your own words',
  'busca.exemplo': 'E.g. menu at the top',
  'busca.mostrar': 'Show on the page',
  'busca.fora': 'Not on this page',
  'busca.nada': 'Nothing found. Try other words.',
  ...pecasEn,
};
return { en };
})();

// src/i18n/pecas-zh.js
const m6 = (() => {
// 透视部件：名称 | 说明 | 三条简短建议（会变成按钮并写入提示词）。
const pecasZh = {
  'peca.navbar': '顶部菜单|页面顶部放标志和链接的横条。|降低高度|固定在顶部|减少链接',
  'peca.header': '页头|页面或区域最上方的部分。|降低高度|更换背景|对齐内容',
  'peca.hero': '开头区域|第一块大区域，展示最重要的信息。|降低高度|居中显示|更换背景',
  'peca.eyebrow': '标题上方小字|标题上方的一行小字。|缩小|加大字距|更换颜色',
  'peca.headline': '主标题|页面上最重要的标题。|放大|缩小|缩短文字',
  'peca.title': '区块标题|页面某一部分开头的标题。|放大|缩小|更换颜色',
  'peca.subheadline': '辅助说明|标题正下方的辅助说明。|放大|缩短文字|加深颜色',
  'peca.cta': '主要按钮|最重要、最希望用户点击的按钮。|更加突出|修改文字|增加圆角',
  'peca.button': '按钮|强调程度较低的辅助按钮。|放大|修改文字|增加圆角',
  'peca.badge': '小标签|显示状态或亮点的小标签。|缩小|更换颜色|增加圆角',
  'peca.breadcrumb': '页面路径|到达本页的路径，例如 首页 > 商店。|缩小|更换分隔符|更换颜色',
  'peca.container': '内容区域|限制宽度并让内容居中的盒子。|加宽|收窄|增加两侧留白',
  'peca.section': '区块|页面中的一大块内容。|增加留白|减少留白|更换背景',
  'peca.grid': '分栏|按列和行排列的布局。|减少列数|增加列数|统一宽度',
  'peca.gutter': '列间距|卡片之间的空隙，不含外侧边缘。|加大间距|减小间距|统一间距',
  'peca.padding': '内部间距|盒子边缘与内部内容之间的空间。|增加空间|减少空间|统一各边',
  'peca.margin': '外部间距|盒子外侧与相邻元素之间的空间。|增加空间|减少空间|统一各边',
  'peca.card': '卡片|用背景、边框或阴影组合内容的方块。|增加圆角|减轻阴影|增加留白',
  'peca.sidebar': '侧边栏|放菜单或筛选项的侧边列。|收窄|滚动时固定|更换背景',
  'peca.modal': '弹窗|在页面上方打开的窗口。|缩小|加深遮罩|增加圆角',
  'peca.toast': '提示消息|出现后自动消失的短消息。|换个角落|延长时间|更换颜色',
  'peca.form': '表单|供填写并提交的区域。|减少字段|增加间距|改为单列',
  'peca.input': '输入框|用户输入或选择的地方。|放大|修改边框|添加示例',
  'peca.empty': '空白区域|还没有内容时显示的画面。|添加按钮|说明更清楚|添加插图',
  'peca.skeleton': '加载中|加载时模仿内容的灰色方块。|更低调|贴近内容|放慢动画',
  'peca.sticky': '固定栏|页面滚动时保持不动的横条。|降低高度|取消固定|更换背景',
  'peca.footer': '页面底部|页面底部的链接和信息。|降低高度|整理链接|更换背景',
  'peca.tabs': '标签页|在同一位置切换内容的按钮。|突出当前项|增加间距|更换颜色',
  'peca.accordion': '折叠列表|可展开和收起以显示答案的列表。|默认展开首项|增加间距|更换图标',
  'peca.tooltip': '提示气泡|用来解释内容的小气泡。|缩短文字|调整位置|更换颜色',
  'peca.avatar': '头像|代表人物或品牌的圆形图片。|放大|缩小|添加边框',
  'peca.image': '图片|页面上的照片或插图。|放大|增加圆角|调整裁剪',
};
return { pecasZh };
})();

// src/i18n/zh.js
const m7 = (() => {
const { pecasZh } = m6;

const zh = {
  'botao.nome': 'Olho Clínico：{situacao}',
  'botao.avisos.um': '1 项改进',
  'botao.avisos.varios': '{n} 项改进',

  'painel.fechar': '关闭面板',
  'painel.ajustes': '设置',
  'painel.regra': '仅为预览，不会改动你的文件。',
  'idioma.rotulo': '语言',

  'modo.rotulo': 'Olho Clínico 状态',
  'modo.desligado': '已关闭',
  'modo.monitorando': '监测中',
  'modo.raio-x': '透视',

  'painel.melhorias': '改进建议',
  'painel.vazio': '没有发现问题',
  'painel.vazio.apoio': '已检查文字、标题、按钮、卡片和图片。',
  'painel.raio-x': '透视已开启',
  'painel.raio-x.apoio': '点击页面上或这里你想修改的部分。',
  'painel.desligado': '已关闭',
  'painel.desligado.apoio': '后台不运行任何内容。',

  'atalho.rotulo': '快捷键',
  'atalho.trocar': '更改',
  'atalho.cancelar': '取消',
  'atalho.aperte': '请按下新的组合键',
  'atalho.salvo': '已保存，当前快捷键为 {teclas}。',
  'atalho.sem-modificador': '请同时按住 {modificadores}，以免影响打字。',
  'atalho.reservado': '浏览器已占用 {teclas}，请换一个组合。',
  'atalho.desliga': '快捷键也用于关闭',
  'atalho.desliga.explica': '退出透视时直接关闭，不再继续监测。',

  'canto.rotulo': '按钮位置',
  'canto.explica': '也可以直接拖动眼睛。',
  'canto.superior-esquerdo': '左上角',
  'canto.superior-direito': '右上角',
  'canto.inferior-esquerdo': '左下角',
  'canto.inferior-direito': '右下角',

  'lista.ou': '或',
  'tecla.espaco': '空格',

  'painel.olhando': '正在查看页面',
  'painel.olhando.apoio': '请稍候。',

  'melhoria.contraste': '加深文字颜色',
  'melhoria.contraste.clarear': '提亮文字颜色',
  'melhoria.titulo': '放大标题',
  'melhoria.botoes': '只突出一个按钮',
  'melhoria.alturas': '统一卡片高度',
  'melhoria.espacos': '统一间距',
  'melhoria.imagem': '图片未加载',
  'melhoria.imagem.varias': '{n} 张图片未加载',
  'melhoria.lugares': '{n} 处',
  'medida.botao': '1 个按钮',
  'medida.botoes': '{n} 个按钮',
  'medida.imagem': '无预览',
  'meta.contraste': '最低 {n}',
  'meta.titulo': '副标题为 {n} px',
  'meta.botoes': '同时突出',
  'meta.alturas': '高度差',
  'meta.espacos': '间距差',
  'meta.imagem': '缺少正确的文件',
  'medidor.antes': '上一项',
  'medidor.depois': '下一项',
  'medidor.ver': '在页面上查看',
  'medidor.tirar.este': '从页面移除',
  'medidor.copiar.este': '复制此项',
  'medidor.tirar': '移除全部预览',
  'medidor.copiar': '复制请求',
  'medidor.previa': '预览中',
  'recibo.copiado': '请求已复制',
  'recibo.copie': '请复制下面的文字',
  'recibo.explica': '粘贴到你的 AI 中，只有它会修改你的文件。',
  'recibo.texto': '请求内容',
  'recibo.voltar': '返回',
  'problema.contraste': '文字与背景的对比度过低。',
  'problema.titulo': '主标题不比各区块标题大。',
  'problema.botoes': '同一位置有 {n} 个主按钮在争夺注意力。',
  'problema.alturas': '同一行的卡片高度不一致。',
  'problema.espacos': '卡片之间的间距不一致。',
  'problema.imagem': '图片未加载。',
  'mudanca.cor': '将此文字颜色改为 {cor}。',
  'mudanca.tamanho': '标题使用 {valor} px，行高为 1.1。',
  'mudanca.botao': '只保留“{nome}”为实心按钮，其余改为描边按钮。',
  'mudanca.esticar': '在卡片行上使用 align-items: stretch。',
  'mudanca.minima': '将这些卡片的最小高度设为 {valor} px。',
  'mudanca.espaco': '所有卡片之间统一使用 {valor} px。',
  'mudanca.espacos': '所有卡片之间使用相同的间距。',
  'mudanca.imagem': '检查图片路径以及文件是否存在。',
  'prompt.inicio.um': '请在此项目中应用这项改进：',
  'prompt.inicio': '请在此项目中应用以下 {n} 项改进：',
  'prompt.pagina': '页面：{pagina}',
  'prompt.onde': '位置：',
  'prompt.mais': '以及另外 {n} 处相同样式',
  'prompt.problema': '问题：',
  'prompt.medido': '实测：{antes}。预览后：{depois}。',
  'prompt.medido.so': '实测：{antes}。',
  'prompt.mudanca': '修改：',
  'prompt.fim': '只修改以上几点，其余保持不变。',

  'ficha.nada': '未识别到部件',
  'ficha.nada.apoio': '此页面没有我认识的部件。',
  'ficha.lista': '页面部件',
  'ficha.voltar': '全部部件',
  'ficha.sugestoes': '建议',
  'ficha.pedido': '或者用自己的话写',
  'ficha.dentro': '属于：{peca}',
  'pedido.ajuste': '请调整这个部分：{nome}。{explica}',
  'pedido.pedido': '需求：',
  'pedido.atual': '当前状态：',
  'pedido.fim': '只修改这个部件，其余布局保持不变。',
  'pedido.texto': '部件文字：',
  'pedido.componente': '组件：',
  'detalhe.fonte': '字号 {n}',
  'detalhe.cor': '颜色 {n}',
  'detalhe.fundo': '背景 {n}',
  'detalhe.vao': '间距 {n}',

  'tecnico.rotulo': '技术细节',
  'ficha.pergunta': '你想改什么？',
  'ficha.escolha': '请选择或写下修改',
  'ficha.copiar': '复制给 AI 的请求',
  'medidor.ligue': '开启一项后即可复制。',
  'agora.hoje': '现在',
  'agora.previa': '预览中',
  'estado.contraste.antes': '难以阅读',
  'estado.contraste.leve': '有点淡',
  'estado.contraste.depois': '容易阅读',
  'estado.titulo.antes': '不够显眼',
  'estado.titulo.depois': '更加醒目',
  'estado.botoes.antes': '{n} 个按钮争抢',
  'estado.botoes.depois': '只突出一个',
  'estado.alturas.antes': '高低不齐',
  'estado.alturas.depois': '已对齐',
  'estado.espacos.antes': '间距不一',
  'estado.espacos.depois': '间距一致',
  'estado.imagem.antes': '未显示',
  'lugar.navlink': '菜单链接',
  'lugar.link': '链接',
  'lugar.subtitulo': '小标题',
  'lugar.label': '字段名称',
  'lugar.item': '列表项',
  'lugar.tabela': '表格',
  'lugar.texto': '文字',

  'melhoria.largura': '让内容适应屏幕',
  'melhoria.toque': '放大点击区域',
  'meta.largura': '超出宽度',
  'meta.toque': '建议 44 px',
  'estado.largura.antes': '超出屏幕',
  'estado.largura.depois': '适应屏幕',
  'estado.toque.antes': '难以点中',
  'estado.toque.depois': '容易点中',
  'lugar.sobra': '横向溢出',
  'lugar.alvo': '点击区域',
  'problema.largura': '屏幕宽 {tela} px 时，内容超出 {n} px，页面会横向滚动。',
  'problema.toque': '屏幕宽 {tela} px 时，点击区域太小，手指难以点中。',
  'mudanca.caber': '将这些元素限制为可用宽度的 100%（max-width: 100%），不要使用固定宽度。',
  'mudanca.quebrar': '允许内容换行（flex-wrap: wrap），并将宽度限制为 100%。',
  'mudanca.coluna': '在此屏幕宽度下，网格只用一列。',
  'mudanca.rolar': '只让这个元素横向滚动（overflow-x: auto），不要撑宽页面。',
  'mudanca.toque': '在手机上使用至少 44 × 44 px 的点击区域，可用 padding 或 min-width、min-height。',
  'medidor.ignorar': '忽略此项',
  'medidor.ignorado': '已忽略。可在设置中恢复。',
  'ignorados.um': '已忽略 1 项',
  'ignorados.varios': '已忽略 {n} 项',
  'ignorados.explica': '仅限此页面。',
  'ignorados.voltar': '显示',
  'busca.rotulo': '用自己的话搜索',
  'busca.exemplo': '例如：上面的菜单',
  'busca.mostrar': '在页面上显示',
  'busca.fora': '此页面没有',
  'busca.nada': '没有找到，请换个说法。',
  ...pecasZh,
};
return { zh };
})();

// src/i18n/index.js
const m8 = (() => {
// Tradução leve: um dicionário por idioma e a função t(). Sem biblioteca.
const { IDIOMAS, gravar, preferencias } = m1;
const { pt } = m3;
const { en } = m5;
const { zh } = m7;

const DICIONARIOS = { pt, en, zh };
const CODIGO_HTML = { pt: 'pt-BR', en: 'en', zh: 'zh-CN' };

const ouvintes = new Set();

// Idioma do navegador: pt, zh (qualquer variante) ou inglês para o resto do mundo.
function detectarIdioma(codigo = navigator.language) {
  const base = String(codigo || '').toLowerCase().split(/[-_]/)[0];
  return IDIOMAS.includes(base) ? base : 'en';
}

const idiomaAtual = () => preferencias().idioma || detectarIdioma();

function mudarIdioma(idioma) {
  gravar({ idioma });
  avisarIdioma();
}

function avisarIdioma() {
  for (const ouvinte of ouvintes) ouvinte();
}

function aoMudarIdioma(ouvinte) {
  ouvintes.add(ouvinte);
}

function t(chave, valores = {}) {
  const texto = DICIONARIOS[idiomaAtual()][chave] ?? en[chave] ?? pt[chave] ?? '';
  return texto.replace(/\{(\w+)\}/g, (inteiro, nome) => valores[nome] ?? inteiro);
}
return { DICIONARIOS, CODIGO_HTML, detectarIdioma, idiomaAtual, mudarIdioma, avisarIdioma, aoMudarIdioma, t };
})();

// src/atalho.js
const m9 = (() => {
// Atalho escolhido pela pessoa. Compara event.code, então funciona em qualquer layout de teclado.
const { t } = m8;

const MODIFICADORES = {
  ctrl: 'ctrl', control: 'ctrl', alt: 'alt', option: 'alt', opt: 'alt',
  shift: 'shift', meta: 'meta', cmd: 'meta', command: 'meta', win: 'meta',
};
const SIMBOLOS = {
  ',': 'Comma', '.': 'Period', '/': 'Slash', ';': 'Semicolon', "'": 'Quote', '[': 'BracketLeft',
  ']': 'BracketRight', '\\': 'Backslash', '`': 'Backquote', '-': 'Minus', '=': 'Equal',
  '↑': 'ArrowUp', '↓': 'ArrowDown', '←': 'ArrowLeft', '→': 'ArrowRight',
};
const SIMBOLO_DO_CODIGO = Object.fromEntries(Object.entries(SIMBOLOS).map(([simbolo, codigo]) => [codigo, simbolo]));
const TECLA_MODIFICADORA = /^(Control|Alt|Shift|Meta|OS|CapsLock|Fn)/;
const TECLA_F = /^F([1-9]|1[0-2])$/;

// Combinações que o navegador ou a edição de texto já usam. "Mod" é Ctrl ou Cmd.
const RESERVADOS = new Set([
  ...'ACDFHJLMNOPQRSTUVWXYZ'.split('').map((letra) => `Mod+Key${letra}`),
  ...'0123456789'.split('').map((digito) => `Mod+Digit${digito}`),
  'Mod+Tab', 'Mod+Minus', 'Mod+Equal', 'Mod+Space', 'Mod+Comma',
  ...'CIJNQRTWZ'.split('').map((letra) => `Mod+Shift+Key${letra}`), 'Mod+Shift+Tab',
  'Mod+Alt+KeyC', 'Mod+Alt+KeyI', 'Mod+Alt+KeyJ', 'Mod+Alt+KeyU',
  'Alt+Tab', 'Alt+F4', 'Alt+ArrowLeft', 'Alt+ArrowRight',
  'F1', 'F3', 'F5', 'F6', 'F7', 'F11', 'F12',
]);

const ehMac = () => /mac|iphone|ipad/i.test(navigator.userAgentData?.platform || navigator.platform || '');

// Lê "Alt+X", "Ctrl + Shift + O"... Devolve null se não entender.
function interpretar(texto) {
  const atalho = { key: '', alt: false, ctrl: false, shift: false, meta: false };
  for (const parte of String(texto).trim().split(/\s*\+\s*|\s+/)) {
    const modificador = MODIFICADORES[parte.toLowerCase()];
    if (modificador) atalho[modificador] = true;
    else if (atalho.key) return null;
    else if (/^[a-z]$/i.test(parte)) atalho.key = `Key${parte.toUpperCase()}`;
    else if (/^\d$/.test(parte)) atalho.key = `Digit${parte}`;
    else if (TECLA_F.test(parte.toUpperCase())) atalho.key = parte.toUpperCase();
    else if (/^(space|espaço|espaco)$/i.test(parte)) atalho.key = 'Space';
    else if (SIMBOLOS[parte]) atalho.key = SIMBOLOS[parte];
    else return null;
  }
  return problema(atalho) ? null : atalho;
}

function doEvento(evento) {
  return {
    key: TECLA_MODIFICADORA.test(evento.code) ? '' : evento.code,
    alt: evento.altKey, ctrl: evento.ctrlKey, shift: evento.shiftKey, meta: evento.metaKey,
  };
}

// Devolve o motivo da recusa ('sem-modificador' ou 'reservado') ou null se a combinação serve.
function problema(atalho) {
  if (!atalho.key) return 'sem-modificador';
  const partes = [
    (atalho.ctrl || atalho.meta) && 'Mod', atalho.alt && 'Alt', atalho.shift && 'Shift', atalho.key,
  ].filter(Boolean);
  if (RESERVADOS.has(partes.join('+'))) return 'reservado';
  if (partes.length === 1 && !TECLA_F.test(atalho.key)) return 'sem-modificador';
  return null;
}

function nomesDosModificadores() {
  return ehMac() ? { ctrl: 'Control', alt: 'Option', shift: 'Shift', meta: 'Cmd' }
    : { ctrl: 'Ctrl', alt: 'Alt', shift: 'Shift', meta: 'Win' };
}

// Rótulos para desenhar as teclas, na ordem em que a pessoa aperta.
function comoTeclas(atalho) {
  const nomes = nomesDosModificadores();
  const teclas = ['ctrl', 'alt', 'shift', 'meta'].filter((m) => atalho[m]).map((m) => nomes[m]);
  if (!atalho.key) return teclas;
  const tecla = atalho.key === 'Space' ? t('tecla.espaco')
    : SIMBOLO_DO_CODIGO[atalho.key] || atalho.key.replace(/^(Key|Digit)/, '');
  return [...teclas, tecla];
}

function digitandoEm(evento) {
  const alvo = evento.composedPath()[0];
  if (!(alvo instanceof Element)) return false;
  return alvo.isContentEditable || alvo.matches('textarea, select, input:not([type=button], [type=submit], [type=reset], [type=checkbox], [type=radio], [type=range], [type=color], [type=file])');
}

function confere(evento, atalho) {
  if (evento.repeat || evento.isComposing) return false;
  const apertado = doEvento(evento);
  if (apertado.key !== atalho.key) return false;
  if (['alt', 'ctrl', 'shift', 'meta'].some((m) => apertado[m] !== Boolean(atalho[m]))) return false;
  // Shift sozinho e AltGr escrevem letras: dentro de um campo, a digitação tem preferência.
  const escreve = (atalho.shift && !atalho.alt && !atalho.ctrl && !atalho.meta) || evento.getModifierState?.('AltGraph');
  return !(escreve && digitandoEm(evento));
}

let capturando = false;

function ouvirAtalho(obterAtalho, disparar) {
  addEventListener('keydown', (evento) => {
    if (capturando || !confere(evento, obterAtalho())) return;
    evento.preventDefault();
    evento.stopImmediatePropagation();
    disparar();
  }, true);
}

// Escuta o teclado até a pessoa apertar uma combinação que serve. Esc cancela.
function capturar({ aoApertar, aoRecusar, aoConcluir, aoCancelar }) {
  capturando = true;
  const encerrar = () => {
    capturando = false;
    removeEventListener('keydown', aoDescer, true);
    removeEventListener('keyup', aoSubir, true);
  };
  const segura = (evento) => {
    evento.preventDefault();
    evento.stopImmediatePropagation();
  };
  function aoDescer(evento) {
    segura(evento);
    if (evento.repeat) return;
    if (evento.code === 'Escape') {
      encerrar();
      aoCancelar();
      return;
    }
    const atalho = doEvento(evento);
    if (!atalho.key) return aoApertar(atalho);
    const motivo = problema(atalho);
    if (motivo) return aoRecusar(motivo, atalho);
    encerrar();
    aoConcluir(atalho);
  }
  function aoSubir(evento) {
    segura(evento);
    aoApertar({ ...doEvento(evento), key: '' });
  }
  addEventListener('keydown', aoDescer, true);
  addEventListener('keyup', aoSubir, true);
  return encerrar;
}
return { interpretar, doEvento, problema, nomesDosModificadores, comoTeclas, confere, ouvirAtalho, capturar };
})();

// src/dom.js
const m10 = (() => {
// Cria elementos sem innerHTML: funciona com CSP restrita e nunca interpreta texto da página como HTML.
const SVG = 'http://www.w3.org/2000/svg';
const TAGS_SVG = new Set(['svg', 'g', 'path', 'circle']);

function cria(tag, atributos = {}, ...filhos) {
  const no = TAGS_SVG.has(tag) ? document.createElementNS(SVG, tag) : document.createElement(tag);
  for (const [nome, valor] of Object.entries(atributos)) {
    if (valor === false || valor == null) continue;
    if (typeof valor === 'function') no.addEventListener(nome, valor);
    else no.setAttribute(nome, valor === true ? '' : valor);
  }
  no.append(...filhos.flat());
  return no;
}
return { cria };
})();

// src/anel.js
const m11 = (() => {
// Anel de gomos: um para cada melhoria. Sem melhorias, um traço só, inteiro.
const { cria } = m10;

const CENTRO = 130;
const RAIO = 108;
const MAXIMO = 12; // acima disso os gomos virariam pontinhos
const FOLGA = 8; // graus de cada lado do gomo

const ponto = (raio, graus) => {
  const a = (graus * Math.PI) / 180;
  return `${(CENTRO + raio * Math.sin(a)).toFixed(2)} ${(CENTRO - raio * Math.cos(a)).toFixed(2)}`;
};
const arco = (de, ate) => `M${ponto(RAIO, de)}A${RAIO} ${RAIO} 0 ${ate - de > 180 ? 1 : 0} 1 ${ponto(RAIO, ate)}`;

function criaAnel({ escala = false, aoEscolher } = {}) {
  const gomos = cria('g');
  const svg = cria('svg', { class: 'anel', viewBox: '0 0 260 260', 'aria-hidden': 'true' }, gomos);
  let ponteiro;
  if (escala) {
    const riscos = Array.from({ length: 90 }, (_, i) => `M${ponto(123, i * 4)}L${ponto(129, i * 4)}`).join('');
    ponteiro = cria('path', { class: 'ponteiro', d: 'M130 17 123.5 5h13Z' });
    svg.append(cria('path', { class: 'escala', d: riscos }), ponteiro);
  }
  let desenhados = -1;
  let giro = null;
  function pinta(itens) { // [{ ligado, vazio, foco }]
    const n = Math.min(itens.length, MAXIMO);
    const passo = 360 / n;
    if (n !== desenhados) {
      desenhados = n;
      giro = null;
      gomos.replaceChildren(...(n === 0
        ? [cria('circle', { class: 'gomo', cx: CENTRO, cy: CENTRO, r: RAIO })]
        : Array.from({ length: n }, (_, i) => cria('path', { class: 'gomo', d: arco(i * passo + FOLGA, (i + 1) * passo - FOLGA), click: aoEscolher && (() => aoEscolher(i)) }))));
    }
    itens.slice(0, n).forEach(({ ligado, vazio, foco }, i) => {
      gomos.children[i].setAttribute('class', `gomo${ligado ? ' ligado' : ''}${vazio ? ' vazio' : ''}${foco ? ' foco' : ''}`);
    });
    if (!ponteiro) return;
    const alvo = itens.findIndex(({ foco }) => foco);
    ponteiro.style.display = alvo < 0 ? 'none' : '';
    if (alvo < 0) return;
    const graus = (alvo + 0.5) * passo;
    giro = giro === null ? graus : giro + ((((graus - giro) % 360) + 540) % 360) - 180; // pelo caminho mais curto
    ponteiro.style.transform = `rotate(${giro}deg)`;
  }
  pinta([]);
  return { svg, pinta };
}
return { criaAnel };
})();

// src/olho.js
const m12 = (() => {
// O desenho do olho, usado no botão.
const { cria } = m10;

const CONTORNO = 'M.8 12C4 6.2 7.8 3.6 12 3.6S20 6.2 23.2 12C20 17.8 16.2 20.4 12 20.4S4 17.8.8 12Z';

function criaOlho() {
  const iris = cria('g', { class: 'iris' },
    cria('g', { class: 'pupila' },
      cria('circle', { class: 'pupila-fundo', cx: 12, cy: 12, r: 5.2 }),
      cria('circle', { class: 'pupila-luz', cx: 13.7, cy: 10.2, r: 1.5 })));
  const svg = cria('svg', { class: 'olho', viewBox: '0 0 24 24', 'aria-hidden': 'true' },
    cria('g', { class: 'palpebra' }, cria('path', { class: 'contorno', d: CONTORNO }), iris));
  return { svg, iris };
}
return { criaOlho };
})();

// src/estado.js
const m13 = (() => {
// Estado global: modo atual e quantidade de avisos.
const { MODOS, gravar, preferencias } = m1;

const atual = { modo: 'desligado', avisos: 0 };
const ouvintes = new Set();

const estado = () => ({ ...atual });

function aoMudarEstado(ouvinte) {
  ouvintes.add(ouvinte);
  return () => ouvintes.delete(ouvinte);
}

function mudar(parcial) {
  const antes = estado();
  Object.assign(atual, parcial);
  if (antes.modo === atual.modo && antes.avisos === atual.avisos) return;
  for (const ouvinte of ouvintes) ouvinte(estado(), antes);
}

function restaurarModo() {
  mudar({ modo: preferencias().estado });
}

function mudarModo(modo) {
  if (!MODOS.includes(modo)) return;
  gravar({ estado: modo });
  mudar({ modo });
}

function definirAvisos(avisos) {
  mudar({ avisos });
}

// O que o atalho faz: desligado → vigiando → Raio-X → vigiando (ou desligado, se a pessoa preferir).
function avancarModo() {
  const depoisDoRaioX = preferencias().atalhoDesliga ? 'desligado' : 'monitorando';
  mudarModo({ desligado: 'monitorando', monitorando: 'raio-x', 'raio-x': depoisDoRaioX }[atual.modo]);
}
return { estado, aoMudarEstado, restaurarModo, mudarModo, definirAvisos, avancarModo };
})();

// src/tom.js
const m14 = (() => {
// Descobre se a página é clara ou escura atrás do botão. Só lê.
let pincel;
const cache = new Map();

// Converte qualquer cor CSS (rgb, oklch, lab...) em [r, g, b, a] usando um canvas fora da página.
function paraRgba(cor) {
  if (!cache.has(cor)) {
    pincel ||= Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true });
    pincel.clearRect(0, 0, 1, 1);
    pincel.fillStyle = 'transparent';
    pincel.fillStyle = cor;
    pincel.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = pincel.getImageData(0, 0, 1, 1).data;
    if (cache.size > 500) cache.clear();
    cache.set(cor, [r, g, b, a / 255]);
  }
  return cache.get(cor);
}

function luminancia([r, g, b]) {
  const [lr, lg, lb] = [r, g, b].map((canal) => {
    const c = canal / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * lr + 0.7152 * lg + 0.0722 * lb;
}

const MEIO = 0.18; // luminância em que preto e branco contrastam igual

function tomDaPagina(x, y, hospedeiro) {
  for (const elemento of document.elementsFromPoint(x, y)) {
    if (elemento === hospedeiro) continue;
    const estilo = getComputedStyle(elemento);
    // Fundo com imagem ou gradiente não dá para medir: o texto claro denuncia fundo escuro, e vice-versa.
    if (estilo.backgroundImage !== 'none') return luminancia(paraRgba(estilo.color)) > MEIO ? 'escuro' : 'claro';
    const fundo = paraRgba(estilo.backgroundColor);
    if (fundo[3] > 0.5) return luminancia(fundo) > MEIO ? 'claro' : 'escuro';
  }
  const esquema = getComputedStyle(document.documentElement).colorScheme;
  const escuro = esquema.includes('dark') && (!esquema.includes('light') || matchMedia('(prefers-color-scheme: dark)').matches);
  return escuro ? 'escuro' : 'claro';
}
return { paraRgba, luminancia, tomDaPagina };
})();

// src/medidas.js
const m15 = (() => {
// Medidas da página: cores, visibilidade e fundo real atrás de um texto. Só lê.
const { luminancia, paraRgba } = m14;

function contraste(a, b) {
  const [clara, escura] = [luminancia(a), luminancia(b)].sort((x, y) => y - x);
  return (clara + 0.05) / (escura + 0.05);
}
const hexa = (cor) => `#${cor.slice(0, 3).map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')}`;
const misturar = (cor, fundo) => [0, 1, 2].map((i) => cor[i] * cor[3] + fundo[i] * (1 - cor[3])).concat(1);
const caixa = (el) => el.getBoundingClientRect();
const variacao = (numeros) => (numeros.length ? Math.max(...numeros) - Math.min(...numeros) : 0);
const temTexto = (el) => [...el.childNodes].some((no) => no.nodeType === 3 && /[\p{L}\p{N}]/u.test(no.data));

function visivel(el) {
  if (!el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true })) return false;
  const { width, height, right } = caixa(el);
  return width > 2 && height > 2 && right > 0; // até 2px é texto só para leitor de tela
}

// Cor opaca atrás de um elemento e quem a pinta. null = não dá para medir com segurança.
function fundoDe(el, cache = new Map()) {
  if (!el) {
    const claro = !getComputedStyle(document.documentElement).colorScheme.includes('dark');
    return claro ? { cor: [255, 255, 255, 1], dono: null } : null;
  }
  if (cache.has(el)) return cache.get(el);
  const estilo = getComputedStyle(el);
  const cor = paraRgba(estilo.backgroundColor);
  let fundo = null;
  if (estilo.backgroundImage === 'none' && estilo.opacity === '1' && estilo.mixBlendMode === 'normal' && estilo.filter === 'none') {
    if (cor[3] > 0.99) {
      fundo = { cor, dono: el };
    } else if (estilo.position !== 'fixed' && estilo.position !== 'sticky') { // flutuando sem fundo: o que passa atrás muda
      const atras = fundoDe(el.parentElement, cache);
      fundo = atras && { cor: misturar(cor, atras.cor), dono: atras.dono };
    }
  }
  cache.set(el, fundo);
  return fundo;
}

const MIDIA = new Set(['IMG', 'VIDEO', 'CANVAS', 'IFRAME', 'OBJECT', 'PICTURE', 'svg']);

// Tudo que pinta algo na tela, para descobrir se há imagem ou cor passando atrás de um texto.
function* pintados(elementos) {
  const lista = [];
  for (const el of elementos) {
    yield;
    const estilo = getComputedStyle(el);
    if (estilo.position === 'fixed' || estilo.position === 'sticky') continue;
    if (MIDIA.has(el.tagName) || estilo.backgroundImage !== 'none' || paraRgba(estilo.backgroundColor)[3] > 0) lista.push([el, caixa(el)]);
  }
  return lista;
}

function algoAtras(el, dono, lista) {
  const { left, top, width, height } = caixa(el);
  const x = left + width / 2;
  const y = top + height / 2;
  for (let e = el; e; e = e.parentElement) {
    for (const parte of ['::before', '::after']) {
      const estilo = getComputedStyle(e, parte);
      if (estilo.content === 'none' || estilo.position !== 'absolute' || parseFloat(estilo.height) < 8) continue;
      if (estilo.backgroundImage !== 'none' || paraRgba(estilo.backgroundColor)[3] > 0) return true;
    }
    if (e === dono) break;
  }
  return lista.some(([outro, r]) => x > r.left && x < r.right && y > r.top && y < r.bottom
    && !outro.contains(el) && !el.contains(outro) && (!dono || dono.contains(outro)));
}

// Seletor exato, pela posição. O :not() soma peso para vencer o CSS da página sem marcar nada nela.
function seletorExato(el) {
  const partes = [];
  for (let e = el; e.parentElement; e = e.parentElement) partes.unshift(`${CSS.escape(e.localName)}:nth-child(${[...e.parentElement.children].indexOf(e) + 1})`);
  return `:root:not(#oc-1#oc-2#oc-3) > ${partes.join(' > ')}`;
}

const UTILITARIA = /^(-?[mp][trblxyse]?|text|bg|flex|grid|w|h|min|max|gap|space|rounded|font|items|justify|border|shadow|col|row|inline|block|hidden|relative|absolute|leading|tracking|z|top|left|right|bottom|inset|overflow|transition|duration|ease|cursor|opacity|self|order|size)(-|$)/;
const legivel = (nome) => /^[a-zA-Z][\w-]{1,30}$/.test(nome) && !UTILITARIA.test(nome) && !/\d{3,}|__\w{5}$|^(css|sc|jsx|svelte)-/.test(nome);

// Seletor curto, para a pessoa e a IA entenderem. Se não for único, cai na posição.
function seletorLimpo(el) {
  const unico = (seletor) => document.querySelectorAll(seletor).length === 1;
  const ordem = (e) => {
    const iguais = [...(e.parentElement?.children ?? [])].filter((outro) => outro.localName === e.localName);
    return iguais.length > 1 ? `:nth-of-type(${iguais.indexOf(e) + 1})` : '';
  };
  const partes = [];
  for (let e = el; e && e !== document.documentElement && partes.length < 4; e = e.parentElement) {
    if (legivel(e.id)) partes.unshift(`#${e.id}`);
    else partes.unshift([e.localName, ...[...e.classList].filter(legivel).slice(0, 2)].join('.'));
    const curto = partes.join(' > ');
    if (unico(curto)) return curto;
    const comOrdem = [...partes.slice(0, -1), partes.at(-1) + ordem(el)].join(' > ');
    if (partes.length > 1 && unico(comOrdem)) return comOrdem;
  }
  const posicao = [];
  for (let e = el; e && e !== document.documentElement; e = e.parentElement) {
    posicao.unshift(legivel(e.id) ? `#${e.id}` : e.localName + ordem(e));
    if (legivel(e.id) && unico(posicao.join(' > '))) break;
  }
  return posicao.join(' > ');
}
return { contraste, hexa, misturar, caixa, variacao, temTexto, visivel, fundoDe, pintados, algoAtras, seletorExato, seletorLimpo };
})();

// src/folhas.js
const m16 = (() => {
// A prévia mora em folhas de estilo soltas (adoptedStyleSheets): o HTML da página e os arquivos não mudam.
const { seletorExato } = m15;

const cria = (css) => {
  const folha = new CSSStyleSheet();
  folha.replaceSync(css);
  return folha;
};
const minhas = new Set();
let postas = []; // o que está em prévia agora
let suave;

const podeMostrar = () => 'adoptedStyleSheets' in document && 'replaceSync' in CSSStyleSheet.prototype;

function folhaDe(css) {
  const folha = cria(css);
  minhas.add(folha);
  return folha;
}
function veste(folhas) {
  if (!podeMostrar()) return;
  document.adoptedStyleSheets = [...document.adoptedStyleSheets.filter((folha) => !minhas.has(folha)), ...folhas];
}
const recalcula = () => { void document.body.offsetHeight; void getComputedStyle(document.body).color; };

// Regra de transição só para os elementos afetados: mexer na página inteira pesaria.
const transicao = (els, valor) => folhaDe(els.length
  ? `${els.map((el) => { const s = seletorExato(el); return valor === 'none' ? `${s},${s} *` : s; }).join(',')}{transition:${valor}!important}` : '');

// Troca o que está em prévia. Com "suaves", a mudança desses elementos aparece aos poucos.
function mostra(folhas, suaves = []) {
  if (!folhas.length && !postas.length) return;
  postas = folhas;
  clearTimeout(suave);
  if (!suaves.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return veste(postas);
  const antes = document.adoptedStyleSheets;
  const movimento = transicao(suaves, 'color .36s ease-out,background-color .36s ease-out,box-shadow .36s ease-out,font-size .42s cubic-bezier(.2,.8,.2,1)');
  document.adoptedStyleSheets = [...antes, movimento]; // primeiro o movimento, depois a mudança
  recalcula();
  veste([...postas, movimento]);
  suave = setTimeout(() => {
    veste(postas);
    minhas.delete(movimento);
  }, 480);
}

// Mede a página original, sem prévia nenhuma. Tudo acontece antes de a tela ser redesenhada.
// "parados" são os elementos hoje em prévia: sem transição, para a medida não sair no meio do caminho.
function noOriginal(tarefa, parados = []) {
  if (!podeMostrar()) return tarefa();
  const [x, y] = [scrollX, scrollY];
  const para = transicao(parados, 'none');
  const atuais = postas;
  if (atuais.length) veste(postas = [para]);
  try {
    return tarefa();
  } finally {
    if (atuais.length) {
      veste([...atuais, para]);
      recalcula();
      veste(postas = atuais);
    }
    minhas.delete(para);
    if (scrollX !== x || scrollY !== y) scrollTo({ left: x, top: y, behavior: 'instant' });
  }
}

// Veste uma folha só para medir o resultado, e tira em seguida.
function experimenta(folha, els, medir) {
  const para = transicao(els, 'none');
  veste([...postas, para, folha]);
  try {
    return medir();
  } finally {
    veste([...postas, para]);
    recalcula();
    veste(postas);
    minhas.delete(para);
  }
}
const esquece = (folha) => minhas.delete(folha);
return { podeMostrar, folhaDe, mostra, noOriginal, experimenta, esquece };
})();

// src/tela.js
const m17 = (() => {
// A parte da página que a pessoa vê agora. No celular, uma página larga demais faz o navegador
// esticar innerWidth além da tela: o que é "position: fixed" iria parar fora da vista.
const BARRA = 20; // no computador a diferença é só a barra de rolagem

function tela() {
  const v = globalThis.visualViewport;
  const largura = v ? Math.round(v.width * v.scale) : innerWidth;
  if (!v || innerWidth <= largura + BARRA) return { largura: innerWidth, altura: innerHeight, e: 0, c: 0, d: innerWidth, b: innerHeight };
  return { largura, altura: Math.round(v.height * v.scale), e: v.offsetLeft, c: v.offsetTop, d: v.offsetLeft + v.width, b: v.offsetTop + v.height };
}

// Guarda nas variáveis --oc-e, --oc-c, --oc-d e --oc-b quanto sobra de cada lado, para o botão e o painel ficarem à vista.
function acompanhaTela(raiz) {
  let antes = '';
  const acerta = () => {
    const { e, c, d, b } = tela();
    const folgas = { e, c, d: innerWidth - d, b: innerHeight - b };
    const agora = Object.values(folgas).join();
    if (agora === antes) return;
    antes = agora;
    for (const [lado, folga] of Object.entries(folgas)) raiz.style.setProperty(`--oc-${lado}`, `${folga}px`);
  };
  for (const alvo of [globalThis.visualViewport, window]) {
    alvo?.addEventListener('resize', acerta, { passive: true });
    alvo?.addEventListener('scroll', acerta, { passive: true });
  }
  acerta();
  return acerta;
}
return { tela, acompanhaTela };
})();

// src/regras.js
const m18 = (() => {
// As regras do vigia. Cada uma procura candidatos, mede um número e propõe estilos para a prévia.
// Princípio: poucas sugestões e certeiras. Na dúvida, não acusa.
const { algoAtras, caixa, contraste, fundoDe, hexa, misturar, pintados, seletorExato, temTexto, variacao, visivel } = m15;
const { luminancia, paraRgba } = m14;
const { tela } = m17;

const LIMITE_ELEMENTOS = 4000;
const IGNORADOS = 'svg *, script, style, noscript, template, [aria-hidden="true"], [aria-hidden="true"] *, [inert], [inert] *';
const TOLERANCIA = 4; // px de diferença que ninguém percebe

const numeros = new WeakMap();
let proximo = 0;
const numeroDe = (el) => numeros.get(el) ?? (numeros.set(el, ++proximo), proximo);
const importante = (els, regras) => `${els.map(seletorExato).join(',')}{${regras.map((r) => `${r}!important`).join(';')}}`;

function novoOlhar() {
  const elementos = [...document.body.querySelectorAll(`:not(${IGNORADOS})`)].slice(0, LIMITE_ELEMENTOS);
  let lista;
  return { elementos, fundos: new Map(), * pintados() { return (lista ||= yield* pintados(elementos)); } };
}

/* ---------- texto apagado ---------- */
function minimoDe(estilo) {
  const tamanho = parseFloat(estilo.fontSize);
  return tamanho >= 24 || (tamanho >= 18.66 && Number(estilo.fontWeight) >= 700) ? 3 : 4.5;
}
function leitura(el, fundos) { // contraste do texto, ou null se não der para medir
  const estilo = getComputedStyle(el);
  const fundo = fundoDe(el, fundos);
  if (!fundo || estilo.textShadow !== 'none' || estilo.webkitTextFillColor !== estilo.color || /icon|symbol|awesome/i.test(estilo.fontFamily)) return null;
  const cor = misturar(paraRgba(estilo.color), fundo.cor);
  return { cor, fundo, razao: contraste(cor, fundo.cor), minimo: minimoDe(estilo) };
}
const contrasteBaixo = {
  tipo: 'contraste',
  * procura(olhar) {
    const grupos = new Map();
    for (const el of olhar.elementos) {
      yield;
      if (!temTexto(el) || !visivel(el)) continue;
      const lido = leitura(el, olhar.fundos);
      if (!lido || lido.razao >= lido.minimo || el.closest(':disabled, [aria-disabled="true"]')) continue;
      if (algoAtras(el, lido.fundo.dono, yield* olhar.pintados())) continue;
      const chave = `${hexa(lido.cor)}|${hexa(lido.fundo.cor)}|${lido.minimo}`;
      if (!grupos.has(chave)) grupos.set(chave, { id: `contraste:${chave}`, els: [], cor: lido.cor, fundo: lido.fundo.cor, minimo: lido.minimo });
      grupos.get(chave).els.push(el);
    }
    return [...grupos.values()].sort((a, b) => b.els.length - a.els.length).slice(0, 4);
  },
  mede({ els }) {
    const fundos = new Map();
    return Math.min(...els.map((el) => leitura(el, fundos)?.razao ?? 0));
  },
  propostas({ els, cor, fundo, minimo }) {
    const alcanca = (extremo) => contraste([extremo, extremo, extremo], fundo) >= minimo + 0.05;
    const clara = luminancia(cor) > luminancia(fundo); // texto claro continua claro, se der
    const destino = alcanca(clara ? 255 : 0) === clara ? 255 : 0;
    let nova = cor;
    for (let k = 0; k <= 1 && contraste(nova, fundo) < minimo + 0.05; k += 0.02) nova = cor.slice(0, 3).map((v) => Math.round(v + (destino - v) * k));
    return [{ css: importante(els, [`color:${hexa(nova)}`]), chave: 'cor', valores: { cor: hexa(nova) }, clareia: destino === 255 }];
  },
  passa: (n, { minimo }) => n >= minimo,
};

/* ---------- título principal que não se destaca ---------- */
const tamanho = (el) => parseFloat(getComputedStyle(el).fontSize);
const maior = (els) => els.reduce((a, b) => (b && (!a || tamanho(b) > tamanho(a)) ? b : a), null);
const tituloFraco = {
  tipo: 'titulo',
  * procura(olhar) {
    const visiveis = (tag) => olhar.elementos.filter((el) => el.localName === tag && visivel(el) && el.textContent.trim());
    const h1 = maior(visiveis('h1'));
    const h2 = maior(visiveis('h2'));
    yield;
    if (!h1 || !h2 || tamanho(h1) >= tamanho(h2) + 2) return [];
    return [{ id: `titulo:${numeroDe(h1)}`, els: [h1], h2, outro: Math.round(tamanho(h2)) }];
  },
  mede: ({ els }) => tamanho(els[0]),
  propostas({ els, h2 }) {
    const fatores = tela().largura < 761 ? [1.3, 1.15] : [1.6, 1.35, 1.15];
    return fatores.map((fator) => {
      const valor = Math.round(Math.min(tamanho(h2) * fator, Math.max(tamanho(h2) * 1.25, 56))); // acima de 56 px, só o necessário
      return { css: importante(els, [`font-size:${valor}px`, 'line-height:1.1']), chave: 'tamanho', valores: { valor } };
    });
  },
  passa: (n, { els, outro }) => n >= outro + 2 && els[0].scrollWidth <= els[0].clientWidth + 1,
};

/* ---------- botões principais demais, lado a lado, na primeira tela ---------- */
const FORA = 'header, nav, footer, dialog, table, [role="tablist"], [role="toolbar"], [role="menu"], [role="dialog"], [aria-pressed], [aria-selected]';
const cheio = (el) => paraRgba(getComputedStyle(el).backgroundColor)[3] > 0.9;
const rotuloDe = (el) => (el.value || el.textContent).trim().toLowerCase();
const botoesDemais = {
  tipo: 'botoes',
  * procura(olhar) {
    const fortes = new Map(); // cor de fundo → botões
    for (const el of olhar.elementos) {
      yield;
      if (!el.matches('a[href], button, input[type="submit"], input[type="button"], [role="button"]')) continue;
      const r = caixa(el);
      if (r.width < 56 || r.height < 28 || r.top + scrollY >= tela().altura || !cheio(el) || !visivel(el) || el.matches(':disabled') || el.closest(FORA)) continue;
      const cor = paraRgba(getComputedStyle(el).backgroundColor);
      const atras = fundoDe(el.parentElement, olhar.fundos);
      if (!atras || contraste(cor, atras.cor) < 3 || algoAtras(el, atras.dono, yield* olhar.pintados())) continue;
      const chave = hexa(cor);
      if (!fortes.has(chave)) fortes.set(chave, []);
      fortes.get(chave).push({ el, cor, atras: atras.cor });
    }
    const achados = [];
    for (const lista of fortes.values()) {
      const vizinhos = new Map();
      for (const botao of lista) {
        const pai = botao.el.parentElement;
        const grupo = lista.filter((outro) => outro.el.parentElement === pai).length > 1 ? pai : pai.parentElement;
        vizinhos.set(grupo, [...(vizinhos.get(grupo) ?? []), botao]);
      }
      for (const [grupo, botoes] of vizinhos) {
        const rotulos = new Set(botoes.map(({ el }) => rotuloDe(el)));
        if (rotulos.size !== botoes.length || botoes.length < 2 || botoes.length > 4) continue; // repetidos ou muitos: é lista ou filtro
        const fica = botoes.find(({ el }) => el.type === 'submit' && el.form) ?? botoes[0];
        achados.push({ id: `botoes:${numeroDe(grupo)}`, els: botoes.map(({ el }) => el), grupo, fica: fica.el, cor: fica.cor, atras: fica.atras });
      }
    }
    return achados.slice(0, 2);
  },
  mede: ({ els }) => els.filter(cheio).length,
  propostas({ els, grupo, fica, cor, atras }) {
    const tinta = contraste(cor, atras) >= 4.5 ? hexa(cor) : getComputedStyle(grupo).color;
    const outros = els.filter((el) => el !== fica);
    return [{
      css: importante(outros, ['background-color:transparent', `color:${tinta}`, `box-shadow:inset 0 0 0 1.5px ${tinta}`]),
      chave: 'botao', valores: { nome: (fica.value || fica.textContent).trim().slice(0, 40) },
    }];
  },
  passa: (n) => n === 1,
};

/* ---------- cards da mesma linha ---------- */
const DESTAQUE = /featur|destaque|popular|highlight|active|selected|current|recommend|best|wide|tall|large|grande/i;

function pinta(el, fundos) {
  const estilo = getComputedStyle(el);
  if (estilo.boxShadow !== 'none' || (parseFloat(estilo.borderTopWidth) > 0 && paraRgba(estilo.borderTopColor)[3] > 0.05)) return true;
  if (estilo.backgroundImage !== 'none') return true;
  const cor = paraRgba(estilo.backgroundColor);
  if (cor[3] < 0.05) return false;
  const atras = fundoDe(el.parentElement, fundos);
  return !atras || contraste(misturar(cor, atras.cor), atras.cor) > 1.03;
}
function cartaoDe(filho, fundos) { // o próprio filho, ou o card dentro de uma coluna sem fundo
  let el = filho;
  for (let nivel = 0; nivel < 3; nivel++) {
    if (pinta(el, fundos)) return el;
    if (el.children.length !== 1 || temTexto(el)) return null;
    [el] = el.children;
  }
  return null;
}
function emLinhas(cards) {
  const linhas = [];
  for (const el of cards) {
    const r = caixa(el);
    const linha = linhas.at(-1);
    const antes = linha?.at(-1);
    if (antes && r.left >= antes.right - 1 && r.top < antes.bottom && r.bottom > antes.top) linha.push(r);
    else linhas.push([r]);
  }
  return linhas;
}
const vaos = (linha) => linha.slice(1).map((r, i) => r.left - linha[i].right);
const maiorVariacao = (linhas, valores) => Math.max(0, ...linhas.map((linha) => variacao(valores(linha))));

function* gruposDeCards(olhar) {
  if (olhar.cards) return olhar.cards;
  olhar.cards = [];
  for (const pai of olhar.elementos) {
    yield;
    if (pai.childElementCount < 2 || pai.matches('ul[role="menu"], nav, nav *, table, table *, select')) continue;
    const estilo = getComputedStyle(pai);
    if (estilo.columnCount !== 'auto' || estilo.direction === 'rtl') continue;
    const familias = new Map();
    for (const filho of pai.children) {
      const chave = `${filho.localName}.${filho.classList[0] ?? ''}`;
      familias.set(chave, [...(familias.get(chave) ?? []), filho]);
    }
    for (const familia of familias.values()) {
      if (familia.length < 2) continue;
      const itens = [];
      for (const filho of familia) {
        const e = getComputedStyle(filho);
        if (!visivel(filho) || DESTAQUE.test(filho.className) || e.transform !== 'none' || e.position === 'absolute' || e.position === 'fixed') continue;
        if (/span|^\d/.test(`${e.gridRowStart} ${e.gridRowEnd}`)) continue; // mosaico de propósito
        const card = cartaoDe(filho, olhar.fundos);
        const r = card && caixa(card);
        if (r && r.width >= 120 && r.height >= 60) itens.push({ filho, card, largura: r.width });
      }
      const meio = itens.map((i) => i.largura).sort((a, b) => a - b)[itens.length >> 1];
      const parecidos = itens.filter((i) => Math.abs(i.largura - meio) <= meio * 0.1);
      if (parecidos.length < 2 || parecidos.length !== familia.length) continue; // se algum card é diferente, a variação pode ser proposital
      olhar.cards.push({ pai, filhos: parecidos.map((i) => i.filho), els: parecidos.map((i) => i.card), display: estilo.display });
    }
  }
  return olhar.cards;
}
const flexivel = (display) => /flex|grid/.test(display);

const alturasDiferentes = {
  tipo: 'alturas',
  * procura(olhar) {
    const grupos = yield* gruposDeCards(olhar);
    return grupos.filter(({ els }) => emLinhas(els).some((linha) => {
      const alturas = linha.map((r) => r.height);
      return variacao(alturas) > TOLERANCIA && Math.max(...alturas) / Math.min(...alturas) < 2.2;
    })).slice(0, 2).map((grupo) => ({ ...grupo, id: `alturas:${numeroDe(grupo.pai)}` }));
  },
  mede: ({ els }) => maiorVariacao(emLinhas(els), (linha) => linha.map((r) => r.height)),
  propostas({ pai, filhos, els, display }) {
    const alta = Math.ceil(Math.max(...els.map((el) => caixa(el).height)));
    const dentro = els.filter((el, i) => el !== filhos[i]);
    const minima = { css: importante(els, ['box-sizing:border-box', `min-height:${alta}px`]), chave: 'minima', valores: { valor: alta } };
    if (!flexivel(display)) return [minima];
    return [{
      css: importante([pai], ['align-items:stretch']) + importante(filhos, ['align-self:stretch', 'height:auto'])
        + (dentro.length ? importante(dentro, ['box-sizing:border-box', 'height:100%']) : ''),
      chave: 'esticar', valores: {},
    }, minima];
  },
  passa: (n) => n <= TOLERANCIA,
};

const ESCALA = [4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96];
const espacosDiferentes = {
  tipo: 'espacos',
  * procura(olhar) {
    const grupos = yield* gruposDeCards(olhar);
    const achados = [];
    for (const grupo of grupos) {
      const linhas = emLinhas(grupo.els).filter((linha) => linha.length > 2);
      const todos = linhas.flatMap(vaos);
      if (maiorVariacao(linhas, vaos) <= TOLERANCIA || Math.max(...todos) > 96) continue;
      const media = todos.reduce((a, b) => a + b, 0) / todos.length;
      const valor = ESCALA.reduce((a, b) => (Math.abs(b - media) < Math.abs(a - media) ? b : a));
      achados.push({ ...grupo, id: `espacos:${numeroDe(grupo.pai)}`, valor });
    }
    return achados.slice(0, 2);
  },
  mede: ({ els }) => maiorVariacao(emLinhas(els), vaos),
  propostas: ({ pai, filhos, display, valor }) => (flexivel(display) ? [{
    css: importante([pai], [`column-gap:${valor}px`]) + importante(filhos, ['margin-left:0', 'margin-right:0']),
    chave: 'espaco', valores: { valor },
  }] : []),
  passa: (n, { els, valor }) => n <= 1 && emLinhas(els).flatMap(vaos).every((vao) => Math.abs(vao - valor) <= 2),
};

/* ---------- imagem quebrada: sem prévia, porque falta o arquivo ---------- */
const conferidas = new WeakMap(); // img → [endereço, quebrada?]
const imagemQuebrada = {
  tipo: 'imagem',
  * procura(olhar) {
    const els = [];
    for (const img of olhar.elementos) {
      if (img.localName !== 'img' || !img.getAttribute('src') || !img.complete || img.naturalWidth > 0) continue;
      yield;
      if (!img.checkVisibility()) continue;
      const [endereco, quebrada] = conferidas.get(img) ?? [];
      if (endereco !== img.currentSrc) { // decode() confirma: há SVG sem tamanho que parece quebrado
        const atual = img.currentSrc;
        const anota = (valor) => { conferidas.set(img, [atual, valor]); olhar.repetir?.(); };
        conferidas.set(img, [atual, false]);
        img.decode().then(() => anota(false), () => anota(true));
      } else if (quebrada) els.push(img);
    }
    return els.length ? [{ id: 'imagem', els }] : [];
  },
  mede: ({ els }) => els.length,
  propostas: () => [],
  passa: () => false,
};

/* ---------- conteúdo que passa da largura da tela ---------- */
const larguraUtil = () => document.documentElement.clientWidth;
const sobra = () => document.documentElement.scrollWidth - larguraUtil();
const corta = (el) => /hidden|clip|auto|scroll/.test(getComputedStyle(el).overflowX);
const MIDIA = 'img, video, iframe, canvas, embed, object';
const passaDaTela = {
  tipo: 'largura',
  * procura(olhar) {
    const raiz = document.documentElement;
    if (sobra() <= 1 || getComputedStyle(raiz).direction === 'rtl' || [raiz, document.body].some((el) => /hidden|clip/.test(getComputedStyle(el).overflowX))) return [];
    const limite = larguraUtil() + 1 - scrollX;
    const els = [];
    const guardados = new Map(); // elemento → algum ancestral já corta ou rola a sobra?
    const guardado = (el) => {
      if (!el || el === document.body) return false;
      if (!guardados.has(el)) guardados.set(el, corta(el) || guardado(el.parentElement));
      return guardados.get(el);
    };
    for (const el of olhar.elementos) {
      yield;
      const r = caixa(el);
      const palavra = r.right <= limite && temTexto(el) && el.scrollWidth > el.clientWidth + 1 && r.left + el.scrollWidth > limite && !corta(el);
      if (r.right <= limite && !palavra) continue;
      // o culpado é quem sai da tela primeiro: o pai dele ainda cabe
      if (!palavra && el.parentElement !== document.body && caixa(el.parentElement).right > limite) continue;
      if (!visivel(el) || getComputedStyle(el).position === 'fixed' || guardado(el.parentElement)) continue;
      els.push(el);
    }
    if (!els.length) return [];
    const culpados = els.slice(0, 8);
    return [{ id: 'largura', els: culpados, filhos: culpados.map((el) => el.parentElement).filter((pai) => pai !== document.body && flexivel(getComputedStyle(pai).display)) }];
  },
  mede: () => Math.max(0, sobra()),
  propostas({ els, filhos: filas }) { // filas: quem segura os itens que saíram da tela
    const midia = els.filter((el) => el.matches(MIDIA));
    const rola = els.filter((el) => el.matches('table, pre'));
    const caixas = els.filter((el) => !midia.includes(el) && !rola.includes(el));
    const resto = (midia.length ? importante(midia, ['max-width:100%', 'height:auto']) : '')
      + (caixas.length ? importante(caixas, ['max-width:100%', 'min-width:0', 'box-sizing:border-box', 'overflow-wrap:anywhere']) : '');
    const tabelas = rola.filter((el) => el.localName === 'table'); // largura fixa: antes de rolar, tenta caber
    const base = resto + (rola.length ? importante(rola, ['display:block', 'max-width:100%', 'overflow-x:auto']) : '');
    const comDisplay = (tipo) => [...new Set([...caixas, ...filas])].filter((el) => getComputedStyle(el).display.includes(tipo));
    const [flex, grid] = [comDisplay('flex'), comDisplay('grid')];
    return [
      tabelas.length && tabelas.length === rola.length && { css: resto + importante(tabelas, ['width:100%', 'min-width:0']), chave: 'caber', valores: {} },
      { css: base, chave: rola.length && rola.length === els.length ? 'rolar' : 'caber', valores: {} },
      flex.length && { css: base + importante(flex, ['flex-wrap:wrap']), chave: 'quebrar', valores: {} },
      grid.length && { css: base + importante(grid, ['grid-template-columns:minmax(0,1fr)']), chave: 'coluna', valores: {} },
    ].filter(Boolean);
  },
  passa: (n) => n <= 1,
};

/* ---------- alvo pequeno para o dedo, só em tela de celular ---------- */
const MINIMO_TOQUE = 24; // abaixo disso reprova na WCAG 2.2
const BOM_TOQUE = 44;
const lado = (el) => Math.min(caixa(el).width, caixa(el).height);
const cresceEscondido = (el) => ['::before', '::after'].some((parte) => { // área de toque aumentada por pseudo-elemento
  const estilo = getComputedStyle(el, parte);
  return estilo.content !== 'none' && estilo.position === 'absolute';
});
function noMeioDoTexto(el) {
  if (!getComputedStyle(el).display.startsWith('inline')) return false;
  const bloco = el.parentElement.closest('p, li, dd, td, blockquote, figcaption, span, em, strong') ?? el.parentElement;
  const links = [...bloco.querySelectorAll('a')].reduce((soma, a) => soma + a.textContent.trim().length, 0);
  return bloco.textContent.trim().length - links > 12;
}
const alvoPequeno = {
  tipo: 'toque',
  * procura(olhar) {
    if (tela().largura > 768) return [];
    const alvos = [];
    for (const el of olhar.elementos) {
      yield;
      if (el.matches('a[href], button, summary, select, [role="button"], input:not([type="hidden"])') && visivel(el) && !el.matches(':disabled')) alvos.push(el);
    }
    const els = [];
    for (const el of alvos) {
      yield;
      if (lado(el) >= MINIMO_TOQUE || el.labels?.length || el.closest('label') || cresceEscondido(el) || noMeioDoTexto(el)) continue;
      if (el.localName === 'a') { // link solto só incomoda com outro alvo colado: a margem vazia em volta também aceita o dedo
        const r = caixa(el);
        const [x, y] = [r.left + r.width / 2, r.top + r.height / 2];
        const colado = alvos.some((outro) => {
          if (outro === el || el.contains(outro) || outro.contains(el)) return false;
          const o = caixa(outro);
          return Math.hypot(Math.max(o.left - x, 0, x - o.right), Math.max(o.top - y, 0, y - o.bottom)) < MINIMO_TOQUE / 2;
        });
        if (!colado) continue;
      }
      els.push(el);
    }
    return els.length ? [{ id: 'toque', els: els.slice(0, 40) }] : [];
  },
  mede: ({ els }) => Math.min(...els.map(lado)),
  propostas({ els }) {
    const tamanhos = [`min-width:${BOM_TOQUE}px`, `min-height:${BOM_TOQUE}px`];
    const links = els.filter((el) => el.localName === 'a' || el.localName === 'summary');
    const outros = els.filter((el) => !links.includes(el));
    return [{
      css: (links.length ? importante(links, ['display:inline-flex', 'align-items:center', ...tamanhos]) : '') + (outros.length ? importante(outros, tamanhos) : ''),
      chave: 'toque', valores: {},
    }];
  },
  passa: (n) => n >= BOM_TOQUE - 0.5,
};

const REGRAS = [passaDaTela, contrasteBaixo, tituloFraco, botoesDemais, alvoPequeno, alturasDiferentes, espacosDiferentes, imagemQuebrada];

// Tudo em que a prévia mexe.
const alvosDe = ({ els, filhos = [], pai }) => [...new Set([...els, ...filhos, ...(pai ? [pai] : [])])];

// Retângulos do que a melhoria aponta, para contornar na tela.
function areasDe({ tipo, els }) {
  if (tipo === 'espacos') {
    return emLinhas(els).flatMap((linha) => linha.slice(1).map((r, i) => {
      const antes = linha[i];
      return new DOMRect(antes.right, Math.min(antes.top, r.top), r.left - antes.right, Math.max(antes.bottom, r.bottom) - Math.min(antes.top, r.top));
    }));
  }
  if (tipo !== 'contraste' && tipo !== 'titulo') return els.map(caixa);
  return els.map((el) => {
    const trecho = document.createRange();
    trecho.selectNodeContents(el);
    return trecho.getBoundingClientRect();
  });
}
return { novoOlhar, cartaoDe, emLinhas, vaos, REGRAS, alvosDe, areasDe };
})();

// src/melhorias.js
const m19 = (() => {
// A lista de melhorias, quais estão em prévia e qual está em foco no painel.
const { definirAvisos } = m13;
const { esquece, mostra } = m16;
const { seletorLimpo } = m15;
const { gravar, preferencias } = m1;
const { alvosDe } = m18;

let lista = [];
let foco = null;
let olhou = false; // já terminou de olhar a página pelo menos uma vez?
const ligadas = new Set();
const ouvintes = new Set();

const avisa = () => ouvintes.forEach((ouvinte) => ouvinte());
const folhas = () => lista.filter(({ id }) => ligadas.has(id)).map(({ folha }) => folha);

const aoMudarMelhorias = (ouvinte) => ouvintes.add(ouvinte);
const melhorias = () => ({ lista, olhou, foco: lista.find(({ id }) => id === foco) ?? lista[0] ?? null });
const emPrevia = ({ id }) => ligadas.has(id);
const escolhidas = () => lista.filter(emPrevia);
const comPrevia = () => lista.filter(({ folha }) => folha);

function definirMelhorias(nova, terminou = true) {
  const antigas = lista;
  lista = nova;
  olhou = terminou;
  for (const id of ligadas) if (!lista.some((m) => m.id === id && m.folha)) ligadas.delete(id);
  mostra(folhas());
  for (const { folha } of antigas) if (folha && !lista.some((m) => m.folha === folha)) esquece(folha);
  definirAvisos(lista.length);
  avisa();
}
function focar(melhoria) {
  foco = melhoria.id;
  avisa();
}
function alternar(melhoria) {
  const { id } = melhoria;
  if (!ligadas.delete(id)) ligadas.add(id);
  foco = id;
  mostra(folhas(), alvosDe(melhoria));
  avisa();
}
function tirarTudo() {
  const alvos = escolhidas().flatMap(alvosDe);
  ligadas.clear();
  mostra([], alvos);
  avisa();
}

/* ---------- ignorados: guardados no navegador, por página ---------- */
const GUARDA = 200;
const daqui = () => `${location.pathname} `;
const chaveDe = ({ tipo, els, pai }) => `${daqui()}${tipo} ${seletorLimpo(pai ?? els[0])}`;

const ignorados = () => preferencias().ignorados.filter((chave) => chave.startsWith(daqui()));
const ignorada = (melhoria) => ignorados().length > 0 && ignorados().includes(chaveDe(melhoria));
function ignorar(melhoria) {
  const posicao = lista.indexOf(melhoria);
  gravar({ ignorados: [...preferencias().ignorados, chaveDe(melhoria)].slice(-GUARDA) });
  foco = (lista[posicao + 1] ?? lista[posicao - 1])?.id ?? null;
  definirMelhorias(lista.filter((m) => m !== melhoria));
}
function lembrarIgnorados() { // só os desta página
  gravar({ ignorados: preferencias().ignorados.filter((chave) => !chave.startsWith(daqui())) });
  avisa();
}
return { aoMudarMelhorias, melhorias, emPrevia, escolhidas, comPrevia, definirMelhorias, focar, alternar, tirarTudo, ignorados, ignorada, ignorar, lembrarIgnorados };
})();

// src/botao-flutuante.js
const m20 = (() => {
// Botão no canto: círculo discreto que abre em pílula. A luz do aro só acende quando há algo a mostrar.
const { criaAnel } = m11;
const { cria } = m10;
const { criaOlho } = m12;
const { aoMudarEstado, estado } = m13;
const { aoMudarMelhorias, emPrevia, melhorias } = m19;
const { gravar, preferencias } = m1;
const { aoMudarIdioma, t } = m8;
const { tela } = m17;

const LIMITE_ARRASTO = 6; // px antes de o clique virar arrasto
const VELOCIDADE = { mouse: 95, raioX: 38, avisoNovo: 420 }; // graus por segundo

function criaBotao({ aoClicar, aoTrocarCanto }) {
  const calmo = matchMedia('(prefers-reduced-motion: reduce)');
  const luz = () => cria('i', { class: 'giro' });
  const anel = criaAnel();
  const { svg, iris } = criaOlho();
  const rotulo = cria('span', { class: 'rotulo' });
  const numero = cria('b');
  const botao = cria('button', { class: 'botao', type: 'button', 'aria-haspopup': 'dialog', 'aria-expanded': 'false' },
    cria('span', { class: 'base' }),
    cria('span', { class: 'halo' }, luz()),
    cria('span', { class: 'pilula' }, rotulo),
    cria('span', { class: 'capa' }),
    anel.svg,
    cria('span', { class: 'aro' }, luz()),
    svg,
    cria('span', { class: 'selo', 'aria-hidden': 'true' }, numero));
  const luzes = botao.querySelectorAll('.giro');

  /* --- a luz: tem inércia, persegue uma velocidade-alvo e o laço se desliga quando ela para --- */
  let angulo = -28;
  let velocidade = 0;
  let quadroLuz = 0;
  let mouseEmCima = false;

  const aceso = () => estado().modo === 'raio-x' || (estado().modo === 'monitorando' && estado().avisos > 0);

  function velocidadeAlvo() {
    if (!aceso() || calmo.matches) return 0;
    if (mouseEmCima) return VELOCIDADE.mouse;
    return estado().modo === 'raio-x' ? VELOCIDADE.raioX : 0;
  }

  function desenhaLuz() {
    for (const no of luzes) no.style.transform = `rotate(${angulo}deg)`;
  }

  function acordaLuz() {
    if (quadroLuz || (velocidade === 0 && velocidadeAlvo() === 0)) return;
    let antes = performance.now();
    const passo = (agora) => {
      const dt = Math.min((agora - antes) / 1000, 0.05);
      antes = agora;
      const alvo = velocidadeAlvo();
      velocidade += (alvo - velocidade) * (1 - Math.exp(-dt * 1.15));
      angulo += velocidade * dt;
      desenhaLuz();
      if (alvo === 0 && velocidade < 1.5) {
        velocidade = 0;
        quadroLuz = 0;
      } else {
        quadroLuz = requestAnimationFrame(passo);
      }
    };
    quadroLuz = requestAnimationFrame(passo);
  }

  function chamaAtencao() {
    if (calmo.matches) return;
    velocidade = VELOCIDADE.avisoNovo;
    acordaLuz();
    botao.classList.add('pisca');
    setTimeout(() => botao.classList.remove('pisca'), 120);
  }

  /* --- o olhar: acompanha o cursor, no máximo uma vez por quadro, e só com o plugin ligado --- */
  let quadroOlhar = 0;

  function acompanha(evento) {
    if (quadroOlhar || calmo.matches) return;
    const { clientX, clientY } = evento;
    quadroOlhar = requestAnimationFrame(() => {
      quadroOlhar = 0;
      const caixa = botao.getBoundingClientRect();
      const dx = clientX - caixa.left - caixa.width / 2;
      const dy = clientY - caixa.top - caixa.height / 2;
      const distancia = Math.hypot(dx, dy) || 1;
      const forca = Math.min(distancia / 160, 1) / distancia;
      iris.style.transform = `translate(${dx * forca * 4.2}px, ${dy * forca * 2.3}px)`;
    });
  }

  function ligaOlhar(ligado) {
    if (ligado) {
      addEventListener('pointermove', acompanha, { passive: true, capture: true });
    } else {
      removeEventListener('pointermove', acompanha, { capture: true });
      iris.style.transform = '';
    }
  }

  /* --- arrastar para outro canto --- */
  let arrasto = null;
  let ignorarClique = false;

  botao.addEventListener('pointerdown', (evento) => {
    ignorarClique = false;
    if (evento.button !== 0) return;
    arrasto = { x: evento.clientX, y: evento.clientY, movendo: false };
    botao.setPointerCapture(evento.pointerId); // já aqui: num gesto rápido o cursor sai do botão antes do primeiro movimento
  });
  botao.addEventListener('pointermove', (evento) => {
    if (!arrasto) return;
    const dx = evento.clientX - arrasto.x;
    const dy = evento.clientY - arrasto.y;
    if (!arrasto.movendo) {
      if (Math.hypot(dx, dy) < LIMITE_ARRASTO) return;
      arrasto.movendo = true;
      botao.toggleAttribute('data-arrastando', true);
    }
    botao.style.translate = `${dx}px ${dy}px`;
  });
  function solta(evento, valeu) {
    const moveu = arrasto?.movendo;
    arrasto = null;
    if (!moveu) return;
    ignorarClique = true;
    const antes = botao.getBoundingClientRect();
    botao.style.translate = '';
    botao.toggleAttribute('data-arrastando', false);
    if (valeu) {
      const { e, c, d, b } = tela();
      const vertical = evento.clientY < (c + b) / 2 ? 'superior' : 'inferior';
      const horizontal = evento.clientX < (e + d) / 2 ? 'esquerdo' : 'direito';
      trocaCanto(`${vertical}-${horizontal}`);
    }
    deslizaDesde(antes);
  }
  botao.addEventListener('pointerup', (evento) => solta(evento, true));
  botao.addEventListener('pointercancel', (evento) => solta(evento, false));

  function trocaCanto(canto) {
    gravar({ cantoBotao: canto });
    aoTrocarCanto();
  }

  function deslizaDesde(antes) {
    if (calmo.matches) return;
    const depois = botao.getBoundingClientRect();
    botao.animate(
      [{ translate: `${antes.left - depois.left}px ${antes.top - depois.top}px` }, { translate: '0 0' }],
      { duration: 320, easing: 'cubic-bezier(.22, 1, .36, 1)' },
    );
  }

  /* --- mouse, foco e clique --- */
  const entra = () => { mouseEmCima = true; acordaLuz(); };
  const sai = () => { mouseEmCima = false; };
  botao.addEventListener('pointerenter', entra);
  botao.addEventListener('pointerleave', sai);
  botao.addEventListener('focus', entra);
  botao.addEventListener('blur', sai);
  botao.addEventListener('click', () => {
    if (ignorarClique) ignorarClique = false;
    else aoClicar();
  });

  function pinta() {
    const { modo, avisos } = estado();
    const comAvisos = modo === 'monitorando' && avisos > 0;
    const situacao = comAvisos
      ? t(avisos === 1 ? 'botao.avisos.um' : 'botao.avisos.varios', { n: avisos })
      : t(`modo.${modo}`);
    botao.dataset.estado = comAvisos ? 'avisos' : modo;
    anel.pinta(melhorias().lista.map((m) => ({ ligado: emPrevia(m), vazio: !m.folha })));
    rotulo.textContent = situacao;
    numero.textContent = avisos > 9 ? '9+' : avisos;
    botao.setAttribute('aria-label', t('botao.nome', { situacao }));
  }

  aoMudarIdioma(pinta);
  aoMudarMelhorias(pinta);
  aoMudarEstado((agora, antes) => {
    pinta();
    if (agora.modo !== antes.modo) ligaOlhar(agora.modo !== 'desligado');
    const avisoNovo = agora.modo === 'monitorando' && agora.avisos > antes.avisos;
    if (avisoNovo || (agora.modo === 'raio-x' && antes.modo !== 'raio-x')) chamaAtencao();
    else acordaLuz();
  });
  desenhaLuz();
  pinta();

  return {
    elemento: botao,
    centro() {
      const caixa = botao.getBoundingClientRect();
      return [caixa.left + caixa.width / 2, caixa.top + caixa.height / 2];
    },
    // Move para o canto salvo nas preferências, deslizando a partir de onde estava.
    moverPara(canto) {
      if (canto === preferencias().cantoBotao) return;
      const antes = botao.getBoundingClientRect();
      trocaCanto(canto);
      deslizaDesde(antes);
    },
  };
}
return { criaBotao };
})();

// src/destaque.js
const m21 = (() => {
// Contorno passageiro sobre a página, para mostrar onde está a melhoria.
const { cria } = m10;
const { areasDe } = m18;
const { tela } = m17;

const DURACAO = 1800;
const MAXIMO = 12;

function criaDestaque() {
  const camada = cria('div', { class: 'marcas', 'aria-hidden': 'true' });
  let quadro = 0;

  function some() {
    cancelAnimationFrame(quadro);
    quadro = 0;
    camada.replaceChildren();
  }

  function mostra(melhoria, rolar = false) {
    some();
    const areas = () => areasDe(melhoria).filter((r) => r.width > 0 && r.height > 0).slice(0, MAXIMO);
    const alvo = melhoria.els.find((el) => el.isConnected);
    if (!alvo) return;
    const { top, bottom } = areas()[0] ?? alvo.getBoundingClientRect();
    const { c, b } = tela();
    if (rolar && (top < c + 60 || Math.min(bottom, top + 240) > b - 60)) {
      const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
      alvo.scrollIntoView({ block: 'center', inline: 'nearest', behavior: calmo ? 'instant' : 'smooth' });
    }
    const folga = melhoria.tipo === 'espacos' ? 0 : 6;
    const fim = performance.now() + DURACAO;
    const segue = (agora) => { // acompanha a rolagem só enquanto está visível
      if (agora > fim) return some();
      const lista = areas();
      while (camada.childElementCount < lista.length) camada.append(cria('i', { class: melhoria.tipo === 'espacos' ? 'vao' : null }));
      [...camada.children].forEach((marca, i) => {
        const r = lista[i];
        marca.hidden = !r;
        if (!r) return;
        marca.style.transform = `translate(${r.left - folga}px, ${r.top - folga}px)`;
        marca.style.width = `${r.width + folga * 2}px`;
        marca.style.height = `${r.height + folga * 2}px`;
      });
      quadro = requestAnimationFrame(segue);
    };
    quadro = requestAnimationFrame(segue);
  }
  return { elemento: camada, mostra, some };
}
return { criaDestaque };
})();

// src/estilos.js
const m22 = (() => {
// CSS do plugin. Só existe dentro do Shadow DOM. Mundo: painel de instrumento claro (ver DESIGN.md).
// Medidas em px ou em (nunca rem): o tamanho de fonte do projeto não pode mexer no plugin.
const ESTILOS = `
/* Entre dois !important, o de dentro do Shadow DOM vence: nenhuma regra da página alcança o plugin. */
:host { all: initial !important; position: fixed !important; top: 0 !important; left: 0 !important; width: 0 !important; height: 0 !important; display: block !important; z-index: 2147483647 !important; }

*, *::before, *::after { box-sizing: border-box; margin: 0; }
[hidden] { display: none !important; }

.raiz {
  --oc-margem: 20px; --oc-lente: 48px; --oc-curva: cubic-bezier(.22, 1, .36, 1);
  font: 500 14px/1.35 "Avenir Next", ui-sans-serif, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
  color: var(--oc-tinta); -webkit-font-smoothing: antialiased; text-align: start; font-variant-numeric: tabular-nums;
}
.raiz[data-tom="claro"] {
  color-scheme: light;
  --oc-painel: #c3d6da; --oc-trilho: #e1ebed; --oc-controle: #fff; --oc-base: #f1f1f0; --oc-tinta: #1c1d1e; --oc-tinta-2: #37464b;
  --oc-linha: #a5bdc2; --oc-contorno: #4d6167; --oc-ativo: #1c1d1e; --oc-ativo-texto: #fff; --oc-gomo: #e9f1f2; --oc-escala: #7d9298;
  --oc-lente-gomo: #c3c7c8; --oc-anel-previa: #d9d400; --oc-luz-1: #6a6ae6; --oc-luz-2: #5aa3b5; --oc-halo: .35; --oc-previa: #fcfa76; --oc-previa-texto: #1c1d1e; --oc-inerte: #dcdddd; --oc-inerte-texto: #55595c;
  --oc-sombra: 0 2px 6px rgba(28, 29, 30, .1), 0 20px 48px -12px rgba(28, 29, 30, .3); --oc-lente-sombra: 0 1px 3px rgba(28, 29, 30, .16), 0 8px 20px -6px rgba(28, 29, 30, .3);
}
.raiz[data-tom="escuro"] {
  color-scheme: dark;
  --oc-painel: #22343a; --oc-trilho: #30464d; --oc-controle: #3b545c; --oc-base: #16242a; --oc-tinta: #f0f4f4; --oc-tinta-2: #bccbcf;
  --oc-linha: #3b5057; --oc-contorno: #93a9af; --oc-ativo: #f0f4f4; --oc-ativo-texto: #1c1d1e; --oc-gomo: #4a636b; --oc-escala: #6f878e;
  --oc-lente-gomo: #4a636b; --oc-anel-previa: #fcfa76; --oc-luz-1: #b4b4ff; --oc-luz-2: #a5dbe8; --oc-halo: .5; --oc-previa: #fcfa76; --oc-previa-texto: #1c1d1e; --oc-inerte: #2c4048; --oc-inerte-texto: #9fb1b6;
  --oc-sombra: inset 0 0 0 1px rgba(255, 255, 255, .12), 0 20px 48px -12px rgba(0, 0, 0, .7); --oc-lente-sombra: 0 0 0 1px rgba(255, 255, 255, .16), 0 6px 16px rgba(0, 0, 0, .5);
}
button, input { font: inherit; color: inherit; }
button { cursor: pointer; -webkit-tap-highlight-color: transparent; }
:focus-visible { outline: 2px solid var(--oc-tinta); outline-offset: 2px; }

/* ---------- olho ---------- */
.olho { display: block; overflow: visible; }
.contorno, .pupila-luz { fill: var(--oc-tinta); }
.pupila-fundo { fill: var(--oc-base); }
.palpebra { transform-origin: 12px 12px; transition: transform .22s var(--oc-curva); }
.iris { transition: transform .12s ease-out; }
.pupila { transform-origin: 12px 12px; transition: transform .26s var(--oc-curva), opacity .12s ease-out; }

/* ---------- botão flutuante: medidas em em, 1em = diâmetro ---------- */
.botao {
  position: fixed; display: block; width: 1em; height: 1em; padding: 0; border: 0; border-radius: 1em;
  background: none; font-size: var(--oc-lente); line-height: 1; isolation: isolate; touch-action: none; user-select: none;
  transition: opacity .26s ease-out, scale .26s var(--oc-curva);
}
.raiz[data-canto^="superior"] .botao { top: calc(var(--oc-c, 0px) + var(--oc-margem) + env(safe-area-inset-top, 0px)); }
.raiz[data-canto^="inferior"] .botao { bottom: calc(var(--oc-b, 0px) + var(--oc-margem) + env(safe-area-inset-bottom, 0px)); }
.raiz[data-canto$="direito"] .botao { right: calc(var(--oc-d, 0px) + var(--oc-margem) + env(safe-area-inset-right, 0px)); }
.raiz[data-canto$="esquerdo"] .botao { left: calc(var(--oc-e, 0px) + var(--oc-margem) + env(safe-area-inset-left, 0px)); }
.botao > * { position: absolute; pointer-events: none; }
.base { inset: 0; border-radius: 50%; box-shadow: var(--oc-lente-sombra); z-index: -2; }

/* pílula: largura fixa revelada por clip-path */
.pilula {
  top: 0; height: 1em; display: flex; align-items: center; white-space: nowrap; border-radius: 1em; background: var(--oc-base);
  box-shadow: var(--oc-lente-sombra); transition: clip-path .42s var(--oc-curva);
}
.raiz[data-canto$="direito"] .pilula { right: 0; padding: 0 1.12em 0 .42em; clip-path: inset(0 0 0 calc(100% - 1em) round 1em); }
.raiz[data-canto$="esquerdo"] .pilula { left: 0; padding: 0 .42em 0 1.12em; clip-path: inset(0 calc(100% - 1em) 0 0 round 1em); }
.rotulo { font-size: .3125em; font-weight: 600; color: var(--oc-tinta); font-variant-numeric: tabular-nums; opacity: 0; transition: opacity .18s ease-out; }
.capa { inset: 0; border-radius: 50%; background: var(--oc-base); transition: opacity .18s ease-out; }

/* anel de gomos, e a luz que corre por ele: gira por transform, sem repintar */
.anel { display: block; width: 100%; height: 100%; overflow: visible; }
.gomo { fill: none; stroke: var(--oc-gomo); stroke-width: 19; stroke-linecap: round; }
.gomo.vazio { stroke-dasharray: 3 7; stroke-linecap: butt; }
.gomo.ligado { stroke: var(--oc-previa); }
.escala { fill: none; stroke: var(--oc-escala); stroke-width: 1.4; }
.botao .anel { inset: 0; }
.botao .gomo { stroke-width: 14; }
.botao .gomo:not(.ligado) { stroke: var(--oc-lente-gomo); }
.botao .gomo.ligado { stroke: var(--oc-anel-previa); }
.giro { position: absolute; inset: 0; border-radius: 50%; background: conic-gradient(transparent 20deg, var(--oc-luz-2) 90deg, var(--oc-luz-1) 128deg, transparent 134deg, transparent 200deg, var(--oc-luz-2) 262deg, var(--oc-luz-1) 292deg, transparent 298deg); }
.aro { inset: 0; border-radius: 50%; overflow: hidden;
  -webkit-mask: radial-gradient(closest-side, transparent 77%, #000 78.5%, #000 87.5%, transparent 89%);
  mask: radial-gradient(closest-side, transparent 77%, #000 78.5%, #000 87.5%, transparent 89%); }
.halo { inset: -.04em; z-index: -1; filter: blur(.12em); }
.aro .giro, .halo { transition: opacity .42s ease-out; }
.botao .olho { inset: .25em; width: .5em; height: .5em; }

/* contador: parado, nunca pisca */
.selo { top: -.05em; right: -.05em; min-width: .42em; height: .42em; padding: 0 .08em; display: grid; place-items: center;
  border-radius: 1em; background: var(--oc-ativo); color: var(--oc-ativo-texto); transform: scale(0); transition: transform .26s var(--oc-curva); }
.selo b { font-size: .27em; font-weight: 600; font-variant-numeric: tabular-nums; }

/* estados */
.botao[data-estado="desligado"] { opacity: .55; scale: .62; }
.botao[data-estado="desligado"] .palpebra { transform: scaleY(.07); }
.botao[data-estado="desligado"] .pupila { opacity: 0; }
.botao[data-estado="monitorando"] { opacity: .8; }
.botao:is([data-estado="desligado"], [data-estado="monitorando"]) :is(.halo, .aro .giro) { opacity: 0; }
.botao[data-estado="avisos"] .halo { opacity: var(--oc-halo); }
.botao[data-estado="avisos"] .selo { transform: scale(1); }
.botao[data-estado="raio-x"] .halo { opacity: calc(var(--oc-halo) + .25); }
.botao[data-estado="raio-x"] .pupila { transform: scale(1.12); }
.botao.pisca .palpebra { transform: scaleY(.07); transition-duration: .09s; }
.botao:active .olho { scale: .97; }
.botao[aria-expanded="true"] { opacity: 1; scale: 1; }

/* aberto em pílula: mouse em cima ou foco pelo teclado */
.botao:focus-visible { opacity: 1; scale: 1; }
.botao:focus-visible .pilula { clip-path: inset(0 0 0 0 round 1em); }
.botao:focus-visible .rotulo { opacity: 1; }
.botao:focus-visible :is(.capa, .selo) { opacity: 0; }
@media (hover: hover) {
  .botao:hover { opacity: 1; scale: 1; }
  .botao:hover:not([data-arrastando]) .pilula { clip-path: inset(0 0 0 0 round 1em); pointer-events: auto; }
  .botao:hover:not([data-arrastando]) .rotulo { opacity: 1; transition-delay: .1s; }
  .botao:hover:not([data-arrastando]) :is(.capa, .selo) { opacity: 0; }
}
.botao[data-arrastando] { opacity: 1; scale: 1; cursor: grabbing; transition: none; }

/* ---------- painel: Medidor. Compacto, para não tomar a tela de quem usa ---------- */
.painel {
  position: fixed; display: flex; flex-direction: column; gap: 8px; width: min(288px, calc(100vw - 24px)); padding: 12px;
  max-height: calc(100vh - var(--oc-margem) - var(--oc-lente) - 24px); overflow: hidden auto; overscroll-behavior: contain; scrollbar-width: thin;
  border-radius: 28px; background: var(--oc-painel); box-shadow: var(--oc-sombra);
}
.painel:focus { outline: none; }
.painel > * { flex: none; }
.raiz[data-canto^="superior"] .painel { top: calc(var(--oc-c, 0px) + var(--oc-margem) + var(--oc-lente) + 12px + env(safe-area-inset-top, 0px)); }
.raiz[data-canto^="inferior"] .painel { bottom: calc(var(--oc-b, 0px) + var(--oc-margem) + var(--oc-lente) + 12px + env(safe-area-inset-bottom, 0px)); }
.raiz[data-canto$="direito"] .painel { right: calc(var(--oc-d, 0px) + max(12px, min(var(--oc-margem), 100vw - 308px))); }
.raiz[data-canto$="esquerdo"] .painel { left: calc(var(--oc-e, 0px) + max(12px, min(var(--oc-margem), 100vw - 308px))); }
@media (prefers-reduced-motion: no-preference) {
  .painel { animation: oc-entra .26s var(--oc-curva); }
  @keyframes oc-entra { from { opacity: 0; transform: translateY(12px); } }
}

header { display: flex; align-items: center; }
.modos { display: flex; margin-right: auto; border-radius: 22px; background: var(--oc-trilho); }
.redondo, .modos .opcao { width: 44px; height: 44px; border-radius: 50%; transition: background-color .16s ease-out; }
.redondo { flex: none; display: grid; place-items: center; padding: 0; border: 0; background: none; }
.icone { width: 20px; height: 20px; fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; stroke-linejoin: round; }
@media (hover: hover) { .redondo:hover, .modos .opcao:hover { background: var(--oc-controle); } }
.redondo[aria-expanded="true"], .modos .opcao:has(:checked) { background: var(--oc-ativo); color: var(--oc-ativo-texto); }

.resumo { padding: 4px 6px; text-align: center; }
h2 { font-size: 21px; font-weight: 400; line-height: 1.2; letter-spacing: -.025em; text-wrap: balance; }
h3, .linha b { display: block; font-size: 14px; font-weight: 600; }
footer > p { padding-top: 2px; }
small, .recado, footer, .resumo p { font-size: 13px; line-height: 1.35; color: var(--oc-tinta-2); }
small { display: block; font-weight: 500; }
.resumo p { margin-top: 2px; text-wrap: balance; }
.disco { position: relative; width: 160px; margin: 10px auto 2px; }
.disco .gomo { transition: stroke .24s ease-out, stroke-width .24s var(--oc-curva); }
.disco path.gomo { cursor: pointer; }
.disco .gomo.foco { stroke-width: 27; }
.ponteiro { fill: var(--oc-tinta); transform-origin: 130px 130px; transition: transform .42s var(--oc-curva); }
.miolo { position: absolute; inset: 18%; display: grid; place-content: center; justify-items: center; gap: 2px; pointer-events: none; }
output { max-width: 104px; font-size: 18px; line-height: 1.12; letter-spacing: -.02em; font-weight: 500; text-wrap: balance; }
output.grande { font-size: 44px; font-weight: 400; }
.miolo small { max-width: 84px; line-height: 1.15; }
.miolo small:empty { display: none; }
.passos { display: flex; gap: 6px; }
.passos .redondo { background: var(--oc-controle); }
.passos .acao { flex: 1; padding: 0 8px; font-size: 15px; }
.acao[aria-pressed="true"], .tirar { background: var(--oc-previa); color: var(--oc-previa-texto); }
:is(.acao, .tirar):disabled { background: var(--oc-inerte); color: var(--oc-inerte-texto); cursor: default; }
@media (hover: hover) { .tirar:not(:disabled):hover { background: var(--oc-previa); filter: brightness(.95); } }
.conta { display: flex; align-items: center; gap: 6px; margin-bottom: 6px; text-align: start; }
.contagem { flex: 1; line-height: 1.1; white-space: nowrap; }
.contagem strong { font-size: 22px; font-weight: 400; letter-spacing: -.03em; color: var(--oc-tinta); }
.recibo { display: flex; flex-direction: column; gap: 10px; padding: 4px 2px 0; }
.recibo [role="status"] { padding: 0 4px; }
.recibo p { margin-top: 4px; font-size: 13px; color: var(--oc-tinta-2); }
pre { max-height: 220px; overflow: auto; margin: 0; padding: 12px; border-radius: 16px; background: var(--oc-trilho); font: inherit; font-size: 13px; line-height: 1.5; white-space: pre-wrap; overflow-wrap: anywhere; scrollbar-width: thin; }
.fora { position: absolute; width: 1px; height: 1px; padding: 0; border: 0; overflow: hidden; clip-path: inset(50%); }

/* contorno passageiro sobre a página */
.marcas { position: fixed; inset: 0; pointer-events: none; }
.marcas i { position: absolute; top: 0; left: 0; border: 2px solid #1c1d1e; border-radius: 10px; box-shadow: 0 0 0 2px #fcfa76, inset 0 0 0 2px #fcfa76; }
.marcas .vao { border: 0; border-radius: 0; box-shadow: none; background: #d7d7f4; outline: 1px solid #1c1d1e; opacity: .8; }

/* Raio-X: nomes por cima da página. Cores fixas, para ler sobre qualquer fundo */
.raiox { position: fixed; inset: 0; overflow: hidden; cursor: help; }
.nomes { transition: opacity .16s ease-out; }
.raiox[data-eleita] .nomes { opacity: .3; }
.peca { position: absolute; top: 0; left: 0; pointer-events: none; border-radius: 4px; box-shadow: inset 0 0 0 1px #6a6ae6, 0 0 0 1px rgba(255, 255, 255, .55); }
.peca b { position: absolute; top: 0; left: 0; max-width: 260px; padding: 2px 7px 3px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; border-radius: 7px;
  background: #d7d7f4; color: #1c1d1e; font-size: 12px; font-weight: 600; line-height: 1.35; box-shadow: 0 0 0 1px rgba(28, 29, 30, .28); }
.peca.vao { border-radius: 0; box-shadow: inset 0 0 0 1px #6a6ae6; background: rgba(106, 106, 230, .3); }
:is(.acesa, .eleita) .peca:not(.vao) { box-shadow: inset 0 0 0 2px #1c1d1e, 0 0 0 2px rgba(255, 255, 255, .85); }
:is(.acesa, .eleita) .peca b { background: #1c1d1e; color: #fff; font-size: 13px; box-shadow: 0 0 0 1px rgba(255, 255, 255, .85); }

/* busca */
.busca { appearance: none; display: block; width: 100%; height: 44px; margin-top: 8px; padding: 0 16px; border: 1px solid var(--oc-contorno); border-radius: 22px; background: var(--oc-controle); color: var(--oc-tinta); font-size: 16px; }
.busca::placeholder { color: var(--oc-tinta-2); opacity: 1; font-size: 14px; }
.resultados { display: grid; gap: 6px; margin-top: 8px; }
.resultados > p { padding: 8px 6px; font-size: 13px; text-align: center; color: var(--oc-tinta-2); }
.achado { display: block; width: 100%; padding: 9px 14px 10px; border: 0; border-radius: 18px; background: var(--oc-trilho); text-align: start; }
.achado strong { font-size: 14px; font-weight: 600; } .achado strong span { font-weight: 500; }
.achado .onde-esta { margin-top: 3px; font-weight: 600; color: var(--oc-tinta); }
.fora-daqui { background: none; box-shadow: inset 0 0 0 1px var(--oc-linha); } .fora-daqui .onde-esta { color: var(--oc-tinta-2); }
@media (hover: hover) { button.achado:hover { background: var(--oc-controle); } }

/* ficha da peça, no painel */
.geral .fichas { max-height: 176px; margin-top: 8px; overflow: hidden auto; overscroll-behavior: contain; scrollbar-width: thin; justify-content: center; }
.fichas { display: flex; flex-wrap: wrap; gap: 6px; }
.ficha { min-height: 44px; padding: 0 11px; border: 0; border-radius: 22px; background: var(--oc-trilho); font-size: 13px; font-weight: 600; transition: background-color .16s ease-out; }
@media (hover: hover) { .ficha:hover { background: var(--oc-controle); } }
.ficha[aria-pressed="true"] { background: var(--oc-ativo); color: var(--oc-ativo-texto); }
.uma { display: flex; flex-direction: column; gap: 6px; }
.cabeca { display: flex; align-items: flex-start; gap: 2px; }
.cabeca > div { padding: 9px 6px 0 0; }
.cabeca p { margin-top: 3px; }
.cabeca .traducao { margin-top: 1px; font-size: 14px; font-weight: 600; color: var(--oc-tinta); }
.ficha span, .peca b span { font-weight: 500; white-space: pre; }
.tecnico { padding: 0 6px; }
summary { display: flex; align-items: center; gap: 6px; min-height: 44px; font-size: 13px; font-weight: 600; color: var(--oc-tinta-2); cursor: pointer; list-style: none; }
summary::-webkit-details-marker { display: none; }
summary::after { content: ""; width: 6px; height: 6px; border: solid currentColor; border-width: 0 1.6px 1.6px 0; transform: rotate(-45deg); transition: transform .16s ease-out; }
[open] > summary::after { transform: translateY(-2px) rotate(45deg); }
.tecnico .fichas { margin: 8px -6px 0; }
.mais { position: relative; margin: -6px 0; }
.mais summary { width: max-content; }
.ignorar { position: absolute; top: 0; right: 0; min-height: 44px; padding: 0 6px; border: 0; background: none; font-size: 13px; font-weight: 600; color: var(--oc-tinta-2); }
@media (hover: hover) { .ignorar:hover { color: var(--oc-tinta); text-decoration: underline; text-underline-offset: 3px; } }
.cabeca p, .tecnico p { font-size: 13px; line-height: 1.35; color: var(--oc-tinta-2); }
.uma h3 { padding: 4px 6px 0; }
.onde { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 600; }
textarea:not(.fora) { display: block; width: 100%; min-height: 44px; padding: 11px 14px; border: 1px solid var(--oc-contorno); border-radius: 18px; background: var(--oc-controle); color: var(--oc-tinta); font: inherit; font-size: 16px; line-height: 1.3; resize: none; field-sizing: content; max-height: 110px; }
textarea::placeholder { color: var(--oc-tinta-2); opacity: 1; font-size: 14px; }
.larga { width: 100%; }
.larga:not([hidden]) + p:not([hidden]) { margin-top: 6px; }

/* rádio invisível por cima da opção: clique, toque e teclado nativos */
.opcao { position: relative; display: grid; place-items: center; cursor: pointer; }
.opcao input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
.opcao:has(:focus-visible) { outline: 2px solid var(--oc-tinta); outline-offset: 2px; border-radius: 22px; }

.ajustes { padding: 0 6px; }
.linha { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 56px; padding: 6px 0; }
:is(.linha, .recado) + .linha { border-top: 1px solid var(--oc-linha); }
label.linha { cursor: pointer; }
.atalho { display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-end; gap: 6px 8px; }
.teclas { display: flex; gap: 4px; min-height: 28px; }
.teclas[data-ouvindo] { min-width: 56px; border-bottom: 2px solid var(--oc-tinta); }
kbd { display: grid; place-items: center; min-width: 28px; height: 28px; padding: 0 8px; border-radius: 10px; background: var(--oc-trilho); font: inherit; font-size: 13px; font-weight: 600; }
.acao { min-height: 44px; padding: 0 16px; border: 0; border-radius: 22px; background: var(--oc-ativo); color: var(--oc-ativo-texto); font-weight: 600; }
.acao:active { transform: scale(.98); }
.recado:not(:empty) { padding: 0 0 10px; color: var(--oc-tinta); }
.idiomas { display: flex; }
.idiomas .opcao { min-width: 44px; height: 44px; padding: 0 6px; font-weight: 600; color: var(--oc-tinta-2); }
.idiomas .opcao span { border-bottom: 2px solid transparent; }
.idiomas .opcao:has(:checked) { color: var(--oc-tinta); }
.idiomas .opcao:has(:checked) span { border-color: currentColor; }

[role="switch"] { appearance: none; flex: none; position: relative; width: 48px; height: 28px; border-radius: 28px; border: 2px solid var(--oc-contorno); background: transparent; cursor: pointer; transition: background-color .12s ease-out; }
[role="switch"]::after { content: ""; position: absolute; top: 4px; left: 4px; width: 16px; height: 16px; border-radius: 50%; background: var(--oc-contorno); transition: transform .18s var(--oc-curva); }
[role="switch"]:checked { background: var(--oc-ativo); border-color: var(--oc-ativo); }
[role="switch"]:checked::after { transform: translateX(20px); background: var(--oc-ativo-texto); }

/* miniatura da tela: cada quarto é um canto */
.tela { flex: none; display: grid; grid-template-columns: repeat(2, 48px); grid-template-rows: repeat(2, 44px); border-radius: 18px; background: var(--oc-trilho); }
.tela .opcao { padding: 10px; }
.tela .opcao i { width: 12px; height: 12px; border-radius: 50%; border: 2px solid var(--oc-contorno); transition: background-color .12s ease-out; }
.tela .opcao:has(:checked) i { background: var(--oc-ativo); border-color: var(--oc-ativo); }
.tela [data-valor^="superior"] i { align-self: start; }
.tela [data-valor^="inferior"] i { align-self: end; }
.tela [data-valor$="esquerdo"] i { justify-self: start; }
.tela [data-valor$="direito"] i { justify-self: end; }

footer { margin: 0 -6px -6px; padding: 8px 8px 10px; border-radius: 22px; background: var(--oc-base); text-align: center; text-wrap: balance; }

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { transition-duration: .01ms !important; transition-delay: 0s !important; }
}
@media print { .raiz { display: none; } }
`;
return { ESTILOS };
})();

// src/i18n/apelidos.js
const m23 = (() => {
// Como as pessoas chamam cada peça, nos três idiomas. A busca olha todos, qualquer que seja o idioma da tela.
const APELIDOS = {
  navbar: 'menu de cima, barra de cima, topo do site, menu principal, menu superior, links do topo, menu do celular, menu sanduíche, três risquinhos, barra com o logo, onde ficam os links | top bar, main menu, nav, menu at the top | 顶部导航, 上面的菜单, 主菜单',
  header: 'topo, parte de cima, cabeçalho, bloco de cima | top part, page top | 头部, 上面部分',
  hero: 'primeira parte, banner principal, topo grande, área de abertura, primeira tela, capa, destaque inicial, propaganda grande, começo do site, imagem grande do começo, chamada de abertura, primeira coisa que aparece | first section, main banner, big top area, cover | 首屏, 大横幅, 第一屏',
  eyebrow: 'textinho em cima do título, frase pequena acima, legenda de cima, sobretítulo, texto pequeno antes do título, letrinha pequena em cima, palavrinha acima do título, linha pequena antes do título | small text above the title, kicker, overline, pre title | 标题上方的小字, 小标题上方文字, 眉题',
  headline: 'título grande, título principal, frase grande, letra grande, h1, frase principal, nome grande no começo | big title, main heading, page title | 大标题, 最大的标题',
  title: 'título da parte, título do bloco, subtítulo de seção, h2 | section heading, block title | 小节标题, 段落标题',
  subheadline: 'texto embaixo do título, descrição abaixo, frase de apoio, subtítulo, explicação do título, letra menor embaixo do título, escrita embaixo do título, resumo | text below the title, tagline, description under heading | 标题下面的文字, 副标题, 说明文字',
  cta: 'botão principal, botão de comprar, botão de começar, botão colorido, chamada para ação, botão de ação, botão de contratar, botão de assinar, botão de whatsapp, botão chamativo, botão de cadastrar, botão que mais importa | buy button, call to action, get started button, primary button | 购买按钮, 立即开始, 行动按钮',
  button: 'botão, botão secundário, botão de clicar | secondary button, clickable | 次要按钮, 点击按钮',
  badge: 'etiquetinha, selo, tag, marcador, novidade, plaquinha, fitinha de promoção, bolinha escrito novo, desconto em cima da foto | label, chip, pill, new tag | 标签, 角标, 徽章',
  breadcrumb: 'caminho de páginas, migalhas, trilha de navegação, onde estou, início seta categoria | trail, where am i, path links | 面包屑, 当前位置, 路径',
  container: 'caixa do conteúdo, largura do site, área central, margem do site, espaço branco dos lados, largura do conteúdo, conteúdo no meio | content width, wrapper, centered box | 内容宽度, 居中盒子',
  section: 'parte da página, bloco, faixa, pedaço do site, quadro grande, área do site, divisão da página | part of the page, block, band | 页面的一部分, 板块',
  grid: 'colunas, quadradinhos, grade, lado a lado, linhas e colunas, três colunas, produtos lado a lado, vitrine, galeria de fotos | side by side, rows and columns, layout | 网格, 并排, 行和列',
  gutter: 'espaço entre as fotos, espaço entre os cards, vão entre colunas, espaço entre os cartões, distância entre quadros, gap | gap between cards, space between photos | 卡片之间的空隙, 图片间隔',
  padding: 'espaço dentro, respiro interno, borda interna, espaço em volta do texto, texto grudado na borda, respiro, folga por dentro | inner space, breathing room inside | 内边距, 里面的空间',
  margin: 'espaço fora, distância entre blocos, espaço em volta, afastamento, um bloco longe do outro, coisas muito juntas, folga por fora, espaço embaixo do bloco | outer space, distance between blocks | 外边距, 外面的空间',
  card: 'quadrinho, caixinha, bloco com borda, quadro de produto, caixa com foto e texto, quadro com foto e preço, quadro do produto, plano com preço, bloquinho | box, tile, product box | 方块, 产品框, 小盒子',
  sidebar: 'menu do lado, lateral, coluna da esquerda, coluna da direita, barra lateral, filtros do lado | side menu, left column, side panel | 旁边的菜单, 左侧栏, 侧栏',
  modal: 'janelinha que abre, pop-up, popup, caixa por cima, janela no meio da tela, janela que abre sozinha, tela que aparece na frente, aviso de cookies | popup, dialog, box on top, overlay window | 弹出窗口, 对话框, 弹出来的框',
  toast: 'avisinho, notificação, mensagem que some, mensagem no canto, alerta rápido, aviso que aparece no canto, mensagem de sucesso, confirmação rápida | notification, message that disappears, snackbar | 通知, 自动消失的消息, 角落提示',
  form: 'formulário, cadastro, área de preencher, ficha de contato, lugar de preencher os dados, área de contato, tela de login | sign up form, contact form, fill in | 注册表, 填写信息, 联系表单',
  input: 'caixinha de digitar, lugar de escrever, campo de texto, campo de e-mail, onde digita, lugar do email, onde coloca o nome, campo de senha, lugar de por os dados, barra de pesquisa, campo de busca | text box, where i type, text field | 打字的地方, 文本框, 输入的地方',
  empty: 'tela vazia, quando não tem nada, mensagem de vazio, sem resultados, lista vazia, carrinho vazio, nada encontrado | nothing here, no results, empty screen | 没有内容, 空页面, 无结果',
  skeleton: 'efeito cinza carregando, quadrados cinza, carregando, blocos piscando, tela cinza antes de abrir, carregamento | gray loading blocks, loading effect, shimmer | 灰色加载, 加载效果, 灰色方块',
  sticky: 'barra que desce junto, menu que acompanha, barra grudada, menu que desce junto, menu fixo, fica preso na tela, menu que não some, botão que fica parado na tela, faixa presa no topo | bar that follows, menu that scrolls with me, floating bar | 跟着滚动的栏, 固定菜单, 悬浮栏',
  footer: 'parte de baixo, final do site, rodapé, fim da página, links de baixo, onde fica o endereço, direitos autorais, redes sociais embaixo | bottom of the page, page end | 底部, 页脚, 网站最下面',
  tabs: 'abas, guias, trocar de conteúdo, orelhinhas | switch views, tab bar | 选项卡, 切换内容',
  accordion: 'perguntas que abrem, sanfona, perguntas frequentes, faq, abre e fecha, acordeão, lista de perguntas, clica e aparece a resposta, setinha que abre | faq, questions that open, collapsible | 常见问题, 展开收起, 手风琴',
  tooltip: 'dica, balãozinho, texto ao passar o mouse, explicação que aparece | text on hover, bubble, hint | 鼠标悬停文字, 小气泡, 提示',
  avatar: 'fotinha redonda, foto de perfil, foto da pessoa, bolinha com foto, foto do cliente, foto do depoimento | round photo, user picture, profile photo | 圆形照片, 用户照片, 头像',
  image: 'foto, figura, ilustração, desenho, foto do produto, imagem de fundo | photo, picture, illustration | 照片, 插图, 图',
};
return { APELIDOS };
})();

// src/pecas.js
const m24 = (() => {
// Reconhece as peças de UI da página: tags e ARIA primeiro, depois classes, posição e estilo.
// Na dúvida, prefere não dar nome a dar o nome errado.
const { caixa, contraste, fundoDe, hexa, misturar, temTexto, visivel } = m15;
const { cartaoDe, emLinhas, vaos } = m18;
const { paraRgba } = m14;
const { tela } = m17;

const NOME_TECNICO = {
  navbar: 'Navbar', header: 'Header', hero: 'Hero', eyebrow: 'Eyebrow', headline: 'Headline', title: 'Section title', subheadline: 'Subheadline',
  cta: 'CTA', button: 'Button', badge: 'Badge', breadcrumb: 'Breadcrumb', container: 'Container', section: 'Section', grid: 'Grid', gutter: 'Gutter',
  padding: 'Padding', margin: 'Margin', card: 'Card', sidebar: 'Sidebar', modal: 'Modal', toast: 'Toast', form: 'Form', input: 'Input', empty: 'Empty State',
  skeleton: 'Skeleton', sticky: 'Sticky Bar', footer: 'Footer', tabs: 'Tabs', accordion: 'Accordion', tooltip: 'Tooltip', avatar: 'Avatar', image: 'Image',
};
// Quem ganha a etiqueta quando não cabem todas. Fora da lista: só aparece ao passar o mouse.
const ORDEM = ['modal', 'toast', 'navbar', 'sidebar', 'hero', 'footer', 'headline', 'cta', 'breadcrumb', 'tabs', 'sticky', 'eyebrow', 'subheadline',
  'form', 'card', 'title', 'avatar', 'accordion', 'empty', 'skeleton', 'badge', 'gutter', 'image', 'tooltip', 'section', 'header', 'button', 'input', 'grid'];

const classe = (el, padrao) => typeof el.className === 'string' && el.className.split(/\s+/).some((nome) => padrao.test(nome));
const px = (valor) => parseFloat(valor) || 0;
const rotulo = (el) => String(el.matches('input') ? el.value : el.textContent).trim();
const BOTAO = 'button, a[href], [role="button"], input[type="submit"], input[type="button"], input[type="reset"]';
const CAMPO = 'textarea, select, [role="combobox"], [role="textbox"], input:not([type="hidden"], [type="submit"], [type="button"], [type="reset"], [type="image"])';
const VAZIO = /^(nenhum|nada |ainda não há|você ainda não|sem resultados|sem itens|no results|no items|no data|nothing (here|to|found)|you don.t have any|暂无|没有)/i;

function temCaixa(el, estilo) { // fundo próprio, borda ou sombra
  return estilo.backgroundImage !== 'none' || paraRgba(estilo.backgroundColor)[3] > 0.05
    || (px(estilo.borderTopWidth) > 0 && paraRgba(estilo.borderTopColor)[3] > 0.05) || estilo.boxShadow !== 'none';
}

// Peças que se reconhecem olhando só o próprio elemento.
function reconhece(el) {
  if (el.matches('dialog[open], [role="dialog"], [role="alertdialog"], [aria-modal="true"]')) return 'modal';
  if (el.matches('[role="tooltip"]')) return 'tooltip';
  if (el.matches('nav[aria-label*="breadcrumb" i], nav[aria-label*="trilha" i]') || classe(el, /^(breadcrumbs?|migalhas)$/i)) return 'breadcrumb';
  if (el.matches('[role="tablist"]')) return 'tabs';
  if (el.localName === 'details' || classe(el, /^accordion$/i)) return 'accordion';
  if (el.matches('[aria-busy="true"]') || classe(el, /^(skeleton|shimmer)/i)) return 'skeleton';
  const estilo = getComputedStyle(el);
  const r = caixa(el);
  const { localName: tag } = el;
  const solta = estilo.position === 'fixed' || estilo.position === 'sticky';
  if (r.width < 520 && estilo.position === 'fixed' && (el.matches('[role="status"], [role="alert"]') || classe(el, /toast|snackbar/i))) return 'toast';

  const naPagina = !el.parentElement.closest('article, blockquote, section, dialog, aside');
  if (naPagina && (el.matches('footer, [role="contentinfo"]') || (classe(el, /^(footer|rodape|site-footer)$/i) && r.width > tela().largura * 0.7))) return 'footer';
  const larga = r.width >= tela().largura * 0.6;
  const noTopo = r.top + (solta ? 0 : scrollY) < 160 && larga && r.height < 180;
  if (noTopo && el.matches('header, nav, [role="banner"], [role="navigation"], div') && el.querySelectorAll('a[href], button').length > 1
    && (tag !== 'div' || classe(el, /^(navbar|nav|topbar|topo|cabecalho|menu|site-header|header)$/i) || (solta && r.top < 40))) return 'navbar';
  if (naPagina && el.matches('header, [role="banner"]')) return 'header';
  if (el.matches('aside, [role="complementary"]') || classe(el, /^(sidebar|side-nav|barra-lateral)$/i)
    || (tag === 'nav' && r.width < 380 && r.height > 280 && r.height > r.width)) return r.height > 160 && r.width < tela().largura * 0.5 ? 'sidebar' : null;
  if (solta && larga && r.height < 160) return 'sticky';

  if (tag === 'form' && el.querySelector(CAMPO)) return 'form';
  if (el.matches(CAMPO)) return 'input';
  if (tag === 'h1') return 'headline';
  if (tag === 'h2' || tag === 'h3') return 'title';
  if (tag === 'img' || tag === 'picture' || tag === 'video' || tag === 'svg') {
    if (el.parentElement.localName === 'picture') return null;
    const redonda = px(estilo.borderTopLeftRadius) >= (estilo.borderTopLeftRadius.includes('%') ? 50 : r.width / 2 - 1);
    if (tag !== 'svg' && redonda && r.width >= 20 && r.width <= 140 && Math.abs(r.width - r.height) < r.width * 0.1) return 'avatar';
    return Math.min(r.width, r.height) >= 80 ? 'image' : null;
  }
  if (el.matches(BOTAO)) {
    if (!rotulo(el)) return tag === 'a' || el.closest('header, nav') ? null : 'button';
    if (r.height < 24 || r.width < 40 || px(estilo.paddingLeft) + px(estilo.paddingRight) < 12) return tag === 'a' ? null : 'button';
    if (el.matches('[aria-pressed], [aria-selected], [aria-expanded], [role="tab"]') || !temCaixa(el, estilo)) return tag === 'a' ? null : 'button';
    const cor = paraRgba(estilo.backgroundColor);
    const atras = fundoDe(el.parentElement);
    const forte = estilo.backgroundImage !== 'none' || (cor[3] > 0.6 && (!atras || contraste(misturar(cor, atras.cor), atras.cor) > 1.8));
    return forte && rotulo(el).length < 40 ? 'cta' : 'button';
  }
  const texto = temTexto(el) ? rotulo(el) : '';
  if (texto && texto.length <= 24 && r.height <= 36 && r.width <= 180 && r.width >= 20 && !el.closest(`${BOTAO}, ${CAMPO}, label, kbd, code, pre, table, h1, h2, h3`)) {
    const arredondada = px(estilo.borderTopLeftRadius) >= 4 && px(estilo.paddingLeft) >= 4 && temCaixa(el, estilo);
    if (arredondada || classe(el, /^(badge|tag|chip|selo|pill)$/i)) return 'badge';
  }
  if (classe(el, /^(empty|empty-state|estado-vazio)$/i) || (texto.length < 120 && VAZIO.test(texto))) return 'empty';
  if (tag === 'section' && r.width >= tela().largura * 0.6 && r.height >= 120) return 'section';
  return null;
}

function heroDe(h1) { // a primeira grande área, a partir do título principal
  if (!h1 || caixa(h1).top + scrollY > tela().altura) return null;
  let melhor = null;
  for (let el = h1.parentElement; el && !el.matches('main, body, html'); el = el.parentElement) {
    const r = caixa(el);
    if (r.height > tela().altura * 1.4) break;
    if (r.width >= tela().largura * 0.7 && r.height >= 180) melhor = el;
    if (el.localName === 'section' && melhor === el) break;
  }
  return melhor;
}

const fonte = (el) => px(getComputedStyle(el).fontSize);
function vizinhosDoTitulo(titulo) { // o textinho de cima e a frase de baixo
  const achados = [];
  const antes = titulo.previousElementSibling;
  if (antes && visivel(antes) && !antes.matches(`h1, h2, h3, h4, nav, ${CAMPO}, button`) && !antes.querySelector('img, video, h1, h2, h3, input')) {
    const texto = rotulo(antes);
    if (texto && texto.length <= 60 && fonte(antes) <= fonte(titulo) * 0.75 && caixa(antes).height < 60) achados.push(['eyebrow', antes]);
  }
  const depois = titulo.nextElementSibling;
  if (depois?.localName === 'p' && visivel(depois) && rotulo(depois).length >= 15 && !titulo.closest('article, li')) achados.push(['subheadline', depois]);
  return achados;
}

// Procura em pedaços; quem chama decide quando parar para respirar. Devolve [{ tipo, el, areas? }].
function* mapear({ elementos, fundos }) {
  const tipos = new Map(); // elemento → tipo
  const poe = (el, tipo) => { if (el && !tipos.has(el)) tipos.set(el, tipo); };
  const espacos = [];
  const visiveis = [];
  for (const el of elementos) {
    yield;
    if (el === document.body || !visivel(el)) continue;
    visiveis.push(el);
    const tipo = reconhece(el);
    if (tipo && !(tipo === 'navbar' && tipos.get(el.parentElement?.closest('header, nav, div')) === 'navbar')) poe(el, tipo);
  }
  const titulos = visiveis.filter((el) => tipos.get(el) === 'headline' || tipos.get(el) === 'title');
  const h1 = titulos.filter((el) => el.localName === 'h1').sort((a, b) => fonte(b) - fonte(a))[0];
  const hero = heroDe(h1);
  if (hero && tipos.get(hero) !== 'navbar') tipos.set(hero, 'hero');
  for (const titulo of titulos) {
    yield;
    for (const [tipo, el] of vizinhosDoTitulo(titulo)) if (!tipos.has(el) || (tipos.get(el) === 'badge' && titulo === h1)) tipos.set(el, tipo);
  }
  for (const el of visiveis) { // grades, cards, vãos e contêineres
    yield;
    const filhos = [...el.children];
    if (filhos.length > 1 && !el.closest('nav, table, select')) {
      const blocos = filhos.filter((f) => visivel(f) && caixa(f).width >= 120 && caixa(f).height >= 60 && !/absolute|fixed/.test(getComputedStyle(f).position));
      const familia = blocos.filter((f) => f.localName === blocos[0].localName);
      const cards = familia.map((f) => cartaoDe(f, fundos)).filter((c) => c && !c.matches(`section, header, footer, h1, h2, h3, img, video, form, ${CAMPO}`));
      if (cards.length > 1 && cards.length >= familia.length / 2) cards.forEach((c) => poe(c, 'card'));
      const linhas = emLinhas(blocos);
      if (linhas.some((linha) => linha.length > 1)) {
        if (/flex|grid/.test(getComputedStyle(el).display)) poe(el, 'grid');
        const abertos = linhas.flatMap(vaos).filter((v) => v >= 4 && v <= 120);
        if (abertos.length && blocos.length > 1 && cards.length > 1) espacos.push({ tipo: 'gutter', el, blocos });
      }
    }
    const estilo = getComputedStyle(el);
    if (estilo.maxWidth !== 'none' && filhos.length && !tipos.has(el)) {
      const [e, d] = [px(estilo.marginLeft), px(estilo.marginRight)];
      if (caixa(el).width >= tela().largura * 0.5 && e > 0 && Math.abs(e - d) < 2) poe(el, 'container');
    }
  }
  return [...[...tipos].map(([el, tipo]) => ({ tipo, el })), ...espacos];
}

const quatro = (estilo, prop) => ['Top', 'Right', 'Bottom', 'Left'].map((lado) => px(estilo[prop + lado]));

const TEXTOS = new Set(['eyebrow', 'headline', 'title', 'subheadline', 'breadcrumb', 'empty']);

// Onde a peça está na tela. Espaços (padding, margem, vão) viram as faixas vazias.
function areasDaPeca({ tipo, el, blocos }) {
  if (tipo === 'gutter') {
    return emLinhas(blocos.filter((b) => b.isConnected)).flatMap((linha) => linha.slice(1).map((r, i) => {
      const antes = linha[i];
      return new DOMRect(antes.right, Math.min(antes.top, r.top), r.left - antes.right, Math.max(antes.bottom, r.bottom) - Math.min(antes.top, r.top));
    }));
  }
  if (TEXTOS.has(tipo)) { // o contorno abraça as letras, não a linha inteira
    const letras = document.createRange();
    letras.selectNodeContents(el);
    const r = letras.getBoundingClientRect();
    return [r.width ? r : caixa(el)];
  }
  const r = caixa(el);
  if (tipo !== 'padding' && tipo !== 'margin') return [r];
  const [cima, direita, baixo, esquerda] = quatro(getComputedStyle(el), tipo);
  const fora = tipo === 'margin';
  const [x, y, l, a] = fora ? [r.left - esquerda, r.top - cima, r.width + esquerda + direita, r.height + cima + baixo] : [r.left, r.top, r.width, r.height];
  return [
    new DOMRect(x, y, l, cima), new DOMRect(x, y + a - baixo, l, baixo),
    new DOMRect(x, y + cima, esquerda, a - cima - baixo), new DOMRect(x + l - direita, y + cima, direita, a - cima - baixo),
  ].filter((faixa) => faixa.width > 0 && faixa.height > 0);
}

const curto = (valores) => { // 12px 24px, como se escreve no CSS
  const [c, d, b, e] = valores.map((v) => Math.round(v));
  if (c === b && d === e) return c === d ? `${c}px` : `${c}px ${d}px`;
  return `${c}px ${d}px ${b}px ${e}px`;
};

// Medidas para mostrar e para dar contexto à IA.
function medidasDe({ el, tipo, blocos }) {
  const estilo = getComputedStyle(el);
  const r = caixa(el);
  const fundo = fundoDe(el);
  const comTexto = temTexto(el) || /^(H[1-6]|P|A|BUTTON|SPAN)$/.test(el.tagName);
  const abertos = tipo === 'gutter' ? [...new Set(emLinhas(blocos).flatMap(vaos).map(Math.round))] : [];
  return {
    tamanho: `${Math.round(r.width)} × ${Math.round(r.height)} px`,
    fonte: comTexto ? `${Math.round(px(estilo.fontSize) * 10) / 10}px` : null,
    cor: comTexto ? hexa(paraRgba(estilo.color)) : null,
    fundo: fundo ? hexa(fundo.cor) : null,
    padding: curto(quatro(estilo, 'padding')),
    margin: curto(quatro(estilo, 'margin')),
    gap: tipo === 'gutter' ? abertos.map((v) => `${v}px`).join(', ') : /flex|grid/.test(estilo.display) && estilo.gap !== 'normal' ? estilo.gap : null,
    raio: px(estilo.borderTopLeftRadius) ? estilo.borderTopLeftRadius : null,
  };
}
return { NOME_TECNICO, ORDEM, mapear, areasDaPeca, curto, medidasDe };
})();

// src/busca.js
const m25 = (() => {
// Encontra a peça pelo jeito que a pessoa fala: "textinho em cima do título" → Eyebrow.
// Aceita falta de acento, diminutivo, plural e pequenos erros de digitação.
const { DICIONARIOS } = m8;
const { APELIDOS } = m23;
const { NOME_TECNICO } = m24;

const VAZIAS = new Set('a o as os um uma de do da dos das em no na nos nas e que com para pra por ao se the of an on in is to that with and it my'.split(' '));
const CHINES = /[\u4e00-\u9fff]/;
const simples = (texto) => texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const raiz = (palavra) => { // textinho, texto e textos viram "text"
  if (palavra.length < 5) return palavra;
  const curta = palavra.replace(/z?inh[oa]s?$/, '').replace(/[aeos]+$/, '');
  return curta.length > 2 ? curta : palavra;
};
function pedacos(texto) {
  return (simples(texto).match(/[\u4e00-\u9fff]+|[a-z0-9]+/g) ?? []).flatMap((p) => {
    if (!CHINES.test(p)) return VAZIAS.has(p) ? [] : [raiz(p)];
    return p.length < 2 ? [p] : [...p].slice(1).map((letra, i) => p[i] + letra); // de duas em duas letras
  });
}

function erros(a, b) { // quantas letras mudar para uma virar a outra
  let linha = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const nova = [i];
    for (let j = 1; j <= b.length; j++) nova[j] = Math.min(nova[j - 1] + 1, linha[j] + 1, linha[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    linha = nova;
  }
  return linha.at(-1);
}
function parecidas(a, b) {
  if (a === b) return 1;
  if (CHINES.test(a) || CHINES.test(b)) return 0;
  const menor = Math.min(a.length, b.length);
  if (menor >= 3 && menor / Math.max(a.length, b.length) >= 0.6 && (a.startsWith(b) || b.startsWith(a))) return 0.8;
  return (menor >= 5 || (menor === 4 && a.length !== b.length)) && erros(a, b) <= (menor >= 7 ? 2 : 1) ? 0.7 : 0;
}

let indice = null; // [{ tipo, frases: [[pedaços, força]], tudo: [pedaços] }]
const raridade = new Map(); // palavra que aparece em muitas peças vale menos
function monta() {
  indice = Object.keys(NOME_TECNICO).map((tipo) => {
    const frases = (APELIDOS[tipo] ?? '').split(/[|,]/).map((frase) => [pedacos(frase), 1]);
    frases.push([pedacos(NOME_TECNICO[tipo]), 1]);
    for (const textos of Object.values(DICIONARIOS)) {
      const [nome, explicacao] = textos[`peca.${tipo}`].split('|');
      frases.push([pedacos(nome), 1], [pedacos(explicacao), 0.75]);
    }
    return { tipo, frases: frases.filter(([p]) => p.length), tudo: [...new Set(frases.flatMap(([p]) => p))] };
  });
  for (const { frases } of indice) for (const p of new Set(frases.flatMap(([ps]) => ps))) raridade.set(p, (raridade.get(p) ?? 0) + 1);
}
const peso = (p) => (raridade.has(p) ? 1 / (1 + Math.log(raridade.get(p))) : 0.6); // palavra desconhecida pesa menos que uma rara
const cobre = (de, por) => { // quanto de uma frase a outra explica, de 0 a 1
  const total = de.reduce((soma, p) => soma + peso(p), 0);
  return de.reduce((soma, p) => soma + peso(p) * Math.max(0, ...por.map((q) => parecidas(p, q))), 0) / total;
};

function buscar(texto, maximo = 3) {
  if (!indice) monta();
  const pedido = pedacos(texto);
  if (!pedido.length) return [];
  const notas = indice.map(({ tipo, frases, tudo }) => {
    const entendi = cobre(pedido, tudo); // quanto do pedido esta peça explica, somando todos os apelidos
    const melhor = Math.max(...frases.map(([p, forca]) => (0.65 * cobre(pedido, p) + 0.35 * cobre(p, pedido)) * forca));
    return { tipo, nota: entendi < 0.5 ? 0 : 0.6 * melhor + 0.4 * entendi };
  })
    .filter(({ nota }) => nota >= 0.42).sort((a, b) => b.nota - a.nota);
  const folga = notas[0]?.nota > 0.8 ? 0.8 : 0.6; // em dúvida, oferece mais opções
  return notas.filter(({ nota }) => nota >= notas[0].nota * folga).slice(0, maximo).map(({ tipo }) => tipo);
}
return { pedacos, buscar };
})();

// src/origem.js
const m26 = (() => {
// Descobre qual componente e qual arquivo criaram um elemento. Só lê o que o React e o Vue deixam em desenvolvimento.
// Nunca falha: se não achar, devolve null e quem chama usa o seletor.
const ARQUIVO = /([^\s()"'<>]+?\.(?:[cm]?[jt]sx?|vue))(?!\w)(?:\?[^\s():]*)?(?::\d+)*/g;
const DE_FORA = /node_modules|_next\/static|\/chunks?\/|\.vite\/deps|react-dom|react\.development|jsx-(dev-)?runtime|olho-clinico|^node:|^<anonymous>/;

function limpaCaminho(bruto) {
  let caminho = decodeURIComponent(bruto)
    .replace(/^(webpack-internal:\/\/\/|webpack:\/\/|about:\/\/React\/\w+\/|rsc:\/\/React\/\w+\/)/, '')
    .replace(/^\([\w-]+\)\//, '').replace(/^(file|https?):\/\/[^/]*/, '').replace(/[?#].*$/, '').replace(/^\/@fs/, '').replace(/^\/?\.\//, '');
  const raiz = caminho.match(/(?:^|\/)((?:src|app|pages|components|lib)\/.*)$/); // sem a pasta pessoal de quem usa
  if (raiz) [, caminho] = raiz;
  else if (/^\/(Users|home)\//.test(caminho) || /^\/?[A-Z]:/i.test(caminho)) caminho = caminho.split('/').slice(-2).join('/');
  return caminho.replace(/^\//, '');
}
function arquivoDaPilha(pilha) {
  for (const [bruto, arquivo] of String(pilha ?? '').matchAll(ARQUIVO)) if (!DE_FORA.test(bruto)) return limpaCaminho(arquivo);
  return null;
}

const INTERNOS = /^(Fragment|Suspense|StrictMode|Router|Routes|Route|Outlet|.*(Boundary|Provider|Context|Handler|Router|Root|Slot|Layout-?Router))$/;
const nomeDoTipo = (tipo) => tipo && (tipo.displayName || tipo.name || tipo.render?.displayName || tipo.render?.name || tipo.type?.displayName || tipo.type?.name);
const serve = (nome) => typeof nome === 'string' && nome.length > 2 && /^[A-Z]/.test(nome) && !INTERNOS.test(nome); // 1 ou 2 letras é código minificado

function doReact(el) {
  const chave = Object.keys(el).find((nome) => nome.startsWith('__reactFiber$') || nome.startsWith('__reactInternalInstance$'));
  const fibra = chave && el[chave];
  if (!fibra) return null;
  const fonte = fibra._debugSource; // React 18 e anteriores dizem arquivo e linha
  let arquivo = fonte ? `${limpaCaminho(fonte.fileName)}:${fonte.lineNumber}` : arquivoDaPilha(fibra._debugStack?.stack);
  let componente = null;
  // o "dono" é quem escreveu este elemento; sem ele, o componente mais próximo acima
  const sobe = (no) => (no._debugOwner !== undefined ? no._debugOwner : no.return);
  for (let no = sobe(fibra), passos = 0; no && passos < 40; no = sobe(no), passos += 1) {
    const nome = no.name ?? nomeDoTipo(typeof no.type === 'string' ? null : no.type); // componentes de servidor só têm "name"
    if (!serve(nome)) continue;
    componente = nome;
    break;
  }
  return componente || arquivo ? { componente, arquivo } : null;
}
function doVue(el) {
  let instancia = null;
  for (let no = el; no && !instancia; no = no.parentElement) instancia = no.__vueParentComponent ?? no.__vue__ ?? null;
  for (let passos = 0; instancia && passos < 40; instancia = instancia.parent ?? instancia.$parent, passos += 1) {
    const tipo = instancia.type ?? instancia.$options ?? {};
    const arquivo = tipo.__file && !DE_FORA.test(tipo.__file) ? limpaCaminho(tipo.__file) : null;
    const nome = tipo.name || tipo.__name || arquivo?.split('/').pop().replace(/\.vue$/, '');
    if (arquivo || serve(nome)) return { componente: nome ?? null, arquivo };
  }
  return null;
}
function origemDe(el) {
  try {
    return doReact(el) ?? doVue(el);
  } catch {
    return null;
  }
}
function escreveOrigem(el) {
  const origem = origemDe(el);
  if (!origem) return null;
  return origem.componente && origem.arquivo ? `${origem.componente} (${origem.arquivo})` : origem.componente ?? origem.arquivo;
}
return { limpaCaminho, arquivoDaPilha, origemDe, escreveOrigem };
})();

// src/descricao.js
const m27 = (() => {
// Como cada melhoria é contada para a pessoa e para a IA, no idioma escolhido.
const { t, idiomaAtual } = m8;
const { seletorLimpo } = m15;
const { escreveOrigem } = m26;
const { NOME_TECNICO, medidasDe } = m24;
const { tela } = m17;

const TEXTOS = { h1: 'headline', h2: 'title', h3: 'subtitulo', h4: 'subtitulo', h5: 'subtitulo', h6: 'subtitulo', button: 'button', label: 'label', li: 'item', th: 'tabela', td: 'tabela' };
const TECNICO = { ...NOME_TECNICO, navlink: 'Nav link', link: 'Link', subtitulo: 'Title', label: 'Label', item: 'List item', tabela: 'Table', texto: 'Text', sobra: 'Overflow', alvo: 'Touch target' };
const decimal = (n) => { // arredonda para baixo: 4,46 não pode aparecer como 4,5
  const texto = (Math.floor(n * 10 + 1e-6) / 10).toFixed(1);
  return idiomaAtual() === 'pt' ? texto.replace('.', ',') : texto;
};

function nomeDoTexto(el) {
  if (el.closest('button, [role="button"]')) return 'button';
  if (el.closest('footer')) return 'footer';
  if (el.closest('nav')) return 'navlink';
  if (el.localName === 'p' && el.previousElementSibling?.localName === 'h1') return 'subheadline';
  if (el.localName === 'a') return 'link';
  return TEXTOS[el.closest('h1, h2, h3, h4, h5, h6')?.localName ?? el.localName] ?? 'texto';
}

function nome({ tipo, els, mudanca }) {
  if (tipo === 'imagem' && els.length > 1) return t('melhoria.imagem.varias', { n: els.length });
  if (tipo === 'contraste' && mudanca?.clareia) return t('melhoria.contraste.clarear');
  return t(`melhoria.${tipo}`);
}
const qual = ({ tipo, els }) => ({ titulo: 'headline', botoes: 'cta', alturas: 'card', espacos: 'gutter', imagem: 'image', largura: 'sobra', toque: 'alvo' }[tipo] ?? nomeDoTexto(els[0]));
const pecaTecnica = (melhoria) => TECNICO[qual(melhoria)];
// O nome verdadeiro e a tradução, juntos: "CTA · Botão principal". Iguais (Header, em inglês), aparece um só.
const junta = (tecnico, traducao) => (tecnico === traducao ? tecnico : `${tecnico} · ${traducao}`);
const nomeCompleto = (tipo) => junta(NOME_TECNICO[tipo], explica(tipo).nome);
function nomeEmPartes(tipo) { // [nome verdadeiro, " · tradução" ou ""]
  const tecnico = NOME_TECNICO[tipo];
  return [tecnico, nomeCompleto(tipo).slice(tecnico.length)];
}
function peca(melhoria) {
  const { tipo, els } = melhoria;
  const id = qual(melhoria);
  const texto = junta(TECNICO[id], NOME_TECNICO[id] ? explica(id).nome : t(`lugar.${id}`));
  return (tipo === 'contraste' || tipo === 'toque') && els.length > 1 ? `${texto} (${t('melhoria.lugares', { n: els.length })})` : texto;
}
// Como está, em palavras: "Difícil de ler" em vez de 2,1:1.
function situacao({ tipo, antes }, ligada) {
  const leve = tipo === 'contraste' && antes >= 3;
  return t(`estado.${tipo}.${ligada ? 'depois' : leve ? 'leve' : 'antes'}`, { n: Math.round(antes) });
}
function escreve({ tipo }, n) {
  if (tipo === 'contraste') return `${decimal(n)}:1`;
  if (tipo === 'botoes') return t(Math.round(n) === 1 ? 'medida.botao' : 'medida.botoes', { n: Math.round(n) });
  if (tipo === 'imagem') return t('medida.imagem');
  return `${Math.round(n)} px`;
}
const meta = ({ tipo, minimo, outro }) => t(`meta.${tipo}`, { n: tipo === 'contraste' ? escreve({ tipo }, minimo).replace(/[.,]0:/, ':') : outro });

const LUGARES = 5;
function lugares({ tipo, els, pai }) {
  const alvos = tipo === 'alturas' || tipo === 'espacos' ? [pai] : els;
  const linhas = alvos.slice(0, LUGARES).map((el) => {
    const texto = tipo === 'alturas' || tipo === 'espacos' ? '' : (el.textContent || el.value || '').trim().replace(/\s+/g, ' ');
    const extra = tipo === 'imagem' ? ` (src="${el.getAttribute('src').slice(0, 120)}")` : texto && ` ("${texto.length > 60 ? `${texto.slice(0, 60)}…` : texto}")`;
    return seletorLimpo(el) + extra;
  });
  if (alvos.length > LUGARES) linhas.push(t('prompt.mais', { n: alvos.length - LUGARES }));
  return linhas;
}

const paginaAtual = () => t('prompt.pagina', { pagina: decodeURIComponent(location.protocol === 'file:' ? location.pathname.split('/').pop() : location.pathname) });

function tecnicoDe(m) { // para o "Detalhes técnicos"
  const medida = m.tipo !== 'imagem' && `${escreve(m, m.antes)} (${meta(m)})`;
  return [medida, m.folha && `${t('agora.previa')}: ${escreve(m, m.depois)}`].filter(Boolean).join(' · ');
}
const lugarDe = (m) => escreveOrigem(m.pai ?? m.els[0]) ?? seletorLimpo(m.pai ?? m.els[0]);
const arquivosDe = ({ els, pai }) => [...new Set((pai ? [pai] : els).slice(0, LUGARES).map(escreveOrigem).filter(Boolean))].join(', ');

function promptDe(lista) {
  const itens = lista.map((m, i) => {
    const onde = lugares(m);
    const arquivos = arquivosDe(m);
    return [
      `${i + 1}. ${nome(m)} (${pecaTecnica(m)})`,
      arquivos && `   ${t('pedido.componente')} ${arquivos}`,
      onde.length === 1 ? `   ${t('prompt.onde')} ${onde[0]}` : `   ${t('prompt.onde')}\n${onde.map((l) => `   - ${l}`).join('\n')}`,
      `   ${t('prompt.problema')} ${t(`problema.${m.tipo}`, { n: Math.round(m.antes), tela: tela().largura })}`,
      m.tipo !== 'imagem' && `   ${t(m.folha ? 'prompt.medido' : 'prompt.medido.so', { antes: escreve(m, m.antes), depois: escreve(m, m.depois) })}`,
      `   ${t('prompt.mudanca')} ${t(`mudanca.${m.mudanca?.chave ?? m.tipo}`, m.mudanca?.valores)}`,
    ].filter(Boolean).join('\n');
  });
  const cabeca = t(lista.length === 1 ? 'prompt.inicio.um' : 'prompt.inicio', { n: lista.length });
  return [cabeca, paginaAtual(), ...itens, t('prompt.fim')].join('\n\n');
}

/* ---------- peças do Raio-X ---------- */
function explica(tipo) {
  const [nomeTraduzido, texto, ...sugestoes] = t(`peca.${tipo}`).split('|');
  return { nome: nomeTraduzido, texto, sugestoes };
}
function detalhe({ tipo }, m) { // as medidas numa linha; padding e margem têm botão próprio
  if (tipo === 'padding' || tipo === 'margin') return m[tipo];
  if (tipo === 'gutter') return m.gap;
  return [m.tamanho, m.fonte && t('detalhe.fonte', { n: m.fonte }), m.cor && t('detalhe.cor', { n: m.cor }), m.fundo && t('detalhe.fundo', { n: m.fundo })].filter(Boolean).join(' · ');
}
function promptDaPeca(peca, pedidos) {
  const { el, tipo } = peca;
  const m = medidasDe(peca);
  const origem = escreveOrigem(el);
  const texto = (el.innerText ?? '').trim().replace(/\s+/g, ' ');
  const espacos = ['gutter', 'padding', 'margin'].includes(tipo) ? `${NOME_TECNICO[tipo]} ${detalhe(peca, m)}`
    : [detalhe(peca, m), m.padding !== '0px' && `padding ${m.padding}`, m.margin !== '0px' && `margin ${m.margin}`, m.gap && `gap ${m.gap}`, m.raio && `border-radius ${m.raio}`].filter(Boolean).join(' · ');
  return [
    t('pedido.ajuste', { nome: nomeCompleto(tipo), explica: explica(tipo).texto }),
    [
      paginaAtual(),
      origem && `${t('pedido.componente')} ${origem}`,
      `${t('prompt.onde')} ${seletorLimpo(el)}`,
      texto && texto.length <= 90 && `${t('pedido.texto')} "${texto}"`,
      `${t('pedido.atual')} ${espacos}`,
    ].filter(Boolean).join('\n'),
    pedidos.length === 1 ? `${t('pedido.pedido')} ${pedidos[0]}` : `${t('pedido.pedido')}\n${pedidos.map((p) => `- ${p}`).join('\n')}`,
    t('pedido.fim'),
  ].join('\n\n');
}
return { nome, pecaTecnica, nomeCompleto, nomeEmPartes, peca, situacao, escreve, meta, tecnicoDe, lugarDe, promptDe, explica, detalhe, promptDaPeca };
})();

// src/copiar.js
const m28 = (() => {
// Copia um texto. Fora de https ou localhost o navegador bloqueia o caminho novo; aí vale o antigo.
const { cria } = m10;

async function copiar(texto, raiz) {
  try {
    await navigator.clipboard.writeText(texto);
    return true;
  } catch {
    const campo = cria('textarea', { class: 'fora', readonly: true, 'aria-hidden': 'true', tabindex: -1 });
    campo.value = texto;
    raiz.append(campo);
    campo.select();
    const deu = document.execCommand('copy');
    campo.remove();
    return deu;
  }
}
return { copiar };
})();

// src/recibo.js
const m29 = (() => {
// O que aparece depois de copiar: o texto do prompt, para conferir ou copiar à mão.
const { copiar } = m28;
const { cria } = m10;
const { t } = m8;

function criaRecibo({ comTexto, aoMudar }) {
  let resultado = null; // [texto, copiou?]
  let devolveFoco = null;
  const titulo = cria('h2');
  const texto = comTexto(cria('pre', { tabindex: 0 }), 'recibo.texto', 'aria-label');
  const voltar = comTexto(cria('button', { class: 'acao', type: 'button', click: () => { fecha(); devolveFoco?.focus({ preventScroll: true }); } }), 'recibo.voltar');
  const elemento = cria('div', { class: 'recibo', hidden: true }, cria('div', { role: 'status' }, titulo, comTexto(cria('p'), 'recibo.explica')), texto, voltar);

  async function mostra(prompt, botao) {
    devolveFoco = botao;
    resultado = [prompt, await copiar(prompt, elemento.getRootNode().querySelector('.raiz'))];
    aoMudar();
    voltar.focus({ preventScroll: true });
  }
  function fecha() {
    if (!resultado) return;
    resultado = null;
    aoMudar();
  }
  function pinta(visivel) {
    elemento.hidden = !visivel || !resultado;
    if (!resultado) return;
    titulo.textContent = t(resultado[1] ? 'recibo.copiado' : 'recibo.copie');
    [texto.textContent] = resultado;
  }
  return { elemento, mostra, fecha, pinta, aberto: () => Boolean(resultado) };
}
return { criaRecibo };
})();

// src/tecnico.js
const m30 = (() => {
// "Detalhes técnicos": código e medidas ficam aqui, fechados, para não assustar quem não programa.
const { cria } = m10;

function criaTecnico(comTexto, ...filhos) {
  return cria('details', { class: 'tecnico' }, comTexto(cria('summary'), 'tecnico.rotulo'), cria('div', {}, ...filhos));
}
return { criaTecnico };
})();

// src/ficha.js
const m31 = (() => {
// A ficha do Raio-X no painel: a lista das peças da tela e, ao escolher uma, o que ela é e o pedido para a IA.
const { buscar } = m25;
const { escreveOrigem } = m26;
const { cria } = m10;
const { detalhe, explica, nomeCompleto, nomeEmPartes, promptDaPeca } = m27;
const { idiomaAtual, t } = m8;
const { seletorLimpo } = m15;
const { NOME_TECNICO, ORDEM, medidasDe } = m24;
const { criaRecibo } = m29;
const { criaTecnico } = m30;

function criaFicha({ comTexto, icone, raiox, aoTrocar }) {
  const recibo = criaRecibo({ comTexto, aoMudar: () => pinta() });

  /* nada escolhido: a lista */
  const titulo = cria('h2');
  const apoio = cria('p');
  const lista = comTexto(cria('div', { class: 'fichas', role: 'group' }), 'ficha.lista', 'aria-label');
  const campo = cria('input', { type: 'search', class: 'busca', autocomplete: 'off', spellcheck: 'false', input: () => pinta() });
  comTexto(campo, 'busca.exemplo', 'placeholder');
  comTexto(campo, 'busca.rotulo', 'aria-label');
  const resultados = cria('div', { class: 'resultados', role: 'status' });
  const geral = cria('div', { class: 'geral' }, cria('div', { class: 'resumo', role: 'status' }, titulo, apoio), campo, lista, resultados);

  /* uma peça escolhida */
  const voltar = comTexto(cria('button', { class: 'redondo', type: 'button', click: () => raiox.escolhe(null) }, icone('antes')), 'ficha.voltar', 'aria-label');
  comTexto(voltar, 'ficha.voltar', 'title');
  const nome = cria('h2');
  const traducao = cria('p', { class: 'traducao' });
  const explicacao = cria('p', { class: 'explica' });
  const onde = cria('p', { class: 'onde' });
  const medidas = cria('p', { class: 'medidas' });
  const caminhos = cria('div', { class: 'fichas' });
  const sugestoes = comTexto(cria('div', { class: 'fichas', role: 'group' }), 'ficha.sugestoes', 'aria-label');
  const pedido = cria('textarea', { rows: 1, input: () => pintaCopiar() });
  comTexto(pedido, 'ficha.pedido', 'placeholder');
  comTexto(pedido, 'ficha.pedido', 'aria-label');
  const uma = cria('div', { class: 'uma' },
    cria('div', { class: 'cabeca' }, voltar, cria('div', { role: 'status' }, nome, traducao, explicacao)),
    comTexto(cria('h3'), 'ficha.pergunta'), sugestoes, pedido,
    criaTecnico(comTexto, onde, medidas, caminhos));
  const copiar = cria('button', { class: 'acao larga', type: 'button', click: copia });

  const marcadas = new Set(); // sugestões escolhidas, pela posição
  let dona = null;
  let numero = 0; // muda a cada peça escolhida
  let mostrando = false;

  const pedidos = () => {
    const { sugestoes: textos } = explica(dona.tipo);
    return [...[...marcadas].sort().map((i) => textos[i]), pedido.value.trim()].filter(Boolean);
  };
  function pintaCopiar() { // apagado, o botão diz o que falta
    copiar.disabled = !dona || pedidos().length === 0;
    copiar.textContent = t(copiar.disabled ? 'ficha.escolha' : 'ficha.copiar');
  }
  function copia() { recibo.mostra(promptDaPeca(dona, pedidos()), copiar); }

  const botao = (texto, aoClicar, atributos = {}) => cria('button', { class: 'ficha', type: 'button', click: aoClicar, ...atributos }, ...[texto].flat());

  const rotulo = (tipo, quantas = 1) => {
    const [verdadeiro, traduzido] = nomeEmPartes(tipo);
    return [verdadeiro, cria('span', {}, traduzido + (quantas > 1 ? ` ×${quantas}` : ''))];
  };
  // Só refaz os botões quando o conteúdo muda, para não tirar o foco de quem usa o teclado.
  const feitos = new Map();
  function repoe(no, chave, faz) {
    if (feitos.get(no) === chave) return;
    feitos.set(no, chave);
    no.replaceChildren(...faz());
  }
  function pintaLista(pecas, pronto) {
    titulo.textContent = t(!pronto ? 'painel.olhando' : pecas.length ? 'painel.raio-x' : 'ficha.nada');
    apoio.textContent = t(!pronto ? 'painel.olhando.apoio' : pecas.length ? 'painel.raio-x.apoio' : 'ficha.nada.apoio');
    const tipos = [...ORDEM, 'container'].map((tipo) => [tipo, pecas.filter((peca) => peca.tipo === tipo)]).filter(([, achadas]) => achadas.length);
    repoe(lista, idiomaAtual() + tipos.map(([tipo, achadas]) => tipo + achadas.length), () => tipos.map(([tipo, achadas]) => botao(
      rotulo(tipo, achadas.length),
      () => raiox.escolhe(raiox.estado().pecas.find((peca) => peca.tipo === tipo) ?? null, true), { title: explica(tipo).texto },
    )));
  }
  function pintaBusca(pecas) {
    const procura = campo.value.trim();
    const achados = procura ? buscar(procura) : [];
    lista.hidden = Boolean(procura);
    resultados.hidden = !procura;
    const naPagina = (tipo) => pecas.filter((peca) => peca.tipo === tipo).length;
    repoe(resultados, `${idiomaAtual()} ${Boolean(procura)} ${achados.map((tipo) => tipo + naPagina(tipo))}`, () => (achados.length ? achados.map((tipo) => {
      const quantas = naPagina(tipo);
      const conteudo = [cria('strong', {}, ...rotulo(tipo)), cria('small', {}, explica(tipo).texto),
        cria('small', { class: 'onde-esta' }, quantas ? t('busca.mostrar') : t('busca.fora'))];
      return quantas ? cria('button', { class: 'achado', type: 'button', click: () => raiox.escolhe(raiox.estado().pecas.find((peca) => peca.tipo === tipo) ?? null, true) }, ...conteudo)
        : cria('div', { class: 'achado fora-daqui' }, ...conteudo);
    }) : [cria('p', {}, t('busca.nada'))]));
  }
  function pintaUma(peca) {
    const { nome: chamado, texto, sugestoes: textos } = explica(peca.tipo);
    const m = medidasDe(peca);
    nome.textContent = NOME_TECNICO[peca.tipo];
    traducao.textContent = chamado;
    traducao.hidden = chamado === NOME_TECNICO[peca.tipo];
    explicacao.textContent = texto;
    onde.textContent = escreveOrigem(peca.el) ?? seletorLimpo(peca.el);
    onde.title = onde.textContent;
    medidas.textContent = detalhe(peca, m);
    const pai = raiox.dentroDe(peca);
    const espacos = peca.tipo === 'padding' || peca.tipo === 'margin' || peca.tipo === 'gutter' ? [] : ['padding', 'margin'].filter((tipo) => m[tipo] !== '0px');
    repoe(caminhos, `${idiomaAtual()} ${pai?.tipo} ${espacos.map((tipo) => tipo + m[tipo])}`, () => [
      ...(pai ? [botao(t('ficha.dentro', { peca: nomeCompleto(pai.tipo) }), () => raiox.escolhe(raiox.dentroDe(dona), true))] : []),
      ...espacos.map((tipo) => botao(rotulo(tipo), () => raiox.escolhe({ tipo, el: dona.el }))),
    ]);
    caminhos.hidden = !caminhos.childElementCount;
    repoe(sugestoes, `${idiomaAtual()} ${peca.tipo} ${numero}`, () => textos.map((frase, i) => botao(frase, ({ currentTarget }) => {
      if (!marcadas.delete(i)) marcadas.add(i);
      currentTarget.setAttribute('aria-pressed', marcadas.has(i));
      pintaCopiar();
    }, { 'aria-pressed': String(marcadas.has(i)) })));
  }
  function pinta(ativa = mostrando) { // ativa: o Raio-X está à vista no painel
    mostrando = ativa;
    const { pecas, escolhida, pronto } = raiox.estado();
    const mudou = escolhida?.el !== dona?.el || escolhida?.tipo !== dona?.tipo;
    if (mudou) {
      marcadas.clear();
      pedido.value = '';
      dona = escolhida;
      numero += 1;
      if (recibo.aberto()) return recibo.fecha(); // volta aqui já sem recibo
    }
    const noRecibo = recibo.aberto();
    recibo.pinta(ativa);
    geral.hidden = !ativa || noRecibo || Boolean(escolhida);
    uma.hidden = !ativa || noRecibo || !escolhida;
    copiar.hidden = uma.hidden;
    aoTrocar(!uma.hidden);
    if (!ativa) return;
    if (escolhida) pintaUma(escolhida);
    else {
      pintaLista(pecas, pronto);
      pintaBusca(pecas);
    }
    pintaCopiar();
  }
  function volta() { // Esc: fecha o recibo, depois a peça; devolve false se não havia o que fechar
    if (recibo.aberto()) recibo.fecha();
    else if (raiox.estado().escolhida) raiox.escolhe(null);
    else if (campo.value) {
      campo.value = '';
      pinta();
    } else return false;
    return true;
  }
  raiox.aoMudar(() => pinta());
  return { elementos: [geral, uma, recibo.elemento, copiar], pinta, volta, fechaRecibo: recibo.fecha };
}
return { criaFicha };
})();

// src/medidor.js
const m32 = (() => {
// O Medidor: uma melhoria por vez, com o anel, a situação em palavras, a prévia e o pedido para a IA.
const { criaAnel } = m11;
const { lugarDe, nome, peca, promptDe, situacao, tecnicoDe } = m27;
const { cria } = m10;
const { t } = m8;
const { alternar, comPrevia, emPrevia, escolhidas, focar, ignorar, melhorias, tirarTudo } = m19;
const { criaRecibo } = m29;
const { criaTecnico } = m30;

function criaMedidor({ comTexto, icone, destaque, regra }) {
  const titulo = cria('h2');
  const apoio = cria('p');
  const palavra = cria('output');
  const alvo = cria('small');
  const anel = criaAnel({ escala: true, aoEscolher: (i) => vai(melhorias().lista[i]) });
  const acao = cria('button', { class: 'acao', type: 'button', click: age });
  const seta = (icon, chave, passo) => {
    const botao = comTexto(cria('button', { class: 'redondo', type: 'button', click: () => anda(passo) }, icone(icon)), chave, 'aria-label');
    return comTexto(botao, chave, 'title');
  };
  const passos = cria('div', { class: 'passos' }, seta('antes', 'medidor.antes', -1), acao, seta('depois', 'medidor.depois', 1));
  const ligadas = cria('strong');
  const total = cria('span');
  const tirar = cria('button', { class: 'redondo tirar', type: 'button', click: () => { tirarTudo(); destaque.some(); } }, icone('desfazer'));
  comTexto(tirar, 'medidor.tirar', 'aria-label');
  comTexto(tirar, 'medidor.tirar', 'title');
  const copiarTudo = comTexto(cria('button', { class: 'acao', type: 'button', click: () => copia(escolhidas()) }), 'medidor.copiar');
  const conta = cria('div', { class: 'conta' },
    cria('p', { class: 'contagem' }, cria('span', {}, ligadas, total), comTexto(cria('small'), 'medidor.previa')), tirar, copiarTudo);

  const recibo = criaRecibo({ comTexto, aoMudar: () => pinta() });

  const disco = cria('div', { class: 'disco' }, anel.svg, cria('div', { class: 'miolo' }, palavra, alvo));
  const medida = cria('p');
  const lugar = cria('p', { class: 'onde' });
  const dispensa = comTexto(cria('button', { class: 'ignorar', type: 'button', click: dispensar }), 'medidor.ignorar');
  const tecnico = cria('div', { class: 'mais' }, criaTecnico(comTexto, medida, lugar), dispensa);
  const tela = cria('div', { class: 'resumo' }, cria('div', { role: 'status' }, titulo, apoio), disco);

  let dispensou = false; // acabou de ignorar: o rodapé diz como trazer de volta
  function dispensar() {
    dispensou = true;
    destaque.some();
    ignorar(melhorias().foco);
    if (passos.hidden) tela.closest('.painel').focus({ preventScroll: true });
  }
  function vai(melhoria) {
    dispensou = false;
    focar(melhoria);
    destaque.mostra(melhoria, true);
  }
  function anda(passo) {
    const { lista, foco } = melhorias();
    vai(lista[(lista.indexOf(foco) + passo + lista.length) % lista.length]);
  }
  function age() {
    const { foco } = melhorias();
    dispensou = false;
    if (!foco.folha) return void copia([foco]);
    alternar(foco);
    destaque.mostra(foco, true);
  }
  function copia(lista) { recibo.mostra(promptDe(lista), copiarTudo.disabled ? acao : copiarTudo); }

  let mostrando = false;
  function pinta(ativo = mostrando) { // ativo: o modo Melhorias está à vista
    mostrando = ativo;
    const { lista, foco, olhou } = melhorias();
    tela.hidden = !ativo || recibo.aberto();
    passos.hidden = tela.hidden || !foco;
    conta.hidden = passos.hidden;
    tecnico.hidden = passos.hidden;
    recibo.pinta(ativo);
    const nadaLigado = !conta.hidden && comPrevia().length > 0 && escolhidas().length === 0;
    if (ativo) regra.textContent = t(dispensou && !recibo.aberto() ? 'medidor.ignorado' : nadaLigado ? 'medidor.ligue' : 'painel.regra');
    anel.pinta(lista.map((m) => ({ ligado: emPrevia(m), vazio: !m.folha, foco: m === foco })));
    palavra.classList.toggle('grande', !foco);
    if (!foco) {
      titulo.textContent = t(olhou ? 'painel.vazio' : 'painel.olhando');
      apoio.textContent = t(olhou ? 'painel.vazio.apoio' : 'painel.olhando.apoio');
      palavra.textContent = olhou ? '0' : '…';
      alvo.textContent = '';
      return;
    }
    const ligada = emPrevia(foco);
    titulo.textContent = nome(foco);
    apoio.textContent = peca(foco);
    palavra.textContent = situacao(foco, ligada);
    alvo.textContent = t(!foco.folha ? 'medida.imagem' : ligada ? 'agora.previa' : 'agora.hoje');
    medida.textContent = tecnicoDe(foco);
    lugar.textContent = lugarDe(foco);
    lugar.title = lugar.textContent;
    acao.textContent = t(!foco.folha ? 'medidor.copiar.este' : ligada ? 'medidor.tirar.este' : 'medidor.ver');
    if (foco.folha) acao.setAttribute('aria-pressed', ligada);
    else acao.removeAttribute('aria-pressed');
    const quantas = escolhidas().length;
    ligadas.textContent = quantas;
    total.textContent = `/${comPrevia().length}`;
    tirar.disabled = quantas === 0;
    copiarTudo.disabled = quantas === 0;
  }
  return { elementos: [tela, passos, tecnico, recibo.elemento, conta], pinta, fechaRecibo: recibo.fecha, noRecibo: recibo.aberto };
}
return { criaMedidor };
})();

// src/pedacos.js
const m33 = (() => {
// Trabalho longo em pedaços curtos, nas folgas do navegador, para a página nunca travar.
const PEDACO = 8; // ms por vez
const quandoDer = (tarefa) => (window.requestIdleCallback ? requestIdleCallback(tarefa, { timeout: 800 }) : setTimeout(tarefa, 16));

// Roda um gerador até o fim. "vale" é conferido a cada pedaço: se der falso, desiste.
function emPedacos(passos, vale, aoFim) {
  let gasto = 0;
  const pedaco = () => {
    if (!vale()) return;
    const inicio = performance.now();
    let passo;
    do passo = passos.next(); while (!passo.done && performance.now() - inicio < PEDACO);
    gasto += performance.now() - inicio;
    if (passo.done) aoFim(passo.value, gasto);
    else quandoDer(pedaco);
  };
  quandoDer(pedaco);
}
return { emPedacos };
})();

// src/vigia.js
const m34 = (() => {
// O vigia: olha a página quando ela muda, em pedaços curtos, e descansa quando nada acontece.
const { aoMudarEstado, estado } = m13;
const { esquece, experimenta, folhaDe, noOriginal, podeMostrar } = m16;
const { definirMelhorias, escolhidas, ignorada, melhorias } = m19;
const { emPedacos } = m33;
const { REGRAS, alvosDe, novoOlhar } = m18;

const CALMARIA = 500; // ms sem mudanças antes de olhar
const PACIENCIA = 3000; // página que nunca para de mudar: olha mesmo assim
const MAXIMO = 12;

let ligado = false;
let relogio = 0;
let desde = 0; // primeira mudança ainda não olhada
let custo = 0; // duração do último olhar, para não insistir em página pesada
let rodada = 0; // olhar em andamento; um novo cancela o anterior
let esperas = 0;

function agenda() {
  if (!ligado || document.hidden) return;
  desde ||= performance.now();
  clearTimeout(relogio);
  const cansou = performance.now() - desde > PACIENCIA;
  relogio = setTimeout(comeca, Math.max(cansou ? 0 : CALMARIA, custo * 20));
}

// Medir no meio de uma animação daria número errado, e interrompê-la poderia atrapalhar a página.
const animando = () => document.getAnimations().some((a) => a.playState === 'running'
  && a.effect?.target?.getRootNode() === document && a.effect.getComputedTiming().endTime !== Infinity);

function comeca() {
  if (!ligado) return;
  if (animando() && ++esperas < 8) {
    relogio = setTimeout(comeca, CALMARIA);
    return;
  }
  esperas = 0;
  desde = 0;
  const minha = ++rodada;
  let gasto = 0;
  const termina = (lista) => {
    custo = gasto;
    definirMelhorias(lista);
  };
  if (escolhidas().length) { // há prévia na tela: mede tudo de uma vez, no original
    const inicio = performance.now();
    const lista = noOriginal(() => ateOFim(olha()), escolhidas().flatMap(alvosDe).filter((el) => el.isConnected));
    gasto = performance.now() - inicio;
    termina(lista);
    return;
  }
  const vale = () => {
    if (minha !== rodada || !ligado) return false;
    if (!escolhidas().length) return true;
    agenda(); // ligaram uma prévia no meio do caminho
    return false;
  };
  emPedacos(olha(), vale, (lista, total) => {
    gasto = total;
    termina(lista);
  });
}
function ateOFim(passos) {
  let passo;
  do passo = passos.next(); while (!passo.done);
  return passo.value;
}

function* olha() {
  const olhar = Object.assign(novoOlhar(), { repetir: agenda });
  const antigas = new Map(melhorias().lista.map((m) => [m.id, m]));
  const lista = [];
  for (const regra of REGRAS) {
    for (const candidata of yield* regra.procura(olhar)) {
      yield;
      if (lista.length < MAXIMO && candidata.els.every((el) => el.isConnected) && !ignorada({ ...candidata, tipo: regra.tipo })) lista.push(noOriginal(() => confirma(regra, candidata, antigas.get(candidata.id))));
    }
  }
  return lista;
}

const larguraDaPagina = () => document.documentElement.scrollWidth;

// Experimenta cada proposta e só oferece a prévia que resolve de verdade, sem estourar a página.
function confirma(regra, candidata, antiga) {
  const melhoria = { ...candidata, tipo: regra.tipo, antes: regra.mede(candidata), folha: null };
  melhoria.depois = melhoria.antes;
  const largura = larguraDaPagina();
  for (const proposta of regra.propostas(candidata)) {
    melhoria.mudanca ??= proposta; // serve ao prompt mesmo sem prévia
    if (!podeMostrar()) break;
    const folha = antiga?.folha && antiga.mudanca.css === proposta.css ? antiga.folha : folhaDe(proposta.css);
    const [depois, resolveu] = experimenta(folha, alvosDe(candidata), () => {
      const n = regra.mede(candidata);
      return [n, regra.passa(n, candidata) && larguraDaPagina() <= largura];
    });
    if (resolveu) return Object.assign(melhoria, { depois, folha, mudanca: proposta });
    esquece(folha);
  }
  return melhoria;
}

const observador = typeof MutationObserver === 'undefined' ? null : new MutationObserver(agenda);
const naMidia = (evento) => { if (evento.target?.matches?.('img, link')) agenda(); };

function liga() {
  ligado = true;
  observador.observe(document.documentElement, {
    childList: true, subtree: true, characterData: true, attributes: true,
    attributeFilter: ['class', 'style', 'src', 'href', 'hidden', 'open', 'disabled', 'aria-hidden', 'data-theme'],
  });
  addEventListener('resize', agenda, { passive: true });
  document.addEventListener('visibilitychange', agenda);
  document.addEventListener('load', naMidia, true);
  document.addEventListener('error', naMidia, true);
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', agenda);
  document.fonts?.ready.then(agenda);
  agenda();
}
function desliga() {
  ligado = false;
  rodada += 1;
  clearTimeout(relogio);
  desde = 0;
  observador.disconnect();
  removeEventListener('resize', agenda);
  document.removeEventListener('visibilitychange', agenda);
  document.removeEventListener('load', naMidia, true);
  document.removeEventListener('error', naMidia, true);
  matchMedia('(prefers-color-scheme: dark)').removeEventListener('change', agenda);
}

const olharDeNovo = agenda;

function iniciarVigia() {
  aoMudarEstado(({ modo }, antes) => {
    if (modo === antes.modo) return;
    if (antes.modo === 'monitorando') desliga();
    if (modo === 'monitorando') liga();
    if (modo === 'desligado') definirMelhorias([], false); // desligado: a página volta ao original
  });
  if (estado().modo === 'monitorando') liga();
}
return { olharDeNovo, iniciarVigia };
})();

// src/painel.js
const m35 = (() => {
// Painel do plugin (Medidor): compacto. Aqui ficam a moldura, os modos e os ajustes; as melhorias estão em medidor.js.
const { cria } = m10;
const { criaFicha } = m31;
const { capturar, comoTeclas, nomesDosModificadores } = m9;
const { aoMudarEstado, estado, mudarModo } = m13;
const { criaMedidor } = m32;
const { aoMudarMelhorias, ignorados, lembrarIgnorados, melhorias } = m19;
const { CANTOS, IDIOMAS, gravar, preferencias } = m1;
const { olharDeNovo } = m34;
const { CODIGO_HTML, aoMudarIdioma, idiomaAtual, mudarIdioma, t } = m8;

const NOME_DO_IDIOMA = { pt: ['PT', 'Português'], en: ['EN', 'English'], zh: ['中文', '简体中文'] };
const MODOS_EM_ORDEM = ['monitorando', 'raio-x', 'desligado'];
const ICONES = {
  monitorando: 'M2.5 12C6 7 9 5.5 12 5.5S18 7 21.5 12C18 17 15 18.5 12 18.5S6 17 2.5 12ZM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z',
  'raio-x': 'M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M8 12h8',
  desligado: 'M12 4v8M7.5 7a7 7 0 1 0 9 0',
  ajustes: 'M4 8h9m4 0h3M4 16h3m4 0h9M15 6a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM9 14a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z',
  fechar: 'M6.5 6.5l11 11M17.5 6.5l-11 11',
  antes: 'm14.5 6-6 6 6 6',
  depois: 'm9.5 6 6 6-6 6',
  desfazer: 'M8.5 5 5 8.5 8.5 12M5.5 8.5H14a5 5 0 0 1 0 10H8',
};
const icone = (nome) => cria('svg', { class: 'icone', viewBox: '0 0 24 24', 'aria-hidden': 'true' }, cria('path', { d: ICONES[nome] }));

function criaPainel({ aoFechar, aoEscolherCanto, destaque, raiox }) {
  const textos = []; // [nó, chave, atributo?]: repintados quando o idioma muda
  const comTexto = (no, chave, atributo) => {
    textos.push([no, chave, atributo]);
    return no;
  };

  // Grupo de opções com input radio de verdade: setas do teclado e leitor de tela já funcionam.
  function opcoes({ nome, classe, chaveRotulo, valores, conteudo, aoEscolher }) {
    const campos = new Map();
    const grupo = comTexto(cria('div', { class: classe, role: 'radiogroup' }), chaveRotulo, 'aria-label');
    for (const valor of valores) {
      const campo = cria('input', { type: 'radio', name: `oc-${nome}`, value: valor, change: () => aoEscolher(valor) });
      campos.set(valor, campo);
      grupo.append(cria('label', { class: 'opcao', 'data-valor': valor }, campo, ...conteudo(valor, campo)));
    }
    return { grupo, marca: (valor) => { campos.get(valor).checked = true; } };
  }

  const idiomas = opcoes({
    nome: 'idioma', classe: 'idiomas', chaveRotulo: 'idioma.rotulo', valores: IDIOMAS, aoEscolher: mudarIdioma,
    conteudo: (valor, campo) => {
      campo.setAttribute('aria-label', NOME_DO_IDIOMA[valor][1]);
      return [cria('span', { lang: CODIGO_HTML[valor] }, NOME_DO_IDIOMA[valor][0])];
    },
  });

  const modos = opcoes({
    nome: 'modo', classe: 'modos', chaveRotulo: 'modo.rotulo', valores: MODOS_EM_ORDEM, aoEscolher: mudarModo,
    conteudo: (valor, campo) => {
      const chave = valor === 'monitorando' ? 'painel.melhorias' : `modo.${valor}`;
      comTexto(campo, chave, 'aria-label');
      comTexto(campo, chave, 'title');
      return [icone(valor)];
    },
  });
  const regra = cria('p', { 'aria-live': 'polite' });
  const medidor = criaMedidor({ comTexto, icone, destaque, regra });
  const ficha = criaFicha({ comTexto, icone, raiox, aoTrocar: mostraFicha });

  const cantos = opcoes({
    nome: 'canto', classe: 'tela', chaveRotulo: 'canto.rotulo', valores: CANTOS, aoEscolher: aoEscolherCanto,
    conteudo: (valor, campo) => {
      comTexto(campo, `canto.${valor}`, 'aria-label');
      return [cria('i')];
    },
  });

  /* --- trocar atalho --- */
  let encerrarCaptura = null;
  const teclas = cria('span', { class: 'teclas' });
  const recado = cria('p', { class: 'recado', role: 'status' });
  const trocar = cria('button', { class: 'acao', type: 'button', click: () => (encerrarCaptura ? terminaCaptura() : comecaCaptura()) });

  const mostraTeclas = (atalho) => teclas.replaceChildren(...comoTeclas(atalho).map((tecla) => cria('kbd', {}, tecla)));

  function comecaCaptura() {
    recado.textContent = t('atalho.aperte');
    teclas.replaceChildren();
    encerrarCaptura = capturar({
      aoApertar: mostraTeclas,
      aoRecusar(motivo, atalho) {
        mostraTeclas(atalho);
        const { alt, ctrl, meta } = nomesDosModificadores();
        recado.textContent = t(`atalho.${motivo}`, {
          teclas: comoTeclas(atalho).join(' + '),
          modificadores: `${alt}, ${ctrl} ${t('lista.ou')} ${meta}`,
        });
      },
      aoConcluir(atalho) {
        gravar({ atalho });
        terminaCaptura(t('atalho.salvo', { teclas: comoTeclas(atalho).join(' + ') }));
      },
      aoCancelar: () => terminaCaptura(),
    });
    pinta();
  }

  function terminaCaptura(mensagem = '') {
    encerrarCaptura?.();
    encerrarCaptura = null;
    recado.textContent = mensagem;
    pinta();
  }

  const desliga = cria('input', { type: 'checkbox', role: 'switch', change: () => gravar({ atalhoDesliga: desliga.checked }) });

  /* --- montagem --- */
  const abreAjustes = comTexto(cria('button', { class: 'redondo', type: 'button', 'aria-expanded': 'false', click: () => mostraAjustes(ajustes.hidden) },
    icone('ajustes')), 'painel.ajustes', 'aria-label');
  const aviso = cria('div', { class: 'resumo', role: 'status' }, comTexto(cria('h2'), 'painel.desligado'), comTexto(cria('p'), 'painel.desligado.apoio'));
  const quantosIgnorados = cria('h3');
  const linhaIgnorados = cria('div', { class: 'linha' }, cria('span', {}, quantosIgnorados, comTexto(cria('small'), 'ignorados.explica')),
    comTexto(cria('button', { class: 'acao', type: 'button', click: () => { lembrarIgnorados(); olharDeNovo(); abreAjustes.focus({ preventScroll: true }); } }), 'ignorados.voltar'));
  const ajustes = cria('div', { class: 'ajustes', hidden: true },
    cria('div', { class: 'linha' },
      comTexto(cria('h3'), 'atalho.rotulo'),
      cria('div', { class: 'atalho' }, teclas, trocar)),
    recado,
    cria('label', { class: 'linha' },
      cria('span', {}, comTexto(cria('b'), 'atalho.desliga'), comTexto(cria('small'), 'atalho.desliga.explica')),
      desliga),
    cria('div', { class: 'linha' },
      cria('span', {}, comTexto(cria('h3'), 'canto.rotulo'), comTexto(cria('small'), 'canto.explica')),
      cantos.grupo),
    cria('div', { class: 'linha' }, comTexto(cria('h3'), 'idioma.rotulo'), idiomas.grupo),
    linhaIgnorados);

  const painel = cria('section', { class: 'painel', role: 'dialog', 'aria-label': 'Olho Clínico', tabindex: -1, hidden: true },
    cria('header', {},
      modos.grupo,
      abreAjustes,
      comTexto(cria('button', { class: 'redondo', type: 'button', click: () => fechar() }, icone('fechar')), 'painel.fechar', 'aria-label')),
    aviso,
    ...medidor.elementos.slice(0, -1),
    ...ficha.elementos.slice(0, -1),
    ajustes,
    cria('footer', {}, medidor.elementos.at(-1), ficha.elementos.at(-1), regra));

  let naFicha = false;
  function mostraFicha(aberta) { // na ficha nada está em prévia, então a frase do rodapé dá lugar
    regra.hidden = aberta;
    if (aberta === naFicha) return;
    naFicha = aberta;
    painel.scrollTop = 0;
    painel.focus({ preventScroll: true }); // o botão clicado sumiu; sem isso o Esc não chegaria aqui
  }
  function fechaRecibos() {
    medidor.fechaRecibo();
    ficha.fechaRecibo();
  }
  function mostraAjustes(mostrar) {
    if (!mostrar) terminaCaptura();
    ajustes.hidden = !mostrar;
    abreAjustes.setAttribute('aria-expanded', mostrar);
    if (mostrar) fechaRecibos();
    pintaTela();
  }

  painel.addEventListener('keydown', (evento) => {
    if (evento.key !== 'Escape') return;
    if (!ajustes.hidden) fechar();
    else if (medidor.noRecibo()) medidor.fechaRecibo();
    else if (!ficha.volta()) fechar();
  });

  // Uma tela por vez: ajustes, melhorias, Raio-X ou o aviso de desligado.
  function pintaTela() {
    const { modo } = estado();
    regra.textContent = t('painel.regra');
    const n = ignorados().length;
    linhaIgnorados.hidden = n === 0;
    quantosIgnorados.textContent = t(n === 1 ? 'ignorados.um' : 'ignorados.varios', { n });
    medidor.pinta(ajustes.hidden && modo === 'monitorando');
    ficha.pinta(ajustes.hidden && modo === 'raio-x');
    aviso.hidden = !ajustes.hidden || modo !== 'desligado';
  }

  function pinta() {
    const { atalho, atalhoDesliga, cantoBotao } = preferencias();
    painel.lang = CODIGO_HTML[idiomaAtual()];
    for (const [no, chave, atributo] of textos) {
      if (atributo) no.setAttribute(atributo, t(chave));
      else no.textContent = t(chave);
    }
    idiomas.marca(idiomaAtual());
    modos.marca(estado().modo);
    cantos.marca(cantoBotao);
    pintaTela();
    trocar.textContent = t(encerrarCaptura ? 'atalho.cancelar' : 'atalho.trocar');
    teclas.toggleAttribute('data-ouvindo', Boolean(encerrarCaptura));
    if (!encerrarCaptura) mostraTeclas(atalho);
    desliga.checked = atalhoDesliga;
  }

  function abrir() {
    painel.hidden = false;
    pinta();
    painel.focus({ preventScroll: true });
    const { foco } = melhorias();
    if (foco && estado().modo === 'monitorando') destaque.mostra(foco);
  }

  function fechar() {
    if (painel.hidden) return;
    const focoAqui = painel.contains(painel.getRootNode().activeElement);
    painel.hidden = true;
    destaque.some();
    fechaRecibos();
    raiox.escolhe(null);
    mostraAjustes(false);
    pinta();
    aoFechar({ focoAqui });
  }

  aoMudarIdioma(() => {
    if (encerrarCaptura) terminaCaptura();
    recado.textContent = '';
    pinta();
  });
  aoMudarEstado(({ modo }, antes) => {
    if (modo !== antes.modo) {
      fechaRecibos();
      destaque.some();
    }
    pinta();
  });
  aoMudarMelhorias(pintaTela);
  pinta();

  return { elemento: painel, abrir, fechar, pinta, aberto: () => !painel.hidden };
}
return { criaPainel };
})();

// src/raiox.js
const m36 = (() => {
// O Raio-X: uma camada por cima da página com o nome das peças. Só desenha; a página não recebe nada.
const { cria } = m10;
const { emPedacos } = m33;
const { nomeEmPartes } = m27;
const { aoMudarIdioma } = m8;
const { ORDEM, areasDaPeca, mapear } = m24;
const { novoOlhar } = m18;
const { tela } = m17;

const MAXIMO = 18; // etiquetas ao mesmo tempo
const POR_TIPO = 3;
const DISCRETAS = new Set(['button', 'input', 'grid', 'container', 'header']); // só ao passar o mouse
const GRANDES = new Set(['navbar', 'header', 'hero', 'section', 'footer', 'sidebar', 'modal', 'sticky', 'form']);
const REPETIDAS = new Set(['card', 'avatar', 'badge', 'title']);
const ESPACOS = new Set(['gutter', 'padding', 'margin']);

function criaRaioX({ hospedeiro, aoEscolher }) {
  const fixas = cria('div', { class: 'nomes' });
  const acesa = cria('div', { class: 'acesa' });
  const eleita = cria('div', { class: 'eleita' });
  const camada = cria('div', { class: 'raiox', hidden: true, 'aria-hidden': 'true', pointermove: passa, pointerleave: () => aponta(null), click: clica }, fixas, eleita, acesa);
  const ouvintes = new Set();
  const avisa = () => ouvintes.forEach((ouvinte) => ouvinte());

  let ligado = false;
  let pronto = false;
  let pecas = [];
  let porElemento = new Map();
  let escolhida = null;
  let sobre = null;
  let rodada = 0;

  /* --- reconhecer --- */
  let relogio = 0;
  let custo = 0; // página pesada é olhada com menos frequência
  const agenda = (espera = Math.max(400, custo * 20)) => {
    if (ligado && !document.hidden) relogio ||= setTimeout(mapeia, espera);
  };
  const remapeia = () => agenda();
  const observador = typeof MutationObserver === 'undefined' ? null : new MutationObserver(remapeia);

  function mapeia() {
    relogio = 0;
    const minha = ++rodada;
    emPedacos(mapear(novoOlhar()), () => ligado && minha === rodada, (lista, gasto) => {
      custo = gasto;
      pecas = lista;
      porElemento = new Map(lista.filter(({ tipo }) => tipo !== 'gutter').map((peca) => [peca.el, peca]));
      if (escolhida && !escolhida.el.isConnected) escolhida = null;
      if (sobre && !sobre.el.isConnected) sobre = null;
      pronto = true;
      arruma();
      avisa();
    });
  }

  /* --- desenhar --- */
  const etiqueta = (peca) => { // nome verdadeiro e, ao lado, a tradução
    const [nome, traducao] = nomeEmPartes(peca.tipo);
    return cria('b', {}, nome, cria('span', {}, traducao));
  };
  let vista = tela();
  const naTela = (r) => r.width > 0 && r.height > 0 && r.bottom > vista.c && r.top < vista.b && r.right > vista.e && r.left < vista.d;

  // Lugares possíveis para a etiqueta: peça grande, no canto de dentro; peça pequena, ao lado.
  function lugares(tipo, r, l, a) {
    const dentro = [[r.left, r.top], [r.right - l, r.top], [r.left, r.bottom - a]];
    const fora = [[r.right, r.top], [r.left, r.top - a], [r.left, r.bottom], [r.right - l, r.top - a]];
    if (tipo === 'cta' || tipo === 'form') return [fora[1], fora[3], fora[2], fora[0]];
    return GRANDES.has(tipo) ? dentro : tipo === 'card' || tipo === 'image' ? [...dentro, ...fora] : [...fora, dentro[1]];
  }
  // Escondida atrás de uma barra fixa ou de uma janela: não ganha nome.
  function aVista({ tipo, el }, r) {
    if (ESPACOS.has(tipo)) return true;
    const [e, d, c, b] = [Math.max(r.left, vista.e), Math.min(r.right, vista.d), Math.max(r.top, vista.c), Math.min(r.bottom, vista.b)];
    return [[0.5, 0.5], [0.1, 0.2], [0.9, 0.8], [0.1, 0.8]].some(([x, y]) => {
      const achado = document.elementsFromPoint(e + (d - e) * x, c + (b - c) * y).find((outro) => outro !== hospedeiro);
      return achado && (el.contains(achado) || getComputedStyle(el).pointerEvents === 'none');
    });
  }
  let postas = []; // [peça, nó, dx, dy]
  function escolheEtiquetas() {
    const conta = {};
    const grupos = {};
    return pecas.filter((peca) => {
      if (DISCRETAS.has(peca.tipo)) return false;
      const area = areasDaPeca(peca)[0];
      if (!area || !naTela(area) || !aVista(peca, area)) return false;
      if (REPETIDAS.has(peca.tipo)) { // de um grupo repetido, só a primeira
        const vizinhas = grupos[peca.tipo] ??= new Set();
        const pai = peca.el.parentElement.closest('ul, ol, section, main, body');
        if (vizinhas.has(pai)) return false;
        vizinhas.add(pai);
      }
      conta[peca.tipo] = (conta[peca.tipo] ?? 0) + 1;
      return conta[peca.tipo] <= POR_TIPO;
    }).sort((a, b) => ORDEM.indexOf(a.tipo) - ORDEM.indexOf(b.tipo)).slice(0, MAXIMO * 2);
  }
  const folga = (tipo) => (GRANDES.has(tipo) || ESPACOS.has(tipo) || tipo === 'card' || tipo === 'image' ? 0 : 4);
  const crescida = (r, n) => new DOMRect(r.left - n, r.top - n, r.width + n * 2, r.height + n * 2);

  function arruma() { // decide quais nomes cabem sem se sobrepor
    if (!ligado) return;
    vista = tela();
    const candidatas = escolheEtiquetas();
    const nos = candidatas.map((peca) => cria('div', { class: ESPACOS.has(peca.tipo) ? 'peca vao' : 'peca' }, etiqueta(peca)));
    fixas.replaceChildren(...nos);
    const medidas = nos.map((no) => [no.firstChild.offsetWidth, no.firstChild.offsetHeight, no.firstChild.lastChild.offsetWidth]);
    const ocupados = [];
    const livre = (peca, r, l, a, eu) => lugares(peca.tipo, r, l, a).find(([x, y]) => x >= vista.e && y >= vista.c && x + l <= vista.d && y + a <= vista.b
      && !ocupados.some((o) => o !== eu && x < o.x + o.l + 2 && x + l + 2 > o.x && y < o.y + o.a + 2 && y + a + 2 > o.y));
    postas = [];
    candidatas.forEach((peca, i) => {
      const r = crescida(areasDaPeca(peca)[0], folga(peca.tipo));
      const [completo, a, traducao] = medidas[i];
      const l = Math.ceil(completo - traducao);
      const lugar = livre(peca, r, l, a);
      if (!lugar || postas.length >= MAXIMO) return nos[i].remove();
      const posto = { x: lugar[0], y: lugar[1], l, a };
      ocupados.push(posto);
      postas.push([peca, nos[i], lugar[0] - r.left, lugar[1] - r.top, posto, r, completo]);
    });
    for (const posta of postas) { // todos já têm nome; quem tem espaço ganha a tradução
      const [peca, no, , , posto, r, completo] = posta;
      const lugar = livre(peca, r, completo, posto.a, posto);
      no.firstChild.lastChild.hidden = !lugar;
      if (!lugar) continue;
      Object.assign(posto, { x: lugar[0], y: lugar[1], l: completo });
      [posta[2], posta[3]] = [lugar[0] - r.left, lugar[1] - r.top];
    }
    desenha();
  }
  function caixote(no, r) {
    no.style.transform = `translate(${r.left}px, ${r.top}px)`;
    no.style.width = `${r.width}px`;
    no.style.height = `${r.height}px`;
  }
  function pintaUma(no, peca) { // a acesa e a eleita: todas as áreas, com o nome completo
    if (!peca || !peca.el.isConnected) return no.replaceChildren();
    const areas = areasDaPeca(peca).slice(0, 12);
    while (no.childElementCount < areas.length) no.append(cria('div', { class: 'peca' }));
    while (no.childElementCount > Math.max(areas.length, 0)) no.lastChild.remove();
    areas.forEach((area, i) => {
      const caixa = no.children[i];
      const r = crescida(area, folga(peca.tipo));
      caixa.className = ESPACOS.has(peca.tipo) ? 'peca vao' : 'peca';
      caixote(caixa, r);
      if (i > 0) return caixa.replaceChildren();
      const nome = etiqueta(peca);
      if (caixa.firstChild?.textContent !== nome.textContent) caixa.replaceChildren(nome);
      const posto = caixa.firstChild;
      const [l, a] = [posto.offsetWidth, posto.offsetHeight];
      const x = Math.min(Math.max(vista.e, r.left), vista.d - l);
      const y = r.top >= vista.c + a ? r.top - a : Math.min(Math.max(vista.c, r.top), vista.b - a);
      posto.style.transform = `translate(${x - r.left}px, ${y - r.top}px)`;
    });
  }
  function desenha() {
    quadro = 0;
    if (!ligado) return;
    vista = tela();
    const areas = postas.map(([peca]) => peca.el.isConnected && areasDaPeca(peca)[0]); // lê tudo antes de escrever
    for (const [i, [peca, no, dx, dy]] of postas.entries()) {
      const area = areas[i];
      no.hidden = !area || !naTela(area) || peca === escolhida || peca === sobre;
      if (no.hidden) continue;
      caixote(no, crescida(area, folga(peca.tipo)));
      no.firstChild.style.transform = `translate(${dx}px, ${dy}px)`;
    }
    camada.toggleAttribute('data-eleita', Boolean(escolhida));
    pintaUma(eleita, escolhida);
    pintaUma(acesa, sobre === escolhida ? null : sobre);
  }
  let quadro = 0;
  const pede = () => { quadro ||= requestAnimationFrame(desenha); };
  let parou = 0;
  const mexeu = () => { // durante a rolagem só acompanha; ao parar, escolhe os nomes de novo
    pede();
    clearTimeout(parou);
    parou = setTimeout(arruma, 140);
  };

  /* --- apontar e clicar --- */
  function noPonto(x, y) {
    const el = document.elementsFromPoint(x, y).find((outro) => outro !== hospedeiro);
    for (let e = el; e && e !== document.body; e = e.parentElement) {
      const vao = pecas.find((peca) => peca.tipo === 'gutter' && peca.el === e
        && areasDaPeca(peca).some((r) => x >= r.left && x <= r.right && y >= r.top && y <= r.bottom));
      if (vao) return vao;
      if (porElemento.has(e)) return porElemento.get(e);
    }
    return null;
  }
  function aponta(peca) {
    if (peca === sobre) return;
    sobre = peca;
    pede();
  }
  function passa({ clientX, clientY }) { aponta(noPonto(clientX, clientY)); }
  function clica({ clientX, clientY }) {
    const peca = noPonto(clientX, clientY);
    escolhe(peca);
    if (peca) aoEscolher();
  }
  function escolhe(peca, rolar = false) {
    if (!peca && !escolhida) return;
    escolhida = peca;
    sobre = null;
    if (peca && rolar) {
      const { top, bottom } = areasDaPeca(peca)[0] ?? peca.el.getBoundingClientRect();
      if (top < vista.c || Math.min(bottom, top + 200) > vista.b) {
        const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
        peca.el.scrollIntoView({ block: 'center', inline: 'nearest', behavior: calmo ? 'instant' : 'smooth' });
      }
    }
    pede();
    avisa();
  }
  function dentroDe({ el, tipo }) { // a peça que contém esta
    if (tipo === 'padding' || tipo === 'margin') return porElemento.get(el) ?? null;
    for (let e = tipo === 'gutter' ? el : el.parentElement; e; e = e.parentElement) if (porElemento.has(e)) return porElemento.get(e);
    return null;
  }

  aoMudarIdioma(arruma);
  function liga(ligar) {
    if (ligar === ligado) return;
    ligado = ligar;
    rodada += 1;
    camada.hidden = !ligar;
    const troca = ligar ? addEventListener : removeEventListener;
    troca('scroll', mexeu, { passive: true, capture: true });
    troca('resize', remapeia, { passive: true });
    for (const evento of ['scroll', 'resize']) globalThis.visualViewport?.[ligar ? 'addEventListener' : 'removeEventListener'](evento, mexeu, { passive: true });
    for (const evento of ['transitionend', 'animationend']) troca(evento, mexeu, { passive: true, capture: true });
    troca('load', remapeia, true);
    troca('visibilitychange', remapeia, true);
    if (ligar) {
      observador.observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['class', 'style', 'hidden', 'open', 'src', 'aria-expanded'] });
      agenda(0);
      return;
    }
    clearTimeout(relogio);
    relogio = 0;
    clearTimeout(parou);
    observador.disconnect();
    [pecas, postas, porElemento, escolhida, sobre, pronto] = [[], [], new Map(), null, null, false];
    for (const no of [fixas, acesa, eleita]) no.replaceChildren();
    avisa();
  }
  return {
    elemento: camada, liga, escolhe, dentroDe,
    estado: () => ({ pecas, escolhida, pronto }),
    aoMudar: (ouvinte) => ouvintes.add(ouvinte),
  };
}
return { criaRaioX };
})();

// src/boot.js
const m37 = (() => {
// Liga o plugin: confere se é desenvolvimento, cria a camada isolada e junta as peças.
const { ehDesenvolvimento } = m0;
const { interpretar, ouvirAtalho } = m9;
const { criaBotao } = m20;
const { criaDestaque } = m21;
const { cria } = m10;
const { aoMudarEstado, avancarModo, restaurarModo } = m13;
const { ESTILOS } = m22;
const { avisarIdioma } = m8;
const { aoMudarMelhorias } = m19;
const { criaPainel } = m35;
const { definirInstalacao, preferencias } = m1;
const { criaRaioX } = m36;
const { acompanhaTela } = m17;
const { tomDaPagina } = m14;
const { iniciarVigia } = m34;

const MARCA = Symbol.for('olho-clinico'); // impede duas cópias na mesma página
let liberado = '';
let pintaTudo = null;

// Opções da instalação. Valem até a pessoa escolher outra coisa no painel.
function configurar({ atalho, idioma, canto, liberar } = {}) {
  if (liberar) liberado = liberar;
  const combinacao = atalho && interpretar(atalho);
  if (atalho && !combinacao) console.warn(`[Olho Clínico] Não entendi o atalho "${atalho}". Use algo como "Alt+X".`);
  definirInstalacao({ atalho: combinacao, idioma, cantoBotao: canto });
  if (pintaTudo) pintaTudo();
  else iniciar();
}

function iniciar() {
  if (typeof window === 'undefined' || window[MARCA]) return; // servidor (Next, Nuxt) ou já ligado
  if (!ehDesenvolvimento(location, liberado)) return;
  window[MARCA] = true;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', montar, { once: true });
  else montar();
}

function criaHospedeiro() {
  const hospedeiro = document.createElement('olho-clinico');
  // O que acontece dentro do plugin não chega à página: um clique no painel não fecha o menu do projeto.
  for (const tipo of ['click', 'dblclick', 'contextmenu', 'pointerdown', 'pointerup', 'mousedown', 'mouseup', 'touchstart',
    'touchend', 'keydown', 'keyup', 'keypress', 'input', 'change', 'focusin', 'focusout', 'wheel']) {
    hospedeiro.addEventListener(tipo, (evento) => evento.stopPropagation(), { passive: true });
  }
  return hospedeiro;
}

function aplicaEstilos(sombra) {
  try {
    const folha = new CSSStyleSheet();
    folha.replaceSync(ESTILOS);
    sombra.adoptedStyleSheets = [folha]; // passa por políticas CSP que bloqueiam <style>
  } catch {
    sombra.append(cria('style', {}, ESTILOS));
  }
}

function montar() {
  const hospedeiro = criaHospedeiro();
  const sombra = hospedeiro.attachShadow({ mode: 'open' });
  aplicaEstilos(sombra);
  const raiz = cria('div', { class: 'raiz' });

  const destaque = criaDestaque();
  const raiox = criaRaioX({ hospedeiro, aoEscolher: () => abrePainel() });

  const painel = criaPainel({
    destaque,
    raiox,
    aoFechar({ focoAqui }) {
      botao.elemento.setAttribute('aria-expanded', 'false');
      if (focoAqui) botao.elemento.focus({ preventScroll: true });
    },
    aoEscolherCanto: (canto) => botao.moverPara(canto),
  });
  const botao = criaBotao({
    aoClicar() {
      if (painel.aberto()) painel.fechar();
      else abrePainel();
    },
    aoTrocarCanto() {
      acertaCanto();
      acertaTom();
      painel.pinta();
    },
  });
  raiz.append(raiox.elemento, destaque.elemento, painel.elemento, botao.elemento);
  sombra.append(raiz);

  function abrePainel() {
    if (painel.aberto()) return;
    acertaTom();
    painel.abrir();
    botao.elemento.setAttribute('aria-expanded', 'true');
  }
  function acertaCanto() {
    raiz.dataset.canto = preferencias().cantoBotao;
  }
  function acertaTom() {
    raiz.dataset.tom = tomDaPagina(...botao.centro(), hospedeiro);
  }

  // Fora do <body>, para não virar filho da página nem sumir quando o projeto troca o <body>.
  const encaixa = () => {
    if (!hospedeiro.isConnected) document.documentElement.append(hospedeiro);
  };
  encaixa();
  new MutationObserver(encaixa).observe(document.documentElement, { childList: true });
  acertaCanto();
  acertaTom();

  const acertaTela = acompanhaTela(raiz);
  aoMudarMelhorias(() => requestAnimationFrame(acertaTela)); // ligar uma prévia pode alargar ou estreitar a página

  // Rolar ou redimensionar pode mudar o fundo atrás do botão. Desligado, nem isso roda.
  let espera = 0;
  const reveTom = () => {
    clearTimeout(espera);
    espera = setTimeout(acertaTom, 160);
  };
  aoMudarEstado((agora, antes) => {
    if (agora.modo === antes.modo) return;
    raiox.liga(agora.modo === 'raio-x');
    const troca = agora.modo === 'desligado' ? removeEventListener : addEventListener;
    troca('scroll', reveTom, { passive: true, capture: true });
    troca('resize', reveTom, { passive: true });
    reveTom();
  });

  ouvirAtalho(() => preferencias().atalho, avancarModo);
  pintaTudo = () => {
    acertaCanto();
    avisarIdioma();
  };
  iniciarVigia();
  restaurarModo();
}
return { configurar, iniciar };
})();

// olho-clinico.js
const m38 = (() => {
// Olho Clínico: ponto de entrada. Liga sozinho, só em desenvolvimento, e nunca altera o projeto.
//
// HTML:  <script type="module" src="./olho-clinico/olho-clinico.js" data-atalho="Alt+X"></script>
// Vite:  if (import.meta.env.DEV) import('../olho-clinico/olho-clinico.js').then((o) => o.configurar({ atalho: 'Alt+X' }))
//
// Opções (todas opcionais): atalho, idioma (pt, en, zh), canto (ex.: inferior-direito) e liberar.
// "liberar" recebe um endereço exato e existe só para a página de demonstração publicada.
const { configurar } = m37;

const etiqueta = typeof document === 'undefined' ? null : document.querySelector('script[src*="olho-clinico"]');
configurar({ ...etiqueta?.dataset });
return {  };
})();
})();
