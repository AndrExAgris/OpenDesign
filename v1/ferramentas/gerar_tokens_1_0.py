"""Gera v1/tokens-1.0.css e v1/tokens-1.0.json a partir dos valores da especificação (docs/open-design-1.0.md).
Uso: python3 v1/ferramentas/gerar_tokens_1_0.py"""
import json
from pathlib import Path

V1 = Path(__file__).resolve().parent.parent

# Seções 2.2 a 2.5 e 7.4: id, nome, ação, texto sobre a ação, acento, container, texto do container, hover, pressed
FAMILIAS = [
    ("orange", "Laranja", "#F56819", "#FFFFFF", "#FF996B", "#4F1C00", "#FFCAB3", "#F0630F", "#E55900"),
    ("teal", "Verde-petróleo", "#20C2AF", "#FFFFFF", "#35D2BD", "#003630", "#61F3DD", "#13BDAA", "#00B4A1"),
    ("violet", "Violeta", "#8462C6", "#FFFFFF", "#C1A5FF", "#3A0A6D", "#DCCFFF", "#805DC1", "#7754B7"),
    ("plum", "Ameixa", "#AC579A", "#FFFFFF", "#EE94DA", "#520047", "#FFC1F0", "#A75395", "#9D4A8C"),
    ("emerald", "Esmeralda", "#18865B", "#FFFFFF", "#6ECEA0", "#003823", "#8FEFBF", "#0E8157", "#00784F"),
    ("fern", "Samambaia", "#657D50", "#FFFFFF", "#A9C095", "#22340D", "#C9E1B4", "#61794C", "#587043"),
    ("copper", "Cobre", "#AC604C", "#FFFFFF", "#F19F8A", "#561201", "#FFC9BB", "#A75C48", "#9D533F"),
    ("gold", "Dourado", "#B58B2B", "#FFFFFF", "#DAB250", "#3B2B00", "#FBD272", "#B08625", "#A77D16"),
    ("steel", "Aço", "#5E7793", "#FFFFFF", "#9EBBD9", "#172F47", "#BDDBFA", "#5A738E", "#516A85"),
    ("graphite", "Grafite", "#6B7681", "#FFFFFF", "#ADB9C5", "#252F38", "#CCD9E5", "#67727D", "#5E6974"),
    ("wine", "Vinho", "#BE5169", "#FFFFFF", "#E58A9F", "#3F1723", "#F2B8C5", "#B94C65", "#AF435C"),
    ("abyssal", "Azul abissal", "#3E7AA8", "#FFFFFF", "#79B4DA", "#172E40", "#B9D8EF", "#3976A3", "#306D9A"),
]
SEMANTICAS = {"error": ("Erro", "#FF6478"), "warning": ("Aviso", "#FFD45A"), "success": ("Sucesso", "#5AD477"), "info": ("Informação", "#55B2FF")}
# Seção 10: paletas de dados (propostas, pendentes de validação)
PALETAS = {
    "categorical": ["#EE7733", "#0077BB", "#33BBEE", "#EE3377", "#CC3311", "#009988", "#BBBBBB"],
    "sequential": ["#481D6F", "#414487", "#306A8E", "#21918C", "#32B67A", "#86D549", "#E5E419"],
    "diverging": ["#365F91", "#578CB8", "#8FB9CF", "#C4C9C5", "#E5B477", "#DF8051", "#BD4E45"],
    "thermal": ["#3B6FB6", "#4D9AC6", "#69B9B1", "#A7C96B", "#E6C35C", "#E88A45", "#D94F45"],
}
# Famílias da versão atual -> família 1.0 mais próxima (para as categorias e a troca de versão no site)
DE_ATUAL = {"laranja": "orange", "teal": "teal", "roxo": "violet", "indigo": "abyssal", "malva": "plum", "lima": "emerald",
            "fucsia": "wine", "oliva": "fern", "bronze": "copper", "grafite": "graphite"}

css = ["/* Open Design 1.0: tokens. Gerado por v1/ferramentas/gerar_tokens_1_0.py a partir de docs/open-design-1.0.md. Não edite à mão.",
       "   Só variáveis com nomes em inglês (category-subcategory-property-state); carregá-las não muda nada na versão atual.",
       "   Quem liga estes tokens aos componentes é v1/tema-1.0.css, com <html data-od-versao=\"1.0\">. */"]
fontes = [
    ("Inter", "inter-latin-wght-normal.woff2", "normal", "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD"),
    ("Inter", "inter-latin-ext-wght-normal.woff2", "normal", "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF"),
    ("Inter", "inter-latin-wght-italic.woff2", "italic", "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD"),
    ("Source Serif 4", "source-serif-4-latin-wght-normal.woff2", "normal", "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD"),
    ("Source Serif 4", "source-serif-4-latin-ext-wght-normal.woff2", "normal", "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF"),
    ("Source Serif 4", "source-serif-4-latin-wght-italic.woff2", "italic", "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD"),
]
for fam, arq, estilo, faixa in fontes:
    css.append(f'@font-face {{ font-family: "{fam}"; src: url("fontes/{arq}") format("woff2"); font-weight: 100 900; font-style: {estilo}; font-display: swap; unicode-range: {faixa}; }}')

