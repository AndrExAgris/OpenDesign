# Campo

Campo de formulário com rótulo, entrada, ajuda e mensagem de validação, na mesma linguagem visual dos botões.

**Classes:** `.campo` envolvendo `<label>`, uma entrada (`.entrada`, `.selecao`, `.area-texto`) e opcionalmente `.ajuda` ou `.mensagem.mensagem-erro`. Pesquisa: `.busca` com um ícone SVG e uma `.entrada` dentro.

**O que você fornece:** rótulo sempre visível (nunca só placeholder), `id` ligando rótulo e entrada, e a mensagem de erro dizendo como resolver.

- A entrada fica levemente afundada (`sombra-afundado`), com borda `borda-controle` (3:1) e fundo `fundo` no escuro ou `superficie-elevada` no claro.
- Hover escurece/clareia a borda para `texto-2`; foco troca a borda e soma o anel `foco` de 2 px.
- Erro: `aria-invalid="true"` na entrada (borda `erro`) e `.mensagem-erro` com ícone e texto em `erro-texto`, ligada por `aria-describedby`. A mensagem fica logo abaixo do campo.
- Placeholder em `texto-2`, só como exemplo de formato.
- Desabilitado: `disabled`; fundo `superficie-sutil`, texto `texto-desabilitado`.
- Altura `altura-controle` e padding mudam com a densidade.
- Componentes especializados (data, menus de busca com sugestões) ainda serão definidos.
