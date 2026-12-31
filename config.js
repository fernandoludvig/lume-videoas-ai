/**
 * ============================================================================
 * LUME VÍDEOS IA: ARQUIVO ÚNICO DE CONFIGURAÇÃO
 * ============================================================================
 * Edite aqui seus vídeos, preços, WhatsApp, redes sociais e perguntas
 * frequentes. Não precisa alterar HTML nem CSS.
 */

window.LUME_CONFIG = {
  // 1. IDENTIDADE E CONTATO
  brand: {
    tagline: "Vídeos curtos para quem vende comida.",
  },

  contact: {
    // Formato internacional sem espaços ou símbolos: 55 + DDD + número
    whatsappNumber: "5548984869946",
    whatsappDisplay: "(48) 98486-9946",
    whatsappDefaultMessage:
      "Olá! Quero pedir minha amostra grátis de 10 segundos para o meu negócio.",
    email: "contatolumevideosia@gmail.com",
    instagramHandle: "@lumevideosia",
    instagramUrl: "https://instagram.com/lumevideosia",
    tiktokHandle: "@lumevideosia",
    tiktokUrl: "https://tiktok.com/@lumevideosia",
  },

  // 2. TELA INICIAL
  hero: {
    title: "Você manda a foto do prato. A gente devolve o vídeo.",
    subtitle:
      "E se não tiver foto, a gente cria do zero, com personagem e história. Vídeos de 30 segundos feitos com IA para iFood, Instagram e TikTok. A amostra de 10 segundos é grátis.",
    ctaPrimary: "Pedir amostra grátis",
    ctaSecondary: "Ver exemplos",
    // Clipe vertical (9:16), mudo e leve. Fica ao lado da foto que deu origem a ele.
    video: "assets/videos/burger-hero.mp4",
    poster: "assets/images/burger-hero.jpg",
    sourcePhoto: "assets/images/burger-principal.jpg",
  },

  // 3. EXEMPLOS
  // Para adicionar um vídeo, duplique um bloco e informe o .mp4 em `videoUrl`,
  // a capa em `posterUrl` e as fotos originais em `sourceImages`.
  // Vídeo deitado (16:9)? Adicione `horizontal: true` e ele ocupa a linha inteira.
  // Itens com `videoUrl: ""` ficam guardados aqui e não aparecem no site.
  // `globe` coloca o vídeo no globo 3D (clipe curto e mudo, mais cenas paradas).
  // `fromScratch: true` leva o vídeo para o bloco "criado do zero" (usa o clipe do `globe`).
  // `onlyGlobe: true` mostra o vídeo só no globo, fora da lista de exemplos.
  videos: [
    {
      id: "burger-artesanal",
      title: "Smash burger duplo",
      niche: "Hamburgueria",
      duration: "7 segundos",
      videoUrl: "assets/videos/burger-narrado.mp4",
      posterUrl: "assets/images/burger-principal.jpg",
      sourceImages: [
        { src: "assets/images/burger-principal.jpg", label: "Foto do burger pronto" },
        { src: "assets/images/burger-camadas.jpg", label: "Foto das camadas" },
      ],
      globe: {
        clip: "assets/globo/burger.mp4",
        stills: ["assets/globo/burger-1.jpg", "assets/globo/burger-2.jpg"],
      },
    },
    {
      id: "pizzaria-forno-lenha",
      title: "Pepperoni no forno a lenha",
      niche: "Pizzaria",
      duration: "10 segundos",
      videoUrl: "assets/videos/pizza-lume.mp4",
      posterUrl: "assets/images/pizza-principal.jpg",
      sourceImages: [
        { src: "assets/images/pizza-principal.jpg", label: "Foto da fatia" },
        { src: "assets/images/pizza-no-forno.jpg", label: "Foto no forno" },
      ],
      globe: {
        clip: "assets/globo/pizza-forno.mp4",
        stills: ["assets/globo/pizza-forno-1.jpg", "assets/globo/pizza-forno-2.jpg"],
      },
    },
    {
      id: "confeitaria-bolo-morango",
      title: "Bolo de chocolate com morangos",
      niche: "Confeitaria",
      duration: "29 segundos",
      horizontal: true,
      videoUrl: "assets/videos/bolo.mp4",
      posterUrl: "assets/images/bolo-capa.jpg",
      sourceImages: [
        { src: "assets/images/bolo-principal.jpg", label: "Foto do bolo pronto" },
        { src: "assets/images/bolo-morango.jpg", label: "Foto do morango" },
      ],
      globe: {
        clip: "assets/globo/bolo.mp4",
        stills: ["assets/globo/bolo-1.jpg", "assets/globo/bolo-2.jpg"],
      },
    },
    {
      id: "pizzaria-queijo-puxando",
      title: "Pizza com queijo puxando",
      niche: "Pizzaria",
      duration: "15 segundos",
      onlyGlobe: true,
      videoUrl: "assets/videos/pizza-queijo.mp4",
      posterUrl: "assets/images/pizza-queijo-capa.jpg",
      globe: {
        clip: "assets/globo/pizza-queijo.mp4",
        stills: ["assets/globo/pizza-queijo-1.jpg", "assets/globo/pizza-queijo-2.jpg"],
      },
    },
    {
      id: "pizzaria-desenho",
      title: "O pizzaiolo que voltou a vender",
      niche: "Pizzaria, em desenho animado",
      duration: "13 segundos",
      horizontal: true,
      fromScratch: true,
      videoUrl: "assets/videos/pizzaiolo-desenho.mp4",
      posterUrl: "assets/images/pizzaiolo-capa.jpg",
      globe: {
        clip: "assets/globo/pizzaiolo.mp4",
        stills: ["assets/globo/pizzaiolo-1.jpg", "assets/globo/pizzaiolo-2.jpg"],
      },
    },
    {
      id: "sushi-desenho",
      title: "O sushi que apareceu na geladeira",
      niche: "Restaurante japonês, em desenho animado",
      duration: "10 segundos",
      fromScratch: true,
      videoUrl: "assets/videos/sushi-desenho.mp4",
      posterUrl: "assets/images/sushi-capa.jpg",
      globe: {
        clip: "assets/globo/sushi.mp4",
        stills: ["assets/globo/sushi-1.jpg", "assets/globo/sushi-2.jpg"],
      },
    },
    {
      id: "lili-burger",
      title: "Lili e o burger da madrugada",
      niche: "Hamburgueria, em desenho animado",
      duration: "21 segundos",
      fromScratch: true,
      videoUrl: "assets/videos/lili-burger.mp4",
      posterUrl: "assets/images/lili-burger-capa.jpg",
      globe: {
        clip: "assets/globo/lili-burger.mp4",
        stills: ["assets/globo/lili-burger-1.jpg", "assets/globo/lili-burger-2.jpg"],
      },
    },
  ],

  // Textos do bloco de vídeos criados do zero
  scratch: {
    title: "Sem foto? A gente cria do zero",
    subtitle:
      "Você conta a ideia e a gente inventa o personagem, o cenário e a história. Estes três nasceram assim, sem nenhuma foto.",
  },

  // Textos da seção do globo
  globe: {
    title: "Gire o globo e escolha um vídeo",
    subtitle: "Todos os vídeos que já fizemos, em 3D. Clique em qualquer um para assistir com som.",
  },

  // 4. COMO FUNCIONA
  steps: [
    {
      title: "Mande as fotos ou a ideia",
      description:
        "Pelo WhatsApp mesmo. Três fotos do celular já bastam: o prato, o balcão, o forno. Sem foto, conte o que você vende e a história que quer ver.",
    },
    {
      title: "Veja a amostra",
      description:
        "Em até 2 dias úteis chegam 10 segundos prontos, feitos para o seu negócio. Não custa nada.",
    },
    {
      title: "Gostou? Aí você paga",
      description:
        "Faz o Pix e recebe o vídeo completo, de 30 segundos, no mesmo dia. Não gostou, não paga.",
    },
  ],

  // 5. PREÇOS
  pricing: [
    {
      name: "Um vídeo",
      price: "R$ 50",
      unitNote: "",
      description: "Para um lançamento, uma promoção ou só para experimentar.",
      ctaText: "Pedir um vídeo",
      whatsappMessage:
        "Olá! Tenho interesse em um vídeo avulso (R$ 50) e quero pedir minha amostra grátis de 10 segundos.",
    },
    {
      name: "Sete vídeos",
      price: "R$ 300",
      unitNote: "R$ 42,86 cada",
      description: "Um por dia durante a semana, com prioridade na fila.",
      ctaText: "Pedir a semana",
      whatsappMessage:
        "Olá! Quero saber mais sobre o pacote semanal (7 vídeos por R$ 300) e testar a amostra grátis.",
    },
    {
      name: "Trinta vídeos",
      price: "R$ 1.100",
      unitNote: "R$ 36,67 cada",
      description: "Um por dia o mês inteiro, todos com a mesma cara da sua marca.",
      ctaText: "Pedir o mês",
      whatsappMessage:
        "Olá! Tenho interesse no pacote mensal (30 vídeos por R$ 1.100) e quero começar pela amostra grátis.",
    },
  ],

  // 6. PERGUNTAS FREQUENTES
  faq: [
    {
      question: "Quanto tempo demora?",
      answer:
        "A amostra chega em até 2 dias úteis depois que você manda as fotos ou a ideia. Aprovou e fez o Pix, o vídeo completo sai no mesmo dia.",
    },
    {
      question: "Por que usar vídeo com IA em vez de gravar de verdade?",
      answer:
        "Gravar de verdade é ótimo quando você tem tempo, equipe e orçamento. O vídeo com IA parte da foto real do seu produto, ou só da sua ideia, e fica pronto rápido, sem fechar a loja, montar cenário ou parar a cozinha. É um jeito barato de testar vários sabores e postar com frequência.",
    },
    {
      question: "Não tenho foto. Dá para fazer mesmo assim?",
      answer:
        "Dá. A gente cria o vídeo do zero, com personagem, cenário e história, como os desenhos animados que estão nos exemplos. Basta contar no WhatsApp o que você vende e o que quer mostrar.",
    },
    {
      question: "Preciso aparecer ou gravar alguma coisa?",
      answer:
        "Não. O vídeo sai das fotos dos seus pratos e do seu espaço, ou é criado do zero a partir da sua ideia. Ninguém vai até aí e você não para o expediente.",
    },
    {
      question: "Onde posso usar o vídeo?",
      answer:
        "No iFood, no Instagram e no TikTok, e também no Shorts e no Status do WhatsApp. Chega em MP4, em alta definição, vertical (9:16) ou horizontal (16:9). É só dizer onde vai postar.",
    },
    {
      question: "E se eu não gostar da amostra?",
      answer:
        "Você não paga nada. O Pix só acontece depois que você assistiu e aprovou.",
    },
    {
      question: "Vocês atendem a minha cidade?",
      answer:
        "Sim. Tudo é feito pelo WhatsApp, então atendemos o Brasil inteiro.",
    },
  ],
};
