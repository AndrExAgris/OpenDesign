# Análise do Open Design 2.0 com a WCAG AAA como referência

Dezembro de 2026, sobre a revisão 2.0.5. As decisões tomadas a partir dela estão logo abaixo e foram aplicadas na 2.0.6. Este documento traz a situação atual, o que a norma ou as boas práticas pedem, as opções e uma recomendação para cada ponto. As duas propostas ainda em decisão têm amostra no site, no capítulo **"Propostas em aberto"**, que só aparece com a versão 2.0 selecionada. Os números das seções abaixo descrevem a 2.0.5, antes das mudanças.

Como os números foram obtidos:

- Contraste pela fórmula da WCAG 2.2 (luminância relativa).
- Ajustes de cor em OKLCH: a luminosidade baixa e a matiz fica a mesma. O croma só diminui quando a cor sai do sRGB.
- Daltonismo simulado com as matrizes de Machado, Oliveira e Fernandes (2009), severidade total.
- Distância entre cores em OKLab (ΔE × 100). Abaixo de 10, as cores ficam difíceis de separar em marcas pequenas; abaixo de 5, se confundem.

O que a AAA pede, em resumo:

| Critério | Nível | Pede |
|---|---|---|
| 1.4.3 Contraste mínimo | AA | 4,5:1 para texto; 3:1 para texto grande |
| 1.4.6 Contraste aumentado | AAA | 7:1 para texto; 4,5:1 para texto grande |
| Texto grande | — | 24 px ou mais, ou 18,66 px (14 pt) ou mais em negrito |
| 1.4.11 Contraste não textual | AA | 3:1 para limites de controles, ícones necessários e partes de gráficos (não há versão AAA) |
| 2.4.13 Aparência do foco | AAA | Área do indicador ≥ perímetro de 2 px do componente; 3:1 entre os mesmos pixels com e sem foco |
| 2.4.12 Foco não coberto (aprimorado) | AAA | Nenhuma parte do componente focado coberta por conteúdo do autor |
| 1.4.8 Apresentação visual | AAA | Linhas de até 80 caracteres, sem justificar, entrelinha ≥ 1,5 nos parágrafos, espaço entre parágrafos ≥ 1,5 × a entrelinha, texto a 200% sem rolagem horizontal |
| 2.5.5 Tamanho do alvo (aprimorado) | AAA | 44 × 44 px |

---

## Decisões (dezembro de 2026)

Aplicadas na revisão 2.0.6 (registro na seção 19 da especificação):

- Laranja `#E85D02`, Verde-petróleo `#01A796` e Dourado `#AC821F`, com hover e pressionado recalculados. As três ficam no AA para texto grande, como exceções ao AAA.
- Foco confirmado, texto da 3.5 corrigido e `scroll-padding` documentado; item de menu marcado só com ✓.
- Critérios de contorno (seção 3 abaixo), contorno do que flutua a 12% e 16%, snackbar com sombra alta.
- Escala OLED `#000000` / `#151515` / `#1F1F1F` / `#2E2E2E`.
- Regras de gráficos, com a ordem de cores refinada: com "Outros" em cinza no fim, 5 partes ficam em 2, 1, 3, 5, 7.
- Tamanho de tela (9.1), matriz de estados (7.2), densidade e tipografia (5.3 e 5.4).

Em decisão, com amostra no site (capítulo "Propostas em aberto"):

- Rótulo dos botões preenchidos em 19 px/700.
- Erro sobre superfície elevada: vermelho mais claro (`#FF95A2`) ou faixa de erro com texto branco.

---

## 1. Contraste das cores de ação

### Situação atual

O texto dos botões preenchidos é branco, em `label.lg` (14 px, peso 500). Pela norma, isso é texto normal.

| Família | Cor | Branco sobre a cor | AA texto (4,5) | AAA texto (7) | AAA texto grande (4,5) | Hover | Pressionado |
|---|---|---:|:-:|:-:|:-:|---:|---:|
| Laranja | `#F56819` | **3,05** | não | não | não | 3,23 | 3,65 |
| Verde-petróleo | `#20C2AF` | **2,23** | não | não | não | 2,36 | 2,61 |
| Dourado | `#B58B2B` | **3,14** | não | não | não | 3,34 | 3,76 |
| Violeta | `#8462C6` | 4,62 | sim | não | sim | 4,94 | 5,62 |
| Ameixa | `#AC579A` | 4,58 | sim | não | sim | 4,87 | 5,54 |
| Esmeralda | `#18865B` | 4,57 | sim | não | sim | 4,89 | 5,53 |
| Samambaia | `#657D50` | 4,56 | sim | não | sim | 4,83 | 5,51 |
| Cobre | `#AC604C` | 4,63 | sim | não | sim | 4,92 | 5,61 |
| Aço | `#5E7793` | 4,63 | sim | não | sim | 4,91 | 5,60 |
| Grafite | `#6B7681` | 4,63 | sim | não | sim | 4,91 | 5,60 |
| Vinho | `#BE5169` | 4,59 | sim | não | sim | 4,90 | 5,56 |
| Azul abissal | `#3E7AA8` | 4,61 | sim | não | sim | 4,89 | 5,56 |

Leitura:

- **Nove famílias** foram calibradas para ficar logo acima de 4,5:1. Passam no AA e passam no AAA **se o texto for grande**. Com o texto atual, de 14 px, não chegam ao AAA.
- **Laranja e Dourado** (≈3:1) passam só no AA para texto grande.
- **Verde-petróleo** (2,23:1) não passa em nenhum nível, nem com texto grande.

