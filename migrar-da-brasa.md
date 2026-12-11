# Migrar da Brasa

Roteiro para trocar a Brasa pelo Open Design num projeto que já existe, seja feito à mão ou por um agente (Claude Code). A troca é feita em uma passada: não deixe os dois sistemas convivendo.

## 1. Arquivos

| Sai (Brasa) | Entra (Open Design) |
|---|---|
| `brasa/tokens.css` | `open-design/tokens.css` (com a pasta `fonts/` ao lado) |
| `brasa/brasa.css` | `open-design/bundle.css` |
| `brasa/brasa.js` | `open-design/open-design.js` |
| fontes do Google (IBM Plex, Literata) e Material Symbols por CDN | fontes locais em `fonts/` e ícones Tabler em SVG |
| nada | `open-design/brasa-compat.css` e `brasa-compat.js`, só enquanto restarem componentes que o Open Design ainda não tem |

Ordem no `<head>`: `tokens.css`, `bundle.css`, `brasa-compat.css` (se usar), `open-design.js`, `brasa-compat.js` (se usar). Os scripts sem `defer`.

## 2. Atributos do `<html>`

| Brasa | Open Design |
|---|---|
| `data-tema="escuro|claro|sistema"` | `data-tema` igual (o script escreve `data-theme`) |
| `data-paleta="sobria"` ou `"mare"` | `data-secundaria="teal"` |
| `data-paleta="ametista"` | `data-secundaria="roxo"` |
| (acento laranja fixo) | `data-primaria="laranja"` |
| `data-densidade="normal"` | `data-densidade="equilibrada"` |
| `data-densidade="compacta|arejada"` | igual |
| `data-fonte="p|m|g"` | ainda não existe; remova |

## 3. Classes renomeadas

| Brasa | Open Design | Observação |
|---|---|---|
| `.botao-fantasma` | `.botao-terciario` | |
| `.botao-perigo` | `.botao-destrutivo` | para ação que não se desfaz, some `.botao-forte` |
| `.campo-grupo` | `.campo` | o envoltório de rótulo, entrada e ajuda |
| `.campo` (a entrada) | `.entrada`, `.selecao` ou `.area-texto` | conforme o elemento |
| `.ajuda[data-tipo="erro"]` | `.mensagem.mensagem-erro` com ícone | e `aria-invalid="true"` na entrada |
| `.opcao` | `.escolha` | caixa ou rádio com texto |
| `.alerta` | `.aviso` | `data-tipo` igual; o título vira `<p class="aviso-titulo">` (era `<strong>`) |
| `.etiqueta[data-cor="acento"]` | `.etiqueta[data-cor="primaria"]` | |
| `.etiqueta[data-cor="acento-2"]` | `.etiqueta[data-cor="secundaria"]` | |
| `.prosa` | `.texto-editorial` | |
| `.veu` | `.camada-modal` | ou nada, se a gaveta do menu usar `data-od-menu` |
| `.container` | `.conteudo` | mesma largura (cerca de 3/4 da tela) |
| `.so-leitor` | `.sr-only` | |
| `.cabecalho` com `.nav-topo` | `.barra-superior` | ou mantenha `.cabecalho` pelo `brasa-compat.css` em sites de poucas seções |
| `.icone` com nome do Material (`<span class="icone">add</span>`) | `<svg class="icone">` da Tabler | tabela na seção 6 |
| `.icone-cheio` | variante preenchida (`icons/filled`) da Tabler | só quando existir |

Iguais nos dois (só confira a estrutura no guia do componente): `.botao`, `.botao-primario`, `.botao-icone`, `.nav-lateral`, `.nav-item`, `.nav-grupo`, `.migalhas`, `.abas`, `.aba`, `.segmentado`, `.busca`, `.dialogo`, `.etiqueta`, `.texto-2`, `.mono`, `.app`.

Mudanças de estrutura que pedem atenção:

- **Menu lateral:** os itens vão dentro de `.nav-lista`; Configurações vai para `.nav-rodape`, fixo no fim. Botão de gaveta no celular: `data-alternar-menu` vira `data-od-menu`.
- **Configurações:** a tela da Brasa (`data-pref`) vira o `MenuConfiguracoes` (`data-od-definir`), aberto pela engrenagem ou pelo rodapé do menu. Tema só lá.
- **Barra superior:** notificações e engrenagem por último, à direita.

## 4. Variáveis no CSS próprio do projeto

Prefira reescrever para os tokens novos:

| Brasa | Open Design |
|---|---|
| `--cor-fundo` | `--fundo` |
| `--cor-superficie-1` | `--superficie` |
| `--cor-superficie-2` | `--superficie-sutil` |
| `--cor-superficie-3` | `--superficie-elevada` |
| `--cor-borda` / `--cor-borda-forte` | `--borda` / `--borda-controle` |
| `--cor-texto` / `--cor-texto-2` / `--cor-texto-3` | `--texto` / `--texto-2` / `--texto-2` |
| `--cor-acento-repouso`, `--cor-acento` | `--primaria` |
| `--cor-acento-texto` / `--cor-acento-fundo` / `--cor-sobre-acento` | `--primaria-texto` / `--primaria-fundo` / `--primaria-sobre` |
| `--cor-acento-2`, `--cor-acento-2-texto` | `--secundaria`, `--secundaria-texto` |
| `--cor-sucesso`, `--cor-aviso`, `--cor-erro`, `--cor-info` (e `-texto`) | `--sucesso`, `--aviso`, `--erro`, `--info` (e `-texto`) |
| `--cor-dado-1` a `--cor-dado-6` | `--laranja`, `--teal`, `--roxo`, `--lima`, `--indigo`, `--fucsia` |
| `--cor-realce` | `--sobreposicao-hover` |
| `--raio-p` / `--raio` / `--raio-g` | `--raio-indicador` / `--raio-controle` / `--raio-painel` |
| `--controle` | `--altura-controle` |
| `--fonte-texto` / `--fonte-interface` / `--fonte-codigo` | `--font-editorial` / `--font-interface` / `--font-codigo` |
| `--e-1` a `--e-8` | iguais; para seguir a densidade use `calc(var(--e-3) * var(--fator))` |

