# Open Design 2.0
## Especificação geral do Design System

**Versão:** 2.0, revisão 2.0.8 (dezembro de 2026). A versão anterior em uso é a 1.3; este documento se chamava "Open Design 1.0" até ser renumerado.

**Status:** Especificação aprovada nas avaliações do site de amostra. As mudanças estão no registro da seção 19, as notas de pesquisa na seção 20 as regras de produto e usabilidade na seção 21 e os componentes para apps na seção 22.

**Objetivo:** Estabelecer uma linguagem visual e funcional compartilhada entre os projetos Web e Android, mantendo consistência, acessibilidade, personalização e flexibilidade para diferentes tipos de aplicação.

---

# 1. Visão geral

O Open Design é um Design System multiplataforma destinado aos projetos do ecossistema do desenvolvedor.

Seu propósito é fornecer uma identidade visual reconhecível e um conjunto coerente de regras, tokens, componentes e padrões de interface, sem obrigar todos os produtos a terem a mesma composição ou personalidade.

O sistema deve atender principalmente:

- Aplicativos Android desenvolvidos com Kotlin e Jetpack Compose.
- Aplicações Web.
- Ferramentas técnicas e utilitários.
- Jogos e aplicações de entretenimento.
- Dashboards, interfaces de gerenciamento e aplicações de conteúdo.

## 1.1 Princípios fundamentais

1. **Consistência:** componentes e padrões devem se comportar de maneira previsível.
2. **Adaptabilidade:** cada produto pode adaptar sua composição às necessidades de sua plataforma e finalidade.
3. **Personalização:** o usuário pode escolher a família cromática de identidade.
4. **Acessibilidade:** interfaces devem atender às recomendações WCAG 2.2 AA, respeitando as particularidades de cada plataforma.
5. **Conforto visual:** priorizar interfaces escuras, com contrastes adequados e sem excesso de estímulos.
6. **Simplicidade:** evitar efeitos decorativos que não agreguem informação ou funcionalidade.
7. **Manutenibilidade:** tokens e componentes devem permitir mudanças centralizadas sem retrabalho generalizado.

## 1.2 Identidade visual

O Open Design utiliza duas famílias cromáticas principais:

- **Laranja (Orange):** identidade principal.
- **Verde-petróleo (Teal):** identidade complementar.

As outras famílias oferecem alternativas de personalização.

A identidade cromática escolhida não deve substituir as cores semânticas de erro, aviso, sucesso e informação.

---

# 2. Arquitetura de cores

A arquitetura cromática deve separar quatro conceitos:

1. Cores primitivas: valores cromáticos disponíveis.
2. Escalas tonais: variações de luminosidade de cada família.
3. Tokens semânticos: papéis que as cores desempenham na interface.
4. Temas: mapeamentos dos tokens para valores específicos.

Os componentes devem consumir tokens semânticos, e não depender diretamente de valores HEX espalhados pelo código.

## 2.1 Modelo de cores

A implementação pode armazenar cores em HEX/RGB.

Para análise, construção e comparação de paletas, recomenda-se utilizar OKLCH:

- L: luminosidade perceptual.
- C: cromaticidade.
- H: matiz.

RGB com três canais iguais representa um cinza neutro matematicamente. Essa regra será aplicada às superfícies neutras escolhidas.

Não é necessário obrigar as cores de identidade, semânticas ou de gráficos a obedecerem a essa regra.

## 2.2 Famílias de identidade

O Open Design possui doze famílias:

| Identificador interno | Nome apresentado ao usuário |
|---|---|
| Orange | Laranja |
| Teal | Verde-petróleo |
| Violet | Violeta |
| Plum | Ameixa |
| Emerald | Esmeralda |
| Fern | Samambaia |
| Copper | Cobre |
| Gold | Dourado |
| Steel | Aço |
| Graphite | Grafite |
| Wine | Vinho |
| Abyssal | Azul abissal |

Os identificadores internos permanecem em inglês. A interface deve apresentar nomes, descrições e opções em português brasileiro.

Orange e Teal são as famílias iniciais de identidade do sistema.

## 2.3 Cores de ação

Valores aprovados para o Dark Theme:

| Família | Cor de ação | Texto |
|---|---|---|
| Orange | `#E85D02` | `#FFFFFF` |
| Teal | `#01A796` | `#FFFFFF` |
| Violet | `#8462C6` | `#FFFFFF` |
| Plum | `#AC579A` | `#FFFFFF` |
| Emerald | `#18865B` | `#FFFFFF` |
| Fern | `#657D50` | `#FFFFFF` |
| Copper | `#AC604C` | `#FFFFFF` |
| Gold | `#AC821F` | `#FFFFFF` |
| Steel | `#5E7793` | `#FFFFFF` |
| Graphite | `#6B7681` | `#FFFFFF` |
| Wine | `#BE5169` | `#FFFFFF` |
| Abyssal | `#3E7AA8` | `#FFFFFF` |

O texto branco é uma decisão visual intencional e deve ser mantido por consistência.

**Contraste do branco (2.0.6, análise AAA).** Nove famílias foram calibradas para ficar logo acima de 4,5:1 com o branco (4,56 a 4,63): passam no AA e passam no AAA quando o rótulo é texto grande (24 px, ou 18,66 px em negrito). Laranja, Verde-petróleo e Dourado eram exceções abaixo de 3,2:1; o Verde-petróleo (2,23:1) não passava em nenhum nível. Foram escurecidos o mínimo, sem trocar matiz nem croma, até o branco passar de 3:1 (AA para texto grande):

| Família | Antes | Agora | Branco sobre a cor | Quanto escureceu (L de OKLCH) |
|---|---|---|---:|---:|
| Orange | `#F56819` (3,05) | `#E85D02` | 3,50 | 3,5 pontos |
| Teal | `#20C2AF` (2,23) | `#01A796` | 3,01 | 7,9 pontos |
| Gold | `#B58B2B` (3,14) | `#AC821F` | 3,52 | 2,9 pontos |

As três continuam exceções, por decisão (levá-las a 4,5:1 mudaria a identidade).

**Rótulo dos botões preenchidos (decidido em 2.0.7): 14 px, peso 600.** O rótulo em 19 px/700 contaria como texto grande e levaria as nove famílias calibradas ao AAA sem mudar a cor, mas ficou grande demais nas telas. Com 14 px, o branco sobre a cor de ação é texto normal: as nove famílias passam no AA (4,5:1) e Laranja, Verde-petróleo e Dourado ficam como exceção declarada. Os outros tamanhos de fonte não mudam.


## 2.4 Cores de texto de acento

Valores aprovados como referência:

| Família | Cor de acento |
|---|---|
| Orange | `#FF996B` |
| Teal | `#35D2BD` |
| Violet | `#C1A5FF` |
| Plum | `#EE94DA` |
| Emerald | `#6ECEA0` |
| Fern | `#A9C095` |
| Copper | `#F19F8A` |
| Gold | `#DAB250` |
| Steel | `#9EBBD9` |
| Graphite | `#ADB9C5` |
| Wine | `#E58A9F` |
| Abyssal | `#79B4DA` |

Wine e Abyssal receberam acentos próprios para ampliar a utilidade dessas famílias.

## 2.5 Containers cromáticos

Revisados em 2.0.2. Os containers da 2.0 original eram escuros (L* 14 a 20) e muito saturados (croma de até 62 no Violet), o que deixava as telas pesadas e cansativas. Os novos seguem a lógica dos containers do Material 3 no tema escuro, em que o container fica no tom 30 e o texto do container no tom 90 da mesma paleta (o tom do Material é a luminosidade L*). Ajustes em relação ao Material:

- Tom um pouco mais alto, L* 31 a 37, para ficarem leves sobre `surface.base`. Teal, Copper, Gold, Wine e Steel ficam em 36 ou 37; os demais em 33 (Graphite em 31). Orange usa o container da 1.3 (`#823B15`, L* 34, croma 46): com o croma moderado ele ficava marrom.
- Croma moderado e parecido entre as famílias (20 a 30, exceto Orange), para nenhuma gritar mais que as outras. O Material deixa o croma da paleta. As escalas do Radix foram consideradas, mas os passos de fundo delas no escuro (3 a 5) são tão escuros quanto os valores antigos.
- Steel com croma 12, bem mais cinza, para se separar do Abyssal; Graphite com croma 4.
- Texto do container em L* 91, com o mesmo matiz e croma baixo. O contraste com o container fica entre 5,8:1 e 7,1:1, sempre acima de 4,5:1. O branco sobre qualquer container passa de 7:1.
- O matiz de cada container é o mesmo da cor de ação da família.
- O ícone em acento sobre o container (cartão de categoria) fica entre 3,0:1 (Wine) e 4,5:1 (Graphite), dentro dos 3:1 pedidos para elementos gráficos (WCAG 1.4.11).

| Família | Container | Texto do container | L* / croma do container | Contraste |
|---|---|---|---|---:|
| Orange | `#823B15` | `#FEDFD1` | 34 / 46 | 6,5 |
| Teal | `#215E55` | `#BDEFE6` | 36 / 22 | 6,0 |
| Violet | `#564671` | `#EDE0FF` | 33 / 28 | 6,7 |
| Plum | `#6A4060` | `#FEDBF5` | 33 / 26 | 6,6 |
| Emerald | `#265740` | `#C7EED9` | 33 / 24 | 6,6 |
| Fern | `#435234` | `#DAEBCA` | 33 / 20 | 6,7 |
| Copper | `#77493C` | `#FFDED5` | 36 / 24 | 5,9 |
| Gold | `#69542D` | `#F7E3C3` | 37 / 26 | 5,8 |
| Steel | `#475668` | `#D5E7FF` | 36 / 12 | 6,0 |
| Graphite | `#444A4F` | `#DDE6F0` | 31 / 4 | 7,1 |
| Wine | `#7D444E` | `#FFDDE1` | 36 / 26 | 5,9 |
| Abyssal | `#245173` | `#D3E8FE` | 33 / 24 | 6,7 |

Essas cores são destinadas a elementos como:

- Cards de categoria (inclusive o cartão suave de 3 colunas; o Copper, usado em Cartas, deixou de ser vermelho forte).
- Chips selecionados e cartões de seleção.
- Botão secundário tonal.
- Containers temáticos e identificação de grupos.

Containers cromáticos podem ser mais vivos que cards informativos neutros, desde que mantenham hierarquia e legibilidade.

## 2.6 Cores semânticas

As cores semânticas são fixas e independentes da família de identidade escolhida.

| Papel | Cor |
|---|---|
| Erro | `#FF6478` |
| Aviso | `#FFD45A` |
| Sucesso | `#5AD477` |
| Informação | `#55B2FF` |

Não permitir que a escolha de uma família de identidade substitua essas cores.

A cor nunca deve ser o único indicador de estado. Utilizar também ícones, rótulos, formas ou outros recursos visuais.

---

# 3. Dark Theme e superfícies neutras

O Dark Theme é o tema oficial e prioritário do Open Design.

A evolução cromática ativa concentra-se nele. A arquitetura deve permitir outros temas futuramente, mas o Light Theme existente não deve ser apagado nem precisa ser desenvolvido nesta etapa.

## 3.1 Filosofia das superfícies

Foi escolhida uma escala neutra inspirada no IBM Carbon.

A decisão é utilizar cinzas neutros, sem dominante cromática intencional, em vez de superfícies fortemente azuladas, avermelhadas ou arroxeadas.

Isso permite que as famílias de identidade tenham maior protagonismo.

## 3.2 Escala oficial de superfícies

Revisada em 2.0.1: a escala ficou um pouco mais clara, ganhou um papel intermediário e passou a cobrir as barras.

| Papel | Token | HEX | L* | Uso |
|---|---|---|---:|---|
| Base | `surface.base` | `#181818` | 8 | Fundo do app |
| Container | `surface.container` | `#2A2A2A` | 17 | Cartões, painéis, grupos e barras (superior, inferior, lateral) |
| Container alto | `surface.container-high` | `#343434` | 21 | O que fica dentro de um container: trilho de segmentado, chip, cabeçalho de tabela, campo e bloco de código dentro de cartão, ícone em quadro |
| Elevada | `surface.elevated` | `#404040` | 27 | Menus, popovers, diálogos, folhas, snackbar, dica |
| Canvas | `surface.canvas` | `#000000` | 0 | Só fora do app (moldura, letterbox); nunca como fundo de tela |

Apelidos semânticos, para que os papéis possam se separar no futuro sem trocar os componentes:

- `surface.bar` = `surface.container`: barras superior e inferior, navegação lateral.
- `surface.panel` = `surface.container`: painéis e grupos.
- `surface.floating` e `surface.modal` = `surface.elevated`.

Regras:

- **Como a escala foi construída.** A base passou de `#161616` para `#181818`. Container e elevada subiram na mesma proporção de luminosidade L* (×1,14), o que dá `#2A2A2A` e `#404040`. O papel novo, `#343434`, fica no meio entre os dois. Os degraus (8 → 17 → 21 → 27) são maiores que os do Material 3 escuro (6 → 12 → 17 → 22) porque a 2.0 usa poucas sombras e precisa que a superfície carregue a hierarquia.
- **Barras têm fundo próprio.** Barra superior, barra inferior e navegação lateral usam `surface.bar`, com divisor de 1 px (`border.subtle`) do lado do conteúdo. A cor do fundo com só uma linha não basta.
- **Mais alto = mais perto.** Uma superfície dentro de outra sobe um degrau (base → container → container-high). O que flutua usa `elevated` com contorno e sombra (3.6).
- **Sem preto puro em áreas grandes.** O preto absoluto aumenta o contraste com o texto a ponto de causar brilho e arrasto na rolagem em telas OLED, e impede que as sombras apareçam. Por isso fica fora do app.
- **Sem superfície de código.** Blocos de código usam `surface.container-high`.
- **Opção OLED (2.0.2, escala própria em 2.0.6).** Com `data-superficie="oled"` (no Android, uma preferência equivalente) a base vira `#000000` e as outras camadas descem para uma escala própria. É opcional e desligada por padrão: economiza bateria em telas OLED, mas reforça o brilho e o arrasto descritos acima.

  | Papel | Padrão | OLED | Degrau no OLED (padrão) |
  |---|---|---|---|
  | Base | `#181818` | `#000000` | — |
  | Container | `#2A2A2A` | `#151515` | 1,15 (1,24) |
  | Container alto | `#343434` | `#1F1F1F` | 1,11 (1,15) |
  | Elevada | `#404040` | `#2E2E2E` | 1,21 (1,20) |

  Por quê: trocar só a base deixava o primeiro degrau 18% mais forte que no padrão (1,46 contra 1,24) e o elevado a 2,03:1 do preto, um salto exagerado. Descer todas as camadas pela mesma diferença dava `#010101`, `#050505`, `#0E0E0E`: degraus de 1,01 a 1,06, invisíveis e engolidos pelo "preto esmagado" das telas OLED com brilho baixo. A escala própria repete os degraus do padrão a partir do preto e põe a primeira camada acima da faixa que a tela esmaga (o Material usa `#121212` pelo mesmo motivo). Todo texto fica com mais contraste que no padrão; `border.control` continua acima de 3:1 em todas as camadas (3,16 no elevado). Sem sombra visível no preto, o contorno do que flutua sobe para 16% (3.6). Validar nos aparelhos com brilho no mínimo: se `#151515` se confundir com o preto, usar `#181818`, `#222222`, `#313131`.

## 3.3 Superfícies flutuantes e modais

Papéis sugeridos:

- `surface.floating`: alias semântico de `surface.elevated`.
- `surface.modal`: alias semântico de `surface.elevated`.

Modais e elementos flutuantes também utilizam bordas, sombras e scrim conforme a necessidade.

O scrim deve escurecer o conteúdo de fundo sem comprometer a legibilidade do modal.

**Scrim (2.0.1): preto a 56%.** No tema escuro, o conteúdo de trás já é escuro, então o véu precisa ser mais denso que no claro: o Material 3 usa 32% como base. O modal se destaca pela soma de véu, superfície elevada, contorno translúcido e sombra alta. Abaixo de 50%, cartões coloridos de trás competiam com o diálogo; acima de 65%, o contexto some. Medido em 2.0.6: o texto de trás fica em cerca de 3,7:1 (contexto que não compete) e o modal se separa do fundo escurecido com 1,8 a 1,9:1. Sobre uma cor de ação escurecida (um botão Laranja atrás), a luminância é a mesma do modal, e quem separa é o contorno; por isso ele subiu para 12% (3.5). O scrim é o mesmo no OLED.

## 3.4 Neutros de texto

| Papel | Token | Valor | Contraste na base / no container |
|---|---|---|---|
| Principal | `text.primary` | `#F4F4F4` | 16,1 / 13,1 |
| Secundário | `text.secondary` | `#C7C7C7` | 10,5 / 8,5 |
| Terciário | `text.tertiary` | `#ADADAD` | 7,9 / 6,4 |
| Desabilitado | `text.disabled` | `#F4F4F4` a 38% | cerca de 3,3 / 2,9 (fora da exigência de contraste) |
| Inverso | `text.inverse` | `#181818` | — |

Os três primeiros são conteúdo ativo e passam de 4,5:1 em todas as superfícies, inclusive a elevada.

**Desabilitado (2.0.1).** O valor anterior (`#848484`) ficava perto demais do terciário e não parecia inativo. O que comunica "desabilitado" não é uma cor de texto, mas uma combinação aplicada ao componente inteiro:

1. Conteúdo (texto e ícone) a 38% do texto principal (`text.disabled`), igual ao Material 3. Fica bem abaixo do terciário em qualquer superfície.
2. Fundo de controle preenchido trocado por uma película neutra de 12% (`surface.disabled`). Campos perdem a borda.
3. Nenhuma cor de família, de erro ou de seleção, e nenhuma sombra.
4. Nenhuma reação a hover ou pressionado; o cursor mostra not-allowed.
5. Quando não for óbvio, dizer por que está indisponível e o que libera o controle (texto de apoio ao lado ou dica). Se o motivo for importante, prefira manter o controle ativo e explicar ao usar.

A WCAG isenta componentes inativos de contraste mínimo, mas o texto continua legível de perto. Texto desabilitado não substitui o terciário.

## 3.5 Bordas, divisores e foco

### Bordas e divisores (2.0.1)

| Papel | Token | Valor | Contraste no container | Uso |
|---|---|---|---:|---|
| Divisor | `border.subtle` | `#3B3B3B` | 1,3 | Divisores de 1 px; contorno de 1 px quando dois contêineres da mesma superfície se encostam |
| Contorno | `border.default` | `#525252` | 1,8 | Separação visível, decorativa |
| Controle | `border.control` | `#7A7A7A` | 3,3 | Limite de campo, caixa de seleção, opção, interruptor, botão contornado |
| Ênfase | `border.emphasis` | `#9E9E9E` | 5,4 | Hover de controle |
| Flutuante | `border.overlay` | branco a 12% (16% no OLED) | 1,98 | Contorno de 1 px de menu, diálogo, folha, snackbar |
| Desabilitado | `border.disabled` | `#F4F4F4` a 12% | — | Caixa e opção desabilitadas |

