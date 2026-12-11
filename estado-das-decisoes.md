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

- **Versão 1.3 (11/12/2026):** o Open Design vira repositório próprio (`~/code/OpenDesign`), juntando a cópia do `Projetos/open-design` (web) e a do `open-design-1.1` (Android, com as correções do Assistente de Tabuleiro). Entra o que os apps criaram: cartões de atalho com cor de categoria, quadro de ícone, rodapé de ação com botão grande, seletor de nível, tela de preparo, tela de atividade (área principal em cima, controles logo abaixo), pop-up de resultado, carregando com atraso, estado vazio simples, contorno e texto sobre cor qualquer, vocabulário de vibração, seções nomeadas na tela Mais e tela de créditos; ícones ilustrativos de uma cor (game-icons.net). No Compose, os componentes que o Assistente e o Ferramentas tinham duplicado viram `Od*`; o `build.gradle.kts` passa a AGP 9, `compileSdk` 37.2 e BOM do app (compilado e com lint limpo).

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

## Especificação 2.0 (revisão 2.0.1, dezembro de 2026)

A especificação nova se chama 2.0; a versão em uso continua sendo a 1.3. Avaliação feita no site de amostra:

- Aprovado da 2.0: famílias, tipografia, espaços, raios, cores semânticas, bordas, ícones, paletas de gráficos, botões (secundário tonal), botão de ícone, flutuantes, hover, selecionado, listas, diálogo, folha, snackbar, dica e cartões. O cartão informativo vem da 1.3.
- Aceito: texto branco sobre Laranja, Verde-petróleo e Dourado, registrado como exceção de contraste.
- Sem superfície de código.
- Revisado depois de pesquisa: foco, texto desabilitado, sombras, superfícies e barras, bordas de controle, setas, scrim, estados combinados, movimento, densidades e breakpoints. Detalhes em `docs/open-design-2.0.md`, seções 19 e 20.
- Revisão 2.0.4: seção 21, princípios de produto e usabilidade (regras gerais U1 a U32 e por tipo de produto), aplicada no site 2.0 com selos; conflitos com decisões existentes em 21.9, à espera de decisão.
- Revisão 2.0.5: seção 22, componentes para apps. Os 12 de prioridade alta estão implementados em `v2/componentes-2.0.css` e no site 2.0, com o app Rotas. Os de média e baixa (22.3 e 22.4) esperam decisão. O site também existe em um arquivo só (`site/open-design-site.html`).
- Revisão 2.0.2: containers das famílias mais claros e suaves (base nos containers do Material 3 escuro); opção de base OLED; seleção com um estilo por tipo (chip e cartão com fundo, segmentado só cinza, seletor de opção com contorno no acento); paginação com números sempre brancos.

## Decisões pendentes (1.3): onde os projetos divergem

Nada aqui foi escolhido. Onde dava, as duas variantes existem no pacote; o padrão atual do Open Design continua valendo até a decisão.

| # | Assunto | Minijogos | Assistente de Tabuleiro | Ferramentas | Open Design hoje |
|---|---|---|---|---|---|
| 1 | Cartão de categoria | Quadrado, 3 colunas, fundo suave na cor e ícone forte, só o nome (`.cartao-atalho`) | Cartão neutro, 2 colunas, quadro grafite + nome + descrição | Igual ao Assistente (+ favorito e "Indisponível") | As duas variantes, sem padrão |
| 2 | Tema padrão | Escuro | Escuro (`padrao`) | Escuro (`PREFERENCIAS_PADRAO`) | Sistema |
| 3 | Texto secundário (`ui-pequeno`, `linha-descricao`) | 13 px (revisão de 08/12) | 12 sp | 12 sp | 12 px |
| 4 | Fonte de títulos de tela e nomes de itens | Literata | Geist | Geist | Geist (Literata só em leitura longa) |
| 5 | Título da barra nas telas de primeiro nível | Centralizado | À esquerda | À esquerda | À esquerda (`.barra-centro` como variante) |
| 6 | Pressionar | Afunda (escala 0,97) | Ondulação do Material | Ondulação do Material | Nada se move; camada de 8% (`data-od-toque="afunda"` como opção) |
| 7 | Vibração ao tocar qualquer botão | Sim, no APK | Não (só fim de tempo) | Não (só instrumentos) | Não definido |
| 8 | Estado vazio | Sem moldura, ícone 40 a 60% | Sem moldura, ícone 40, ação primária | — | Borda tracejada, ícone 32 na secundária (`.vazio-simples` como variante) |
| 9 | Escurecimento atrás de pop-ups | Preto a 45% | Padrão do Material | Padrão do Material | `sobreposicao-modal` (65% no escuro) |
| 10 | Ícones de categoria e de item | game-icons.net (CC BY 3.0) | Tabler | Tabler | Tabler (game-icons como ilustração) |
| 11 | Animações de entrada (tela desliza, cascata, salto, confete) | Sim | Nenhuma (bateria) | Não | Só as transições curtas |
| 12 | Chip selecionável | — | Pílula (`raio-total`), primária cheia | — | "Sem pílulas" |
| 13 | Cor das categorias | Por categoria, com opção "cor do acento" | Por grupo | Por grupo | Só primária e secundária (1.3 abre a exceção da categoria) |
| 14 | Onde ficam as configurações | "Mais" na barra inferior | Engrenagem no topo do Início | "Mais" na barra inferior | Os dois são permitidos |
| 15 | Rótulo dos recentes | "Jogados por último" | "Usadas por último" | "Usadas recentemente" | — |
| 16 | Texto de autoria nos créditos | "Claude Code (Anthropic), a partir das ideias, análises e testes do André" | "Claude (Claude Code), a partir das instruções do André" | igual ao Assistente | — |
| 17 | Ponte da Brasa (`compat/`, `migrar-da-brasa.md`) | — | — | — | O Projetos tirou; voltou porque o dashboard e o site ainda usam a Brasa |

## Próximos passos

- Decidir a tabela acima e a comparação com a especificação 1.0 (`docs/open-design-1.0.md`, site de amostra em `site/`).
- Fazer os projetos puxarem deste repositório só o que usam.

- Compilar o módulo Compose num projeto Android real (a sintaxe foi conferida, mas não houve build contra as bibliotecas do Android) e ajustar o que o compilador apontar.
- Componentes de dados: ordenação de tabela, paleta de gráficos de categoria além dos eixos, modelos de página.
- Exportação dos tokens para Godot, GTK e terminal (o `android/tokens-resolvidos.json` já serve de base).
- Nome definitivo do sistema.
- Revisar os avisos de licença dos conjuntos de ícones incluídos na Symbols Nerd Font.
