# PaginaConteudo

Base para páginas de conteúdo (sites e ferramentas): dentro de `.conteudo`, títulos e parágrafos sem margens de navegador, títulos na escala da interface, e utilidades de layout.

**Classes:** `.conteudo` (largura e margens), `.cabecalho-secao` (h1 ou h2 e um `p` de apoio), `.secao`, `.pilha` e `.linha` (espaço em `--espaco`), `.empurra`, `.grade-auto` (colunas automáticas com largura mínima `--minimo`, padrão 16rem), `.pequeno`, `.titulo-destaque` (Literata), `.rolagem-x`, `.pular-conteudo`.

**O que você fornece:** a hierarquia de títulos (um `h1` por página) e o espaço entre blocos.

- Títulos: `h1` 24 px (`ui-titulo-pagina`), `h2` 18 px (`ui-titulo`), `h3` 15 px (`ui-subtitulo`), `h4` 14 px, todos em Geist 600. Literata só em `.titulo-destaque` e em `.texto-editorial`.
- Tamanhos de texto em variáveis para o CSS do projeto: `--tamanho-ui-pequeno` (12), `--tamanho-ui` (14), `--tamanho-ui-subtitulo` (15), `--tamanho-ui-titulo` (18), `--tamanho-ui-titulo-pagina` (24), `--tamanho-leitura` (28) e os editoriais.
- `.grade-auto` não é a `.grade` de 4/8/12 colunas: use-a para listas de cartões que se ajustam à largura.
- Espaços internos seguem a densidade: `calc(var(--e-4) * var(--fator))`.
