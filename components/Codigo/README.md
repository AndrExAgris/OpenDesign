# Codigo

Blocos de código e terminal, em JetBrains Mono e com cantos retos.

**Classes:** `<pre class="bloco-codigo">`; realce opcional com `.c-comentario`, `.c-palavra`, `.c-texto`, `.c-numero`. Terminal: `.terminal-cabecalho` logo antes do bloco e `.prompt` no início dos comandos. Código no meio do texto: `<code>`.

**O que você fornece:** o texto (com quebras reais) e, se quiser realce, o destaque de sintaxe feito por uma biblioteca que gere essas classes.

- `raio-tecnico` (0 px), fundo `superficie-codigo`, borda `borda-controle` um pouco mais evidente que a dos painéis.
- Estilo de texto `codigo`; identificadores no meio da interface usam `.mono` ou `<code>` (`codigo-em-linha`).
- Glifos da Nerd Font funcionam direto: a família `codigo` já inclui Symbols Nerd Font como reserva.
- O realce usa só cores de destaque e neutros, nunca cores de estado: comentário `texto-2`, palavra-chave `primaria-texto`, texto entre aspas `secundaria-texto`, número `texto` em negrito.