### Opções

**A. Escurecer todas até 7:1 (AAA com o texto atual).** O quanto a luminosidade precisa cair (ΔL, em pontos de OKLCH):

| Família | Cor a 7:1 | ΔL |
|---|---|---:|
| Nove calibradas | `#6845A6` (Violeta), `#006643` (Esmeralda)… | ≈ 10 |
| Laranja | `#993B01` | 20,7 |
| Dourado | `#735402` | 19,4 |
| Verde-petróleo | `#00645A` | 28,1 |

É uma troca de paleta, não um ajuste pequeno: as cores ficam escuras e perdem o brilho. **Não recomendo.**

**B. Texto grande nos botões preenchidos, sem mexer na cor.**

- O rótulo passa de 14 px/500 para **19 px/700**. 18,66 px em negrito já conta como texto grande; 19 px é o arredondamento seguro, e 700 evita a discussão sobre se 600 conta como negrito.
- Com isso, as **nove famílias calibradas passam no AAA sem nenhuma mudança de cor**.
- Custos:
  - O botão fica mais pesado.
  - Na densidade compacta (botão de 32 px), 19/24 cabe, mas fica justo.
  - Botões lado a lado ocupam mais largura: "Salvar orçamento" vai de cerca de 120 px para 165 px.
- Onde aplicar: só onde há texto branco sobre a cor de ação.
  - Botão primário e FAB estendido.
  - Dia escolhido no calendário (`.calendar-grid [aria-pressed]`, hoje 14 px/600).
  - Qualquer selo pequeno com texto sobre a cor de ação.
- Elementos pequenos não podem virar texto grande. Neles, a recomendação é trocar o fundo de ação pelo container da família, com o texto do container (5,8 a 7,1:1, ver 1.4).

**C. Menor ajuste de cor só nas três famílias abaixo de 4,5.** O que cada degrau custa:

| Família | 3,0:1 | 3,5:1 | 4,0:1 | 4,5:1 |
|---|---|---|---|---|
| Laranja | já está (`#F56819`) | `#E85D02` (ΔL 3,5) | `#D75601` (ΔL 7,1) | `#CA5000` (ΔL 9,9) |
| Verde-petróleo | `#01A796` (ΔL 7,9) | `#019A8A` (ΔL 11,7) | `#028F80` (ΔL 15,0) | `#018578` (ΔL 17,9) |
| Dourado | já está (`#B58B2B`) | `#AC821F` (ΔL 2,9) | `#A1780B` (ΔL 6,3) | `#987000` (ΔL 9,0) |

Hover e pressionado andam junto, com a mesma diferença de luminosidade de hoje:

| Ajuste | Repouso | Hover | Pressionado |
|---|---|---|---|
| Laranja a 3,5 | `#E85D02` | `#E15A01` (3,71) | `#D45202` (4,19) |
| Laranja a 4,5 | `#CA5000` | `#C34D02` (4,79) | `#B74601` (5,40) |
| Verde-petróleo a 3,0 | `#01A796` | — | — |
| Verde-petróleo a 3,5 | `#019A8A` | `#039585` (3,72) | `#008C7D` (4,16) |
| Dourado a 4,5 | `#987000` | `#926C00` (4,81) | `#886402` (5,43) |

Referência de escala: o Laranja pressionado de hoje (`#E55900`) está a ΔL 4 do repouso, e quase ninguém percebe essa diferença como "outra cor". Até ΔL 4 é imperceptível como identidade; de 7 a 10 já se nota que a cor ficou mais queimada; de 15 para cima, a família muda.

**D. Alternativas que não mexem na cor nem no tamanho**, com motivo para cada uma:

- **Contorno escuro nas letras (halo).** A WCAG mede contra o fundo imediato; um halo de 1 px pode ser aceito como "fundo", mas não há consenso. Fica feio em 14 px. Não recomendo.
- **Botão primário tonal nessas famílias** (container da família com texto claro, como o secundário). Resolve o contraste (6,0 a 8,1:1), mas o primário perde o destaque. Só faz sentido se a família virar "só de acento".
- **Cor de ação só em ícones e bordas**, com o texto fora da cor. Muda o padrão de botão e não recomendo.

### Recomendação

1. **Adotar B (texto grande, 19 px/700) nos botões preenchidos.** Isso resolve o AAA nas nove famílias sem mudar nenhuma cor.
   - Na compacta, o rótulo pode ficar em 16 px/600. Aí vale só o AA, e isso fica documentado como exceção de interfaces densas com mouse.
2. **Laranja:** escurecer para **`#E85D02` (3,5:1, ΔL 3,5)**. Fica praticamente igual e dá folga sobre o 3:1, que hoje está no limite (3,05). Com texto grande, passa no **AA**; o AAA fica como exceção declarada.
   - Para chegar ao AAA seria preciso `#CA5000` (ΔL 9,9), que já é um laranja queimado. Está ao lado do atual no site, para você decidir.
3. **Verde-petróleo:** escurecer para **`#01A796` (3:1, ΔL 7,9)**, o mínimo para passar no AA com texto grande. Hoje ele não passa em nada.
   - Acima disso (`#019A8A`, 3,5:1), o verde-petróleo começa a ficar fechado. O AAA fica como exceção declarada.
4. **Dourado:** não está entre as exceções que você aceitou. O menor ajuste que o leva ao AAA com texto grande é **`#987000` (4,5:1, ΔL 9,0)**, e ele fica mais mostarda. Se isso mudar demais a identidade, a alternativa é tratá-lo como o Laranja: `#AC821F` (3,5:1, ΔL 2,9) e exceção declarada. **Decisão sua.**