Sem tempo para reescrever: o `brasa-compat.css` declara todas as variáveis da Brasa apontando para as do Open Design, e o CSS antigo passa a usar as cores e medidas novas sem mudar uma linha.

## 5. Componentes que o Open Design ainda não tem

Ficam com as classes da Brasa, desenhados com os tokens do Open Design pelo `brasa-compat.css`: `.cartao` e `.cartao-interativo`, `.cartao-midia`, `.lista`, `.tabela-envolucro` e `.tabela`, `.metrica`, `.progresso`, `.vazio`, `.esqueleto` e `.girando`, `.indice`, `.paginacao`, `.interruptor`, `.cabecalho` com `.nav-topo` e `.marca`, `.rolagem-x`, `.secao`, `.pilha`, `.linha`, `.grade`, `.grade-midia`, `.empurra`, `.titulo-destaque`, `.pequeno`, `.serifa`, `.texto-3` e os gradientes de pôr do sol. O comportamento deles (sombra do cabeçalho, bordas da faixa lateral, índice que acompanha a rolagem) vem do `brasa-compat.js`, que também traduz `data-pref`, `data-alternar-menu`, `data-restaurar-preferencias` e a API `Brasa.*`.

Quando um desses ganhar versão própria no Open Design, troque e apague a regra da ponte.

## 6. Ícones: Material Symbols para Tabler

Copie o SVG de `@tabler/icons@3.50.0/icons/outline/<nome>.svg`, tire `width`, `height`, `stroke-width` e `class`, e aplique `class="icone"` com `aria-hidden="true"` (ou `aria-label` se o ícone estiver sozinho num botão).

| Material | Tabler |
|---|---|
| `add` | `plus` |
| `delete` | `trash` |
| `search` | `search` |
| `settings` | `settings` |
| `tune` | `adjustments-horizontal` |
| `menu` | `menu-2` |
| `close` | `x` |
| `download` | `download` |
| `upload` | `upload` |
| `edit` | `pencil` |
| `home` | `home` |
| `check` | `check` |
| `check_circle` | `circle-check` |
| `error` | `circle-x` |
| `warning` | `alert-triangle` |
| `info` | `info-circle` |
| `chevron_right` | `chevron-right` |
| `chevron_left` | `chevron-left` |
| `expand_more` | `chevron-down` |
| `expand_less` | `chevron-up` |
| `arrow_back` | `arrow-left` |
| `arrow_forward` | `arrow-right` |
| `open_in_new` | `external-link` |
| `star` | `star` |
| `favorite` | `heart` |
| `refresh` | `refresh` |
| `filter_list` | `filter` |
| `sort` | `arrows-sort` |
| `dashboard` | `layout-dashboard` |
| `dns` | `server` |
| `storage` | `database` |
| `battery_charging_full` | `battery-charging` |
| `thermostat` | `temperature` |
| `notifications` | `bell` |
| `person` | `user` |
| `logout` | `logout` |
| `palette` | `palette` |
| `visibility` | `eye` |
| `visibility_off` | `eye-off` |
| `content_copy` | `copy` |
| `share` | `share` |
| `play_arrow` | `player-play` |
| `pause` | `player-pause` |
| `schedule` | `clock` |
| `calendar_month` | `calendar` |
| `public` | `world` |
| `map` | `map` |
| `travel_explore` | `world-search` |
| `more_vert` | `dots-vertical` |
| `more_horiz` | `dots` |
| `progress_activity` | `loader-2` |
| `bolt` | `bolt` |
| `memory` | `cpu` |
| `trending_up` | `trending-up` |
| `trending_down` | `trending-down` |
| `movie` | `movie` |
| `book` | `book` |
| `sports_esports` | `device-gamepad-2` |
| `terminal` | `terminal-2` |
| `code` | `code` |
| `link` | `link` |
| `help` | `help-circle` |
| `lock` | `lock` |
| `language` | `language` |
| `restart_alt` | `restore` |
| `motion_photos_off` | `player-stop` |
| `sync` | `refresh` |
| `save` | `device-floppy` |
| `folder` | `folder` |
| `image` | `photo` |
| `list` | `list` |
| `grid_view` | `layout-grid` |
| `history` | `history` |

Nome sem par na tabela: procure em tabler.io/icons pela mesma ideia.

## 7. Conferência

- [ ] Nenhum arquivo, classe ou variável da Brasa sobrou fora do `brasa-compat` (procure por `brasa`, `--cor-`, `botao-fantasma`, `botao-perigo`, `campo-grupo`, `.alerta`, `data-paleta`, `material`).
- [ ] Nenhuma fonte ou ícone carregado de CDN.
- [ ] Testado no modo escuro e no claro, com duas cores principais diferentes.
- [ ] Configurações no rodapé do menu lateral ou na engrenagem; tema só lá.
- [ ] Funciona em 360 px (menu vira gaveta) e pelo teclado (halo de foco visível).
- [ ] Ícones com `aria-hidden` ou `aria-label`; estados sempre com ícone e texto.
