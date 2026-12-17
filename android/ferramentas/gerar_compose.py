"""Gera o código Kotlin dos tokens do Open Design para Jetpack Compose.

Lê o CSS da Web, que é a fonte única dos valores: tokens/tokens.css (gerado da especificação) e a ligação dos
componentes em componentes/open-design.css. Resolve as variáveis (var(), rgb() com alfa e color-mix em OKLab)
e escreve GeradoCores.kt, GeradoTipografia.kt, GeradoMedidas.kt e GeradoSombras.kt. Os componentes (Tema.kt,
Botao.kt, …) são escritos à mão e só leem o que este script gera.

Uso, na raiz do repositório:  python3 android/ferramentas/gerar_compose.py
Rode de novo sempre que os tokens mudarem (depois de ferramentas/gerar_tokens.py)."""
import json
import re
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[2]
PACOTE = "io.github.andrexagris.opendesign"
SAIDA = RAIZ / "android/opendesign/src/main/kotlin" / PACOTE.replace(".", "/")
CAB = f"// Gerado por android/ferramentas/gerar_compose.py a partir de tokens/tokens.css e componentes/open-design.css. Não edite à mão.\npackage {PACOTE}\n\n"

TOKENS = (RAIZ / "tokens/tokens.css").read_text()
COMPONENTES = (RAIZ / "componentes/open-design.css").read_text()
JSON = json.loads((RAIZ / "tokens/tokens.json").read_text())


# ---------------- leitura das variáveis ----------------
def sem_comentarios(css):
    return re.sub(r"/\*.*?\*/", "", css, flags=re.S)


def blocos(css, seletor):
    """Corpo de todas as regras cujo seletor é exatamente `seletor`."""
    css = sem_comentarios(css)
    return [m.group(1) for m in re.finditer(r"(?:^|[}\n])\s*" + re.escape(seletor) + r"\s*\{([^{}]*)\}", css)]


def variaveis(*corpos):
    v = {}
    for corpo in corpos:
        for nome, valor in re.findall(r"(--[\w-]+)\s*:\s*([^;]+);", corpo):
            v[nome] = valor.strip()
    return v


BASE = variaveis(*blocos(TOKENS, ":root"), *blocos(COMPONENTES, ":root"))
OLED = variaveis(*blocos(TOKENS, ':root[data-superficie="oled"]'))
ARDOSIA = variaveis(*blocos(TOKENS, ':root[data-superficie="ardosia"]'))
DENS = {d: variaveis(*blocos(COMPONENTES, f':root[data-densidade="{d}"]')) for d in ("compacta", "equilibrada", "arejada")}


def resolver(valor, extra=None, fundo=0):
    def troca(m):
        nome, reserva = m.group(1), m.group(2)
        for fonte in (extra or {}, BASE):
            if nome in fonte:
                return resolver(fonte[nome], extra, fundo + 1)
        if reserva is not None:
            return resolver(reserva.strip(), extra, fundo + 1)
        raise KeyError(nome)
    if fundo > 30:
        raise RecursionError(valor)
    anterior = None
    while anterior != valor:
        anterior = valor
        valor = re.sub(r"var\(\s*(--[\w-]+)\s*(?:,\s*([^()]*(?:\([^()]*\))?[^()]*))?\)", troca, valor)
    return valor


def v(nome, extra=None):
    return resolver(BASE[nome] if not extra or nome not in extra else extra[nome], extra)


# ---------------- cores ----------------
def lin(c):
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def gam(c):
    c = max(0.0, min(1.0, c))
    return 12.92 * c if c <= 0.0031308 else 1.055 * c ** (1 / 2.4) - 0.055


def para_oklab(rgb):
    r, g, b = (lin(x) for x in rgb)
    l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b
    m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b
    s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b
    l, m, s = (x ** (1 / 3) for x in (l, m, s))
    return (0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s,
            1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
            0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s)


