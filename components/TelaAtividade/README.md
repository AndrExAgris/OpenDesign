# Tela de atividade: área principal em cima, controles logo abaixo (1.3)

Layout comum das partidas do Minijogos, válido para qualquer tela em que a pessoa mexe numa área central (tabuleiro, mapa, medidor, quadro):

- `.faixa-atividade` no alto: informação à esquerda (vez, pontos), relógio no centro, ajuda (`?`) à direita.
- `.area-principal` logo abaixo, no alto da tela, o maior possível.
- `.controles-atividade` (desfazer, modos, teclado, barra de pesquisa) **logo abaixo da área principal**, nunca colados à borda de baixo: mais fáceis de alcançar e longe do gesto de voltar do Android (pedidos de 30/11 e 04/12/2026).
- `.linha-status` com altura reservada: a mensagem aparecer não empurra a área principal.
- Aviso durante a atividade: `.aviso.aviso-flutuante`, preso ao pé, por cima, sem empurrar nada.
- Sugestões de uma barra de pesquisa flutuam acima dela, sem empurrar o mapa.

```html
<div class="tela-atividade">
  <div class="faixa-atividade"><span>Sua vez</span><span class="leitura-pequena">03:12</span><button class="botao botao-terciario botao-icone" aria-label="Como jogar">…</button></div>
  <div class="area-principal">…tabuleiro…</div>
  <p class="linha-status">…</p>
  <div class="controles-atividade">…</div>
</div>
```
