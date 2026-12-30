// Modelo da página: a mesma estrutura para os três idiomas. Os textos vêm de
// textos.mjs, publicacoes.mjs e pessoa.mjs.
import { readFileSync } from "node:fs";
import { idiomas, padrao } from "./idiomas.mjs";
import { anosNoMercado, idScholar, orcid, perfis, trajetoria } from "./pessoa.mjs";
import { publicacoes, scholar, tutoriais } from "./publicacoes.mjs";
import textos from "./textos.mjs";

const SITE = "https://pedro0058.github.io/";
const MAX_POR_LISTA = 3;
const icones = readFileSync(new URL("icones.svg", import.meta.url), "utf8").trimEnd();
const seta = `<svg class="seta" aria-hidden="true"><use href="#seta"/></svg>`;

// Protege caracteres especiais do HTML; entidades já escritas (&shy;) ficam.
const html = (texto) =>
  texto
    .replace(/&(?!#?\w+;)/g, "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

const atributoLang = (codigo) => (codigo ? ` lang="${codigo}"` : "");

export function pagina(idioma) {
  const { codigo, og, pasta, meses } = idiomas[idioma];
  const url = SITE + pasta;
  const raiz = pasta ? "../" : "";

  // Texto no idioma da página. Sem tradução, a geração para com um erro.
  const traduzir = (valor) => {
    if (typeof valor === "string") return valor;
    const texto = valor?.[idioma];
    if (!texto) throw new Error(`Falta o texto em "${idioma}": ${JSON.stringify(valor)}`);
    return texto;
  };
  const t = (valor) => html(traduzir(valor));

  // Links do Google Scholar abrem no idioma da página.
  const endereco = (link) => {
    if (typeof link === "string") return html(link);
    const base = "https://scholar.google.com/citations?";
    return html(
      link.scholar
        ? `${base}view_op=view_citation&hl=${codigo}&user=${idScholar}&citation_for_view=${idScholar}:${link.scholar}`
        : `${base}user=${idScholar}&hl=${codigo}`,
    );
  };

  const data = (valor) => {
    const [ano, mes] = valor.split("-");
    return mes ? `${meses[mes - 1]} ${ano}` : ano;
  };
  const mesPorExtenso = (valor) =>
    new Date(`${valor}-01T00:00:00Z`).toLocaleDateString(codigo, {
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    });
  const contarCitacoes = (n) => textos.citacoes[idioma][n === 1 ? 0 : 1];

  const dadosEstruturados = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": url,
        url,
        name: traduzir(textos.titulo),
        inLanguage: codigo,
        isPartOf: { "@id": `${SITE}#site` },
        mainEntity: {
          "@type": "Person",
          "@id": `${SITE}#pessoa`,
          name: "João Pedro Araújo Lima",
          alternateName: ["Pedro Lima", "João P. Lima", "J. P. Lima"],
          url: SITE,
          jobTitle: traduzir(textos.profissao),
          worksFor: { "@type": "Organization", name: "Artemis Technologies" },
          affiliation: {
            "@type": "CollegeOrUniversity",
            name: traduzir(textos.usp),
            url: "https://www.usp.br/",
            department: {
              "@type": "Organization",
              name: traduzir(textos.ime),
              url: "https://www.ime.usp.br/",
            },
          },
          alumniOf: {
            "@type": "CollegeOrUniversity",
            name: "Universidade Federal do Ceará",
            url: "https://www.ufc.br/",
          },
          knowsAbout: textos.temas.map(traduzir),
          identifier: { "@type": "PropertyValue", propertyID: "ORCID", value: orcid },
          sameAs: ["orcid", "scholar", "lattes", "linkedin", "github"].map((icone) => {
            const { link } = perfis.find((p) => p.icone === icone);
            return typeof link === "string"
              ? link
              : `https://scholar.google.com/citations?user=${idScholar}`;
          }),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE}#site`,
        url: SITE,
        name: "Pedro Lima",
        alternateName: "João Pedro Araújo Lima",
      },
    ],
  };

  const alternativas = [
    ...Object.values(idiomas).map((i) => [i.codigo, i.pasta]),
    ["x-default", idiomas[padrao].pasta],
  ]
    .map(([lang, p]) => `  <link rel="alternate" hreflang="${lang}" href="${SITE}${p}">`)
    .join("\n");

  const menuIdiomas = Object.entries(idiomas)
    .map(([chave, i]) => {
      const atual = chave === idioma;
      const destino = atual ? "./" : raiz + i.pasta;
      return `            <li><a href="${destino}" lang="${i.codigo}" hreflang="${i.codigo}"${atual ? ' aria-current="page"' : ""}>${i.nome}</a></li>`;
    })
    .join("\n");

  // "destaque" é o número grande à esquerda: citações ou ano.
  const publicacao = (p, destaque, evento = t(p.evento)) => `          <li>
            <p class="citacoes">${destaque}</p>
            <div>
              <h3><a href="${endereco(p.link)}" lang="${p.idioma}">${html(p.titulo)}</a></h3>
              <p>${html(p.autores)}</p>
              <p${atributoLang(p.idiomaEvento)}>${evento}</p>${p.resumo ? `\n              <p class="resumo-item">${t(p.resumo)}</p>` : ""}
            </div>
            ${seta}
          </li>`;
  const comAno = (p) => publicacao(p, `<strong>${p.ano}</strong>`);

  const maisCitadas = publicacoes
    .filter((p) => p.citacoes > 0)
    .sort((a, b) => b.citacoes - a.citacoes)
    .slice(0, MAX_POR_LISTA);
  const maisRecentes = publicacoes
    .filter((p) => !maisCitadas.includes(p))
    .sort((a, b) => b.ano - a.ano)
    .slice(0, MAX_POR_LISTA);
  const totalCitacoes = publicacoes.reduce((soma, p) => soma + p.citacoes, 0);

  const listaCitadas = maisCitadas
    .map((p) =>
      publicacao(
        p,
        `<strong>${p.citacoes}</strong> ${contarCitacoes(p.citacoes)}`,
        `${t(p.evento)}, ${p.ano}`,
      ),
    )
    .join("\n");

  const listaTrajetoria = trajetoria
    .map(
      (e) => `          <li${e.fim ? "" : ' class="atual"'}>
            <p>${data(e.inicio)} – ${e.fim ? data(e.fim) : t(textos.hoje)}</p>
            <h3>${t(e.cargo)}</h3>
            <p>${t(e.lugar)}</p>
          </li>`,
    )
    .join("\n");

  const listaPerfis = perfis
    .map((p) => {
      const href = endereco(p.link);
      const rel = href.startsWith("mailto:") ? "" : ' rel="me"';
      return `          <li><a href="${href}"${rel}><span class="perfil"${atributoLang(p.idioma)}><svg class="icone" aria-hidden="true"><use href="#icone-${p.icone}"/></svg>${t(p.nome)}</span><span class="desc">${t(p.descricao)}</span>${seta}</a></li>`;
    })
    .join("\n");

  return `<!DOCTYPE html>
<!-- Página gerada por gerar.mjs: edite os arquivos em fonte/, não este. -->
<html lang="${codigo}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${t(textos.titulo)}</title>
  <meta name="description" content="${t(textos.descricao)}">
  <meta name="color-scheme" content="light dark">
  <meta name="theme-color" content="#000000">
  <meta property="og:type" content="profile">
  <meta property="og:locale" content="${og}">
  <meta property="og:url" content="${url}">
  <meta property="og:title" content="Pedro Lima">
  <meta property="og:description" content="${t(textos.descricaoCurta)}">
  <script src="${raiz}idioma.js" defer></script>
  <link rel="canonical" href="${url}">
${alternativas}
  <script src="${raiz}tema.js"></script>
  <link rel="icon" href="${raiz}favicon.png" type="image/png" sizes="96x96">
  <link rel="icon" href="${raiz}favicon.svg" type="image/svg+xml" sizes="any">
  <link rel="preload" href="${raiz}fonts/schibsted-grotesk.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="${raiz}style.css">
  <!-- Dados para buscadores: quem é a pessoa da página e quais são seus perfis. -->
  <script type="application/ld+json">
${JSON.stringify(dadosEstruturados, null, 2).replaceAll("<", "\\u003c")}
  </script>
</head>
<body>
${icones}

  <header class="topo">
    <div class="largura">
      <a class="marca" href="#inicio">Pedro Lima</a>
      <nav class="idiomas" aria-label="${t(textos.idioma)}">
        <details>
          <summary aria-label="${idioma.toUpperCase()}, ${t(textos.idioma)}">${idioma.toUpperCase()}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary>
          <ul>
${menuIdiomas}
          </ul>
        </details>
      </nav>
      <button class="tema" type="button" aria-label="${t(textos.temaEscuro)}" aria-pressed="false">
        <svg class="lua" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z"/></svg>
        <svg class="sol" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>
      </button>
      <nav class="secoes" aria-label="${t(textos.secoes)}">
        <a href="#sobre">${t(textos.sobre)}</a>
        <a href="#publicacoes">${t(textos.publicacoes)}</a>
        <a href="#trajetoria">${t(textos.trajetoria)}</a>
        <a class="botao" href="#perfis">${t(textos.contato)}</a>
      </nav>
    </div>
  </header>

  <main>
    <section class="abertura" id="inicio">
      <!-- A rede de pontos vira círculo, fita de Moebius e triquetra (veja rede.js). -->
      <canvas id="rede" aria-hidden="true"></canvas>
      <div class="largura">
        <div>
          <h1>Pedro Lima</h1>
          <p class="cargo">${t(textos.cargo)}</p>
          <p class="acoes">
            <a class="botao" href="#publicacoes">${t(textos.verPublicacoes)}</a>
            <a class="botao vazado" href="#perfis">${t(textos.meusPerfis)}</a>
          </p>
        </div>
        <div class="palco"></div>
      </div>
    </section>

    <section id="sobre">
      <div class="largura">
        <div class="apresentacao">
          <div>
            <h2>${t(textos.sobre)}</h2>
            <p class="resumo">${t(textos.resumo)}</p>
          </div>
          <div class="vinculo escuro">
            <h2>${t(textos.vinculoAtual)}</h2>
            <img src="${raiz}ime-usp.webp" alt="IME-USP" width="440" height="165">
            <div>
              <h3>${t(textos.usp)}</h3>
              <p>${t(textos.mestrado)}</p>
              <p>${t(textos.orientacao)}</p>
            </div>
          </div>
        </div>
        <dl class="numeros">
          <div><dt>${t(textos.publicacoes).toLowerCase()}</dt><dd>${scholar.publicacoes}</dd></div>
          <div><dt>${contarCitacoes(totalCitacoes)}</dt><dd>${totalCitacoes}</dd></div>
          <div><dt>${t(textos.anosNoMercado)}</dt><dd>${anosNoMercado}</dd></div>
        </dl>
      </div>
    </section>

    <section id="publicacoes" class="sem-topo">
      <div class="largura">
        <h2>${t(textos.maisCitadas)}</h2>
        <ol class="lista">
${listaCitadas}
        </ol>
        <p class="nota">${t(textos.notaCitacoes).replace("{mes}", mesPorExtenso(scholar.conferidoEm))} <a href="${endereco({ scholar: "" })}">${t(textos.verTodas)}</a></p>

        <h2 class="recentes">${t(textos.maisRecentes)}</h2>
        <ol class="lista">
${maisRecentes.map(comAno).join("\n")}
        </ol>

        <h2 class="recentes" id="tutoriais">${t(textos.tutoriais)}</h2>
        <ol class="lista">
${tutoriais.map(comAno).join("\n")}
        </ol>
      </div>
    </section>

    <section id="trajetoria" class="escuro">
      <div class="largura colunas">
        <h2>${t(textos.trajetoria)}</h2>
        <ol class="linha">
${listaTrajetoria}
        </ol>
      </div>
    </section>

    <section id="perfis">
      <div class="largura colunas">
        <h2>${t(textos.contatoEPerfis)}</h2>
        <ul class="perfis">
${listaPerfis}
        </ul>
      </div>
    </section>
  </main>

  <div class="trilho">
    <a class="subir" href="#inicio" aria-label="${t(textos.voltarAoTopo)}">${seta}</a>
  </div>

  <script src="${raiz}rede.js" defer></script>
</body>
</html>
`;
}