### 1.4. Outros pares de texto que o AAA atinge

Encontrados durante a medição e fora do pedido, mas relevantes.

| Par | Contraste | Situação |
|---|---:|---|
| Erro (`#FF6478`) sobre `surface.elevated` (diálogo, menu, folha) | **3,63** | **Falha até no AA** |
| Erro sobre `container-high` | **4,36** | **Falha no AA** |
| Info (`#55B2FF`) sobre `elevated` | 4,54 | AA no limite |
| Texto terciário (`#ADADAD`) sobre `elevated` | 4,62 | AA; não AAA |
| Texto secundário sobre `elevated` | 6,13 | AA; não AAA |
| Acento sobre `container` (Laranja 6,85; Ameixa 6,76; Vinho 5,79; Azul abissal 6,39…) | 5,8–7,5 | AAA só em parte |
| Texto do container sobre o container da família | 5,76–7,12 | AAA só em Grafite |

Recomendação:

- Corrigir o erro sobre superfícies elevadas, porque é falha AA. Há duas saídas: uma variante `feedback.error.on-elevated` mais clara (`#FF95A2` dá 4,97:1 sobre `elevated` e 5,97:1 sobre `container-high`) ou mensagens de erro em diálogos sempre sobre o fundo de aviso.
- Para AAA, o terciário fica restrito ao `base` (7,91) e o texto de dados usa o secundário.
- Os textos de container passariam a ser revisados com meta de 7:1, num passo à parte.

---

## 2. Foco

### Situação atual

- Anel branco de 2 px.
- Por padrão, ele fica **2 px para fora** (`outline-offset: 2px`).
- Nos itens encostados (linhas de lista, menu, abas, células, itens de navegação e segmentado), fica **para dentro**: `outline-offset: -2px`. Com 2 px de espessura, isso o desenha encostado na borda externa do item, do lado de dentro.

### O que a norma pede (2.4.13, AAA)

> "is at least as large as the area of a 2 CSS pixel thick perimeter of the unfocused component … and has a contrast ratio of at least 3:1 between the same pixels in the focused and unfocused states."

O documento de entendimento do W3C diz ainda:

- O menor indicador de 2 px que passa é o que fica "inside the component against the component's outer edge".
- Indicadores afastados da borda para dentro precisam de 3 px.
- Para retângulo arredondado, a área mínima é `4h + 4w − (16 − 4π)r`.

### Verificação

| Variante | Área | Contraste entre os mesmos pixels (com × sem foco) | 2.4.13 |
|---|---|---|:-:|
| 2 px para fora, afastado 2 px | Maior que o perímetro (fica em volta) | Branco × fundo: 17,8 (base), 14,4 (container), 10,4 (elevado), 21,0 (OLED) | **Passa** |
| 2 px para dentro, encostado na borda (−2 px) | Igual ao perímetro de 2 px, que é o caso-limite aceito | Branco × fundo do item: 14,4 (container), 10,4 (elevado), 7,2 a 8,1 (containers de família) | **Passa** |

Os dois passam. O anel acompanha o raio, porque o `outline` segue o `border-radius` nos navegadores atuais, então a área de canto arredondado também confere.

**Correção necessária no documento da 2.0:** a seção 3.5 diz que o anel interno "não é suficiente para o AAA". Isso está errado para o −2 px. Ele só seria insuficiente se ficasse afastado da borda.

### Um caso que falha

`.menu-item[aria-checked="true"]` desenha uma borda interna de 2 px na cor de acento, exatamente onde entra o anel para dentro. Os pixels mudam de acento para branco: 2,1:1 no Laranja, 1,9:1 no Verde-petróleo e 2,0:1 no Dourado. Fica abaixo de 3:1.

- Opção 1: o item de menu marcado passa a usar ✓ à esquerda em vez da borda.
- Opção 2: só nesse item, o anel vai para fora.

**Recomendação:** opção 1, que também é a convenção de menus (U5).

### 2.4.12 (foco não coberto, AAA)

A regra já existe na 3.5 ("role com margem"). Falta torná-la verificável:

- `scroll-padding-top` = altura da barra superior + 8 px.
- `scroll-padding-bottom` = barra inferior ou folha aberta + 8 px.
- Snackbar e FAB não podem cobrir um item focado. Ao focar algo embaixo deles, a página rola.

**Conclusão:** não precisa mudar o anel. Precisa corrigir o texto da 3.5, resolver o item de menu marcado e escrever o `scroll-padding`.

---

## 3. Bordas

### Situação atual

- A regra (3.5) diz: "bordas de 2 px; divisores de 1 px".
- Na prática, todo contêiner que herda a borda da 1.3 ganha 2 px em `border.subtle`:
  - envólucro de tabela, capa de mídia, bloco de código, caixa de leitura, região, estado vazio tracejado.
- O cartão informativo tem 1 px + sombra baixa.
- Medi na página da 2.0, fora das amostras de estado: os contornos completos aparecem em tabela (2 px), capa de mídia (2 px), bloco de código (2 px), estado vazio (2 px tracejado, na cor de controle), cartão informativo (1 px + sombra) e no que flutua (1 px translúcido + sombra).
- Somado ao fundo `container` (1,24:1 sobre a base), cada um desses vira uma "caixa dentro da caixa".

### O que a norma e as boas práticas pedem

