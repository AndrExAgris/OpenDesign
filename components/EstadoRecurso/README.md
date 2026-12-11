# EstadoRecurso

Os três estados de um recurso do aparelho: indisponível, precisa de permissão e medição em andamento. Em tela cheia (ou no lugar do card) e em versão curta, como etiqueta.

**Classes:** `<div class="estado-recurso" data-estado="indisponivel|permissao|medindo">` com `<span class="estado-icone">` (ícone), `h3`, `p` e `.grupo-acoes`. Versão curta: `<span class="estado-chip" data-estado="…">` com ícone ou `.ponto-ao-vivo`.

**O que você fornece:** o nome do recurso, o motivo em linguagem simples e a ação.

| Estado | Quando | Visual | Ação |
|---|---|---|---|
| Indisponível neste aparelho | O hardware não existe (sem barômetro, sem NFC) | Ícone e título em `texto-2` sobre `superficie-sutil` | Nenhuma. Diga o que falta; não esconda a ferramenta da lista, marque-a como indisponível |
| Precisa de permissão | O Android exige autorização (microfone, localização, uso de dados) | Ícone `info-texto` sobre `info-fundo` | "Permitir …" (primário). Se a pessoa negou de vez, "Abrir configurações do Android" |
| Medindo | Leitura em andamento | Ícone `primaria-texto` sobre `primaria-fundo` e `.ponto-ao-vivo` pulsando | "Parar" (secundário), tempo decorrido com números tabulares |

- Explique o porquê antes de pedir a permissão ("Para medir o ruído, o app precisa usar o microfone. Nada é gravado."). O pedido do sistema só aparece depois que a pessoa tocar em Permitir.
- Peça a permissão quando a pessoa abrir a ferramenta que precisa dela, nunca na abertura do app.
- O ponto pulsa em `duracao-pulso` (1,6 s) e fica parado com reduzir animações.
- Medição pausada: `estado-chip` neutro com ícone de pausa. Concluída: `Toast` de sucesso.
- No Compose: `OdEstadoRecurso(tipo = OdTipoEstado.Permissao, titulo, texto, acao = "Permitir microfone", aoAgir)` e `OdChipEstado(…)`.
