# FolhaInferior

Painel que sobe da parte de baixo da tela com escolhas ou ações. No celular, substitui menus suspensos e diálogos de escolha.

**Classes:** `<dialog class="folha-inferior" id="x">` começando por `<button class="folha-alca" aria-label="Fechar" data-od-fechar>`, depois `h2`, um `p` opcional e o conteúdo (itens `.menu-item`, uma `lista-config` com opções ou um formulário curto). Abre e fecha como o `Dialogo`: `data-od-dialogo="x"` e `data-od-fechar`.

**O que você fornece:** o título, as opções e o que cada uma faz.

- Fecha arrastando a alça para baixo (mais de 30% da altura, ou um gesto rápido), tocando fora, com Esc, com o botão Voltar do Android ou ao escolher uma opção.
- `superficie-elevada`, `raio-flutuante` só no topo, `sombra-dialogo`; até 85% da altura da tela, rola se passar disso. Largura total no celular, até 640 px centralizada em telas largas.
- Itens com pelo menos `alvo-toque` de altura e texto 15 px.
- Respeita a área segura de baixo.
- Para uma decisão que precisa de atenção (apagar, sair sem salvar), use `Dialogo`, não a folha.
- No Compose: `OdFolhaInferior(aoFechar, titulo) { … }`, sobre o `ModalBottomSheet` do Material 3.
