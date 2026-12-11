# Revisão geral do Open Design 2.0

**Feita em:** dezembro de 2026, sobre a revisão 2.0.3.
**Escopo:** especificação (`docs/open-design-2.0.md`), tokens (`v2/tokens-2.0.*` e o gerador), tema (`v2/tema-2.0.css`) e site de amostra (`site/`).
**Situação:** nada daqui foi aplicado. A ideia é trabalhar os pontos aos poucos.

**Atualização (2.0.4):** com as regras de produto (seção 21 da especificação), o site 2.0 passou a cobrir parte de K1 (espaço livre sob o FAB), K2 (nomes inteiros com hífen), K8 (abas esmaecem na borda) e X1 (legenda e rótulo do gráfico do painel). Na especificação, os itens continuam abertos até virarem regra de componente.

## Como ler

- Cada item tem um código (C3, S1, E1…), para ser citado depois.
- Dentro de cada tema, os itens estão por prioridade:
  - **Alta:** erro, contradição ou falha de acessibilidade que já aparece no uso.
  - **Média:** lacuna da especificação que vai gerar decisões diferentes em cada projeto.
  - **Baixa:** texto, limpeza ou detalhe.
- Os contrastes foram medidos com a fórmula da WCAG sobre os valores atuais dos tokens.
- A parte final traz a comparação com outros design systems, as sugestões e as perguntas para você.

---

# 1. Cores

## Alta

**C1. Vermelho de erro reprova sobre as superfícies mais claras.** `#FF6478` dá 6,2:1 na base e 5,0:1 no container, mas 4,4:1 no container alto e 3,6:1 na elevada. A elevada é a superfície de menus, diálogos e folhas, então o "Excluir" do menu e uma mensagem de erro dentro de diálogo ficam abaixo dos 4,5:1 de texto comum. Hoje a cor de erro é uma só para todas as superfícies.

**C2. Acento do Vinho reprova na superfície elevada.** O acento `#E58A9F` dá 4,2:1 na elevada; o Azul abissal fica no limite (4,6:1). Botão terciário, link ou item ativo de menu dentro de diálogo, no Vinho, ficam abaixo de 4,5:1. As outras famílias ficam entre 4,9 e 5,5:1.

**C3. A cor secundária é sempre Verde-petróleo, e isso não está escrito em lugar nenhum.** Nos tokens, `action-secondary-*`, `accent-secondary-*` e `container-secondary-*` apontam fixos para Teal. A especificação não define o que é "secundária" nem onde ela se usa. Na 1.3, a tela Aparência deixava escolher a cor secundária. Com a família Verde-petróleo escolhida, primária e secundária ficam iguais.

## Média

**C4. Cores semânticas sem papéis completos.** A seção 2.6 define uma cor por papel. O fundo dos avisos existe só no CSS, como mistura de 16% sobre o container (`color-mix`), com o comentário "derivado: a 2.0 só define a cor". Não estão especificados:
- O container semântico e o texto sobre ele.
- O texto sobre a cor sólida (o token `on-solid` existe, a especificação não diz).
- O comportamento sobre a superfície elevada (aviso dentro de diálogo).
- O botão destrutivo: preenchido em vermelho com texto escuro, contornado ou terciário?

O `color-mix` também não existe no Compose; o Android precisa de valores fixos.

**C5. Hover e pressionado das ações ainda marcados como experimentais.** A seção 7.4 diz "referências experimentais" e "a matriz deve ser validada". Elas estão em uso no site desde a 2.0.

**C6. Espaço de cor declarado diferente do usado.** A seção 2.1 recomenda OKLCH, mas os containers (2.5) e as superfícies (3.2) foram calculados em CIELAB (L*). As duas medidas dão números diferentes para a mesma cor. Convém escolher uma e alinhar o texto.

**C7. Não há escala tonal por família.** Cada família tem 6 valores escolhidos à mão: ação, hover, pressionado, acento, container e texto do container. A seção 4.2 cita `primitive.color.orange.500` e uma escala de 50 a 900 que não existe. Sem a escala, cada papel novo exige escolher cor à mão nas 12 famílias. Exemplos de papéis que vão faltar:
- Hover do container.
- Borda cromática.
- Container sobre a elevada.
- Uma versão de contraste alto.

**C8. "Bordas Wine e Abyssal: resolvido" aponta para o nada.** A tabela da seção 16 remete para a 2.5, que não fala mais de bordas, e não existe token de borda cromática. Ou a pendência deixou de existir (as bordas usam o acento), ou falta o token.

**C9. A cor 1 da paleta categórica quase repete a cor de ação Laranja.** `#EE7733` contra `#F56819`. No exemplo de finanças, a barra "Mercado" fica ao lado do FAB laranja e parece ter relação com a ação. A cor 7 (`#BBBBBB`) lê como "desabilitado" ou "outros". Ela pode ser reservada para "outros", mas isso precisa estar escrito.

**C10. Validação das paletas de dados nunca foi feita.** A seção 10.6 ainda diz "Pendente: validar as paletas em fundos escuros, daltonismo e diferentes tipos de gráfico". A parte de fundo escuro foi feita na 2.0.1; a simulação de daltonismo não. O comentário do tema também diz "pendente de validação".

**C11. Na superfície elevada, o container selecionado quase some.** Os containers dão de 2,0 a 2,5:1 contra a base, o que é bom. Contra a elevada, porém, dão só 1,15 a 1,44:1, então um item selecionado num menu depende inteiramente do ✓. A regra da marca obrigatória cobre isso, mas vale registrar como limite.

