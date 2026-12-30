// Textos do site, com os três idiomas lado a lado. Ao mudar um, revise os
// outros dois. "&shy;" marca onde uma palavra longa pode quebrar de linha.
export default {
  titulo: {
    pt: "Pedro Lima (João Pedro Araújo Lima) | Engenheiro de IA, IME-USP",
    en: "Pedro Lima (João Pedro Araújo Lima) | AI engineer, IME-USP",
    es: "Pedro Lima (João Pedro Araújo Lima) | Ingeniero de IA, IME-USP",
  },
  // Trecho que o Google costuma mostrar no resultado da busca.
  descricao: {
    pt: "João Pedro Araújo Lima (Pedro Lima), engenheiro de IA e mestrando em Ciência da Computação no IME-USP: publicações, trajetória e perfis.",
    en: "João Pedro Araújo Lima (Pedro Lima), AI engineer and master’s student in Computer Science at IME-USP: publications, background and profiles.",
    es: "João Pedro Araújo Lima (Pedro Lima), ingeniero de IA y estudiante de maestría en Ciencias de la Computación en el IME-USP: publicaciones, trayectoria y perfiles.",
  },
  // Texto do cartão ao compartilhar o link.
  descricaoCurta: {
    pt: "Engenheiro de IA e mestrando no IME-USP. Publicações, trajetória e perfis.",
    en: "AI engineer and master’s student at IME-USP. Publications, background and profiles.",
    es: "Ingeniero de IA y estudiante de maestría en el IME-USP. Publicaciones, trayectoria y perfiles.",
  },

  // Dados estruturados para buscadores.
  profissao: { pt: "Engenheiro de IA", en: "AI engineer", es: "Ingeniero de IA" },
  usp: {
    pt: "Universidade de São Paulo",
    en: "University of São Paulo",
    es: "Universidad de São Paulo",
  },
  ime: {
    pt: "Instituto de Matemática e Estatística (IME-USP)",
    en: "Institute of Mathematics and Statistics (IME-USP)",
    es: "Instituto de Matemática y Estadística (IME-USP)",
  },
  temas: [
    { pt: "Ontologias", en: "Ontologies", es: "Ontologías" },
    { pt: "Grafos de conhecimento", en: "Knowledge graphs", es: "Grafos de conocimiento" },
    {
      pt: "Grandes modelos de linguagem",
      en: "Large language models",
      es: "Grandes modelos de lenguaje",
    },
    {
      pt: "Inteligência artificial aplicada ao direito",
      en: "Artificial intelligence and law",
      es: "Inteligencia artificial aplicada al derecho",
    },
  ],

  // Barra do topo.
  idioma: { pt: "Idioma", en: "Language", es: "Idioma" },
  temaEscuro: { pt: "Tema escuro", en: "Dark theme", es: "Tema oscuro" },
  secoes: { pt: "Seções", en: "Sections", es: "Secciones" },
  sobre: { pt: "Sobre", en: "About", es: "Sobre mí" },
  publicacoes: { pt: "Publicações", en: "Publications", es: "Publicaciones" },
  trajetoria: { pt: "Trajetória", en: "Background", es: "Trayectoria" },
  contato: { pt: "Contato", en: "Contact", es: "Contacto" },

  voltarAoTopo: { pt: "Voltar ao topo", en: "Back to top", es: "Volver arriba" },

  // Abertura.
  cargo: {
    pt: "Engenheiro de IA e mestrando no IME-USP.",
    en: "AI engineer and master’s student at IME-USP.",
    es: "Ingeniero de IA y estudiante de maestría en el IME-USP.",
  },
  verPublicacoes: { pt: "Ver publicações", en: "View publications", es: "Ver publicaciones" },
  meusPerfis: { pt: "Meus perfis", en: "My profiles", es: "Mis perfiles" },

  // Sobre.
  resumo: {
    pt: "Sou João Pedro Araújo Lima, engenheiro de inteligência artificial na Artemis Technologies, onde trabalho com extração de informações de processos judiciais e modelos de previsão. No mestrado, pesquiso como ontologias e grafos de conhecimento podem melhorar a busca de informações e as respostas de grandes modelos de linguagem sobre documentos jurídicos. Antes disso, na graduação, apliquei SAT solvers a problemas de otimização combina&shy;tória.",
    en: "I am João Pedro Araújo Lima, an artificial intelligence engineer at Artemis Technologies, where I work on information extraction from court cases and on predictive models. In my master’s, I research how ontologies and knowledge graphs can improve information retrieval and the answers large language models give about legal documents. Before that, as an undergraduate, I applied SAT solvers to combinatorial optimization problems.",
    es: "Soy João Pedro Araújo Lima, ingeniero de inteligencia artificial en Artemis Technologies, donde trabajo en la extracción de información de procesos judiciales y en modelos de predicción. En la maestría, investigo cómo las ontologías y los grafos de conocimiento pueden mejorar la búsqueda de información y las respuestas de los grandes modelos de lenguaje sobre documentos jurídicos. Antes, durante la carrera, apliqué SAT solvers a problemas de optimización combina&shy;toria.",
  },
  vinculoAtual: { pt: "Vínculo atual", en: "Current affiliation", es: "Afiliación actual" },
  mestrado: {
    pt: "Mestrado em Ciência da Computação, IME-USP",
    en: "Master’s in Computer Science, IME-USP",
    es: "Maestría en Ciencias de la Computación, IME-USP",
  },
  orientacao: {
    pt: "Orientação da Profa. Dra. Renata Wassermann, desde 2024",
    en: "Advised by Prof. Dr. Renata Wassermann, since 2024",
    es: "Dirección de la Profa. Dra. Renata Wassermann, desde 2024",
  },
  anosNoMercado: { pt: "anos no mercado", en: "years in industry", es: "años de experiencia" },

  // Publicações. Citações: [singular, plural].
  citacoes: {
    pt: ["citação", "citações"],
    en: ["citation", "citations"],
    es: ["cita", "citas"],
  },
  maisCitadas: {
    pt: "Publicações mais citadas",
    en: "Most cited publications",
    es: "Publicaciones más citadas",
  },
  // {mes} vira o mês e o ano da última conferência.
  notaCitacoes: {
    pt: "Citações segundo o Google Scholar, em {mes}.",
    en: "Citations according to Google Scholar, as of {mes}.",
    es: "Citas según Google Scholar, en {mes}.",
  },
  verTodas: {
    pt: "Ver todas as publicações",
    en: "View all publications",
    es: "Ver todas las publicaciones",
  },
  maisRecentes: { pt: "Mais recentes", en: "Most recent", es: "Más recientes" },
  tutoriais: { pt: "Tutoriais", en: "Tutorials", es: "Tutoriales" },

  // Trajetória e contato.
  hoje: { pt: "hoje", en: "present", es: "actualidad" },
  contatoEPerfis: {
    pt: "Contato e perfis",
    en: "Contact and profiles",
    es: "Contacto y perfiles",
  },
};