O papel novo é `border.control`. A WCAG 1.4.11 pede 3:1 para o que identifica um componente: sem a borda, não se sabe onde está o campo. Os valores antigos (`#494949` e `#686868`) davam de 1,6 a 2,6:1 e ficavam abaixo disso. Material e Carbon também usam um cinza médio forte no contorno dos campos.

Espessuras: bordas de controle de 2 px; divisores e contornos de contêiner de 1 px; ênfase de 4 px (faixa dos avisos); foco de 2 px.

### Quando contornar (2.0.6)

A WCAG 1.4.11 só exige contorno (3:1) quando o limite identifica um componente interativo: campo, caixa, opção, botão sem preenchimento. Contêiner de conteúdo não precisa de contorno para ser acessível, e contorno em tudo apaga a hierarquia (U13). Use o primeiro recurso que resolve:

| Situação | Recurso | Contorno |
|---|---|---|
| Itens relacionados na mesma superfície | Espaço: 8 a 12 px dentro do grupo, 24 a 32 px entre grupos | Não |
| Bloco que se destaca do fundo (cartão, painel, lista de ajustes, tabela) | Superfície: `container` sobre `base` | Não |
| Bloco dentro de bloco (cabeçalho de tabela, trilho, chip, bloco de código) | `container-high` sobre `container` | Não |
| Itens em sequência (linhas de lista e de tabela) | Divisor de 1 px `border.subtle`, só entre itens | Só divisor |
| Dois contêineres da mesma superfície encostados | Contorno de 1 px `border.subtle` | 1 px |
| Cartão clicável | Superfície mais a camada de estado no hover | Só se estiver sobre a mesma superfície |
| Controle cujo limite precisa ser visto | `border.control`, 3:1 | 2 px |
| O que flutua (menu, diálogo, folha, snackbar, dica) | `elevated` + `border.overlay` + sombra | 1 px translúcido |
| Imagem (capa, foto) | Nada; a imagem tem limite próprio | Não |
| Estado vazio | Espaço e ícone | Não; o tracejado fica para "solte o arquivo aqui" |

Regras curtas: contorno de contêiner é de 1 px, nunca 2; contêiner integrado não tem contorno e sombra juntos; no máximo um nível de contorno visível por região (contêiner contornado dentro de contêiner contornado pede espaço, não borda).

### Foco (2.0.1, confirmado em 2.0.6)

O foco foi refeito do zero. A versão anterior (anel de 4 px com separação preta) era pesada demais.

| Propriedade | Valor |
|---|---|
| Forma | Anel (outline) que acompanha o raio do componente |
| Espessura | 2 px (`border.width.focus`) |
| Cor | Branco `#FFFFFF` (`border.focus`), em qualquer família |
| Afastamento | 2 px para fora (`focus.ring.offset`): o fundo aparece entre o anel e o controle |
| Variante para dentro | −2 px (`focus.ring.offset.inset`) em itens encostados: linhas de lista, itens de menu, abas, células de tabela, itens de navegação |
| Quando | Só com `:focus-visible` (teclado, controle remoto, leitor de tela); clique e toque não mostram |

Por que assim:

- **Fino e visível ao mesmo tempo, e AAA.** A WCAG 2.4.13 (aparência do foco, AAA) pede um indicador com área de pelo menos um perímetro de 2 px do componente e 3:1 entre os mesmos pixels com e sem foco. O anel por fora tem mais área que isso; o branco contra a superfície dá de 10:1 (elevada) a 21:1 (OLED).
- **Independente da família.** O afastamento faz o anel ficar sobre a superfície, não sobre a cor do controle. Por isso a separação preta deixou de ser necessária: o próprio vão faz esse papel. É o mesmo princípio do Atlassian (2 px, afastado) e do Radix (anel de 2 px). O Carbon usa 2 px branco no tema escuro; o Fluent, 2 px com um traço interno.
- **Combina com os estados.** Em erro, a borda vermelha fica e o anel aparece por fora. Em selecionado, o container fica e o anel aparece por fora. O anel nunca troca de cor.
- **Para dentro só quando precisa.** Dentro de listas e menus que rolam, um anel para fora seria cortado. Nesses casos o anel vai para dentro, encostado na borda externa do item (−2 px com 2 px de espessura). Segundo o documento de entendimento da 2.4.13, esse é o menor indicador de 2 px que passa no AAA: o que não passaria é um anel afastado da borda para dentro, que precisaria de 3 px. A troca de pixels vai do fundo do item para o branco: 14:1 no container, 10:1 na elevada, 7 a 8:1 nos containers de família.
- **Nada desenhado onde o anel entra.** Um contorno colorido no mesmo lugar do anel para dentro faz a troca ficar abaixo de 3:1 (acento para branco dá 1,9 a 2,1:1). Por isso o item de menu marcado usa só o ✓ (8.4). O seletor de opção em lista segue a mesma regra desde 2.0.8 (8.2).
- **Campos.** Além do anel, a borda do campo vai para `border.emphasis`.
- **Alto contraste do sistema.** O anel usa `outline`, que o modo de cores forçadas troca sozinho pela cor de destaque do sistema.
- **Nunca coberto (2.4.11 e 2.4.12).** Nenhuma parte do elemento focado fica sob barra fixa, folha, snackbar ou FAB. No contêiner que rola: `scroll-padding-top` = altura da barra superior + 8 px; `scroll-padding-bottom` = barra inferior (ou folha aberta) + 8 px. Snackbar e FAB não cobrem item focado: ao focar algo embaixo deles, a página rola.

## 3.6 Profundidade e sombras

Modelo de profundidade:

- Integrada: superfície base, sem sombra.
- Contida: container, sem contorno e sem sombra (2.0.6; antes o cartão informativo tinha contorno e sombra baixa, vindos da 1.3).
- Flutuante: superfície elevada, contorno translúcido de 1 px, fio de luz no topo e sombra média.
- Modal: scrim, superfície elevada, contorno, fio de luz e sombra alta.

**Sombras (2.0.1).** As referências anteriores, com uma camada só e 18 a 28% de preto, quase não apareciam sobre o cinza escuro. A revisão segue o modelo de duas camadas do Fluent: uma sombra curta e mais densa, que desenha a borda, e uma longa, que dá a distância. As opacidades são de tema escuro, mais altas que as do claro.

| Nível | Token | Valor | Uso |
|---|---|---|---|
| Baixa | `shadow.low` | `0 1px 2px` 40% + `0 2px 6px` 32% | Opção escolhida do segmentado, item arrastado |
| Média | `shadow.medium` | `0 2px 4px` 40% + `0 8px 16px` 40% | Menu, popover, dica, FAB |
| Alta | `shadow.high` | `0 4px 8px` 45% + `0 16px 32px` 50% | Diálogo, folha inferior, snackbar (aparece sobre qualquer coisa, inclusive cartões) |
| Fio de luz | `shadow.highlight` | `inset 0 1px 0` branco a 6% | Topo do que é elevado |

No escuro, a sombra sozinha não basta: sobre `#181818` há pouca luminosidade para escurecer (o pixel da sombra curta fica a 1,08:1 do fundo). No OLED ela não aparece nenhuma (1,00): ali a separação vem só do degrau de superfície e do contorno de 16%, e a sombra é decorativa. Por isso o que flutua soma superfície mais clara, contorno translúcido e o fio de luz no topo, como fazem Apple, Radix e Linear. A 1.3 já usava esse fio nos cartões.

Evitar:

- Sombras decorativas em todos os cards.
- Brilho colorido generalizado.
- Transparência em superfícies comuns.
- Acúmulo desnecessário de sombras.
- Elevação usada apenas como decoração.

---

# 4. Escalas e tokens

## 4.1 Convenção de nomenclatura

Identificadores internos devem ser escritos em inglês.

Padrão:

`category.subcategory.property.state`

Exemplos:

- `surface.base`
- `surface.container`
- `surface.elevated`
- `text.primary`
- `text.secondary`
- `action.primary.background`
- `action.primary.foreground`
- `border.default`
- `border.focus`
- `button.primary.background`
- `button.primary.disabled`

Os nomes apresentados ao usuário devem estar em português.

Exemplo:

| Token | Interface |
|---|---|
| `appearance` | Aparência |
| `color.theme` | Tema de cores |
| `color.accent` | Cor de destaque |
| `density.compact` | Compacta |
| `density.standard` | Padrão |
| `density.comfortable` | Confortável |
| `motion.reduced` | Reduzir animações |

Essa regra vale para nomes, descrições, opções, mensagens, configurações, instruções e demais textos da interface.

## 4.2 Primitivas e semântica

Separar:

**Primitivas:**
- `primitive.color.orange.500`
- `primitive.color.teal.500`
- `primitive.color.gray.900`

**Semânticas:**
- `surface.base`
- `text.primary`
- `action.primary.background`
- `feedback.error.foreground`

Os componentes devem consumir tokens semânticos.

A escala tonal de 50 a 900 pode ser utilizada como referência, mas não é obrigatório que todas as famílias tenham todos os níveis ou que cada componente use diretamente uma escala primitiva.

## 4.3 Raios

Escala aprovada:

| Token | Valor |
|---|---:|
| `radius.none` | 0 px |
| `radius.xs` | 2 px |
| `radius.sm` | 4 px |
| `radius.md` | 8 px |
| `radius.lg` | 12 px |
| `radius.xl` | 16 px |
| `radius.full` | 9999 px |

Evitar arredondamentos excessivos.

Containers externos devem ter raio igual ou superior ao dos componentes internos.

## 4.4 Espaçamento

Escala aprovada:

| Token | Valor |
|---|---:|
| `space.1` | 4 px |
| `space.2` | 8 px |
| `space.3` | 12 px |
| `space.4` | 16 px |
| `space.6` | 24 px |
| `space.8` | 32 px |
| `space.10` | 40 px |
| `space.12` | 48 px |
| `space.16` | 64 px |

Agrupamentos:

- 4–8 px: elementos muito relacionados.
- 8–12 px: grupos compactos.
- 12–16 px: padding interno.
- 16–24 px: separação entre grupos.
- 24–32 px: seções.
- 32–64 px: grandes regiões.

## 4.5 Dimensões e densidade

Densidades disponíveis:

- Compacta.
- Padrão.
- Confortável.

| Componente | Compacta | Padrão | Confortável |
|---|---:|---:|---:|
| Button | 32 px | 40 px | 48 px |
| Input | 36 px | 44 px | 48 px |
| Chip | 28 px | 32 px | 40 px |
| Tab | 40 px | 48 px | 52 px |
| Toolbar | 48 px | 56 px | 64 px |
| List item | 40 px | 48 px | 56 px |
| Icon Button | 32 px | 40 px | 48 px |

Essas dimensões representam a apresentação visual.

No Android, áreas interativas devem preservar pelo menos 48 dp de área de toque.

Na Web, respeitar as recomendações de alvos de toque da WCAG e considerar interfaces touch.

**Revisão 2.0.1.** As três densidades seguem os passos de 8 px do Carbon (32, 40, 48) e o sistema de densidade do Material. Regras:

- A compacta é para interfaces com mouse (painéis, tabelas, ferramentas de desktop). Em toque, use a padrão ou a confortável.
- A área de toque é separada do tamanho visual: no mínimo 24 × 24 px (WCAG 2.5.8, AA), 44 pt no iOS e 48 dp no Android. Um botão compacto de 32 px ganha a área extra com margem invisível.
- A densidade muda alturas e espaços internos, nunca o tamanho do texto do corpo.

## 4.6 Iconografia

Escala:

- 12 px.
- 16 px.
- 20 px.
- 24 px.
- 32 px.
- 40 px.

Regras:

- Priorizar alinhamento óptico.
- Ícones de categoria podem ser preenchidos.
- Ícones de ação e controles podem utilizar contorno.
- Ícones sem texto devem possuir nome acessível.
- Não obrigar uma única biblioteca de ícones.
- Nerd Fonts Symbols Only pode ser utilizado como recurso complementar e fallback.

---

# 5. Tipografia

## 5.1 Famílias tipográficas

Arquitetura recomendada:

| Uso | Fonte |
|---|---|
| Sans-serif principal | Inter |
| Serifada opcional | Source Serif 4 |
| Monoespaçada | JetBrains Mono |
| Símbolos especiais | Nerd Fonts Symbols Only |

Inter é a fonte principal.

Source Serif 4 é opcional para conteúdos editoriais, narrativos ou documentação.

JetBrains Mono deve ser utilizada em código e conteúdo técnico, não como fonte universal para números.

Inter pode utilizar numerais tabulares para métricas.

## 5.2 Pesos

- Regular: 400.
- Medium: 500.
- Semibold: 600.
- Bold: 700.

## 5.3 Escala tipográfica

| Token | Tamanho / linha | Peso |
|---|---|---|
| `display.lg` | 48 / 56 | 600 |
| `display.md` | 40 / 48 | 600 |
| `headline.lg` | 32 / 40 | 600 |
| `headline.md` | 28 / 36 | 600 |
| `headline.sm` | 24 / 32 | 600 |
| `title.lg` | 20 / 28 | 600 |
| `title.md` | 18 / 24 | 600 |
| `title.sm` | 16 / 24 | 500 |
| `body.lg` | 16 / 24 | 400 |
| `body.md` | 14 / 20 | 400 |
| `body.sm` | 12 / 16 | 400 |
| `label.lg` | 14 / 20 | 500 |
| `label.md` | 12 / 16 | 500 |
| `label.sm` | 11 / 16 | 500 |
| `body.md.paragraph` | 14 / 21 | 400 |
| `body.sm.paragraph` | 12 / 18 | 400 |

O texto padrão deve privilegiar 16 px.

14 px pode ser utilizado em contextos compactos e 12 px em informações auxiliares, com cautela.

**Parágrafo (2.0.6).** `body.md` e `body.sm` têm entrelinha de rótulo (1,43 e 1,33). Texto que pode quebrar linha usa as variantes de parágrafo, com 1,5: ajuda e mensagem de campo, descrição de item de lista, snackbar, corpo de diálogo em 14 px. Rótulos de uma linha continuam com 14/20 e 12/16.

**Menor texto (2.0.6).** 12 px só para metadado de uma linha. `label.sm` (11 px) fica restrito a selos e contadores que repetem uma informação dita em outro lugar; nunca em informação necessária, como eixo de gráfico ou dia da semana do calendário.

## 5.4 Legibilidade

- Display: line-height entre 1,15 e 1,20.
- Headline: 1,20 a 1,30.
- Title: 1,25 a 1,40.
- Body: 1,40 a 1,50.
- Label: 1,30 a 1,40.

Texto corrido deve buscar aproximadamente 45–90 caracteres por linha, com cerca de 66 como referência para leitura longa.

**Blocos de texto (2.0.6, WCAG 1.4.8, AAA).** Vale para parágrafos, não para rótulos de interface:

- Entrelinha de pelo menos 1,5 dentro do parágrafo (16/24, 14/21, 12/18, editorial 18/27).
- Espaço entre parágrafos de 1 em (16 px no corpo), o que dá 40 px de passo, acima de 1,5 × a entrelinha (36 px).
- No máximo 80 caracteres por linha (o limite da 2.0 é 66).
- Sem texto justificado.
- A 200%, sem rolagem horizontal (o layout cai para a classe de janela menor, 9.1).

**Telas densas (2.0.6).** A densidade muda espaços e alturas, nunca o tamanho do texto:

| Elemento | Compacta | Padrão | Confortável |
|---|---|---|---|
| Corpo de tabela | 16/24, linha de 36 px | 16/24, linha de 40 px | 16/24, linha de 44 px |
| Cabeçalho de tabela | `label.md` (12 px) | `label.lg` (14 px) | `label.lg` (14 px) |
| Item de lista de uma linha | 40 px | 48 px | 56 px |
| Item de lista de duas linhas | 56 px | 56 px | 56 px |

Texto de dados em tela densa usa `text.secondary` (8,5:1 no container), nunca `text.tertiary`; o terciário fica para placeholder e metadado sobre a base. Números em tabela e métrica com algarismos tabulares, alinhados à direita.

---

# 6. Movimento e animações

O sistema deve utilizar animações rápidas, discretas e funcionais.

Não utilizar animações grandes, efeitos exagerados ou movimentos permanentes meramente decorativos.

## 6.1 Princípios

- Hover: transição curta de cor e borda.
- Pressed: resposta visual imediata.
- Seleção: mudança discreta.
- Expansão: revelar conteúdo sem deslocamentos grandes.
- Navegação: curta e funcional.
- Loading: simples e informativo.
- Sucesso e erro: mudanças visuais claras, sem confetes ou explosões.

Evitar efeitos de mola, quique e elasticidade como comportamento padrão.

## 6.2 Durações de referência

| Token | Duração |
|---|---:|
| `motion.fast` | 120 ms |
| `motion.normal` | 160 ms |
| `motion.slow` | 220 ms |
| `motion.special` | 300 ms |

Respeitar `prefers-reduced-motion` na Web e as configurações equivalentes no Android.

**Revisão 2.0.1:**

- Curvas: `motion.easing` padrão `cubic-bezier(0.2, 0, 0, 1)`; entrada `cubic-bezier(0, 0, 0, 1)`; saída `cubic-bezier(0.3, 0, 1, 1)`.
- A saída é mais curta que a entrada (cerca de 75%): fechar deve parecer imediato.
- Hover e pressionado usam `motion.fast`; abrir menus e trocar abas, `motion.normal`; folhas e diálogos, `motion.slow`; resultado de partida, `motion.special`.
- Com movimento reduzido: sem deslocamento, escala ou paralaxe; só esmaecer, em até `motion.fast`. Indicadores de progresso continuam (são informação), mas sem pulsar.
- Nada pisca mais de 3 vezes por segundo (WCAG 2.3.1).

---

# 7. Estados dos componentes

Os componentes devem combinar estados sem apagar informações importantes.

## 7.1 Estados fundamentais

- Default.
- Hover.
- Pressed.
- Focus.
- Selected.
- Disabled.
- Error.
- Loading.
- Readonly, quando aplicável.

## 7.2 Prioridade de estados

1. Disabled bloqueia a interação.
2. Validation preserva sua semântica, como erro.
3. Application preserva seleção e readonly.
4. Interaction acrescenta hover, pressed e focus sem apagar os demais estados.

Exemplos:

- Error + Focus: borda de erro com anel de foco.
- Selected + Focus: seleção preservada com anel de foco.
- Disabled: não recebe hover, pressed ou focus.
- Readonly: diferente de disabled; pode receber foco e permitir leitura.

**Ordem de prioridade (2.0.1):** desabilitado > erro > foco > selecionado > pressionado > hover.

**Camadas, de baixo para cima (2.0.6).** Cada estado ocupa uma camada, e um estado nunca apaga o de outra camada:

1. Preenchimento do componente.
2. Seleção: container da família ou marca (✓, indicador).
3. Interação: hover 8%, pressionado 12%.
4. Borda: erro > ênfase (hover) > controle. O hover nunca troca a borda de erro.
5. Anel de foco, branco, 2 px.
6. Carregando: indicador por cima do conteúdo ou no lugar dele, com a largura mantida.
7. Desabilitado: neutraliza tudo abaixo, menos o valor e a marca de seleção, que ficam visíveis em neutro.

