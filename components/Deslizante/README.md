# Deslizante

Controle deslizante com a parte selecionada na cor de identidade e o restante neutro.

**Classes:** `.deslizante` num `<input type="range">`, dentro de um `.campo` com rótulo.

**O que você fornece:** o rótulo com o valor atual visível (`<output>`), O `scripts/open-design.js` atualiza a variável `--valor` (em %) sozinho a cada mudança (1.2); se a página trocar o valor por código, chame `OpenDesign.atualizarDeslizantes()`.

- Parte preenchida na cor cheia `primaria` (viva em todas as cores de destaque); trilha restante em `borda-controle`.
- Polegar em `superficie-elevada` com borda `primaria` e `sombra-relevo`.
- Mostre sempre o valor em texto ao lado; para valores exatos, ofereça também uma `.entrada` numérica.

**Deslizante duplo (1.2):** para um intervalo (anos, preço), `<div class="deslizante-duplo">` com dois `<input type="range">` de mesmo `min`, `max` e `step`: o primeiro é o início, o segundo o fim, cada um com `aria-label`. O script pinta o trecho entre os pontos (`--de`, `--ate`) e não deixa o início passar do fim; o evento `input` de cada um chega normalmente à página. Mostre o intervalo em texto num `<output>` ao lado do rótulo.
