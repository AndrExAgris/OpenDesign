# Densidade

As três densidades lado a lado: compacta, equilibrada (padrão) e arejada.

**Atributo:** `data-densidade="compacta|arejada"` no `<html>` ou num contêiner. Sem atributo: equilibrada.

**O que você fornece:** o padrão do projeto e, quando fizer sentido, a opção para o usuário trocar.

- Compacta: ferramentas técnicas e painéis com muita informação. `altura-controle` 30 px, espaços internos × 0,75.
- Equilibrada: o padrão geral. `altura-controle` 36 px.
- Arejada: leitura e aplicações voltadas ao usuário final. `altura-controle` 44 px (alvo de toque confortável), espaços × 1,25.
- A densidade muda espaços, alturas e margens. Fontes, raios e cores ficam iguais: densidade não é tema.
- Em CSS próprio, escreva espaços internos como `calc(var(--e-3) * var(--fator))` para acompanhar a densidade.