**Matriz de combinações (2.0.6).** O que aparece quando os dois estados valem ao mesmo tempo:

| | Hover | Pressionado | Foco | Selecionado | Erro | Carregando | Somente leitura |
|---|---|---|---|---|---|---|---|
| **Desabilitado** | Nada muda | Nada muda | Não recebe foco; se precisar explicar o motivo, usa `aria-disabled` e recebe | Película neutra; ✓ visível em cinza | Mensagem mantida em texto neutro; borda neutra | Não acontece: desabilitar cancela | Não combinam: escolher um |
| **Hover** | — | Pressionado vence | Camada de 8% + anel | Seleção + camada de 8% | Borda de erro fica; camada de 8% no fundo | Sem hover | Camada só em cartão ou linha clicável; campo não muda |
| **Pressionado** | | — | Camada de 12% + anel | Seleção + camada de 12% | Borda de erro fica | Não acontece | Não acontece |
| **Foco** | | | — | Seleção + anel | Borda de erro + anel | Anel fica no controle enquanto carrega; o foco não se perde | Anel; borda tracejada fica |
| **Selecionado** | | | | — | Seleção + borda e mensagem de erro (opção escolhida que ficou inválida) | Seleção nova aparece já, com indicador até confirmar; se falhar, volta e explica | Seleção visível, sem camada de interação |
| **Erro** | | | | | — | Validando: a borda de erro fica até o resultado; "Verificando…" troca a mensagem | Não combinam: somente leitura não valida |
| **Carregando** | | | | | | — | Pode: dado chegando num campo só de leitura (esqueleto no valor) |

Atributos que acompanham cada estado: desabilitado com `disabled` ou `aria-disabled="true"`; erro com `aria-invalid="true"` e `aria-describedby` apontando a mensagem; selecionado com `aria-selected`, `aria-pressed` ou `aria-checked`, conforme o papel; carregando com `aria-busy="true"` no contêiner e o texto numa região `role="status"`; somente leitura com `readonly` ou `aria-readonly="true"`.

Exemplos:

- **Salvar carregando, com foco.** Largura mantida, rótulo trocado pela roda, anel visível, clique repetido ignorado. Ao terminar, o foco continua no botão.
- **Opção escolhida que ficou inválida** (um horário que deixou de estar livre). A seleção continua, aparece a borda de erro e a mensagem diz "Esse horário não está mais livre".
- **Campo com erro que fica desabilitado** (um campo dependente quando outra opção é desmarcada). O erro deixa de valer: some a borda e a mensagem vira ajuda neutra, se ainda explicar algo.

Camadas de estado: `state.hover` é branco a 8% e `state.pressed` é branco a 12%. As ações preenchidas usam os valores explícitos de 7.4.

## 7.3 Matriz de estados

| Estado | Aparência e comportamento |
|---|---|
| Default | Estilo padrão do componente. |
| Hover | Alteração discreta de cor ou borda. |
| Pressed | Feedback visual imediato. |
| Focus | Anel de foco independente da família cromática. |
| Selected | Container tonal ou indicador persistente. |
| Disabled | Neutros, sem interação. |
| Error | Cor semântica de erro e mensagem contextual. |
| Loading | Indicador de processamento e bloqueio de ações repetidas. |
| Readonly | Conteúdo não editável, mas ainda legível e acessível. |

## 7.4 Hover e pressed das ações

Referências experimentais:

| Família | Hover | Pressed |
|---|---|---|
| Orange | `#E15A01` | `#D55202` |
| Teal | `#03A291` | `#059888` |
| Violet | `#805DC1` | `#7754B7` |
| Plum | `#A75395` | `#9D4A8C` |
| Emerald | `#0E8157` | `#00784F` |
| Fern | `#61794C` | `#587043` |
| Copper | `#A75C48` | `#9D533F` |
| Gold | `#A77D18` | `#9E7401` |
| Steel | `#5A738E` | `#516A85` |
| Graphite | `#67727D` | `#5E6974` |
| Wine | `#B94C65` | `#AF435C` |
| Abyssal | `#3976A3` | `#306D9A` |

Hover e pressionado mantêm a distância de luminosidade que cada família já tinha do repouso. Laranja, Verde-petróleo e Dourado foram recalculados em 2.0.6 a partir das cores novas.

---

# 8. Componentes

O catálogo é organizado por finalidade. Componentes podem possuir variantes sem exigir a criação de componentes independentes para cada caso.

## 8.1 Ações

### Button

Variantes:

- Primary: ação principal preenchida.
- Secondary: tonal preenchido como padrão; contornado como alternativa.
- Tertiary: sem preenchimento, com texto ou ícone de acento.
- Destructive: utiliza semântica de erro.

Anatomia:

- Container.
- Ícone inicial opcional.
- Rótulo.
- Ícone final opcional.

Estados: default, hover, pressed, focus, disabled e loading.

Loading deve preservar as dimensões e impedir cliques repetidos.

Ações destrutivas devem receber confirmação conforme risco e reversibilidade.

### Icon Button

- Mesmas hierarquias do Button.
- **Sem preenchimento (2.0.1):** setas de navegação (voltar, anterior, próximo), busca, notificações e similares ficam em `text.primary` (branco) em repouso. No hover, ganham a camada de estado e o ícone vai para o acento da família; ativo (`aria-pressed`) também fica no acento; desabilitado em 38%. A cor da família fica reservada para o que é ação principal ou está ativo, como no botão de ícone padrão do Material e no "ghost" do Carbon e do Radix. Setas dentro de linhas de lista seguem `text.secondary`.
- Escala visual de 32, 40 e 48 px.
- Nome acessível obrigatório.
- Tooltip em interfaces com mouse quando a função não for óbvia.
- Área interativa Android de pelo menos 48 dp.

### Floating Action Button

- Um FAB principal por tela quando fizer sentido.
- Variante padrão com ícone.
- Variante estendida com rótulo.
- Não encobrir conteúdo, controles ou navegação.
- Respeitar áreas seguras e teclado.

### Link

- Representa navegação, não ação.
- Sublinhado quando necessário para distinguir de texto comum.
- Foco visível e navegação por teclado.
- Identificar links externos quando relevante.

## 8.2 Seleção

### Checkbox

- Seleção múltipla.
- Estados desmarcado, marcado, indeterminado e disabled.
- Indeterminado utiliza traço.
- Texto associado pode ser clicável.

### Radio

- Seleção única.
- Não deve permitir desmarcar a opção novamente sem contexto específico.

### Switch

- Ativa ou desativa configurações imediatas e persistentes.
- Não substituir Radio ou Segmented Control.

### Chip

Variantes:

- Filter.
- Input.
- Suggestion.

Chips selecionáveis utilizam container tonal como padrão. Borda é opcional.

**Estilo do selecionado por tipo (decidido em 2.0.2).** Cada tipo marca o selecionado do seu jeito, e a marca (✓, bloco ou contorno) aparece sempre, para não depender só da cor (WCAG 1.4.1):

| Tipo | Selecionado |
|---|---|
| Chip | Fundo no container da família, texto do container, ✓ |
| Segmented Control | Só cinza: bloco em `surface.elevated` com sombra baixa, sobre o trilho `surface.container-high`. Sem cor da família, como na 1.3 |
| Seletor de opção em lista (tamanho do tabuleiro, opções de folha inferior) | Fundo neutro, ✓ no acento e título em 600, sem contorno (2.0.8; antes tinha contorno de 2 px no acento, que ficava sob o anel de foco) |
| Cartão de seleção e item de navegação | Fundo no container da família; o cartão de opção também ganha contorno de 2 px no acento |

### Segmented Control

- Alternância rápida entre poucas opções exclusivas.
- Idealmente de 2 a 5 opções.
- Não substituir navegação principal.

## 8.3 Entrada de dados

### Text Field

Anatomia:

- Label.
- Área de entrada.
- Placeholder opcional.
- Ícone opcional.
- Texto auxiliar.
- Validação.

Placeholder não substitui label.

Erros não devem apagar conteúdo digitado.

Readonly é diferente de disabled.

### Text Area

- Entrada multilinha.
- Altura inicial definida.
- Autoexpansão opcional.
- Limite e contador opcionais.

### Select

- Seleção única como padrão.
- Busca e agrupamento opcionais.
- Valor selecionado claramente visível.
- Apresentação adaptada à plataforma.
- Multiselect como variante específica.

### Slider

- Intervalo contínuo ou discreto.
- Valor atual visível.
- Min, max e step.
- Possibilidade de entrada numérica quando apropriado.
- Slider de intervalo como variante.

### Date Picker

- Localização brasileira.
- Formato DD/MM/AAAA.
- Segunda-feira como início da semana.
- Suporte a limites e datas indisponíveis.
- Horário de 24 horas.
- Cuidado com fusos horários.

## 8.4 Navegação

### Navigation Bar

Navegação global do produto.

### Sidebar

Navegação contextual, filtros, categorias e controles específicos da página.

### Tabs

Subseções de uma área, normalmente entre 2 e 5 opções.

### Pagination

- Números sempre em `text.primary`, inclusive o da página atual.
- A página atual muda só o fundo, para o container da família (como na 1.3), com `aria-current="page"`.
- Setas de anterior e próxima seguem o Icon Button sem preenchimento (8.1).

### Breadcrumb

Representa hierarquia e localização.

### Menu

Ações e opções adicionais.

Menus devem suportar teclado e Escape. Ações destrutivas devem ficar visualmente separadas quando necessário.

Item marcado (opção escolhida num menu de opções, 2.0.6): ✓ no fim do item, em acento, e o texto em 600, sem contorno. O contorno ficava nos mesmos pixels do anel de foco para dentro (3.5).

### Navigation Rail

Alternativa compacta à navegação lateral, especialmente em telas intermediárias.

## 8.5 Organização

### Card

O Card é flexível e possui quatro usos principais:

1. Informativo: superfície neutra (`surface.container`), sem contorno e sem sombra (2.0.6, critérios de 3.5), com descrição e ações.
2. Categoria: container tonal colorido, ícone de acento e título.
3. Seleção: opção selecionável com estado persistente. Selecionado com fundo no container da família e contorno de 2 px no acento.
4. Conteúdo: imagem, metadados, descrição e ações.

Cards de categoria são variantes do Card, não um componente separado obrigatório.

### List

- Itens verticais.
- Densidades.
- Ícone, imagem, título, descrição e ações.
- Separadores opcionais.
- Seleção tonal.
- Item de duas linhas (título e descrição) com pelo menos 56 px em qualquer densidade; a descrição usa `body.md.paragraph`.
- Virtualização ou paginação quando necessário.

### Accordion

- Modo exclusivo ou múltiplo.
- Indicador de expansão.
- Animação curta.
- Preservar estado quando apropriado.

### Divider

- Horizontal ou vertical.
- 1 px.
- Cor neutra.
- Margens contextuais.

### Section

- Título.
- Subtítulo opcional.
- Descrição opcional.
- Ações.
- Conteúdo.

Não exige fundo ou borda.

## 8.6 Sobreposições

### Dialog

- Janela modal com scrim.
- Superfície elevada.
- Borda e sombra.
- Uso informativo, confirmativo ou para formulários.
- Erro de campo dentro do diálogo (2.0.7): a mensagem vai numa faixa com `feedback.error.background`, ícone na cor de erro e texto em `text.primary`, com `body.sm.paragraph`. Sobre a superfície elevada, o vermelho como texto fica em 3,6:1, abaixo do AA; na faixa, o texto fica em 10,3:1 (AAA) e o ícone em 4:1. A borda de erro do campo continua (3,6:1, acima dos 3:1 pedidos para o limite do componente).
- Escape/voltar.
- Não fechar por clique fora quando houver risco de perda.

### Popover

- Conteúdo contextual próximo ao acionador.
- Adaptativo à posição disponível.
- Pode conter controles e listas.
- Fecha com clique fora, Escape ou conclusão.

### Tooltip

- Explicação breve.
- Exibido por hover ou foco.
- Atraso curto.
- Não depender de touch.
- Não conter informação essencial exclusiva.

### Snackbar

- Mensagem temporária não bloqueante.
- Superfície elevada, contorno translúcido e sombra alta (3.6); texto em `body.md.paragraph`.
- Pode oferecer desfazer.
- Tempo de leitura adequado.
- Dispensável.
- Evitar empilhamento excessivo.

### Bottom Sheet

- Painel inferior parcial ou quase em tela inteira.
- Pode ser arrastável quando apropriado.
- Fecha claramente.
- Respeita teclado e áreas seguras.
- Erro de campo: a mesma faixa de erro do diálogo.
- Em desktop pode equivaler a painel lateral ou popover.

## 8.7 Dados e feedback

### Table

- Cabeçalho distinto, em `label.lg` (14 px); `label.md` só na densidade compacta.
- Envólucro sem contorno: a superfície separa (3.5).
- Números alinhados à direita.
- Ordenação.
- Seleção opcional.
- Paginação ou carregamento incremental.
- Scroll horizontal em telas estreitas.
- Estados vazio, loading e erro.

### Chart

- Paletas próprias de visualização de dados.
- Partes encostadas (rosca, barra empilhada) seguem a ordem de cores e o separador de 10.6.
- Não reutilizar automaticamente cores de ação.
- Não depender apenas de cor para comunicar informação.

### Progress

- Linear.
- Circular.
- Indeterminado.
- Não simular progresso falso.

### Metric

- Valor.
- Rótulo.
- Unidade.
- Comparação ou tendência opcional.
- Numerais tabulares.

### Badge

- Semântico, categórico ou numérico.
- Texto curto.
- Não substituir botão.

### Alert

- Erro, aviso, sucesso ou informação.
- Mensagem contextual.
- Ícone.
- Ação opcional.
- Não depender apenas da cor.

### Empty State

- Inicial.
- Pesquisa sem resultados.
- Filtros sem resultados.
- Indisponibilidade.
- Conclusão.
- Sem contorno nem tracejado: espaço e ícone bastam (o tracejado é da área de soltar arquivo).

### Loading

- Spinner.
- Skeleton.
- Progress.

Não mostrar indicadores em operações instantâneas. Preservar conteúdo existente quando possível.

## 8.8 Componentes complementares

Prioridade alta:

- Search Field.
- Toolbar / App Bar.
- Pagination.
- Context Menu.

Prioridade média:

- Navigation Rail.
- Tree View.
- Keyboard Hint.
- Code Block.

Opcionais:

- Terminal.
- Split View.

Esses componentes devem ser implementados quando houver necessidade real nos produtos.

---

# 9. Padrões compostos

O Open Design também deve documentar padrões que combinam componentes.

Padrões definidos:

1. Formulário.
2. Search Results.
3. Settings Page.
4. Dashboard.
5. Confirmation Flow.
6. Master–Detail.
7. Empty State.
8. Error State.
9. Loading State.

Esses padrões não precisam ser componentes rígidos. Devem funcionar como orientações de composição.

## 9.1 Layout

Preferências estruturais:

- Desktop: navegação global na barra superior.
- Sidebar esquerda: filtros, navegação interna, categorias e controles contextuais.
- Área central: conteúdo principal.
- Navegação global no topo; contextual na lateral.

Em telas menores:

- Barra inferior para poucas seções principais.
- Menu compacto quando necessário.
- Sidebar transformada em painel recolhível ou Bottom Sheet.
- Controles contextuais em painéis adaptáveis.

A composição deve ser orientada pelo conteúdo, e não por breakpoints rígidos definidos antecipadamente.

**Classes de janela (2.0.1)**, as mesmas do Material 3 e do Android, para que Web e Compose decidam igual:

| Classe | Largura | Colunas | Margem | Navegação |
|---|---|---:|---:|---|
| Compacta | < 600 px | 4 | 16 px | Barra inferior |
| Média | 600–839 px | 8 | 24 px | Barra inferior ou trilho |
| Expandida | 840–1199 px | 12 | 24 px | Trilho ou lateral |
| Grande | 1200–1599 px | 12 | 32 px | Lateral fixa |
| Extra grande | ≥ 1600 px | 12 | 32 px, conteúdo limitado | Lateral fixa |

Espaço entre colunas: 16 px nas compactas e 24 px nas demais. Texto longo limitado a cerca de 66 caracteres por linha. Componentes reagem à largura do próprio contêiner (container queries) sempre que possível, e não à da janela.

**O que decide a estrutura (2.0.6).**

| Sinal | Como ler (Web / Android) | Para que serve |
|---|---|---|
| Largura da janela | Media query em px / `WindowSizeClass` | Navegação global, número de painéis |
| Largura do contêiner | Container query / `BoxWithConstraints` | Tudo o que é componente: cartão, formulário, tabela, gráfico |
| Altura da janela | `max-height: 479px` / altura compacta | Celular deitado: barras mais baixas, trilho em vez de barra inferior |
| Tipo de ponteiro | `(pointer: coarse)` e `(hover: none)` | Alvos, densidade padrão, nada que dependa de hover |
| Teclado físico | Primeira tecla recebida / `Configuration.keyboard` | Mostrar atalhos |
| Dobra (dobráveis) | Segmentos da viewport / `WindowLayoutInfo` | Dividir os painéis na dobra |
| Orientação | Não usar sozinha | A mesma orientação pode ser um celular ou um tablet; largura e altura já dizem o necessário |

O zoom muda a largura em px CSS: a 200%, um computador cai numa classe menor e o layout se adapta sozinho (WCAG 1.4.10).

**O que muda em cada classe (2.0.6).**

| | Compacta < 600 | Média 600–839 | Expandida 840–1199 | Grande 1200–1599 | Extra grande ≥ 1600 |
|---|---|---|---|---|---|
| Navegação global | Barra inferior (3 a 5 destinos) | Trilho | Trilho; lateral recolhível | Lateral fixa | Lateral fixa |
| Com altura < 480 | Trilho no lugar da barra inferior | Trilho | — | — | — |
| Barra superior | Título + até 2 ações; o resto em ⋮ | Título + até 3 ações | Busca visível no campo | Busca no campo | Busca no campo |
| Painéis (lista e detalhe) | 1: a lista abre o detalhe em outra tela | 1 (2 só se os dois tiverem ≥ 360 px) | 2: lista de 360 px + detalhe | 2 + painel de apoio (filtros) opcional | 3: navegação, lista e detalhe |
| Colunas | 4 | 8 | 12 | 12 | 12, conteúdo limitado a 1.200–1.400 px |
| Formulário | 1 coluna | 1 coluna | 1 coluna; 2 só para campos curtos relacionados (cidade e UF) | Igual | Igual |
| Tabela | Lista de cartões, ou rolagem horizontal com a 1ª coluna fixa | Tabela com rolagem | Tabela | Tabela | Tabela |
| Diálogo com formulário | Tela cheia | Centralizado, até 560 px | Centralizado | Centralizado | Centralizado |
| Menu com muitas opções | Folha inferior | Popover | Popover | Popover | Popover |
| Ação principal flutuante | Canto inferior direito, acima da barra | No topo do trilho | No trilho ou na barra superior | Na lateral ou na barra superior | Igual |
| Snackbar | Largura total − 16 px, acima da barra inferior | Até 560 px, centralizado | Inferior esquerdo, 344 a 672 px | Igual | Igual |
| Densidade padrão | Padrão (toque) | Padrão | Padrão; compacta se `pointer: fine` | Igual | Igual |
| Gráficos | Legenda embaixo, menos marcas no eixo, toque para ver o valor | Igual | Legenda ao lado (contêiner ≥ 360 px), hover mostra o valor | Igual | Igual |

