# Site pessoal de Pedro Lima

Site estático em português, inglês e espanhol, publicado em
<https://pedro0058.github.io/>. HTML, CSS e JavaScript puros, sem dependências.
As três páginas são geradas de um modelo único por um script em Node.

## Ver no computador

Com Node 20 ou mais novo:

```sh
node gerar.mjs
python3 -m http.server -d dist
```

Depois, abra <http://localhost:8000>. A cada mudança, rode `node gerar.mjs` de
novo e recarregue a página.

## Organização

```
src/                  o que forma as páginas
  conteudo/
    textos.mjs        frases do site, com os três idiomas lado a lado
    publicacoes.mjs   publicações e tutoriais
    pessoa.mjs        trajetória e perfis
    idiomas.mjs       idiomas do site e nomes dos meses
  modelo.mjs          estrutura da página
  icones.svg          ícones dos perfis e setas
public/               copiado como está para o site
  css/style.css       estilos; as cores ficam no :root, no começo
  js/rede.js          animação da abertura; o ritmo está nas primeiras constantes
  js/tema.js          tema claro e escuro
  js/idioma.js        menu e aviso de idioma
  img/, fonts/        imagem e tipografia
  404.html            endereço não encontrado
  sitemap.xml         lista de páginas para buscadores
  googleb9e8a6996ec8cc44.html   verificação do Search Console: não apague
gerar.mjs             monta o site em dist/
dist/                 site pronto; não vai para o Git
```

## Atualizar o conteúdo

Edite os arquivos em `src/conteudo/`, confira no computador e faça o commit.

**Publicação nova:** adicione um item em `publicacoes.mjs`, uma vez só. As
listas, a ordem e o total de citações se ajustam. Atualize à mão, no mesmo
arquivo, as citações, o total de publicações e o mês da conferência.

**Tradução:** nada é traduzido automaticamente. Cada texto tem as versões `pt`,
`en` e `es` juntas; ao mudar uma, revise as outras. Se faltar uma versão, o
script para e mostra qual. Ele não percebe quando uma tradução ficou antiga.
Datas, plural de "citação" e links do Google Scholar se ajustam sozinhos.

## Publicar

Todo push na `main` passa pelo GitHub Actions, que gera o site, confere o HTML
e o JavaScript e publica no GitHub Pages. Se algo falhar, nada é publicado e o
site continua como estava.

Em Settings > Pages, a origem precisa ser "GitHub Actions".

## Créditos

- Fonte [Schibsted Grotesk](https://github.com/schibsted/schibsted-grotesk), SIL OFL 1.1 (`public/fonts/OFL.txt`).
- Ícones dos perfis: [Simple Icons](https://simpleicons.org), CC0 1.0.
- Ícone do Lattes: [Academicons](https://github.com/jpswalsh/academicons), SIL OFL 1.1.
