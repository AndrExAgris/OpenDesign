# Changelog do Open Design

A versão atual fica no arquivo `VERSION`, em versionamento semântico:

- **MAJOR** (3.0.0): muda ou remove algo que os projetos usam (token, classe, atributo, função ou componente). A atualização pede mudanças no código do projeto.
- **MINOR** (2.1.0): acrescenta algo sem quebrar o que existe. A atualização é reinstalar a cópia; usar a novidade é opcional, a não ser que a versão diga o contrário.
- **PATCH** (2.0.4): corrige ou ajusta. A atualização é reinstalar a cópia.

Cada versão tem uma tag `vX.Y.Z` neste repositório. Para atualizar um projeto, rode na raiz deste repositório, com a tag da versão em checkout (ou no `main`, se ela for a última):

    python3 ferramentas/instalar.py web     ../Projeto/caminho/open-design [--icones]
    python3 ferramentas/instalar.py android ../Projeto/opendesign

Depois faça o que a seção **Nos projetos** de cada versão pede, de cima para baixo, desde a versão que o projeto usava, e grave a versão nova no arquivo `OPEN-DESIGN-VERSAO` do projeto.

Este arquivo fica só no repositório; o site de amostra não mostra o changelog.

## 2.2.0 (17/12/2026)

### Mudou

- **Cor secundária na Aparência.** Além da cor de destaque, a pessoa escolhe a cor secundária (a família complementar), entre as mesmas doze famílias; o padrão continua Verde-petróleo (especificação, 13).
- **Web:** nova preferência `secundaria` (guardada com as outras) e o atributo `data-secundaria` no `<html>`, que troca os tokens `--action-secondary-*`, `--accent-secondary-foreground` e `--container-secondary-*` (e, com eles, `--secundaria`, `--secundaria-texto` e `--secundaria-fundo`). O projeto pode declarar outro padrão com `data-secundaria` no `<html>`, como faz com `data-familia`.
- **Android:** `OdPreferencias` ganha `familiaSecundaria` (padrão `OdCor.VerdePetroleo`, no fim do construtor), guardada com a chave `secundaria`; `odCores` ganha o parâmetro `secundaria`, também no fim. `OdConteudoAparencia` mostra a linha "Cor secundária".

### Nos projetos

1. Reinstale a cópia com `instalar.py`.
2. Quem usa `data-od-aparencia` (Web) ou `OdConteudoAparencia`/`OdTelaConfiguracoes` (Android) já ganha a escolha. Uma Aparência feita à mão pode acrescentar os botões `data-od-definir="secundaria=<família>"`.
3. Cor fixa que imita a secundária (por exemplo o verde-petróleo escrito no código em vez de `--secundaria` ou `cores.secundaria`) não muda com a escolha: troque pelo token.

## 2.1.0 (14/12/2026)

### Mudou

- **Fundo Ardósia.** Uma segunda paleta de superfícies, em cinza azulado, parecida com o fundo da 1.3. Base, container, container alto, elevada e os quatro contornos mudam juntos, com a mesma luminosidade do Cinza em cada papel, então os contrastes ficam iguais (especificação, 3.2).
- **Três fundos na Aparência.** O interruptor "Modo OLED" virou o seletor segmentado **Fundo**: Cinza (padrão), Ardósia ou OLED, na Web e no Android.
- **Web:** `data-superficie` aceita `padrao`, `ardosia` e `oled`. A preferência guardada continua com a chave `superficie`; quem tinha escolhido OLED continua no OLED.
- **Android:** novo `enum class OdFundo { Cinza, Ardosia, Oled }`. `OdPreferencias` troca `oled: Boolean` por `fundo: OdFundo` (`oled` continua como propriedade só de leitura). `OdCores` ganha `opcaoFundo` (`oled` também só de leitura). `odCores(familia, fundo)` monta as cores; `odCores(familia, oled = true)` continua funcionando.
- **Android:** `OdItemFolha` ganha `navega = false`, para o item de folha que abre outra tela.
- **Versão:** os arquivos `VERSION` e `CHANGELOG.md`. `tokens.json` passa a ter a versão completa (`"version": "2.1.0"`) e um bloco `ardosia`.

