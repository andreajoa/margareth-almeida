export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://neuromargareth.com.br"
).replace(/\/$/, "");

export const CONTENT_UPDATED_AT = "2026-12-17";

export const PROFESSIONAL = {
  name: "Margareth Almeida",
  shortName: "Margareth Almeida",
  title: "Neuropsicopedagoga",
  handle: "@neuromargarethapoio",
  tagline: "Transformando desafios em conquistas, com ciência e afeto.",
  manifestoLead:
    "Toda criança merece ser compreendida, acolhida e ter o suporte certo para florescer.",
  bio: "Pedagoga e Neuropsicopedagoga com mais de 10 anos de vivência na educação regular e na Educação Especial. Pós-graduada em Neuropsicopedagogia, Educação Inclusiva e ABA (Análise do Comportamento Aplicada), e mestranda em Educação Inclusiva. Realiza atendimento neuropsicopedagógico presencial em Santos, na Avenida Ana Costa, 79A, recebendo crianças, adolescentes e famílias de toda a Baixada Santista e do Litoral de São Paulo.",
  credentials: [
    "Graduação em Pedagogia",
    "Pós-graduação em Neuropsicopedagogia",
    "Pós-graduação em Educação Inclusiva",
    "Pós-graduação em ABA (Análise do Comportamento Aplicada)",
    "Mestranda em Educação Inclusiva",
    "Mais de 10 anos na Educação Regular e Educação Especial",
  ],
  specialties: [
    "Dificuldades de Aprendizagem (leitura, escrita e matemática)",
    "Transtorno do Espectro Autista (TEA)",
    "TDAH e Funções Executivas (atenção, memória e organização)",
    "Dislexia, Discalculia e Disortografia",
    "Avaliação e Intervenção Neuropsicopedagógica",
    "Orientação Parental e Parceria Família-Escola",
  ],
} as const;

export const CONTACT_EMAIL = "contato@neuromargareth.com.br";

export const WHATSAPP_NUMBER = "5513978141244";
export const WHATSAPP_DISPLAY = "(13) 97814-1244";
export const WHATSAPP_DEFAULT_TEXT =
  "Olá, Margareth! Encontrei sua página de neuropsicopedagogia em Santos e gostaria de conversar sobre um atendimento presencial na Av. Ana Costa, 79A.";

export function buildWhatsAppUrl(message: string = WHATSAPP_DEFAULT_TEXT): string {
  return `https://api.whatsapp.com/send/?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(
    message
  )}&type=phone_number&app_absent=0`;
}

export const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/neuromargarethapoio/",
  tiktok: "https://www.tiktok.com/@neuromargarethapoio",
  threads: "https://www.threads.com/@neuromargarethapoio",
  linkHub: "https://link-margareth.neuromargareth.com.br/",
  brTerapeutas:
    "https://www.brterapeutas.com.br/minhapagina/praia-grande/neuropsicopedagogia/5299",
} as const;

export const CLINIC_ADDRESS = {
  street: "Avenida Ana Costa, 79A, Conjunto 12, Sala 1",
  neighborhood: "Vila Mathias",
  city: "Santos",
  state: "SP",
  postalCode: "11060-001",
  country: "Brasil",
  full: "Avenida Ana Costa, 79A, Conjunto 12, Sala 1, Vila Mathias, Santos, SP, CEP 11060-001",
  shortLine: "Av. Ana Costa, 79A, Conj. 12, Sala 1 · Vila Mathias, Santos",
  hours: "Atendimento presencial com horário agendado",
  latitude: -23.947,
  longitude: -46.33,
  mapsQuery: "Avenida Ana Costa, 79A, Vila Mathias, Santos, SP, Brasil",
  googleMapsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Avenida%20Ana%20Costa%2C%2079A%2C%20Vila%20Mathias%2C%20Santos%20-%20SP%2C%20Brasil",
  googleMapsViewUrl:
    "https://www.google.com/maps/search/?api=1&query=Avenida%20Ana%20Costa%2C%2079A%2C%20Vila%20Mathias%2C%20Santos%20-%20SP%2C%20Brasil",
  wazeUrl:
    "https://waze.com/ul?q=Avenida%20Ana%20Costa%2C%2079A%2C%20Vila%20Mathias%2C%20Santos%20-%20SP&navigate=yes",
  embedUrl:
    "https://maps.google.com/maps?q=Avenida%20Ana%20Costa,%2079A,%20Vila%20Mathias,%20Santos,%20SP,%20Brasil&t=&z=16&ie=UTF8&iwloc=&output=embed",
} as const;

