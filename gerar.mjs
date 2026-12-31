// Monta o site em dist/: copia public/ e gera uma página por idioma.
import { cpSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { idiomas } from "./src/conteudo/idiomas.mjs";
import { pagina } from "./src/modelo.mjs";

const caminho = (relativo) => new URL(relativo, import.meta.url);

// Monta tudo antes de gravar: se faltar um texto, dist/ não muda.
const paginas = Object.entries(idiomas).map(([idioma, { pasta }]) => [pasta, pagina(idioma)]);

rmSync(caminho("dist/"), { recursive: true, force: true });
cpSync(caminho("public/"), caminho("dist/"), { recursive: true });
for (const [pasta, conteudo] of paginas) {
  mkdirSync(caminho(`dist/${pasta}`), { recursive: true });
  writeFileSync(caminho(`dist/${pasta}index.html`), conteudo);
}
console.log(`Site gerado em dist/ (${paginas.length} idiomas).`);