r = [":root {", "  /* Primitivas: superfícies neutras (seção 3.2, cinzas com R = G = B) */",
     "  --primitive-color-gray-1000: #000000;", "  --primitive-color-gray-950: #161616;", "  --primitive-color-gray-900: #262626;", "  --primitive-color-gray-800: #393939;",
     "  /* Primitivas: texto e bordas de referência (3.4 e 3.5; pendentes de revisão) */",
     "  --primitive-color-gray-100: #F4F4F4;", "  --primitive-color-gray-300: #C7C7C7;", "  --primitive-color-gray-400: #ADADAD;", "  --primitive-color-gray-500: #848484;",
     "  --primitive-color-gray-600: #686868;", "  --primitive-color-gray-700: #494949;", "  --primitive-color-gray-750: #373737;",
     "  /* Primitivas: famílias de identidade (2.3 a 2.5 e 7.4) */"]
for f in FAMILIAS:
    i = f[0]
    r += [f"  --primitive-color-{i}-action: {f[2]};", f"  --primitive-color-{i}-on-action: {f[3]};", f"  --primitive-color-{i}-accent: {f[4]};",
          f"  --primitive-color-{i}-container: {f[5]};", f"  --primitive-color-{i}-on-container: {f[6]};",
          f"  --primitive-color-{i}-action-hover: {f[7]};", f"  --primitive-color-{i}-action-pressed: {f[8]};"]
r.append("  /* Primitivas: semânticas fixas (2.6) */")
for k, (_, v) in SEMANTICAS.items():
    r.append(f"  --primitive-color-{k}: {v};")
r.append("  /* Primitivas: paletas de dados (seção 10; propostas, pendentes de validação) */")
for k, cs in PALETAS.items():
    for n, v in enumerate(cs, 1):
        r.append(f"  --primitive-chart-{k}-{n}: {v};")
r += [
    "",
    "  /* Semânticas: Dark Theme (o único da 1.0) */",
    "  --surface-canvas: var(--primitive-color-gray-1000);", "  --surface-base: var(--primitive-color-gray-950);",
    "  --surface-container: var(--primitive-color-gray-900);", "  --surface-elevated: var(--primitive-color-gray-800);",
    "  --surface-floating: var(--surface-elevated);", "  --surface-modal: var(--surface-elevated);",
    "  --surface-scrim: rgb(0 0 0 / 0.48); /* pendente: referência experimental de 48% */",
    "  --text-primary: var(--primitive-color-gray-100);", "  --text-secondary: var(--primitive-color-gray-300);",
    "  --text-tertiary: var(--primitive-color-gray-400);", "  --text-disabled: var(--primitive-color-gray-500); /* pendente: cor final não aprovada */",
    "  --text-inverse: var(--primitive-color-gray-950);",
    "  --border-subtle: var(--primitive-color-gray-750); /* pendente: revisar com as superfícies novas */",
    "  --border-default: var(--primitive-color-gray-700); /* pendente */", "  --border-emphasis: var(--primitive-color-gray-600); /* pendente */",
    "  --border-focus: #FFFFFF;", "  --border-focus-inner: #000000;",
    "  --border-width-subtle: 2px;", "  --border-width-default: 2px;", "  --border-width-emphasis: 4px;", "  --border-width-focus: 4px;", "  --divider-width: 1px;",
    "",
]
for k in SEMANTICAS:
    r += [f"  --feedback-{k}-foreground: var(--primitive-color-{k});", f"  --feedback-{k}-background: color-mix(in oklab, var(--primitive-color-{k}) 16%, var(--surface-container)); /* derivado: a 1.0 só define a cor */",
          f"  --feedback-{k}-on-solid: var(--text-inverse);"]
r += [
    "",
    "  /* Identidade padrão: Orange (primária) e Teal (complementar). <html data-familia=\"violet\"> troca a primária. */",
]
for papel, fam in (("primary", "orange"), ("secondary", "teal")):
    r += [f"  --action-{papel}-background: var(--primitive-color-{fam}-action);", f"  --action-{papel}-background-hover: var(--primitive-color-{fam}-action-hover);",
          f"  --action-{papel}-background-pressed: var(--primitive-color-{fam}-action-pressed);", f"  --action-{papel}-foreground: var(--primitive-color-{fam}-on-action);",
          f"  --accent-{papel}-foreground: var(--primitive-color-{fam}-accent);", f"  --container-{papel}-background: var(--primitive-color-{fam}-container);",
          f"  --container-{papel}-foreground: var(--primitive-color-{fam}-on-container);"]