def de_oklab(lab):
    L, a, b = lab
    l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
    m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
    s = (L - 0.0894841775 * a - 1.2914855480 * b) ** 3
    r = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s
    g = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s
    bb = -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
    return tuple(gam(x) for x in (r, g, bb))


def cor(texto):
    """Devolve (r, g, b, a) em 0..1."""
    t = texto.strip()
    m = re.fullmatch(r"#([0-9a-fA-F]{3,8})", t)
    if m:
        h = m.group(1)
        if len(h) in (3, 4):
            h = "".join(c * 2 for c in h)
        a = int(h[6:8], 16) / 255 if len(h) == 8 else 1.0
        return (int(h[0:2], 16) / 255, int(h[2:4], 16) / 255, int(h[4:6], 16) / 255, a)
    m = re.fullmatch(r"rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)\s*(?:[/,]\s*([\d.]+%?))?\s*\)", t)
    if m:
        a = m.group(4)
        a = 1.0 if a is None else float(a[:-1]) / 100 if a.endswith("%") else float(a)
        return (float(m.group(1)) / 255, float(m.group(2)) / 255, float(m.group(3)) / 255, a)
    m = re.fullmatch(r"color-mix\(\s*in oklab\s*,\s*(.+?)\s+([\d.]+)%\s*,\s*(.+?)\s*\)", t)
    if m:
        c1, p, c2 = cor(m.group(1)), float(m.group(2)) / 100, cor(m.group(3))
        assert c1[3] == 1 and c2[3] == 1, t
        l1, l2 = para_oklab(c1[:3]), para_oklab(c2[:3])
        return (*de_oklab(tuple(x * p + y * (1 - p) for x, y in zip(l1, l2))), 1.0)
    if t == "transparent":
        return (0, 0, 0, 0)
    raise ValueError(f"cor não reconhecida: {t}")


def kt(c):
    r, g, b, a = (round(x * 255) for x in c)
    return f"Color(0x{a:02X}{r:02X}{g:02X}{b:02X})"


def kc(nome, extra=None):
    return kt(cor(v(nome, extra)))


def px(nome, extra=None):
    m = re.fullmatch(r"(-?[\d.]+)(px|ms)?", v(nome, extra))
    n = float(m.group(1))
    return int(n) if n.is_integer() else n


def dp(n):
    return f"{n}.dp"


# ---------------- GeradoCores.kt ----------------
FAMILIAS = JSON["families"]
ENUM = {"orange": "Laranja", "teal": "VerdePetroleo", "violet": "Violeta", "plum": "Ameixa", "emerald": "Esmeralda", "fern": "Samambaia",
        "copper": "Cobre", "gold": "Dourado", "steel": "Aco", "graphite": "Grafite", "wine": "Vinho", "abyssal": "AzulAbissal"}


def familia(i):
    p = f"--primitive-color-{i}"
    return (f"OdFamilia(cor = {kc(p + '-action')}, texto = {kc(p + '-accent')}, fundo = {kc(p + '-container')}, sobre = {kc(p + '-on-action')}, "
            f"fundoTexto = {kc(p + '-on-container')}, hover = {kc(p + '-action-hover')}, pressionado = {kc(p + '-action-pressed')})")


def semantica(n, extra=None):
    f = f"--feedback-{n}"
    return (f"OdFamilia(cor = {kc(f + '-foreground', extra)}, texto = {kc(f + '-foreground', extra)}, fundo = {kc(f + '-background', extra)}, "
            f"sobre = {kc(f + '-on-solid', extra)}, fundoTexto = {kc('--text-primary', extra)}, hover = {kc(f + '-foreground', extra)}, pressionado = {kc(f + '-foreground', extra)})")


