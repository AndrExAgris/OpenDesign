# Contorno e texto sobre cor qualquer (1.3)

Vem do contador de vida do Assistente de Tabuleiro (`Contorno.kt`). Para texto e ícones sobre um fundo que não é do sistema: cor escolhida pelo jogador, foto, fundo pintado.

- A tinta sai da luminância do fundo: acima de 0,40, `tinta-escura` (#14181C); senão, `tinta-clara` (#FFF). Web: `OpenDesign.textoSobre('#d3202a')` devolve `'escura'` ou `'clara'`. Compose: `odTextoSobre(cor)`.
- O contorno é a tinta oposta. Web: `.contornado` (texto, `paint-order: stroke`) e `.icone-contornado` (ícone de traço, por sombras sem desfoque), com `data-tinta="escura"` quando o texto é escuro. Compose: `OdTextoContornado`, `OdIconeContornado`, `odCorContorno(tinta)`.
- Espessura: 1,25 (texto pequeno e ícones); números grandes, uns 2,25.
- No Assistente a pessoa escolhe a tinta (branco ou preto) no perfil, e o automático saiu; o padrão (automático ou escolha) fica com cada projeto.
