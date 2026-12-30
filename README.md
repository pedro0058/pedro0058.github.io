# Site pessoal de Pedro Lima

Site estático em português, inglês e espanhol, publicado em
<https://pedro0058.github.io/>. HTML, CSS e JavaScript puros, sem dependências.
As três páginas são geradas de um modelo único por um script em Node.

## Ver no computador

```sh
python3 -m http.server
```

Depois, abra <http://localhost:8000>. Abrir o `index.html` direto também
funciona, mas a troca de idioma precisa do servidor.

## Arquivos

| Arquivo | Função |
| --- | --- |
| `fonte/textos.mjs` | Textos da página, com os três idiomas lado a lado |
| `fonte/publicacoes.mjs` | Publicações e tutoriais |
| `fonte/pessoa.mjs` | Trajetória e perfis |
| `fonte/modelo.mjs`, `idiomas.mjs`, `icones.svg` | Estrutura da página, idiomas e ícones |
| `gerar.mjs` | Gera as páginas a partir de `fonte/` |
| `index.html`, `en/`, `es/` | Páginas geradas: **não edite à mão** |
| `style.css` | Estilos; as cores ficam no `:root`, no começo |
| `rede.js` | Animação da abertura: círculo, fita de Moebius e triquetra |
| `tema.js` | Tema claro e escuro |
| `idioma.js` | Menu de idiomas e aviso de idioma |
| `404.html` | Página de endereço não encontrado |
| `sitemap.xml` | Lista de páginas para buscadores |
| `googleb9e8a6996ec8cc44.html` | Verificação do Google Search Console: **não apague** |

## Atualizar o conteúdo

1. Edite o arquivo certo em `fonte/`.
2. Rode `node gerar.mjs` (Node 20 ou mais novo).
3. Confira no navegador e faça o commit de tudo, incluindo as páginas geradas.

**Publicação nova:** adicione um item em `fonte/publicacoes.mjs`, uma vez só. As
listas, a ordem e o total de citações se ajustam. Atualize à mão, no mesmo
arquivo, as citações, o total de publicações e o mês da conferência.

**Tradução:** nada é traduzido automaticamente. Cada texto tem as versões `pt`,
`en` e `es` juntas; ao mudar uma, revise as outras. Se faltar uma versão, o
script para e mostra qual. Ele não percebe quando uma tradução ficou antiga.
Datas, plural de "citação" e links do Google Scholar se ajustam sozinhos.

O ritmo da animação está nas primeiras constantes do `rede.js`.

## Publicar

Todo push na `main` é publicado pelo GitHub Pages em alguns minutos. O GitHub
Actions confere se as páginas foram geradas de novo, valida o HTML e a sintaxe
do JavaScript e avisa se algo falhar, mas não impede a publicação.

## Créditos

- Fonte [Schibsted Grotesk](https://github.com/schibsted/schibsted-grotesk), SIL OFL 1.1 (`fonts/OFL.txt`).
- Ícones dos perfis: [Simple Icons](https://simpleicons.org), CC0 1.0.
- Ícone do Lattes: [Academicons](https://github.com/jpswalsh/academicons), SIL OFL 1.1.