# Papéis de OdCores -> variável CSS (os nomes de componente que a Web também usa).
PAPEIS = [
    ("fundo", "--fundo", "Fundo do app (surface.base)."),
    ("superficie", "--superficie", "Cartão, painel, grupo e barra (surface.container)."),
    ("superficieAlta", "--surface-container-high", "Dentro de um container: trilho, chip, cabeçalho (surface.container-high)."),
    ("superficieElevada", "--superficie-elevada", "Menu, diálogo, folha, snackbar, dica (surface.elevated)."),
    ("superficieSutil", "--superficie-sutil", "Apelido de superficieAlta, mantido para os componentes."),
    ("superficieCodigo", "--superficie-codigo", "Bloco de código (= superficieAlta)."),
    ("superficieDesabilitada", "--surface-disabled", "Fundo de controle desabilitado."),
    ("borda", "--borda", "Divisor e contorno decorativo (border.subtle)."),
    ("bordaPadrao", "--border-default", "Separação visível (border.default)."),
    ("bordaControle", "--borda-controle", "Limite de controle, 3:1 (border.control)."),
    ("bordaEnfatizada", "--borda-enfatizada", "Hover de controle (border.emphasis)."),
    ("bordaSobreposta", "--border-overlay", "Contorno de 1 dp do que flutua."),
    ("texto", "--texto", "Texto principal (text.primary)."),
    ("texto2", "--texto-2", "Texto de apoio (text.secondary)."),
    ("texto3", "--texto-3", "Metadados e placeholder (text.tertiary)."),
    ("textoDesabilitado", "--texto-desabilitado", "Desabilitado: 38% do texto."),
    ("sobreposicaoHover", "--sobreposicao-hover", "Camada de hover."),
    ("sobreposicaoPressionado", "--sobreposicao-pressionado", "Camada de pressionado."),
    ("sobreposicaoModal", "--sobreposicao-modal", "Véu dos modais (56%)."),
    ("vidro", "--vidro", ""), ("vidroBorda", "--vidro-borda", ""), ("vidroTexto", "--vidro-texto", ""),
    ("foco", "--foco", "Anel de foco: branco, independente da família."),
    ("graficoX", "--grafico-x", ""), ("graficoY", "--grafico-y", ""), ("graficoZ", "--grafico-z", ""),
    ("graficoResultante", "--grafico-resultante", ""), ("graficoGrade", "--grafico-grade", ""), ("graficoEixo", "--grafico-eixo", ""), ("graficoRotulo", "--grafico-rotulo", ""),
    ("escalaFaixaOk", "--escala-faixa-ok", ""), ("escalaFaixaAtencao", "--escala-faixa-atencao", ""), ("escalaFaixaPerigo", "--escala-faixa-perigo", ""),
    ("escalaTrilho", "--escala-trilho", ""), ("escalaMarca", "--escala-marca", ""), ("escalaMarcaMenor", "--escala-marca-menor", ""),
    ("escalaPonteiro", "--escala-ponteiro", ""), ("escalaDentro", "--escala-dentro", ""),
    ("tintaEscura", "--tinta-escura", ""), ("tintaClara", "--tinta-clara", ""), ("quadroIcone", "--quadro-icone", ""),
]
SEM_OLED = {k for k in ("--vidro",)}

