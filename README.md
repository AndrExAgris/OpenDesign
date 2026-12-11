**Versão 1.3.** Open Design é a fundação compartilhada dos projetos do André (aplicações desktop, ferramentas Linux, aplicações web e mobile). Ela fixa neutros, tipografia, geometria, estados e navegação, e deixa a identidade (primária e secundária) por conta de cada projeto ou do próprio usuário. A regra que decide qualquer dúvida: **função e contexto antes de decoração**. Consistência, legibilidade e previsibilidade vêm primeiro.

## Como aplicar num projeto

1. Copie para o projeto, sem editar: `tokens.css`, `components/bundle.css`, `scripts/open-design.js` e a pasta `fonts/` inteira (com os arquivos de `assets/Licencas/`). Ícones: os SVG usados, do pacote `@tabler/icons@3.50.0`. Nada vem de CDN.
2. Carregue nesta ordem, com o script no `<head>` e sem `defer` (ele aplica o tema antes de a página aparecer, sem piscar):

```html
<html lang="pt-BR" data-tema="sistema" data-primaria="laranja" data-secundaria="teal" data-densidade="equilibrada">
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="stylesheet" href="open-design/tokens.css">
  <link rel="stylesheet" href="open-design/bundle.css">
  <script src="open-design/open-design.js"></script>
</head>
```

3. Os atributos do `<html>` são os padrões do projeto; o que o usuário escolher nas configurações fica guardado e vence:

| Atributo | Valores | Padrão |
|---|---|---|
| `data-tema` | `sistema`, `escuro`, `claro` | `sistema` |
| `data-primaria` | `laranja`, `teal`, `roxo`, `indigo`, `malva`, `lima`, `fucsia`, `oliva`, `bronze`, `grafite` | `laranja` |
| `data-secundaria` | as mesmas cores | `teal` |
| `data-densidade` | `compacta`, `equilibrada`, `arejada` | `equilibrada` |

Uso com o Claude Code: seção Usar com o Claude Code.

O script escreve `data-theme` (`escuro` ou `claro`, resolvendo "sistema"), `data-movimento` e os demais. Projeto sem JavaScript (uma ferramenta de terminal, Godot): use os valores de `tokens.json`.

4. Página com menu lateral: `<body><div class="app"><nav class="nav-lateral">…</nav><div class="principal">…</div></div>`; no celular o menu vira gaveta aberta por um botão com `data-od-menu`. Abas com `role="tablist"`, `role="tab"` e `aria-controls` já funcionam pelo script.
5. Página de conteúdo (sites e ferramentas sem menu lateral): `TopoSite` no topo, `PaginaConteudo` para títulos e layout, e `Metrica`, `Progresso`, `EstadoVazio`, `CartaoMidia` e `Tabela` para o conteúdo.
6. Monte a interface com as classes dos componentes, dentro de `.conteudo` (largura `largura-conteudo`, cerca de 3/4 da tela). Para algo novo, crie uma classe própria com prefixo do projeto que use só variáveis (`var(--...)`).

## Preferências do usuário

- `scripts/open-design.js` guarda tema, cor principal, cor secundária, densidade, animações e menu lateral recolhido no `localStorage` (chave `open-design`, ou a do atributo `data-od-chave` para separar projetos).
- Ligações sem escrever código: `data-od-definir="tema=claro"` num botão (ou numa caixa, para `movimento=reduzido`), `data-od-alternar="id"` no botão que abre um painel marcado com `data-od-painel` e `hidden`, e `data-od-recolher` no botão que recolhe o `.nav-lateral[data-od-recolhivel]`.
- Em código: `OpenDesign.definir({ primaria: 'roxo' })`, `OpenDesign.preferencias()`, `OpenDesign.restaurar()` e o evento `open-design:preferencias` no `document`.

## Cores

Três camadas que nunca se misturam:

1. **Fundação neutra**: `fundo`, `superficie`, `superficie-elevada`, `superficie-sutil`, `superficie-codigo`, `borda`, `borda-controle`, `texto`, `texto-2`, `texto-desabilitado`. Valem para o modo escuro e o modo claro.
2. **Destaque**: `primaria` e `secundaria`, cada uma com `-texto`, `-fundo` e `-sobre`. Apontam para uma das dez cores de destaque: `laranja`, `teal`, `roxo`, `indigo`, `malva`, `lima`, `fucsia`, `oliva`, `bronze`, `grafite`.
3. **Estado**: `sucesso`, `erro`, `aviso`, `info`, com as mesmas quatro tonalidades. Não mudam quando o destaque muda.

