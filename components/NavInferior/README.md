# NavInferior

Barra de navegação inferior do celular, para apps com 3 a 5 áreas principais; o último item pode ser "Mais".

**Classes:** `<nav class="nav-inferior" aria-label="Principal">` com `<a>` contendo `<span class="marca-icone">` e o nome. Dentro da marca: o ícone de contorno com `.icone-repouso` e, se a Tabler tiver a versão preenchida, ela com `.icone-ativo`. `<span class="contador">3</span>` mostra novidades; vazio, vira um ponto.

**O que você fornece:** de 2 a 4 destinos mais "Mais" (ou 3 a 5 sem ele), cada um com ícone e nome curto, `aria-current="page"` no atual e o total de novidades também em texto para leitores de tela (`<span class="sr-only">, 3 novos</span>`).

- Item atual: ícone preenchido em `primaria-texto` sobre a marca `primaria-fundo` (pílula de 56 × 30) e nome em `texto` com peso 600; os outros em `texto-2`. A forma preenchida reforça a seleção além da cor; quando a Tabler não tem a versão preenchida (wifi, por exemplo), fica o contorno e a marca tingida basta.
- Altura `altura-nav-inferior` (64) mais a área segura do aparelho (`env(safe-area-inset-bottom)`); cada destino tem pelo menos `alvo-toque` (48) de altura.
- Contador em `erro` com texto `erro-sobre`, anel na cor da barra. Até 99; acima disso, "99+". Use o ponto vazio quando o número não importa.
- "Mais" fica no fim e abre uma página com configurações, conta e áreas secundárias, como no Mihon. Não é um menu que salta do ícone.
- Mais de 5 áreas principais: use o menu lateral como gaveta (`NavLateral`).
- Dentro de `TelaApp` a barra fica fixa embaixo e o conteúdo rola por cima dela sem ficar escondido.
- No Compose: `OdBarraInferior(destinos, atual, aoEscolher)`, sobre a `NavigationBar` do Material 3 com as cores do Open Design.