## Baixa

**C12.** A seção 2.4 diz "valores aprovados como referência": aprovados ou referência? O mesmo vale para a seção 10, com "aprovadas como propostas".

**C13.** No gerador, o seletor `[data-categoria="teal"], [data-categoria="teal"]` está duplicado. As outras famílias têm um apelido em português (laranja, roxo…); falta o do Verde-petróleo.

**C14.** Os cinzas primitivos estão fora de ordem: `gray-750` (`#3B3B3B`, L* 25) é mais escuro que `gray-800` (`#404040`, L* 27), mas tem número menor. Como `850` e `900` são mais escuros que `800`, o número deixou de dizer qual cinza é mais claro.

---

# 2. Superfícies, bordas e profundidade

## Alta

**S1. A borda de controle perde os 3:1 dentro de diálogos e cartões.** `border.control` (`#7A7A7A`) dá:

| Superfície | Contraste |
|---|---:|
| Base | 4,1 |
| Container | 3,3 |
| Container alto | 2,9 |
| Elevada | 2,4 |

Na prática, um campo, caixa de seleção ou interruptor dentro de diálogo ou folha inferior (elevada) ou dentro de um cartão com container alto fica abaixo do mínimo da WCAG 1.4.11. O Carbon resolve com tokens por camada (`field-01/02/03`, `border-strong-01/02/03`); o Atlassian, com `color.border.input` calibrado para as superfícies.

**S2. A regra "sem preto puro" contradiz a opção OLED confirmada.** A seção 3.2 diz que o preto absoluto "fica fora do app" e que o canvas "nunca" é fundo de tela. Logo abaixo, a opção OLED põe a base em `#000000`. A regra precisa ser reescrita como "padrão sem preto, OLED como escolha do usuário".

## Média

**S3. Na base OLED, só a base muda; o resto não foi pensado para ela.**
- O degrau base → container passa de L* 8 → 17 para 0 → 17. Barras e cartões ficam como blocos cinza bem destacados.
- As sombras não aparecem sobre preto.
- Falta decidir se, no OLED, as barras continuam em container (blocos) ou vão para a base com divisor, e se os cartões ganham contorno.

**S4. Falta uma superfície "afundada".** O Atlassian (`elevation.surface.sunken`) e o Carbon têm um papel abaixo da base, para poços, áreas de soltar arquivo, trilhos e fundos de campo. Na 2.0, o fundo do campo e o trilho do segmentado ficam em papéis emprestados.

**S5. Snackbar e dica usam a elevada; Material e Apple usam superfície inversa.** No Material 3, snackbar e dica simples usam `inverse-surface` (clara no tema escuro), o que os separa de menus e diálogos. Usar a elevada é uma escolha válida, mas não está registrada como decisão.

**S6. Afirmações de pesquisa sem confirmação na fonte.** Dois números do Material 3 foram citados no documento sem confirmação, só de memória: os 32% de scrim (3.3) e os tons L* 6/12/17/22 (3.2). Eles devem ser conferidos no Material Theme Builder ou marcados como aproximados.

**S7. Elevação não é um token único.** Cada nível de profundidade combina superfície, contorno, sombra e fio de luz, mas cada componente monta a combinação sozinho. O Atlassian pareia `elevation.surface.overlay` com `elevation.shadow.overlay`. Um token "nível 0/1/2/3" evitaria combinações erradas.

**S8. A seção 3.1 diz "escala inspirada no Carbon", mas a escala já não segue o Carbon.** A base do Carbon g100 é `#161616` (camadas `#262626`, `#393939`, `#525252`); a da 2.0 é `#181818` com degraus próprios. Vale atualizar o texto para "partiu do Carbon".

**S9. Linha cinza no painel do dashboard (registrado a seu pedido, fica por enquanto).** Não identifiquei com certeza qual linha incomoda. As candidatas são:
1. O divisor vertical de 1 px entre os filtros e o conteúdo, que atravessa o painel de cima a baixo.
2. O divisor horizontal sob a barra "Visão geral".
3. As linhas de grade do gráfico (0%, 50%, 100%).

Ver a pergunta P-S4.

## Baixa

**S10.** A seção 3.3 ("papéis sugeridos") repete os apelidos da 3.2.

**S11.** O comentário do tema ainda dizia "scrim de 48% (pendente)"; o valor real é 56%. Corrigido nesta rodada (ver "Correções feitas").

---

# 3. Tipografia

## Média

**T1. A tabela 5.3 contradiz as faixas de entrelinha da 5.4.**

| Papel | Entrelinha real | Faixa da 5.4 |
|---|---:|---|
| `headline.sm` (24/32) | 1,33 | 1,20 a 1,30 |
| `body.sm` (12/16) | 1,33 | 1,40 a 1,50 |
| `label.sm` (11/16) | 1,45 | 1,30 a 1,40 |

**T2. Não há espaçamento entre letras.** O Inter foi desenhado para ter espaçamento levemente negativo em tamanhos grandes e neutro ou positivo em pequenos. Sem tokens de espaçamento, títulos de 32 a 48 px ficam frouxos. O Inter 4 também tem um eixo de tamanho óptico (versão "Display"), que resolve isso na própria fonte.

**T3. Não há regra para o tamanho de texto do sistema.**
- O Android permite fonte até 200%; o navegador, zoom; o iOS, Dynamic Type.
- A WCAG 1.4.4 pede que tudo funcione com o texto em 200%, e a 1.4.12 que suporte mais espaço entre linhas e letras.
- Falta dizer o que acontece com alturas fixas de botão e barra quando a fonte cresce.