k = [CAB, "import androidx.compose.runtime.Immutable\nimport androidx.compose.ui.graphics.Color\n\n"]
k.append('''/**
 * Uma família de cor (2.3 a 2.5 da especificação): ação (preenchimento, com hover e pressionado), acento (texto e ícone),
 * container (seleção, chip, cartão de categoria) com o texto dele, e o texto sobre a ação.
 */
@Immutable
data class OdFamilia(
    val cor: Color,
    val texto: Color,
    val fundo: Color,
    val sobre: Color,
    val fundoTexto: Color,
    val hover: Color,
    val pressionado: Color,
)

/** As 12 famílias de cor de destaque, que a pessoa escolhe na Aparência. id igual ao da Web (data-familia). */
enum class OdCor(val id: String, val nome: String) {
''')
k.append(",\n".join(f'    {ENUM[f["id"]]}("{f["id"]}", "{f["label"]}")' for f in FAMILIAS) + ";\n\n")
k.append('''    companion object {
        fun deId(id: String?): OdCor? = entries.firstOrNull { it.id == id }
    }
}

/** O fundo que a pessoa escolhe na Aparência (3.2). id igual ao da Web (data-superficie). */
enum class OdFundo(val id: String, val nome: String) {
    Cinza("padrao", "Cinza"),
    Ardosia("ardosia", "Ardósia"),
    Oled("oled", "OLED");

    companion object {
        fun deId(id: String?): OdFundo? = entries.firstOrNull { it.id == id }
    }
}

/** Todas as cores do tema, já com a família escolhida e o fundo (Cinza, Ardósia ou OLED). */
@Immutable
data class OdCores(
    /** O fundo escolhido na Aparência ([fundo] é a cor do fundo do app). */
    val opcaoFundo: OdFundo,
''')
for nome, _, doc in PAPEIS:
    if doc:
        k.append(f"    /** {doc} */\n")
    k.append(f"    val {nome}: Color,\n")
k.append('''    /** Referência das escalas de instrumento: o acento da família. */
    val escalaReferencia: Color,
    val primaria: OdFamilia,
    /** Família secundária fixa (Verde-petróleo), para o segundo destaque de uma tela. */
    val secundaria: OdFamilia,
    val sucesso: OdFamilia,
    val erro: OdFamilia,
    val aviso: OdFamilia,
    val info: OdFamilia,
    /** As 12 famílias, na ordem de [OdCor] (amostras da Aparência, cores de categoria). */
    val familias: List<OdFamilia>,
    /** Paleta categórica de gráficos (10.1): 7 cores, a última é o cinza de "Outros". */
    val graficoCategorica: List<Color>,
    val graficoSequencial: List<Color>,
    val graficoDivergente: List<Color>,
    val graficoTermica: List<Color>,
) {
    /** true no fundo OLED (preto absoluto). */
    val oled: Boolean get() = opcaoFundo == OdFundo.Oled
}

''')
k.append("private val familias = listOf(\n" + "".join(f"    {familia(f['id'])}, // {f['id']}\n" for f in FAMILIAS) + ")\n\n")
for nome, chave in (("Categorica", "categorical"), ("Sequencial", "sequential"), ("Divergente", "diverging"), ("Termica", "thermal")):
    k.append(f"private val grafico{nome} = listOf(" + ", ".join(kt(cor(c)) for c in JSON["charts"][chave]) + ")\n")
k.append("\n")


def papeis(extra=None):
    out = []
    for nome, var, _ in PAPEIS:
        out.append(f"        {nome} = {kc(var, extra)},\n")
    return "".join(out)


def construtor(fundo, extra=None):
    return f'''OdCores(
        opcaoFundo = OdFundo.{fundo},
{papeis(extra)}        escalaReferencia = p.texto,
        primaria = p,
        secundaria = familias[secundaria.ordinal],
        sucesso = {semantica("success", extra)},
        erro = {semantica("error", extra)},
        aviso = {semantica("warning", extra)},
        info = {semantica("info", extra)},
        familias = familias,
        graficoCategorica = graficoCategorica, graficoSequencial = graficoSequencial, graficoDivergente = graficoDivergente, graficoTermica = graficoTermica,
    )'''


k.append(f'''/**
 * Monta as cores com a família e o fundo escolhidos (3.2): Cinza (padrão), Ardósia (cinza azulado) ou OLED (preto).
 * secundaria é a família complementar (padrão: Verde-petróleo), escolhida na Aparência desde a 2.2.0.
 */
fun odCores(familia: OdCor = OdCor.Laranja, fundo: OdFundo = OdFundo.Cinza, familiaPersonalizada: OdFamilia? = null, secundaria: OdCor = OdCor.VerdePetroleo): OdCores {{
    val p = familiaPersonalizada ?: familias[familia.ordinal]
    return when (fundo) {{
        OdFundo.Cinza -> {construtor("Cinza")}
        OdFundo.Ardosia -> {construtor("Ardosia", ARDOSIA)}
        OdFundo.Oled -> {construtor("Oled", OLED)}
    }}
}}

/** Forma da 2.0: oled = true é o fundo OLED; false, o Cinza. */
fun odCores(familia: OdCor, oled: Boolean, familiaPersonalizada: OdFamilia? = null, secundaria: OdCor = OdCor.VerdePetroleo): OdCores =
    odCores(familia, if (oled) OdFundo.Oled else OdFundo.Cinza, familiaPersonalizada, secundaria)
''')
(SAIDA / "GeradoCores.kt").write_text("".join(k))


