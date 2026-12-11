# Estado das decisões

Todas as decisões abaixo foram aprovadas depois dos testes no laboratório (21/11/2026).

## Aprovado

- **Cores:** três camadas (fundação neutra, destaque, estado). Cada cor é definida no modo escuro e adaptada ao claro para manter a percepção (ver Percepção de cor).
- **Neutros:** modo escuro `fundo` #181A1D, `superficie` #292C30, `superficie-elevada` #373B40, `texto-2` #A9ADB2; modo claro `fundo` #EDF0F2, `superficie` #FAFCFD, `borda` #D8DEE3, `texto-2` #626D75.
- **Dez cores de destaque:** laranja, teal (verde-água), roxo, índigo, malva, lima, fúcsia, oliva, bronze, grafite. Padrão: laranja e teal. O usuário escolhe principal e secundária livremente.
- **Estados:** sucesso, erro, aviso, informação, em matizes que nenhuma cor de destaque usa.
- **Avisos contextuais e etiquetas:** fundo quase neutro levemente tingido.
- **Botões:** primário, secundário, terciário, destrutivo; sombra de relevo que some ao pressionar, interior igual ao hover, sem borda nos preenchidos; foco por halo discreto só no teclado.
- **Slider:** trilho na cor cheia da principal.
- **Tipografia:** Geist (interface), Literata (editorial), JetBrains Mono (código), Symbols Nerd Font como reserva. Fontes guardadas no sistema, com licenças.
- **Ícones:** Tabler Icons 3.50.0 (MIT), traço 1,75.
- **Superfícies, profundidade e raios:** regiões integradas, painéis só com função; raios 0, 4, 8, 10, 12 px.
- **Densidade:** compacta, equilibrada (padrão), arejada.
- **Navegação:** menu lateral recolhível com configurações no rodapé fixo; só barra superior, engrenagem no canto direito; celular com "Mais" no fim da barra inferior. Tema só nas configurações.
- **Componentes:** fluxos de ação, menu de ações, controle segmentado, formulário, navegação, feedback, bloco de código, vidro fosco, menu de configurações.
- **Telas de referência:** painel de monitoramento e aplicativo no celular.
- **Preferências:** `scripts/open-design.js` aplica e guarda tema, cores, densidade e animações.
- **App no celular (21/11/2026):** `TelaApp` com áreas seguras, `NavInferior` com contador e ícone preenchido no item atual, `TelaConfiguracoes` com subtelas, `ListaConfiguracoes`, `Interruptor`, `Dialogo` nativo com foco preso e ações empilhadas no celular, `FolhaInferior` que fecha arrastando, `Toast` com fila, tempo, pausa e arrastar para dispensar. Toque mínimo de 48.
- **Configurações (21/11/2026):** o primeiro item é sempre Aparência, uma tela igual em todo app e site (tema, cor principal, cor secundária, densidade, reduzir animações, restaurar o padrão com Desfazer). No desktop, a mesma estrutura dentro do painel da engrenagem. O resto das configurações é de cada projeto.
- **Medições (21/11/2026):** leituras com números tabulares e largura fixa; cores de gráfico X, Y e Z validadas para daltonismo; estados indisponível, precisa de permissão e medindo; regras de cor para escalas de instrumento; grade de 4, 8 e 12 colunas.
- **Android nativo (21/11/2026):** tokens resolvidos em JSON e módulo Jetpack Compose. Sombras por `dropShadow`/`innerShadow` (Compose 1.9+), com o relevo sumindo ao pressionar. Material You ignorado por padrão, com "Sistema" opcional só para a cor principal.

- **Versão 1.2 (25/11/2026):** componentes de conteúdo para sites e ferramentas: `PaginaConteudo` (títulos sem margens de navegador e na escala da interface, `pilha`, `linha`, `grade-auto`, tamanhos de texto em variáveis), `TopoSite` (barra superior com marca e engrenagem, abas de navegação como links), `Metrica`, `Progresso`, `EstadoVazio` (vazio e carregando), `CartaoMidia` e `Tabela`. O script monta sozinho a linha e a tela de Aparência (`data-od-linha-aparencia`, `data-od-aparencia`), iguais em todo projeto. A secundária passa a marcar ícones de categoria (métricas, estado vazio).

## Valores de base (aprovados junto, ajustáveis por projeto sem mudar o sistema)

| Item | Valor |
|---|---|
| Espaço | 4, 8, 12, 16, 24, 32, 48, 64 px |
| Alturas de controle | compacta 30, equilibrada 36, arejada 44 px |
| Transições | 120, 160 e 240 ms |
| Largura do conteúdo | cerca de 3/4 da tela (entre 60rem e 100rem), centralizado |
| Vidro fosco | desfoque 16 px, ajustável por contexto |
| Toque mínimo | 48 px (48 dp) |
| Grade | 4 colunas (até 599), 8 (600 a 839), 12 (840 ou mais); margens 16, 24, 32; medianizes 12, 16, 24 |
| Toast | some em 5 s; no máximo três |

## Próximos passos

- Compilar o módulo Compose num projeto Android real (a sintaxe foi conferida, mas não houve build contra as bibliotecas do Android) e ajustar o que o compilador apontar.
- Componentes de dados: ordenação de tabela, paleta de gráficos de categoria além dos eixos, modelos de página.
- Exportação dos tokens para Godot, GTK e terminal (o `android/tokens-resolvidos.json` já serve de base).
- Nome definitivo do sistema.
- Revisar os avisos de licença dos conjuntos de ícones incluídos na Symbols Nerd Font.