**T4. `label.sm` tem 11 px.** O próprio documento trata 12 px como mínimo "com cautela". Onde se usa 11 px?

**T5. `title.sm` e `body.lg` são iguais (16/24) e mudam só no peso (500 contra 400).** A diferença quase não aparece.

**T6. Não há escala responsiva.** `display.lg` de 48 px numa tela de 360 px de largura ocupa demais. Material e Carbon reduzem os tamanhos grandes em telas compactas.

**T7. Carregamento e recursos da fonte não definidos.**
- Inter embutida no Android ou fonte do sistema?
- Pilha de fontes alternativas, `font-display` e subconjunto (só latim).
- Recursos OpenType: numerais tabulares (`tnum`) aparecem no código, mas sem token. Variantes do Inter, como o zero cortado ou a letra l com cauda, podem ajudar em tabelas e códigos.

## Baixa

**T8.** No tema, `.leitura-destaque` e `.editorial-destaque` usam `48px/56px` direto, sem token.

**T9.** O peso 700 está listado, mas nenhum papel da escala o usa.

---

# 4. Espaço, geometria, densidade e ícones

## Média

**G1. Campo e botão têm alturas diferentes.** Na densidade padrão, o campo tem 44 px e o botão 40 px (compacta 36 contra 32; confortável 48 contra 48). Lado a lado, como a busca e o "Adicionar servidor" no painel, ficam desalinhados. Carbon e Material alinham as duas alturas.

**G2. Os nomes das densidades não batem.** A especificação diz Compacta, Padrão e Confortável; o código usa `compacta`, `equilibrada` e `arejada`, herdados da 1.3.

**G3. A escala de raios não diz que raio cada componente usa.** Faltam os de botão, campo, chip, cartão, diálogo, folha, dica e FAB, além da regra de raio interno (raio do pai menos o espaçamento).

**G4. A escala de espaçamento não tem 2 px nem 20 px.** O site usa `--e-5`, que não existe na escala da 2.0. O Atlassian tem 2 px (`space.025`) para ajustes finos.

**G5. Ícones: faltam tamanho padrão por contexto, espessura de traço e biblioteca.**
- O tema usa 20 px, mas o documento não diz isso.
- Falta o tamanho em barra, em botão e em lista.
- O site usa ícones de traço (nomes do Tabler), mas a 4.6 diz "não obrigar uma única biblioteca". Misturar bibliotecas muda a espessura do traço.
- "Ícones de categoria podem ser preenchidos", mas todos os exemplos usam contorno.

**G6. Alvo de toque na Web não decidido.** A seção 4.5 cita 24 px (WCAG AA), 44 pt (iOS) e 48 dp (Android); o README da 1.3 diz 48 px. Num site aberto no celular, vale 44 ou 48?

---

# 5. Estados e interação

## Alta

**E1. "Explicar por que está desabilitado" é impossível com a regra atual de foco.** A seção 3.4 pede uma dica explicando o motivo, mas a 7.2 diz que o desabilitado "não recebe foco". Uma dica num botão que não recebe foco não chega a quem usa teclado ou leitor de tela. A alternativa comum é `aria-disabled="true"`: o controle continua focável e anunciado, mas não age. Isso precisa ser decidido.

**E2. A borda do campo somente leitura quase não aparece.** Tracejado em `border.subtle` dá 1,3:1 no container. O campo somente leitura ainda é um componente, então o limite dele continua sujeito aos 3:1 da 1.4.11.

## Média

**E3. Duas ordens de prioridade na seção 7.2.** A lista antiga (desabilitado > validação > aplicação > interação) põe o foco abaixo do selecionado; a nova (desabilitado > erro > foco > selecionado…) põe acima. O resultado visual é o mesmo, mas o texto se contradiz. A seção 7.3 repete a 7.2 de forma mais vaga.

**E4. O anel de foco para fora pode ser cortado em mais lugares que listas e menus.** Carrosséis horizontais ("Jogados por último"), grades com rolagem e cartões com `overflow: hidden` também cortam o anel. A regra cita só listas, menus, abas e tabelas.

**E5. O anel branco fixo falha sobre imagens claras e num tema claro.** `border.focus` é `#FFFFFF` direto, sem passar por um papel de tema. Sobre a foto de um cartão de conteúdo ou num futuro tema claro, ele some. Carbon e Fluent resolvem com um anel de duas cores ou um token por tema.

**E6. "Toque que afunda" continua pendente desde a 1.3.** No site, a chave tem a dica "Decisão pendente: no padrão nada se move ao pressionar". A especificação não fala disso.

**E7. Hover em tela de toque.** No celular, o hover "gruda" depois do toque se não estiver dentro de `@media (hover: hover)`. Falta a regra no documento, e é preciso conferir no tema.

**E8. A seleção em listas diverge entre as seções.**
- A seção 8.5 (List) diz "seleção tonal".
- A decisão da 2.0.2 diz que o seletor de opção em lista usa contorno no acento.
- O item de navegação lateral tem, além do fundo, uma barra indicadora à esquerda que não está descrita.

Falta dizer qual lista é qual.

**E9. Estados que faltam:**
- Arrastando (lista reordenável, jogos de encaixar).
- Link visitado.
- "Atual" (`aria-current`) separado de "selecionado".
- Sucesso de validação em campo.
- Carregando dentro de campo ou de lista.

---

# 6. Componentes

## Alta

**K1. O FAB cobre conteúdo no exemplo de finanças.** No celular, o botão "+" fica sobre a linha "Mercado" das últimas transações. Isso contraria a regra da 8.1 ("não encobrir conteúdo"), e falta a regra de espaço livre no fim da rolagem.