# ---------------- GeradoTipografia.kt ----------------
def fonte(spec):
    """'600 16px/24px var(--font-family-sans)' -> (peso, tamanho, entrelinha, familia)."""
    m = re.fullmatch(r"(\d+)\s+([\d.]+)px/([\d.]+)px\s+(.+)", resolver(spec))
    fam = m.group(4)
    f = "OdFontes.editorial" if "Serif" in fam else "OdFontes.codigo" if "Mono" in fam else "OdFontes.interface_"
    return int(m.group(1)), float(m.group(2)), float(m.group(3)), f


def estilo(nome, doc, spec, extras=""):
    peso, tam, lh, fam = fonte(spec)
    num = lambda x: int(x) if float(x).is_integer() else x
    return (f"    /** {doc} */\n    val {nome}: TextStyle = TextStyle(\n        fontFamily = {fam},\n        fontSize = {num(tam)}.sp,\n"
            f"        lineHeight = {num(lh)}.sp,\n        fontWeight = FontWeight({peso}),\n{extras}        lineHeightStyle = alinhamento,\n    ),\n")


def camel(token):
    a, b = token.split(".")
    return a + b[:1].upper() + b[1:]


TNUM = '        fontFeatureSettings = "tnum",\n'
t = [CAB, '''import androidx.compose.runtime.Immutable
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.Font
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontStyle
import androidx.compose.ui.text.font.FontVariation
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.LineHeightStyle
import androidx.compose.ui.unit.sp

/** Fontes em res/font (licença OFL): Inter e Source Serif 4 variáveis, JetBrains Mono estática. */
object OdFontes {
    private fun inter(peso: Int, estilo: FontStyle = FontStyle.Normal) = Font(
        if (estilo == FontStyle.Italic) R.font.inter_italic else R.font.inter, FontWeight(peso), estilo,
        variationSettings = FontVariation.Settings(FontVariation.weight(peso)),
    )
    private fun serif(peso: Int, estilo: FontStyle = FontStyle.Normal) = Font(
        if (estilo == FontStyle.Italic) R.font.source_serif_4_italic else R.font.source_serif_4, FontWeight(peso), estilo,
        variationSettings = FontVariation.Settings(FontVariation.weight(peso)),
    )
    val interface_ = FontFamily(inter(400), inter(500), inter(600), inter(700), inter(400, FontStyle.Italic))
    val editorial = FontFamily(serif(400), serif(600), serif(400, FontStyle.Italic))
    val codigo = FontFamily(
        Font(R.font.jetbrains_mono_regular, FontWeight.Normal),
        Font(R.font.jetbrains_mono_semibold, FontWeight.SemiBold),
    )
}

private val alinhamento = LineHeightStyle(LineHeightStyle.Alignment.Center, LineHeightStyle.Trim.None)

/**
 * Estilos de texto (5.3 da especificação). A escala oficial vem primeiro (displayLg … labelSm); depois, os nomes
 * usados pelos componentes, que apontam para ela. Os de leitura usam números tabulares.
 */
@Immutable
data class OdTipografia(
''']
for e in JSON["typeScale"]:
    tk = e["token"]
    t.append(estilo(camel(tk), tk, f'{e["weight"]} {e["size"]}px/{e["lineHeight"]}px var(--font-family-sans)'))
