# GraficoTempoReal

Gráfico de linhas que corre da direita para a esquerda com leituras ao vivo, com cores fixas para os eixos X, Y e Z.

**Classes:** `<svg class="grafico">` com `line.grade-grafico`, `line.eixo-zero`, `text` (números dos eixos) e `path.serie.serie-x|serie-y|serie-z|serie-resultante`; `text.rotulo-serie` no fim de cada linha. Legenda: `.legenda-grafico` com `<span style="--cor-serie:var(--grafico-x)"><i></i>X <b>valor</b></span>`.

**O que você fornece:** a janela de tempo (10 s é um bom padrão), a escala do eixo Y fixa (não reescale a cada amostra) e a taxa de atualização.

- Cores: `grafico-x` vermelho, `grafico-y` verde, `grafico-z` azul, a convenção da Godot, do Blender e da Unity. `grafico-resultante` (|v|) é neutra (`texto`) e um pouco mais grossa.
- Vermelho e verde se separam pela luminosidade (X mais escuro, Y mais claro), o que mantém os três distintos em daltonismo protan e deutan: diferença mínima de 21 (escuro) e 11,8 (claro) em ΔE OKLab, validado com a simulação de Machado. Mesmo assim, toda linha tem rótulo direto ("X", "Y", "Z") e legenda com o valor atual: a identidade nunca depende só da cor.
- As cores dos eixos não são cores de estado: X vermelho não significa erro. Alertas na mesma tela usam ícone e texto.
- Linhas de 2 px com pontas arredondadas; grade de 1 px sólida em `grafico-grade`; eixo do zero em `grafico-eixo`; números em `grafico-rotulo` com números tabulares.
- Escala Y fixa e simétrica quando o sinal pode ser negativo (−10 a +10 m/s²). Uma escala que muda o tempo todo faz a linha parecer mexer quando não mexeu.
- Um eixo só. Medidas com unidades diferentes vão em gráficos separados, um embaixo do outro, com o mesmo eixo de tempo.
- Para mais de 4 séries que não são eixos, use as famílias de destaque na ordem fixa (secundária primeiro) e nunca as cores de estado.
- No Compose: `OdGraficoTempoReal(series = listOf(OdSerie.x(dadosX), OdSerie.y(dadosY), OdSerie.z(dadosZ)), minimo = -10f, maximo = 10f)`.