- A **WCAG 1.4.11** só exige contorno (3:1) quando **o limite identifica um componente interativo**: campo, caixa de seleção, botão sem preenchimento. Contêineres de conteúdo não precisam de contorno para serem acessíveis.
- Gestalt (seção 21, U13): proximidade e região comum já agrupam. Contorno é o recurso mais forte, e usá-lo em tudo apaga a hierarquia.
- O Material 3 usa contorno só no cartão "outlined", como variante. O padrão é o cartão preenchido, sem borda. O Carbon separa por camadas de superfície e só contorna controles.

### Proposta de critérios

Na ordem: usar o primeiro recurso que resolve.

| Situação | Recurso | Contorno? |
|---|---|---|
| Grupo de itens relacionados na mesma superfície | Espaço: 8 a 12 px dentro do grupo, 24 a 32 px entre grupos | Não |
| Bloco que precisa se destacar do fundo (cartão, painel, lista de ajustes) | Diferença de superfície: `container` sobre `base` | Não |
| Bloco dentro de um bloco (cabeçalho de tabela, trilho, chip) | `container-high` sobre `container` | Não |
| Itens em sequência na mesma superfície (linhas de lista, tabela) | Divisor de 1 px `border.subtle`, só entre itens, com recuo à esquerda quando há ícone | Só divisor |
| Contêiner na **mesma** superfície do vizinho (ex.: dois painéis `container` encostados) | Contorno de **1 px** `border.subtle` | Sim, 1 px |
| Contêiner interativo inteiro (cartão clicável) | Superfície + hover; contorno 1 px só se estiver sobre a mesma superfície | Só se preciso |
| Controle cujo limite precisa ser visto (campo, caixa, opção, botão contornado) | `border.control`, 3:1 (1.4.11) | **Sim, 2 px** (como hoje) |
| O que flutua (menu, diálogo, folha, snackbar) | Superfície elevada + contorno translúcido de 1 px + sombra | Sim, 1 px translúcido |
| Imagem sobre a superfície (capa, foto) | Nada; a imagem já tem limite. Contorno de 1 px a 8% só se a imagem puder ser escura como o fundo | Raro |
| Estado vazio | Espaço e ícone; sem tracejado (o tracejado lembra área de soltar arquivo) | Não |

Regras curtas:

1. **Contorno de contêiner é 1 px, nunca 2.** O 2 px fica para controles e para a faixa de ênfase dos avisos (4 px).
2. **Nunca contorno e sombra juntos em contêiner integrado.** Isso sai do cartão informativo: hoje ele tem os dois, herdados da 1.3.
3. **No máximo um nível de contorno visível por região.** Contêiner contornado dentro de contêiner contornado é sinal de que falta espaço, não borda.
4. A área tracejada fica reservada para "soltar arquivo aqui" (22.2.4).

### Recomendação

Adotar os critérios acima. O impacto na 2.0:

- Envólucro de tabela, capa, bloco de código e caixa de leitura: 2 px para 0 ou 1 px.
- Cartão informativo: sem sombra.
- Estado vazio: sem tracejado.

Antes e depois estão no site.

---

## 4. Scrim e sombras

### Medição

O scrim é preto a 56%. A superfície flutuante é `elevated` (`#404040`), com contorno branco a 8% e sombras de duas camadas.

| Sobreposição | Atrás dela | Padrão: superfície × o que está atrás | OLED atual | OLED proposto (seção 9) |
|---|---|---:|---:|---:|
| Diálogo, folha (com scrim) | base escurecida | 1,90 | 2,03 | 1,46 |
| Diálogo, folha (com scrim) | cartão `container` escurecido | 1,80 | 1,80 | 1,46 |
| Diálogo, folha (com scrim) | botão Laranja escurecido (`#6C2E0B`) | **1,00** | **1,00** | 1,00 |
| Menu, popover, snackbar (sem scrim) | base | 1,71 | 2,03 | 1,55 |
| Menu, popover, snackbar (sem scrim) | `container` | **1,38** | 1,38 | 1,28 (sobre `#151515`) |

Sombra (a camada curta, 40%, no pixel logo abaixo da borda):

| Fundo | Pixel da sombra | Contraste com o fundo |
|---|---|---:|
| Base `#181818` | `#0E0E0E` | 1,08 |
| `container` | `#191919` | 1,22 |
| OLED | `#000000` | **1,00 (invisível)** |

Contorno de 1 px do que flutua, com o branco a 8%, 12% ou 16%, medido contra o que está fora:

| Contorno | Sobre `elevated`, contra `container` | Contra a base | Contra o OLED |
|---|---:|---:|---:|
| 8% (atual) | 1,76 | 2,18 | 2,58 |
| 12% | 1,98 | 2,45 | 2,90 |
| 16% | 2,23 | 2,76 | 3,27 |

### Leitura

- **Diálogo e folha estão bem no padrão.** O scrim a 56% deixa o texto de trás com cerca de 3,7:1, ainda lido como contexto mas sem competir, e o modal se separa com 1,8 a 1,9:1.
- **Sobre uma cor de ação escurecida, a separação depende só do contorno.** A superfície do modal e o laranja escurecido têm a mesma luminância (1,00). Os 8% de contorno são pouco nesse caso.
- **Menu, popover e snackbar sobre `container`** (1,38) são o caso mais fraco. A sombra quase não ajuda (1,22), e o contorno a 8% dá 1,76.
- **No OLED, sombra não existe.** Tudo depende de superfície e contorno. Com a escala atual, o salto `#000` → `#404040` (2,03) é o "contraste exagerado" que você notou. Com a escala proposta na seção 9, a separação fica parecida com a do padrão, mas só se o contorno ficar mais forte.

### Opções

