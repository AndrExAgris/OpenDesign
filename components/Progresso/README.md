# Progresso

Barra de progresso de uma operação ou de uma proporção.

**Classes:** `<progress class="progresso" max="100" value="40">`; sem `value`, fica indeterminada (uma faixa que corre). `data-cor="secundaria"` para um segundo grupo. Com legenda: `.progresso-grupo` com `.progresso-legenda` (dois `span`, nome e valor) e a barra.

**O que você fornece:** o valor e um texto que diga o que está acontecendo ("Lendo 120 de 263").

- Trilho `superficie-sutil` afundado, preenchimento na cor cheia da primária.
- Operação longa: barra e mensagem juntas, com `role="status"` na mensagem.
- Proporção com faixa boa e ruim: `<meter class="progresso" low high optimum>`, nas cores de estado.