Regras de transição:

- Trocar de classe nunca perde estado: item escolhido, rolagem e texto digitado ficam.
- Indo de 2 painéis para 1, o detalhe aberto vira a tela atual, e Voltar leva à lista.
- Girar o aparelho recalcula a classe uma vez, depois da rotação, sem salto intermediário.
- Nada some só porque a tela é pequena: vai para outra tela, folha ou menu, e continua alcançável.

## 9.2 Alinhamento

Centralizado:

- Páginas editoriais.
- Jogos.
- Composições visuais centrais.

À esquerda:

- Menus.
- Informações.
- Configurações.
- Formulários.
- Listas.
- Ferramentas.

A decisão depende da função da página.

---

# 10. Visualização de dados

As cores dos gráficos são independentes das cores de interface.

Quatro paletas estão aprovadas como propostas para documentação e validação.

## 10.1 Categórica

Para grupos sem ordem numérica.

Paleta de sete cores:

`#EE7733`
`#007DC5`
`#33BBEE`
`#EE3377`
`#DF3813`
`#009988`
`#BBBBBB`

Inspirada na paleta Paul Tol Vibrant.

## 10.2 Sequencial

Para intensidade, quantidade, frequência e densidade.

Sete amostras:

`#481D6F`
`#414487`
`#306A8E`
`#21918C`
`#32B67A`
`#86D549`
`#E5E419`

Inspirada em Viridis.

## 10.3 Divergente

Para valores abaixo e acima de uma referência central.

Sete amostras:

`#457ABA`
`#578CB8`
`#8FB9CF`
`#C4C9C5`
`#E5B477`
`#DF8051`
`#C0574E`

## 10.4 Térmica

Para progressão de frio a quente.

Sete amostras:

`#4178C2`
`#4D9AC6`
`#69B9B1`
`#A7C96B`
`#E6C35C`
`#E88A45`
`#D94F45`

## 10.5 Revisão para fundo escuro (2.0.1)

Todas as cores usadas como marca isolada (linha, barra, ponto) passam de 3:1 sobre `surface.container` (WCAG 1.4.11). Cinco cores foram clareadas mantendo o matiz: categórica 2 `#0077BB` → `#007DC5`, categórica 5 `#CC3311` → `#DF3813`, pontas da divergente (`#365F91` → `#457ABA`, `#BD4E45` → `#C0574E`) e o azul da térmica (`#3B6FB6` → `#4178C2`). Na sequencial, os passos 1 e 2 continuam escuros de propósito (são o "pouco" da escala). Só valem em áreas contíguas (mapa de calor) com legenda e valores, nunca como linha ou barra isolada. As paletas categórica (Paul Tol) e sequencial (Viridis) já foram desenhadas para daltonismo; mesmo assim, séries continuam com rótulo direto, forma ou tracejado além da cor.

## 10.6 Regras de visualização

- Categórica: grupos sem ordem.
- Sequencial: intensidade crescente.
- Divergente: valores em torno de referência significativa.
- Térmica: progressão frio-quente.

Regras adicionais:

- Não usar cor como único canal de informação.
- Gráficos de linhas devem utilizar marcadores ou estilos complementares.
- Heatmaps devem utilizar paleta sequencial ou divergente.
- Waterfall pode utilizar neutro, positivo e negativo quando houver semântica financeira ou direcional.

**Validação (2.0.6).** Feita com simulação de protanopia, deuteranopia e tritanopia (Machado, 2009) e distância em OKLab. As cores ficam; o que muda é como usá-las:

- Todas as cores categóricas passam de 3:1 sobre base, container e OLED. As séries 2 e 5 ficam no limite sobre o container (3,2:1): em marca pequena, prefira 3, 7 e 1.
- Em linhas e barras com legenda a paleta funciona: posição e rótulo ajudam. O risco está nas partes encostadas na ordem 1, 2, 3…: as séries 4 e 5 são quase iguais na tritanopia (distância 3,7).
- Trocar uma cor não resolve (testadas cinco substitutas para a 5). A ordem resolve.

**Partes encostadas: rosca, pizza e barra empilhada.**

| Partes | Sem "Outros" | Com "Outros" (cinza, no fim) | Menor distância entre vizinhas |
|---|---|---|---|
| 2 | 1, 2 | — | 23 |
| 3 | 1, 2, 3 | 2, 5, 7 | 17 / 22 |
| 4 | 1, 2, 5, 3 | 2, 3, 5, 7 | 23 / 17 |
| 5 | 1, 2, 5, 6, 3 | 2, 1, 3, 5, 7 | 14 / 22 |
| 6 | 1, 2, 4, 3, 5, 6 | 1, 2, 5, 3, 4, 7 | 10 / 15 |

A distância vale para os quatro tipos de visão e conta o fechamento do círculo na rosca. Na ordem 1, 2, 3…, com 5 partes, ela cai para 3,7. A tabela também está em `v2/tokens-2.0.json` (`chartAdjacentOrder`).

- Até 5 partes. O resto vira "Outros", em cinza (categórica 7), sempre por último.
- A maior parte primeiro; na barra empilhada, a mesma ordem de partes e de cores em todas as barras.
- Separador de 2 px na cor do fundo entre partes: duas cores parecidas encostadas viram uma.
- Valor e % na legenda, ou no próprio pedaço quando ele tiver mais de 8% do total.
- Pedaço selecionado: afastado 4 px ou com contorno branco de 2 px, sem trocar a cor.
- Rosca de preferência à pizza, com o total no centro.

**Marcas pequenas e gráficos densos.**

- Linha com pelo menos 2 px; ponto com pelo menos 6 px. Abaixo disso, matizes próximas viram "uma linha colorida".
- Mais de 5 séries: a cor deixa de ser a pista principal; use rótulo direto, forma do marcador ou tracejado. Mais de 7: agrupar em "Outros" ou usar um gráfico por série.
- Mapa de calor: o passo 1 da sequencial tem só 1,42:1 contra a base e parece vazio. Use-o só para zero; "sem dado" é célula vazia com contorno de 1 px, nunca uma cor da escala.
- Divergente: os extremos ficam a distância 24 a 31 do centro nos quatro tipos de visão; o par mais próximo (meios-tons na protanopia, 12,6) é aceitável.
- Texto de eixo e legenda com 12 px no mínimo.
- Em contêiner estreito (< 360 px), a legenda vai para baixo do gráfico e os rótulos ficam em linha própria (9.1).

---

# 11. Acessibilidade

O Open Design adota WCAG 2.2 nível AA como referência geral.

## 11.1 Contraste

Referências:

- Texto comum: pelo menos 4,5:1.
- Texto grande: pelo menos 3:1.
- Elementos gráficos e componentes relevantes: pelo menos 3:1 quando aplicável.
- Estados de foco devem ser perceptíveis.
- Não usar apenas cor para comunicar estados.

O AAA é usado como referência onde não muda a identidade (análise de dezembro de 2026, `docs/analise-aaa-2.0.md`): foco (2.4.13), leitura de blocos de texto (1.4.8), foco não coberto (2.4.12) e alvos de 44 px. As cores de ação ficam no AA, com Laranja, Verde-petróleo e Dourado como exceções declaradas (2.3).


## 11.2 Alvos interativos

- WCAG 2.2 AA: 24 × 24 CSS px, observadas as exceções da norma.
- WCAG Enhanced: 44 × 44 CSS px.
- Android: referência de pelo menos 48 × 48 dp.

A dimensão visual do ícone ou botão pode ser menor que a área interativa.

## 11.3 Teclado

- Navegação por teclado.
- Foco visível.
- Ordem de foco lógica.
- Menus e diálogos operáveis por teclado.
- Escape para fechar elementos apropriados.
- Foco devolvido ao acionador após fechar uma sobreposição.

## 11.4 Leitores de tela

- Labels acessíveis.
- Nomes acessíveis para ícones sem texto.
- Estados selecionados e desabilitados anunciados.
- Mensagens de erro e sucesso identificáveis.
- Estrutura semântica adequada.

## 11.5 Movimento

- Respeitar preferência por movimento reduzido.
- Não depender de animação para transmitir informação.
- Evitar flashes e movimentos desnecessários.

## 11.6 Ampliação e responsividade

- Conteúdo deve continuar acessível com ampliação.
- Não cortar informações essenciais.
- Evitar dependência de larguras fixas.
- Preservar reflow e leitura em telas estreitas.

## 11.7 Daltonismo

- Não depender exclusivamente de vermelho/verde.
- Combinar cores com ícones, texto, padrões ou formas.
- Validar as paletas de dados com simulações de deficiência de visão cromática.

---

# 12. Localização e comunicação

## 12.1 Idioma

A interface padrão deve utilizar português brasileiro (`pt-BR`).

Identificadores internos permanecem em inglês.

Todo texto apresentado ao usuário deve estar em português:

- Nomes de opções.
- Configurações.
- Mensagens.
- Descrições.
- Tooltips.
- Instruções.
- Estados.
- Rótulos.
- Conteúdo de ajuda.

## 12.2 Convenções regionais

- Data: `10/12/2026`.
- Horário: `14:30`.
- Números: `1.234,56`.
- Moeda: `R$ 1.234,56`.
- Percentual: `12,5%`.
- Segunda-feira como início da semana, salvo contexto específico.
- Unidades conforme convenções brasileiras e SI.

Utilizar APIs de localização, como `Intl` na Web e recursos equivalentes no Android.

Fusos horários devem considerar o local do evento ou do usuário, não simplesmente o servidor.

## 12.3 Tom de voz

O Open Design define padrões de clareza, nomenclatura e estrutura, mas não impõe um tom único a todos os produtos.

| Tipo de produto | Tom |
|---|---|
| Jogos e entretenimento | Leve, amigável e descontraído |
| Ferramentas técnicas | Direto, preciso e objetivo |
| Utilitários | Claro, curto e funcional |
| Editorial | Personalidade própria |

Verbos de ação podem seguir padrões como Salvar, Cancelar, Excluir, Editar e Continuar.

Mensagens de erro e sucesso devem explicar o ocorrido e, quando possível, apresentar uma ação útil.

---

# 13. Personalização e temas

O usuário poderá selecionar a família cromática de identidade.

A escolha altera os tokens de identidade, mas não deve modificar:

- Cores semânticas.
- Neutros.
- Contraste de texto.
- Regras de acessibilidade.
- Estrutura dos componentes.

O Dark Theme é o tema oficial da especificação atual.

A arquitetura deve permitir que outros temas sejam mapeados futuramente sem exigir alterações nos componentes.

O modo claro existente não deve ser removido, mas está fora do escopo ativo de evolução.

Há uma opção OLED: só `surface.base` vira preto absoluto (3.2).

---

# 14. Diretrizes de implementação

## 14.1 Separação de responsabilidades

A implementação deve manter separação entre:

1. Tokens primitivos.
2. Tokens semânticos.
3. Temas.
4. Componentes.
5. Padrões compostos.
6. Aplicações específicas.

Componentes não devem conter cópias independentes de cores e dimensões que já pertençam ao sistema de tokens.

## 14.2 Multiplataforma

O comportamento e a identidade devem ser coerentes entre Web e Android.

Entretanto, não é necessário forçar interfaces visualmente idênticas.

A adaptação deve respeitar:

- Convenções da plataforma.
- Navegação.
- Áreas de toque.
- Teclado.
- Leitores de tela.
- Áreas seguras.
- Dimensões e densidade.

## 14.3 Não alterar a identidade sem validação

Mudanças globais devem ser feitas centralizadamente e avaliadas nos projetos consumidores.

Não introduzir novos tokens ou variantes apenas por conveniência de implementação sem verificar se eles representam uma necessidade real.

---

# 15. Plano de implementação e validação

A especificação conceitual está consolidada o suficiente para iniciar a implementação em etapas.

A ordem recomendada é:

## Etapa 1 — Fundamentos e tokens

- Organizar tokens primitivos.
- Organizar tokens semânticos.
- Implementar superfícies neutras.
- Implementar famílias cromáticas.
- Implementar cores semânticas.
- Definir tokens de texto, bordas e divisores.
- Definir mapeamento do Dark Theme.

## Etapa 2 — Tipografia e geometria

- Fontes.
- Pesos.
- Escala tipográfica.
- Espaçamento.
- Raios.
- Dimensões.
- Densidades.
- Ícones.

## Etapa 3 — Estados e comportamento

- Hover.
- Pressed.
- Focus.
- Selected.
- Disabled.
- Error.
- Loading.
- Readonly.
- Movimento e animações.

## Etapa 4 — Componentes fundamentais

- Buttons.
- Inputs.
- Seleção.
- Navegação.
- Cards.
- Lists.
- Overlays.
- Feedback.

## Etapa 5 — Componentes complementares

- Search Field.
- Toolbar.
- Pagination.
- Context Menu.
- Navigation Rail.
- Tree View.
- Keyboard Hint.
- Code Block.

## Etapa 6 — Padrões compostos

- Formulários.
- Pesquisa.
- Configurações.
- Dashboards.
- Confirmações.
- Master–Detail.
- Estados de carregamento, erro e vazio.

## Etapa 7 — Validação visual e funcional

- Contraste.
- Legibilidade.
- Escala tipográfica.
- Cores em superfícies reais.
- Estados combinados.
- Áreas de toque.
- Densidades.
- Paletas de gráficos.
- Animações.
- Consistência Web/Android.
- Layouts estreitos e amplos.

## Etapa 8 — Documentação final

- Consolidar tokens implementados.
- Registrar exceções.
- Documentar variantes.
- Documentar exemplos.
- Registrar decisões e limitações.
- Atualizar a versão do sistema.

---

# 16. Pendências conhecidas

Situação depois da revisão 2.0.6 (a revisão geral, com o que ainda falta, está em `docs/revisao-2.0.md`):

| Item | Situação | Onde |
|---|---|---|
| Estilo do selecionado | Resolvido em 2.0.2: um estilo por tipo | 8.2 |
| Containers das famílias | Revisados em 2.0.2: mais claros e suaves | 2.5 |
| Texto desabilitado | Resolvido: 38% + película de 12% + sem cor | 3.4 |
| Bordas e divisores | Resolvido: escala nova com `border.control` de 3:1 | 3.5 |
| Bordas Wine e Abyssal | Resolvido | 2.5 |
| Contraste geral | Recalculado (tabelas 3.4 e 3.5) | 3.4, 3.5 |
| Paletas de gráficos | Aprovadas; revisadas para fundo escuro | 10.5 |
| Tipografia | Aprovada | 5 |
| Densidades | Regras de toque definidas | 4.5 |
| Estados combinados | Ordem e aparência definidas | 7.2 |
| Movimento | Curvas, saída e movimento reduzido definidos | 6.2 |
| Scrim | 56% | 3.3 |
| Breakpoints e grades | Classes de janela definidas | 9.1 |
| Light Theme | Fora do escopo ativo | — |
| OLED | Escala própria (2.0.6); validar em aparelho com brilho baixo | 3.2 |
| Regras de produto e usabilidade | Criadas em 2.0.4; conflitos em aberto | 21.9 |
| Componentes para apps | Alta em 2.0.5; quatro da média em 2.0.6; o resto fica para cada projeto | 22.3, 22.4 |
| Análise AAA | Aplicada em 2.0.6 e 2.0.7; botões ficam em 14 px/600 (AA) e erro em diálogo e folha vai numa faixa | `docs/analise-aaa-2.0.md` |
| Seletor de opção em lista com foco | Resolvido em 2.0.8: só o ✓, sem contorno | 8.2 |

Para validar no uso real: superfícies e sombras em telas de celular com brilho baixo; o anel de foco no Android (onde a navegação por teclado é rara, mas existe com teclado físico e acessibilidade).

---

# 17. Referências técnicas

Estas referências servem como fundamentos e fontes de consulta. Não significam que o Open Design deva copiar integralmente qualquer sistema.

## Design Systems

- IBM Carbon — Color: https://www.carbondesignsystem.com/building-blocks/foundations/color/overview
- IBM Carbon — Themes: https://carbondesignsystem.com/elements/color/overview/
- Radix Colors — Understanding the Scale: https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale
- Radix Colors — Palette Composition: https://www.radix-ui.com/colors/docs/palette-composition/overview
- Material Design 3 — Compose: https://developer.android.com/develop/ui/compose/designsystems/material3
- Fluent 2 — Color: https://fluent2.microsoft.design/color/
- Fluent 2 — Color Tokens: https://fluent2.microsoft.design/color-tokens
- Apple Human Interface Guidelines — Color: https://developer.apple.com/design/human-interface-guidelines/color

## Acessibilidade

- WCAG 2.2: https://www.w3.org/TR/WCAG22/
- WCAG — Understanding Contrast Minimum: https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum
- WCAG — Understanding Non-text Contrast: https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast

## Cores e visualização de dados

- W3C CSS Color: https://www.w3.org/TR/css-color-4/
- Vega Color Schemes: https://vega.github.io/vega/docs/schemes/
- Paul Tol Palettes: https://cran.r-project.org/web/packages/khroma/vignettes/tol.html

---

# 18. Diretriz final

O Open Design deve ser tratado como um sistema compartilhado, não como uma coleção de estilos isolados.

A implementação deve preservar as decisões aprovadas, validar as pendências e evitar mudanças arbitrárias.

A prioridade é construir uma base sólida de tokens, superfícies, cores, tipografia, estados e componentes. Depois, os produtos podem utilizar essa base de maneiras diferentes, mantendo a identidade comum.

**Regra principal:** consistência no sistema, flexibilidade nos produtos e clareza para o usuário.

---

# 19. Registro de mudanças

## 2.0.8 (dezembro de 2026): seletor de opção só com ✓

- **Seletor de opção em lista** (8.2): a opção escolhida mostra só o ✓ em acento, com o título em 600, como o item de menu marcado. O contorno de 2 px no acento saiu: ficava nos mesmos pixels do anel de foco para dentro, e a troca de acento para branco não chegava a 3:1 (WCAG 2.4.13).

## 2.0.7 (dezembro de 2026): decisões das amostras

- **Rótulo dos botões preenchidos** (2.3): continua em 14 px, peso 600. O de 19 px/700 ficou grande demais. Nenhum outro tamanho de fonte muda. O branco sobre a cor de ação fica no AA, com Laranja, Verde-petróleo e Dourado como exceção.
- **Erro em diálogo e folha inferior** (8.6): a mensagem vai numa faixa com o fundo de erro, ícone vermelho e texto branco, em `tema-2.0.css`. Antes, o vermelho sobre a superfície elevada ficava em 3,6:1.
- **Site:** o capítulo "Propostas em aberto" saiu. A faixa de erro aparece num diálogo de exemplo em Sobreposições.

