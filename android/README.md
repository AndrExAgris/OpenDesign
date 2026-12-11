# Open Design no Android (Jetpack Compose)

O Compose não usa CSS. Aqui ficam os tokens já resolvidos para plataformas nativas e um módulo de biblioteca Compose com o tema e os componentes de app: barra inferior, tela de configurações, diálogos, folhas inferiores, toasts, leituras ao vivo, estados de recurso, gráfico em tempo real, escalas de instrumentos e grade.

## O que tem nesta pasta

No design system aberto no Claude ficam só este guia e o `tokens-resolvidos.json`; o código (Kotlin, Gradle, Python e fontes TTF) vem no pacote para download, na pasta `open-design/android/`.

| Caminho | O que é |
|---|---|
| `tokens-resolvidos.json` | Os tokens sem nada de CSS: cores já resolvidas por modo (sem aliases), medidas em números (dp), textos em sp, sombras em camadas, tempos em ms. Serve para qualquer plataforma nativa (Compose, Godot, GTK, terminal). |
| `ferramentas/exportar_tokens.py` | Gera o `tokens-resolvidos.json` a partir do `tokens.json`. |
| `ferramentas/gerar_compose.py` | Gera o Kotlin dos tokens (`Gerado*.kt`) a partir do `tokens-resolvidos.json`. |
| `ferramentas/gerar_icones.py` | Converte ícones Tabler em `ImageVector` (`Icones.kt`), com o traço de 1,75. |
| `opendesign/` | Módulo de biblioteca Android: tema, componentes, fontes (`res/font`) e ícones. |
| `exemplo/MainActivity.kt` | Um app de ferramentas de exemplo usando tudo junto. |

## Como usar num app

1. Copie a pasta `opendesign/` para a raiz do projeto Android.
2. Em `settings.gradle.kts`: `include(":opendesign")`.
3. No `build.gradle.kts` do app: `implementation(project(":opendesign"))`. O projeto precisa dos plugins `com.android.library`, `org.jetbrains.kotlin.android` e `org.jetbrains.kotlin.plugin.compose` declarados na raiz.
4. Na Activity:

```kotlin
override fun onCreate(savedInstanceState: Bundle?) {
    super.onCreate(savedInstanceState)
    enableEdgeToEdge()
    setContent {
        var prefs by rememberOdPreferencias()          // guarda tema, cores, densidade, animações
        OpenDesignTema(prefs) { App(prefs) { prefs = it } }
    }
}
```

5. Dentro do tema, as cores e estilos ficam em `OdTema.cores`, `OdTema.tipografia`, `OdTema.densidade` e `OdTema.sombras`. O `MaterialTheme` por baixo também recebe as cores e as fontes, então componentes do Material 3 usados direto (TextField, Slider, Checkbox) já saem no estilo do Open Design.

Requisitos: `minSdk` 26, Compose 1.9 ou mais novo (BOM 2025.08.00+), Material 3 e `activity-compose` (para o botão Voltar nas subtelas). Desde a 1.3 o `build.gradle.kts` do módulo segue o que os apps usam: AGP 9 (sem o plugin `kotlin.android`), `compileSdk` 37.2 e o BOM do Compose lido do catálogo do app (`libs.androidx.compose.bom`). A 1.3 foi compilada e passou no lint com AGP 9.5, Kotlin 2.4 e BOM 2026.11.

## Quando os tokens mudarem

```bash
python3 ferramentas/exportar_tokens.py   # tokens.json -> tokens-resolvidos.json
python3 ferramentas/gerar_compose.py     # tokens-resolvidos.json -> Gerado*.kt
python3 ferramentas/gerar_icones.py Bussola=compass Regua=ruler-measure   # ícones extras do app
```

Para usar outro pacote Kotlin: `--pacote com.exemplo.app.tema` nos dois geradores (e troque o `namespace` no `build.gradle.kts`).

## Componentes

