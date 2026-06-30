/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  text: string;
  rating: number;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: string; // Lucide icon name
}

export interface ValueItem {
  label: string;
  description: string;
  icon: string;
}

export const PROFESSIONAL_INFO = {
  name: "Lidiane Rabelo",
  title: "Psicóloga Clínica",
  crp: "CRP 12/15181",
  whatsappUrl: "https://wa.me/5548996171745",
  whatsappDisplay: "(48) 99617-1745",
  rating: "5.0",
  reviewsCount: "+100 avaliações positivas",
  instagramUrl: "https://www.instagram.com/alidianerabelo/",
  facebookUrl: "https://www.facebook.com/psicolidianerabelo/",
  linkedinUrl: "https://www.linkedin.com/in/lidiane-rabelo-de-oliveira-536b76101/",
  address: "Rua Celso, Edifício Centro Profissional - R. Cel. Pedro Benedet, 488 - sala 802 - Pio Corrêa, Criciúma - SC, 88801-250",
  addressShort: "R. Cel. Pedro Benedet, 488, Sala 802, Centro Profissional, Pio Corrêa - Criciúma, SC",
  hours: "Seg a Sex: 10:00 - 18:00",
  mapsEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3500.5658145293673!2d-49.3706059!3d-28.6727289!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95218260b0808b8b%3A0xc07a213e8e7c10b7!2sR.%20Cel.%20Pedro%20Benedet%2C%20488%20-%20Pio%20Corr%C3%AAa%2C%20Crici%C3%BAma%20-%20SC%2C%2088801-250!5e0!3m2!1spt-BR!2sbr!4v1688123456789!5m2!1spt-BR!2sbr"
};

export const HERO_CONTENT = {
  title: "Lidiane Rabelo: Cuidando da Sua Saúde Mental com Acolhimento e Expertise.",
  subtitle: "Psicóloga com formação em Psicoterapia Corporal Reichiana, dedicada ao bem-estar de adolescentes e adultos.",
  imageUrl: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAECRtfbg2o6rClm_XG331-tgD7Pp3msoO1MLn_QcmQDM831KFzYmmB5VSSNnhWspN19waT6XMNUEoQGXsgC9bIADdQ2fa_A6hFbD4ZWXWYfYMrjNB4m9Rz8SUsxlmLL5r82l5A",
};

export const ABOUT_CONTENT = {
  title: "Sobre Lidiane Rabelo",
  crp: "CRP 12/15181",
  text: "Lidiane Rabelo, CRP 12/15181, é psicóloga clínica e tem formação em Psicoterapia Corporal Reichiana pelo Instituto Hollon. Na psicoterapia corporal o indivíduo é visto de forma holística, onde o corpo e mente estão interligados. Desse modo, além da terapia verbal, também são realizados alguns trabalhos corporais, como respiração, actings e massagens com toques específicos, afim de liberar emoções reprimidas.",
};

export const SERVICES_CONTENT = {
  title: "Minhas Especialidades e Abordagem",
  description: "A profissional realiza um atendimento que tem como objetivo melhorar a qualidade de vida das pessoas, de forma ética e comprometida. Atende adolescentes e adultos, trabalhando com questões relacionadas a autoestima, ansiedade, depressão, sexualidade, entre outros.",
  specialties: [
    {
      title: "Psicoterapia Corporal Reichiana",
      description: "Integração entre mente e corpo com liberação de couraças e emoções retidas por meio de respiração guiada, actings corporais e massagens específicas.",
      icon: "Activity"
    },
    {
      title: "Autoestima e Autovalorização",
      description: "Fortalecimento do amor-próprio, autoconfiança e quebra de padrões limitantes que impedem o desabrochar pessoal.",
      icon: "Heart"
    },
    {
      title: "Ansiedade e Estresse",
      description: "Técnicas verbais e corporais para regulação do sistema nervoso, trazendo calma, centralização e alívio da sobrecarga emocional.",
      icon: "Brain"
    },
    {
      title: "Depressão e Tristeza Profunda",
      description: "Acompanhamento ético para resgatar a vitalidade corporal, restaurar o ânimo e reconectar-se com o fluxo de prazer da vida.",
      icon: "Sun"
    },
    {
      title: "Sexualidade e Autoaceitação",
      description: "Espaço seguro de acolhimento para trabalhar tabus, repressões, desejos e viver a própria sexualidade de maneira livre e saudável.",
      icon: "Sparkles"
    },
    {
      title: "Psicoterapia para Adolescentes e Adultos",
      description: "Suporte especializado para as diferentes fases do desenvolvimento humano, crises existenciais, transições e conflitos de identidade.",
      icon: "Users"
    }
  ] as ServiceItem[],
  diferenciais: [
    {
      label: "Empresa de empreendedoras",
      description: "Liderada por mulheres, promovendo autonomia e liderança feminina.",
      icon: "Award"
    },
    {
      label: "Acolhe a comunidade LGBTQ+",
      description: "Atendimento acolhedor, sem julgamentos, respeitando a diversidade de gênero e orientação sexual.",
      icon: "HeartHandshake"
    },
    {
      label: "Espaço seguro para pessoas transgênero",
      description: "Respeito ao nome social, à identidade e às vivências de transição com sensibilidade clínica.",
      icon: "ShieldCheck"
    },
    {
      label: "Serviços no local",
      description: "Consultório moderno, estruturado para proporcionar absoluto conforto e segurança.",
      icon: "MapPin"
    },
    {
      label: "Idiomas de atendimento",
      description: "Atendimento em Língua Portuguesa com excelência comunicativa e escuta qualificada.",
      icon: "Globe"
    }
  ] as ValueItem[]
};