## 2.0.6 (dezembro de 2026): análise AAA aplicada

A análise completa, com números e opções, está em `docs/analise-aaa-2.0.md`.

- **Cores de ação** (2.3 e 7.4): Laranja `#E85D02`, Verde-petróleo `#01A796` e Dourado `#AC821F`, escurecidos o mínimo para o branco passar de 3:1; hover e pressionado recalculados. As três continuam exceções ao AAA.
- **Foco** (3.5): confirmado. Os dois anéis passam no AAA (2.4.13); o texto que dizia o contrário do anel para dentro foi corrigido. Regra de `scroll-padding` para o foco nunca ficar coberto (2.4.12).
- **Item de menu marcado** (8.4): só o ✓ em acento, sem contorno, que ficava sob o anel de foco.
- **Contornos** (3.5): critérios de quando contornar. Cartão informativo, métrica, tabela, capa de mídia, bloco de código, região e caixa de leitura deixaram de ter contorno; cartão e métrica, também a sombra; estado vazio sem tracejado.
- **O que flutua** (3.5 e 3.6): contorno de 12% (era 8%); snackbar com sombra alta.
- **OLED** (3.2): escala própria, `#000000`, `#151515`, `#1F1F1F`, `#2E2E2E`, com contorno do que flutua a 16%.
- **Leitura** (5.3 e 5.4): variantes de parágrafo 14/21 e 12/18 (ajuda, mensagem, descrição de lista, snackbar); espaço de 1 em entre parágrafos; cabeçalho de tabela em 14 px (12 px só na compacta); item de duas linhas com 56 px; dia da semana do calendário e texto de gráfico em 12 px, no secundário.
- **Estados** (7.2): ordem das camadas e matriz completa de combinações, com atributos e exemplos.
- **Layout** (9.1): o que decide a estrutura (largura, altura, ponteiro, dobra; orientação não decide sozinha) e o que muda em cada classe de janela.
- **Gráficos** (10.6): paletas validadas para daltonismo; ordem de cores para partes encostadas, separador de 2 px, até 5 partes, mínimos de 2 px para linha e 6 px para ponto. A rosca do site segue a regra, e há um exemplo de barra empilhada; os dois se adaptam à largura do cartão.
- **Componentes** (22.3 e 22.4): salvamento automático, backup, copiar e compartilhar, e primeira utilização. Os outros itens de prioridade média e baixa ficam para cada projeto.
- **Rotas** (22.2.10): a navegação curva a curva fica fora do sistema.
- **Nomes:** "Dourado" no lugar de "Gold" em tudo o que aparece ao usuário; o identificador continua `gold`.
- **Em decisão, com amostra no site** (capítulo "Propostas em aberto"): rótulo dos botões preenchidos em 19 px/700 e erro sobre superfície elevada (3,6:1 hoje).


## 2.0.5 (dezembro de 2026): componentes para apps e site em um arquivo

- **Seção 22 nova.** Componentes reutilizáveis entre apps, levantados a partir dos apps que existem (Minijogos, Ferramentas, Assistente de Tabuleiro) e dos prováveis (apoio ao trabalho, rotas, finanças, painel de monitoramento). Os 12 de prioridade alta estão implementados em `v2/componentes-2.0.css`:
  - número com unidade;
  - quantidade com − e +;
  - data e hora;
  - foto, arquivo e câmera;
  - filtros e ordenação;
  - lista com ações;
  - assistente passo a passo;
  - permissão explicada;
  - sem internet e sincronização;
  - mapa e rota;
  - gráficos comuns;
  - métricas com tendência.

  Os de prioridade média e baixa estão em 22.3 e 22.4, à espera de decisão.
- **Site de amostra (só na 2.0):**
  - Capítulo "Componentes para apps", com exemplo funcionando e todos os estados de cada componente.
  - Quinto app no celular, Rotas: mapa, paradas reordenáveis e otimização com Desfazer.
- **Ajustes no site (2.0):**
  - O cartão de categoria mostra hover e toque de verdade. O fundo da 2.0 apagava a camada de estado; corrigido em `tema-2.0.css`.
  - A partida em andamento do Minijogos saiu do bloco separado e foi para "Jogados por último", com selo ▶ e "Continuar".
  - "Conhecimento e memória" não é mais cortado.
- **U14 ajustada:** rótulo fixo do app (categoria, botão, aba) não leva reticências. Quebra em até 3 linhas, com hífen, e o cartão cresce. Reticências só para conteúdo variável, como títulos e nomes de arquivo.
- **Site em um único arquivo:** `site/open-design-site.html`, gerado por `scripts/gerar-site-unico.py`. Abre com dois cliques, sem servidor e sem internet, com fontes, ícones, CSS e JavaScript embutidos. O lado a lado passou a sincronizar por `postMessage`, para funcionar também em `file://`.

## 2.0.4 (dezembro de 2026): princípios de produto e usabilidade

- **Seção 21 nova.** Regras de design de produto: gerais (U1 a U32: estado e controle, layout, interação, acessibilidade além do contraste e padrões enganosos proibidos) e por tipo de produto (jogos, ferramentas, painéis, editorial, dinheiro e dados pessoais, documentação). Cada regra tem o que fazer, o que não fazer, o motivo, a fonte e como verificar.
- **Conflitos com decisões existentes** listados em 21.9, sem alterar as decisões.
- **Site de amostra (só na 2.0):** as regras foram aplicadas nos componentes, nos padrões e nos quatro apps simulados, com um selo do código da regra em cada mudança.

## 2.0.3 (dezembro de 2026)

- Container do Orange volta ao da 1.3 (`#823B15`); o valor da 2.0.2 (`#7A4830`) ficava marrom/bege.
- O texto branco sobre Orange, Teal e Gold é decisão aceita; o aviso de exceção saiu do documento e do site.
- Base OLED confirmada como opção.
- A revisar: a linha cinza que atravessa o painel do exemplo de dashboard (ver `docs/revisao-2.0.md`).
- Revisão geral registrada em `docs/revisao-2.0.md` (nada aplicado ainda).

## 2.0.2 (dezembro de 2026): containers, seleção e paginação

- **Containers das famílias refeitos** (2.5). Ficaram mais claros e suaves: L* 31 a 37 em vez de 14 a 20, croma de 20 a 30 em vez de até 62, texto do container em L* 91. A base é a lógica de tons dos containers do Material 3 no escuro (container no tom 30, texto no tom 90), com o tom um pouco mais alto. Orange, Teal, Copper, Gold e Wine ficaram mais claros que as demais; Steel ficou mais claro e mais cinza para se separar do Abyssal. O cartão de categoria Cartas (Copper) deixou de ser vermelho forte. Isso muda junto o botão secundário, os chips e os cartões de seleção.
- **Opção OLED** (3.2). `data-superficie="oled"` deixa `surface.base` em `#000000`. As superfícies neutras não mudam por enquanto.
- **Controles de seleção com um estilo por tipo** (8.2). Chip e cartão de seleção com fundo colorido; segmentado só com cinza (bloco elevado, como na 1.3); seletor de opção em lista com contorno no acento (como na 1.3). Sai a variante global `data-selecao`.
- **Paginação** (8.4). Números sempre brancos; só o fundo da página atual muda de cor.
- **Sem mudança:** listas, cor das barras e o resto da 2.0.1.

**Tokens alterados:** `primitive.color.*.container` e `primitive.color.*.on-container` das 12 famílias. **Atributo novo:** `data-superficie="oled"`. **Removido:** `data-selecao`.

## 2.0.1 (dezembro de 2026): decisões da avaliação

**Renumeração.** "Open Design 1.0" passou a se chamar Open Design 2.0. A versão anterior em uso é a 1.3.

**Decidido na avaliação (fica como na 2.0):**

- Famílias de cor novas.
- Texto branco sobre Orange, Teal e Gold: exceção de contraste aceita, deixa de ser pendência (2.3).
- Bordas de Wine e Abyssal: resolvidas.
- Tipografia, espaçamentos, raios, cores semânticas, bordas, ícones e paletas de gráficos.
- Botão secundário no container da família; Icon Button e elementos flutuantes.
- Hover e selecionado.
- List, Dialog, Bottom Sheet, Snackbar e Tooltip.
- Cards: os novos ficam. O informativo volta ao da 1.3 (contorno de 1 px e sombra baixa); o de seleção fica o novo (8.5).
- Sem superfície própria para código (3.2).

**Em aberto naquele momento:** estilo do selecionado, com fundo ou só borda (8.2). Foi resolvido em 2.0.2.

**Revisado depois de pesquisa:**

- Foco refeito: anel branco de 2 px, afastado 2 px; para dentro em listas (3.5).
- Texto desabilitado: combinação de 38% de conteúdo, película de 12% e nenhuma cor (3.4).
- Sombras em duas camadas com opacidade de tema escuro, mais um fio de luz (3.6).
- Superfícies mais claras (`#181818`, `#2A2A2A`, `#404040`), com o papel novo `surface.container-high` (`#343434`), os apelidos `surface.bar` e `surface.panel`, e barras com fundo próprio (3.2).
- Bordas: escala nova e o papel `border.control`, de 3:1 (3.5).
- Setas e botões de ícone sem preenchimento: brancos, com acento no hover (8.1).
- Scrim de 56% (3.3).
- Estados combinados (7.2), movimento (6.2), densidades e toque (4.5), classes de janela (9.1).
- Paletas de gráficos ajustadas para 3:1 sobre o container (10.5).

**Tokens novos:** `surface.container-high`, `surface.bar`, `surface.panel`, `surface.disabled`, `border.control`, `border.disabled`, `border.overlay`, `focus.ring.offset`, `focus.ring.offset.inset`, `shadow.highlight`, `state.hover`, `state.pressed`, `motion.easing.enter`, `motion.easing.exit`, `breakpoint.*`.

**Tokens removidos:** `border.focus.inner` (a separação preta do foco).

## 2.0 (antes chamada 1.0)

Primeira versão da especificação: Dark Theme neutro, 12 famílias, tokens em inglês, Inter e Source Serif 4, densidades, estados e componentes.

---

# 20. Notas de pesquisa (revisão 2.0.1)

**Foco.**
- A WCAG 2.2 tem dois critérios novos. O 2.4.11 (AA) pede que o foco não fique coberto. O 2.4.13 (AAA) pede um indicador com área de pelo menos um contorno de 2 px em volta do componente e 3:1 entre o estado focado e o não focado. Anéis para dentro precisam ser mais grossos para ter a mesma área.
- Sistemas de referência: o Carbon usa 2 px branco no escuro; o Fluent 2, um traço externo de 2 px com um interno de 1 px; o Atlassian, 2 px afastado 2 px; o Radix, anel de 2 px; o Material 3, 3 dp afastado 2 dp; a Apple, um halo na cor de destaque do sistema.
- Conclusão: com 2 px afastados sobre fundo escuro, branco puro dá o maior contraste possível e dispensa a separação preta.

**Desabilitado.**
- O Material 3 usa 38% do texto para o conteúdo e 12% para o fundo do controle.
- O Carbon e o Fluent também usam um tom neutro bem abaixo do texto terciário.
- A WCAG isenta componentes inativos de contraste.
- Boas práticas (Carbon, padrão "disabled states"): explicar o motivo e evitar desabilitar quando der para validar ao usar.

**Sombras.**
- O Fluent 2 constrói sombras com duas camadas (ambiente e chave) e usa opacidades maiores no tema escuro.
- O Material 3 trocou a elevação por sobreposição de cor por tons de superfície, e mantém a sombra só para o que flutua.
- Conclusão: no escuro, a separação vem principalmente da superfície mais clara e do contorno; a sombra completa.

**Superfícies.**
- O Material 2 recomendava `#121212`.
- O Material 3 escuro usa tons de superfície em L* 6, 12, 17, 22 e 24, com cinco papéis de container (lowest, low, container, high, highest).
- O Carbon usa camadas (`layer-01` a `03`) que sobem um degrau a cada aninhamento.
- A Apple separa o fundo base do fundo "elevado" no escuro.
- Princípios comuns:
  - evitar o preto puro em áreas grandes;
  - subir a luminosidade com a elevação;
  - manter degraus perceptíveis (cerca de 4 a 10 de L*);
  - não tingir o cinza quando a identidade é colorida.
- A 2.0 usa quatro papéis, e não cinco como o Material, porque só precisa de um nível de aninhamento dentro do container.

**Bordas.** A WCAG 1.4.11 pede 3:1 para os limites que identificam um controle. Material (outline) e Carbon (borda inferior do campo) usam cinzas médios fortes.

**Containers tonais (2.0.2).**
- O Material 3 gera, para cada cor, uma paleta de tons (0 a 100, o tom é a luminosidade L*). No tema escuro, o container usa o tom 30 e o texto dele o tom 90. É o padrão de container tonal escuro mais difundido, e foi a base dos valores novos.
- O Radix tem 12 passos por cor. Os passos 3 a 5 são fundos de componente e os 11 e 12 são texto, mas no escuro os passos de fundo são muito escuros (parecidos com os containers antigos). Por isso o Radix serviu como contraponto, não como base.
- Na 2.0.2 os valores foram calculados em CIELAB: matiz igual ao da ação, luminosidade e croma escolhidos por família, e o contraste com o texto do container conferido.

**Gráficos.** O contraste das 28 cores das quatro paletas foi medido contra `#181818` e `#2A2A2A`; cinco ficavam abaixo de 3:1 no container.

Fontes consultadas:
- W3C, Understanding SC 2.4.13 Focus Appearance (w3.org/WAI/WCAG22/Understanding/focus-appearance).
- W3C, Understanding SC 2.4.11 e 1.4.11.
- Fluent 2, Elevation e Color tokens (fluent2.microsoft.design).
- Carbon, Color tokens e Disabled states (carbondesignsystem.com).
- Material Design: esquema escuro com container no tom 30 e texto no tom 90 (FlexColorScheme, que replica os tons do Flutter; codelab de temas do Compose).
- Radix Colors, Understanding the scale (radix-ui.com/colors).
- Material Design, tone-based surface color (material.io/blog/tone-based-surface-color-m3) e Dark theme (m2.material.io).
- Sara Soueidan, A guide to designing accessible, WCAG-conformant focus indicators.

---

# 21. Princípios de produto e usabilidade

Incluída na revisão 2.0.4. As seções 1 a 13 dizem como o sistema **parece**. Esta diz como um app ou site feito com ele deve **funcionar** para ser fácil e agradável de usar. As regras vêm de pesquisa e de guias consolidados (fontes em 21.11), adaptadas aos produtos do Open Design.

## 21.1 Como usar estas regras

- Cada regra tem um código: **U** para as gerais, que valem para tudo, e uma letra por tipo de produto: **J** (jogos), **F** (ferramentas), **P** (painéis), **E** (editorial), **D** (dinheiro e dados pessoais) e **T** (documentação técnica).
- Cada regra traz o que fazer, o que não fazer, o motivo, a fonte e **como verificar**. A verificação é um teste que dá para fazer olhando a tela ou o código, sem opinião.
- Um produto segue as regras gerais mais as do seu tipo. Um app pode ter mais de um tipo; por exemplo, o Minijogos é jogo, mas a tela de configurações segue as regras gerais.
- Quando uma regra contradiz uma decisão já tomada, a decisão vale até ser revista. Os conflitos conhecidos estão em 21.9.
- Os números (100 ms, 48 dp, 3 a 5 destinos…) vêm das fontes ou são valores do Open Design; quando são nossos, a regra diz.

## 21.2 Base: heurísticas, leis e Gestalt

As regras gerais de 21.3 a 21.6 aplicam estas ideias. O resumo serve para justificar decisões novas que as regras não cobrem.

| Princípio | Ideia | Onde aparece |
|---|---|---|
| 10 heurísticas de Nielsen | Estado visível, linguagem do usuário, controle e liberdade, consistência, prevenção de erros, reconhecer em vez de lembrar, eficiência, minimalismo, recuperação de erros, ajuda | U1 a U11 |
| Lei de Fitts | Quanto maior e mais perto o alvo, mais rápido e certeiro o toque | U15, U18 |
| Lei de Hick | Mais opções, decisão mais lenta | U2, U9, U17 |
| Lei de Jakob | As pessoas esperam que o seu app funcione como os outros que já usam | U5, U24 |
| Lei de Miller | A memória de curto prazo é limitada; agrupe em blocos. Não é regra de "no máximo 7 itens" | U13, U23 |
| Lei de Tesler | Toda tarefa tem uma complexidade que não some; o produto deve absorvê-la, não o usuário | U6, U7 |
| Limiar de Doherty | Resposta abaixo de cerca de 400 ms mantém o ritmo de trabalho | U1, U19 |
| Tempos de resposta (Nielsen) | 0,1 s parece imediato; 1 s mantém o raciocínio; 10 s é o limite da atenção | U1, U20 |
| Gestalt: proximidade, semelhança, região comum | O que está perto, parece igual ou divide uma moldura é lido como grupo | U13, U14 |

## 21.3 Regras gerais: estado, controle e linguagem

**U1. Mostre o que está acontecendo.**
- Fazer: toda ação muda algo na tela em até 100 ms (estado pressionado, valor novo, item movido). Se o resultado demora mais de 1 s, mostre um indicador; acima de 10 s, mostre o progresso e uma forma de cancelar (U20).
- Não fazer: ação sem resposta visível; botão que só muda depois que o servidor responde.
- Por quê: abaixo de 0,1 s a pessoa sente que causou o efeito; acima de 1 s ela começa a esperar e a duvidar se tocou.
- Fonte: heurística 1 de Nielsen; tempos de resposta (NN/g); limiar de Doherty.
- Verificar: tocar em cada controle e conferir que algo muda no mesmo quadro; simular rede lenta e conferir o indicador.

**U2. Uma ação principal por tela ou por área.**
- Fazer: no máximo um botão primário (preenchido) visível por tela, ou por painel independente. As outras ações usam secundário, terciário ou menu.
- Não fazer: dois ou mais botões preenchidos competindo; destacar uma ação que não é a mais provável.
- Por quê: o destaque diz "comece aqui". Com dois destaques, a pessoa precisa decidir antes de agir (lei de Hick).
- Fonte: hierarquia de botões do Material e do Carbon; lei de Hick.
- Verificar: contar botões primários visíveis em cada tela. Mais de um precisa de justificativa escrita.

**U3. Fale a língua de quem usa.**
- Fazer: rótulos com verbo e objeto ("Excluir transação", "Salvar conta"); botões de diálogo dizem o resultado ("Apagar progresso", não "Sim"); termos do dia a dia.
- Não fazer: "OK", "Sim/Não", "Enviar" genérico; jargão técnico em produto que não é técnico; mensagens com códigos.
- Por quê: o rótulo específico permite decidir sem ler o resto do diálogo.
- Fonte: heurística 2 de Nielsen; NN/g, Confirmation dialogs.
- Verificar: nenhum botão de ação com "OK", "Sim", "Não" ou "Clique aqui".