**K2. Textos cortados sem regra de truncamento.** No site, os nomes saem cortados sem reticências: "Conhecime e memória", "Paciênci", "Porcenta" e "Bandeira". Falta definir quantas linhas cada nome ocupa, se usa reticências, hifenização ou quebra, e onde aparece o texto completo.

## Média

**K3. Vários componentes estão especificados só com uma linha.** Navigation Bar, Sidebar, Tabs, Breadcrumb, Menu, Navigation Rail, Popover, Accordion, Progress e Badge não têm anatomia, medidas, estados, tokens nem comportamento de teclado. Os de seleção (Checkbox, Radio, Switch) também não têm medidas.

**K4. Sobreposições sem números.** Faltam:
- O atraso e o tempo da dica.
- A duração do snackbar (o Material usa cerca de 4 a 10 s) e o limite de empilhamento.
- A largura máxima do diálogo e as larguras por classe de janela.
- A alça e as alturas de parada da folha inferior, e quando ela vira folha lateral.

**K5. O campo de busca não está em "Entrada de dados".** Ele existe no site e nos apps, mas aparece só em "complementares" (8.8).

**K6. A seção 8.8 repete componentes já especificados.** Pagination e Navigation Rail estão em 8.4 e de novo em 8.8. Code Block aparece como complementar enquanto a 3.2 diz "sem superfície de código". Convém deixar claro se o Code Block existe ou não.

**K7. O chip ainda diz "borda é opcional".** A seção 8.2 contradiz a decisão por tipo, que é fundo colorido com ✓.

**K8. Abas roláveis sem sinal de que há mais.** No Leitor, "Espor…" é cortado na borda, sem esmaecimento nem seta.

**K9. Nome do componente diverge.** O documento diz Snackbar; o código e o site dizem `.toast`.

**K10. Componentes comuns em outros sistemas e ausentes aqui:**
- Avatar.
- Botão de alternância (toggle).
- Campo numérico com − e +.
- Combobox e autocompletar.
- Seletor de horário.
- Envio de arquivo.
- Banner persistente (aviso de página inteira, diferente do snackbar).
- Folha lateral (drawer).
- Carrossel (usado em "Jogados por último").
- Indicador de etapas (stepper).
- Calendário.
- Distinção clara entre etiqueta (tag), chip e badge.

## Baixa

**K11.** O Link não tem estado visitado nem token próprio (`link.primary`, `link.visited`).

---

# 7. Padrões e layout

## Média

**P1. Os padrões compostos só existem no site.** A seção 9 lista nove padrões (formulário, pesquisa, configurações…), mas o documento não descreve nenhum.

**P2. A seção 9.1 se contradiz.** Ela diz "composição orientada pelo conteúdo, não por breakpoints rígidos" e logo depois define classes de janela fixas.

**P3. A tela Aparência da 2.0 não está definida.** Na 1.3, o primeiro item das configurações é sempre Aparência (tema, cor principal, cor secundária, densidade…). A 2.0 não diz o que essa tela oferece. As opções possíveis são:
- Família.
- Base OLED.
- Densidade.
- Reduzir animações.
- Tamanho do texto.
- Cor secundária (ver C3).

**P4. As barras do sistema no Android não estão definidas.** Faltam a cor da barra de status e de navegação, os ícones claros, o modo de tela inteira (edge-to-edge) e se a barra de status acompanha `surface.bar`.

**P5. Faltam padrões de jogo.** O Minijogos usa tela antes do jogo, partida, pausa, placar e pop-up de fim. São padrões recorrentes nos seus apps e não estão na especificação.

**P6. O formulário não tem regras de validação.** Faltam:
- Quando validar (ao sair do campo, ao enviar).
- Como marcar obrigatório e opcional.
- Resumo de erros no topo, para formulários longos.
- Foco no primeiro erro.

**P7. Faltam regras para números com sinal.** Valor negativo em vermelho também precisa do sinal "−" (não só da cor), e a posição do "R$" em colunas precisa de regra.

---

# 8. Acessibilidade

## Alta

Os itens C1 (erro na elevada), C2 (acento Vinho na elevada), S1 (borda de controle dentro de diálogos), E1 (desabilitado sem foco) e E2 (somente leitura) são falhas de acessibilidade. Estão nos temas de origem.

## Média

**A1. A seção 11.1 é genérica.** Falta uma matriz "o que pode ir sobre o quê": cada cor de texto e de ícone contra cada superfície, com o resultado. Os itens C1, C2 e S1 só apareceram ao medir essas combinações.

**A2. Alto contraste e cores forçadas só têm regra para o foco.**
- No modo de cores forçadas do Windows, containers e fundos somem; o selecionado precisa de borda ou marca.
- Falta uma variante de contraste alto. O Material 3 gera esquemas em níveis de contraste (padrão, médio e alto), ligados à configuração de contraste do Android, e a Apple tem o "Aumentar contraste".

**A3.** Tamanho de texto do sistema e zoom: ver T3.

**A4. Critérios da WCAG 2.2 ainda não citados:**
- 2.5.7, movimentos de arrastar: todo arrasto precisa de alternativa com toque simples. Isso afeta a folha arrastável, o slider, a reordenação e o jogo "Mover e encaixar".
- 3.2.6, ajuda consistente.
- 3.3.7, entrada redundante.
- 3.3.8, autenticação acessível.
- 4.1.3, mensagens de status: o snackbar e "salvo" precisam de `aria-live`.
- 1.4.10, reflow em 320 px de largura.