export const COASTAL_REGIONS = [
  {
    region: "Baixada Santista",
    accessNote:
      "Localização central no corredor principal de Santos, a poucos minutos da entrada da cidade, do VLT e dos acessos de São Vicente, Cubatão, Praia Grande e balsa do Guarujá.",
    cities: [
      "Santos",
      "São Vicente",
      "Praia Grande",
      "Guarujá",
      "Cubatão",
      "Bertioga",
      "Mongaguá",
      "Itanhaém",
      "Peruíbe",
    ],
  },
  {
    region: "Litoral Norte e Litoral Sul",
    accessNote:
      "Famílias de todo o Litoral de São Paulo buscam avaliação e acompanhamento presencial em Santos pela facilidade de acesso pela Rodovia Anchieta, Imigrantes, Rio-Santos e Padre Manoel da Nóbrega.",
    cities: [
      "São Sebastião",
      "Caraguatatuba",
      "Ilhabela",
      "Ubatuba",
      "Iguape",
      "Ilha Comprida",
      "Cananéia",
    ],
  },
] as const;

export const COMPARISON_ROWS = [
  {
    aspect: "O que investiga",
    semAcompanhamento:
      "A família vê notas baixas, choro ou distração, mas não sabe onde o processo de aprender está travando.",
    neuropsicopedagogia:
      "Avalia como o cérebro aprende na prática: atenção, memória, linguagem, percepção, funções executivas e vínculo emocional.",
  },
  {
    aspect: "Raiz da dificuldade",
    semAcompanhamento:
      "A criança tenta compensar sozinha, se desgasta e o mesmo bloqueio volta a aparecer a cada bimestre.",
    neuropsicopedagogia:
      "Identifica a causa real (como consciência fonológica, memória de trabalho, planejamento ou sobrecarga sensorial) e constrói intervenção sob medida.",
  },
  {
    aspect: "Com ou sem laudo",
    semAcompanhamento:
      "Pais ficam inseguros esperando meses por um diagnóstico fechado sem saber como ajudar no dia a dia.",
    neuropsicopedagogia:
      "O atendimento acolhe com ou sem laudo médico (TEA, TDAH, dislexia, discalculia ou atrasos escolares) e orienta encaminhamentos quando necessários.",
  },
  {
    aspect: "Família e escola",
    semAcompanhamento:
      "A rotina em casa vira fonte de culpa e exaustão, e o diálogo com a escola perde clareza.",
    neuropsicopedagogia:
      "Oferece orientação parental prática para casa, fortalece a autoestima da criança e constrói pontes técnicas com professores e coordenação.",
  },
] as const;

export interface PuzzlePieceMeta {
  id: number;
  label: string;
  phaseTitle: string;
  description: string;
  hex: string;
}

export const PUZZLE_PIECES: PuzzlePieceMeta[] = [
  {
    id: 1,
    label: "Escuta sem julgamento",
    phaseTitle: "Quando tudo parece solto",
    description:
      "Em casa e na escola, a dificuldade aparece como desinteresse, choro na lição ou notas baixas. Na verdade, são peças pedindo leitura técnica.",
    hex: "#102D47",
  },
  {
    id: 2,
    label: "Atenção e memória",
    phaseTitle: "Mapeando como a mente aprende",
    description:
      "Investigamos atenção sustentada, memória de trabalho, linguagem escrita e raciocínio lógico para enxergar onde o caminho trava.",
    hex: "#1D466B",
  },
  {
    id: 3,
    label: "Funções executivas",
    phaseTitle: "Organização que gera segurança",
    description:
      "Transformamos tarefas grandes e assustadoras em passos previsíveis que a criança consegue iniciar, sustentar e concluir.",
    hex: "#0B2238",
  },
  {
    id: 4,
    label: "Acolhimento emocional",
    phaseTitle: "Unindo ciência e afeto",
    description:
      "Nenhuma criança aprende sob medo ou comparação. O vínculo seguro abre espaço para errar, tentar de novo e descobrir o próprio ritmo.",
    hex: "#BB4911",
  },
  {
    id: 5,
    label: "Família orientada",
    phaseTitle: "Paz na rotina de casa",
    description:
      "Pais deixam de carregar culpa e recebem combinados concretos para transformar a hora da lição em momento de parceria.",
    hex: "#D45E21",
  },
  {
    id: 6,
    label: "Ponte com a escola",
    phaseTitle: "Adaptações que incluem",
    description:
      "Diálogo técnico sobre PEI, adaptações pedagógicas e estratégias de sala de aula para que o estudante participe com dignidade.",
    hex: "#E18F64",
  },
  {
    id: 7,
    label: "Autonomia real",
    phaseTitle: "A peça central se encaixa",
    description:
      "Quando ciência, família e acolhimento se unem, a criança descobre que é capaz e passa a florescer na escola e na vida.",
    hex: "#FBECDF",
  },
];

