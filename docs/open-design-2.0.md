# Open Design 2.0
## Especificação geral do Design System

**Versão:** 2.0, revisão 2.0.2 (dezembro de 2026). A versão anterior em uso é a 1.3; este documento se chamava "Open Design 2.0" até ser renumerado.

**Status:** Especificação aprovada nas avaliações do site de amostra. As mudanças estão no registro da seção 19 e as notas de pesquisa na seção 20.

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
| Orange | `#F56819` | `#FFFFFF` |
| Teal | `#20C2AF` | `#FFFFFF` |
| Violet | `#8462C6` | `#FFFFFF` |
| Plum | `#AC579A` | `#FFFFFF` |
| Emerald | `#18865B` | `#FFFFFF` |
| Fern | `#657D50` | `#FFFFFF` |
| Copper | `#AC604C` | `#FFFFFF` |
| Gold | `#B58B2B` | `#FFFFFF` |
| Steel | `#5E7793` | `#FFFFFF` |
| Graphite | `#6B7681` | `#FFFFFF` |
| Wine | `#BE5169` | `#FFFFFF` |
| Abyssal | `#3E7AA8` | `#FFFFFF` |

O texto branco é uma decisão visual intencional e deve ser mantido por consistência.

**Exceção de acessibilidade:** Orange, Teal e Gold não atingem o contraste mínimo WCAG AA de 4,5:1 para texto comum com branco. Os valores aproximados são:

- Orange: 3,05:1.
- Teal: 2,23:1.
- Gold: 3,14:1.

**Decisão (2.0.1): exceção de contraste aceita.** O texto branco sobre Orange, Teal e Gold fica como está, por decisão de identidade. As combinações continuam sem conformidade AA e não podem ser apresentadas como conformes. Teal fica abaixo até de 3:1, o mínimo para texto grande (24 px, ou 18,66 px em negrito). Em textos pequenos ou informações essenciais, use a alternativa acessível: texto do container sobre o container (botão tonal) ou acento sobre a superfície.

As demais cores de ação apresentam contraste aproximado superior a 4,5:1 com texto branco.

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

- Tom um pouco mais alto, L* 31 a 37, para ficarem leves sobre `surface.base`. Orange, Teal, Copper, Gold, Wine e Steel ficam em 36 ou 37; os demais em 33 (Graphite em 31).
- Croma moderado e parecido entre as famílias (20 a 30), para nenhuma gritar mais que as outras. O Material deixa o croma da paleta. As escalas do Radix foram consideradas, mas os passos de fundo delas no escuro (3 a 5) são tão escuros quanto os valores antigos.
- Steel com croma 12, bem mais cinza, para se separar do Abyssal; Graphite com croma 4.
- Texto do container em L* 91, com o mesmo matiz e croma baixo. O contraste com o container fica entre 5,8:1 e 7,1:1, sempre acima de 4,5:1. O branco sobre qualquer container passa de 7:1.
- O matiz de cada container é o mesmo da cor de ação da família.
- O ícone em acento sobre o container (cartão de categoria) fica entre 3,0:1 (Wine) e 4,5:1 (Graphite), dentro dos 3:1 pedidos para elementos gráficos (WCAG 1.4.11).

| Família | Container | Texto do container | L* / croma do container | Contraste |
|---|---|---|---|---:|
| Orange | `#7A4830` | `#FEDFD1` | 36 / 30 | 6,0 |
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
- **Opção OLED (2.0.2).** Com `data-superficie="oled"` (no Android, uma preferência equivalente), só `surface.base` vira `#000000`; container, elevada e o resto ficam iguais. É opcional e desligada por padrão: economiza bateria em telas OLED, mas reforça o brilho e o arrasto descritos acima.

## 3.3 Superfícies flutuantes e modais

Papéis sugeridos:

- `surface.floating`: alias semântico de `surface.elevated`.
- `surface.modal`: alias semântico de `surface.elevated`.

Modais e elementos flutuantes também utilizam bordas, sombras e scrim conforme a necessidade.

O scrim deve escurecer o conteúdo de fundo sem comprometer a legibilidade do modal.

**Scrim (2.0.1): preto a 56%.** No tema escuro, o conteúdo de trás já é escuro, então o véu precisa ser mais denso que no claro: o Material 3 usa 32% como base. O modal se destaca pela soma de véu, superfície elevada, contorno translúcido e sombra alta. Abaixo de 50%, cartões coloridos de trás competiam com o diálogo; acima de 65%, o contexto some.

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
| Divisor | `border.subtle` | `#3B3B3B` | 1,3 | Divisores de 1 px, contorno do cartão informativo |
| Contorno | `border.default` | `#525252` | 1,8 | Separação visível, decorativa |
| Controle | `border.control` | `#7A7A7A` | 3,3 | Limite de campo, caixa de seleção, opção, interruptor, botão contornado |
| Ênfase | `border.emphasis` | `#9E9E9E` | 5,4 | Hover de controle |
| Flutuante | `border.overlay` | branco a 8% | — | Contorno de 1 px de menu, diálogo, folha, snackbar |
| Desabilitado | `border.disabled` | `#F4F4F4` a 12% | — | Caixa e opção desabilitadas |

