# Open Design no Android (Jetpack Compose)

Um módulo de biblioteca Compose com o tema e os componentes de app do Open Design: barra inferior, tela de configurações com a Aparência, diálogos, folhas inferiores, toasts, leituras ao vivo, gráficos, escalas e cartões de atalho. Os valores vêm dos mesmos tokens da Web, então um app Android e um site do Open Design ficam iguais.

## O que tem nesta pasta

| Caminho | O que é |
|---|---|
| `opendesign/` | Módulo de biblioteca Android: tema, componentes, fontes (`res/font`) e ícones. |
| `ferramentas/gerar_compose.py` | Gera o Kotlin dos tokens (`Gerado*.kt`) a partir de `tokens/tokens.css` e `componentes/open-design.css`. |
| `ferramentas/gerar_icones.py` | Converte ícones Tabler em `ImageVector` (`Icones.kt`), com o traço de 1,75. |
| `exemplo/MainActivity.kt` | Um app de ferramentas de exemplo usando tudo junto. |

## Como usar num app

1. Na raiz do repositório OpenDesign: `python3 ferramentas/instalar.py android ../MeuApp/opendesign`. Ele copia o módulo e grava `OPEN-DESIGN.md` com a versão de origem.
2. Em `settings.gradle.kts`: `include(":opendesign")`.
3. No `build.gradle.kts` do app: `implementation(project(":opendesign"))`. O projeto precisa dos plugins `com.android.library` e `org.jetbrains.kotlin.plugin.compose` declarados na raiz, e de `libs.androidx.compose.bom` no catálogo de versões.
4. Na Activity:

```kotlin
override fun onCreate(savedInstanceState: Bundle?) {
    super.onCreate(savedInstanceState)
    enableEdgeToEdge()
    setContent {
        var prefs by rememberOdPreferencias()          // cor de destaque, fundo, toque, animações, densidade
        OpenDesignTema(prefs) { App(prefs) { prefs = it } }
    }
}
```

5. Dentro do tema, cores e estilos ficam em `OdTema.cores`, `OdTema.tipografia`, `OdTema.densidade` e `OdTema.sombras`. O `MaterialTheme` por baixo recebe as mesmas cores e fontes, então componentes do Material 3 usados direto (TextField, Slider, Checkbox…) já saem no estilo do Open Design.

Requisitos: `minSdk` 26, AGP 9, Compose 1.9 ou mais novo, Material 3 e `activity-compose` (para o botão Voltar nas subtelas). Num projeto com AGP 8, acrescente `id("org.jetbrains.kotlin.android")` aos plugins do módulo.

## Aparência

As mesmas escolhas da Web, com as mesmas chaves salvas (`familia`, `superficie`, `toque`, `movimento`, `densidade`):

| Escolha | Em `OdPreferencias` | Padrão |
|---|---|---|
| Cor de destaque (12 famílias) | `familia = OdCor.Laranja` | Laranja |
| Fundo | `fundo = OdFundo.Cinza`, `OdFundo.Ardosia` ou `OdFundo.Oled` | Cinza |
| Profundidade ao toque | `profundidadeAoToque` | ligada |
| Animações: sem animação, reduzidas, completas | `movimento = OdNivelMovimento.Completo` | `null`: segue o sistema (reduzidas se as animações do Android estiverem desligadas) |
| Densidade: compacta, padrão, confortável | `densidade = OdDensidade.Equilibrada` | padrão |

Para outro padrão no app, passe `rememberOdPreferencias(padrao = OdPreferencias(familia = OdCor.VerdePetroleo))`.

Em componentes próprios:

- `OdTema.duracao(ms)` devolve a duração ajustada ao nível de animação (0 sem animação; no máximo 120 ms com animações reduzidas).
- `Modifier.odProfundidade(interacao)` encolhe o elemento para 98% enquanto pressionado (`linha = true`: 99%), só quando a opção está ligada e as animações estão completas.

## Quando os tokens mudarem

Na raiz do repositório:

```bash
python3 ferramentas/gerar_tokens.py               # especificação -> tokens/tokens.css e tokens.json
python3 android/ferramentas/gerar_compose.py      # CSS -> Gerado*.kt
python3 android/ferramentas/gerar_icones.py Bussola=compass Regua=ruler-measure   # ícones extras do app
```

O gerador resolve as variáveis do CSS (inclusive `color-mix` em OKLab), então as cores no Android são exatamente as da Web.

## Componentes

