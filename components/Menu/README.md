# Menu

Menu suspenso para agrupar ações secundárias e evitar competição visual entre botões.

**Classes:** `.flutuante.menu[role=menu]` com `button.menu-item[role=menuitem]` (ícone SVG, texto e opcionalmente `<kbd>` com o atalho), `.menu-separador` e `.menu-item-perigo` para ações destrutivas.

**O que você fornece:** o botão que abre (`aria-haspopup="menu"`, `aria-expanded`), o posicionamento, a navegação por setas e o fechamento com Esc ou clique fora.

- Fica em `superficie-elevada` com `sombra-menu` e `raio-flutuante`: um degrau acima dos painéis.
- Ações destrutivas no fim, depois de um separador, em `erro-texto`.
- Até cerca de 8 itens; mais que isso, agrupe ou use pesquisa.