export interface SelfCheckSignal {
  id: string;
  category: "Leitura e Escrita" | "Atenção e Rotina" | "Emoções e Comportamento" | "Autismo e Inclusão";
  statement: string;
  insight: string;
}

export const SELF_CHECK_SIGNALS: SelfCheckSignal[] = [
  {
    id: "leitura",
    category: "Leitura e Escrita",
    statement: "Lê devagar, troca letras parecidas ou não entende o que acabou de ler.",
    insight:
      "Sinal clássico de necessidade de investigação da consciência fonológica e da compreensão leitora.",
  },
  {
    id: "esquecimento",
    category: "Atenção e Rotina",
    statement: "Estuda hoje com você, mas no dia seguinte parece ter esquecido quase tudo.",
    insight:
      "Indica sobrecarga na memória operacional ou estratégia de estudo incompatível com o perfil cognitivo.",
  },
  {
    id: "licao-choro",
    category: "Emoções e Comportamento",
    statement: "A hora da lição de casa virou motivo diário de choro, briga ou exaustão.",
    insight:
      "Muitas vezes não é teimosia: é frustração silenciosa de quem tenta muito e não consegue organizar o pensamento.",
  },
  {
    id: "desatencao",
    category: "Atenção e Rotina",
    statement: "Começa várias atividades sem terminar, se distrai fácil ou perde noção do tempo.",
    insight:
      "Aponta para demandas em funções executivas, atenção sustentada e planejamento passo a passo.",
  },
  {
    id: "matematica",
    category: "Leitura e Escrita",
    statement: "Trava em contas simples, enunciados de problemas ou noção de quantidade.",
    insight:
      "Merece olhar neuropsicopedagógico sobre senso numérico, raciocínio lógico e linguagem matemática.",
  },
  {
    id: "camuflagem",
    category: "Autismo e Inclusão",
    statement: "Segura tudo na escola, mas chega em casa esgotado e entra em crise.",
    insight:
      "Frequente em crianças neurodivergentes (TEA/TDAH) que fazem camuflagem social durante todo o período escolar.",
  },
  {
    id: "sem-laudo",
    category: "Autismo e Inclusão",
    statement: "A escola sinalizou dificuldades, mas você ainda não tem laudo nem sabe por onde começar.",
    insight:
      "Não é preciso esperar um diagnóstico fechado para iniciar a avaliação neuropsicopedagógica educacional.",
  },
  {
    id: "autoestima",
    category: "Emoções e Comportamento",
    statement: "Já diz frases como 'eu sou burro', 'eu não consigo' ou evita ler em voz alta.",
    insight:
      "Quando a autoestima escolar se abala, o acompanhamento especializado restaura confiança antes que o bloqueio cresça.",
  },
];

