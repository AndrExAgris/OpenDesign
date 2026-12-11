# EstadoVazio

Estados de uma lista ou área sem conteúdo: vazio (nada ainda, ou nada passou nos filtros) e carregando (esqueleto ou ícone girando).

**Classes:** `.vazio` com um ícone, `strong` (o que houve), um `span.pequeno` (o que fazer) e, opcionalmente, um botão. Carregando: `.esqueleto` com `.esqueleto-texto` ou `.esqueleto-capa` no lugar do conteúdo que vem; `.girando` num ícone (`loader-2`) ao lado de uma mensagem.

**O que você fornece:** a frase que explica por que está vazio e como sair dali.

- Ícone em `secundaria-texto`, 32 px; borda tracejada `borda-controle`.
- Esqueleto com a mesma forma do conteúdo final, para nada pular quando chegar. Marque o contêiner com `aria-busy="true"`.
- Reduzir animações para o esqueleto e o ícone.