t.append(estilo("bodyMdParagrafo", "body.md.paragraph: texto que quebra linha, entrelinha 1,5.", v("--type-body-md-paragraph")))
t.append(estilo("bodySmParagrafo", "body.sm.paragraph: ajuda, mensagem de campo, entrelinha 1,5.", v("--type-body-sm-paragraph")))
NOMES = [
    ("uiTituloPagina", "Título da página (headline.sm).", "--type-headline-sm", ""),
    ("uiTitulo", "Título de seção, painel ou diálogo (title.md).", "--type-title-md", ""),
    ("uiSubtitulo", "Título de grupo, cabeçalho de cartão (title.sm).", "--type-title-sm", ""),
    ("ui", "Texto padrão da interface (body.lg, 16 sp).", "--type-body-lg", ""),
    ("uiMedio", "Rótulo de botão e item (label.lg).", "--type-label-lg", ""),
    ("uiPequeno", "Metadado de uma linha (body.sm).", "--type-body-sm", ""),
]
for n, doc, var, ex in NOMES:
    t.append(estilo(n, doc, v(var), ex))
t.append(estilo("editorialDestaque", "Destaque editorial.", "600 48px/56px var(--font-family-serif)"))
t.append(estilo("editorialTitulo1", "Título editorial 1.", "600 34px/42px var(--font-family-serif)"))
t.append(estilo("editorialTitulo2", "Título editorial 2.", "600 26px/34px var(--font-family-serif)"))
t.append(estilo("editorialTitulo3", "Título editorial 3.", "600 21px/28px var(--font-family-serif)"))
t.append(estilo("editorialLeitura", "Leitura longa (serif, entrelinha 1,5).", "400 18px/27px var(--font-family-serif)"))
t.append(estilo("leituraDestaque", "Valor principal de um instrumento. Números tabulares.", "600 48px/56px var(--font-family-sans)", TNUM))
t.append(estilo("leitura", "Valor de cartão de leitura ao vivo.", "600 28px/36px var(--font-family-sans)", TNUM))
t.append(estilo("leituraPequena", "Valores em listas, tabelas e eixos.", "500 14px/20px var(--font-family-sans)", TNUM))
t.append(estilo("codigo", "Blocos de código e terminal.", "400 13px/20px var(--font-family-mono)"))
t.append(")\n")
(SAIDA / "GeradoTipografia.kt").write_text("".join(t))


# ---------------- GeradoMedidas.kt ----------------
def curva(nome):
    n = re.findall(r"[\d.]+", v(nome))
    return "CubicBezierEasing(" + ", ".join(f"{float(x)}f" for x in n) + ")"


ESP = [("e1", "--e-1"), ("e2", "--e-2"), ("e3", "--e-3"), ("e4", "--e-4"), ("e5", "--e-5"), ("e6", "--e-6"), ("e7", "--e-7"), ("e8", "--e-8")]
m = [CAB, "import androidx.compose.animation.core.CubicBezierEasing\nimport androidx.compose.ui.unit.Dp\nimport androidx.compose.ui.unit.dp\n\n"]
m.append("/** Espaços (4.4): múltiplos de 4. Espaços internos de componentes acompanham a densidade: multiplique por [OdDensidade.fator]. */\nobject OdEspacos {\n")
m += [f"    val {n}: Dp = {dp(px(c))}\n" for n, c in ESP]
m += [f"    val space{n}: Dp = {dp(px('--space-' + str(n)))}\n" for n in (1, 2, 3, 4, 6, 8, 10, 12, 16)]
m.append("}\n\n/** Raios (4.3). */\nobject OdRaios {\n")
for n, c in (("tecnico", "--raio-tecnico"), ("indicador", "--raio-indicador"), ("controle", "--raio-controle"), ("painel", "--raio-painel"), ("flutuante", "--raio-flutuante")):
    m.append(f"    val {n}: Dp = {dp(px(c))}\n")
