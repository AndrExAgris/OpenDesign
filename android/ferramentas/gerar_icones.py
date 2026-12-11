"""Converte ícones Tabler (SVG) em ImageVector do Compose, com o traço do Open Design (1,75).
Gera Icones.kt com um objeto OdIcones. Os ícones usados pelos componentes já vêm na lista padrão;
acrescente os do seu app como NomeKotlin=nome-tabler (sufixo -filled para a versão preenchida).

Uso:
  python3 gerar_icones.py                                 # lista padrão
  python3 gerar_icones.py Wifi=wifi Bussola=compass       # padrão + estes
Os SVG vêm de icones/tabler/{outline,filled} do pacote Open Design (ou passe --svg pasta)."""
import argparse
import re
from pathlib import Path

AQUI = Path(__file__).resolve().parent
PADRAO = {
    "Voltar": "arrow-left", "Seta": "chevron-right", "Fechar": "x", "Marca": "check",
    "Sucesso": "circle-check", "Erro": "circle-x", "Aviso": "alert-triangle", "Info": "info-circle",
    "Cadeado": "lock", "Indisponivel": "device-mobile-off", "Parar": "player-stop", "Pausar": "player-pause",
    "Iniciar": "player-play", "Paleta": "palette", "Densidade": "layout-grid", "Animacoes": "activity",
    "Restaurar": "restore", "Tema": "sun-moon", "Lixeira": "trash", "Configuracoes": "settings",
    "ConfiguracoesCheio": "settings-filled", "Mais": "dots", "MaisCheio": "dots-filled",
    "Inicio": "home", "InicioCheio": "home-filled", "Medidor": "gauge", "MedidorCheio": "gauge-filled",
    "Bateria": "battery-3", "BateriaCheio": "battery-3-filled", "Wifi": "wifi", "Notificacoes": "bell",
    # 1.3: usados pelos componentes vindos dos apps
    "Somar": "plus", "Subtrair": "minus", "Copiar": "copy", "Usuarios": "users", "Estrela": "star",
    "EstrelaCheia": "star-filled", "Refazer": "refresh", "Olho": "eye", "Trofeu": "trophy",
    "Ajustes": "adjustments-horizontal", "Ajuda": "help",
}
ap = argparse.ArgumentParser()
ap.add_argument("extras", nargs="*")
ap.add_argument("--pacote", default="io.github.andrexagris.opendesign")
ap.add_argument("--svg", default=None)
ap.add_argument("--saida", default=None)
a = ap.parse_args()

candidatos = [Path(a.svg)] if a.svg else [AQUI.parent.parent / "icones/tabler", AQUI.parent.parent.parent / "icones/tabler", Path("/home/claude/fontes/tabler/package/icons")]
BASE = next((c for c in candidatos if (c / "outline").is_dir()), None)
if BASE is None:
    raise SystemExit("Não achei icones/tabler/outline. Passe --svg com a pasta que contém outline/ e filled/.")
SAIDA = Path(a.saida) if a.saida else AQUI.parent / "opendesign/src/main/kotlin" / a.pacote.replace(".", "/") / "Icones.kt"

lista = dict(PADRAO)
for e in a.extras:
    nome, tab = e.split("=", 1)
    lista[nome] = tab


def caminhos(tab):
    cheio = tab.endswith("-filled")
    arq = BASE / ("filled" if cheio else "outline") / ((tab[:-7] if cheio else tab) + ".svg")
    if not arq.exists():
        raise SystemExit(f"Ícone não encontrado: {arq}")
    svg = arq.read_text()
    ds = [m.group(2) for m in re.finditer(r'<path([^>]*?)\sd="([^"]+)"', svg) if 'stroke="none"' not in m.group(1)]
    return cheio, ds


k = [f"""// Gerado por ferramentas/gerar_icones.py a partir dos SVG da Tabler Icons (licença MIT). Não edite à mão.
package {a.pacote}

import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.graphics.vector.addPathNodes
import androidx.compose.ui.unit.dp

private fun tabler(nome: String, cheio: Boolean, vararg caminhos: String): ImageVector {{
    val b = ImageVector.Builder(name = nome, defaultWidth = 24.dp, defaultHeight = 24.dp, viewportWidth = 24f, viewportHeight = 24f)
    for (d in caminhos) {{
        if (cheio) b.addPath(pathData = addPathNodes(d), fill = SolidColor(Color.Black))
        else b.addPath(
            pathData = addPathNodes(d), stroke = SolidColor(Color.Black), strokeLineWidth = OdMedidas.espessuraIcone,
            strokeLineCap = StrokeCap.Round, strokeLineJoin = StrokeJoin.Round,
        )
    }}
    return b.build()
}}

/** Ícones Tabler usados pelo Open Design. Use com Icon(OdIcones.Seta, contentDescription = null): a cor vem do LocalContentColor. */
object OdIcones {{
"""]
for nome, tab in lista.items():
    cheio, ds = caminhos(tab)
    args = ", ".join('"' + d + '"' for d in ds)
    k.append(f'    val {nome}: ImageVector by lazy {{ tabler("{tab}", {"true" if cheio else "false"}, {args}) }}\n')
k.append("}\n")
SAIDA.write_text("".join(k))
print(len(lista), "ícones em", SAIDA)
