// Trajetória e perfis. As datas são "ano-mês" ou só "ano"; sem "fim", o
// período aparece como atual. Os nomes dos meses são traduzidos sozinhos.
export const anosNoMercado = "3+";

export const trajetoria = [
  {
    inicio: "2025-04",
    cargo: { pt: "Engenheiro de IA", en: "AI Engineer", es: "Ingeniero de IA" },
    lugar: "Artemis Technologies, São Paulo",
  },
  {
    inicio: "2024-08",
    cargo: {
      pt: "Mestrado em Ciência da Computação",
      en: "Master’s in Computer Science",
      es: "Maestría en Ciencias de la Computación",
    },
    lugar: {
      pt: "Universidade de São Paulo (IME-USP)",
      en: "University of São Paulo (IME-USP)",
      es: "Universidad de São Paulo (IME-USP)",
    },
  },
  {
    inicio: "2024-03",
    fim: "2025-12",
    cargo: { pt: "Engenheiro de IA", en: "AI Engineer", es: "Ingeniero de IA" },
    lugar: {
      pt: "LocalLabs, Chicago. Meio período, remoto",
      en: "LocalLabs, Chicago. Part-time, remote",
      es: "LocalLabs, Chicago. Media jornada, remoto",
    },
  },
  {
    inicio: "2023-04",
    fim: "2023-09",
    cargo: { pt: "Engenheiro de dados", en: "Data Engineer", es: "Ingeniero de datos" },
    lugar: "LocalLabs, Chicago. Freelance",
  },
  {
    inicio: "2020",
    fim: "2024",
    cargo: {
      pt: "Graduação em Ciência da Computação",
      en: "Bachelor’s in Computer Science",
      es: "Grado en Ciencias de la Computación",
    },
    lugar: {
      pt: "Universidade Federal do Ceará (UFC)",
      en: "Federal University of Ceará (UFC)",
      es: "Universidad Federal de Ceará (UFC)",
    },
  },
];

export const orcid = "0009-0004-8494-6983";
export const idScholar = "elqaD2kAAAAJ";

const email = "pedro.lima@ime.usp.br";

// "icone" é o nome do desenho em fonte/icones.svg.
export const perfis = [
  {
    icone: "email",
    nome: { pt: "E-mail", en: "Email", es: "Correo" },
    link: `mailto:${email}`,
    descricao: email,
  },
  {
    icone: "linkedin",
    nome: "LinkedIn",
    link: "https://www.linkedin.com/in/pedro-araujo-2527b3226",
    descricao: {
      pt: "Experiência e contato profissional",
      en: "Experience and professional contact",
      es: "Experiencia y contacto profesional",
    },
  },
  {
    icone: "github",
    nome: "GitHub",
    idioma: "en",
    link: "https://github.com/pedro0058",
    descricao: { pt: "Código e projetos", en: "Code and projects", es: "Código y proyectos" },
  },
  {
    icone: "orcid",
    nome: "ORCID",
    idioma: "en",
    link: `https://orcid.org/${orcid}`,
    descricao: {
      pt: "Identificador de pesquisador",
      en: "Researcher identifier",
      es: "Identificador de investigador",
    },
  },
  {
    icone: "scholar",
    nome: "Google Scholar",
    idioma: "en",
    link: { scholar: "" },
    descricao: {
      pt: "Publicações e citações",
      en: "Publications and citations",
      es: "Publicaciones y citas",
    },
  },
  {
    icone: "lattes",
    nome: "Lattes",
    link: "https://busca-cv-lattes.cnpq.br/curriculo/8199916964815477",
    descricao: {
      pt: "Currículo acadêmico no CNPq",
      en: "Academic CV on the CNPq platform (Brazil)",
      es: "Currículum académico en el CNPq (Brasil)",
    },
  },
];
