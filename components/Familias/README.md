# Familias

As dez cores de destaque e as quatro cores de estado, cada uma com quatro tonalidades funcionais, no modo atual.

**Tokens por família:** `<família>` (preenchimento), `<família>-sobre` (texto sobre o preenchimento), `<família>-fundo` (fundo tingido), `<família>-texto` (texto, ícone e indicador fino). Destaque: `laranja`, `teal`, `roxo`, `indigo`, `malva`, `lima`, `fucsia`, `oliva`, `bronze`, `grafite`. Estado: `sucesso`, `erro`, `aviso`, `info`.

**O que você fornece:** nada; esta é uma referência. Em componentes, use os papéis `primaria` e `secundaria`, nunca a família pelo nome.

- Tonalidades calculadas em OKLCH.
- `-texto` tem 4,5:1 ou mais sobre `fundo`, `superficie`, `superficie-elevada`, `superficie-sutil` e o próprio `-fundo`, nos dois temas.
- `-sobre` tem 4,5:1 ou mais sobre o preenchimento. Roxo e índigo levam texto branco nos dois modos; fúcsia leva branco no escuro e escuro no claro; erro leva texto escuro no modo escuro (como o Material faz) e branco no claro; as demais levam texto escuro.
- Cada cor é definida primeiro no modo escuro e adaptada ao claro (ver Percepção de cor).
- Nenhuma cor de destaque tem o mesmo matiz de uma cor de estado. Os pares mais próximos (laranja e erro, oliva e sucesso, teal e sucesso no escuro; índigo e informação, oliva e aviso no claro) diferem em matiz e claridade. Mesmo assim, estado nunca depende só da cor.
- Texto em cor de destaque nunca é usado para mensagem de estado: mensagens usam `sucesso-texto`, `erro-texto`, `aviso-texto` ou `info-texto`.
