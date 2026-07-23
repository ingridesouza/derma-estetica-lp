export const siteConfig = {
  // Dados da médica — editar para cada cliente
  nome: "Dra. Sofia Ramos",
  nomeCompleto: "Sofia Ramos",
  crm: "CRM/SP 789.012",
  especialidade: "Dermatologista",
  subespecialidade: "Dermatologia Clínica e Estética",
  foto: "/sofia_frontal.avif", // proporção 3:4 recomendada
  ogImage: "",              // imagem 1200×630px para redes sociais — se vazio, usa a foto acima

  // Clínica
  clinica: "Clínica SkinCare Sofia",

  // Contato
  telefone: "+55 (11) 97777-7777",
  email: "contato@drasofiaramos.com.br",
  whatsapp: "5511977777777",
  whatsappMensagem: "Olá, Dra. Sofia! Gostaria de agendar uma consulta.",

  // Localização
  cidade: "São Paulo, SP",
  endereco: "Rua Augusta, 1200 — Sala 204",
  cep: "01305-100",
  bairro: "Consolação",

  // Números de autoridade (trust bar)
  anosExperiencia: 10,
  pacientesAtendidos: 2500,
  disponibilidade: "Seg – Sáb",
  convenios: ["Unimed", "Bradesco Saúde", "Amil", "Porto Seguro"],

  // Textos do hero
  headline: "Sua pele merece cuidado especializado.",
  subheadline:
    "Dermatologia clínica e estética com abordagem humanizada. Diagnóstico preciso, resultados reais e tratamentos personalizados para a sua pele.",

  // Serviços / Especialidades
  servicos: [
    {
      icone: "skin",
      titulo: "Dermatologia Clínica",
      descricao:
        "Tratamento de acne, rosácea, eczema, psoríase, dermatite e manchas com protocolos baseados em evidências.",
    },
    {
      icone: "lens",
      titulo: "Mapeamento de Pintas",
      descricao:
        "Dermatoscopia digital para análise de lesões suspeitas. Prevenção e diagnóstico precoce do câncer de pele.",
    },
    {
      icone: "sparkle",
      titulo: "Estética Facial",
      descricao:
        "Toxina botulínica, preenchimento dérmico, bioestimuladores de colágeno e harmonização facial com naturalidade.",
    },
    {
      icone: "glow",
      titulo: "Rejuvenescimento",
      descricao:
        "Peelings químicos, laser fracionado e luz pulsada intensa para renovação celular, manchas e pele radiante.",
    },
    {
      icone: "hair",
      titulo: "Saúde Capilar",
      descricao:
        "Diagnóstico e tratamento de queda capilar, alopecia areata, alopecia androgenética e doenças do couro cabeludo.",
    },
    {
      icone: "scissors",
      titulo: "Cirurgia Dermatológica",
      descricao:
        "Remoção de nevos, cistos, lipomas e lesões malignas com técnica minimamente invasiva e resultado estético.",
    },
  ],

  // Depoimentos
  depoimentos: [
    {
      nome: "A.L.",
      texto:
        "A Dra. Sofia mudou completamente minha relação com minha pele. Tratamento de acne que tentei por anos — em 4 meses vi resultados que nunca imaginei. Extremamente atenciosa e humana.",
      estrelas: 5,
    },
    {
      nome: "R.M.",
      texto:
        "Fiz harmonização facial com a Dra. Sofia e o resultado foi natural, exatamente o que eu queria. Ela entende o que a paciente busca e respeita os limites. Recomendo de olhos fechados!",
      estrelas: 5,
    },
    {
      nome: "F.B.",
      texto:
        "Detectou uma lesão suspeita no mapeamento de pintas e encaminhou imediatamente. Gratidão enorme. Profissional competente, cuidadosa e que realmente se preocupa com o bem-estar.",
      estrelas: 5,
    },
  ],

  // FAQ
  faq: [
    {
      pergunta: "Com que frequência devo fazer o mapeamento de pintas?",
      resposta:
        "Recomenda-se anualmente para a maioria das pessoas. Para pele clara, histórico familiar de melanoma ou muitos nevos, o ideal é semestral. O mapeamento com dermatoscopia digital garante diagnóstico precoce e precisão.",
    },
    {
      pergunta: "A toxina botulínica vai me deixar com cara de 'congelada'?",
      resposta:
        "Não, quando aplicada por especialista em dose adequada. O objetivo é suavizar rugas mantendo expressividade natural. Na consulta prévia, avaliamos juntas o resultado ideal para o seu rosto.",
    },
    {
      pergunta: "Vocês aceitam meu convênio?",
      resposta:
        "Aceitamos Unimed, Bradesco Saúde, Amil e Porto Seguro para consultas clínicas. Procedimentos estéticos são particulares. Entre em contato para verificar a cobertura específica do seu plano.",
    },
    {
      pergunta: "Quanto tempo leva para ver resultado no tratamento de acne?",
      resposta:
        "Depende do grau e do protocolo indicado. Em geral, melhora visível entre 4 e 8 semanas. O tratamento é personalizado — pode envolver medicação tópica, oral, procedimentos e orientações de rotina de skincare.",
    },
    {
      pergunta: "Como funciona o agendamento?",
      resposta:
        "Pelo WhatsApp, formulário neste site ou telefone. Nossa equipe retorna em até 2 horas em dias úteis para confirmar horário. Atendemos de segunda a sábado, inclusive pela manhã.",
    },
  ],

  // SEO
  siteUrl: "https://drasofiaramos.com.br",
  metaDescription:
    "Dermatologista em São Paulo especializada em dermatologia clínica e estética. Acne, manchas, mapeamento de pintas, harmonização facial e laser. Agende sua consulta.",
  metaKeywords:
    "dermatologista São Paulo, tratamento acne, mapeamento pintas, harmonização facial, botox, laser pele, queda de cabelo, Consolação SP",

  // Redes sociais
  instagram: "",
  linkedin: "",
};

export type SiteConfig = typeof siteConfig;
