# Seletor de nível e opções rápidas (1.3)

Regra do Minijogos (04/12/2026), servindo a qualquer escolha antes de começar:

- Nível é sempre **Fácil, Médio e Difícil**, com **Médio** por padrão; a última escolha fica guardada e volta selecionada.
- Até 4 opções curtas: `.segmentado.segmentado-largo` (botões ou rádios), ocupando a largura.
- Mais de 4 opções, ou rótulos longos: um `.chip-opcao` (rótulo pequeno em cima, valor embaixo, seta) que abre uma `FolhaInferior`.
- Opções que não são nível (tamanho personalizado, regras) vão para os "extras", entre o seletor e o botão principal, nunca dentro do seletor.
- Escolhas com título e descrição (modo de jogo, tipo de conta): `.grade-opcoes` com `.cartao-opcao` (`aria-pressed`).

```html
<div class="segmentado segmentado-largo" role="group" aria-label="Nível">
  <button type="button">Fácil</button><button type="button" aria-pressed="true">Médio</button><button type="button">Difícil</button>
</div>
<div class="opcoes-rapidas">
  <button class="chip-opcao" type="button"><small>Tamanho</small><span>9 × 9</span><svg class="icone">…chevron-down…</svg></button>
</div>
```

Compose: `OdSegmentado` já serve; o chip abre um `OdFolhaInferior`.
