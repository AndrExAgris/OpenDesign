# Open Design 2.0 (revisão 2.0.6)

A especificação está em `docs/open-design-2.0.md`. Esta pasta implementa as etapas 1 a 6 da seção 15 como uma camada separada: **nada muda na 1.3** enquanto `<html>` não tiver `data-od-versao="2.0"`.

```html
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="components/bundle.css">
<link rel="stylesheet" href="v2/tokens-2.0.css">
<link rel="stylesheet" href="v2/tema-2.0.css">
<link rel="stylesheet" href="v2/componentes-2.0.css">  <!-- opcional: componentes para apps (seção 22) -->
<html data-od-versao="2.0" data-familia="orange" data-densidade="equilibrada">
```

- `tokens-2.0.css` / `tokens-2.0.json`: gerados por `ferramentas/gerar_tokens_2_0.py`. Contêm as primitivas (`--primitive-color-orange-action`), os tokens semânticos em inglês (`--surface-base`, `--text-primary`, `--action-primary-background`, `--container-primary-background`), a geometria, a tipografia (`--type-body-lg`), o movimento, as paletas de gráficos e as fontes Inter e Source Serif 4 (locais, em `fontes/`).
- `tema-2.0.css`: liga os tokens 2.0 às variáveis que os componentes já usam (`--fundo`, `--primaria`...) e muda só o que a 2.0 muda: foco branco de 2 px afastado 2 px, desabilitado com 38% e película neutra, bordas de 2 px só em controles, contêineres separados pela superfície (sem contorno nem sombra), divisores de 1 px, campos com `border.control` de 3:1, barras em `surface.bar`, botões sem relevo, secundário tonal, seleção no container da família (ou só borda com `data-selecao="borda"`), sombras em duas camadas, contorno do que flutua a 12%, alturas da tabela 4.5, corpo de 16 px e entrelinha de parágrafo de 1,5.
- `componentes-2.0.css`: componentes para apps (seção 22), com nomes de classe em inglês: `.unit-field`, `.stepper`, `.date-field` e `.calendar`, `.file-drop`, `.filter-bar`, `.action-list`, `.wizard`, `.permission-ask`, `.connection-banner` e `.sync-status`, `.map-view` e `.route-stops`, `.chart-card` (com `.chart-split` e `.chart-stack`), `.metric-trend`, `.backup-panel`, `.share-actions`, `.onboarding`. Só usa tokens 2.0.
- `data-familia`: orange, teal, violet, plum, emerald, fern, copper, gold, steel, graphite, wine ou abyssal.
- `data-superficie="oled"`: escala OLED (`#000000`, `#151515`, `#1F1F1F`, `#2E2E2E`) e contorno do que flutua a 16%.
- `data-categoria`: aceita o id da 2.0 ou o nome da versão atual (roxo → violet), para os cartões de categoria.

As decisões da avaliação e as revisões feitas depois da pesquisa estão nas seções 19 e 20 da especificação.
