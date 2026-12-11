# Tela de preparo (antes de começar) (1.3)

O que aparece entre escolher um item e começar: a tela antes do jogo do Minijogos (`PreJogo.svelte`), mas serve a um teste, uma medição longa ou uma sessão.

Ordem, de cima para baixo:

1. `.preparo-cabeca`: `.quadro-icone` de 96 px, `.preparo-nome`, `.preparo-descricao` e um `.selo` (ex.: "2 a 4 jogadores").
2. `.preparo-info`: botão "Como jogar" e `.preparo-estatisticas` ("12 partidas · 7 vitórias", "Recorde nesta opção: 3:41" ou "Ainda não jogado").
3. `.preparo-continuar`: só quando há algo guardado. "Continuar partida" (`botao-grande`, secundário) no meio da tela; o botão principal embaixo começa outra (sem pop-up perguntando).
4. `.rodape-acao` com as opções (Seletor de nível) e o botão principal.

Itens com um modo só começam direto, sem a tela de preparo.

```html
<div class="preparo">
  <div class="preparo-corpo">
    <header class="preparo-cabeca">…</header>
    <div class="preparo-info">…</div>
  </div>
  <div class="preparo-continuar">…</div>
  <div class="rodape-acao">…</div>
</div>
```
