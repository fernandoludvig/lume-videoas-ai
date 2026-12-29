/**
 * ============================================================================
 * LUME VÍDEOS IA — ARQUIVO ÚNICO DE CONFIGURAÇÃO
 * ============================================================================
 * Edite aqui seus vídeos, preços, WhatsApp, redes sociais, bairros atendidos
 * e perguntas frequentes. Não precisa alterar HTML nem CSS.
 */

window.LUME_CONFIG = {
  // 1. IDENTIDADE E CONTATO
  brand: {
    name: "LUME VÍDEOS IA",
    shortName: "LUME",
    subName: "VÍDEOS IA",
    logoImage: "assets/images/logo-lume.jpg",
    tagline: "Produção de vídeos curtos para negócios locais.",
  },

  contact: {
    // Formato internacional sem espaços ou símbolos: 55 + DDD + número
    // PLACEHOLDER: troque pelo seu número real de WhatsApp
    whatsappNumber: "5511999999999",
    whatsappDisplay: "(11) 99999-9999",
    whatsappDefaultMessage:
      "Olá! Quero pedir minha amostra grátis de 10 segundos para o meu negócio.",
    email: "contato@lumevideosia.com.br",
    instagramHandle: "@lumevideosia",
    instagramUrl: "https://instagram.com/lumevideosia",
    tiktokHandle: "@lumevideosia",
    tiktokUrl: "https://tiktok.com/@lumevideosia",
  },

  // 2. HERO (TELA INICIAL)
  hero: {
    titleLine1: "Vídeo que vende.",
    titleLine2: "Feito em 2 dias.",
    subtitle:
      "Vídeos curtos com IA para restaurantes, hamburguerias, confeitarias e negócios locais. Você aprova a amostra antes de pagar o completo.",
    ctaPrimary: "Pedir amostra grátis",
    ctaSecondary: "Ver vídeos",
    // Vídeo vertical (9:16) em loop mudo no fundo do hero.
    // Coloque seu arquivo .mp4 em assets/videos/burger.mp4 (ou troque o caminho abaixo).
    backgroundVideo: "assets/videos/burger.mp4",
    backgroundPoster: "assets/images/poster-burger.jpg",
    metaSpecs: [
      "Formato 9:16",
      "Amostra 10s grátis",
      "Entrega em 48h",
    ],
  },

  // 3. FAIXA DE NICHOS (MARQUEE)
  niches: [
    "Hamburgueria",
    "Confeitaria",
    "Pizzaria",
    "Cafeteria",
    "Clínica",
    "Barbearia",
  ],

  // 4. GALERIA "VÍDEOS RECENTES"
  // Para adicionar um vídeo novo, basta duplicar um bloco abaixo e informar
  // o caminho do arquivo .mp4 em `videoUrl` e a capa em `posterUrl`.
  // Deixe `videoUrl: ""` nos slots que ainda estão aguardando vídeo.
  videos: [
    {
      id: "burger-artesanal",
      title: "Smash Burger Duplo",
      niche: "Hamburgueria",
      duration: "0:30",
      // Troque pelo arquivo do burger assim que subir para assets/videos/burger.mp4
      videoUrl: "assets/videos/burger.mp4",
      posterUrl: "assets/images/poster-burger.jpg",
      featured: true,
    },
    {
      id: "confeitaria-ganache",
      title: "Fatia Ganache & Caramelo",
      niche: "Confeitaria",
      duration: "0:30",
      videoUrl: "",
      posterUrl: "assets/images/poster-confeitaria.jpg",
      featured: false,
    },
    {
      id: "pizzaria-forno-lenha",
      title: "Napolitana no Forno a Lenha",
      niche: "Pizzaria",
      duration: "0:30",
      videoUrl: "",
      posterUrl: "assets/images/poster-pizzaria.jpg",
      featured: false,
    },
    {
      id: "cafeteria-especial",
      title: "Espresso & Latte Art",
      niche: "Cafeteria",
      duration: "0:30",
      videoUrl: "",
      posterUrl: "assets/images/poster-cafeteria.jpg",
      featured: false,
    },
    {
      id: "barbearia-classica",
      title: "Corte Clássico & Navalha",
      niche: "Barbearia",
      duration: "0:30",
      videoUrl: "",
      posterUrl: "assets/images/poster-barbearia.jpg",
      featured: false,
    },
    {
      id: "clinica-estetica",
      title: "Protocolo Facial Editorial",
      niche: "Clínica",
      duration: "0:30",
      videoUrl: "",
      posterUrl: "assets/images/poster-clinica.jpg",
      featured: false,
    },
  ],

  // 5. COMO FUNCIONA (3 PASSOS)
  steps: [
    {
      number: "01",
      title: "Você manda fotos do seu negócio.",
      description:
        "Pode enviar direto pelo WhatsApp, tiradas do celular mesmo. Pratos, fachada, ambiente ou produto.",
    },
    {
      number: "02",
      title: "Recebe amostra de 10 segundos grátis.",
      description:
        "Em até 2 dias você assiste à prévia pronta com movimento real, ritmo e iluminação de comercial.",
    },
    {
      number: "03",
      title: "Aprovou, paga no Pix e recebe vídeo completo de 30 segundos.",
      description:
        "Sem contrato e sem risco. Você só paga depois de ver e aprovar a amostra do seu próprio negócio.",
    },
  ],

  // 6. PREÇOS (3 PLANOS)
  pricing: [
    {
      id: "avulso",
      name: "Vídeo avulso",
      quantity: "1 vídeo completo",
      price: "R$ 50",
      unitNote: "Pagamento único no Pix",
      highlighted: false,
      badge: "",
      features: [
        "1 vídeo vertical 9:16 de 30 segundos",
        "Amostra grátis de 10 segundos antes de pagar",
        "Entrega em até 2 dias úteis",
        "Pronto para Reels, TikTok e Shorts",
      ],
      ctaText: "Pedir amostra grátis",
      whatsappMessage:
        "Olá! Tenho interesse no Vídeo Avulso (R$ 50) e quero pedir minha amostra grátis de 10s.",
    },
    {
      id: "semanal",
      name: "Pacote semanal",
      quantity: "7 vídeos completos",
      price: "R$ 300",
      unitNote: "R$ 42,85 por vídeo",
      highlighted: true,
      badge: "Mais escolhido",
      features: [
        "7 vídeos verticais 9:16 de 30 segundos",
        "1 vídeo por dia para manter o perfil ativo",
        "Amostra grátis antes de fechar o pacote",
        "Prioridade na fila de produção",
      ],
      ctaText: "Quero o pacote semanal",
      whatsappMessage:
        "Olá! Quero saber mais sobre o Pacote Semanal (7 vídeos por R$ 300) e testar a amostra grátis.",
    },
    {
      id: "mensal",
      name: "Pacote mensal",
      quantity: "30 vídeos completos",
      price: "R$ 1.100",
      unitNote: "R$ 36,66 por vídeo",
      highlighted: false,
      badge: "",
      features: [
        "30 vídeos verticais 9:16 de 30 segundos",
        "Presença diária no mês inteiro",
        "Direção visual consistente para sua marca",
        "Atendimento direto no WhatsApp",
      ],
      ctaText: "Quero o pacote mensal",
      whatsappMessage:
        "Olá! Tenho interesse no Pacote Mensal (30 vídeos por R$ 1.100) e quero começar pela amostra grátis.",
    },
  ],

  // 7. PROVA SOCIAL (PLACEHOLDERS EDITÁVEIS — SEM DEPOIMENTOS FALSOS)
  socialProof: {
    ratingValue: "5,0",
    ratingLabel: "Avaliação média dos clientes",
    ratingNote: "Editável em config.js conforme suas avaliações reais",
    deliveryValue: "48h",
    deliveryLabel: "Prazo médio de entrega",
    approvalValue: "100%",
    approvalLabel: "Aprovação antes do pagamento",
    regionsLabel: "Bairros e regiões atendidas",
    // PLACEHOLDER EDITÁVEL: substitua pelos bairros/cidades reais que você atende
    regions: [
      "Pinheiros",
      "Vila Madalena",
      "Moema",
      "Itaim Bibi",
      "Tatuapé",
      "Jardins",
      "Atendimento 100% online para todo o Brasil",
    ],
  },

  // 8. PERGUNTAS FREQUENTES (FAQ)
  faq: [
    {
      question: "Qual é o prazo de entrega?",
      answer:
        "Você recebe a amostra grátis de 10 segundos em até 2 dias úteis após enviar as fotos. Assim que aprovar e fizer o Pix, liberamos o vídeo completo de 30 segundos no mesmo dia.",
    },
    {
      question: "Em qual formato recebo o vídeo?",
      answer:
        "Entregamos em MP4 vertical (9:16), em alta definição, pronto para publicar direto no Instagram Reels, TikTok, YouTube Shorts e WhatsApp Status — sem precisar editar nada.",
    },
    {
      question: "Preciso aparecer no vídeo?",
      answer:
        "Não. Todo o vídeo é produzido a partir das fotos dos seus pratos, produtos ou do seu espaço. Você não precisa gravar, falar para a câmera nem interromper o expediente.",
    },
    {
      question: "Como funciona o pagamento?",
      answer:
        "100% via Pix e somente depois que você assistir e aprovar a amostra grátis de 10 segundos. Se não gostar do resultado, você não paga nada.",
    },
  ],
};
