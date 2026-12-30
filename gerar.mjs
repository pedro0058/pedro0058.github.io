// Gera as páginas do site a partir de fonte/.
//   node gerar.mjs              grava index.html, en/index.html e es/index.html
//   node gerar.mjs --verificar  só confere se elas estão atualizadas
import { readFileSync, writeFileSync } from "node:fs";
import { idiomas } from "./fonte/idiomas.mjs";
import { pagina } from "./fonte/modelo.mjs";

const verificar = process.argv.includes("--verificar");

// Monta tudo antes de gravar: se faltar um texto, nenhuma página muda.
const paginas = Object.entries(idiomas).map(([idioma, { pasta }]) => ({
  arquivo: `${pasta}index.html`,
  conteudo: pagina(idioma),
}));

for (const { arquivo, conteudo } of paginas) {
  const caminho = new URL(arquivo, import.meta.url);
  if (readFileSync(caminho, "utf8") === conteudo) {
    console.log(`${arquivo}: em dia`);
  } else if (verificar) {
    console.error(`${arquivo}: desatualizada. Rode "node gerar.mjs" e inclua no commit.`);
    process.exitCode = 1;
  } else {
    writeFileSync(caminho, conteudo);
    console.log(`${arquivo}: gerada`);
  }
}
