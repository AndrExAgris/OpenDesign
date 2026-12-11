# Painel

Superfícies de conteúdo: `.regiao` para conteúdo integrado à página e `.painel` só quando o agrupamento tem função (abre, seleciona, move).

**Classes:** `.regiao`, `.painel`, `.painel-interativo` (soma hover), `.divisoria` (`<hr>`), `.flutuante` (menus e popovers).

**O que você fornece:** o conteúdo e o elemento certo (`<a>` ou `<button>` quando o painel inteiro é clicável).

- A interface é um espaço contínuo: comece por espaço (`e-5`, `e-6`), tipografia e `borda`; recorra a `.painel` só com razão funcional.
- `.regiao` e `.painel` usam `superficie` com `borda` fina e `raio-painel`. O painel soma `sombra-painel`, quase imperceptível.
- No escuro, a separação vem da luminosidade (`fundo` → `superficie` → `superficie-elevada`) e da borda, não de sombra preta.
- `.flutuante` (menus, popovers) usa `superficie-elevada`, `raio-flutuante` e `sombra-menu`.
- Não aninhe painéis dentro de painéis.
