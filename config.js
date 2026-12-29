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
      "Vídeo de 30 segundos para iFood, Instagram e TikTok, vertical ou horizontal, feito com IA a partir das fotos que já estão no seu celular. A amostra de 10 segundos é grátis.",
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
    },
  ],

  // 4. COMO FUNCIONA
  steps: [
    {
      title: "Mande as fotos",
      description:
        "Pelo WhatsApp mesmo, tiradas do celular. Três já bastam: o prato, o balcão, o forno, o que você quiser mostrar.",
    },
    {
      title: "Veja a amostra",
      description:
        "Em até 2 dias úteis chegam 10 segundos prontos, com o seu produto. Não custa nada.",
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
        "A amostra chega em até 2 dias úteis depois que você manda as fotos. Aprovou e fez o Pix, o vídeo completo sai no mesmo dia.",
    },
    {
      question: "Preciso aparecer ou gravar alguma coisa?",
      answer:
        "Não. O vídeo sai das fotos dos seus pratos, produtos ou do seu espaço. Ninguém vai até aí e você não para o expediente.",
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
