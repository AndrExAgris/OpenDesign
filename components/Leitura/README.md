# Leitura

Valor ao vivo com rótulo, unidade e detalhe. Os números são tabulares e a caixa tem largura fixa: o valor muda o tempo todo e nada ao redor se mexe.

**Classes:** `.leitura-caixa` (card) com `.leitura-rotulo` (ícone + nome, e à direita um `estado-chip` opcional), `.leitura-valor` com `.leitura-numero` e `.leitura-unidade`, e `.leitura-detalhe`. Tamanhos: padrão 28 px (`leitura`), `.leitura-destaque` 48 px e `.leitura-pequena` 14 px. `.numeros-tabulares` aplica só os números tabulares em qualquer texto.

**O que você fornece:** a largura do número em `--largura`, contada em `ch` (a largura de um dígito): sinal + dígitos + separador. "−12,4" cabe em `5ch`; "100%" em `3ch` mais a unidade separada.

- Números tabulares (`font-variant-numeric: tabular-nums`; a Geist tem): todos os dígitos têm a mesma largura, então 11,1 e 88,8 ocupam o mesmo espaço.
- O número fica alinhado à direita dentro da largura fixa: as unidades e casas decimais não pulam quando o valor muda de 9 para 10.
- Casas decimais fixas: se uma leitura tem uma casa, sempre tem uma ("20,0", não "20").
- Sinal: negativos com o sinal de menos `−` (U+2212), positivos com espaço de dígito (U+2007) no lugar, para os dois terem a mesma largura. Mostre "+" só quando a direção importa (desvio, variação).
- Formato brasileiro: vírgula decimal e ponto nos milhares ("1.284,6").
- Unidade em `texto-2`, com metade do tamanho, colada ao número.
- Atualize no máximo 10 vezes por segundo o texto (mais rápido que isso ninguém lê); o gráfico pode ir mais rápido.
- Indisponível ou sem permissão: `data-estado` na caixa deixa o valor em `texto-desabilitado` e o texto diz o motivo.
- No Compose: `OdLeitura(valor = "42,8", unidade = "Mb/s", rotulo = "Download", largura = 5)`, que mede a largura com a fonte real e usa `fontFeatureSettings = "tnum"`. `odFormatar(valor, casas = 1)` aplica sinal, vírgula e casas fixas.