Regras:

- Nunca use uma cor de destaque pelo nome num componente (`--roxo`): use `primaria` ou `secundaria`. Só assim a personalização funciona.
- Preenchimento (`primaria`) sempre com texto `primaria-sobre`. Texto, links, ícones e indicadores finos (barra do item ativo, trilho do slider, anel de foco) usam `primaria-texto`, que tem 4,5:1 sobre todas as superfícies.
- `primaria`: navegação ativa, ação principal, seleção importante. `secundaria`: categorias, etiquetas, indicadores e destaques auxiliares; nunca o botão primário nem o item ativo da navegação.
- Uma cor de destaque nunca significa sucesso, erro ou aviso, e nenhuma tem o mesmo matiz de uma cor de estado. Estado sempre com ícone e texto, nunca só cor.
- Avisos contextuais: fundo quase neutro `-fundo` (a cor do estado a 16% sobre a superfície; 18% no aviso), borda na cor cheia, corpo em `texto`. No escuro, ícone na cor cheia e título em `-texto`; no claro, ícone em `-texto` e título neutro.
- Etiquetas (todas as cores): a cor misturada à superfície (20% no escuro, 18% no claro; aviso 22% e 36%), anel fino a 30% e texto `-texto`. O fundo tingido `primaria-fundo` fica reservado ao item selecionado da navegação.
- Indicadores que precisam ser vivos (trilho do slider, caixa marcada) usam o preenchimento cheio, não a versão `-texto`.
- Texto principal em `texto` sobre `fundo`, `superficie`, `superficie-elevada` e `superficie-sutil`; secundário em `texto-2` sobre os mesmos (4,5:1 ou mais nos dois modos).
- Bordas que só separam: `borda`. Bordas que identificam um controle (campo, caixa, botão secundário): `borda-controle`, 3:1.
- Hover e pressionado de itens neutros (navegação, menus, linhas) usam `sobreposicao-hover` e `sobreposicao-pressionado`. Botões usam a camada na cor do próprio texto (`opacidade-hover`, `opacidade-pressionado`).
- Numa tela: neutros, a primária, a secundária e as cores de estado quando há estado. Mais cores só em gráficos.
- Cada cor é definida no modo escuro e adaptada ao claro para manter a mesma percepção, não o mesmo hexadecimal. O método está em Percepção de cor.

## Tipografia

| Papel | Família | Variável | Onde |
|---|---|---|---|
| Interface | Geist | `--font-interface` | Botões, campos, menus, tabelas, títulos de tela, textos curtos e médios |
| Editorial | Literata | `--font-editorial` | Artigos, documentação, leitura longa (`.texto-editorial`) |
| Código | JetBrains Mono | `--font-codigo` | Código, terminal, identificadores e valores técnicos |
| Símbolos | Symbols Nerd Font | reserva nas três pilhas | Glifos que as fontes principais não têm |

- Estilos de interface: `ui-titulo-pagina`, `ui-titulo`, `ui-subtitulo`, `ui`, `ui-medio`, `ui-pequeno`. Editorial: `editorial-destaque`, `editorial-titulo-1` a `-3`, `editorial-leitura`. Código: `codigo`, `codigo-em-linha`.
- Corpo da interface em `ui` (14/20). Rótulos e botões em `ui-medio`.
- Literata só onde se lê de verdade, com largura máxima `largura-leitura`.
- A Symbols Nerd Font é só reserva: nunca a escolha como fonte principal. Ícones de interface são SVG.

## Superfícies e profundidade

- A interface é um espaço contínuo. Construa hierarquia com espaço (`e-1` a `e-8`), tipografia e diferenças sutis de superfície; use `.painel` só quando o agrupamento tem função.
- Escada de elevação: `fundo` → `superficie` (regiões, painéis) → `superficie-elevada` (menus, popovers, toasts, diálogos).
- Sombras suaves e contextuais: `sombra-painel` quase invisível, `sombra-menu`, `sombra-dialogo`. Controles clicáveis levam `sombra-relevo`; campos e o clique, `sombra-afundado`.
- No escuro, a separação vem da luminosidade das superfícies e do realce de borda que as sombras já trazem, nunca de sombra preta sozinha.
- Nada de neomorfismo nem de interface totalmente plana.