export const CLINICAL_STEPS = [
  {
    step: "01",
    title: "Escuta inicial da família",
    subtitle: "Sem pressa e sem julgamento",
    description:
      "Conversamos sobre a história da criança, a rotina em casa, os relatos da escola e aquilo que hoje tira o sono da família.",
  },
  {
    step: "02",
    title: "Avaliação neuropsicopedagógica",
    subtitle: "Olhar técnico e acolhedor",
    description:
      "Por meio de sessões lúdicas e instrumentos estruturados, observamos atenção, memória, leitura, escrita, raciocínio e autorregulação.",
  },
  {
    step: "03",
    title: "Devolutiva clara para os pais",
    subtitle: "Mapa real das potencialidades",
    description:
      "Você entende exatamente por que a dificuldade acontece, quais são os pontos fortes do seu filho e qual plano de intervenção faz sentido.",
  },
  {
    step: "04",
    title: "Intervenção individualizada em Santos",
    subtitle: "Na Av. Ana Costa, 79A",
    description:
      "Encontros presenciais com recursos táteis, jogos cognitivos e materiais adaptados ao jeito único de aprender de cada estudante.",
  },
  {
    step: "05",
    title: "Orientação parental e diálogo escolar",
    subtitle: "Ciência aplicada na vida real",
    description:
      "Alinhamos estratégias práticas para casa e construímos relatórios e orientações que ajudam a escola a incluir de verdade.",
  },
] as const;

export type ProjectCategory =
  | "Ferramentas & Loja"
  | "Livros & eBooks"
  | "Materiais & Imprensa";

export interface MargarethProject {
  id: string;
  name: string;
  category: ProjectCategory;
  badge: string;
  summary: string;
  ctaLabel: string;
  url: string;
  cover?: string;
  highlight?: boolean;
  accent: "navy" | "terra" | "peach" | "cream";
}

