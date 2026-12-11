// Fontes dos dados (consultadas em dez/2026):
// - Perfil no Google ("Nutricionista Luana Dias"): endereço no Centro de Gravataí (Tower Professional Center),
//   telefone, horários, acessibilidade, formas de pagamento, nota 5,0 (86 avaliações), depoimentos e as fotos
//   dela no consultório.
// - Instagram @nutri_luanadias: bio ("CRN2 15866D · Pós-Graduada em Nutrição Esportiva, Emagrecimento e Saúde da
//   Mulher · Gravataí/RS e on-line para o mundo") e formação na Unisinos.
// - Identidade visual: o símbolo dos destaques do Instagram ("L" verde-folha + seta verde-limão) e o creme da foto do hero.

const googleProfile =
  "https://www.google.com/maps/place/Nutricionista+Luana+Dias/@-29.9421894,-50.9934847,17z/data=!4m6!3m5!1s0x951973b4ec39eddb:0x62b413f8b7e08924!8m2!3d-29.9421894!4d-50.9934847!16s%2Fg%2F11rclm04vc";

export const site = {
  name: "Luana Dias",
  shortName: "Nutri Luana",
  role: "Nutricionista",
  fullRole: "Nutricionista em emagrecimento, nutrição esportiva e saúde da mulher",
  city: "Gravataí",
  state: "RS",
  region: "Gravataí · Centro",
  neighborhood: "Centro",
  crn: "CRN2 15866D",
  credentials:
    "Nutricionista · CRN2 15866D · Pós-graduada em Nutrição Esportiva, Emagrecimento e Saúde da Mulher",
  phoneDisplay: "(51) 98959-1616",
  phoneLink: "5551989591616",
  telLink: "tel:+5551989591616",
  email: "",
  instagram: "https://www.instagram.com/nutri_luanadias/",
  youtube: "",
  tiktok: "",
  threads: "",
  facebook: "",
  doctoralia: "",
  googleReview: "",
  hours: [
    { days: "Segunda a sexta", time: "8h às 21h30" },
    { days: "Sábado", time: "8h às 12h" },
  ],
  hoursSchema: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "21:30" },
    { days: ["Saturday"], opens: "08:00", closes: "12:00" },
  ],
  googleProfile,
  googleRating: {
    score: "5,0",
    count: 86,
  },
  geo: {
    latitude: -29.9421894,
    longitude: -50.9934847,
  },
  streetAddress: "R. Pref. Ary Tubbs, 665 · Tower Professional Center",
  postalCode: "94010-180",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=-29.9421894,-50.9934847&z=17&hl=pt-BR&output=embed",
  mapsUrl: googleProfile,
  seo: {
    title: "Nutricionista em Gravataí | Luana Dias · Emagrecimento, Nutrição Esportiva e Saúde da Mulher",
    description:
      "Nutricionista em Gravataí/RS e on-line. Luana Dias (CRN2 15866D): emagrecimento, ganho de massa e saúde da mulher com comida de verdade, plano adaptado à sua rotina e sem sofrimento. Consultório no Centro de Gravataí.",
    url: "https://studiotche.github.io/nutricionista-luana-dias/",
    ogImage: "/assets/images/og-luana-dias.webp",
  },
  hero: {
    eyebrow: "Emagrecimento, esportiva e saúde da mulher · Gravataí e on-line",
    title: "Nutricionista em Gravataí, Luana Dias",
    titleHighlight: "Luana Dias",
    floatingKicker: "A sua última",
    floatingTitle: "nutricionista.",
    description:
      "Resultado com comida de verdade: um plano adaptado à sua rotina, sem sofrimento e sem restrições exageradas, para emagrecer, ganhar massa e cuidar da sua saúde. No consultório do Centro de Gravataí ou on-line.",
  },
  about: {
    eyebrow: "Muito prazer, sou a Luana!",
    title: "Muito além de uma dieta",
    titleHighlight: "de uma dieta",
    paragraphs: [
      "Sou Luana Dias, nutricionista formada pela Unisinos e pós-graduada em Nutrição Esportiva, Emagrecimento e Saúde da Mulher.",
      "Meu trabalho vai além de entregar uma dieta: eu busco entender a sua rotina, o que você gosta de comer e os seus objetivos para montar um plano com comida de verdade, sem sofrimento e sem restrições exageradas, e para você ter uma relação mais leve com a comida.",
      "Atendo no meu consultório no Centro de Gravataí e on-line, para qualquer lugar do mundo, com acompanhamento próximo também depois da consulta.",
    ],
    monogram: "LD",
    monogramCaption: "a sua última nutricionista",
  },
  trust: [
    "Pós-graduada em Esportiva, Emagrecimento e Saúde da Mulher",
    "Gravataí e on-line para o mundo",
    "Nota 5,0 em 86 avaliações no Google",
  ],
  alts: {
    hero: "Nutricionista Luana Dias, de jaqueta verde-oliva com o nome bordado, sorrindo no consultório",
    about: "Nutricionista Luana Dias, de vestido verde, sorrindo junto à janela com vista para Gravataí",
    consultorio:
      "Nutricionista Luana Dias sentada à mesa do consultório, com o notebook e o adipômetro sobre a bancada",
    atendimento: "Nutricionista Luana Dias na formatura em Nutrição, de beca preta com jabô de renda branca",
  },
  assets: {
    logo: "/assets/images/logo-nutricionista-luana-dias.svg",
    logoWhite: "/assets/images/logo-nutricionista-luana-dias-branco.svg",
    hero: "/assets/images/hero-luana-dias.webp",
    heroMobile: "/assets/images/hero-mobile-luana-dias.webp",
    about: "/assets/images/sobre-luana-dias.webp",
    processBg: "/assets/images/fundo-folhas-luana-dias.webp",
    favicon: "/assets/images/favicon-luana-dias.webp",
    consultorio: "/assets/images/consultorio-luana-dias.webp",
    atendimento: "/assets/images/formatura-luana-dias.webp",
  },
} as const;

