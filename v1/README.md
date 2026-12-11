# Open Design 1.0 (implementação para validação)

A especificação está em `docs/open-design-1.0.md`. Esta pasta implementa as etapas 1 a 6 da seção 15 como uma camada separada: **nada muda na versão atual** enquanto `<html>` não tiver `data-od-versao="1.0"`.

```html
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="components/bundle.css">
<link rel="stylesheet" href="v1/tokens-1.0.css">
<link rel="stylesheet" href="v1/tema-1.0.css">
<html data-od-versao="1.0" data-familia="orange" data-densidade="equilibrada">
```

- `tokens-1.0.css` / `tokens-1.0.json`: gerados por `ferramentas/gerar_tokens_1_0.py`. Contêm as primitivas (`--primitive-color-orange-action`), os tokens semânticos em inglês (`--surface-base`, `--text-primary`, `--action-primary-background`, `--container-primary-background`), a geometria, a tipografia (`--type-body-lg`), o movimento, as paletas de gráficos e as fontes Inter e Source Serif 4 (locais, em `fontes/`).
- `tema-1.0.css`: liga os tokens 1.0 às variáveis que os componentes já usam (`--fundo`, `--primaria`...) e muda só o que a 1.0 muda: foco branco de 4 px, bordas de 2 px e divisores de 1 px, botões sem relevo com hover e pressionado explícitos, secundário tonal, seleção no container da família, alturas da tabela 4.5 e corpo de 16 px.
- `data-familia`: orange, teal, violet, plum, emerald, fern, copper, gold, steel, graphite, wine ou abyssal.
- `data-categoria`: aceita o id da 1.0 ou o nome da versão atual (roxo → violet), para os cartões de categoria.

Os pendentes da seção 16 usam os valores de referência do documento e aparecem marcados no site de amostra. As exceções de contraste (Laranja 3,05, Verde-petróleo 2,23 e Dourado 3,14 com texto branco) são medidas e mostradas na página.
