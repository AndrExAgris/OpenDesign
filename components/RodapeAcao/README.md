# Rodapé de ação e botão grande (1.3)

A ação principal da tela (Jogar, Começar, Salvar) presa ao pé, sempre à vista, com a área segura de baixo respeitada. Vem da tela antes do jogo do Minijogos (`.ja-escolha-pe`, `.ja-botao-jogar`).

```html
<div class="rodape-acao">
  <div class="segmentado segmentado-largo" role="group" aria-label="Nível">…</div>
  <button class="botao botao-primario botao-grande"><svg class="icone">…player-play…</svg><span>Jogar</span></button>
</div>
```

- Uma por tela, sempre `botao-primario` (cor de acento). Altura `altura-botao-grande` (56), texto de 17 px, ícone de 22 px.
- As opções rápidas (nível, tamanho) ficam dentro do rodapé, logo acima do botão, para a mão não ir e voltar.
- `--seguro-baixo` já soma a barra de gestos do Android (e o `--safe-area-inset-bottom` que o Capacitor injeta). Com o teclado aberto, o app marca `<html data-teclado>` e a margem some.