**A5.** A simulação de daltonismo nas paletas e nas famílias nunca foi feita (C10). Vale incluir também o par Esmeralda e Cobre e o par Samambaia e Dourado, que podem se confundir em deuteranopia.

## Baixa

**A6.** Falta orientação de leitura de números por leitores de tela em pt-BR (moeda, datas, "3 de 12").

---

# 9. Movimento

## Média

**M1. A duração de saída não tem token.** A regra diz que a saída dura cerca de 75% da entrada, mas não há `motion.*.exit`. A curva padrão (`cubic-bezier(0.2, 0, 0, 1)`) também está só no texto, fora da tabela 6.2.

**M2. Falta a equivalência no Compose.** O Compose usa molas (spring) por padrão, e a especificação proíbe molas como padrão. Falta dizer como as curvas viram `tween` e `easing` no Android.

**M3. Faltam regras para transições.** Não há regra para transição entre telas (deslizar, esmaecer, elemento compartilhado), troca de layout, nem para o brilho do skeleton com movimento reduzido.

---

# 10. Tokens e arquitetura

## Alta

**A-T1. Os exemplos de nomes não batem com os tokens reais.** A seção 4.1 mostra `button.primary.background`, `button.primary.disabled`, `action.primary.background`; a 4.2 mostra `primitive.color.orange.500` e `gray.900`. Na realidade:
- Não existe nenhum token de componente (`button.*`).
- As primitivas de família são `primitive.color.orange.action`, `.container` e assim por diante, sem escala numérica.

Quem implementar no Android seguindo o documento vai inventar nomes.

## Média

**A-T2. Não há saída para o Android.** O gerador produz CSS e JSON. O objetivo principal são apps Kotlin/Compose, e não existe `Color.kt`, `Type.kt` ou tema Compose gerado. O JSON também não segue o formato do W3C Design Tokens Community Group (DTCG), que ferramentas como Style Dictionary e Figma Tokens entendem.

**A-T3. Tokens que faltam:**
- Camadas (z-index) e opacidades.
- Duração de saída (M1).
- Espaçamento entre letras (T2).
- Alturas de controle por densidade: existem só no tema, com nomes em português.
- Largura máxima de leitura.
- Alvo de toque.
- Raio por componente (G3).
- Cores de ícone separadas das de texto (Carbon e Atlassian têm `icon.*`).
- Link (K11).

**A-T4. A 2.0 é uma camada sobre a 1.3.** `tema-2.0.css` aplica os tokens 2.0 sobre as variáveis da 1.3, em português (`--fundo`, `--primaria`…). Falta decidir se a 2.0 final terá CSS próprio, com nomes em inglês, ou se continua como camada sobre a 1.3.

**A-T5. O gerador não testa contraste.** Os contrastes foram conferidos à mão. Uma verificação automática, que falhe se um par cair abaixo do mínimo, teria pegado C1, C2 e S1.

**A-T6. Não há política de versão.** Falta dizer:
- O que significa 2.0.x.
- Quando um projeto migra da 1.3.
- Como um token é descontinuado (um período com aviso antes de sair).

## Baixa

**A-T7.** O tema tinha o comentário "gráficos: pendente de validação". Ele continua, porque a validação de daltonismo ainda falta; foi mantido de propósito.

**A-T8.** Duplicação de seletor do Teal: ver C13.

---

# 11. Documento

## Alta

**D1. O cabeçalho dizia que o documento "se chamava Open Design 2.0".** O certo é 1.0. Corrigido nesta rodada.

## Média

**D2. Texto em camadas.** Várias seções têm o texto antigo seguido de um bloco "Revisão 2.0.1:" que o corrige: 4.5 (densidade), 6.2 (movimento) e 7.2 (estados). Quem lê precisa juntar as duas partes. A sugestão é consolidar o texto final e deixar o histórico só no registro de mudanças.

**D3. A seção 16 diz "Tipografia: aprovada"**, mas há inconsistências (T1) e lacunas (T2, T3).

**D4. As referências estão espalhadas.** A seção 17 não tem Atlassian, Apple (acessibilidade), as páginas de foco da WCAG nem o Material Theme Builder, que estão nas notas da seção 20.

**D5. Os títulos dos componentes estão em inglês** (Button, Text Field, Bottom Sheet) e o texto em português. É intencional? Os identificadores são em inglês, mas o documento é lido por pessoas.

**D6. O plano de implementação (seção 15) não mostra o que já foi feito.** Não marca etapas concluídas nem em andamento.

## Baixa

**D7.** A seção 1.2 chama o Teal de "identidade complementar" sem ligar isso à cor secundária (C3).

---

# 12. Site de amostra

## Média

**X1. O gráfico do painel tem o último rótulo cortado e não tem legenda.** "14:00" aparece como "14:0". A linha tracejada não tem legenda nem rótulo direto, o que contraria a regra 10.6 de não depender só de cor e estilo sem explicação.

**X2. O link do aviso usa a cor da família.** No painel, o "Ver métricas" dentro do aviso amarelo usa o acento da família, misturando a semântica do aviso com a identidade. Falta uma regra para links dentro de avisos.

**X3. A comparação 1.3 contra 2.0 mostra só as diferenças de tokens.** Faltam as de comportamento (seleção por tipo, foco, desabilitado).

## Baixa

**X4. As densidades aparecem com nomes antigos** no endereço e no código (ver G2).

---

# Correções feitas nesta rodada

Correções de fatos errados que eu mesmo tinha introduzido; nenhuma muda o visual:

- D1: cabeçalho do documento ("se chamava Open Design 1.0").
- S11: comentário do tema com o scrim de 48% (agora 56%).

Os ajustes pedidos (container do Laranja de volta ao da 1.3, aviso de exceção removido, OLED confirmado, linha do dashboard registrada) estão no registro 2.0.3 da especificação.

---

# Comparação com outros design systems

As referências são Material 3, IBM Carbon, Fluent 2, Apple HIG, Radix e Atlassian. Os nomes de tokens e os valores citados vêm da documentação pública desses sistemas, mas não foram reconferidos um a um nesta revisão. Confira antes de citar algum deles em outro documento.

## Onde fazemos algo muito diferente

| Ponto | Open Design 2.0 | Referências | Leitura |
|---|---|---|---|
| Texto sobre a cor de ação | Sempre branco | Material, Radix e Atlassian calculam o texto pelo contraste (escuro sobre cores claras) | Decisão de identidade já aceita. Não reabro; fica só registrado como diferença |
| Cores por família | 6 valores escolhidos à mão | Material gera 13 tons por cor; Radix tem 12 passos; Fluent, 16 tons de marca | Mais controle visual, mais trabalho para cada papel novo (C7) |
| Cinzas | Neutros puros (R = G = B) | Carbon também; Radix e Material puxam o cinza para o matiz da marca | Escolha consciente (3.1). Radix acha que cinza levemente tingido "casa" melhor com a cor |
| Degraus de superfície | Maiores (L* 8 → 17 → 21 → 27) | Material 3 escuro tem degraus menores e usa mais sombra | Coerente com "poucas sombras" |
| Anel de foco | Branco, 2 px, afastado | Carbon branco (escuro); Atlassian e Material usam a cor de destaque; Fluent tem anel duplo | Mais neutro que a maioria; frágil sobre fotos e tema claro (E5) |
| Ação: hover e pressionado | Cores explícitas por família (mais escuras) | Material e Fluent usam uma camada de estado por cima | Funciona; custa 24 valores a mais para manter |
| Seleção | Um estilo por tipo | Material também varia (pílula na navegação, container nos chips); o segmentado cinza lembra o da Apple | Alinhado com a prática |
| Movimento | Curvas, sem mola | O Material 3 mais recente (Expressive) usa molas; a Apple também | Escolha consciente (6.1); precisa da tradução para Compose (M2) |
| Secundária | Fixa em Teal | Material tem secundária e terciária derivadas da cor-semente | Não documentada (C3) |

## O que falta em relação a eles

1. **Tokens contextuais por camada** (Carbon: `layer`, `field`, `border-strong` 01–03). Resolveriam S1 e C1 sem cores novas por família.
2. **Superfície afundada e superfície inversa** (Atlassian `sunken`; Material `inverse-surface`).
3. **Elevação como pacote** (Atlassian: superfície + sombra pareadas).
4. **Cores com transparência** (Radix tem versões "alpha" de cada passo). Funcionam sobre qualquer fundo: hover sobre container colorido, divisores sobre fotos.
5. **Ícone separado de texto** (Carbon e Atlassian têm `icon.primary`, `icon.secondary`…).
6. **Contraste alto como esquema** (Material: níveis de contraste; Apple: Aumentar contraste; Fluent: alto contraste de primeira classe).
7. **Tipografia que acompanha o sistema** (Apple Dynamic Type; Android: escala de fonte), além de escala responsiva.
8. **Tokens de componente** (Atlassian, Fluent): uma camada fina (`button.primary.*`) que permite mudar um componente sem mudar o papel inteiro.
9. **Diretrizes de conteúdo detalhadas.** O Atlassian é a referência: maiúsculas e minúsculas, mensagens de erro, botões, números. A seção 12 da 2.0 é curta.
10. **Saída multiplataforma automatizada** (Material gera Compose; Fluent e Atlassian publicam pacotes para cada plataforma).
11. **Tokens de gráfico semânticos** (Atlassian `color.chart.*`), incluindo grade, eixo e rótulo, o que se relaciona com a linha cinza do dashboard.
12. **Escala de configurações do tema** (Radix Themes deixa escolher raio, escala de 90% a 110% e painel sólido ou translúcido).

## O que poderia melhorar

- Gerar as 12 famílias a partir de uma regra (tom e croma por papel) em vez de só à mão, e guardar a escala inteira. Os valores à mão continuariam como ajuste fino.
- Uma tabela única de combinações aprovadas, gerada automaticamente com os contrastes (A1, A-T5).
- Consolidar o documento em texto final e mover o histórico para o registro (D2).

---

# Sugestões de detalhes para incorporar

Ideias de outros sistemas e de boas práticas, para você escolher:

1. **`color-scheme: dark` e `<meta name="theme-color">`.** Barras de rolagem, campos nativos e a barra do navegador no celular passam a combinar com a base.
2. **Cor da barra de rolagem** (`scrollbar-color`) em cinza da escala, em vez da padrão do sistema.
3. **Seleção de texto** (`::selection`) no container da família, e cursor de digitação (`caret-color`) no acento.
4. **Preenchimento automático.** O Chrome pinta campos preenchidos de amarelo ou azul claro no tema escuro; dá para manter a superfície.
5. **Link "pular para o conteúdo"** no topo das páginas da Web (Carbon e Atlassian têm).
6. **Numerais tabulares por padrão** em tabelas, métricas, cronômetros e placares, como token.
7. **Espaçamento entre letras automático pelo tamanho** (estilo Inter Display) nos títulos.
8. **Retorno tátil (haptics) no Android**, com uma pequena escala (toque, sucesso, erro), especialmente para jogos. Material e Apple documentam isso.
9. **Rolagem com margem** (`scroll-padding-top` igual à altura da barra) para o foco nunca ficar sob a barra fixa. Já está na regra; falta o token.
10. **Skeleton com a forma do conteúdo**, sem brilho com movimento reduzido.
11. **Estado vazio com ação**: toda tela vazia oferece o próximo passo (Atlassian e Polaris).
12. **Teclas de atalho visíveis** nos menus e dicas (o site já tem `kbd`), com regra de formato ("Ctrl K").
13. **Truncamento padrão**: nomes em até 2 linhas, reticências no fim e o texto inteiro na dica ou no leitor de tela (K2).
14. **Indicador de rolagem** em abas e carrosséis: esmaecer a borda quando há mais conteúdo (K8).
15. **Contorno em cores forçadas**: `outline: 1px solid transparent` em botões e cartões, que só aparece no modo de alto contraste do Windows.
16. **Tela de abertura e ícone do app** no Android, com a base e a família.
17. **Verificação automática de contraste no gerador**, que falha se um par cair abaixo do mínimo (A-T5).
18. **Página de tokens no site** com busca e botão de copiar nome e valor.
19. **Modo de demonstração do site com a fonte em 200%**, para testar T3.
20. **Unidades de toque**: margem invisível padrão (`::before` com 48 px) para botões de ícone, já pronta no componente.

---

# Perguntas para você

Agrupadas por tema. Cada uma cita o item a que se refere. Muitas têm uma resposta que eu recomendaria, mas preferi não decidir.

## Cores

- **P-C1.** Erro sobre a superfície elevada (C1). Prefere uma segunda cor de erro mais clara só para superfícies elevadas, clarear um pouco a cor de erro em todo lugar, ou manter e evitar texto de erro em menus e diálogos?
- **P-C2.** Acento do Vinho, e talvez do Azul abissal, na superfície elevada (C2). Posso clarear um pouco esses dois acentos, ou prefere um acento próprio para superfícies elevadas?
- **P-C3.** O que é a cor secundária na 2.0 (C3)? As opções:
  - Sempre Teal.
  - Escolhida pelo usuário, como na 1.3.
  - Derivada da família.
  - Não existir.

  Se fica Teal, o que acontece quando a família escolhida é Teal?
- **P-C4.** Cores semânticas (C4): quer container, texto do container e cor sobre sólido definidos com valores fixos, como nas famílias?
- **P-C5.** Botão destrutivo (C4): preenchido em vermelho com texto escuro, preenchido com texto branco (mesma regra das famílias), contornado em vermelho ou terciário vermelho?
- **P-C6.** Hover e pressionado das ações (C5): considera aprovados ou quer revisar no uso?
- **P-C7.** Quer que eu gere uma escala tonal completa por família (C7), mantendo os valores atuais como estão, para criar papéis novos com mais facilidade?
- **P-C8.** Bordas cromáticas (C8): existe uso para borda na cor da família, além do contorno de seleção no acento? Se não, removo a pendência.
- **P-C9.** Paleta categórica (C9): troco a ordem para a cor 1 não ser o laranja, ou tudo bem a semelhança com a ação Laranja? E a cor 7 (cinza) fica reservada para "outros"?
- **P-C10.** OKLCH ou CIELAB como espaço oficial de medida (C6)?

## Superfícies

- **P-S1.** Borda de controle em superfícies claras (S1): prefere tokens por camada (borda mais clara dentro de diálogos e cartões) ou uma borda de controle única, mais clara, que passe em todas as superfícies (ficaria mais marcada na base)?
- **P-S2.** Na base OLED (S3), as barras continuam em container (blocos cinza sobre o preto) ou vão para o preto com um divisor? E os cartões ganham contorno?
- **P-S3.** A base OLED deve aparecer na tela Aparência dos apps, ou ficar só como opção técnica?
- **P-S4.** A linha cinza do dashboard (S9) é o divisor vertical entre filtros e conteúdo, o divisor sob a barra ou a grade do gráfico?
- **P-S5.** Snackbar e dica (S5): continuam na superfície elevada ou passam para uma superfície clara (inversa), como no Material?
- **P-S6.** Quer uma superfície afundada (S4), para poços e áreas de soltar arquivo, ou prefere manter só quatro papéis?
- **P-S7.** Elevação como token único (S7): vale a pena, ou prefere a combinação documentada?

## Tipografia

- **P-T1.** Entrelinhas (T1): ajusto as faixas da 5.4 aos valores da tabela, ou os valores às faixas?
- **P-T2.** Quer espaçamento entre letras nos títulos (T2)? E usar o Inter Display (tamanho óptico) nos tamanhos grandes?
- **P-T3.** Escala de fonte do sistema (T3): os apps devem crescer junto com a fonte do Android até 200%? Isso afeta alturas fixas de barras e botões.
- **P-T4.** `label.sm` de 11 px (T4): onde deve ser usado? Pode subir para 12 px?
- **P-T5.** `title.sm` e `body.lg` iguais (T5): mudo o `title.sm` para 600, ou para outro tamanho?
- **P-T6.** Escala responsiva (T6): os tamanhos display e headline diminuem em telas compactas?
- **P-T7.** No Android, a Inter vai embutida no app, ou usa a fonte do sistema (Roboto)? E na Web, carrega a Inter de onde?

## Espaço, geometria e ícones