O papel novo é `border.control`. A WCAG 1.4.11 pede 3:1 para o que identifica um componente: sem a borda, não se sabe onde está o campo. Os valores antigos (`#494949` e `#686868`) davam de 1,6 a 2,6:1 e ficavam abaixo disso. Material e Carbon também usam um cinza médio forte no contorno dos campos.

Espessuras: bordas de 2 px; divisores de 1 px; ênfase de 4 px (faixa dos avisos); foco de 2 px.

### Foco (2.0.1)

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

- **Fino e visível ao mesmo tempo.** 2 px é a espessura mínima da WCAG 2.4.13 (aparência do foco, AAA) quando o indicador fica em volta do componente. Branco sobre as superfícies dá de 9:1 a 16:1, muito acima dos 3:1 exigidos entre o estado focado e o não focado.
- **Independente da família.** O afastamento faz o anel ficar sobre a superfície, não sobre a cor do controle. Por isso a separação preta deixou de ser necessária: o próprio vão faz esse papel. É o mesmo princípio do Atlassian (2 px, afastado) e do Radix (anel de 2 px). O Carbon usa 2 px branco no tema escuro; o Fluent, 2 px com um traço interno.
- **Combina com os estados.** Em erro, a borda vermelha fica e o anel aparece por fora. Em selecionado, o container fica e o anel aparece por fora. O anel nunca troca de cor.
- **Para dentro só quando precisa.** Dentro de listas e menus que rolam, um anel para fora seria cortado. Nesses casos o anel vai para dentro, sobre o fundo do item. A WCAG considera um anel interno de 2 px mais fraco: aceitável no nível AA (2.4.7), não suficiente para o AAA.
- **Campos.** Além do anel, a borda do campo vai para `border.emphasis`.
- **Alto contraste do sistema.** O anel usa `outline`, que o modo de cores forçadas troca sozinho pela cor de destaque do sistema.
- **Nunca coberto.** Barras fixas e folhas não podem esconder o elemento focado (WCAG 2.4.11): role com margem (`scroll-padding`).

## 3.6 Profundidade e sombras

Modelo de profundidade:

- Integrada: superfície base, sem sombra.
- Contida: container. O cartão informativo tem contorno de 1 px e sombra baixa (vem da 1.3); os outros cartões não têm sombra.
- Flutuante: superfície elevada, contorno translúcido de 1 px, fio de luz no topo e sombra média.
- Modal: scrim, superfície elevada, contorno, fio de luz e sombra alta.

**Sombras (2.0.1).** As referências anteriores, com uma camada só e 18 a 28% de preto, quase não apareciam sobre o cinza escuro. A revisão segue o modelo de duas camadas do Fluent: uma sombra curta e mais densa, que desenha a borda, e uma longa, que dá a distância. As opacidades são de tema escuro, mais altas que as do claro.

| Nível | Token | Valor | Uso |
|---|---|---|---|
| Baixa | `shadow.low` | `0 1px 2px` 40% + `0 2px 6px` 32% | Cartão informativo |
| Média | `shadow.medium` | `0 2px 4px` 40% + `0 8px 16px` 40% | Menu, popover, snackbar, dica, FAB |
| Alta | `shadow.high` | `0 4px 8px` 45% + `0 16px 32px` 50% | Diálogo, folha inferior |
| Fio de luz | `shadow.highlight` | `inset 0 1px 0` branco a 6% | Topo do que é elevado |

No escuro, a sombra sozinha não basta: sobre `#181818` há pouca luminosidade para escurecer. Por isso o que flutua soma superfície mais clara, contorno translúcido e o fio de luz no topo, como fazem Apple, Radix e Linear. A 1.3 já usava esse fio nos cartões.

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

O texto padrão deve privilegiar 16 px.

14 px pode ser utilizado em contextos compactos e 12 px em informações auxiliares, com cautela.

## 5.4 Legibilidade

- Display: line-height entre 1,15 e 1,20.
- Headline: 1,20 a 1,30.
- Title: 1,25 a 1,40.
- Body: 1,40 a 1,50.
- Label: 1,30 a 1,40.

Texto corrido deve buscar aproximadamente 45–90 caracteres por linha, com cerca de 66 como referência para leitura longa.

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

