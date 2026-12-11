"""Gera o código Kotlin dos tokens (cores, tipografia, medidas, sombras) a partir de tokens-resolvidos.json.
Os componentes (Tema.kt, Botao.kt, …) são escritos à mão e só leem o que este script gera.

Uso: python3 gerar_compose.py [--pacote io.github.andrexagris.opendesign] [--saida pasta]
Rode de novo sempre que tokens.json mudar (primeiro exportar_tokens.py, depois este)."""
import argparse
import json
from pathlib import Path

AQUI = Path(__file__).resolve().parent
ap = argparse.ArgumentParser()
ap.add_argument("--pacote", default="io.github.andrexagris.opendesign")
ap.add_argument("--tokens", default=str(AQUI.parent / "tokens-resolvidos.json"))
ap.add_argument("--saida", default=None)
a = ap.parse_args()
T = json.loads(Path(a.tokens).read_text())
SAIDA = Path(a.saida) if a.saida else AQUI.parent / "opendesign/src/main/kotlin" / a.pacote.replace(".", "/")
SAIDA.mkdir(parents=True, exist_ok=True)
CAB = f"// Gerado por ferramentas/gerar_compose.py a partir de tokens-resolvidos.json. Não edite à mão.\npackage {a.pacote}\n\n"


def camel(n):
    p = n.replace("_", "-").split("-")
    return p[0] + "".join(x[:1].upper() + x[1:] for x in p[1:])


def pascal(n):
    c = camel(n)
    return c[:1].upper() + c[1:]


def cor(hx):
    h = hx.lstrip("#")
    if len(h) == 6:
        h += "ff"
    rr, gg, bb, aa = h[0:2], h[2:4], h[4:6], h[6:8]
    return f"Color(0x{(aa + rr + gg + bb).upper()})"


def num(v):
    return f"{v}f" if isinstance(v, float) else f"{v}f" if False else str(v)


def dp(v):
    return f"{v}.dp" if isinstance(v, int) else f"{v}f.dp".replace("f.dp", ".dp")


# ---------------- cores ----------------
FAM = T["familias_destaque"]
EST = T["familias_estado"]
todas_fam = FAM + EST
partes = {"cor": "", "texto": "-texto", "fundo": "-fundo", "sobre": "-sobre"}
papeis = {"primaria", "secundaria"} | {f"{p}{s}" for p in ("primaria", "secundaria") for s in ("-texto", "-fundo", "-sobre")}
nomes_fam = {f + s for f in todas_fam for s in partes.values()}
DEP = T["cores_dependentes"]
avulsas = [n for n in T["cores"]["escuro"] if n not in nomes_fam and n not in papeis]

k = [CAB + "import androidx.compose.runtime.Immutable\nimport androidx.compose.ui.graphics.Color\n"]
k.append('''
/** Uma família de cor: preenchimento, versão para texto (4,5:1), fundo tingido e texto sobre o preenchimento. */
@Immutable
data class OdFamilia(val cor: Color, val texto: Color, val fundo: Color, val sobre: Color)

/** As 10 cores de destaque que a pessoa pode escolher como principal ou secundária. */
enum class OdCor(val id: String, val nome: String) {
''')
nomes_pt = {"laranja": "Laranja", "teal": "Teal", "roxo": "Roxo", "indigo": "Índigo", "malva": "Malva", "lima": "Lima", "fucsia": "Fúcsia", "oliva": "Oliva", "bronze": "Bronze", "grafite": "Grafite"}
k.append(",\n".join(f'    {pascal(f)}("{f}", "{nomes_pt[f]}")' for f in FAM) + ";\n\n    companion object {\n        fun deId(id: String?): OdCor? = entries.firstOrNull { it.id == id }\n    }\n}\n")
k.append("\n/** Todas as cores de um modo (escuro ou claro), já com a principal e a secundária escolhidas. */\n@Immutable\ndata class OdCores(\n    val claro: Boolean,\n")
for n in avulsas:
    k.append(f"    val {camel(n)}: Color,\n")
k.append("    val primaria: OdFamilia,\n    val secundaria: OdFamilia,\n")
for e in EST:
    k.append(f"    val {e}: OdFamilia,\n")
k.append("    /** As 10 famílias de destaque, na ordem de [OdCor] (amostras das configurações, séries de gráfico). */\n    val familias: List<OdFamilia>,\n)\n")


