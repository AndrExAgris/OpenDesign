# Escolha

Caixa de seleção e botão de opção simples, com o estado marcado preenchido na cor primária.

**Classes:** `.escolha` num `<label>` com o `<input type="checkbox">` ou `<input type="radio">` dentro, seguido do texto. Agrupe em `<fieldset>` com `<legend>`.

**O que você fornece:** o texto de cada opção e o agrupamento.

- Desmarcado: borda `borda-controle` de 1,5 px sobre `fundo` (escuro) ou `superficie-elevada` (claro).
- Marcado: preenchimento `primaria` com o sinal em `primaria-sobre`. O estado indeterminado (`indeterminate`) mostra um traço.
- Caixa com `raio-indicador`; opção redonda (`raio-total`).
- Use caixas para escolhas independentes e opções para uma única escolha entre poucas; mais de 6 opções exclusivas pedem `selecao`.
- Desabilitado: `disabled`; o rótulo inteiro vai para `texto-desabilitado`.