1. Manter tudo e aceitar o caso fraco.
2. Subir o contorno do que flutua de 8% para 12%.
3. Subir o contorno para 12% no padrão e 16% no OLED, onde a sombra não ajuda.
4. Snackbar no tom inverso (claro sobre escuro). O Material usa assim, e ele se destaca de qualquer fundo. Muda a identidade escura do sistema; não recomendo.

### Recomendação

- **Scrim:** manter 56% nos dois modos. No OLED a base já é preta, e o scrim atua sobre os containers e as cores, que é o que precisa ser apagado.
- **Contorno do que flutua:** **12% no padrão e 16% no OLED**. É a única peça que funciona contra fundo colorido e no preto.
- **Sombras:** manter os valores, mas declarar na 3.6 que, no OLED, a sombra é decorativa e não conta para a separação.
- **Snackbar:** usar `shadow.high` em vez de `medium`. Ele aparece sobre qualquer coisa, inclusive cartões `container`.

---

## 5. Paletas de gráficos

### Categórica (7 cores)

Contraste com o fundo (1.4.11 pede 3:1 para partes de gráfico):

| Série | 1 `#EE7733` | 2 `#007DC5` | 3 `#33BBEE` | 4 `#EE3377` | 5 `#DF3813` | 6 `#009988` | 7 `#BBBBBB` |
|---|---:|---:|---:|---:|---:|---:|---:|
| Base | 6,19 | 4,01 | 8,02 | 4,55 | 3,98 | 5,00 | 9,25 |
| `container` | 5,00 | **3,24** | 6,48 | 3,67 | **3,22** | 4,04 | 7,48 |
| OLED | 7,32 | 4,74 | 9,48 | 5,38 | 4,71 | 5,91 | 10,94 |

Todas passam no 3:1. As séries 2 e 5 ficam no limite sobre `container`.

Distância entre pares (ΔE × 100), com os piores casos por tipo de visão:

| Visão | Pares mais parecidos |
|---|---|
| Normal | 4 × 5 (rosa × vermelho): 11,2; 1 × 5: 11,9 |
| Protanopia | 3 × 7: 8,5; 1 × 6: 10,5 |
| Deuteranopia | **4 × 6: 6,2**; 4 × 5: 9,4; 1 × 5: 9,9 |
| Tritanopia | **4 × 5: 3,7**; **2 × 6: 4,3** |

Leitura:

- Em **linhas e barras com legenda**, a paleta funciona: a posição e o rótulo ajudam.
- O problema aparece onde **as cores ficam encostadas** (pizza, rosca, barras empilhadas) e na **ordem 1, 2, 3…**. Nela, 4 e 5 são vizinhas e quase iguais para tritanopes (3,7).
- Trocar uma cor não resolve. Testei 5 substitutas para a série 5, e o par 2 × 6 continua em 4,3 na tritanopia.
- **A ordem resolve.** Procurei, entre todas as ordens, a que maximiza a menor distância entre vizinhas, contando o fechamento do círculo da rosca, nos quatro tipos de visão:

| Fatias ou partes | Ordem recomendada | Menor distância entre vizinhas | Na ordem 1, 2, 3… |
|---|---|---:|---:|
| 5 | 1, 2, 7, 5, 3 | **22,0** | 3,7 |
| 6 | 1, 2, 5, 3, 4, 7 | 15,2 | 3,7 |
| 7 | 1, 2, 5, 6, 7, 4, 3 | 13,8 | 3,7 |

### Tamanhos pequenos, muitas séries e gráficos densos

- **Linhas finas e pontos pequenos perdem a cor.** Abaixo de 2 px de linha ou de 6 px de ponto, matizes próximas viram "uma linha colorida".
- **As séries 2 e 5 (3,2:1 sobre `container`) são as que somem primeiro** em marca pequena. Para linhas de 1 px, use as séries de maior contraste: 3, 7 e 1.
- **Muitas séries:** acima de 5, a cor deixa de ser a pista principal.
  - Acima de 7: agrupar em "Outros" ou usar pequenos múltiplos (um gráfico por série).
- **Denso (mapa de calor):** o passo 1 da sequencial (`#481D6F`) tem só 1,42:1 contra a base. Valores baixos parecem "vazio".
  - Usar o passo 1 só para zero.
  - "Sem dado" vira célula vazia com contorno de 1 px, nunca uma cor da escala.
  - Os degraus da sequencial são regulares (1,33 a 1,54:1 entre vizinhos). Bom.
- **Divergente:** os extremos ficam distantes do centro em todos os tipos de visão (ΔE 24 a 31). O par mais próximo é o dos meios-tons em protanopia (12,6), aceitável.

### Pizza, rosca e barras empilhadas

| Regra | Por quê |
|---|---|
| Até 5 partes; o resto vira "Outros", em cinza (série 7) e sempre por último | Acima de 5, a ordem segura já fica abaixo de 20 |
| Usar a **ordem recomendada** acima, não a numérica | Vizinhas distinguíveis em todos os tipos de visão |
| **Separador de 2 px na cor do fundo** entre fatias e entre partes da barra | Duas cores parecidas encostadas viram uma; o separador cria o limite |
| Valor e % na legenda ou no próprio pedaço, quando couber (> 8% do total) | Cor nunca é a única pista (1.4.1) |
| Na barra empilhada, a maior parte embaixo, com a mesma ordem em todas as barras | A comparação entre barras depende da ordem fixa |
| Pedaço selecionado: afastado 4 px ou com contorno branco de 2 px, sem trocar a cor | A cor é a identidade da série |
| Rosca, de preferência à pizza, com o total no centro | O anel deixa os ângulos mais fáceis de comparar e dá lugar ao total |

