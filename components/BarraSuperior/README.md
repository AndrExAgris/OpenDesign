# BarraSuperior

Barra superior com o contexto da página (migalhas e título), pesquisa, ações locais e, no canto direito, notificações e a engrenagem de configurações; abaixo dela, as abas da navegação contextual.

**Classes:** `<header class="barra-superior">` com `.contexto` (contendo `ol.migalhas` e `h1`), uma `.busca` e botões. Abas: `.abas` com `button.aba[role=tab][aria-selected]`.

**O que você fornece:** título da página, migalhas quando a página está a mais de um nível da área principal, as ações locais, a engrenagem que abre o `MenuConfiguracoes`, e o script das abas.

- Ordem da esquerda para a direita: (botão de recolher o menu, se houver menu lateral), contexto, pesquisa, ações da página, um separador fino e as ações globais: notificações e, por último, a engrenagem.
- Aplicação só com barra superior: a engrenagem no canto superior direito abre o `MenuConfiguracoes`. Aplicação com menu lateral: as configurações ficam no rodapé do menu e a engrenagem sai da barra.
- Nunca um botão de sol e lua para o tema: o tema se troca só nas configurações.
- Três níveis de navegação: principal (`NavLateral`), contextual (`.abas`) e de página (migalhas, voltar, ações locais aqui).
- No máximo uma ação `.botao-primario` na barra; o resto secundário, terciário ou num menu.
- Altura `altura-barra-superior`, separação com `borda` fina.
- A aba selecionada recebe texto `texto` e um traço de 2 px em `primaria-texto`; as outras ficam em `texto-2`.
- No celular, a pesquisa vira um `.botao-icone` e as ações secundárias vão para um `Menu`; a engrenagem continua no canto direito.