## Geometria

- Cantos discretos: `raio-indicador` (4), `raio-controle` (8), `raio-painel` (10), `raio-flutuante` (12). Código e terminal: `raio-tecnico` (0).
- Sem pílulas como padrão. `raio-total` só no polegar do slider e no botão de opção.
- Bordas de `borda-fina` (1 px). Componentes técnicos podem usar `borda-controle` em vez de `borda` para ficar mais estruturados.

## Densidade

- `equilibrada` é o padrão. `compacta` para ferramentas técnicas e painéis densos; `arejada` para leitura e aplicações de usuário final. Pode virar preferência do usuário.
- A densidade muda `--fator` (0,75 / 1 / 1,25), `altura-controle`, `altura-item-nav` e `altura-barra-superior`. Fontes, raios e cores não mudam.
- Em CSS próprio, escreva espaços internos como `calc(var(--e-3) * var(--fator))`.

## Estados e interação

- Botões em repouso têm uma sombra atrás (`sombra-relevo`), um leve relevo; botões preenchidos não têm borda.
- Hover: camada na cor do texto do controle a 8% (`opacidade-hover`), sem mover nada. Só em dispositivos com cursor.
- Pressionado: a sombra some; o interior fica igual ao hover. Nenhuma borda aparece e nada se move.
- Foco de teclado: `:focus-visible` com halo de `anel-foco` (3 px) na cor `foco` a 55%, colado ao controle, sem vão. Aparece só na navegação por teclado, nunca no clique.
- Desabilitado: `superficie-sutil` e `texto-desabilitado`, sem relevo nem efeitos.
- Carregando: `aria-busy="true"`; o controle mantém o tamanho e bloqueia novos cliques. Operações longas mostram progresso ou mensagem.
- Transições de `duracao-rapida` a `duracao` com `curva`. "Reduzir movimento" do sistema ou a opção "Reduzir animações" (`data-movimento="reduzido"`) zera tudo.

## Navegação

- Desktop: `NavLateral` (expandida com ícone e texto, recolhida com ícone e dica) mais `BarraSuperior` (título, migalhas, pesquisa, ações locais).
- Configurações: com menu lateral, sempre em `.nav-rodape`, fixo no fim da tela. Só com barra superior, a engrenagem no canto superior direito abre o `MenuConfiguracoes`. No celular, dentro do item "Mais" da `NavInferior`.
- Na barra superior, da esquerda para a direita: recolher menu, contexto, pesquisa, ações da página, separador, notificações e engrenagem por último.
- O tema (sistema, claro, escuro) só se troca nas configurações. Nunca um botão de sol e lua no cabeçalho.
- Configurações, em qualquer app ou site: o primeiro item é sempre **Aparência**, que abre uma tela própria com tema, cor principal, cor secundária, densidade, reduzir animações e restaurar o padrão (componente `Aparencia`). Essa tela é igual em todos os projetos. Os demais itens (dados, velocidade de atualização, notificações, conta) são de cada projeto e vêm depois, em grupos.
- Três níveis: principal (menu lateral), contextual (`.abas`), de página (migalhas, voltar, ações locais).
- Celular: o menu lateral vira gaveta sobre `sobreposicao-modal`, ou `NavInferior` quando há de 3 a 5 áreas, com "Mais" no fim abrindo uma página (nunca um menu que salta do ícone).
- Aplicações pequenas podem usar só barra superior ou só inferior.
- Todo item de navegação tem ícone e nome, e o atual leva `aria-current="page"`.

## App no celular

- Estrutura: `TelaApp` (barra superior, conteúdo que rola e `NavInferior` fixa), com áreas seguras. Conteúdo organizado na `Grade`.
- Toque: com tela de toque, todo controle tem ao menos `alvo-toque` (48 px; 48 dp no Android). Botões de 36 px ganham área invisível até 48; itens de lista, menus e linhas de configuração crescem de verdade.
- Configurações do app: `TelaConfiguracoes`, aberta pelo "Mais" da barra inferior. Primeiro a linha Aparência (abre a tela `Aparencia`), depois os grupos do projeto, por fim Sobre. Linhas da `ListaConfiguracoes`; liga e desliga com `Interruptor`; escolhas longas em subtela ou `FolhaInferior`.
- Escolhas e ações que vêm de baixo: `FolhaInferior`. Decisões importantes: `Dialogo` (ações empilhadas abaixo de 400 px).
- O botão Voltar do Android fecha diálogos e folhas e sai das subtelas.
- No Android nativo (Jetpack Compose), os mesmos tokens e componentes vêm do módulo em `android/` (veja Android nativo, abaixo).