| Web (CSS) | Compose |
|---|---|
| `.nav-inferior` | `OdBarraInferior(destinos, atual, aoEscolher)` com `OdDestino(id, rotulo, icone, iconeAtivo, contador)` |
| `.tela-app` | `OdTelaApp(titulo, aoVoltar, toasts, acoes, barraInferior) { padding -> … }` |
| `.interruptor` | `OdInterruptor(ligado, aoMudar)` |
| `.lista-config` | `OdGrupoConfig(titulo) { OdLinhaInterruptor / OdLinhaValor / OdLinhaOpcao / OdLinhaAcao / OdLinhaEmpilhada }` |
| `.segmentado` | `OdSegmentado(opcoes, selecionada, aoEscolher)` |
| `.amostras-cor` | `OdAmostrasCor(selecionada, aoEscolher)` |
| Tela de configurações | `OdTelaConfiguracoes(preferencias, aoMudar, versao) { /* grupos do projeto */ }`: Aparência primeiro, depois os grupos, por fim Sobre |
| Aparência (`data-od-aparencia`) | `OdConteudoAparencia(preferencias, aoMudar, toasts)` e `OdLinhaAparencia(preferencias, aoClicar)`, para quem monta a própria navegação |
| `dialog.dialogo` | `OdDialogo(titulo, texto, confirmar, aoConfirmar, aoFechar, destrutivo)` |
| `dialog.folha-inferior` | `OdFolhaInferior(aoFechar, titulo) { OdItemFolha(…) }` |
| `OpenDesign.toast()` | `val toasts = rememberOdToasts()`; `toasts.mostrar("Leituras exportadas.", acao = "Desfazer") { … }` |
| `.botao` | `OdBotao(texto, aoClicar, tipo = OdTipoBotao.Primario)` (Primario, Secundario tonal, Contornado, Terciario, Destrutivo, DestrutivoForte), `OdBotaoIcone(icone, descricao, aoClicar)` |
| `.leitura-caixa` | `OdCartaoLeitura(rotulo, valor, unidade, largura)`, `OdLeitura(…)`, `odFormatar(valor, casas)` |
| `.estado-recurso`, `.estado-chip` | `OdEstadoRecurso(tipo, titulo, texto, acao)`, `OdChipEstado(tipo)`, `OdPontoAoVivo()` |
| `svg.grafico` | `OdGraficoTempoReal(listOf(odSerieX(x), odSerieY(y), odSerieZ(z)), -10f, 10f)` |
| `svg.escala` | `OdEscalaLinear`, `OdEscalaArco`, `OdBussola`, `OdNivelBolha`, `OdRegua`, `OdInstrumento` |
| `.grade` | `OdGrade { celula(compacta = 2) { … } }` |
| `.cartao-atalho` | `OdCartaoAtalho(icone, cor, nome, aoClicar, texto, estilo = OdEstiloAtalho.Suave)`, `OdGradeAtalhos(itens, colunas)`, `OdAtalho`, `OdQuadroIcone`, `odCorCategoria(OdCor.Violeta)` |
| `.vazio-simples`, `.carregando` | `OdVazio(icone, titulo, texto, acao)` |
| `.contornado` | `OdTextoContornado`, `OdIconeContornado`, `odTextoSobre(cor)`, `odCorContorno(tinta)` |
| Kit de tela | `OdColuna(padding)`, `OdPainel(titulo)`, `OdAjuda`, `OdTituloSecao`, `OdResultado`, `OdLinhaContador`, `OdBotaoPasso`, `Modifier.odToqueSegurar` |
| `OpenDesign.vibrar()` | `odVibrar(contexto, OdEvento.Erro, ligada)` (precisa de `VIBRATE` no manifesto) |

## Decisões para o Compose

- **Sombras.** Controles e contêineres não têm sombra; quem separa as camadas é a luminosidade das superfícies. Menus, toasts, diálogos e folhas usam `sombra-menu` e `sombra-dialogo` com `Modifier.dropShadow()` e `innerShadow()` do Compose 1.9 (`Modifier.odSombra(OdTema.sombras.menu, forma)`), com as mesmas camadas do CSS.
- **Cores dinâmicas (Material You).** Não são usadas: as 12 famílias foram medidas para contraste AA e para ficar longe das cores de estado, o que uma cor tirada do papel de parede não garante.
- **Tema claro.** O Open Design é só escuro; a Ardósia troca as superfícies por um cinza azulado e o OLED, pela escala de preto puro.

## Fontes e ícones

- `res/font`: Inter e Source Serif 4 variáveis (redondo e itálico) e JetBrains Mono 400 e 600, as mesmas fontes da Web. Licença SIL OFL 1.1 (textos em `fontes/licencas/`, na raiz do repositório).
- `OdIcones` tem os ícones que os componentes usam. Para outros, rode `gerar_icones.py` com `Nome=nome-tabler` (acrescente `-filled` para a versão preenchida). Licença MIT.
