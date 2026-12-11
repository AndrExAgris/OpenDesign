# VidroFosco

Superfície translúcida com desfoque, opcional e contextual: só sobre imagens, vídeos, GIFs, wallpapers e outros fundos visuais.

**Classes:** `.vidro` em qualquer contêiner posicionado sobre o fundo visual.

**O que você fornece:** o fundo visual por trás e a confirmação, em cada uso, de que o texto continua legível sobre as partes mais claras e mais escuras desse fundo.

- Preenchimento `vidro`, borda `vidro-borda`, texto `vidro-texto`, desfoque `vidro-desfoque` (ajuste entre 8 e 24 px conforme o fundo) e `raio-flutuante`.
- Nunca como característica permanente da interface nem sobre a cor lisa da página (lá use `superficie-elevada`).
- Sem suporte a `backdrop-filter`, cai para `superficie-elevada` opaca.
- Fundo muito movimentado ou contrastado: aumente a opacidade do preenchimento em vez de engrossar o texto.