**U4. Prefira desfazer a confirmar.**
- Fazer:
  - Ação reversível (excluir item que pode voltar, arquivar, recomeçar partida que pode ser retomada): executa na hora e mostra snackbar com **Desfazer**.
  - Ação irreversível ou cara (apagar todo o progresso, excluir conta, pagar): diálogo de confirmação com a consequência concreta ("Partidas e recordes deste aparelho serão apagados") e o botão com o verbo.
  - Voltar e Escape sempre funcionam; sair de uma edição não perde o que foi digitado (rascunho) ou pergunta antes.
- Não fazer: confirmar tudo (a pessoa passa a confirmar sem ler); ação irreversível com um toque; diálogo "Tem certeza?" sem dizer o que se perde.
- Por quê: confirmações frequentes viram reflexo e deixam de proteger. Desfazer protege sem interromper.
- Fonte: heurística 3 de Nielsen; NN/g, Confirmation dialogs.
- Verificar: para cada ação destrutiva, anotar se é reversível. Reversível precisa de Desfazer; irreversível, de diálogo com consequência. Nenhuma pode ter as duas faltando.

**U5. Siga as convenções.**
- Fazer:
  - Voltar no canto superior esquerdo.
  - Lupa para busca, engrenagem para configurações, sino para notificações.
  - Barra inferior com 3 a 5 destinos e rótulo em todos.
  - Gestos do sistema (voltar do Android) sempre funcionando.
  - Um mesmo componente se comporta igual em todas as telas.
- Não fazer: ícone conhecido com outro significado; gesto próprio que briga com o do sistema; reinventar um controle que já existe.
- Por quê: a pessoa passa a maior parte do tempo em outros apps e traz de lá o que espera (lei de Jakob).
- Fonte: heurística 4 de Nielsen; lei de Jakob; Material, navegação e predictive back.
- Verificar: os ícones da tela estão na tabela de ícones do projeto com um só significado; o voltar do sistema faz o mesmo que a seta da barra.

**U6. Evite o erro antes de ter de explicá-lo.**
- Fazer:
  - Use o controle que impede valor inválido: lista em vez de texto livre, data com seletor ou máscara, teclado certo (`inputmode`), mínimo e máximo no campo.
  - Comece com valores padrão sensatos.
  - Separe ações perigosas das frequentes (U15).
- Não fazer: deixar digitar e reclamar depois; padrão vazio quando há uma escolha óbvia.
- Por quê: erro evitado não custa nada; erro explicado custa leitura, correção e confiança.
- Fonte: heurística 5 de Nielsen; lei de Tesler.
- Verificar: cada campo de texto livre tem motivo para não ser outro controle; campos de número, data, e-mail e telefone abrem o teclado certo.

**U7. Mostre em vez de pedir para lembrar.**
- Fazer: rótulos sempre visíveis (acima do campo); valor atual na linha de configuração ("Escuro, Laranja, Padrão"); itens recentes e favoritos no início; opções visíveis em vez de comandos decorados.
- Não fazer: placeholder como único rótulo; informação necessária num passo anterior que some; ícone sem texto quando a função não é universal.
- Por quê: reconhecer é muito mais fácil que lembrar.
- Fonte: heurística 6 de Nielsen; Baymard, rótulos de formulário.
- Verificar: nenhuma informação de uma tela é exigida na seguinte sem estar visível nela.

**U8. Atalhos para quem já sabe, sem atrapalhar quem está começando.**
- Fazer: atalhos de teclado nas ferramentas de desktop (mostrados no menu e na dica), "Continuar" e "Recentes", toque longo para ações secundárias, lembrar a última escolha.
- Não fazer: função disponível só por atalho ou gesto escondido.
- Fonte: heurística 7 de Nielsen.
- Verificar: todo atalho tem caminho visível equivalente.

**U9. Só o que importa agora; o resto, um passo adiante.**
- Fazer: a tela mostra o que a maioria usa; opções avançadas ficam em "Mais opções", numa seção recolhida ou numa tela seguinte (revelação progressiva).
- Não fazer: todas as opções de uma vez; esconder o que a maioria precisa.
- Por quê: o que aparece primeiro é lido como o mais importante, e menos opções aceleram a decisão.
- Fonte: heurística 8 de Nielsen; NN/g, Progressive disclosure; lei de Hick.
- Verificar: cada elemento da primeira tela responde a "a maioria usa isto aqui?".

**U10. Erro diz o que houve e como resolver.**
- Fazer: mensagem junto do campo ou do lugar do problema, em linguagem simples, com a saída ("Falta o domínio depois do @ (ex.: nome@exemplo.com)"); manter o que foi digitado; erro de carregamento com "Tentar de novo".
- Não fazer: "Erro", "Dados inválidos", códigos; culpar a pessoa; apagar o formulário.
- Fonte: heurística 9 de Nielsen; Baymard, inline validation; GOV.UK, error message.
- Verificar: toda mensagem de erro tem causa e ação; nenhuma apaga entrada.

**U11. Ajuda no lugar em que se precisa dela.**
- Fazer: "Como jogar" na tela do jogo; texto de apoio sob o campo que costuma gerar dúvida; dica no botão de ícone com mouse.
- Não fazer: manual separado como única ajuda; tutorial obrigatório antes de usar.
- Fonte: heurística 10 de Nielsen.
- Verificar: as telas com mais erros ou abandono (no uso real) têm ajuda contextual.

## 21.4 Regras gerais: layout e disposição

**U12. Hierarquia que se lê de relance.**
- Fazer: título da tela, depois o conteúdo principal, depois as ações secundárias. Títulos e intertítulos informativos, com a palavra-chave no começo.
- Não fazer: blocos de texto sem títulos; tudo no mesmo peso; títulos genéricos ("Informações").
- Por quê: as pessoas leem a tela em saltos, de título em título (padrão em camadas), ou em F quando não há títulos, e aí pulam o resto.
- Fonte: NN/g, padrões de leitura (F e "layer cake").
- Verificar: lendo só os títulos e os números em destaque, dá para entender a tela.

**U13. Agrupe pelo espaço.**
- Fazer: espaço dentro de um grupo menor que o espaço entre grupos. Na escala 4.4: 4 a 8 px entre itens do mesmo grupo, 16 a 24 px entre grupos, 24 a 32 px entre seções. Grupo com título curto quando houver mais de um.
- Não fazer: espaçamento igual entre tudo; divisor como único separador quando o espaço resolve.
- Por quê: o que está perto é lido como relacionado (Gestalt). Doze campos em três blocos de quatro parecem menos trabalho que doze soltos.
- Fonte: NN/g, Gestalt proximity; lei de Miller.
- Verificar: medir os espaços; o de dentro do grupo é menor que o de fora em todo grupo.

**U14. Alinhe a uma borda e não corte texto.**
- Fazer:
  - Conteúdo alinhado à esquerda numa margem comum; números alinhados à direita em colunas.
  - Centralizar só telas de foco único (jogo, resultado, estado vazio).
  - Rótulos fixos do app (categoria, botão, aba, item de menu) sempre inteiros: até 3 linhas, quebrando a palavra com hífen, e o cartão cresce (2.0.5).
  - Reticências só para conteúdo variável (título de notícia, nome de arquivo, endereço), com o texto completo na dica e no nome acessível.
- Não fazer: listas ou formulários centralizados; nome cortado no meio sem reticências; diminuir a fonte para caber.
- Fonte: Gestalt (continuidade); seção 9.2; WCAG 1.4.10 (reflow sem perda de conteúdo).
- Verificar: nenhum rótulo fixo cortado; nenhum conteúdo variável cortado sem "…"; testar com a fonte do sistema em 130%.

**U15. A ação principal ao alcance do polegar; a perigosa, longe dela.**
- Fazer:
  - No celular, a ação principal da tela fica na metade de baixo: rodapé fixo, FAB ou botão largo no fim da tela.
  - Conteúdo importante e alvos frequentes no meio da tela.
  - Ações destrutivas e raras longe das frequentes: no fim da lista, num menu ou no topo, nunca vizinhas da ação principal.
- Não fazer: ação principal só no canto superior; "Excluir" ao lado de "Salvar"; alvos pequenos nas bordas e cantos.
- Por quê: Hoober observou mais de 1.300 pessoas usando o celular: a pegada muda o tempo todo, o centro da tela é o mais preciso e os cantos os menos. A distância e o tamanho do alvo decidem o tempo e o erro do toque (Fitts).
- Fonte: Steven Hoober, How do users really hold mobile devices?; lei de Fitts.
- Verificar: em cada tela de celular, a ação principal está abaixo da metade; nenhuma ação destrutiva está a menos de 8 px de uma ação frequente.

**U16. Ordem das ações em diálogos e rodapés.**
- Fazer:
  - Diálogos: ação que confirma à direita, a que cancela à esquerda, alinhadas à direita.
  - No celular, rodapé com o botão principal largo; o secundário ao lado ou acima.
  - Em diálogo destrutivo, o foco inicial vai para o botão seguro (Cancelar), e Enter não executa a destruição.
- Não fazer: inverter a ordem entre telas; botão destrutivo como padrão do teclado.
- Fonte: Material, Dialogs; lei de Jakob.
- Verificar: todos os diálogos com a mesma ordem; abrir um diálogo destrutivo e apertar Enter não destrói nada.

**U17. Densidade conforme o uso.**
- Fazer:
  - Celular: uma coluna, um assunto por tela.
  - Ferramentas de desktop e painéis: densidade compacta permitida (com mouse, 4.5).
  - Telas de foco (jogo, leitura, medição): poucos elementos, grandes.
- Não fazer: painel de desktop espremido no celular; tela de celular com várias tarefas.
- Fonte: lei de Hick; GOV.UK, "one thing per page"; seção 4.5.
- Verificar: cada tela de celular tem uma tarefa principal que cabe numa frase.

**U18. Alvos fáceis de acertar.**
- Fazer: área de toque mínima de 48 dp no Android e 44 px na Web com toque (24 px é só o mínimo AA); 8 px entre alvos vizinhos; a área clicável cobre a linha ou o cartão inteiro.
- Não fazer: só o texto ou o ícone clicável dentro de uma linha; alvos colados.
- Fonte: lei de Fitts; WCAG 2.5.8; seção 4.5.
- Verificar: inspecionar a área clicável de cada controle.

## 21.5 Regras gerais: interação e comportamento

**U19. Resposta proporcional ao que aconteceu.**
- Fazer: estado pressionado em todo toque; mudança pequena para ação pequena (alternar); mensagem curta para conclusão ("Alterações salvas"); destaque maior só para conquista (resultado de partida).
- Não fazer: comemorar ação rotineira; sucesso silencioso em ação importante; resposta só por animação, sem texto.
- Fonte: heurística 1 de Nielsen; limiar de Doherty.
- Verificar: toda ação que conclui algo tem retorno visível; nenhuma rotina tem animação de comemoração.

**U20. Espera do tamanho certo.**
- Fazer:
  - Menos de 1 s: não mostre indicador; troque o conteúdo direto.
  - 1 a 10 s: esqueleto quando o formato do conteúdo é conhecido, roda quando é uma ação (salvar, enviar); o botão mantém a largura e não aceita toque repetido.
  - Mais de 10 s: progresso com porcentagem ou etapas, e Cancelar.
  - Ao atualizar, mantenha o conteúdo antigo visível.
- Não fazer: roda girando por 30 s sem informação; tela em branco enquanto carrega; indicador que pisca em operação instantânea.
- Fonte: NN/g, Progress indicators e Skeleton screens; tempos de resposta.
- Verificar: simular atraso de 0,5, 3 e 15 s e conferir os três comportamentos.

**U21. Estado vazio que ensina e leva adiante.**
- Fazer: diga o que vai aparecer ali e ofereça a ação que começa ("Nenhuma transação ainda. Adicione a primeira para ver o saldo do mês." + botão). Separe os casos:
  - Primeiro uso: ensinar e convidar.
  - Busca ou filtro sem resultado: mostrar o termo e oferecer "Limpar filtros".
  - Erro: dizer a causa e oferecer "Tentar de novo".
- Não fazer: tela vazia; "Nenhum dado"; a mesma mensagem para vazio, sem resultado e erro.
- Fonte: NN/g, Empty states; Material, Empty states; Carbon, Empty states.
- Verificar: cada lista e busca do produto tem os três estados desenhados.

**U22. Primeiro uso sem barreira.**
- Fazer: abrir direto na função principal; ensinar no contexto, na primeira vez que a função aparece; pedir permissão (câmera, localização, notificações) só quando a pessoa usa a função, dizendo para quê; tudo opcional pode ser feito depois.
- Não fazer: carrossel de boas-vindas obrigatório; pedir todas as permissões ao abrir; cadastro antes de mostrar valor.
- Fonte: Material, Onboarding (início direto no app); Android, pedir permissões em contexto.
- Verificar: do ícone à primeira ação útil, no máximo uma tela intermediária; nenhuma permissão pedida ao abrir.

**U23. Formulários curtos e claros.**
- Fazer:
  - Rótulo acima do campo, sempre visível.
  - Uma coluna no celular; campos do tamanho da resposta esperada.
  - Marcar os opcionais com "(opcional)", não os obrigatórios.
  - Validar ao sair do campo, nunca enquanto a pessoa ainda digita; tirar o erro assim que for corrigido.
  - Em formulário longo, resumo dos erros no topo com links para cada campo, e foco no primeiro erro.
  - Formulário longo no celular dividido em passos curtos.
- Não fazer: placeholder no lugar do rótulo; erro antes de terminar de digitar; pedir o que dá para deduzir (cidade pelo CEP).
- Fonte: Baymard, posição do rótulo, rótulos internos e validação em linha; GOV.UK, question pages e error summary.
- Verificar: nenhum campo sem rótulo visível; digitar devagar não mostra erro; enviar com erro leva o foco ao primeiro.

**U24. Navegação previsível.**
- Fazer:
  - Barra inferior com 3 a 5 destinos de primeiro nível, sempre com ícone e rótulo, destino atual marcado.
  - Voltar (seta e gesto do sistema) volta um passo e restaura posição de rolagem, filtros e abas.
  - Telas de foco (partida, detalhe, edição) sem barra inferior e com voltar.
- Não fazer: mais de 5 destinos na barra; destino que muda de lugar; voltar que sai do app de dentro de uma tela interna.
- Fonte: Material, Navigation bar; Android, predictive back; lei de Jakob.
- Verificar: navegar três níveis e voltar; a tela inicial aparece como foi deixada.

**U25. Busca visível e tolerante.**
- Fazer: quando a busca é uma tarefa central, campo aberto visível (não só a lupa), largo o bastante para a consulta típica; resultados enquanto digita; tolerância a acento e a erro de digitação; mostrar o termo e o número de resultados; sem resultado, sugerir alternativas.
- Não fazer: busca escondida atrás de um ícone num produto em que se busca muito; exigir grafia exata.
- Fonte: NN/g, Search: visible and simple; NN/g, Magnifying-glass icon.
- Verificar: buscar sem acento e com uma letra trocada encontra o item.

**U26. Configurações que quase ninguém precisa mexer.**
- Fazer: padrões bons; valor atual escrito na linha; efeito imediato (interruptor) sem botão Salvar; grupos por assunto; Aparência sempre primeiro (decisão da 1.3) e ações perigosas no fim, separadas.
- Não fazer: tela de configurações como depósito de decisões não tomadas; Salvar obrigatório para trocar um interruptor.
- Fonte: heurísticas 6 e 8 de Nielsen; decisão de configurações da 1.3.
- Verificar: cada opção tem um padrão que serve à maioria; nenhuma linha sem valor atual visível.

**U27. Não interrompa sem motivo.**
- Fazer: diálogo só para decisão que bloqueia; o resto em snackbar, aviso na página ou indicador. Snackbar (valor do Open Design): pelo menos 5 s; com ação (Desfazer), pelo menos 10 s, pausando enquanto tem foco ou o mouse em cima.
- Não fazer: pop-up ao abrir; pedido de avaliação no meio de uma tarefa; snackbar com ação que some antes de dar tempo.
- Fonte: heurística 8 de Nielsen; WCAG 2.2.1 (tempo ajustável).
- Verificar: nenhum diálogo abre sem ação da pessoa, exceto erro que bloqueia.

## 21.6 Regras gerais: acessibilidade além do contraste

**U28. Todo gesto tem alternativa simples.**
- Fazer: arrastar, deslizar e pinçar sempre com alternativa de toque simples (botões de mais e menos, tocar para escolher e tocar para soltar, menu).
- Não fazer: reordenar só arrastando; fechar folha só deslizando.
- Fonte: WCAG 2.5.1 e 2.5.7.
- Verificar: completar cada tarefa sem nenhum gesto além do toque simples.

**U29. Estrutura que o leitor de tela entende.**
- Fazer: títulos de verdade (h1, h2) na ordem; ordem de foco igual à ordem visual; nome acessível em todo controle; estado anunciado (selecionado, expandido, desabilitado); mensagens de status em região viva (snackbar, "salvo", contagem de resultados).
- Não fazer: div clicável sem papel; foco perdido ao fechar diálogo (deve voltar ao acionador).
- Fonte: WCAG 1.3.1, 2.4.3, 4.1.2 e 4.1.3.
- Verificar: navegar a tela só com teclado e com TalkBack.

**U30. Tempo e movimento sob controle.**
- Fazer: nada essencial some sozinho antes do tempo de ler; animação que dura mais de 5 s pode ser pausada; com movimento reduzido, só esmaecer (6.2).
- Não fazer: carrossel que gira sozinho sem pausa; animação em loop no fundo.
- Fonte: WCAG 2.2.1, 2.2.2 e 2.3.3.
- Verificar: ativar movimento reduzido e percorrer o produto.

**U31. Funciona com texto maior e em tela estreita.**
- Fazer: layouts que crescem com a fonte do sistema até 200%; nada cortado em 320 px de largura.
- Não fazer: altura fixa em contêiner de texto; texto em imagem.
- Fonte: WCAG 1.4.4 e 1.4.10.
- Verificar: fonte do Android em 200% e janela de 320 px.

## 21.7 Padrões enganosos (dark patterns): proibidos

**U32. Nenhum padrão enganoso.** Um padrão enganoso faz a pessoa agir contra o próprio interesse. Além de antiético, alguns são ilegais: a LGPD exige consentimento "livre, informado e inequívoco" (art. 5º, XII). O Open Design não admite nenhum deles, mesmo como teste.

| Padrão | Exemplo | O que fazer no lugar |
|---|---|---|
| Constrangimento (confirmshaming) | "Não, prefiro continuar perdendo" | Recusa neutra: "Agora não" |
| Saída difícil (roach motel) | Criar conta em 1 tela, excluir só por e-mail | Sair, cancelar e excluir tão fácil quanto entrar |
| Opção pré-marcada | Caixa de "receber ofertas" já marcada | Tudo que não é essencial começa desmarcado |
| Escolha visual enviesada | "Aceitar" preenchido e "Recusar" quase invisível | As duas opções de uma escolha com o mesmo peso visual |
| Urgência ou escassez falsa | Cronômetro que reinicia, "só restam 2" inventado | Só prazos e quantidades reais |
| Anúncio disfarçado | Anúncio com cara de conteúdo ou de botão | Publicidade identificada ("Publicidade") e separada |
| Insistência (nagging) | Pedir a mesma coisa toda vez que abre | Perguntar uma vez e respeitar a resposta |
| Pergunta capciosa | Dupla negação no consentimento | Uma pergunta, em afirmação, com "Sim/Não" claros |
| Ação forçada | Exigir cadastro ou compartilhamento para usar o básico | Pedir só o necessário para a função usada |
| Custo escondido | Preço que aumenta no último passo | Custo total desde o início |
| Jogos: espera ou compra para jogar | Vidas que acabam e voltam com o tempo ou com pagamento; recompensa diária que pune quem falta | Jogar quando quiser, quanto quiser |

