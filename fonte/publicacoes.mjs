// Publicações: adicione cada uma aqui uma vez só. As listas do site se montam
// sozinhas: "Mais citadas" mostra as que têm citações; "Mais recentes", as
// demais, por ano. Empates seguem a ordem deste arquivo.
//
// Título, autores e evento não se traduzem. Se o evento for uma frase, use
// { pt, en, es }. "idioma" é o idioma do título: "pt-BR", "en" ou "es".

// Números conferidos no Google Scholar.
export const scholar = {
  conferidoEm: "2026-12",
  publicacoes: 7, // Total no perfil: inclui as que não estão na lista abaixo.
};

// Artigo sem DOI: link para a página dele no Google Scholar.
const noScholar = (id) => ({ scholar: id });

export const publicacoes = [
  {
    titulo: "Using a Max-SAT Solver as a Post-Improvement Move for Traveling Salesman Problem",
    idioma: "en",
    link: noScholar("u-x6o8ySG0sC"),
    autores: "A. C. Rocha, J. P. Lima, A. Arruda",
    evento: "International Conference on Computers and Industrial Engineering (CIE)",
    ano: 2023,
    citacoes: 2,
  },
  {
    titulo:
      "Simplificação da análise forense de logs utilizando Grandes Modelos de Linguagem com a técnica RAG",
    idioma: "pt-BR",
    link: "https://doi.org/10.5753/sbseg.2025.10682",
    autores: "C. G. L. Barros, J. P. A. Lima, A. Arruda, R. A. da Silva Sousa, A. P. Bandeira",
    evento: "Simpósio Brasileiro de Cibersegurança (SBSeg)",
    ano: 2025,
    citacoes: 1,
  },
  {
    titulo: "Automated Payment Verification of Legal Documents",
    idioma: "en",
    link: "https://doi.org/10.1007/978-3-032-39898-7_10",
    autores: "M. Carpi, J. P. Lima, B. Bitelli, E. Ferrari, M. Finger",
    evento: "Brazilian Conference on Intelligent Systems (BRACIS)",
    ano: 2026,
    citacoes: 0,
  },
  {
    titulo:
      "Athena: An Ontology-Based Standardization Layer for Brazil’s Unified Procedural Tables",
    idioma: "en",
    link: noScholar("qjMakFHDy7sC"),
    autores: "J. P. Lima, M. Carpi, E. Ferrari, B. Bitelli",
    evento: {
      pt: "Disponível no Google Scholar",
      en: "Available on Google Scholar",
      es: "Disponible en Google Scholar",
    },
    ano: 2026,
    citacoes: 0,
  },
  {
    titulo:
      "Unificando ontologias e modelos de linguagem para a detecção de estereótipos de gênero em textos jurídicos",
    idioma: "pt-BR",
    link: "https://doi.org/10.29327/9786527229117-15.1539388",
    autores: "A. Gregorut, T. Turella, P. Lima, S. C. da S. Pimentel, R. Wassermann, J. Maranhão",
    evento: "Encontro de Pesquisa Empírica em Direito",
    ano: 2026,
    citacoes: 0,
  },
];

export const tutoriais = [
  {
    titulo: "From Description Logics to (Virtual) Knowledge Graphs",
    idioma: "en",
    link: "https://github.com/pedro0058/obda-imdb-tutorial",
    autores: "R. Wassermann, J. P. Lima",
    evento: "Formal Ontology in Information Systems (FOIS)",
    idiomaEvento: "en",
    ano: 2026,
    resumo: {
      pt: "Parte prática: consultas SPARQL e perguntas em linguagem natural sobre um banco relacional do IMDb, com Ontop e um LLM local. Código no GitHub.",
      en: "Hands-on part: SPARQL queries and natural language questions over a relational IMDb database, with Ontop and a local LLM. Code on GitHub.",
      es: "Parte práctica: consultas SPARQL y preguntas en lenguaje natural sobre una base de datos relacional de IMDb, con Ontop y un LLM local. Código en GitHub.",
    },
  },
];
