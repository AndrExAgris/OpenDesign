# Grade

Grade de colunas para as telas: 4 colunas no celular, 8 em telas médias e 12 em telas largas, com margens e medianizes da escala de espaços.

**Classes:** `<div class="grade">` e, nos filhos, `ocupa-N` (compacta, 1 a 4), `ocupa-m-N` (média, 1 a 8) e `ocupa-e-N` (expandida, 1 a 12). Sem classe, o filho ocupa a linha toda. `grade-sem-margem` para grades aninhadas.

**O que você fornece:** quantas colunas cada bloco ocupa em cada largura. Um card de leitura costuma ser `ocupa-2 ocupa-m-4 ocupa-e-3` (dois por linha no celular, quatro no desktop).

| Largura | Colunas | Margem | Medianiz |
|---|---|---|---|
| Compacta, menos de 600 | `grade-colunas-compacta` 4 | `grade-margem-compacta` 16 | `grade-medianiz-compacta` 12 |
| Média, 600 a 839 | 8 | 24 | 16 |
| Expandida, 840 ou mais | 12 | 32 | 24 |

- Os cortes (`ponto-media` 600, `ponto-expandida` 840) são os mesmos das classes de largura de janela do Android. Abaixo de 840 o menu lateral vira gaveta.
- Dentro de um card, use os espaços `e-*` normais; a grade organiza só a tela.
- Leituras ao vivo lado a lado ficam na mesma linha da grade, com a mesma altura, para os números se alinharem.
- No Compose: `OdGrade { celula(colunas = 2) { … } }`, que lê a largura da janela e aplica colunas, margem e medianiz.