m.append("    val total: Dp = 1000.dp\n}\n\n")
m.append("/** Medidas de controles, bordas, foco e grade (densidade padrão). */\nobject OdMedidas {\n")
MED = [("alvoToque", "--alvo-toque"), ("alturaControle", "--altura-controle"), ("alturaCampo", "--altura-campo"), ("alturaChip", "--altura-chip"),
       ("alturaAba", "--altura-aba"), ("alturaItemLista", "--altura-item-lista"), ("alturaItemNav", "--altura-item-nav"), ("alturaBarraSuperior", "--altura-barra-superior"),
       ("larguraNav", "--largura-nav"), ("larguraNavCompacta", "--largura-nav-compacta"), ("alturaNavInferior", "--altura-nav-inferior"), ("alturaBotaoGrande", "--altura-botao-grande"),
       ("bordaFina", "--borda-fina"), ("divisor", "--divider-width"), ("anelFoco", "--anel-foco"), ("afastamentoFoco", "--focus-ring-offset"),
       ("gradeMargemCompacta", "--grade-margem-compacta"), ("gradeMargemMedia", "--grade-margem-media"), ("gradeMargemExpandida", "--grade-margem-expandida"),
       ("gradeMedianizCompacta", "--grade-medianiz-compacta"), ("gradeMedianizMedia", "--grade-medianiz-media"), ("gradeMedianizExpandida", "--grade-medianiz-expandida"),
       ("vidroDesfoque", "--vidro-desfoque"), ("iconeP", "--icon-sm"), ("icone", "--icon-md"), ("iconeG", "--icon-lg")]
for n, c in MED:
    m.append(f"    val {n}: Dp = {dp(px(c))}\n")
m.append(f"    val pontoMedia: Dp = 600.dp\n    val pontoExpandida: Dp = 840.dp\n    const val espessuraIcone: Float = {float(v('--espessura-icone'))}f\n")
for n, c in (("gradeColunasCompacta", "--grade-colunas-compacta"), ("gradeColunasMedia", "--grade-colunas-media"), ("gradeColunasExpandida", "--grade-colunas-expandida")):
    m.append(f"    const val {n}: Int = {px(c)}\n")
m.append("}\n\n")
m.append(f'''/** Durações (ms) e curvas (6.2). Use [OdTema.duracao] para respeitar o nível de animação escolhido. */
object OdMovimento {{
    const val duracaoRapida: Int = {px("--motion-fast")}
    const val duracao: Int = {px("--motion-normal")}
    const val duracaoLenta: Int = {px("--motion-slow")}
    const val duracaoEspecial: Int = {px("--motion-special")}
    const val duracaoPulso: Int = {px("--duracao-pulso")}
    /** Snackbar: 5 s; 10 s quando tem ação (U27). */
    const val duracaoToast: Int = 5000
    const val duracaoToastComAcao: Int = 10000
    const val duracaoToque: Int = {px("--duracao-toque")}
    const val atrasoCarregando: Int = {px("--atraso-carregando")}
    /** Toque que leva a outra tela: o pressionado fica visível por pelo menos isto, contado do toque (6.3). */
    const val atrasoNavegacao: Int = {px("--atraso-navegacao")}
    val curva = {curva("--motion-easing")}
    val curvaEntrada = {curva("--motion-easing-enter")}
    val curvaSaida = {curva("--motion-easing-exit")}
}}

/** Camadas de estado (7.1) e profundidade ao toque (6.1). */
object OdOpacidades {{
    const val hover: Float = {cor(v("--state-hover"))[3]:.2f}f
    const val pressionado: Float = {cor(v("--state-pressed"))[3]:.2f}f
    /** Escala do elemento pressionado com a profundidade ao toque ligada; linhas largas usam [escalaPressionadoLinha]. */
    const val escalaPressionado: Float = {v("--escala-pressionado")}f
    const val escalaPressionadoLinha: Float = 0.99f
}}

/** Densidade (4.5): muda espaços internos e alturas; nunca fontes, raios ou cores. */
enum class OdDensidade(
    val id: String, val nome: String, val fator: Float, val alturaControle: Dp, val alturaCampo: Dp, val alturaChip: Dp,
    val alturaItemLista: Dp, val alturaItemNav: Dp, val alturaBarraSuperior: Dp,
) {{
''')
NOMES_D = {"compacta": ("Compacta", "Compacta"), "equilibrada": ("Equilibrada", "Padrão"), "arejada": ("Arejada", "Confortável")}
lin_d = []
for d, (en, rot) in NOMES_D.items():
    x = DENS[d]
    g = lambda c: dp(px(c, x))
    lin_d.append(f'    {en}("{d}", "{rot}", {x["--fator"]}f, {g("--altura-controle")}, {g("--altura-campo")}, {g("--altura-chip")}, {g("--altura-item-lista")}, {g("--altura-item-nav")}, {g("--altura-barra-superior")})')
