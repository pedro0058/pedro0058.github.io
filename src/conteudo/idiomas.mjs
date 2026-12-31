// Idiomas do site e o que muda de um para outro por regra, sem tradução.
export const idiomas = {
  pt: {
    codigo: "pt-BR",
    og: "pt_BR",
    pasta: "",
    nome: "Português",
    meses: ["jan.", "fev.", "mar.", "abr.", "maio", "jun.", "jul.", "ago.", "set.", "out.", "nov.", "dez."],
  },
  en: {
    codigo: "en",
    og: "en_US",
    pasta: "en/",
    nome: "English",
    meses: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  },
  es: {
    codigo: "es",
    og: "es_ES",
    pasta: "es/",
    nome: "Español",
    meses: ["ene.", "feb.", "mar.", "abr.", "mayo", "jun.", "jul.", "ago.", "sept.", "oct.", "nov.", "dic."],
  },
};

// Para quem não fala nenhum dos três.
export const padrao = "en";