### Recomendação

- Manter as cores.
- Na seção 10, adicionar:
  - a ordem de uso para partes encostadas;
  - o separador de 2 px;
  - o limite de 5 partes;
  - espessura mínima de 2 px para linhas e 6 px para pontos;
  - a regra do mapa de calor (passo 1 só para zero).
- O site mostra a rosca e a barra empilhada nas duas ordens, com um seletor que simula os três tipos de daltonismo.

---

## 6. Mudanças de estrutura por tamanho de tela

### Situação atual

A 9.1 define as classes de largura do Material 3, as colunas e a navegação por classe. Falta dizer **o que decide** (largura, altura, tipo de entrada), **o que muda** além da navegação e **como mudar sem perder o estado**.

### Proposta: o que decide

| Sinal | Como ler (Web / Android) | Para que serve |
|---|---|---|
| Largura da janela | Media query em px / `WindowSizeClass` | Navegação global, número de painéis |
| Largura do **contêiner** | Container query / `BoxWithConstraints` | Tudo que é componente: cartão, formulário, tabela |
| Altura da janela | `max-height: 479px` / altura compacta | Celular deitado: barras mais baixas, trilho em vez de barra inferior |
| Tipo de ponteiro | `(pointer: coarse)` e `(hover: none)` | Alvos, densidade padrão, nada que dependa de hover |
| Teclado físico | Primeira tecla recebida / `Configuration.keyboard` | Mostrar atalhos |
| Dobra (dobráveis) | Viewport segments / `WindowLayoutInfo` | Dividir os painéis na dobra |
| **Orientação** | **Não usar sozinha** | A mesma orientação pode ser um celular ou um tablet; largura e altura já dizem o necessário |

O zoom de texto e da página muda a largura em px CSS. Com isso, a 200% um computador cai numa classe menor e o layout se adapta sozinho (1.4.10).

### Proposta: o que muda

| | Compacta < 600 | Média 600–839 | Expandida 840–1199 | Grande 1200–1599 | Extra grande ≥ 1600 |
|---|---|---|---|---|---|
| Navegação global | Barra inferior (3 a 5 destinos) | Trilho | Trilho; lateral recolhível | Lateral fixa | Lateral fixa |
| Altura compacta (< 480) | Trilho no lugar da barra inferior | Trilho | — | — | — |
| Barra superior | Título + até 2 ações; o resto em ⋮ | Título + até 3 ações | Busca no campo, visível | Busca no campo | Busca no campo |
| Painéis (lista e detalhe) | 1: a lista abre o detalhe em outra tela | 1 (2 só se ambos tiverem ≥ 360 px) | 2: lista de 360 px + detalhe | 2 + painel de apoio (filtros) opcional | 3: navegação, lista e detalhe |
| Colunas da grade | 4 | 8 | 12 | 12 | 12, conteúdo limitado a 1.200–1.400 px |
| Formulário | 1 coluna | 1 coluna | 1 coluna; 2 só para campos curtos relacionados (cidade e UF) | Igual | Igual |
| Tabela | Vira lista de cartões, ou rola na horizontal com a 1ª coluna fixa | Tabela com rolagem | Tabela | Tabela | Tabela |
| Diálogo com formulário | Tela cheia | Centralizado, até 560 px | Centralizado | Centralizado | Centralizado |
| Menu de muitas opções | Folha inferior | Popover | Popover | Popover | Popover |
| Ação principal flutuante (FAB) | Canto inferior direito, acima da barra | No topo do trilho | No trilho ou na barra superior | Na lateral ou na barra superior | Igual |
| Snackbar | Largura total − 16 px, acima da barra inferior | Até 560 px, centralizado | Inferior esquerdo, 344 a 672 px | Igual | Igual |
| Densidade padrão | Padrão (toque) | Padrão | Padrão; compacta se `pointer: fine` | Igual | Igual |
| Gráficos | Legenda embaixo, menos marcas no eixo, toque para ver o valor | Igual | Legenda ao lado, hover mostra o valor | Igual | Igual |

Regras de transição:

- Trocar de classe **nunca perde estado**: item escolhido, rolagem, texto digitado.
- Indo de 2 painéis para 1, o detalhe aberto vira a tela atual e Voltar leva à lista.
- Sem salto ao girar: a classe é recalculada uma vez, depois da rotação.
- Nada some só por ser tela pequena. O conteúdo vai para outra tela, folha ou menu, e continua alcançável.

### Recomendação

Substituir o texto da 9.1 pelas duas tabelas acima e pela regra "orientação não decide nada sozinha".

---

## 7. Combinação de estados

### Situação atual

A 7.2 tem a ordem de prioridade (desabilitado > erro > foco > selecionado > pressionado > hover) e oito exemplos. Faltam carregando × outros, desabilitado × erro, somente leitura × outros, e a ordem das camadas visuais.

### Proposta: camadas, de baixo para cima

1. **Preenchimento base** do componente.
2. **Seleção:** container da família ou marca (✓, indicador).
3. **Camada de interação:** hover 8%, pressionado 12%.
4. **Borda:** erro > ênfase (hover) > controle. Erro nunca é trocado pelo hover.
5. **Anel de foco** (branco, 2 px).
6. **Carregando:** indicador por cima do conteúdo ou no lugar dele.
7. **Desabilitado:** neutraliza tudo abaixo, menos o valor e a marca de seleção, que ficam visíveis em neutro.

### Matriz