export const MARGARETH_PROJECTS: MargarethProject[] = [
  {
    id: "caa-neuro",
    name: "CAA NEURO",
    category: "Ferramentas & Loja",
    badge: "App 100% Gratuito",
    summary:
      "Aplicativo gratuito de Comunicação Alternativa (CAA) que funciona offline, com pranchas visuais, gravação da voz dos pais e rotina estruturada para crianças com TEA e TDAH.",
    ctaLabel: "Abrir app gratuito",
    url: "https://www.caaneuro.online/",
    highlight: true,
    accent: "navy",
  },
  {
    id: "brinqueteando",
    name: "Loja brinqueTEAndo",
    category: "Ferramentas & Loja",
    badge: "Curadoria Especializada",
    summary:
      "Loja virtual de brinquedos sensoriais e pedagógicos selecionados por neuropsicopedagoga para estimular foco, coordenação, regulação sensorial e autonomia no brincar.",
    ctaLabel: "Conhecer a loja",
    url: "https://brinqueteando.online/",
    highlight: true,
    accent: "terra",
  },
  {
    id: "neurotriagem",
    name: "NeuroTriagem Pro",
    category: "Ferramentas & Loja",
    badge: "Avaliação Preliminar",
    summary:
      "Questionário estruturado online para apoiar pais e educadores na observação inicial de sinais do neurodesenvolvimento antes de agendar uma avaliação completa.",
    ctaLabel: "Fazer triagem online",
    url: "https://teste-triagem.neuromargareth.com.br/",
    accent: "peach",
  },
  {
    id: "os-dois-iguais",
    name: "Os Dois Iguais e o Segredo do Coração",
    category: "Livros & eBooks",
    badge: "Livro na Amazon",
    summary:
      "Livro infantil de Margareth Almeida sobre identidade, empatia, amizade e escolhas. Uma leitura sensível para conversar com crianças sobre quem somos.",
    ctaLabel: "Ver livro na Amazon",
    url: "https://www.amazon.com.br/Dois-Iguais-Segredo-Cora%C3%A7%C3%A3o-identidade/dp/B0H9GKJN2X/ref=tmm_pap_swatch_0",
    cover: "/images/covers/os-dois-iguais-3d.webp",
    highlight: true,
    accent: "terra",
  },
  {
    id: "nao-era-falta-de-amor",
    name: "Não Era Falta de Amor",
    category: "Livros & eBooks",
    badge: "Guia para Pais",
    summary:
      "eBook prático para compreender por que as crises acontecem, reduzir a culpa materna e paterna e agir com segurança emocional nos momentos difíceis.",
    ctaLabel: "Conhecer o guia",
    url: "https://margarethebook.neuromargareth.com.br/",
    cover: "/images/covers/nao-era-falta-de-amor-3d.webp",
    accent: "navy",
  },
  {
    id: "pequenos-gigantes",
    name: "Pequenos Gigantes",
    category: "Livros & eBooks",
    badge: "20 Atividades · TDAH",
    summary:
      "Coletânea com 20 atividades práticas para construir quatro tipos de atenção e fortalecer a autoconfiança em crianças com TDAH com leveza e vínculo.",
    ctaLabel: "Ver eBook prático",
    url: "https://pequenos-gigantes-ebook.neuromargareth.com.br/",
    cover: "/images/covers/pequenos-gigantes.webp",
    accent: "navy",
  },
  {
    id: "mundo-colorido-de-leo",
    name: "O Mundo Colorido de Léo",
    category: "Livros & eBooks",
    badge: "Livro Infantil",
    summary:
      "História ilustrada sobre neurodiversidade na infância, criada para acolher crianças sensíveis e explicar diferenças de forma doce em casa e na escola.",
    ctaLabel: "Conhecer a história",
    url: "https://mundo-colorido-de-leo.neuromargareth.com.br/",
    cover: "/images/covers/mundo-colorido-de-leo.webp",
    accent: "peach",
  },
  {
    id: "descubra-os-sentidos",
    name: "Descubra os Sentidos",
    category: "Materiais & Imprensa",
    badge: "26 Páginas Imprimíveis",
    summary:
      "Jogo pedagógico de associação com 17 atividades visuais sensoriais prontas para imprimir, recortar e aplicar em casa ou no consultório.",
    ctaLabel: "Ver material visual",
    url: "https://descobrindo-os-cinco-sentidos.neuromargareth.com.br/",
    cover: "/images/covers/descubra-os-sentidos-3d.webp",
    accent: "terra",
  },
  {
    id: "cinco-estrategias",
    name: "5 Estratégias para Comunicação no Autismo",
    category: "Materiais & Imprensa",
    badge: "Apostila Digital",
    summary:
      "Apostila em PDF (R$ 5,10) de Margareth Almeida, neuropsicopedagoga em Santos, com fichas, checklists, scripts e plano de 30 dias para famílias e professores apoiarem a comunicação de pessoas autistas.",
    ctaLabel: "Conhecer a apostila",
    url: "https://5-estrategias.neuromargareth.com.br/",
    accent: "terra",
  },
  {
    id: "atencao-em-jogo",
    name: "Atenção em Jogo",
    category: "Ferramentas & Loja",
    badge: "Jogos Gratuitos",
    summary:
      "Jogos gratuitos criados por Margareth Almeida, neuropsicopedagoga em Santos, para a criança treinar a concentração, a memória e o hábito de pensar antes de agir. Sem anúncios e sem cadastro.",
    ctaLabel: "Jogar agora",
    url: "https://atencao-em-jogo.neuromargareth.com.br/",
    accent: "navy",
  },
  {
    id: "historia-maluca",
    name: "História Maluca",
    category: "Ferramentas & Loja",
    badge: "Jogo de Histórias",
    summary:
      "Jogo gratuito de Margareth Almeida, neuropsicopedagoga em Santos, para a criança criar e contar histórias com começo, desafio, tentativa, emoção e final, no ritmo dela.",
    ctaLabel: "Criar uma história",
    url: "https://historia-maluca.neuromargareth.com.br/",
    accent: "peach",
  },
  {
    id: "colecao-apostilas",
    name: "Coleção Margareth Almeida",
    category: "Materiais & Imprensa",
    badge: "Catálogo de Apostilas",
    summary:
      "Acervo completo de apostilas pedagógicas e terapêuticas acessíveis para pais, professores e profissionais de apoio escolar.",
    ctaLabel: "Explorar apostilas",
    url: "https://apostila-promo.neuromargareth.com.br/",
    accent: "peach",
  },
  {
    id: "pranchas-caa",
    name: "Pranchas Pedagógicas CAA",
    category: "Materiais & Imprensa",
    badge: "Recurso Gratuito",
    summary:
      "Pranchas interativas e cartões de pareamento prontos para estimular a comunicação funcional de crianças não verbais ou com atraso na fala.",
    ctaLabel: "Acessar pranchas",
    url: "https://www.caaneuro.online/prancha",
    accent: "navy",
  },
  {
    id: "artigos-imprensa",
    name: "Portal de Artigos & Imprensa",
    category: "Materiais & Imprensa",
    badge: "10 Publicações",
    summary:
      "Reunião das colunas e matérias assinadas por Margareth Almeida em portais e revistas nacionais sobre TEA, TDAH, comportamento e desenvolvimento infantil.",
    ctaLabel: "Ler publicações",
    url: "https://materia-neuropsicopedagoga.neuromargareth.com.br/",
    accent: "navy",
  },
  {
    id: "br-terapeutas",
    name: "Perfil BR Terapeutas",
    category: "Materiais & Imprensa",
    badge: "Avaliações Verificadas",
    summary:
      "Página profissional verificada de Margareth Almeida na plataforma BR Terapeutas com credenciais, especialidades e relatos de famílias.",
    ctaLabel: "Ver perfil verificado",
    url: "https://www.brterapeutas.com.br/minhapagina/praia-grande/neuropsicopedagogia/5299",
    accent: "terra",
  },
];