### Nos projetos

1. Reinstale a cópia com `instalar.py`.
2. Android: troque `OdPreferencias(oled = …)` e `prefs.copy(oled = …)` por `fundo = OdFundo.Oled` (ou `OdFundo.Cinza`). Quem só lê `prefs.oled` ou `cores.oled` não precisa mudar nada. Quem monta a Aparência com `OdConteudoAparencia` ou `OdTelaConfiguracoes` já ganha o seletor de fundo.
3. Web: quem usa `data-od-aparencia` já ganha o seletor. Uma Aparência feita à mão precisa trocar o interruptor `superficie=oled` por três botões `data-od-definir="superficie=padrao|ardosia|oled"`.
4. Cor fixa que imita uma superfície (por exemplo `#181818` escrito no código em vez de `--fundo` ou `cores.fundo`) não muda com a Ardósia: troque pelo token.

## 2.0.4 (14/12/2026)

### Mudou

- **Toque antes de navegar** (especificação, 6.3). O estado pressionado aparece no mesmo quadro do toque, também dentro de listas que rolam, e o que leva a outra tela só navega depois que esse estado ficou visível: no máximo `--atraso-navegacao` (100 ms) contados do toque. Quem segura mais que isso navega assim que solta.
- **Web:** `open-design.js` marca `.od-pressionado` no `pointerdown` e atrasa o clique de quem tem `data-od-navega`, `data-od-ir`, `data-od-voltar` ou é um link para outra página. Todos os `:active` do CSS valem também para `.od-pressionado`.
- **Android:** `rememberOdToque()`, `Modifier.odToque(…)` e `Modifier.odClicavel(…)`, com o parâmetro `navega`. `OdBotao` e `OdBotaoIcone` ganham `navega = false`; `OdCartaoAtalho`, `OdAtalho`, `OdLinhaValor` e o Voltar da `OdTelaApp` já vêm com `navega = true`. Novo `OdMovimento.atrasoNavegacao`.

### Nos projetos

1. Reinstale a cópia.
2. Marque o que leva a outra tela: na Web, `data-od-navega` em botões e cartões que trocam de tela sem `data-od-ir` (links para outra página já contam); no Android, `navega = true` em `OdBotao`/`OdBotaoIcone` que abrem outra tela, e troque `Modifier.clickable` de cartões e linhas que navegam por `Modifier.odClicavel(aoClicar, navega = true)`.

## 2.0.3 (13/12/2026)

### Mudou

- O seletor segmentado da Aparência quebra linha em painel estreito, em vez de cortar o texto.

### Nos projetos

1. Reinstale a cópia.

## 2.0.2 (13/12/2026)

### Mudou

- A Aparência da Web volta a ter os textos em inglês com `lang="en"` no `<html>`, e `OpenDesign.montarAparencia(true)` monta de novo depois de trocar o idioma.

### Nos projetos

1. Reinstale a cópia. Página que troca de idioma chama `OpenDesign.montarAparencia(true)`.

## 2.0.1 (13/12/2026)

### Mudou

- Componentes Compose no visual 2.0: atalhos, listas, segmentado, painéis, sobreposições e barras.

### Nos projetos

1. Reinstale a cópia do Android.

## 2.0.0 (13/12/2026)

### Mudou

- Open Design 2.0: tokens novos (`surface.*`, `text.*`, `border.*`, famílias de cor em inglês), doze famílias de destaque, especificação renumerada e site de amostra em um arquivo. Primeira versão distribuída por cópia com `ferramentas/instalar.py`.

### Nos projetos

1. Instale a cópia com `instalar.py` e troque os nomes antigos (Brasa e 1.x) pelos da 2.0, seguindo a especificação.