**Ordem de prioridade (2.0.1):** desabilitado > erro > foco > selecionado > pressionado > hover. Como cada um aparece:

| Combinação | Resultado |
|---|---|
| Selecionado + hover | Fundo de seleção com a camada de estado de 8% por cima |
| Selecionado + pressionado | Fundo de seleção com camada de 12% |
| Selecionado + foco | Seleção preservada, anel branco por fora |
| Erro + foco | Borda de erro preservada, anel branco por fora |
| Erro + hover | Borda de erro preservada (não vai para `border.emphasis`) |
| Desabilitado + selecionado | Película neutra; a marca (✓) fica, sem a cor da família |
| Readonly | Borda tracejada `border.subtle`, sem fundo; recebe foco |
| Carregando | Conteúdo substituído pelo indicador; largura mantida; sem hover |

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
| Orange | `#F0630F` | `#E55900` |
| Teal | `#13BDAA` | `#00B4A1` |
| Violet | `#805DC1` | `#7754B7` |
| Plum | `#A75395` | `#9D4A8C` |
| Emerald | `#0E8157` | `#00784F` |
| Fern | `#61794C` | `#587043` |
| Copper | `#A75C48` | `#9D533F` |
| Gold | `#B08625` | `#A77D16` |
| Steel | `#5A738E` | `#516A85` |
| Graphite | `#67727D` | `#5E6974` |
| Wine | `#B94C65` | `#AF435C` |
| Abyssal | `#3976A3` | `#306D9A` |

A matriz deve ser validada durante a implementação.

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
| Seletor de opção em lista (tamanho do tabuleiro, opções de folha inferior) | Fundo neutro, contorno de 2 px no acento, ✓ no acento, como na 1.3 |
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

### Navigation Rail

Alternativa compacta à navegação lateral, especialmente em telas intermediárias.

## 8.5 Organização

### Card

O Card é flexível e possui quatro usos principais:

1. Informativo: superfície neutra (`surface.container`) com contorno de 1 px (`border.subtle`) e sombra baixa, como na 1.3, com descrição e ações.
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
- Pode oferecer desfazer.
- Tempo de leitura adequado.
- Dispensável.
- Evitar empilhamento excessivo.

### Bottom Sheet

- Painel inferior parcial ou quase em tela inteira.
- Pode ser arrastável quando apropriado.
- Fecha claramente.
- Respeita teclado e áreas seguras.
- Em desktop pode equivaler a painel lateral ou popover.

## 8.7 Dados e feedback

### Table

- Cabeçalho distinto.
- Números alinhados à direita.
- Ordenação.
- Seleção opcional.
- Paginação ou carregamento incremental.
- Scroll horizontal em telas estreitas.
- Estados vazio, loading e erro.

### Chart

- Paletas próprias de visualização de dados.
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
- Pizza e rosca devem preferir até 5–6 fatias.
- Heatmaps devem utilizar paleta sequencial ou divergente.
- Waterfall pode utilizar neutro, positivo e negativo quando houver semântica financeira ou direcional.

**Pendente:** validar as paletas em fundos escuros, daltonismo e diferentes tipos de gráfico.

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

As exceções conhecidas das cores Orange, Teal e Gold com texto branco devem permanecer documentadas.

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

Um modo OLED dedicado pode ser considerado futuramente, sem ser obrigatório nesta versão.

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

Situação depois da revisão 2.0.2:

| Item | Situação | Onde |
|---|---|---|
| Estilo do selecionado | Resolvido em 2.0.2: um estilo por tipo | 8.2 |
| Containers das famílias | Revisados em 2.0.2: mais claros e suaves | 2.5 |
| Texto desabilitado | Resolvido: 38% + película de 12% + sem cor | 3.4 |
| Bordas e divisores | Resolvido: escala nova com `border.control` de 3:1 | 3.5 |
| Bordas Wine e Abyssal | Resolvido | 2.5 |
| Contraste geral | Recalculado (tabelas 3.4 e 3.5) | 3.4, 3.5 |
| Exceções Orange, Teal e Gold | Aceitas e registradas | 2.3 |
| Paletas de gráficos | Aprovadas; revisadas para fundo escuro | 10.5 |
| Tipografia | Aprovada | 5 |
| Densidades | Regras de toque definidas | 4.5 |
| Estados combinados | Ordem e aparência definidas | 7.2 |
| Movimento | Curvas, saída e movimento reduzido definidos | 6.2 |
| Scrim | 56% | 3.3 |
| Breakpoints e grades | Classes de janela definidas | 9.1 |
| Light Theme | Fora do escopo ativo | — |
| OLED | Opção de base preta (2.0.2) | 3.2 |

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
