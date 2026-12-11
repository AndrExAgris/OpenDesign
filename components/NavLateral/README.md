# NavLateral

Menu lateral do desktop para a navegação principal, expansível (ícone e texto) e recolhível (só ícones com dica), com as configurações fixas no rodapé.

**Classes:** `<nav class="nav-lateral" aria-label="Principal">` com duas partes: `.nav-lista` (rola se for longa; contém `.nav-grupo` e os `<a class="nav-item">`) e `.nav-rodape` (fixo no fim da tela). Cada item tem um ícone SVG e `<span class="nav-rotulo">`. Recolhido: `data-recolhido="true"` no `nav`; cada item leva `data-dica="Nome"` para a dica.

**O que você fornece:** os itens (ícone e nome, sempre os dois), `aria-current="page"` no item atual, o item Configurações no rodapé e o botão que alterna `data-recolhido` (na `BarraSuperior`).

- Configurações fica sempre em `.nav-rodape`, colado ao fim da tela, nunca como último item no meio da lista. Se houver conta ou perfil, ele vai no rodapé também, acima de Configurações.
- O rodapé abre a página de configurações ou o `MenuConfiguracoes`. O tema (sistema, claro, escuro) só se troca lá.
- O menu é parte da superfície principal: fundo `fundo`, separado do conteúdo por uma `borda` fina, sem sombra.
- Item em repouso: `texto-2`; hover: `sobreposicao-hover`; atual: fundo `primaria-fundo`, ícone `primaria-texto` e uma barra de 3 px em `primaria-texto` na borda.
- Largura `largura-nav` (expandido) e `largura-nav-compacta` (recolhido); altura do item `altura-item-nav`, que muda com a densidade.
- No celular o mesmo menu vira gaveta sobre `sobreposicao-modal` (com o rodapé no fim da gaveta), ou dá lugar à `NavInferior`.
- Mais de 8 itens: agrupe com `.nav-grupo`.