r += [
    "",
    "  /* Geometria (4.3 e 4.4) */",
    "  --radius-none: 0px;", "  --radius-xs: 2px;", "  --radius-sm: 4px;", "  --radius-md: 8px;", "  --radius-lg: 12px;", "  --radius-xl: 16px;", "  --radius-full: 9999px;",
    "  --space-1: 4px;", "  --space-2: 8px;", "  --space-3: 12px;", "  --space-4: 16px;", "  --space-6: 24px;", "  --space-8: 32px;", "  --space-10: 40px;", "  --space-12: 48px;", "  --space-16: 64px;",
    "  /* Ícones (4.6) */", "  --icon-xs: 12px;", "  --icon-sm: 16px;", "  --icon-md: 20px;", "  --icon-lg: 24px;", "  --icon-xl: 32px;", "  --icon-2xl: 40px;",
    "  /* Sombras (3.6) */",
    "  --shadow-low: 0 2px 6px rgb(0 0 0 / 0.18);", "  --shadow-medium: 0 4px 12px rgb(0 0 0 / 0.22);", "  --shadow-high: 0 8px 24px rgb(0 0 0 / 0.28);",
    "  /* Movimento (6.2; pendente de validação) */",
    "  --motion-fast: 120ms;", "  --motion-normal: 160ms;", "  --motion-slow: 220ms;", "  --motion-special: 300ms;", "  --motion-easing: cubic-bezier(0.2, 0, 0, 1);",
    "  /* Tipografia (5.1 a 5.3; pendente de teste em apps reais) */",
    '  --font-family-sans: Inter, "Symbols Nerd Font", system-ui, sans-serif;',
    '  --font-family-serif: "Source Serif 4", "Symbols Nerd Font", Georgia, serif;',
    '  --font-family-mono: "JetBrains Mono", "Symbols Nerd Font", ui-monospace, monospace;',
]
ESCALA = [("display-lg", 48, 56, 600), ("display-md", 40, 48, 600), ("headline-lg", 32, 40, 600), ("headline-md", 28, 36, 600), ("headline-sm", 24, 32, 600),
          ("title-lg", 20, 28, 600), ("title-md", 18, 24, 600), ("title-sm", 16, 24, 500), ("body-lg", 16, 24, 400), ("body-md", 14, 20, 400), ("body-sm", 12, 16, 400),
          ("label-lg", 14, 20, 500), ("label-md", 12, 16, 500), ("label-sm", 11, 16, 500)]
for n, t, l, p in ESCALA:
    r.append(f"  --type-{n}: {p} {t}px/{l}px var(--font-family-sans);")
r.append("}")
css += r
# Famílias escolhidas
for f in FAMILIAS:
    i = f[0]
    css.append(f':root[data-familia="{i}"] {{ --action-primary-background: var(--primitive-color-{i}-action); --action-primary-background-hover: var(--primitive-color-{i}-action-hover); '
               f'--action-primary-background-pressed: var(--primitive-color-{i}-action-pressed); --action-primary-foreground: var(--primitive-color-{i}-on-action); '
               f'--accent-primary-foreground: var(--primitive-color-{i}-accent); --container-primary-background: var(--primitive-color-{i}-container); '
               f'--container-primary-foreground: var(--primitive-color-{i}-on-container); }}')
# Categorias (data-categoria com nome da 1.0 ou da versão atual)
css.append("/* Cor de categoria: data-categoria com o id da 1.0 (violet) ou o nome da versão atual (roxo, mapeado para a família mais próxima). */")
for f in FAMILIAS:
    i = f[0]
    nomes = [f'[data-categoria="{i}"]'] + [f'[data-categoria="{a}"]' for a, b in DE_ATUAL.items() if b == i]
    css.append(f'{", ".join(nomes)} {{ --category-background: var(--primitive-color-{i}-container); --category-foreground: var(--primitive-color-{i}-on-container); '
               f'--category-accent: var(--primitive-color-{i}-accent); --category-action: var(--primitive-color-{i}-action); }}')
(V1 / "tokens-1.0.css").write_text("\n".join(css) + "\n")

dados = {"name": "Open Design 1.0", "status": "implementação para validação (etapas 1 a 6 da seção 15)", "source": "docs/open-design-1.0.md",
         "families": [dict(zip(["id", "label", "action", "onAction", "accent", "container", "onContainer", "hover", "pressed"], f)) for f in FAMILIAS],
         "semantic": {k: {"label": v[0], "color": v[1]} for k, v in SEMANTICAS.items()},
         "charts": PALETAS, "fromCurrent": DE_ATUAL,
         "typeScale": [{"token": n.replace("-", "."), "size": t, "lineHeight": l, "weight": p} for n, t, l, p in ESCALA]}
(V1 / "tokens-1.0.json").write_text(json.dumps(dados, ensure_ascii=False, indent=1) + "\n")
print("tokens-1.0.css e tokens-1.0.json gerados")
