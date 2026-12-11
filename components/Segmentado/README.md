# Segmentado

Controle segmentado para escolher uma entre 2 a 5 opções curtas que mudam a vista atual (período, modo de exibição).

**Classes:** `.segmentado` num `<div role="group" aria-label="…">` com `<button type="button" aria-pressed>` dentro.

**O que você fornece:** os rótulos (curtos, uma ou duas palavras) e o script que alterna `aria-pressed`.

- A opção ativa sobe para `superficie-elevada` com `sombra-relevo` e texto `texto`; as outras ficam em `texto-2`.
- Mais de 5 opções ou rótulos longos: use `selecao` (campo de seleção).
- Trocar de seção ou de conteúdo inteiro é navegação: use `Abas`.

**Em formulário (1.2):** rádios no lugar dos botões, com o mesmo visual: `<div class="segmentado" role="radiogroup" aria-labelledby="…">` com `<label><input type="radio" name="x" value="…"><span>Opção</span></label>`. O marcado aparece em relevo; não precisa de script. `.segmentado-coluna` empilha as opções (barras laterais estreitas).
