# Cartão de atalho (1.3)

Entradas de uma coleção: categorias, grupos, jogos, ferramentas. Vem do Minijogos (`.ja-cartao-cor`), do Assistente de Tabuleiro (`AtCartaoGrade`) e do Ferramentas (`FtCartaoGrade`). Exemplo vivo: site de amostra, seção Componentes > Cartões.

## Cor da categoria

Cada categoria tem uma das dez famílias, escrita no elemento: `style="--cor-categoria: var(--roxo)"`. É a única exceção à regra de não usar cor de destaque pelo nome, porque é identidade da categoria (não é ação nem estado). Com `<html data-od-cor-categorias="acento">` todas passam a usar a primária (preferência do Minijogos, "Cor dos ícones").

## Variantes (padrão em decisão)

| Variante | Onde nasceu | Visual |
|---|---|---|
| `.cartao-atalho` | Minijogos 0.24 | Quadrado, 3 por linha, fundo inteiro na cor em tom suave (18% sobre `superficie`, segue o tema), anel de 24% e ícone na cor forte (82% da cor puxada para o `texto`). Só o nome. Nada de fundo na cor cheia. |
| `.cartao-atalho.cartao-atalho-quadro` | Assistente e Ferramentas | Cartão neutro com `sombra-cartao`, 2 por linha, quadro grafite com o ícone (`.quadro-icone`), nome e até 3 linhas de descrição. |

```html
<ul class="grade-atalhos">
  <li><button class="cartao-atalho" style="--cor-categoria: var(--roxo)">
    <span class="cartao-atalho-icone"><svg class="icone">…</svg></span>
    <span class="cartao-atalho-nome">Lógica</span>
    <span class="cartao-atalho-descricao">Sudoku, Minas, Lâmpadas</span>
    <span class="cartao-atalho-canto" aria-label="Para mais de um"><svg class="icone">…users…</svg></span>
  </button></li>
</ul>
<ul class="grade-atalhos" data-colunas="2">…cartões com a classe cartao-atalho-quadro e um .quadro-icone…</ul>
```

- `.quadro-icone` (`--tamanho`, padrão 56 px): base `quadro-icone` (grafite, igual nos dois modos) com 12% da cor e o ícone clareado. Usado nos atalhos pequenos, na variante quadro, no cabeçalho da tela de preparo e na lista de itens.
- `.atalhos-recentes` + `.atalho`: "Usadas por último", 4 por linha, quadro de 56 px e nome em duas linhas.
- `.lista-itens` + `.linha-item`: lista com quadro de 48 px, título, descrição de uma linha e `.botao-favorito` (`aria-pressed`).
- Indisponível: `aria-disabled="true"` apaga o cartão; junte uma etiqueta "Indisponível" (estado nunca só por cor).

## Compose

`OdCartaoAtalho(icone, cor, nome, aoClicar, texto, estilo = OdEstiloAtalho.Suave | Quadro, indisponivel, canto)`, `OdQuadroIcone`, `OdGradeAtalhos(itens, colunas)`, `OdAtalho` e `odCorCategoria(OdCor.Roxo)`.