export const specialties = [
  {
    number: "01",
    icon: "/assets/images/maca.svg",
    title: "Emagrecimento",
    text: "Perda de peso com comida de verdade, sem sofrimento e sem cortar tudo o que você gosta, com quantidades ajustadas à sua rotina.",
  },
  {
    number: "02",
    icon: "/assets/images/corrida.svg",
    title: "Nutrição Esportiva",
    text: "Ganho de massa muscular e melhor rendimento nos treinos com o básico que funciona, sem dieta complicada nem excesso de suplementos.",
  },
  {
    number: "03",
    icon: "/assets/images/folha.svg",
    title: "Saúde da Mulher",
    text: "Alimentação pensada para cada fase da vida da mulher, com cuidado com os hormônios, a energia e o bem-estar.",
  },
] as const;

export const pillars = [
  {
    title: "Escuta da sua rotina",
    text: "Uma primeira consulta longa e completa, para entender a sua rotina, as suas preferências e os seus objetivos.",
    icon: "/assets/images/pessoas.svg",
  },
  {
    title: "Plano possível",
    text: "Dieta personalizada, prática e fácil de seguir, enviada pelo aplicativo, com comida de verdade e sem restrições exageradas.",
    icon: "/assets/images/alvo.svg",
  },
  {
    title: "Acompanhamento pós-consulta",
    text: "Suporte próximo depois da consulta para tirar dúvidas e ajustar o plano, até virar hábito.",
    icon: "/assets/images/pagina.svg",
  },
] as const;