- **P-G1.** Campo e botão com a mesma altura (G1)? Por exemplo, os dois com 40 px na densidade padrão.
- **P-G2.** Nomes das densidades (G2): Compacta, Padrão e Confortável (documento) ou Compacta, Equilibrada e Arejada (1.3)?
- **P-G3.** Quer que eu proponha o raio de cada componente (G3)?
- **P-G4.** Ícones (G5): adotar uma biblioteca oficial (o site usa Tabler) com espessura de traço fixa? Ícones de categoria preenchidos ou em contorno?
- **P-G5.** Alvo de toque na Web em telas de toque (G6): 44 ou 48 px?
- **P-G6.** Espaçamentos de 2 e 20 px (G4): entram na escala?

## Estados e interação

- **P-E1.** Desabilitado (E1): usar `aria-disabled` (focável, anunciado, pode ter dica) como padrão e `disabled` só em formulários? Ou manter não focável e mostrar o motivo em texto ao lado?
- **P-E2.** Campo somente leitura (E2): qual aparência? As opções:
  - Sem borda, só o texto.
  - Borda sólida `border.control` com fundo diferente.
  - Tracejado visível.
- **P-E3.** "Toque que afunda" (E6): no padrão nada se move ao pressionar. Fica assim, vira opção ou é descartado?
- **P-E4.** Anel de foco sobre fotos e num eventual tema claro (E5): aceita um anel com um fio escuro interno só nesses casos, ou prefere o token de foco mudar por tema?
- **P-E5.** Listas (E8): quais listas usam fundo tonal no selecionado (navegação?) e quais usam contorno (seletores de opção)? A barra indicadora lateral da navegação fica?
- **P-E6.** Estados que faltam (E9): arrastando, link visitado e sucesso em campo entram na 2.0?

## Componentes

- **P-K1.** FAB (K1): o FAB deve sumir ao rolar para baixo, ou o conteúdo ganha um espaço livre no fim para não ficar coberto?
- **P-K2.** Truncamento (K2): nomes de categoria e de jogo em até 2 linhas com quebra de palavra, ou 1 linha com reticências? E nos itens recentes (ícone + nome)?
- **P-K3.** Quais componentes de uma linha (K3) devem ser especificados primeiro? Minha sugestão: Tabs, Menu, Navigation Bar e Badge.
- **P-K4.** Snackbar (K4): duração padrão? Até quantos ao mesmo tempo (eu sugeriria 1)?
- **P-K5.** Code Block (K6): existe como componente na 2.0, ou sai da lista?
- **P-K6.** Quais componentes ausentes (K10) você usa ou pretende usar? Por exemplo: avatar, campo numérico, seletor de horário, carrossel, banner, folha lateral.
- **P-K7.** Nome: Snackbar ou Toast (K9)? E os títulos do documento ficam em inglês (D5)?

## Padrões e layout

- **P-P1.** Quer os padrões compostos (P1) escritos no documento, ou o site basta como referência?
- **P-P2.** Tela Aparência da 2.0 (P3): quais opções ela tem? Família, OLED, densidade, reduzir animações, tamanho do texto, cor secundária?
- **P-P3.** Android (P4): barras do sistema transparentes sobre `surface.bar` (tela inteira), ou na cor da base?
- **P-P4.** Padrões de jogo (P5): entram no Open Design, ou ficam só no Minijogos?
- **P-P5.** Formulários (P6): validar ao sair do campo ou só ao enviar? Marcar os obrigatórios com asterisco ou os opcionais com "(opcional)"?
- **P-P6.** Classes de janela (P2): ficam como regra fixa, ou como referência com prioridade para o conteúdo?

## Acessibilidade

- **P-A1.** Quer um modo de contraste alto (A2), ou basta garantir o modo de cores forçadas?
- **P-A2.** Arrastar (A4): todo arrasto deve ter alternativa com toque, inclusive nos jogos (por exemplo, "Mover e encaixar" com tocar-e-tocar)?
- **P-A3.** O alvo da 2.0 é WCAG AA, ou quer AAA em algum ponto (foco, contraste de texto)?

## Movimento

- **P-M1.** No Compose (M2), traduzir as curvas para `tween`, ou aceitar as molas padrão do Android nas transições nativas?
- **P-M2.** Transições entre telas (M3): esmaecer, deslizar ou o padrão de cada plataforma?

## Tokens, código e documento

- **P-T8.** Nomes da especificação (A-T1): corrijo os exemplos para os nomes reais, ou prefere criar os tokens com os nomes do documento?
- **P-T9.** Gerar tokens para Compose (A-T2) já é prioridade, ou fica para quando um app for migrar?
- **P-T10.** Formato DTCG no JSON (A-T2): vale a pena?
- **P-T11.** A 2.0 continua como camada sobre a 1.3, ou terá CSS próprio (A-T4)?
- **P-T12.** Verificação automática de contraste no gerador (A-T5): posso adicionar?
- **P-T13.** Política de versão (A-T6): o que justifica 2.1 em vez de 2.0.x? Quando os projetos devem migrar?
- **P-D1.** Consolidar o documento em texto final e mover o histórico para o registro (D2)?
- **P-D2.** Tokens de componente (`button.*`): quer essa camada, ou prefere ficar só com os papéis?

## Site

- **P-X1.** O gráfico do painel ganha legenda ou rótulos diretos no fim de cada linha (X1)?
- **P-X2.** Links dentro de avisos (X2): na cor do aviso, em branco sublinhado ou no acento da família?
- **P-X3.** Quer uma página de tokens no site, com busca e copiar (sugestão 18)?
