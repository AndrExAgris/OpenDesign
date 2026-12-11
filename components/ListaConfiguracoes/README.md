# ListaConfiguracoes

Lista agrupada de opções: cada linha tem ícone, título, descrição opcional e, à direita, o controle ou o valor atual.

**Classes:** `<section class="grupo-config">` com `<h2 class="grupo-config-titulo">` e `<div class="lista-config">`. Cada linha é `.linha-config`: `<label>` quando tem interruptor, `<button>` ou `<a>` quando abre algo, `<div>` quando o controle fica embaixo (`.linha-config-empilhada`). Dentro: ícone `.icone`, `<span class="linha-texto">` com `.linha-titulo` e `.linha-descricao`, e à direita um `.interruptor`, um `.linha-valor` com seta `.linha-seta`, ou nada.

**O que você fornece:** os grupos (poucos, com títulos curtos), as linhas e o que cada uma faz.

- Quatro tipos de linha: interruptor (muda na hora), valor com seta (abre uma subtela ou uma `FolhaInferior` com as opções), empilhada (segmentado ou amostras de cor embaixo, para 2 a 5 opções) e ação simples (sem controle).
- Fundo `superficie`, borda `borda`, `raio-painel`; divisórias finas começam depois do ícone.
- Altura mínima 56 (com descrição) e nunca menos que `alvo-toque`; acompanha a densidade.
- A linha inteira é o alvo: tocar no título liga o interruptor ou abre a subtela.
- Recurso indisponível: interruptor desabilitado e a descrição diz por quê ("Este aparelho não tem sensor de pressão"). Não esconda a opção.
- Ação destrutiva: `.linha-config-perigo` (texto e ícone `erro-texto`), sempre seguida de `Dialogo` de confirmação.
- No Compose: `OdGrupoConfig(titulo) { OdLinhaInterruptor(…); OdLinhaValor(…); OdLinhaAcao(…) }`.
