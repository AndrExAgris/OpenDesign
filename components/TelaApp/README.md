# TelaApp

Estrutura de uma tela de app no celular: barra superior, conteúdo que rola e barra de navegação inferior fixa, respeitando as áreas seguras do aparelho.

**Classes:** `<div class="tela-app">` com três filhos, nesta ordem: `<header class="barra-superior">`, `<main class="tela-conteudo">` e `<nav class="nav-inferior">`. A altura é a da tela (`100dvh`); dentro de uma moldura, defina `--altura-tela`.

**O que você fornece:** o título da tela (ou o botão voltar nas subtelas), as ações da barra (no máximo duas, como ícones com `aria-label`), o conteúdo, de preferência numa `Grade`, e a meta `viewport-fit=cover` para o fundo ir atrás das barras do sistema.

- Barra superior em `superficie`, com `altura-barra-superior` mais a área segura do topo. Ordem: voltar (subtelas), título, ações à direita.
- Só o conteúdo rola; as barras ficam paradas. A rolagem não "vaza" para a página (`overscroll-behavior: contain`).
- Os toasts aparecem acima da barra inferior, nunca por cima dela.
- Toque: com tela de toque, todo controle tem ao menos `alvo-toque` (48 px, 48 dp no Android). Botões de 36 px ganham área invisível até 48; itens de lista crescem de verdade.
- No Compose: `OdTelaApp(titulo, barraInferior, acoes, aoVoltar) { … }`, sobre o `Scaffold` do Material 3 com `WindowInsets` (edge-to-edge).