## Medições e leituras ao vivo

- Números que mudam o tempo todo usam números tabulares e largura fixa (`Leitura`): o valor muda e nada ao redor se mexe. Casas decimais fixas, sinal de menos de verdade (−) e espaço de dígito no lugar do sinal dos positivos.
- Gráficos em tempo real (`GraficoTempoReal`): eixo X em `grafico-x` (vermelho), Y em `grafico-y` (verde) e Z em `grafico-z` (azul), a convenção da Godot e do Blender, com luminosidades diferentes para continuarem distintos em daltonismo. Sempre com rótulo direto e legenda. Escala fixa.
- Estados de recurso (`EstadoRecurso`): indisponível neste aparelho, precisa de permissão e medindo. Explique o porquê antes de pedir uma permissão.
- Escalas de instrumentos (`Instrumentos`): ponteiro neutro; a faixa embaixo diz o que é aceitável (`escala-faixa-ok`, `-atencao`, `-perigo`); dentro da faixa OK, ponteiro e valor viram `escala-dentro` junto com texto ("Afinado"). Vermelho só quando passar do limite tem consequência real. Referência (norte, nota-alvo, zero) em `escala-referencia`.

## Feedback

- `Toast`: confirmações rápidas e operações concluídas, discreto, sem interromper. `OpenDesign.toast({ texto, acao })`: some em 5 s (fica se tiver ação), pausa com o dedo ou o mouse em cima, no máximo três, acima da barra inferior.
- `Aviso`: erros, validações e orientações junto do conteúdo relevante. Erro de campo fica em `.mensagem-erro` no próprio campo.
- `Dialogo`: só para decisões importantes e operações destrutivas.
- Cores semânticas sempre acompanhadas de ícone e mensagem; erros dizem como resolver.

## Vidro fosco

Opcional e contextual: `.vidro` só sobre imagens, vídeos, GIFs, wallpapers e fundos visuais, ou em projetos cuja identidade peça. Ajuste desfoque, opacidade e borda ao fundo de cada caso e confira a leitura. Nunca como superfície permanente.

## Iconografia

- Biblioteca: **Tabler Icons** 3.50.0 (licença MIT, mais de 5.200 ícones de traço e 1.000 preenchidos, grade de 24 px). Copie os SVG do pacote `@tabler/icons@3.50.0` (pasta `icons/outline`) para o projeto e use inline; não carregue de CDN.
- Use a variante de traço (outline) por padrão. A preenchida (filled) só para estado ativo, como o item atual da `NavInferior`, quando existir na Tabler.
- Tire os atributos `width`, `height`, `stroke-width` e `class` do SVG original e aplique `.icone` (18 px) ou `.icone-p` (16 px). A espessura vem de `espessura-icone` e a cor de `currentColor`.
- Ícone sozinho (`.botao-icone`) exige `aria-label` e `title`. Ícone ao lado de texto leva `aria-hidden="true"`.
- Nerd Fonts complementam em contextos técnicos (terminal, prompt, nomes de arquivo), digitados como caracteres.
- Sem emoji como decoração.
- Ícones ilustrativos (1.3, Minijogos): para jogos, categorias e itens que a Tabler não desenha bem, SVG de **uma cor só** do game-icons.net (CC BY 3.0), sem o fundo quadrado original e com `currentColor`, para seguirem o tema e a cor da categoria. Classe `.icone-ilustracao` (preenchido, sem traço). Guarde a lista de autores ao lado dos arquivos (`AUTORES.json`) e cite-os nos créditos. A Tabler continua sendo a biblioteca dos controles e da navegação.

## Android nativo (Jetpack Compose)

O Compose não lê CSS. A pasta `android/` tem:

- `tokens-resolvidos.json`: os tokens sem CSS (cores resolvidas por modo, medidas em dp, textos em sp, sombras em camadas, tempos em ms), para qualquer plataforma nativa.
- `opendesign/`: módulo de biblioteca Compose com `OpenDesignTema`, os componentes de app (`OdBarraInferior`, `OdTelaConfiguracoes`, `OdDialogo`, `OdFolhaInferior`, `rememberOdToasts`, `OdLeitura`, `OdEstadoRecurso`, `OdGraficoTempoReal`, escalas e `OdGrade`), fontes e ícones.
- Geradores em Python para refazer o Kotlin quando os tokens mudarem.

