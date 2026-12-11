# Interruptor

Liga e desliga uma opção com efeito imediato, sem botão de salvar.

**Classes:** `<input class="interruptor" type="checkbox" role="switch">` dentro de um `<label>` (ou numa `ListaConfiguracoes`). Ligue a uma preferência do sistema com `data-od-definir="movimento=reduzido"`.

**O que você fornece:** o rótulo, que descreve o estado ligado ("Vibrar ao atingir o alvo"), e o efeito ao mudar.

- Desligado: trilho `superficie-sutil` com contorno `borda-controle`, polegar pequeno em `texto-2`.
- Ligado: trilho `primaria`, polegar maior em `primaria-sobre`. No claro, contorno `primaria-texto` para cores principais claras (lima, teal) não sumirem no branco.
- Hover e pressionado: halo `sobreposicao-hover` e `sobreposicao-pressionado` em volta do polegar.
- Desabilitado: trilho `superficie-sutil`, contorno `borda`, polegar `texto-desabilitado`. Diga o motivo na descrição da linha.
- 44 × 26 de desenho e 48 de área de toque. Usa `raio-total` (como o polegar do slider): a forma de pílula é o que identifica o interruptor.
- Interruptor muda na hora. Se a mudança precisa de confirmação, use `Escolha` (caixa de seleção) num formulário com salvar.
- No Compose: `OdInterruptor(ligado, aoMudar)`, sobre o `Switch` do Material 3.
