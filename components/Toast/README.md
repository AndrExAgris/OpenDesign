# Toast

Mensagem breve e discreta que confirma uma operação concluída, sem interromper o trabalho.

**Uso:** `OpenDesign.toast({ tipo, texto, acao: { rotulo, ao }, duracao })`, do `scripts/open-design.js`. Cria a região `.toasts` (com `aria-live`) se não existir e devolve `{ fechar }`. `tipo`: `sucesso` (padrão), `info`, `aviso` ou `erro`. Para montar à mão: `.toast` com um ícone SVG, `.toast-texto`, a ação `.botao.botao-terciario` e o fechar `.botao-icone`.

**O que você fornece:** a frase (curta, no passado: "Leituras exportadas.") e, se houver, a ação (Desfazer, Tentar de novo).

- Some sozinho em `duracao-toast` (5 s). Com ação, fica até a pessoa agir ou fechar.
- Pausa enquanto o dedo, o mouse ou o foco do teclado está sobre ele; volta a contar ao sair.
- No máximo três empilhados; o quarto empurra o mais antigo para fora.
- Arrastar para o lado dispensa.
- Posição: centralizado embaixo; acima da `NavInferior` quando ela existe, nunca por cima.
- `superficie-elevada`, `raio-flutuante`, `sombra-menu`. Ícone em `sucesso-texto`, `info-texto`, `aviso-texto` ou `erro-texto`, sempre com texto.
- Leitores de tela: `role="status"` (erro usa `role="alert"`).
- Erro que exige leitura ou ação vai em `Aviso`; decisão importante vai em `Dialogo`.
- No Compose: `val toasts = rememberOdToasts()` e `toasts.mostrar("Leituras exportadas.")`; o `OdTelaApp` já posiciona a região acima da barra inferior.
