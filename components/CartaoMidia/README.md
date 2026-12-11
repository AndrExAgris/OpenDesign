# CartaoMidia

Cartão com capa: pôster de filme, capa de livro, arte de jogo.

**Classes:** `.cartao-midia` (um `a` quando leva a algum lugar) com `.cartao-midia-capa` (a `img` e, opcional, `.cartao-midia-nota`), `.cartao-midia-titulo` e `.cartao-midia-meta`. Proporção da capa em `--proporcao` (padrão `2 / 3`; jogos da Steam usam `460 / 215`). Agrupe em `.grade-auto.grade-midia`.

**O que você fornece:** a imagem com `alt=""` (o título já está no texto), o título e uma linha de meta (ano, autor).

- Nota sobre a capa em vidro fosco (`vidro`), números tabulares.
- Hover: borda da capa em `primaria` e título em `primaria-texto`.
- Título em até duas linhas.