// Avaliações reais do perfil da Luana no Google (nota 5,0 · 86 avaliações).
// Textos dos pacientes, só com ajustes de pontuação e digitação, e sem os emojis.
export const testimonials: {
  name: string;
  city?: string;
  dateTime?: string;
  text: string;
  profile?: string;
}[] = [
  {
    name: "Chaienne Landskron",
    text: "A Lu me ajudou a alcançar resultados que nem eu imaginei que conseguiria alcançar. Com uma dieta totalmente dentro da minha realidade, sem sofrimento, sem restrições, apenas adequando todas as quantidades. Passei a ter um relacionamento muito melhor com a comida. Recomendo de olhos fechados.",
    profile: site.googleProfile,
  },
  {
    name: "Adriano Dias",
    text: "Tive ótimos resultados tanto no ganho de massa muscular quanto no emagrecimento, sem precisar fazer uma dieta complicada ou gastar com um monte de suplementos. O plano é adaptado à minha rotina, com comida de verdade e o básico que realmente funciona. Consegui seguir com facilidade e estou muito satisfeito.",
    profile: site.googleProfile,
  },
  {
    name: "Larissa Moura",
    text: "Dra. Luana é ótima! O trabalho dela vai além de apenas passar uma dieta: ela busca entender nossa rotina, adaptando uma alimentação saudável para atingir nossos objetivos. É sempre muito atenciosa, tira todas as nossas dúvidas e dá para ver que está genuinamente presente na consulta.",
    profile: site.googleProfile,
  },
  {
    name: "Moara Trindade",
    text: "Experiência maravilhosa! A Nutri Luana tem um atendimento humano, acolhedor e muito profissional. O acompanhamento pós-consulta faz toda a diferença, ela realmente se importa com o paciente. A dieta é personalizada e adaptada à minha rotina, o que facilitou muito seguir tudo direitinho.",
    profile: site.googleProfile,
  },
  {
    name: "Sabine Dacol",
    text: "O atendimento com a Luana foi ótimo. A primeira consulta foi longa, ela tirou as minhas dúvidas, sempre muito atenciosa, e me enviou o plano alimentar. Uma dieta fácil de seguir, me ajudou muito nos meus treinos. Super indico.",
    profile: site.googleProfile,
  },
  {
    name: "Matheus Dias",
    text: "Ótima experiência com o acompanhamento nutricional. O plano foi feito de acordo com a minha rotina e meus objetivos, sem restrições exageradas. Ficou muito mais fácil manter a alimentação organizada e ter resultados sem deixar de aproveitar as coisas que gosto de comer.",
    profile: site.googleProfile,
  },
];

export const locations = [
  {
    city: "Gravataí",
    address: "R. Pref. Ary Tubbs, 665",
    district: "Tower Professional Center · Centro · Gravataí/RS · CEP 94010-180",
    note: "Também atende on-line · Estacionamento com acessibilidade para cadeira de rodas",
    type: "Presencial e on-line · Hora marcada",
  },
] as const;

export const faqs = [
  [
    "Onde acontecem as consultas?",
    "No consultório do Tower Professional Center, na R. Pref. Ary Tubbs, 665, no Centro de Gravataí/RS. Também é possível fazer todo o acompanhamento on-line, de qualquer lugar do mundo.",
  ],
  [
    "Quais são os dias e horários?",
    "De segunda a sexta, das 8h às 21h30, e sábado, das 8h às 12h, sempre com hora marcada.",
  ],
  [
    "Como faço para agendar?",
    `É só chamar no WhatsApp ${site.phoneDisplay} e escolher o melhor horário e a modalidade (presencial ou on-line).`,
  ],
  [
    "Vou precisar cortar tudo o que gosto?",
    "Não. O plano é feito com comida de verdade e com o que você gosta de comer, sem sofrimento e sem restrições exageradas: o que muda são as quantidades e a organização da rotina.",
  ],
  [
    "Atende quem treina e quer ganhar massa?",
    "Sim. A Luana é pós-graduada em Nutrição Esportiva e acompanha quem quer ganhar massa muscular, emagrecer e melhorar o rendimento nos treinos.",
  ],
  [
    "Quais são as formas de pagamento?",
    "No consultório, você pode pagar com cartão de crédito, de débito ou por aproximação. Os valores da consulta e do acompanhamento são informados pelo WhatsApp.",
  ],
] as const;

export const whatsappUrl = `https://wa.me/${site.phoneLink}?text=${encodeURIComponent("Olá, Luana! Gostaria de mais informações para agendar uma consulta.")}`;
