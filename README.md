# Site pessoal de Pedro Lima

Site estático em português, inglês e espanhol, publicado em
<https://pedro0058.github.io/>. HTML, CSS e JavaScript puros, sem dependências
nem etapa de build.

## Ver no computador

```sh
python3 -m http.server
```

Depois, abra <http://localhost:8000>. Abrir o `index.html` direto também
funciona, mas a troca de idioma precisa do servidor.

## Arquivos

| Arquivo | Função |
| --- | --- |
| `index.html`, `en/`, `es/` | A mesma página em cada idioma |
| `style.css` | Estilos; as cores ficam no `:root`, no começo |
| `rede.js` | Animação da abertura: círculo, fita de Moebius e triquetra |
| `tema.js` | Tema claro e escuro |
| `idioma.js` | Menu de idiomas e aviso de idioma |
| `404.html` | Página de endereço não encontrado |
| `sitemap.xml` | Lista de páginas para buscadores |
| `googleb9e8a6996ec8cc44.html` | Verificação do Google Search Console: **não apague** |

## Atualizar o conteúdo

Toda mudança de conteúdo precisa ser feita **nas três páginas**. Ao adicionar
uma publicação:

1. Copie um `<li>` da lista "Mais recentes" e troque título, link, autores e evento.
2. Atualize o total de publicações e de citações na seção "Sobre".
3. Se mexer nas citações, atualize a ordem da lista e o mês em "Citações segundo o Google Scholar".

Ao mudar de cargo, atualize também a `description` e os dados estruturados
(`application/ld+json`), no `<head>`.

O ritmo da animação está nas primeiras constantes do `rede.js`.

## Publicar

Todo push na `main` é publicado pelo GitHub Pages em alguns minutos. O GitHub
Actions valida o HTML e a sintaxe do JavaScript e avisa se algo falhar, mas não
impede a publicação.

## Créditos

- Fonte [Schibsted Grotesk](https://github.com/schibsted/schibsted-grotesk), SIL OFL 1.1 (`fonts/OFL.txt`).
- Ícones dos perfis: [Simple Icons](https://simpleicons.org), CC0 1.0.
- Ícone do Lattes: [Academicons](https://github.com/jpswalsh/academicons), SIL OFL 1.1.