def fam_expr(f, tema):
    c = T["cores"][tema]
    return f"OdFamilia({cor(c[f])}, {cor(c[f + '-texto'])}, {cor(c[f + '-fundo'])}, {cor(c[f + '-sobre'])})"


for tema in T["temas"]:
    k.append(f"\nprivate val familias{pascal(tema)} = listOf(\n" + ",\n".join(f"    {fam_expr(f, tema)}, // {f}" for f in FAM) + ",\n)\n")
    for e in EST:
        k.append(f"private val {e}{pascal(tema)} = {fam_expr(e, tema)}\n")

k.append('''
/** Monta as cores de um modo com a principal e a secundária escolhidas. Tokens que apontam para a principal
 *  (foco, referência das escalas) acompanham a troca. */
fun odCores(claro: Boolean, primaria: OdCor = OdCor.Laranja, secundaria: OdCor = OdCor.Teal, primariaPersonalizada: OdFamilia? = null): OdCores {
    val fams = if (claro) familiasClaro else familiasEscuro
    val p = primariaPersonalizada ?: fams[primaria.ordinal]
    val s = fams[secundaria.ordinal]
    return if (claro) OdCores(
        claro = true,
''')


def bloco(tema):
    r = []
    for n in avulsas:
        if n in DEP:
            d = DEP[n]
            var = "p" if d["papel"] == "primaria" else "s"
            r.append(f"        {camel(n)} = {var}.{d['parte']},\n")
        else:
            r.append(f"        {camel(n)} = {cor(T['cores'][tema][n])},\n")
    r.append("        primaria = p,\n        secundaria = s,\n")
    for e in EST:
        r.append(f"        {e} = {e}{pascal(tema)},\n")
    r.append("        familias = fams,\n")
    return "".join(r)


k.append(bloco("claro"))
k.append("    ) else OdCores(\n        claro = false,\n")
k.append(bloco("escuro"))
k.append("    )\n}\n")
(SAIDA / "GeradoCores.kt").write_text("".join(k))

# ---------------- tipografia ----------------
E = T["tipografia"]["estilos"]
t = [CAB + """import androidx.compose.runtime.Immutable
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.Font
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.LineHeightStyle
import androidx.compose.ui.unit.em
import androidx.compose.ui.unit.sp

/** Fontes empacotadas em res/font (cópias estáticas da Geist, Literata e JetBrains Mono, licença OFL). */
object OdFontes {
    val interface_ = FontFamily(
        Font(R.font.geist_regular, FontWeight.Normal),
        Font(R.font.geist_medium, FontWeight.Medium),
        Font(R.font.geist_semibold, FontWeight.SemiBold),
    )
    val editorial = FontFamily(
        Font(R.font.literata_regular, FontWeight.Normal),
        Font(R.font.literata_semibold, FontWeight.SemiBold),
        Font(R.font.literata_italic, FontWeight.Normal, FontStyle.Italic),
    )
    val codigo = FontFamily(
        Font(R.font.jetbrains_mono_regular, FontWeight.Normal),
        Font(R.font.jetbrains_mono_semibold, FontWeight.SemiBold),
    )
}

private val alinhamento = LineHeightStyle(LineHeightStyle.Alignment.Center, LineHeightStyle.Trim.None)

/** Estilos de texto do Open Design. Os de leitura usam números tabulares (fontFeatureSettings = "tnum"). */
@Immutable
data class OdTipografia(
"""]
for n, s in E.items():
    t.append(f"    /** {s['uso']} */\n    val {camel(n)}: TextStyle = TextStyle(\n")
    fam = {"interface": "OdFontes.interface_", "editorial": "OdFontes.editorial", "codigo": "OdFontes.codigo"}[s["familia"]]
    t.append(f"        fontFamily = {fam},\n        fontSize = {s['tamanho']}.sp,\n        lineHeight = {s['altura_linha']}.sp,\n        fontWeight = FontWeight({s['peso']}),\n")
    if s["espacamento_letras_em"]:
        t.append(f"        letterSpacing = ({s['espacamento_letras_em']}).em,\n")
    if s["numeros_tabulares"]:
        t.append('        fontFeatureSettings = "tnum",\n')
    t.append("        lineHeightStyle = alinhamento,\n    ),\n")
