# Dialogo

Diálogo modal para decisões importantes, operações destrutivas e confirmações que exigem atenção.

**Classes:** `<dialog class="dialogo" id="x">` com `h2`, `p` e `.grupo-acoes`. Um botão com `data-od-dialogo="x"` abre; botões com `data-od-fechar` (ou `data-od-fechar="valor"`) fecham, e o valor fica em `dialog.returnValue`. Por script: `OpenDesign.abrirDialogo('x')`. `data-od-fixo` no `<dialog>` impede fechar tocando fora. Para mostrar um diálogo parado (documentação), `.camada-modal` com `.dialogo[role=dialog]` dentro.

**O que você fornece:** um título em forma de pergunta que nomeia o objeto ("Apagar 14 medições?"), uma frase com a consequência, as ações e o que acontece em cada uma.

- Abre com `showModal()`: o foco fica preso dentro, Esc fecha, tocar fora fecha, e ao fechar o foco volta ao botão que abriu. A página atrás não rola.
- Fundo `sobreposicao-modal`; caixa `superficie-elevada`, `raio-flutuante`, `sombra-dialogo`; largura até 440 px.
- Ação que não se desfaz: `.botao-destrutivo.botao-forte` com rótulo que repete o verbo ("Apagar medições"), ao lado de "Cancelar" terciário.
- Celular estreito (até 400 px): as ações empilham em largura total, a principal em cima.
- Use só quando necessário: a maioria das confirmações vira `Toast` com Desfazer; escolhas entre opções vão numa `FolhaInferior`.
- Antes de um pedido de permissão do Android, um diálogo curto explica o porquê ("A bússola usa a localização para…") com "Continuar" e "Agora não".
- No Compose: `OdDialogo(titulo, texto, confirmar, aoConfirmar, cancelar, aoCancelar, destrutivo = true)`, sobre o `AlertDialog` do Material 3.
