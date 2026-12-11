# Instrumentos

Regras de cor e desenho para escalas de instrumentos: régua, nível, bússola, afinador e velocímetro. O que muda de um para outro é a geometria; as cores e o comportamento são os mesmos.

**Classes:** `<svg class="escala">` desenhado em `currentColor`, com as partes marcadas por classe: `.trilho`, `.faixa-ok`, `.faixa-atencao`, `.faixa-perigo`, `.marca`, `.marca-menor`, `.referencia`, `.ponteiro`; textos com `text` (e `.rotulo-referencia` para o N da bússola). `data-dentro="true"` no `svg` e no contêiner `.instrumento` quando a leitura está na faixa aceitável. `.instrumento-estado` diz o estado em texto.

**O que você fornece:** a geometria (linear, arco, círculo), os limites de cada faixa e o texto de estado.

**Regras de cor**
- Ponteiro neutro: `escala-ponteiro` (`texto`), alto contraste, sempre visível sobre qualquer faixa.
- A faixa embaixo do ponteiro diz o que é aceitável: `escala-faixa-ok` (verde suave), `escala-faixa-atencao` (amarelo suave) e `escala-faixa-perigo` (vermelho suave). São tintas leves sobre a superfície, não cores cheias.
- Dentro da faixa OK, o ponteiro e o número viram `escala-dentro` (`sucesso-texto`) e o texto de estado confirma com ícone ("Afinado", "Nivelado"). Cor, ícone e texto juntos; nunca só a cor.
- Faixa de perigo só quando passar do limite tem consequência real (velocidade acima do limite, temperatura alta). Fora da faixa OK de um afinador não é perigo: é só "acima" ou "abaixo", em `texto-2`, com a direção da correção.
- Referência em `escala-referencia` (`primaria-texto`): norte da bússola, nota-alvo do afinador, zero do nível, cursor da régua.
- Marcas maiores e números em `escala-marca` (`texto-2`); subdivisões em `escala-marca-menor`; trilho em `escala-trilho`. Números ficam fora das faixas.

**Por instrumento**
- Afinador: escala linear de −50 a +50 cents; OK ±5, atenção ±15; triângulo de referência no zero.
- Nível: bolha neutra num círculo; círculo OK de ±1°; a bolha muda de cor ao entrar.
- Bússola: o mostrador gira e a linha de fé (topo) fica parada, em `escala-ponteiro`; N em `escala-referencia`; pontos cardeais em português (N, L, S, O).
- Velocímetro: arco de 240°; atenção e perigo só a partir do limite que a pessoa definir.
- Régua: marcas de 1, 5 e 10 mm na escala real da tela (no Android, `xdpi` e `ydpi` do aparelho); a medida em `escala-referencia` com a faixa preenchida até ela.

**Movimento**
- Ponteiros acompanham o sensor sem animação extra (o próprio dado já é contínuo); suavize o ruído no dado (média móvel), não na animação.
- Com reduzir animações, as leituras continuam, mas o texto atualiza no máximo uma vez por segundo.
- Vibração curta (háptico) ao entrar na faixa OK, se a pessoa ativar nas configurações.
- No Compose: `OdEscalaLinear`, `OdEscalaArco`, `OdBussola`, `OdNivelBolha` e `OdRegua`, todos com `faixas = listOf(OdFaixa(-5f, 5f, OdTipoFaixa.Ok), …)`.
