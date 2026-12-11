# Carregando (1.3)

- `.carregando` com `.roda` (roda na primária) e um texto curto ("Montando a partida…"). Só aparece depois de `atraso-carregando` (150 ms): o que é rápido não pisca.
- `.carregando.carregando-tela`: no meio de uma tela inteira (abrir jogo, entrar numa sala).
- `.roda` dentro de uma `.linha-config` (exportando) fica menor, à direita, com `aria-busy="true"` na linha.
- Botões continuam com `aria-busy="true"` (o rótulo some, o tamanho fica).
- Lista ou grade que ainda vai chegar: `.esqueleto` (já na 1.2).
- Estado vazio: `.vazio` (borda tracejada, páginas de conteúdo) ou `.vazio-simples` (sem moldura, apps). Qual vira o padrão está na lista de decisões.