t.append(")\n")
(SAIDA / "GeradoTipografia.kt").write_text("".join(t))

# ---------------- medidas, movimento, densidade ----------------
M = T["medidas"]
m = [CAB + "import androidx.compose.animation.core.CubicBezierEasing\nimport androidx.compose.ui.unit.Dp\nimport androidx.compose.ui.unit.dp\n\n"]
m.append("/** Escala de espaços (múltiplos de 4). Espaços internos de componentes acompanham a densidade: multiplique por [OdDensidade.fator]. */\nobject OdEspacos {\n")
for n, v in T["espacos"].items():
    m.append(f"    val {camel(n).replace('-', '')}: Dp = {v}.dp\n")
m.append("}\n\n/** Raios de canto. */\nobject OdRaios {\n")
for n, v in T["raios"].items():
    nome = camel(n.replace("raio-", ""))
    m.append(f"    val {nome}: Dp = {min(v, 1000)}.dp\n")
m.append("}\n\n/** Medidas de controles, regiões e grade (densidade equilibrada). */\nobject OdMedidas {\n")
for n, v in M.items():
    if n.startswith("grade-colunas"):
        m.append(f"    const val {camel(n)}: Int = {v}\n")
    elif n == "espessura-icone":
        m.append(f"    const val espessuraIcone: Float = {v}f\n")
    else:
        m.append(f"    val {camel(n)}: Dp = {v}.dp\n")
m.append("}\n\n/** Durações (ms) e curva padrão. Com reduzir animações, use 0 (veja OdTema.movimentoReduzido). */\nobject OdMovimento {\n")
for n, v in T["movimento"].items():
    if isinstance(v, list):
        m.append(f"    val {camel(n)} = CubicBezierEasing({', '.join(str(x) + 'f' for x in v)})\n")
    else:
        m.append(f"    const val {camel(n)}: Int = {v}\n")
m.append("}\n\n/** Opacidades das camadas de interação. */\nobject OdOpacidades {\n")
for n, v in T["estado"].items():
    m.append(f"    const val {camel(n.replace('opacidade-', ''))}: Float = {v}f\n")
m.append("}\n\n/** Densidade: muda espaços internos e alturas; nunca fontes, raios ou cores. */\nenum class OdDensidade(val id: String, val fator: Float, val alturaControle: Dp, val alturaItemNav: Dp, val alturaBarraSuperior: Dp) {\n")
m.append(",\n".join(f'    {pascal(n)}("{n}", {d["fator"]}f, {d["altura-controle"]}.dp, {d["altura-item-nav"]}.dp, {d["altura-barra-superior"]}.dp)' for n, d in T["densidades"].items()))
m.append(";\n\n    companion object {\n        fun deId(id: String?): OdDensidade? = entries.firstOrNull { it.id == id }\n    }\n}\n")
(SAIDA / "GeradoMedidas.kt").write_text("".join(m))

# ---------------- sombras ----------------
S = T["sombras"]
s = [CAB + """import androidx.compose.runtime.Immutable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp

/** Uma camada de sombra, igual a uma parte do box-shadow do CSS. interna = inset (innerShadow). */
@Immutable
data class OdCamadaSombra(val x: Dp, val y: Dp, val desfoque: Dp, val espalhamento: Dp, val cor: Color, val interna: Boolean)

@Immutable
data class OdSombras(
"""]
nomes = list(S["escuro"])
for n in nomes:
    s.append(f"    val {camel(n.replace('sombra-', ''))}: List<OdCamadaSombra>,\n")
s.append(")\n")


def camada(c):
    return f"OdCamadaSombra({c['x']}.dp, {c['y']}.dp, {c['desfoque']}.dp, {c['espalhamento']}.dp, {cor(c['cor'])}, {'true' if c['interna'] else 'false'})"


for tema in T["temas"]:
    s.append(f"\nval odSombras{pascal(tema)} = OdSombras(\n")
    for n in nomes:
        s.append(f"    {camel(n.replace('sombra-', ''))} = listOf(" + ", ".join(camada(c) for c in S[tema][n]) + "),\n")
    s.append(")\n")
(SAIDA / "GeradoSombras.kt").write_text("".join(s))
print("Kotlin gerado em", SAIDA)