Decisões: as sombras usam `Modifier.dropShadow` e `innerShadow` (Compose 1.9+), com os mesmos valores do CSS, e o relevo some ao pressionar como na web. As cores dinâmicas do Android 12+ (Material You) são ignoradas por padrão; "Sistema" pode ser escolhida como cor principal, e só ela muda. Detalhes em `android/README.md`.

## Vindo dos apps (1.3)

Componentes e padrões que o Minijogos, o Assistente de Tabuleiro e o Ferramentas criaram e que agora servem a qualquer projeto (guia de cada um em `components/<Nome>/README.md`; exemplos no site de amostra, `site/`):

- `CartaoAtalho`: cartões de categoria, grupo, jogo ou ferramenta, com a cor da categoria (`--cor-categoria`), quadro do ícone, atalhos recentes e lista com favorito.
- `RodapeAcao`: ação principal presa ao pé (`botao-grande`, 56 px) com as opções rápidas logo acima.
- `SeletorNivel`: Fácil, Médio e Difícil (Médio por padrão); até 4 opções no segmentado, mais que isso numa folha.
- `Preparo`: tela antes de começar (cabeçalho, como jogar, estatísticas, continuar, rodapé de ação).
- `TelaAtividade`: área principal no alto e controles logo abaixo dela, nada interativo colado na borda de baixo.
- `PopupResultado`: fim de partida no centro (vitória, derrota, empate, fim de jogo), com "Ver tabuleiro".
- `Carregando`: roda na primária que só aparece depois de 150 ms; `.vazio-simples` para estados vazios em app.
- `Contorno`: texto e ícone sobre cor qualquer, com a tinta pela luminância e contorno na tinta oposta.
- `Sensacao`: vocabulário de vibração (toque, peça, erro, vitória, derrota) e preferências de som e vibração.
- `TelaCreditos` e as seções nomeadas da tela "Mais" (`TelaConfiguracoes`).
- Tokens novos: `sombra-cartao`, `tinta-escura`, `tinta-clara`, `quadro-icone`, `altura-botao-grande`, `escala-pressionado`, `duracao-toque`, `atraso-carregando`; e `--seguro-baixo`/`--seguro-topo` para a área segura.
- Script: `OpenDesign.textoSobre(cor)` e `OpenDesign.vibrar(evento)`.
- Compose: `OdCartaoAtalho`, `OdQuadroIcone`, `OdGradeAtalhos`, `OdAtalho`, `OdColuna`, `OdPainel`, `OdAjuda`, `OdTituloSecao`, `OdVazio`, `OdResultado`, `OdLinhaContador`, `OdBotaoPasso`, `Modifier.odToqueSegurar`, `OdTextoContornado`, `OdIconeContornado`, `odTextoSobre`, `odVibrar`.

Onde os apps divergiam, as duas variantes existem e o padrão está em `estado-das-decisoes.md` (Decisões pendentes).

## Site de amostra e especificação 2.0

- `site/`: o sistema inteiro em uso, com chave 1.3 / 2.0 / lado a lado, família e densidade. Para abrir ou mandar para alguém: `site/open-design-site.html`, um arquivo só que abre com dois cliques, sem servidor nem internet (ver `site/README.md`).
- `docs/open-design-2.0.md`: a especificação 2.0. `v2/` a implementa como camada separada (`data-od-versao="2.0"`), sem mudar a 1.3 (ver `v2/README.md`).
- `docs/revisao-2.0.md`: revisão geral da 2.0 (pendências, comparação com outros design systems, sugestões e perguntas), para trabalhar aos poucos.
- Peças novas no `bundle.css` (seção 39): chips de filtro, entrada e sugestão, dica (tooltip), progresso circular, paginação, árvore, acordeão, botão flutuante, tecla e campo somente leitura.

## Escrita

- Botões dizem o que acontece: "Salvar alterações", "Excluir servidor"; nunca "OK" ou "Enviar".
- Títulos de diálogo em forma de pergunta que nomeia o objeto: "Excluir srv-app-02?".
- Toasts curtos e no passado: "Alterações salvas."
- Mensagens de erro dizem o que houve e como resolver.
- Maiúscula só no início da frase, inclusive em botões e títulos.
