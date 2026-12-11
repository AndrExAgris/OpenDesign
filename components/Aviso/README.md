# Aviso

Aviso contextual: erro, validação ou orientação mostrado junto do conteúdo a que se refere.

**Classes:** `.aviso` com `data-tipo="sucesso|erro|aviso"` (sem atributo: informação). Dentro: um ícone SVG e um `<div>` com `.aviso-titulo` e um `<p>`.

**O que você fornece:** o ícone do tipo, um título curto que diz o que aconteceu e uma frase com o que fazer. `role="alert"` para erros, `role="status"` para o resto.

- Fundo quase neutro (`info-fundo`, `sucesso-fundo`, `aviso-fundo`, `erro-fundo`: a cor do estado a 16% sobre a superfície, 18% no aviso; no claro 14% e 32%), borda na cor cheia, corpo em `texto`.
- Modo escuro: ícone na cor cheia e título em `-texto`. Modo claro: ícone em `-texto` (a cor cheia some sobre o fundo claro) e título em `texto` neutro.
- Sempre ícone e texto: a cor nunca carrega o significado sozinha.
- Fique perto do que causou o aviso; erros de um campo vão em `.mensagem-erro` no próprio `Campo`.
- Confirmação rápida de algo concluído é `Toast`, não aviso.