Cada célula diz o que aparece quando os dois estados valem ao mesmo tempo.

| | Hover | Pressionado | Foco | Selecionado | Erro | Carregando | Somente leitura |
|---|---|---|---|---|---|---|---|
| **Desabilitado** | Nada muda | Nada muda | Não recebe foco; se precisar explicar o motivo, usa `aria-disabled` e recebe (ver E1 da revisão) | Película neutra; ✓ visível em cinza | Mensagem mantida em texto neutro; borda neutra | Não acontece: desabilitar cancela o carregamento | Não combinam: escolher um |
| **Hover** | — | Pressionado vence | Os dois: camada 8% + anel | Seleção + camada 8% | Borda de erro fica; camada 8% no fundo | Sem hover | Camada 8% só em cartão/linha clicável; campo não muda |
| **Pressionado** | | — | Camada 12% + anel | Seleção + camada 12% | Borda de erro fica | Não acontece | Não acontece |
| **Foco** | | | — | Seleção + anel | Borda de erro + anel | Anel fica no controle enquanto carrega; o foco não se perde | Anel; borda tracejada fica |
| **Selecionado** | | | | — | Seleção + borda e mensagem de erro (ex.: opção escolhida que ficou inválida) | Seleção nova aparece já, com indicador até confirmar; se falhar, volta e explica | Seleção visível sem camada de interação |
| **Erro** | | | | | — | Validando: borda de erro fica até o resultado; "Verificando…" troca a mensagem | Não combinam: somente leitura não valida |
| **Carregando** | | | | | | — | Pode: dado chegando num campo só de leitura (esqueleto no valor) |

Atributos que acompanham cada estado:

| Estado | Atributo |
|---|---|
| Desabilitado | `disabled` ou `aria-disabled="true"` |
| Erro | `aria-invalid="true"` + `aria-describedby` apontando a mensagem |
| Selecionado | `aria-selected`, `aria-pressed` ou `aria-checked`, conforme o papel |
| Carregando | `aria-busy="true"` no contêiner e o texto do estado numa região `role="status"` |
| Somente leitura | `readonly` ou `aria-readonly="true"` |

Exemplos:

- **Botão Salvar carregando com foco.** Largura mantida, rótulo trocado pela roda, anel visível e clique repetido ignorado. Ao terminar, o foco continua no botão.
- **Opção escolhida que ficou inválida.** Por exemplo, uma data que deixou de estar disponível. A seleção continua, aparece a borda de erro e a mensagem diz "Esse horário não está mais livre".
- **Campo com erro que fica desabilitado.** Por exemplo, um campo dependente quando outra opção é desmarcada. O erro deixa de valer: some a borda e a mensagem vira ajuda neutra, se ainda explicar algo.

### Recomendação

Substituir a tabela da 7.2 pela ordem de camadas e pela matriz. No site, a matriz pode virar uma grade de exemplos depois que você aprovar.

---

## 8. Densidade e tipografia

### Situação atual

- A densidade muda alturas e espaços, nunca o tamanho do texto do corpo (4.5).
- Entrelinhas:

| Token | Tamanho / linha | Entrelinha |
|---|---|---:|
| `body.lg` | 16/24 | 1,5 |
| `body.md` | 14/20 | 1,43 |
| `body.sm` | 12/16 | 1,33 |
| `label.md` | 12/16 | 1,33 |
| Editorial | 18/27 | 1,5 |

- Cabeçalho de tabela em `label.md` (12 px).
- Item de lista compacto com 40 px.

### O que pede a AAA (1.4.8, apresentação visual)

Vale para **blocos de texto**, não para rótulos de interface:

- Entrelinha ≥ 1,5 dentro do parágrafo.
- Espaço entre parágrafos ≥ 1,5 × a entrelinha.
- Até 80 caracteres por linha.
- Sem texto justificado.
- 200% sem rolagem horizontal.

### Problemas encontrados

1. **`body.md` e `body.sm` em parágrafo** (descrição de linha, toast, ajuda que quebra em 2 linhas) ficam abaixo de 1,5. Em rótulo de uma linha, não há problema.
2. **Item de lista compacto com duas linhas não cabe.** 40 px < 24 (título) + 20 (descrição). O componente cresce (`min-height`), e a lista compacta fica irregular.
3. **Cabeçalho de tabela de 12 px** com dados de 14 a 16 px inverte a hierarquia de leitura em telas densas. É o texto menor justamente o que orienta a leitura das colunas.
4. **Texto terciário em área densa**, como metadados de linha sobre `container` (6,4:1), não chega ao AAA. Com 12 px, fica difícil de ler.
5. Os 66 caracteres e o editorial em 1,5 estão bem; nada justificado.

### Opções e recomendação

