# Pop-up de resultado (fim de partida) (1.3)

Vem do `Fim.svelte` do Minijogos (08/12/2026). Pop-up no centro, por cima da tela:

- `.resultado-fundo[data-tipo]`: `vitoria` (cabeçalho em `sucesso-texto`), `derrota` (`erro-texto`), `empate` ou `neutro` ("Fim de jogo", jogos de pontuação). O texto do cabeçalho diz o resultado: nunca só a cor.
- `.resultado-cabecalho` grande, `.resultado-titulo` e `.resultado-texto` opcionais, `.resultado-detalhes` com números (tempo, erros, pontos).
- `.resultado-acoes` dentro do cartão: "Mudar opções" (secundário) e "Novo jogo" (primário).
- "Ver tabuleiro" (terciário) fecha o pop-up e deixa `.resultado-reabrir` no pé ("Vitória: ver resultado").
- Vibração `vitoria`/`derrota` (ver Sensação). `.confete` curto na vitória e `.tremer` no erro são opcionais e somem com movimento reduzido (o padrão é decisão pendente: a especificação 1.0 pede "sem confetes").

Fundo: `sobreposicao-modal`. O Minijogos usava preto a 45%; está na lista de decisões.
