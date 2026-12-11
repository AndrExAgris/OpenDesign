# TopoSite

Topo de site ou ferramenta sem menu lateral: barra superior com a marca e a engrenagem, abas de navegação logo abaixo, os dois fixos no topo e alinhados com `.conteudo`.

**Classes:** `<div class="topo-site">` com `<header class="barra-superior">` (`.contexto` com `a.marca`, e a engrenagem `.botao-icone` com `data-od-alternar`), `<nav class="abas">` com `a.aba` (`aria-current="page"` no atual, `aria-disabled="true"` quando indisponível, `.aba-contagem` opcional) e o `MenuConfiguracoes` (`.menu-configuracoes`), que fica ancorado sob a engrenagem.

**O que você fornece:** o nome e o ícone da marca, de 2 a 6 abas com ícone e nome, e as opções do projeto no painel.

- A engrenagem é sempre o último item à direita. Tema só no painel, nunca sol e lua no topo.
- Painel: `<div class="lista-config" data-od-linha-aparencia="cfg-aparencia"></div>` e `<div data-od-tela="cfg-aparencia" data-od-titulo="Aparência" data-od-aparencia hidden></div>` são preenchidos pelo script com a linha e a tela de Aparência.
- No celular as abas rolam para o lado; a engrenagem continua no canto direito.
- Site com menu lateral: use `NavLateral` e não este topo.