m.append(",\n".join(lin_d) + ";\n\n    companion object {\n        fun deId(id: String?): OdDensidade? = entries.firstOrNull { it.id == id }\n    }\n}\n")
(SAIDA / "GeradoMedidas.kt").write_text("".join(m))


# ---------------- GeradoSombras.kt ----------------
def camadas(nome):
    val = resolver(BASE[nome])
    if val.strip() == "none":
        return "emptyList()"
    out = []
    for parte in re.split(r",(?![^(]*\))", val):
        p = parte.strip()
        interna = p.startswith("inset")
        p = p.replace("inset", "").strip()
        mm = re.match(r"(-?[\d.]+)(?:px)?\s+(-?[\d.]+)(?:px)?\s+(-?[\d.]+)(?:px)?(?:\s+(-?[\d.]+)(?:px)?)?\s+(.+)", p)
        x, y, b, s, c = mm.groups()
        f = lambda n: dp(int(float(n)) if float(n).is_integer() else float(n))
        out.append(f"OdCamadaSombra({f(x)}, {f(y)}, {f(b)}, {f(s or 0)}, {kt(cor(c))}, {'true' if interna else 'false'})")
    return "listOf(" + ", ".join(out) + ")"


s = [CAB, "import androidx.compose.runtime.Immutable\nimport androidx.compose.ui.graphics.Color\nimport androidx.compose.ui.unit.Dp\nimport androidx.compose.ui.unit.dp\n\n"]
s.append('''/** Uma camada de sombra, como no CSS (x, y, desfoque, espalhamento, cor; interna = inset). */
@Immutable
data class OdCamadaSombra(val x: Dp, val y: Dp, val desfoque: Dp, val espalhamento: Dp, val cor: Color, val interna: Boolean)

/** Sombras (3.6): controles e contêineres sem sombra; o que flutua tem duas camadas e um fio de luz no topo. */
@Immutable
data class OdSombras(
    val relevo: List<OdCamadaSombra>,
    val afundado: List<OdCamadaSombra>,
    val painel: List<OdCamadaSombra>,
    val menu: List<OdCamadaSombra>,
    val dialogo: List<OdCamadaSombra>,
    val cartao: List<OdCamadaSombra>,
    val baixa: List<OdCamadaSombra>,
)

''')
s.append("val odSombras = OdSombras(\n")
for n, c in (("relevo", "--sombra-relevo"), ("afundado", "--sombra-afundado"), ("painel", "--sombra-painel"), ("menu", "--sombra-menu"),
             ("dialogo", "--sombra-dialogo"), ("cartao", "--sombra-cartao"), ("baixa", "--shadow-low")):
    s.append(f"    {n} = {camadas(c)},\n")
s.append(")\n")
(SAIDA / "GeradoSombras.kt").write_text("".join(s))
print("GeradoCores.kt, GeradoTipografia.kt, GeradoMedidas.kt e GeradoSombras.kt gerados em", SAIDA.relative_to(RAIZ))