- Fonte: catálogo deceptive.design (Harry Brignull); Mozilla, Deceptive design patterns; Zagal, Björk e Lewis, Dark patterns in the design of games (2013); LGPD.
- Verificar: revisar cada pedido de consentimento, oferta, cancelamento e anúncio contra a tabela.

## 21.8 Regras por tipo de produto

### Jogos e entretenimento (J)

O objetivo é que o jogo pareça vivo e responda a tudo, sem cansar e sem enganar. A resposta extra a cada ação ("juice", na expressão de Jonasson e Purho) torna as ações satisfatórias, mas em excesso atrapalha entender o que importa no jogo.

**J1. Cada toque tem resposta.**
- Fazer: toda jogada responde em até 100 ms com mudança visual e, se ativados, som curto e vibração; jogada certa e errada têm respostas diferentes (cor, ícone, som, tremor curto).
- Não fazer: toque sem resposta; a mesma resposta para acerto e erro; efeito tão forte que esconde o estado do jogo.
- Fonte: game feel e "Juice it or lose it" (Jonasson e Purho); U1.
- Verificar: tocar em cada elemento jogável e conferir a resposta; desligar som e vibração e conferir que o visual sozinho distingue acerto de erro.

**J2. Nada parado.**
- Fazer: a tela inicial mostra sinais de vida: partida em andamento para continuar, recorde, progresso, os jogados por último; entrada curta dos elementos ao abrir uma tela (até `motion.slow`); ilustrações ou ícones de jogo com cor.
- Não fazer: tela inicial igual a uma lista de configurações; animação em loop infinito no fundo; movimento que ignora "reduzir animações".
- Fonte: game feel; Celia Hodent, emoção no design de jogos; U30.
- Verificar: a tela inicial tem pelo menos um elemento que muda com o uso (continuar, recorde, recentes).

**J3. Comemore na medida, sem punir a derrota.**
- Fazer: vitória e recorde com destaque curto (até 1,5 s) e o número que importa; derrota neutra, com "Tentar de novo" em um toque e algo aprendido (tempo, erros).
- Não fazer: comemoração que bloqueia o próximo passo; derrota com mensagem humilhante; comemorar o rotineiro.
- Fonte: U19; Game Accessibility Guidelines (dificuldade e repetição).
- Verificar: da tela de resultado, uma nova partida sai em um toque.

**J4. Do ícone à partida em dois toques.**
- Fazer: "Continuar" no topo da tela inicial quando houver partida em andamento; jogados por último; tela antes do jogo com as últimas opções já escolhidas.
- Não fazer: obrigar a passar por categoria, opções e confirmação a cada partida.
- Fonte: U7 e U8 (reconhecer, atalhos).
- Verificar: contar toques do abrir o app até jogar o último jogo: no máximo 2.

**J5. Aprender jogando.**
- Fazer: regras em uma tela curta, abertas por "Como jogar" na tela antes do jogo e na partida; primeira partida pode ter dicas no contexto.
- Não fazer: tutorial longo obrigatório; regras só fora do app.
- Fonte: U11, U22.
- Verificar: "Como jogar" alcançável em um toque da partida.

**J6. Sair e voltar sem perder.**
- Fazer: estado salvo sozinho a cada jogada; voltar do sistema na partida volta à tela anterior com a partida guardada para continuar; recomeçar é reversível (Desfazer) ou pede confirmação.
- Não fazer: perder a partida ao trocar de app ou ao receber uma ligação.
- Fonte: U4, U24.
- Verificar: sair no meio da partida, fechar o app e reabrir: "Continuar" retoma.

**J7. Cada um joga do seu jeito.**
- Fazer: níveis de dificuldade, trocáveis entre partidas; desfazer e dicas nos quebra-cabeças; som, música e vibração em controles separados; erro mostrado também por forma ou ícone, não só por cor.
- Não fazer: dificuldade única; erro só em vermelho.
- Fonte: Game Accessibility Guidelines (nível básico: escolha de dificuldade, salvar configurações, não depender só de cor).
- Verificar: jogar com simulação de daltonismo e com som desligado.

### Ferramentas e utilitários (F)

O objetivo é parecer um instrumento: sóbrio, rápido e confiável.

**F1. A função na primeira tela.**
- Fazer: abrir nas ferramentas recentes ou direto na última usada; leitura ao vivo assim que a ferramenta abre, quando não há custo (bateria, permissão).
- Não fazer: tela de boas-vindas; botão "Iniciar" para algo que poderia já estar medindo.
- Fonte: U22; U7.
- Verificar: abrir o app e chegar a uma leitura em no máximo 2 toques.

**F2. Sóbrio.**
- Fazer: a cor da família só na ação principal, no selecionado e no estado; ícones de traço; movimento só funcional (`motion.fast` e `motion.normal`).
- Não fazer: comemorações, confete, sons decorativos; muitas cores de destaque na mesma tela.
- Fonte: heurística 8 de Nielsen; seção 6.1.
- Verificar: nenhuma animação além de transições de estado.

**F3. Números que se leem de longe.**
- Fazer: valor em destaque com numerais tabulares, unidade e casas decimais fixas; estado em palavra e ícone ("Nivelado") além do número.
- Não fazer: número que pula de largura a cada atualização; precisão maior que a do sensor.
- Fonte: seção 5.1 (numerais tabulares); Few (precisão adequada).
- Verificar: o valor muda e nada ao redor se mexe.

**F4. Ações de um toque, reversíveis.**
- Fazer: zerar, travar, copiar valor com um toque e Desfazer quando apagar algo.
- Fonte: U4, U8.
- Verificar: cada ação que altera a medição tem Desfazer.

**F5. Explique o que não funciona.**
- Fazer: ferramenta indisponível diz o motivo ("Este aparelho não tem NFC") e o que fazer, se houver; as que nunca vão funcionar ficam ocultas por padrão, com opção de mostrar.
- Não fazer: item apagado sem motivo; ferramenta que abre e não faz nada.
- Fonte: seção 3.4 (desabilitado); heurística 9 de Nielsen.
- Verificar: todo item indisponível tem o motivo escrito.

### Painéis e gerenciamento (P)

O objetivo é responder "está tudo bem?" em poucos segundos e levar ao detalhe.

**P1. O que exige atenção vem primeiro.**
- Fazer: alertas e exceções no topo; depois os indicadores; depois tendências e detalhes. Tudo o essencial numa tela, sem rolar.
- Não fazer: o alerta abaixo de gráficos; painel que precisa rolar para saber se há problema.
- Fonte: Stephen Few, Information Dashboard Design e Why most dashboards fail.
- Verificar: com a tela aberta por 5 s, dá para dizer se há problema e onde.

**P2. Número sempre com contexto.**
- Fazer: cada indicador com comparação, tendência ou meta ("99,2%, +0,3 p.p."); período e hora da última atualização visíveis ("Atualizado às 14:05").
- Não fazer: número solto; dado sem saber de quando é.
- Fonte: Few (contexto inadequado é um dos 13 erros).
- Verificar: todo número grande tem uma segunda linha de contexto; a tela diz quando os dados foram atualizados.

**P3. Pouca tinta, cor com significado.**
- Fazer: grade, bordas e fundos discretos; cor semântica só para estado; paleta categórica só para séries; legenda ou rótulo direto em todo gráfico.
- Não fazer: 3D, sombras e gradientes em gráficos; cor decorativa; série sem legenda.
- Fonte: Few (razão entre tinta de dado e tinta total); seção 10.6.
- Verificar: tirar cada elemento não-dado do gráfico; se nada se perde, ele sai.

**P4. Precisão adequada.**
- Fazer: arredondar para o que muda decisões (99,2%, não 99,2134%); unidades e formatos brasileiros.
- Fonte: Few (detalhe ou precisão excessiva).
- Verificar: nenhum número com mais casas do que a decisão exige.

**P5. Do resumo ao detalhe em um clique.**
- Fazer: cada alerta e indicador leva ao detalhe ("Ver métricas"); filtros na lateral com o estado atual visível (9.1); tabelas com ordenação e seleção para ação em lote.
- Não fazer: número que não leva a lugar nenhum; filtro aplicado sem indicação.
- Fonte: U7; Carbon e Atlassian (padrões de tabela de dados).
- Verificar: clicar em cada número e alerta.

### Conteúdo e editorial (E)

O objetivo é ler com conforto e encontrar rápido.

**E1. Texto confortável.**
- Fazer: 45 a 90 caracteres por linha (cerca de 66); corpo de 16 px ou mais (18 px em leitura longa); serifa opcional (5.1); tamanho do texto ajustável no app.
- Não fazer: linha de borda a borda no desktop; texto cinza-claro sobre fundo cinza.
- Fonte: seção 5.4; WCAG 1.4.12.
- Verificar: medir caracteres por linha no desktop e no celular.

**E2. Escaneável.**
- Fazer: título informativo, linha fina ou resumo, intertítulos a cada poucos parágrafos, listas para sequências.
- Fonte: NN/g, padrões de leitura ("layer cake").
- Verificar: ler só os intertítulos dá o resumo do texto.

**E3. Metadados que ajudam a decidir.**
- Fazer: data e hora, tempo de leitura, autor ou fonte e "Atualizado" quando houver correção.
- Verificar: todo cartão de conteúdo tem data.

**E4. Leitura sem interrupção.**
- Fazer: salvar para ler depois, inclusive sem internet; conteúdo carregado não muda de lugar.
- Não fazer: pop-up no meio do texto; vídeo com som automático; anúncio que empurra o texto.
- Fonte: U27, U30; tabela de padrões enganosos (anúncio disfarçado).
- Verificar: rolar o artigo do início ao fim sem nenhuma interrupção.

**E5. Abas e listas que mostram que há mais.**
- Fazer: abas roláveis com esmaecimento na borda quando há mais; a aba atual visível ao abrir.
- Não fazer: aba cortada no meio da palavra sem indicação.
- Fonte: U14; heurística 1 de Nielsen.
- Verificar: abas mais largas que a tela têm sinal de continuação.

### Dinheiro e dados pessoais (D)

Para apps de finanças, saúde, documentos: confiança acima de tudo.

**D1. Valores sem ambiguidade.**
- Fazer: sinal explícito (−R$ 312,45, +R$ 6.500,00) além da cor; formato brasileiro; opção de esconder valores em público.
- Não fazer: entrada e saída diferenciadas só por cor.
- Fonte: WCAG 1.4.1; seção 12.2.
- Verificar: tela em tons de cinza ainda distingue entradas de saídas.

**D2. Errar não custa caro.**
- Fazer: excluir lançamento com Desfazer; confirmação com resumo só no que não volta (pagamento, transferência, excluir conta).
- Fonte: U4.
- Verificar: nenhum dado financeiro some sem Desfazer ou confirmação.

**D3. Lançar é rápido.**
- Fazer: botão de novo lançamento sempre ao alcance (FAB ou rodapé), teclado numérico, últimas categorias sugeridas; o botão não cobre o fim da lista (espaço livre no fim da rolagem).
- Fonte: U15, U6.
- Verificar: rolar até o fim de cada lista; o último item fica totalmente visível acima do FAB.

### Documentação e sites técnicos (T)

**T1.** Busca visível no topo; sumário lateral no desktop; título e âncora em cada seção (U25, U12).

**T2.** Código copiável com um botão e o resultado esperado; comandos de terminal sem o "$" na cópia.

**T3.** Data da última atualização e versão a que o texto se refere.

## 21.9 Conflitos com decisões já tomadas

Estas regras não foram aplicadas onde contradizem uma decisão. Cada conflito precisa de uma decisão do responsável.

| # | Regra | Decisão existente | Conflito |
|---|---|---|---|
| 1 | J2, J3 (jogos vivos, comemoração curta) | 6.1: "Sucesso e erro: mudanças visuais claras, sem confetes ou explosões"; evitar mola e quique | O Minijogos já usa confete na vitória. Jogos pedem mais vida que o 6.1 permite. Proposta: exceção para jogos, só na tela de resultado e respeitando "reduzir animações" |
| 2 | J1 (cada toque tem resposta) | "Toque que afunda" está pendente; no padrão nada se move ao pressionar | Em jogos, afundar levemente o elemento tocado é a resposta mais comum |
| 3 | U27 (tempo do snackbar) | Duração do snackbar está em aberto (revisão, K4) | A regra propõe 5 s e 10 s com ação |
| 4 | U6, F5 (explicar o indisponível) | Desabilitado sem foco (7.2); a dúvida E1 da revisão está aberta | Explicar o motivo exige que o item possa ser alcançado |
| 5 | U2 (uma ação principal) | Tela antes do jogo do Minijogos: "Continuar partida" e "Jogar" grandes | Com partida em andamento, qual é a principal? |
| 6 | P3 (pouca tinta) | A linha cinza do painel fica por enquanto (2.0.3) | Pode ser a grade ou o divisor; não foi mexida |
| 7 | Contraste de texto | Texto branco sobre Laranja, Verde-petróleo e Dourado aceito | Já decidido; registrado só para constar |

## 21.10 Lista de verificação para projetos novos

Antes de publicar uma versão, conferir:

1. Um botão primário por tela (U2).
2. Rótulos com verbo e objeto; nenhum "OK" ou "Sim" (U3).
3. Toda ação destrutiva com Desfazer ou confirmação com consequência (U4).
4. Voltar do sistema funciona em todas as telas (U5, U24).
5. Campos com rótulo visível, teclado certo e validação ao sair (U6, U23).
6. Ação principal na metade de baixo no celular; destrutiva longe dela (U15).
7. Nenhum rótulo fixo cortado, e conteúdo variável cortado só com reticências; fonte em 200% sem quebrar (U14, U31).
8. Área de toque de 48 dp ou 44 px (U18).
9. Atraso de 3 s mostra indicador; de 15 s, progresso e Cancelar (U20).
10. Toda lista com estado vazio, sem resultado e erro (U21).
11. Nenhuma permissão ao abrir (U22).
12. Nenhum padrão enganoso da tabela 21.7 (U32).
13. Navegável só por teclado e com TalkBack (U29).
14. Regras do tipo de produto (21.8) conferidas.

## 21.11 Fontes

- Nielsen, 10 usability heuristics for user interface design: https://www.nngroup.com/articles/ten-usability-heuristics/
- Nielsen, Response times: the 3 important limits: https://www.nngroup.com/alertbox/response-times.html
- Laws of UX (Jon Yablonski): https://lawsofux.com/
- Steven Hoober, How do users really hold mobile devices? (UXmatters, 2013): https://www.uxmatters.com/mt/archives/2013/02/how-do-users-really-hold-mobile-devices.php
- NN/g, Gestalt proximity: https://www.nngroup.com/articles/gestalt-proximity/
- NN/g, F-shaped pattern e Text scanning patterns: https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/ e https://www.nngroup.com/articles/text-scanning-patterns-eyetracking/
- NN/g, Progressive disclosure: https://www.nngroup.com/articles/progressive-disclosure/
- NN/g, Confirmation dialogs: https://www.nngroup.com/articles/confirmation-dialog/
- NN/g, Progress indicators e Skeleton screens: https://www.nngroup.com/articles/progress-indicators/ e https://www.nngroup.com/articles/skeleton-screens/
- NN/g, Empty states: https://www.nngroup.com/articles/empty-state-interface-design/
- NN/g, Search: visible and simple e Magnifying-glass icon: https://www.nngroup.com/articles/search-visible-and-simple/ e https://www.nngroup.com/articles/magnifying-glass-icon/
- Baymard, rótulos acima dos campos, rótulos internos e validação em linha: https://baymard.com/blog/mobile-form-usability-label-position, https://baymard.com/blog/mobile-forms-avoid-inline-labels e https://baymard.com/blog/inline-form-validation
- GOV.UK Design System, Question pages e Error summary: https://design-system.service.gov.uk/patterns/question-pages/ e https://design-system.service.gov.uk/components/error-summary/
- Material Design, Dialogs, Empty states e Onboarding: https://m2.material.io/components/dialogs, https://m2.material.io/design/communication/empty-states.html e https://m1.material.io/growth-communications/onboarding.html
- Carbon, Empty states: https://carbondesignsystem.com/patterns/empty-states-pattern/
- Android, Predictive back: https://developer.android.com/design/ui/mobile/guides/patterns/predictive-back
- Android, Request runtime permissions: https://developer.android.com/training/permissions/requesting
- WCAG 2.2: https://www.w3.org/TR/WCAG22/
- Harry Brignull, deceptive.design: https://www.deceptive.design/
- Mozilla, Deceptive design patterns: https://blog.mozilla.org/en/internet-culture/mozilla-explains/deceptive-design-patterns/
- Zagal, Björk e Lewis, Dark patterns in the design of games (Foundations of Digital Games, 2013).
- Jonasson e Purho, Juice it or lose it (palestra, 2012); Game feel: https://en.wikipedia.org/wiki/Game_feel
- Game Accessibility Guidelines: https://gameaccessibilityguidelines.com/
- Stephen Few, Information Dashboard Design e Why most dashboards fail: https://blogs.ischool.berkeley.edu/i247s13/files/2013/02/WhyMostDashboardsFail.pdf
- LGPD, Lei 13.709/2018, art. 5º, XII.

Ressalva: as buscas confirmaram as ideias centrais de cada fonte, mas nem sempre o texto completo. Os números de Hoober e as faixas de tempo de carregamento por tipo de indicador vêm de resumos secundários e foram usados como referência, não como norma.

---

# 22. Componentes para apps

Incluída na revisão 2.0.5. A seção 8 descreve os componentes básicos de qualquer interface. Esta seção junta o que **vários apps** vão reaproveitar: entrada de dados com unidade, listas com ações, mapas, fluxos e estados de conexão. O que só faz sentido num projeto (o mapa de um jogo de território, por exemplo) fica no próprio projeto.

Todos seguem as regras da seção 21; o código de cada regra aparece entre parênteses. CSS em `v2/componentes-2.0.css`, com nomes de classe em inglês (como os tokens). Exemplos funcionando no site de amostra, capítulo "Componentes para apps" (só na 2.0), e no app Rotas.

## 22.1 Apps considerados

A lista partiu dos apps que já existem e dos prováveis:

| App | Situação | O que pede |
|---|---|---|
| Minijogos | existe | contadores, recordes, estatísticas, jogadores |
| Ferramentas | existe | números com unidade, câmera, permissões explicadas, sensores ao longo do tempo |
| Assistente de Tabuleiro | existe | quantidade com − e +, placares, cronômetro, jogadores e cores |
| Apoio ao trabalho (materiais, área, estoque, textos) | provável | números com unidade, assistente passo a passo, estoque com mínimo, fotos, tabela editável |
| Rotas e entregas | provável | mapa, marcadores, lista de paradas reordenável, resumo, localização, sem internet |
| Finanças e controle pessoal | provável | data, valores, filtros, gráficos, metas, importar e exportar |
| Painel de monitoramento (servidores, nobreak) | provável | métricas com tendência, gráficos, dados desatualizados, sincronização |
| Leitor e listas de leitura | existe no site | sem internet, atualizar, salvos |

## 22.2 Prioridade alta (implementados)

Implementados no site de amostra (2.0) com exemplo e todos os estados.

### 22.2.1 Número com unidade

- Para quê: medidas, valores e quantidades com unidade.
- Serve a: apoio ao trabalho, Ferramentas, finanças, rotas.
- Anatomia:
  - Rótulo fora do campo.
  - Número alinhado à direita, com algarismos tabulares.
  - Unidade fixa à direita, separada por um divisor. Quando dá para trocar, a unidade vira uma lista no próprio campo.
- Comportamento:
  - Abre o teclado decimal (`inputmode="decimal"`) e aceita vírgula ou ponto (U6).
  - Sem limite de caracteres que corte o valor.
  - Valida a faixa e diz qual é: "Use até 50 m" (U10).
  - O resultado calculado aparece num campo somente leitura (borda tracejada) ou numa linha de resultado no container da família, que muda enquanto se digita (F3).
- Estados: vazio, preenchido, foco, unidade trocável, erro, calculado (somente leitura), desabilitado.
- Classes: `.unit-field`, `.unit`, `.result-line`.

### 22.2.2 Quantidade com − e +

- Para quê: inteiros pequenos (estoque, placar, porções, jogadores).
- Serve a: estoque, Assistente de Tabuleiro, Minijogos, pedidos, receitas.
- Anatomia: botões de 48 dp nos dois lados (U18) e o número no meio, que também aceita digitação. Há uma variante compacta, de 40 dp, para listas densas, onde a linha toda continua com 48 dp ou mais.
- Comportamento:
  - Um toque muda e outro desfaz, sem confirmação (F4).
  - Segurar repete: começa depois de 400 ms e avança a cada 90 ms.
  - No limite, o botão fica desabilitado e o limite aparece embaixo: "Mínimo: 0", "Até 6 jogadores" (F5).
  - Abaixo do mínimo de estoque, a linha avisa com ícone e texto, não só com cor.
- Estados: normal, hover, no mínimo, no máximo, compacto, desabilitado.
- Classes: `.stepper`, `.stepper-compact`.

### 22.2.3 Data e hora

- Para quê: prazos, lançamentos, validade, agendamento.
- Serve a: finanças, estoque, rotas, agenda, apoio ao trabalho.
- Anatomia:
  - Campo DD/MM/AAAA com botão de calendário.
  - O calendário começa na segunda.
  - Hoje tem contorno no acento, e o dia escolhido fica preenchido com a cor de ação.
  - O que não pode ser escolhido fica riscado e desabilitado.
  - Atalhos "Hoje", "Amanhã" e "Próxima segunda" (U8).
  - Hora em campo de 24 h, com horas e minutos separados.
- Comportamento:
  - As barras entram sozinhas enquanto se digitam os números (U6).
  - Abaixo do campo, a data escolhida aparece por extenso ("Segunda-feira, 14 de dezembro").
  - Erros específicos:
    - Data que não existe: "Fevereiro de 2027 tem 28 dias".
    - Fora do limite: "A entrega precisa ser de hoje em diante".
    - Dia fechado: "Domingo não tem entrega. Escolha sábado ou segunda".
  - Leitor de tela: cada dia tem nome completo ("Segunda-feira, 14 de dezembro"), e os indisponíveis dizem por quê (U29).
- Estados: vazio, preenchido, data que não existe, fora do limite, desabilitado, calendário aberto, hora.
- Classes: `.date-field`, `.calendar`, `.calendar-grid`, `.calendar-quick`, `.time-field`.

### 22.2.4 Foto, arquivo e câmera

- Para quê: anexar foto ou documento, capturar com a câmera.
- Serve a: apoio ao trabalho (fotos da obra, nota fiscal), estoque, finanças (recibo), Ferramentas (leitura de texto e código).
- Anatomia:
  - Área tracejada com dois caminhos explícitos, "Tirar foto" e "Escolher arquivo", e os formatos e o limite escritos.
  - Arrastar é atalho, nunca o único jeito (U28).
  - Depois de escolher, o arquivo vira um item com miniatura, nome, tamanho e estado.
- Comportamento:
  - Envio com barra de progresso e Cancelar (U20).
  - Concluído mostra a hora.
  - Remover executa e mostra Desfazer (U4).
  - Arquivo grande demais diz o tamanho, o limite e o que fazer (U10).
  - O visor da câmera tem a moldura do que enquadrar, o obturador de 64 dp no centro, Fechar e flash.
  - Câmera bloqueada: oferece a galeria e "Permitir câmera" (ver 22.2.8).
- Estados: vazio, arrastando por cima, enviando, concluído, erro, visor da câmera, sem permissão.
- Classes: `.file-drop`, `.file-item`, `.thumb`, `.camera-view`.

### 22.2.5 Filtros e ordenação

- Para quê: reduzir listas longas.
- Serve a: estoque, finanças, Ferramentas (mais de 150 itens), Minijogos, qualquer lista longa.
- Anatomia: busca no topo (U25), chips com os 3 ou 4 filtros mais usados (U9), a contagem de resultados e a ordenação na mesma linha.
- Comportamento:
  - Filtros de grupos diferentes se somam (E); dentro do mesmo grupo, valem juntos (OU).
  - A contagem muda na hora e é anunciada (U1).
  - Sem resultado, a tela diz quais filtros esvaziaram a lista e oferece Limpar filtros (U21).
- Estados: sem filtro, com filtros, sem resultado.
- Classes: `.filter-bar`, `.filter-summary` (com `.chip` e `.selecao`).

### 22.2.6 Lista com ações: deslizar, reordenar, selecionar

- Para quê: agir sobre itens de uma lista sem abrir cada um.
- Serve a: rotas (ordem das paradas), estoque, tarefas e compras, Assistente de Tabuleiro (jogadores), finanças.
- Deslizar:
  - Para a direita arquiva (ação segura); para a esquerda exclui.
  - Executa só depois de passar de 40% da largura. Antes disso, só mostra o que vai acontecer (U15).
  - Excluir mostra Desfazer (U4).
- Reordenar:
  - Pela alça ⠿, com o dedo ou o mouse.
  - Com o teclado: foco na alça e setas ↑ ↓, com a nova posição anunciada ("posição 2 de 5").
- Selecionar:
  - "Selecionar" troca as alças por caixas e mostra a barra de ações com a contagem.
  - Agir em lote também mostra Desfazer.
- Alternativa: o menu ⋮ de cada linha tem Mover para cima, Mover para baixo, Arquivar e Excluir (U28).
- Estados: normal, deslizando para arquivar, deslizando para excluir, arrastando, selecionado, modo de seleção, lista vazia.
- Classes: `.action-list`, `.action-row` (com `.behind`, `.front`, `.handle`, `.more`, `.check`), `.action-menu`, `.selection-bar`.

### 22.2.7 Assistente passo a passo

- Para quê: tarefas com mais de 5 campos que se dividem em grupos.
- Serve a: apoio ao trabalho (orçamento), rotas (nova rota), primeira utilização, importar dados, finanças.
- Anatomia:
  - "Passo 2 de 4", com o título do passo como pergunta e a barra de passos.
  - Uma pergunta, ou um grupo pequeno, por passo (U23).
  - No rodapé:
    - Voltar à esquerda e Continuar (primário) à direita (U16).
    - No primeiro passo, "Salvar e sair" no lugar de Voltar.
  - O último passo é a revisão, com Editar em cada grupo.
- Comportamento:
  - Validação ao Continuar, com resumo de erros no topo. Cada erro é um link que leva ao campo (GOV.UK, U10).
  - Enter avança.
  - Sair no meio guarda o rascunho.
  - O foco vai para o título a cada passo.
- Estados: primeiro passo, passo do meio, erro no passo, revisão, concluído.
- Classes: `.wizard`, `.wizard-head`, `.wizard-steps`, `.wizard-body`, `.wizard-foot`, `.review-list`, `.error-summary`.

### 22.2.8 Permissão explicada antes do pedido

- Para quê: pedir câmera, localização, microfone ou notificações sem susto e sem perder quem recusa.
- Serve a: rotas (localização), Ferramentas (câmera, microfone, sensores), foto e arquivo, lembretes.
- Quando:
  - Só quando a pessoa toca na função que precisa da permissão; nunca ao abrir o app (U22).
  - Nunca pedir de novo sozinho depois de uma recusa.
- Anatomia da explicação:
  - Para que o app usa a permissão.
  - O que não faz: só com o app aberto, nada sai do aparelho.
  - O que acontece sem ela.
  - "Agora não" como botão secundário, sem esconder nem diminuir (U32), e "Continuar" como primário.
- Comportamento:
  - Permitida: a função acontece e mostra o resultado.
  - Negada: o caminho manual aparece no lugar ("Digite o endereço de partida"), com a opção de pedir de novo quando a pessoa quiser.
  - Negada para sempre: diz onde ativar ("Configurações › Apps › Rotas › Permissões"), com "Abrir configurações" e o caminho manual (F5).
- Estados: explicação, pedido do sistema, permitida, negada, negada para sempre.
- Classes: `.permission-ask`. `.system-dialog` só simula a janela do Android no site.

### 22.2.9 Sem internet, sincronização e atualizar

- Para quê: deixar claro de quando são os dados e o que está salvo.
- Serve a: rotas, Leitor, painéis, Ferramentas (as que usam internet), qualquer app com backup.
- Sem internet:
  - Uma faixa discreta no topo do conteúdo: "Sem internet. Dados de hoje, 14:05", com Tentar de novo (U1, P2).
  - Não bloqueia a tela e não repete o aviso a cada toque.
  - Ao voltar, avisa uma vez e some.
- Sincronização, em quatro estados curtos:
  - "Salvo no aparelho".
  - "Sincronizando…".
  - "Sincronizado às 14:05".
  - "Não sincronizou", com Tentar de novo.
- Atualizar:
  - Puxar para baixo tem o botão Atualizar como alternativa (U28).
  - O indicador gira só enquanto atualiza; com movimento reduzido, gira mais devagar.
- Erro de rede em tela cheia: diz que nada foi perdido e oferece Tentar de novo (U10).
- Estados: sem internet, voltou, os quatro de sincronização, atualizando, erro de rede.
- Classes: `.connection-banner`, `.sync-status`, `.pull-area`, `.pull-indicator`, `.pull-content`.

### 22.2.10 Mapa e rota

- Para quê: marcar pontos, mostrar uma rota e a ordem das paradas.
- Serve a: rotas e entregas, visitas técnicas, Ferramentas (localização, medir distância), trabalho em campo.
- Contêiner de mapa:
  - Controles de 48 dp no canto superior direito: aproximar, afastar e centralizar na posição.
  - Atribuição do mapa sempre visível. No app real: OpenStreetMap/OpenFreeMap, como no Ferramentas.
- Marcadores:
  - A partida tem ícone de casa e a cor de ação.
  - As paradas são numeradas na ordem da rota. A selecionada fica maior, com o anel de foco, e a feita fica neutra, com ✓.
  - A posição da pessoa é um ponto azul com halo. O azul é convenção de mapas (U5) e fica fora da paleta da família.
  - O número no marcador garante que a cor nunca é a única pista.
- Lista de paradas:
  - A partida fica fixa no topo, e as paradas reordenam como em 22.2.6.
  - "Adicionar parada" leva a uma busca de endereço, com "Marcar no mapa" e "Colar lista de endereços" como outros caminhos.
- Resumo da rota:
  - Distância, tempo estimado e número de paradas.
  - Depois de otimizar, a economia contra a ordem anterior.
  - Opção "Voltar à partida".
- Ações:
  - Navegar (primário) e Otimizar ordem (secundário) na folha de baixo, ao alcance do polegar (U15, U16).
  - Navegar abre o app de mapas do aparelho; a navegação curva a curva fica fora do sistema (decidido em 2.0.6).
- Otimizar:
  - Mostra o progresso ("12 de 24 ordens") e Cancelar (U20).
  - Depois troca a ordem e oferece Desfazer (U4).
  - Até 8 paradas, compara todas as ordens no aparelho. Acima disso, usa uma heurística (vizinho mais próximo e 2-opt), dizendo que o resultado é aproximado.
- Sem internet: o mapa salvo fica em cinza, com a data, e o cálculo usa distâncias em linha reta, dizendo isso.
- Estados: rota pronta, calculando, rota vazia (ensina e oferece "Partir daqui" e "Digitar endereço", U21), adicionar parada, sem internet.
- Classes: `.map-view`, `.map-controls`, `.map-marker` (`data-kind="start|stop|done"`), `.map-me`, `.map-attrib`, `.route-stops`, `.route-stop`, `.route-summary`, `.route-saving`.

### 22.2.11 Gráficos comuns com as paletas

- Para quê: mostrar as paletas da seção 10 no uso real.
- Serve a: finanças, estoque, painéis, Minijogos (estatísticas), Ferramentas (sensores).
- Qual paleta:
  - Categórica: séries sem ordem (linhas, barras de categorias, rosca).
  - Sequencial: intensidade (mapa de calor).
  - Divergente: acima ou abaixo de uma referência.
- Regras de uso (P2, P3, U29):
  - O título traz o período e a unidade.
  - Uma série só leva uma cor só.
  - O valor fica na ponta da barra ou na legenda, que traz o último valor.
  - A rosca tem no máximo 5 fatias; o resto vira "Outros", e a legenda mostra o valor e o %.
  - O mapa de calor vem com a escala "menos → mais".
  - Cada gráfico tem "Ver como tabela".
- Estados: carregando (esqueleto), sem dados (explica e diz o que fazer), erro (Tentar de novo).
- Classes: `.chart-card`, `.chart-legend`, `.chart-state`, `.heatmap`, `.heat-scale`.

### 22.2.12 Métricas com tendência e meta

- Para quê: número grande com contexto.
- Serve a: finanças, painéis, estoque, Minijogos (recordes), apoio ao trabalho (orçado × gasto).
- Anatomia:
  - Rótulo com o período.
  - Valor com a precisão de um resumo: R$ 1.120, não R$ 1.119,87 (P4).
  - Variação contra o período anterior, com seta, sinal e cor.
  - Minigráfico de tendência ou meta com barra e "faltam R$ 3.600".
- Cor da variação: diz se a mudança é boa ou ruim, o que depende da métrica (gasto caindo é bom). Sem mudança, fica neutra. A seta e o sinal bastam sem a cor (11.7).
- Dado antigo: valor em texto secundário, com "há 3 dias · sem conexão" (P2).
- Estados: normal, bom, ruim, neutro, com meta, desatualizado, carregando.
- Classes: `.metric-trend`, `.trend` (`data-good="true|false|neutral"`), `.spark`, `.goal`.

## 22.3 Prioridade média (implementados em 2.0.6)

O sistema só guarda o que se repete entre apps. Da lista de prioridade média, entraram os quatro que quase todo app vai ter; os outros ficam para cada projeto (22.4).

### 22.3.1 Salvamento automático

- O app salva a cada mudança; não há botão Salvar (U1, U27).
- O indicador é o mesmo da sincronização (`.sync-status`), perto do título do que está sendo editado: "Salvando…", "Salvo", "Salvo no aparelho" (sem internet) e "Não salvou" com "Tentar de novo" (U10).
- "Salvo" fica visível; erro nunca some sozinho.
- Região `role="status"`, para o leitor de tela anunciar sem roubar o foco.

### 22.3.2 Backup: exportar e importar

- Para apps sem conta trocarem de celular sem perder dados.
- Exportar gera um arquivo com o nome do app e a data (`partidas-2026-12-13.json`), mostra onde salvou e atualiza "Último backup".
- Importar mostra o que o arquivo tem antes de substituir: quantidade e data dos dois lados, e o que vai sumir. Só troca depois da confirmação, com o botão destrutivo (U4).
- Arquivo de outro app, de versão incompatível ou corrompido: diz o problema e não altera nada (U10).
- CSS: `.backup-panel`, `.backup-row`, `.backup-compare`.

### 22.3.3 Copiar e compartilhar

- Copiar confirma no próprio botão: "Copiado" com ✓ por 2 s, anunciado, sem snackbar (U19).
- Compartilhar abre a folha do sistema (U5). Onde ela não existe, copia e avisa.
- O texto sai pronto para colar numa conversa: resultado com unidade, os dados que o geraram e o contexto (`.share-preview`).

### 22.3.4 Primeira utilização

- Até 3 telas, só na primeira vez; "Pular" sempre visível; "Voltar" a partir da segunda (U22, U32).
- Cada tela diz uma coisa que a pessoa ganha, com uma ilustração ou ícone; não lista funções.
- Nada é pedido aqui: permissão só quando a função for usada (22.2.8), conta só se o app precisar.
- A última tela termina em "Começar" e leva ao app, não a um formulário.
- Indicador de posição com o passo atual mais largo (não só pela cor) e o texto "tela 2 de 3" para o leitor de tela. Ao trocar de tela, o foco vai para o título.
- CSS: `.onboarding`, `.onboarding-page`, `.onboarding-dots`.

## 22.4 Ficam para cada projeto

Avaliados em 2.0.6 e deixados no projeto que precisar, montados com os componentes que já existem. Se um deles aparecer em dois apps, ele sobe para o sistema.

| Item | Onde provavelmente aparece |
|---|---|
| Tabela editável | Apoio ao trabalho, finanças |
| Leitura de código QR e de barras | Ferramentas, estoque |
| Cronômetro e temporizador | Assistente de Tabuleiro, Ferramentas |
| Contador grande por jogador | Assistente de Tabuleiro |
| Histórico com desfazer | Assistente de Tabuleiro, estoque |
| Entrada por expressão (2,5 × 3 + 1) | Apoio ao trabalho |
| Metas com anel de progresso | Finanças, hábitos |
| Seletor de jogador e cor | Assistente de Tabuleiro, Minijogos |
| Lembretes e notificações agendadas | Agenda, hábitos |
| Assinatura e desenho livre | Apoio ao trabalho |
| Player de áudio curto | Leitor, jogos |
| Widget da tela inicial | Depende de cada app Android |

## 22.5 Como verificar

- Cada componente tem todos os estados da sua lista no site, com o mesmo nome.
- Nenhum gesto sem alternativa por toque simples ou teclado (U28).
- Toda ação destrutiva executa e mostra Desfazer, ou pede confirmação com a consequência quando não tem volta (U4).
- Toda espera acima de 1 s mostra progresso; acima de 10 s, também Cancelar (U20).
- Nenhum estado depende só de cor.