export const GALLERY_CONTENT = {
  title: "Conheça a Psicóloga Lidiane Rabelo",
  description: "Registros e presença acolhedora da profissional Lidiane Rabelo dedicando-se ao bem-estar e saúde mental de suas pacientes.",
  images: [
    "https://lh3.googleusercontent.com/gps-cs-s/APNQkAF8QUn4n9AYeKxGNnYf6-7ZmASnF3mkWmHD_Fn-Nr3Fx4nnxta5RPoZIjhFj4CD_Nx-HPTdoi4PpVB_HHca-GYXBXZRb7FTpmbpa4ObeAT-eLinj-uNvi3UxZ8vZrlZKcfUm6B1Yiw5xB5o",
    "https://lh3.googleusercontent.com/gps-cs-s/APNQkAGwmJ0t-_F_H9Nw1nh02A9-L0YWUlZzjQYBm4zipMg2p1XSrBPlfzTj7CRFieYfOEbhHT2UmU3Wm_hdkrPv_zkvosjjcnNMhw1MLOpmriqUP1KCVpaAz1qWFksinXqPMH1vhts",
    "https://lh3.googleusercontent.com/gps-cs-s/APNQkAFfYsxAN1ORrdRezPDj_i9FxDNu3_psdCeS0PikKgknr5ICJPpJVSwi2TZ3oca8302XAPZ8fr1n54LwrZ3uISNXFiDnP0sSj-_GHBEO9XrCWylG0YCtAD7f78jlUu9wcX03iqi0WQ",
    "https://lh3.googleusercontent.com/gps-cs-s/APNQkAER0sxDpi-G_e2PGNBJBmbg2PEuh64pNdWZoHCmZfacmsFugAbbzF-ORYw-7lzppU9yq1HLrm8Ngo7uI6LTZRAD-Vc7j9VVcgMrfwKc3LMU4h9crBdwYnevaepPounMkiZzFbU3c3xyWCQ4"
  ]
};

export const TESTIMONIALS_CONTENT = {
  title: "O Que Dizem Meus Pacientes",
  list: [
    {
      id: "ariel",
      name: "Ariel Medeiros",
      role: "Paciente de Psicoterapia",
      avatar: "https://lh3.googleusercontent.com/a-/ALV-UjUsNZWYMeBgsjHms5qUNCMQ73tAEOVGRqDLxZtde2Jv0JWvlyxz2g=w36-h36-p-rp-mo-br100",
      text: "A Lidi é uma ótima profissional e uma pessoa maravilhosa! Agradeço o dia que começamos nossas sessões. É uma psicóloga humana que possuí um carinho muito grande pelos seus pacientes.",
      rating: 5
    },
    {
      id: "vitor",
      name: "Vitor De Brida",
      role: "Paciente de Psicoterapia",
      avatar: "https://lh3.googleusercontent.com/a/ACg8ocIIY-jq-cApOjEtFja6VpF-TiRgPoE3pGq7UicoXQjX2sVX6Q=w36-h36-p-rp-mo-br100",
      text: "A Lidi é uma pessoa única e cativante. Poder compartilhar com ela tudo aquilo que sempre guardei dentro de mim tem sido libertador. Apesar de estar apenas no início, já pude sentir uma grande diferença em minha vida. A forma como ela conduz as sessões torna o ambiente mais leve e prático para trabalhar o autoconhecimento e resolver os problemas mais profundos. Só tenho a te agradecer por tudo que fizestes e pelo que ainda está por vir!!",
      rating: 5
    },
    {
      id: "tamara",
      name: "Tamara Oliveira",
      role: "Paciente de Psicoterapia",
      avatar: "https://lh3.googleusercontent.com/a/ACg8ocIYpEzk4tVvEpiG0vPZgaeobqkgSYUDioKRNKQwPpLxWERRnw=w36-h36-p-rp-mo-br100",
      text: "Quero te agradecer de coração por todo o cuidado, paciência e dedicação ao longo desse processo. Nossas conversas têm me ajudado a enxergar a vida — e a mim mesma — com mais gentileza e compreensão. Cada sessão é um espaço seguro onde posso ser quem sou, sem medo, e isso tem feito toda a diferença na minha caminhada. Sou muito grata por ter uma profissional tão sensível e humana ao meu lado nessa jornada.” 💛 Obrigada Lidiane ✨",
      rating: 5
    }
  ] as Testimonial[]
};

export const ACCESSIBILITY_INFO = {
  acessibilidade: "Assento, Banheiro, Entrada, Estacionamento com acessibilidade para pessoas em cadeira de rodas. Aro de indução magnética.",
  comodidades: "Banheiro.",
  planejamento: "Necessário fazer agendamento. É recomendado marcar hora.",
  estacionamento: "Estacionamento coberto gratuito/pago, descoberto gratuito/pago, gratuito na rua, no local, pago na rua."
};