| Web (CSS) | Compose |
|---|---|
| `.nav-inferior` | `OdBarraInferior(destinos, atual, aoEscolher)` com `OdDestino(id, rotulo, icone, iconeAtivo, contador)` |
| `.tela-app` | `OdTelaApp(titulo, aoVoltar, toasts, acoes, barraInferior) { padding -> … }` |
| `.interruptor` | `OdInterruptor(ligado, aoMudar)` |
| `.lista-config` | `OdGrupoConfig(titulo) { OdLinhaInterruptor / OdLinhaValor / OdLinhaOpcao / OdLinhaAcao / OdLinhaEmpilhada }` |
| `.segmentado` | `OdSegmentado(opcoes, selecionada, aoEscolher)` |
| `.amostras-cor` | `OdAmostrasCor(selecionada, aoEscolher, incluirSistema)` |
| Tela de configurações | `OdTelaConfiguracoes(preferencias, aoMudar, versao) { /* grupos do projeto */ }`: Aparência primeiro, depois os grupos, por fim Sobre |
| Tela Aparência | `OdConteudoAparencia(preferencias, aoMudar, toasts)` e `OdLinhaAparencia(preferencias, aoClicar)`, para quem monta a própria navegação |
| `dialog.dialogo` | `OdDialogo(titulo, texto, confirmar, aoConfirmar, aoFechar, destrutivo)` |
| `dialog.folha-inferior` | `OdFolhaInferior(aoFechar, titulo) { OdItemFolha(…) }` |
| `OpenDesign.toast()` | `val toasts = rememberOdToasts()`; `toasts.mostrar("Leituras exportadas.", acao = "Desfazer") { … }` |
| `.botao` | `OdBotao(texto, aoClicar, tipo = OdTipoBotao.Primario)`, `OdBotaoIcone(icone, descricao, aoClicar)` |
| `.leitura-caixa` | `OdCartaoLeitura(rotulo, valor, unidade, largura)`, `OdLeitura(…)`, `odFormatar(valor, casas)` |
| `.estado-recurso`, `.estado-chip` | `OdEstadoRecurso(tipo, titulo, texto, acao)`, `OdChipEstado(tipo)`, `OdPontoAoVivo()` |
| `svg.grafico` | `OdGraficoTempoReal(listOf(odSerieX(x), odSerieY(y), odSerieZ(z)), -10f, 10f)` |
| `svg.escala` | `OdEscalaLinear`, `OdEscalaArco`, `OdBussola`, `OdNivelBolha`, `OdRegua`, `OdInstrumento` |
| `.grade` | `OdGrade { celula(compacta = 2) { … } }` |
| `.cartao-atalho` (1.3) | `OdCartaoAtalho(icone, cor, nome, aoClicar, texto, estilo = OdEstiloAtalho.Suave)`, `OdGradeAtalhos(itens, colunas)`, `OdAtalho`, `OdQuadroIcone`, `odCorCategoria(OdCor.Roxo)` |
| `.vazio-simples`, `.carregando` (1.3) | `OdVazio(icone, titulo, texto, acao)` |
| `.contornado` (1.3) | `OdTextoContornado`, `OdIconeContornado`, `odTextoSobre(cor)`, `odCorContorno(tinta)` |
| Kit de tela (1.3) | `OdColuna(padding)`, `OdPainel(titulo)`, `OdAjuda`, `OdTituloSecao`, `OdResultado`, `OdLinhaContador`, `OdBotaoPasso`, `Modifier.odToqueSegurar` |
| `OpenDesign.vibrar()` (1.3) | `odVibrar(contexto, OdEvento.Erro, ligada)` (precisa de `VIBRATE` no manifesto) |

## Decisões para o Compose

### Sombras de relevo e afundado

O `Modifier.shadow()` antigo do Compose não faz o que o CSS faz: ele simula uma luz vinda de cima a partir de uma "elevação", e o resultado muda de aparelho para aparelho. Desde o Compose 1.9 existem `Modifier.dropShadow()` e `Modifier.innerShadow()`, que recebem deslocamento, desfoque, espalhamento e cor, como o `box-shadow`. O Open Design usa esses dois:

- `sombra-relevo` (botões em repouso): as mesmas camadas do CSS, em `dropShadow`, desenhadas antes do fundo do botão.
- Pressionar: a sombra some em `duracao-rapida` (alfa animado até 0) e o interior não muda, igual à web. Em `OdBotao` isso já vem pronto; em componentes próprios, use `Modifier.odRelevo(forma, pressionado)`.
- `sombra-afundado` (campos): `innerShadow`, desenhada depois do fundo (`Modifier.odAfundado(forma)`).
- Menus, toasts, diálogos e folhas: `sombra-menu` e `sombra-dialogo` pelo mesmo caminho (`Modifier.odSombra(OdTema.sombras.menu, forma)`).
- No modo escuro as sombras quase não aparecem; quem separa as camadas é a luminosidade das superfícies (fundo, superfície, superfície elevada), como na web.

Por isso o mínimo é Compose 1.9. Os valores vêm dos mesmos tokens da web, então web e Android ficam iguais.

### Cores dinâmicas do Android 12+ (Material You)

O app ignora as cores dinâmicas por padrão. A pessoa pode escolher "Sistema" como cor principal nas configurações (uma 11ª amostra que só aparece no Android 12 ou mais novo), e só a principal muda:

- Neutros, estados (sucesso, erro, aviso, info), cores de gráfico e escalas continuam do Open Design. São eles que garantem os contrastes medidos e a distância entre a cor de destaque e as cores de estado. Um papel de parede vermelho deixaria a cor principal parecida com o erro; um amarelo, com o aviso.
- A cor do sistema entra como uma família normal: `primary` vira preenchimento e texto, `onPrimary` o texto sobre ela (conferido em 4,5:1; se não passar, troca pela tinta escura ou pelo branco) e `primaryContainer` o fundo tingido.
- A secundária não segue o sistema, para não repetir a principal.
- No código: `OdPreferencias(corDoSistema = true)`; abaixo do Android 12 o tema usa a cor escolhida.

## Fontes e ícones

- `res/font` tem cópias estáticas (TTF) das mesmas fontes da web: Geist 400, 500 e 600; Literata 400, 600 e itálico; JetBrains Mono 400 e 600. Licença SIL OFL 1.1 (veja `assets/Licencas`).
- `OdIcones` tem os ícones que os componentes usam. Para outros, rode `gerar_icones.py` com `Nome=nome-tabler` (acrescente `-filled` para a versão preenchida). Licença MIT.

## Situação

O código Kotlin foi escrito para o Compose 1.9 e o Material 3, e a sintaxe foi conferida com o compilador Kotlin 2.2. Ele ainda não foi compilado contra as bibliotecas do Android, que não estavam disponíveis no ambiente onde foi gerado. O primeiro passo num projeto real é rodar o build e corrigir o que o compilador apontar. No Claude Code: "compile o módulo opendesign e corrija os erros sem mudar o visual".
