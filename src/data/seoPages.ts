// Páginas de cauda longa (SEO + GEO + RAG) — 17/12/2026.
// Pesquisa: quem aparece na frente em "neuropsicopedagoga Santos" são diretórios (BR Terapeutas, ConsultasPsi) e
// clínicas com UMA página por serviço + cidade (Neurosantos, Instituto Almai, Espaço Adapta, Solange Psicóloga).
// Cada página aqui responde a uma busca real de quem procura na Baixada Santista, no litoral e na Grande SP:
// resposta direta no topo (para buscadores com IA citarem), seções, perguntas frequentes e links internos.
// Só fatos publicados no site e na bio de @neuromargarethapoio. Sem preço, sem prazo, sem promessa de resultado.

export type SeoKind = "cidade" | "tema" | "modalidade";

export interface SeoSection {
  h2: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface SeoFaq {
  q: string;
  a: string;
}

export interface SeoPage {
  slug: string;
  kind: SeoKind;
  metaTitle: string;
  metaDescription: string;
  kicker: string;
  h1: string;
  answer: string;
  keywords: string[];
  areaServed: string[];
  sections: SeoSection[];
  faqs: SeoFaq[];
  related: string[];
}

const PRESENCIAL_ONLINE =
  "O atendimento é presencial no consultório da Av. Ana Costa, 79A, na Vila Mathias, em Santos, e também online para crianças e adolescentes a partir dos 10 anos.";

const SEM_LAUDO: SeoFaq = {
  q: "Preciso ter laudo para agendar?",
  a: "Não. O atendimento pode começar assim que a família ou a escola percebem sinais de dificuldade, com ou sem laudo. Quando há indícios que pedem avaliação médica ou de outra área, a família recebe orientação sobre o encaminhamento.",
};

const ESCOPO: SeoFaq = {
  q: "A neuropsicopedagogia substitui médico, psicólogo ou fonoaudiólogo?",
  a: "Não. A neuropsicopedagogia atua sobre os processos de aprendizagem e a orientação da família. Não emite diagnóstico médico (CID) e caminha junto com neuropediatra, psicólogo, fonoaudiólogo e terapeuta ocupacional quando eles fazem parte do caso.",
};

const COMO_AGENDAR: SeoFaq = {
  q: "Como agendar?",
  a: "Pelo WhatsApp (13) 97814-1244 ou pelo e-mail contato@neuromargareth.com.br. Conte a idade da criança, a cidade onde vocês moram e o que tem observado em casa ou na escola. A partir dessa conversa são combinados os horários da escuta inicial.",
};

function cidadePage(opts: {
  slug: string;
  cidade: string;
  cidades?: string[];
  regiao: string;
  acesso: string;
  extraFaq: SeoFaq;
  related: string[];
}): SeoPage {
  const lista = opts.cidades ?? [opts.cidade];
  return {
    slug: opts.slug,
    kind: "cidade",
    metaTitle: `Neuropsicopedagoga para famílias de ${opts.cidade} | Margareth Almeida`,
    metaDescription: `Neuropsicopedagoga para famílias de ${opts.cidade}: dificuldades de aprendizagem, dislexia, TDAH e autismo. Presencial e online a partir dos 10 anos.`,
    kicker: `${opts.regiao} · ${opts.cidade}`,
    h1: `Neuropsicopedagoga para famílias de ${opts.cidade}`,
    answer: `Margareth Almeida é neuropsicopedagoga, especialista em ABA, e atende crianças e adolescentes de ${opts.cidade} com dificuldades de aprendizagem, dislexia, discalculia, TDAH e autismo. ${PRESENCIAL_ONLINE}`,
    keywords: lista.flatMap((c) => [
      `neuropsicopedagoga ${c}`,
      `psicopedagoga ${c}`,
      `avaliação neuropsicopedagógica ${c}`,
      `dificuldade de aprendizagem ${c}`,
    ]),
    areaServed: lista,
    sections: [
      {
        h2: `Quando procurar uma neuropsicopedagoga em ${opts.cidade}`,
        paragraphs: [
          "Quando a criança se esforça e mesmo assim a leitura, a escrita, a matemática ou a atenção não acompanham a turma, vale investigar como ela aprende. A dificuldade costuma aparecer como desinteresse, choro na hora da lição ou notas baixas, mas muitas vezes é um sinal pedindo leitura técnica.",
        ],
        bullets: [
          "Lê devagar, troca letras parecidas ou não entende o que acabou de ler",
          "Trava na hora da conta, mesmo sabendo a tabuada em casa",
          "Começa a tarefa e não termina, perde o material, parece desligada",
          "Evita a lição, chora ou se irrita quando precisa ler ou escrever",
        ],
      },
      {
        h2: `Como chegar de ${opts.cidade} ao consultório`,
        paragraphs: [
          opts.acesso,
          "O consultório fica na Avenida Ana Costa, 79A, Conjunto 12, Sala 1, Vila Mathias, Santos (CEP 11060-001), no corredor principal da cidade. O atendimento presencial é sempre com horário agendado.",
        ],
      },
      {
        h2: "Presencial ou online?",
        paragraphs: [
          "Crianças menores costumam se beneficiar do encontro presencial, com materiais concretos e a família por perto. Para crianças a partir dos 10 anos e adolescentes, o acompanhamento também pode ser online, o que evita o deslocamento quando a rotina da família é apertada.",
          "Na primeira conversa pelo WhatsApp dá para entender qual formato faz mais sentido para o seu filho.",
        ],
      },
      {
        h2: "Como funciona o atendimento",
        paragraphs: [
          "Começa com uma escuta da família, sem pressa e sem julgamento. Depois vem a avaliação neuropsicopedagógica, que olha atenção, memória, linguagem, raciocínio e funções executivas. Os pais recebem uma devolutiva clara e, quando indicado, começa a intervenção individualizada, com orientação para casa e diálogo com a escola.",
        ],
      },
    ],
    faqs: [opts.extraFaq, SEM_LAUDO, ESCOPO, COMO_AGENDAR],
    related: opts.related,
  };
}

function temaPage(p: Omit<SeoPage, "kind" | "areaServed"> & { areaServed?: string[] }): SeoPage {
  return { kind: "tema", areaServed: p.areaServed ?? ["Santos", "Baixada Santista", "Litoral de São Paulo"], ...p };
}

export const SEO_PAGES: SeoPage[] = [
  // ── cidades ──────────────────────────────────────────────────────────────────────────────
  {
    ...cidadePage({
      slug: "neuropsicopedagoga-em-santos",
      cidade: "Santos",
      regiao: "Baixada Santista",
      acesso:
        "Para quem mora em Santos, o consultório fica em ponto central da Av. Ana Costa, perto do Gonzaga, do Campo Grande, da Vila Belmiro, do Embaré e do centro, com fácil acesso por ônibus e carro.",
      extraFaq: {
        q: "Onde fica o consultório em Santos?",
        a: "Na Avenida Ana Costa, 79A, Conjunto 12, Sala 1, Vila Mathias, Santos, SP, CEP 11060-001. O atendimento presencial é com horário agendado.",
      },
      related: ["neuropsicopedagoga-baixada-santista", "avaliacao-neuropsicopedagogica-santos", "autismo-aba-santos"],
    }),
    metaTitle: "Neuropsicopedagoga em Santos (Av. Ana Costa, 79A) | Margareth Almeida",
    h1: "Neuropsicopedagoga em Santos",
  },
  {
    slug: "neuropsicopedagoga-baixada-santista",
    kind: "cidade",
    metaTitle: "Neuropsicopedagoga na Baixada Santista: São Vicente, Praia Grande, Guarujá e mais",
    metaDescription:
      "Neuropsicopedagoga para as 9 cidades da Baixada Santista: São Vicente, Praia Grande, Guarujá, Cubatão, Bertioga e mais. Consultório na Av. Ana Costa, Santos.",
    kicker: "Baixada Santista · 9 cidades",
    h1: "Neuropsicopedagoga para famílias da Baixada Santista",
    answer:
      "Famílias de São Vicente, Praia Grande, Guarujá, Cubatão, Bertioga, Mongaguá, Itanhaém e Peruíbe são atendidas pela neuropsicopedagoga Margareth Almeida no consultório da Av. Ana Costa, 79A, em Santos, ponto central da Baixada. Para crianças a partir dos 10 anos e adolescentes, o acompanhamento também pode ser online.",
    keywords: [
      "neuropsicopedagoga Baixada Santista",
      "neuropsicopedagoga São Vicente",
      "neuropsicopedagoga Praia Grande",
      "neuropsicopedagoga Guarujá",
      "neuropsicopedagoga Cubatão",
      "neuropsicopedagoga Bertioga",
      "neuropsicopedagoga Mongaguá",
      "neuropsicopedagoga Itanhaém",
      "neuropsicopedagoga Peruíbe",
    ],
    areaServed: ["São Vicente", "Praia Grande", "Guarujá", "Cubatão", "Bertioga", "Mongaguá", "Itanhaém", "Peruíbe", "Santos"],
    sections: [
      {
        h2: "São Vicente",
        paragraphs: [
          "São Vicente faz divisa com Santos. Para a maioria das famílias vicentinas, o caminho até a Av. Ana Costa é curto, de carro, ônibus ou VLT, o que facilita manter a frequência dos encontros presenciais.",
        ],
      },
      {
        h2: "Praia Grande",
        paragraphs: [
          "De Praia Grande, o trajeto passa por São Vicente e chega ao corredor da Av. Ana Costa. Muitas famílias combinam o horário com a rotina de trabalho ou de escola em Santos; para crianças a partir dos 10 anos, parte do acompanhamento pode ser online.",
        ],
      },
      {
        h2: "Guarujá",
        paragraphs: [
          "Do Guarujá, as famílias chegam a Santos pela balsa ou pela Rodovia Cônego Domênico Rangoni. O consultório fica no corredor central da cidade.",
        ],
      },
      {
        h2: "Cubatão",
        paragraphs: [
          "De Cubatão, o acesso a Santos é direto pela entrada da cidade, e o consultório fica a poucos minutos dela, na Av. Ana Costa.",
        ],
      },
      {
        h2: "Bertioga",
        paragraphs: [
          "De Bertioga, o caminho até Santos é pela Rodovia Cônego Domênico Rangoni. Por ser um deslocamento maior, vale combinar o melhor dia e horário já no primeiro contato e avaliar o acompanhamento online quando a criança tem 10 anos ou mais.",
        ],
      },
      {
        h2: "Mongaguá",
        paragraphs: [
          "De Mongaguá, o caminho até Santos é pela Rodovia Padre Manoel da Nóbrega, passando por Praia Grande e São Vicente. Dá para combinar os encontros presenciais em dias fixos.",
        ],
      },
      {
        h2: "Itanhaém",
        paragraphs: [
          "De Itanhaém, o acesso também é pela Padre Manoel da Nóbrega. Muitas famílias fazem a avaliação presencial em Santos e seguem com encontros online quando a criança tem 10 anos ou mais.",
        ],
      },
      {
        h2: "Peruíbe",
        paragraphs: [
          "Peruíbe é a cidade mais distante da Baixada em relação a Santos. A avaliação pode ser presencial no consultório, e o acompanhamento online é uma opção para crianças a partir dos 10 anos e adolescentes.",
        ],
      },
      {
        h2: "Santos",
        paragraphs: [
          "Para quem mora em Santos, o consultório fica na Av. Ana Costa, 79A, na Vila Mathias, perto do Gonzaga, do Campo Grande e do centro. Veja a página completa de atendimento em Santos.",
        ],
      },
      {
        h2: "O que a família encontra no consultório",
        paragraphs: [
          "Escuta inicial sem pressa, avaliação neuropsicopedagógica (atenção, memória, linguagem, raciocínio e funções executivas), devolutiva clara para os pais e, quando indicado, intervenção individualizada, orientação para casa e diálogo com a escola.",
        ],
      },
    ],
    faqs: [
      {
        q: "Existe atendimento presencial fora de Santos?",
        a: "O atendimento presencial é no consultório da Av. Ana Costa, 79A, em Santos, que fica em ponto central para as cidades da Baixada. Para crianças a partir dos 10 anos e adolescentes, também existe o acompanhamento online.",
      },
      SEM_LAUDO,
      ESCOPO,
      COMO_AGENDAR,
    ],
    related: ["neuropsicopedagoga-em-santos", "neuropsicopedagoga-online", "avaliacao-neuropsicopedagogica-santos"],
  },
  {
    slug: "neuropsicopedagoga-litoral-de-sp",
    kind: "cidade",
    metaTitle: "Neuropsicopedagoga para o Litoral Norte e o Litoral Sul de SP | Margareth Almeida",
    metaDescription:
      "Ubatuba, Caraguatatuba, São Sebastião, Ilhabela, Iguape, Ilha Comprida e Cananéia: avaliação presencial em Santos e online a partir dos 10 anos.",
    kicker: "Litoral Norte e Litoral Sul",
    h1: "Neuropsicopedagoga para o Litoral Norte e o Litoral Sul de SP",
    answer:
      "Para famílias do Litoral Norte (Ubatuba, Caraguatatuba, São Sebastião e Ilhabela) e do Litoral Sul (Iguape, Ilha Comprida e Cananéia), a neuropsicopedagoga Margareth Almeida oferece avaliação presencial no consultório de Santos e acompanhamento online para crianças a partir dos 10 anos e adolescentes, o que reduz as viagens longas.",
    keywords: [
      "neuropsicopedagoga Litoral Norte SP",
      "neuropsicopedagoga Caraguatatuba",
      "neuropsicopedagoga Ubatuba",
      "neuropsicopedagoga São Sebastião",
      "neuropsicopedagoga Ilhabela",
      "neuropsicopedagoga Litoral Sul SP",
      "neuropsicopedagoga Iguape",
      "neuropsicopedagoga Cananéia",
    ],
    areaServed: ["Ubatuba", "Caraguatatuba", "São Sebastião", "Ilhabela", "Iguape", "Ilha Comprida", "Cananéia"],
    sections: [
      {
        h2: "Litoral Norte: Ubatuba, Caraguatatuba, São Sebastião e Ilhabela",
        paragraphs: [
          "O caminho até Santos é pela Rio-Santos e pode levar horas. Por isso, o mais comum é concentrar o presencial em momentos-chave, como a avaliação, e seguir com encontros online quando a criança tem 10 anos ou mais.",
        ],
      },
      {
        h2: "Litoral Sul: Iguape, Ilha Comprida e Cananéia",
        paragraphs: [
          "A viagem até Santos também é longa. O acompanhamento online é uma opção para crianças a partir dos 10 anos e adolescentes; para os menores, o presencial em Santos costuma funcionar melhor, e o melhor formato é combinado na primeira conversa.",
        ],
      },
      {
        h2: "Como a família participa à distância",
        paragraphs: [
          "Mesmo com encontros online, a família recebe a devolutiva e orientações concretas para a rotina de casa, e a escola pode receber sugestões de adaptação.",
        ],
      },
    ],
    faqs: [
      {
        q: "Preciso ir a Santos toda semana?",
        a: "Não necessariamente. Para crianças a partir dos 10 anos e adolescentes, o acompanhamento pode ser online. O formato é combinado na primeira conversa.",
      },
      SEM_LAUDO,
      ESCOPO,
      COMO_AGENDAR,
    ],
    related: ["neuropsicopedagoga-online", "neuropsicopedagoga-baixada-santista", "tdah-santos"],
  },
  {
    slug: "neuropsicopedagoga-online",
    kind: "modalidade",
    metaTitle: "Neuropsicopedagoga online a partir dos 10 anos | Margareth Almeida",
    metaDescription:
      "Acompanhamento neuropsicopedagógico online a partir dos 10 anos para famílias de São Paulo e Grande SP: aprendizagem, dislexia, TDAH e autismo.",
    kicker: "Modalidade · Online",
    h1: "Neuropsicopedagoga online, a partir dos 10 anos",
    answer:
      "Margareth Almeida, neuropsicopedagoga e especialista em ABA, faz acompanhamento online para crianças a partir dos 10 anos e adolescentes, com orientação para a família e diálogo com a escola. Atende famílias da capital, da Grande São Paulo e de qualquer cidade do estado.",
    keywords: [
      "neuropsicopedagoga online",
      "neuropsicopedagogia online São Paulo",
      "neuropsicopedagoga online adolescente",
      "atendimento neuropsicopedagógico online TDAH",
    ],
    areaServed: ["São Paulo", "Grande São Paulo", "Guarulhos", "São Bernardo do Campo", "Santo André", "Osasco", "Estado de São Paulo"],
    sections: [
      {
        h2: "Para quem é",
        paragraphs: [
          "Para crianças a partir dos 10 anos e adolescentes com dificuldades de leitura, escrita, matemática, atenção ou organização dos estudos, com ou sem laudo de TDAH, autismo ou dislexia.",
        ],
      },
      {
        h2: "Como funciona à distância",
        paragraphs: [
          "Os encontros acontecem por vídeo, com atividades pensadas para a tela. A família participa da escuta inicial e da devolutiva, recebe orientações para a rotina de casa, e a escola pode receber sugestões de adaptação.",
        ],
      },
      {
        h2: "E para crianças menores de 10 anos?",
        paragraphs: [
          "Para os menores, o atendimento é presencial no consultório da Av. Ana Costa, 79A, em Santos, com materiais concretos e a família por perto.",
        ],
      },
    ],
    faqs: [
      {
        q: "A partir de que idade existe atendimento online?",
        a: "A partir dos 10 anos. Para crianças menores, o atendimento é presencial em Santos.",
      },
      SEM_LAUDO,
      ESCOPO,
      COMO_AGENDAR,
    ],
    related: ["tdah-santos", "dislexia-santos", "neuropsicopedagoga-litoral-de-sp"],
  },

  // ── temas ────────────────────────────────────────────────────────────────────────────────
  temaPage({
    slug: "avaliacao-neuropsicopedagogica-santos",
    metaTitle: "Avaliação neuropsicopedagógica em Santos | Margareth Almeida",
    metaDescription:
      "Como funciona a avaliação neuropsicopedagógica em Santos: escuta da família, atenção, memória, linguagem e funções executivas, devolutiva e plano.",
    kicker: "Avaliação · Santos/SP",
    h1: "Avaliação neuropsicopedagógica em Santos",
    answer:
      "A avaliação neuropsicopedagógica investiga como a criança aprende na prática (atenção, memória, linguagem, percepção, raciocínio e funções executivas) para descobrir onde o caminho trava. Em Santos, é feita por Margareth Almeida no consultório da Av. Ana Costa, 79A, com ou sem laudo, e termina com uma devolutiva clara para os pais.",
    keywords: [
      "avaliação neuropsicopedagógica Santos",
      "avaliação neuropsicopedagógica infantil Baixada Santista",
      "avaliação de aprendizagem Santos",
      "avaliação psicopedagógica Santos",
    ],
    sections: [
      {
        h2: "O que a avaliação investiga",
        paragraphs: [
          "Mais do que a nota, a avaliação olha para o processo: como a criança presta atenção, guarda e recupera informações, entende o que lê, organiza a tarefa e lida com a frustração.",
        ],
        bullets: [
          "Atenção sustentada e memória de trabalho",
          "Linguagem oral e escrita, leitura e compreensão",
          "Raciocínio lógico e matemático",
          "Funções executivas: planejar, começar, sustentar e terminar",
          "Aspectos emocionais ligados à aprendizagem",
        ],
      },
      {
        h2: "Como funciona, passo a passo",
        paragraphs: [
          "1. Escuta inicial da família, sem pressa e sem julgamento. 2. Avaliação neuropsicopedagógica com a criança. 3. Devolutiva clara para os pais, com o mapa das dificuldades e das potencialidades. 4. Quando indicado, intervenção individualizada, orientação para casa e diálogo com a escola.",
        ],
      },
      {
        h2: "Com ou sem laudo",
        paragraphs: [
          "A avaliação pode começar sem diagnóstico fechado. Quando aparecem sinais que pedem a avaliação de outra área (neuropediatria, psicologia, fonoaudiologia), a família é orientada sobre o encaminhamento.",
        ],
      },
    ],
    faqs: [SEM_LAUDO, ESCOPO, COMO_AGENDAR],
    related: ["avaliacao-neuropsicologica-ou-neuropsicopedagogica", "dificuldade-de-aprendizagem-santos", "neuropsicopedagoga-em-santos"],
  }),
  temaPage({
    slug: "dislexia-santos",
    metaTitle: "Dislexia em Santos: avaliação e acompanhamento | Margareth Almeida",
    metaDescription:
      "Seu filho troca letras ou não entende o que lê? Avaliação e intervenção neuropsicopedagógica para dislexia e disortografia em Santos.",
    kicker: "Leitura e escrita · Santos/SP",
    h1: "Dislexia: avaliação e acompanhamento em Santos",
    answer:
      "Ler devagar, trocar letras parecidas ou não entender o que acabou de ler são sinais que pedem investigação da consciência fonológica e da compreensão leitora. Em Santos, a neuropsicopedagoga Margareth Almeida avalia essas habilidades e constrói a intervenção com a família e a escola.",
    keywords: ["dislexia Santos", "avaliação dislexia Baixada Santista", "disortografia Santos", "criança troca letras Santos"],
    sections: [
      {
        h2: "Sinais que merecem atenção",
        paragraphs: ["Um sinal sozinho não fecha diagnóstico, mas vários juntos merecem um olhar técnico."],
        bullets: [
          "Leitura lenta e cansativa, com muitas trocas",
          "Troca de letras parecidas na escrita (b/d, p/q, f/v)",
          "Lê o texto, mas não consegue contar o que leu",
          "Evita ler em voz alta e se frustra na lição",
        ],
      },
      {
        h2: "Quer conferir os sinais com calma?",
        paragraphs: [
          "Na página inicial do site há um checklist interativo de sinais de leitura, escrita, atenção e comportamento. Ele não dá diagnóstico, mas ajuda a organizar o que você observa antes da primeira conversa.",
        ],
        bullets: [
          "Faça o checklist interativo de sinais na página inicial do site",
        ],
      },
      {
        h2: "O que a intervenção trabalha",
        paragraphs: [
          "A intervenção vai à raiz: consciência fonológica, relação entre som e letra, fluência e compreensão. Em paralelo, a família recebe orientação para a hora da lição e a escola recebe sugestões de adaptação.",
        ],
      },
    ],
    faqs: [SEM_LAUDO, ESCOPO, COMO_AGENDAR],
    related: ["discalculia-santos", "avaliacao-neuropsicopedagogica-santos", "adaptacao-escolar-pei-santos"],
  }),
  temaPage({
    slug: "tdah-santos",
    metaTitle: "TDAH em Santos: neuropsicopedagogia e funções executivas | Margareth Almeida",
    metaDescription:
      "Começa a tarefa e não termina? Acompanhamento neuropsicopedagógico de TDAH e funções executivas em Santos e online a partir dos 10 anos.",
    kicker: "Atenção e organização · Santos/SP",
    h1: "TDAH: acompanhamento neuropsicopedagógico em Santos",
    answer:
      "No TDAH, o que mais pesa na escola costuma ser começar, sustentar e terminar uma tarefa. A neuropsicopedagoga Margareth Almeida trabalha atenção, memória de trabalho e planejamento, transformando tarefas grandes em passos previsíveis, presencialmente em Santos ou online a partir dos 10 anos.",
    keywords: ["TDAH Santos", "neuropsicopedagoga TDAH Santos", "funções executivas criança Santos", "TDAH Baixada Santista acompanhamento"],
    sections: [
      {
        h2: "Sinais comuns em casa e na escola",
        paragraphs: [],
        bullets: [
          "Começa a tarefa e não termina",
          "Perde o material e esquece combinados",
          "Parece desligada mesmo quando quer prestar atenção",
          "Se frustra rápido com tarefas longas",
        ],
      },
      {
        h2: "Quer conferir os sinais com calma?",
        paragraphs: [
          "Na página inicial do site há um checklist interativo de sinais de leitura, escrita, atenção e comportamento. Ele não dá diagnóstico, mas ajuda a organizar o que você observa antes da primeira conversa.",
        ],
        bullets: [
          "Faça o checklist interativo de sinais na página inicial do site",
        ],
      },
      {
        h2: "Como a neuropsicopedagogia ajuda",
        paragraphs: [
          "O trabalho com funções executivas transforma o que parece impossível em etapas possíveis. Quando a criança consegue concluir, volta a acreditar que é capaz. A família recebe combinados concretos para a rotina, e a escola, estratégias para a sala de aula.",
          "A neuropsicopedagogia não faz o diagnóstico médico de TDAH: ela atua na aprendizagem e caminha junto com o médico quando ele faz parte do caso.",
        ],
      },
    ],
    faqs: [SEM_LAUDO, ESCOPO, COMO_AGENDAR],
    related: ["orientacao-parental-santos", "neuropsicopedagoga-online", "autismo-aba-santos"],
  }),
  temaPage({
    slug: "autismo-aba-santos",
    metaTitle: "Autismo (TEA) e ABA em Santos: neuropsicopedagoga | Margareth Almeida",
    metaDescription:
      "Acompanhamento neuropsicopedagógico de crianças autistas em Santos, por especialista em ABA: aprendizagem, rotina, comunicação e escola.",
    kicker: "Autismo (TEA) · Santos/SP",
    h1: "Autismo e ABA: neuropsicopedagoga em Santos",
    answer:
      "Margareth Almeida é neuropsicopedagoga com pós-graduação em ABA (Análise do Comportamento Aplicada) e acompanha crianças e adolescentes autistas na aprendizagem, na rotina e na comunicação, em Santos e na Baixada Santista. O foco é entender o que está por trás do comportamento e construir estratégias que funcionem em casa e na escola.",
    keywords: ["autismo Santos", "ABA Santos", "neuropsicopedagoga autismo Santos", "TEA Baixada Santista aprendizagem"],
    sections: [
      {
        h2: "O que o acompanhamento olha",
        paragraphs: [
          "Cada criança autista tem o seu jeito de aprender. O acompanhamento observa comunicação, rotina, regulação e as habilidades acadêmicas, e transforma isso em objetivos claros para casa e para a escola.",
        ],
      },
      {
        h2: "Ponte com a escola",
        paragraphs: [
          "Diálogo técnico com professores e coordenação sobre adaptações pedagógicas e o PEI, para que o estudante participe com dignidade.",
        ],
      },
      {
        h2: "Comunicação alternativa",
        paragraphs: [
          "Para crianças que ainda não falam ou falam pouco, Margareth criou o CAA NEURO, aplicativo gratuito de comunicação alternativa, que pode apoiar a rotina em casa.",
        ],
      },
    ],
    faqs: [SEM_LAUDO, ESCOPO, COMO_AGENDAR],
    related: ["adaptacao-escolar-pei-santos", "orientacao-parental-santos", "tdah-santos"],
  }),
  temaPage({
    slug: "discalculia-santos",
    metaTitle: "Discalculia em Santos: dificuldade em matemática | Margareth Almeida",
    metaDescription:
      "Criança que trava na conta mesmo sabendo a tabuada em casa? Avaliação e intervenção neuropsicopedagógica para discalculia e dificuldade em matemática em Santos.",
    kicker: "Matemática · Santos/SP",
    h1: "Discalculia e dificuldade em matemática em Santos",
    answer:
      "Quando a criança trava na hora da conta, mesmo sabendo a tabuada em casa, vale investigar raciocínio lógico, memória de trabalho e atenção. A neuropsicopedagoga Margareth Almeida avalia essas habilidades em Santos e constrói a intervenção junto com a família e a escola.",
    keywords: ["discalculia Santos", "dificuldade em matemática Santos", "criança não aprende matemática Baixada Santista"],
    sections: [
      {
        h2: "Sinais que merecem atenção",
        paragraphs: [],
        bullets: [
          "Trava na conta mesmo sabendo o conteúdo",
          "Confunde sinais e a ordem dos números",
          "Não entende o enunciado do problema",
          "Ansiedade forte em prova de matemática",
        ],
      },
      {
        h2: "Quer conferir os sinais com calma?",
        paragraphs: [
          "Na página inicial do site há um checklist interativo de sinais de leitura, escrita, atenção e comportamento. Ele não dá diagnóstico, mas ajuda a organizar o que você observa antes da primeira conversa.",
        ],
        bullets: [
          "Faça o checklist interativo de sinais na página inicial do site",
        ],
      },
      {
        h2: "O que a intervenção trabalha",
        paragraphs: [
          "Senso numérico, raciocínio, memória de trabalho e estratégias para resolver problemas, com materiais concretos e passos previsíveis.",
        ],
      },
    ],
    faqs: [SEM_LAUDO, ESCOPO, COMO_AGENDAR],
    related: ["dislexia-santos", "dificuldade-de-aprendizagem-santos", "avaliacao-neuropsicopedagogica-santos"],
  }),
  temaPage({
    slug: "dificuldade-de-aprendizagem-santos",
    metaTitle: "Dificuldade de aprendizagem em Santos: o que fazer | Margareth Almeida",
    metaDescription:
      "Seu filho se esforça e a nota não vem? Entenda quando procurar uma neuropsicopedagoga em Santos e como a avaliação descobre onde a aprendizagem trava.",
    kicker: "Aprendizagem · Santos/SP",
    h1: "Dificuldade de aprendizagem em Santos: o que fazer",
    answer:
      "Se a criança se esforça e a nota não vem, o primeiro passo é investigar como ela aprende, e não só repetir o conteúdo. A neuropsicopedagoga Margareth Almeida, em Santos, avalia atenção, memória, linguagem e funções executivas para encontrar a causa e montar um plano com a família e a escola.",
    keywords: ["dificuldade de aprendizagem Santos", "filho não aprende o que fazer Santos", "criança com dificuldade na escola Baixada Santista"],
    sections: [
      {
        h2: "Não é preguiça",
        paragraphs: [
          "Desinteresse, choro na lição e notas baixas muitas vezes são sinais de que algum processo da aprendizagem está travando. Quando a família e a escola entendem a causa, a rotina fica mais leve e a criança volta a acreditar que é capaz.",
        ],
      },
      {
        h2: "O que fazer agora",
        paragraphs: [],
        bullets: [
          "Anote o que você observa em casa e o que a escola relata",
          "Faça o checklist de sinais na página inicial do site",
          "Converse com a neuropsicopedagoga pelo WhatsApp para entender o próximo passo",
        ],
      },
    ],
    faqs: [SEM_LAUDO, ESCOPO, COMO_AGENDAR],
    related: ["avaliacao-neuropsicopedagogica-santos", "dislexia-santos", "discalculia-santos"],
  }),
  temaPage({
    slug: "avaliacao-neuropsicologica-ou-neuropsicopedagogica",
    metaTitle: "Avaliação neuropsicológica ou neuropsicopedagógica: qual a diferença?",
    metaDescription:
      "Diferença entre avaliação neuropsicológica e neuropsicopedagógica, quem faz cada uma e qual procurar primeiro quando a criança tem dificuldade na escola.",
    kicker: "Guia · Baixada Santista",
    h1: "Avaliação neuropsicológica ou neuropsicopedagógica: qual a diferença?",
    answer:
      "A avaliação neuropsicológica é feita por psicólogo especializado em neuropsicologia e pode apoiar diagnósticos junto ao médico. A avaliação neuropsicopedagógica é feita por neuropsicopedagogo e foca em como a criança aprende, para orientar a intervenção, a família e a escola. Uma não substitui a outra; muitas vezes elas se completam.",
    keywords: [
      "avaliação neuropsicológica ou neuropsicopedagógica",
      "diferença avaliação neuropsicológica neuropsicopedagógica",
      "avaliação neuropsicológica Santos",
      "avaliação neuropsicopedagógica Santos",
    ],
    sections: [
      {
        h2: "Quem faz cada uma",
        paragraphs: [
          "Neuropsicológica: psicólogo com formação em neuropsicologia. Neuropsicopedagógica: profissional da educação com pós-graduação em neuropsicopedagogia, como Margareth Almeida.",
        ],
      },
      {
        h2: "O foco de cada uma",
        paragraphs: [
          "A neuropsicopedagógica olha para o processo de aprender (leitura, escrita, matemática, atenção, organização) e termina em um plano prático para casa, para a escola e para a intervenção. Ela não emite diagnóstico médico (CID).",
        ],
      },
      {
        h2: "Qual procurar primeiro?",
        paragraphs: [
          "Se a queixa principal é escolar, a avaliação neuropsicopedagógica costuma ser um bom começo, com ou sem laudo. Quando aparecem sinais que pedem outra área, a família é orientada sobre o encaminhamento.",
        ],
      },
    ],
    faqs: [SEM_LAUDO, ESCOPO, COMO_AGENDAR],
    related: ["avaliacao-neuropsicopedagogica-santos", "neuropsicopedagoga-em-santos", "dificuldade-de-aprendizagem-santos"],
  }),
  temaPage({
    slug: "orientacao-parental-santos",
    metaTitle: "Orientação parental em Santos: lição de casa sem guerra | Margareth Almeida",
    metaDescription:
      "Orientação parental com neuropsicopedagoga em Santos: combinados concretos para a hora da lição, rotina mais leve e parceria com a escola.",
    kicker: "Família · Santos/SP",
    h1: "Orientação parental em Santos",
    answer:
      "Na orientação parental, os pais entendem o porquê de cada dificuldade do filho e recebem combinados concretos para transformar a hora da lição em parceria. Em Santos, faz parte do acompanhamento neuropsicopedagógico de Margareth Almeida.",
    keywords: ["orientação parental Santos", "orientação de pais dificuldade escolar Santos", "lição de casa briga criança"],
    sections: [
      {
        h2: "Para quem é",
        paragraphs: [
          "Para pais cansados, com culpa ou sem saber como ajudar na lição, e para famílias de crianças com TDAH, autismo, dislexia ou outras dificuldades de aprendizagem.",
        ],
      },
      {
        h2: "O que muda em casa",
        paragraphs: [
          "Nenhuma criança aprende sob medo ou comparação. Com combinados claros e um vínculo seguro, a criança ganha espaço para errar, tentar de novo e descobrir o próprio ritmo.",
        ],
      },
    ],
    faqs: [SEM_LAUDO, ESCOPO, COMO_AGENDAR],
    related: ["tdah-santos", "autismo-aba-santos", "adaptacao-escolar-pei-santos"],
  }),
  temaPage({
    slug: "adaptacao-escolar-pei-santos",
    metaTitle: "PEI e adaptação escolar em Santos | Margareth Almeida, neuropsicopedagoga",
    metaDescription:
      "Ponte técnica entre família e escola em Santos e na Baixada Santista: PEI, adaptações pedagógicas e estratégias de sala de aula.",
    kicker: "Escola e inclusão · Santos/SP",
    h1: "PEI e adaptação escolar em Santos",
    answer:
      "Parte do trabalho da neuropsicopedagoga é conversar com professores e coordenação: o que a avaliação mostrou, quais adaptações fazem sentido e que estratégias ajudam em sala. Em Santos e na Baixada Santista, Margareth Almeida faz essa ponte técnica sobre o PEI para que o estudante participe com dignidade.",
    keywords: ["PEI Santos", "adaptação escolar Santos", "plano educacional individualizado Baixada Santista", "inclusão escolar Santos"],
    sections: [
      {
        h2: "Para famílias",
        paragraphs: [
          "Quando família e escola falam a mesma língua, a criança aprende. A família deixa de ficar no meio e passa a ter um plano.",
        ],
      },
      {
        h2: "Para escolas",
        paragraphs: [
          "Escolas da Baixada Santista, do litoral e da Grande SP podem falar diretamente com Margareth para alinhar estratégias e adaptações com a família do estudante.",
        ],
      },
    ],
    faqs: [SEM_LAUDO, ESCOPO, COMO_AGENDAR],
    related: ["autismo-aba-santos", "dislexia-santos", "orientacao-parental-santos"],
  }),
];

export const SEO_BY_SLUG: Record<string, SeoPage> = Object.fromEntries(SEO_PAGES.map((p) => [p.slug, p]));
