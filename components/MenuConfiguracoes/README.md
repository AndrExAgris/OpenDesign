# MenuConfiguracoes

Painel de configurações do desktop. Abre pela engrenagem no canto superior direito (aplicações só com barra superior) ou pelo item Configurações no rodapé do menu lateral.

**Classes:** `.flutuante.menu-configuracoes[role=dialog]` com `data-od-painel` e `data-od-telas`. Dentro: `.config-cabecalho` (voltar com `data-od-voltar data-od-voltar-auto` e `h2` com `data-od-titulo-tela`) e as telas `[data-od-tela]`. Tela inicial: a linha **Aparência** (`.lista-config` com `data-od-ir`) e, embaixo, os grupos do projeto (`.config-grupo` com `.rotulo` e uma `.lista-config`). Tela Aparência: os controles do componente `Aparencia`.

**O que você fornece:** o botão que abre (engrenagem `.botao-icone` com `aria-label="Configurações"`, `data-od-alternar="id"`), o posicionamento ancorado nele e as opções do projeto. A linha e a tela de Aparência vêm prontas do `scripts/open-design.js`: o painel sempre abre na tela inicial, fecha com Esc ou clique fora, e cada opção usa `data-od-definir`.

- Ordem: Aparência sempre primeiro; depois as opções do projeto (dados, atualização, notificações), em grupos com título curto.
- Projeto sem opções próprias: o painel abre direto na tela Aparência (ponha só ela no painel, sem a tela inicial).
- Muitas opções de projeto: deixe no painel as mais usadas e acrescente uma linha "Todas as configurações" que leva a uma página.
- Este é o único lugar para trocar o tema. Nada de sol e lua no cabeçalho.
- No celular, o mesmo arranjo fica na `TelaConfiguracoes`, aberta pelo item "Mais" da `NavInferior`.
