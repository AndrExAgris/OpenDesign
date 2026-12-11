# Botao

Botão de ação em quatro níveis de importância (primário, secundário, terciário, destrutivo), com relevo leve, hover por camada translúcida e clique que afunda.

**Classes:** `.botao` (secundário, o padrão) e, por cima, `.botao-primario`, `.botao-terciario`, `.botao-destrutivo` (contornado) ou `.botao-destrutivo.botao-forte` (preenchido). `.botao-icone` para só ícone. Use em `<button type="button">` ou `<a>`.

**O que você fornece:** o rótulo dentro de um `<span>` e, se ajudar, um ícone SVG `.icone` antes dele.

- Um `.botao-primario` por região ou fluxo. Fundo `primaria`, texto `primaria-sobre`.
- `.botao` secundário: fundo `superficie-sutil`, borda `borda-controle`. Para ações importantes que não competem com a principal.
- `.botao-terciario`: sem fundo nem borda, integrado ao conteúdo ("Cancelar", "Ver detalhes").
- Importância e risco são eixos diferentes: `.botao-destrutivo` contornado em `erro` para riscos reversíveis ou de baixo impacto; `.botao-forte` preenchido em `erro` só quando a ação não se desfaz, de preferência dentro de um `Dialogo`.
- Muitas ações na mesma região: deixe uma primária, o resto secundário ou terciário, e o excedente num `Menu`.
- Hover: uma camada na cor do próprio texto do botão com `opacidade-hover` (8%). Num botão de texto escuro ela escurece; num de texto claro, clareia. A cor de fundo não é trocada nem lavada de branco.
- Repouso e hover: sombra `sombra-relevo` atrás do botão, um leve relevo. Botões preenchidos não têm borda.
- Pressionado: a sombra some e o interior fica igual ao hover (`opacidade-pressionado` = `opacidade-hover`). Nenhuma borda aparece e o botão não se move.
- Foco (só pelo teclado, via `:focus-visible`): halo de 3 px na cor `foco` a 55%, colado ao botão, sem vão escuro entre o halo e o botão.
- Desabilitado: `disabled` ou `aria-disabled="true"`; fundo `superficie-sutil`, texto `texto-desabilitado`, sem relevo.
- Carregando: `aria-busy="true"`. O rótulo some mas ocupa o mesmo espaço (o botão não muda de tamanho) e um indicador gira no centro; cliques ficam bloqueados.
- `.botao-icone` exige `aria-label` e `title`.
- Altura `altura-controle` (muda com a densidade), raio `raio-controle`.
- O rótulo diz o que acontece: "Salvar alterações", "Excluir servidor", nunca "OK" ou "Enviar".