export interface PressArticle {
  title: string;
  publisher: string;
  date: string;
  category: string;
  url: string;
}

export const PRESS_ARTICLES: PressArticle[] = [
  {
    title: "O papel da família no desenvolvimento de crianças com TEA",
    publisher: "O Centro-Oeste",
    date: "Abr 2026",
    category: "Família e TEA",
    url: "https://www.ocentroeste.com.br/2026/04/o-papel-da-familia-no-desenvolvimento.html",
  },
  {
    title: "TDAH ou Autismo: como diferenciar e por que muitas famílias se confundem",
    publisher: "Revista Creator",
    date: "Mar 2026",
    category: "Diagnóstico Diferencial",
    url: "https://revistacreator.com.br/tdah-ou-autismo/",
  },
  {
    title: "Seu filho não obedece ou não consegue? O que ninguém explica sobre comportamento infantil",
    publisher: "O Centro-Oeste",
    date: "Mar 2026",
    category: "Comportamento",
    url: "https://www.ocentroeste.com.br/2026/03/seu-filho-nao-obedece-ou-nao-consegue-o.html",
  },
  {
    title: "Sinais de autismo e TDAH na infância que passam despercebidos",
    publisher: "InfluenceNow",
    date: "Fev 2026",
    category: "Sinais Precoces",
    url: "https://influencenow.com.br/sinais-de-autismo-na-infancia-e-de-tdah-na-infancia-que-passam-despercebidos-e-por-que-isso-importa/",
  },
  {
    title: "Por que tantos pais sentem uma tristeza intensa ao receber o diagnóstico de TEA",
    publisher: "Conexão CEO",
    date: "Fev 2026",
    category: "Acolhimento Parental",
    url: "https://conexaoceo.com.br/por-que-tantos-pais-sentem-uma-tristeza-intensa-ao-receber-o-diagnostico-de-tea-do-filho/",
  },
  {
    title: "Autonomia no brincar: por que seu filho precisa fazer sozinho, mesmo que não seja perfeito",
    publisher: "Revista Creator",
    date: "Jan 2026",
    category: "Desenvolvimento",
    url: "https://revistacreator.com.br/autonomia-no-brincar-por-que-seu-filho-precisa-fazer-sozinho-mesmo-que-nao-seja-perfeito/",
  },
  {
    title: "Brincar também é inclusão: por que nem todo brinquedo serve para toda criança",
    publisher: "Revista Imprensa Brasil",
    date: "Jan 2026",
    category: "Inclusão",
    url: "https://revistaimprensabrasil.com.br/brincar-tambem-e-inclusao-por-que-nem-todo-brinquedo-serve-para-toda-crianca/",
  },
  {
    title: "Neurodivergência: o que é, como identificar e como lidar na infância",
    publisher: "Jornal Impacto de Goiás",
    date: "Fev 2026",
    category: "Neurodivergência",
    url: "https://www.jornalimpactodegoias.com/2026/02/neurodivergencia-o-que-e-como.html",
  },
  {
    title: "Como criar um ambiente de brincar seguro e estimulante para crianças neurodivergentes",
    publisher: "Revista Creator",
    date: "Dez 2025",
    category: "Ambiente Sensorial",
    url: "https://revistacreator.com.br/como-criar-um-ambiente-de-brincar-seguro-e-estimulante-para-criancas-neurodivergentes/",
  },
  {
    title: "Autismo ou TDAH: quando buscar avaliação especializada na infância",
    publisher: "O Centro-Oeste",
    date: "Mar 2026",
    category: "TEA e TDAH",
    url: "https://www.ocentroeste.com.br/2026/03/autismo-ou-tdah-como-diferenciar-e-por.html",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const LOCAL_FAQS: FaqItem[] = [
  {
    question: "O que faz uma neuropsicopedagoga e por que meu filho pode precisar desse atendimento?",
    answer:
      "A neuropsicopedagoga une neurociências, psicologia cognitiva e pedagogia para avaliar e intervir diretamente em como o cérebro aprende. Em vez de repetir conteúdos escolares, o atendimento neuropsicopedagógico investiga atenção, memória, linguagem, percepção e funções executivas, tratando a causa real dos bloqueios para que a criança ganhe autonomia duradoura.",
  },
  {
    question: "Preciso ter laudo médico de autismo ou TDAH para agendar atendimento em Santos?",
    answer:
      "Não. A avaliação e o atendimento neuropsicopedagógico podem começar assim que a família ou a escola percebem sinais de dificuldade na alfabetização, leitura, escrita, matemática, atenção ou organização, com ou sem laudo fechado. Quando há indícios que pedem avaliação médica ou terapêutica complementar, a família recebe orientação clara.",
  },
  {
    question: "Onde fica o consultório presencial de Margareth Almeida em Santos?",
    answer:
      "O consultório fica na Avenida Ana Costa, 79A, Conjunto 12, Sala 1, Vila Mathias, Santos, SP (CEP 11060-001). É um ponto central e de fácil acesso tanto para moradores de todos os bairros de Santos quanto para famílias que vêm de São Vicente, Praia Grande, Guarujá, Cubatão, Bertioga, Mongaguá, Itanhaém, Peruíbe e demais cidades do Litoral de São Paulo.",
  },
  {
    question: "Qual a diferença entre psicopedagoga e neuropsicopedagoga?",
    answer:
      "A neuropsicopedagogia integra os conhecimentos da pedagogia e da psicologia cognitiva às descobertas das neurociências aplicadas à aprendizagem. Isso permite mapear funções cognitivas como memória operacional, atenção sustentada, linguagem e autorregulação, estruturando atendimentos clínicos precisos especialmente em casos de TEA, TDAH, dislexia e discalculia.",
  },
  {
    question: "A partir de qual idade posso levar meu filho para avaliação neuropsicopedagógica?",
    answer:
      "Sinais precoces podem ser observados já na Educação Infantil (entre 4 e 5 anos), especialmente em linguagem, atenção, coordenação motora e interesse pelas letras. No Ensino Fundamental e na adolescência, o atendimento neuropsicopedagógico apoia tanto na alfabetização quanto na organização de estudos, interpretação de textos e autoconfiança.",
  },
  {
    question: "Como funciona o primeiro contato e o agendamento pelo WhatsApp?",
    answer:
      "Basta clicar no botão de WhatsApp desta página para falar diretamente pelo número (13) 97814-1244. Você conta brevemente a idade do seu filho, a cidade onde mora e o que tem observado em casa ou na escola. A partir dessa primeira conversa, alinhamos os horários disponíveis para a escuta inicial presencial na Av. Ana Costa, 79A.",
  },
  {
    question: "O atendimento neuropsicopedagógico substitui médico neuropediatra, psicólogo ou fonoaudiólogo?",
    answer:
      "Não. A neuropsicopedagogia atua especificamente sobre os processos cognitivos de aprendizagem, neurodesenvolvimento e orientação familiar. Ela caminha de forma complementar à equipe multidisciplinar (neuropediatra, psicólogo, fonoaudiólogo e terapeuta ocupacional), trocando relatórios e estratégias quando necessário.",
  },
];

export const SCOPE_ETHICAL_NOTICE =
  "O atendimento neuropsicopedagógico atua sobre os processos de aprendizagem, avaliação e intervenção cognitivo-pedagógica e orientação familiar. Não emite diagnóstico médico (CID) nem substitui consultas com neuropediatra, psiquiatra, psicólogo clínico ou fonoaudiólogo.";
