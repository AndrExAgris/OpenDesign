# Percepção de cor

A cor não precisa ser a mesma nos dois modos; a percepção precisa. Por isso cada cor é definida primeiro no modo escuro e depois adaptada ao claro por uma regra fixa, em OKLCH.

## Por que a mesma cor muda de aparência

- **Contraste simultâneo:** uma cor parece mais clara sobre fundo escuro e mais escura sobre fundo claro. O mesmo laranja que brilha no grafite parece pesado e "sujo" no branco.
- **Efeito Helmholtz-Kohlrausch:** cores saturadas parecem mais brilhantes do que cores neutras de mesma luminância, e o efeito é mais forte em ambiente escuro. No modo escuro, um preenchimento saturado já "acende"; no claro, a mesma saturação parece mais fraca.
- **O problema do amarelo escuro:** amarelo só é percebido como amarelo em claridade alta. Escurecido, vira marrom ou oliva. Isso limita o fundo de aviso no modo escuro.
- **Contraste de leitura não é aparência:** WCAG mede luminância relativa. Texto colorido precisa de um tom próprio em cada modo (mais claro no escuro, mais escuro no claro), separado do tom do preenchimento.

## A regra usada

1. **Modo escuro primeiro.** Cada cor recebe claridade (L), croma (C) e matiz (h) pensados para o grafite.
2. **Preenchimento no claro:** mesmo matiz; L sobe de 0,02 a 0,075 e C sobe de 3% a 5% (até o limite do sRGB). Laranja e fúcsia sobem mais, porque escurecem mais na percepção sobre o branco. Compensa o escurecimento aparente sobre o branco e a perda de vivacidade. Não se escurece o preenchimento para ganhar contraste: quem garante a leitura é o token `-sobre`.
3. **Texto sobre o preenchimento (`-sobre`):** escuro ou branco, o que der 4,5:1 ou mais. Se nenhum der, a claridade do preenchimento é ajustada o mínimo possível.
4. **Texto colorido (`-texto`):** no escuro, o menor L com 4,5:1 sobre todas as superfícies e sobre o fundo da etiqueta (e do aviso, nos estados); no claro, o maior L com 4,5:1 nos mesmos fundos. É o único tom que muda bastante entre os modos.
5. **Fundos:** o item selecionado da navegação usa `-fundo` (no escuro L 0,44 com croma até 0,11; no claro L 0,94). Avisos contextuais e etiquetas: a cor misturada à superfície em OKLab (avisos 16% no escuro e 14% no claro; etiquetas 20% e 18%), com mais tinta no aviso amarelo (18% e 32%; etiquetas 22% e 36%) para ele não virar bege. Como o fundo fica quase neutro, o amarelo escuro não chega a parecer marrom.
6. **Estados:** no claro, o preenchimento de erro e informação fica mais escuro que no escuro, porque é usado como borda e ícone sobre fundo claro e precisa de presença; sucesso e aviso ficam vivos.

## Valores (L · C · h em OKLCH)

### Destaque

| Cor | Escuro | L · C · h | Claro | L · C · h |
|---|---|---|---|---|
| Laranja | `#fc6c12` | 0,70 · 0,195 · 45° | `#fe864c` | 0,74 · 0,163 · 45° |
| Teal | `#36d2ba` | 0,78 · 0,130 · 180° | `#3be1c7` | 0,82 · 0,137 · 180° |
| Roxo | `#8758c1` | 0,56 · 0,160 · 302° | `#8f5ecc` | 0,58 · 0,166 · 302° |
| Índigo | `#5d6cd8` | 0,57 · 0,164 · 274° | `#5c6bdc` | 0,57 · 0,171 · 274° |
| Malva | `#cf8faa` | 0,72 · 0,085 · 352° | `#dc98b5` | 0,75 · 0,089 · 352° |
| Lima | `#a8e051` | 0,84 · 0,181 · 128° | `#ade753` | 0,86 · 0,186 · 128° |
| Fúcsia | `#c23eb3` | 0,59 · 0,210 · 333° | `#ee64dc` | 0,72 · 0,217 · 333° |
| Oliva | `#a7ac41` | 0,72 · 0,130 · 112° | `#b0b645` | 0,75 · 0,135 · 112° |
| Bronze | `#d48c4d` | 0,70 · 0,118 · 60° | `#e09452` | 0,73 · 0,123 · 60° |
| Grafite | `#8b9aab` | 0,68 · 0,030 · 252° | `#95a5b7` | 0,72 · 0,032 · 251° |

### Estado

| Estado | Escuro | L · C · h | Claro | L · C · h |
|---|---|---|---|---|
| Sucesso | `#48c063` | 0,72 · 0,170 · 148° | `#3dbe5d` | 0,71 · 0,177 · 148° |
| Erro | `#f74e62` | 0,66 · 0,204 · 18° | `#e0284a` | 0,59 · 0,215 · 18° |
| Aviso | `#ffcc60` | 0,87 · 0,137 · 84° | `#fbbc09` | 0,83 · 0,169 · 84° |
| Informação | `#40a2ef` | 0,69 · 0,145 · 246° | `#1a92e4` | 0,64 · 0,156 · 246° |

## Afastamento das cores de estado

Nenhuma cor de destaque fica no mesmo matiz de uma cor de estado. Matizes de estado: erro 18°, aviso 84°, sucesso 148°, informação 246°. Os pares mais próximos e a distância perceptual (ΔE em OKLab):

- Modo escuro: laranja e erro 0,099; oliva e sucesso 0,101; teal e sucesso 0,109; grafite e informação 0,115 (o grafite é quase neutro, a semelhança é só de matiz).
- Modo claro: índigo e informação 0,103; oliva e sucesso 0,111; oliva e aviso 0,115.

Abaixo de 0,08 as cores começam a parecer a mesma; todas ficaram acima disso.

## Ao criar uma cor nova

Defina L, C e h para o modo escuro, aplique a regra acima, confira `-sobre` e `-texto` com 4,5:1 nos dois modos e meça a distância até as quatro cores de estado.