| Ajuste | Proposta |
|---|---|
| Parágrafos em tamanho menor | Variante de parágrafo: `body.md` 14/**21** e `body.sm` 12/**18**. Os rótulos de uma linha continuam 14/20 e 12/16 |
| Espaço entre parágrafos | Margem de 1 em (16 px) entre parágrafos de 16/24: 24 + 16 = 40 ≥ 36 = 1,5 × 24 |
| Lista compacta | Uma linha: 40 px. Duas linhas: 56 px em qualquer densidade, como no Material |
| Cabeçalho de tabela | `label.lg` (14/20, 500) na padrão e na confortável; `label.md` só na compacta |
| Texto de dados em telas densas | Secundário (8,5:1 sobre `container`), nunca terciário; o terciário só para placeholder e metadado sobre `base` |
| Menor texto permitido | 12 px só para metadado de uma linha; nada de 11 px (`label.sm`) em informação necessária |
| Números | Algarismos tabulares em tabela e métrica (já é a regra); alinhados à direita |
| Compacta | Continua com 16 px no corpo; o que diminui é o espaço. Linha de tabela compacta: 36 px com texto de 14/20 |

O site mostra a mesma tabela densa, atual e proposta, nas três densidades.

---

## 9. Tema OLED

### Situação atual

O OLED só troca a base (`#181818` → `#000000`). As outras camadas continuam iguais.

| Camada | Padrão | OLED atual | Degrau (padrão) | Degrau (OLED atual) |
|---|---|---|---:|---:|
| Base | `#181818` | `#000000` | — | — |
| Container | `#2A2A2A` | `#2A2A2A` | 1,24 | **1,46** |
| Container alto | `#343434` | `#343434` | 1,15 | 1,15 |
| Elevado | `#404040` | `#404040` | 1,20 | 1,20 |

O primeiro degrau fica 18% mais forte que no padrão (1,46 contra 1,24). Elevado sobre a base vai a 2,03, e no preto a diferença parece ainda maior: o olho se adapta ao escuro, e o OLED não tem a luz de fundo que suaviza a borda.

Escurecer todas as camadas pela mesma diferença (L − L da base) dá `#000`, `#010101`, `#050505`, `#0E0E0E`. Degraus de 1,01 a 1,06 são invisíveis e somem no "preto esmagado" das telas OLED em brilho baixo. Isso confirma o que você viu: escala proporcional não resolve.

### Proposta: escala própria do OLED

Com dois critérios:

- Os **degraus entre camadas ficam como no padrão** (1,11 a 1,24).
- **A primeira camada fica acima da faixa em que o OLED esmaga os pretos** (cerca de `#121212`; o Material usa `#121212` como superfície do tema escuro por esse motivo).

| Camada | OLED proposto | L (OKLCH) | Degrau | Padrão (para comparar) |
|---|---|---:|---:|---:|
| Base | `#000000` | 0 | — | — |
| Container | `#151515` | 0,196 | 1,15 | 1,24 |
| Container alto | `#1F1F1F` | 0,239 | 1,11 | 1,15 |
| Elevado | `#2E2E2E` | 0,301 | 1,21 | 1,20 |

Texto sobre a escala proposta:

| Texto | Base | Container | Alto | Elevado |
|---|---:|---:|---:|---:|
| Primário | 19,1 | 16,6 | 15,0 | 12,4 |
| Secundário | 12,4 | 10,8 | 9,8 | 8,0 |
| Terciário | 9,4 | 8,1 | 7,3 | 6,1 |
| Erro | 7,4 | 6,4 | 5,8 | 4,8 |
| Info | 9,2 | 8,0 | 7,2 | 6,0 |

Todo o texto melhora em relação ao padrão. O erro sobre elevado sobe de 3,6 para 4,8 e passa a cumprir o AA.

Bordas sobre a escala proposta:

| Borda | Base | Container | Alto | Elevado |
|---|---:|---:|---:|---:|
| `border.control` | 4,89 | 4,25 | 3,84 | 3,16 |
| `border.subtle` | 1,87 | 1,63 | 1,47 | 1,21 |
| `border.default` | 2,69 | 2,34 | 2,11 | 1,74 |

O controle continua acima de 3:1 em todas as camadas. A borda de controle não precisa mudar.

O que mais muda no OLED:

- **Contorno do que flutua a 16%** (seção 4), porque a sombra não aparece.
- **Os containers de família continuam iguais.** O container Laranja sobre o preto dá 2,59, contra 2,19 no padrão: um pouco mais forte, aceitável. Se incomodar, a opção é um container OLED com ΔL −3, num segundo passo.
- **Scrim:** igual (56%).
- **Validar no Galaxy S20 FE e no Galaxy A24** (os dois têm tela AMOLED), com brilho no mínimo: `#151515` precisa continuar distinguível do preto. Se não estiver, a alternativa é `#181818`, `#222222`, `#313131` (degraus 1,18; 1,12; 1,20).

### Recomendação

Adotar a escala `#000000` / `#151515` / `#1F1F1F` / `#2E2E2E` no OLED, com o contorno do que flutua a 16%, e validar nos dois aparelhos.

---

## Decisões que preciso de você

1. **Botões com texto grande (19 px/700)** para chegar ao AAA sem mudar as nove famílias calibradas? E a compacta fica em AA, com o rótulo em 16 px/600?
2. **Laranja:** `#E85D02` (quase igual, AA com texto grande) ou `#CA5000` (AAA, mais queimado)?
3. **Verde-petróleo:** `#01A796` (o mínimo para AA com texto grande) está aceitável como "escurecer um pouco"?
4. **Dourado:** `#987000` (AAA com texto grande, mais mostarda) ou `#AC821F` com Dourado como exceção, igual ao Laranja?
5. **Erro sobre superfícies elevadas** (falha AA hoje): uma cor de erro mais clara para diálogos e menus, ou as mensagens de erro sempre sobre o fundo de aviso?
6. **Critérios de borda** da seção 3, com contorno de contêiner em 1 px e sem contorno + sombra juntos?
7. **Contorno do que flutua:** 12% no padrão e 16% no OLED?
8. **Escala OLED** proposta, sujeita ao teste nos aparelhos?
9. **Regras de gráficos:** ordem para partes encostadas, separador de 2 px e até 5 partes?
10. **Seções 6, 7 e 8:** posso substituir o texto da 9.1, da 7.2 e da 5.4 pelas propostas?
