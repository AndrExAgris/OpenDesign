"""Gera tokens/tokens.css e tokens/tokens.json a partir dos valores da especificação (especificacao/open-design.md).
Uso, na raiz do repositório: python3 ferramentas/gerar_tokens.py"""
import json
from pathlib import Path

# Versão do Open Design: o arquivo VERSION na raiz (versionamento semântico).
VERSAO = (Path(__file__).resolve().parents[1] / "VERSION").read_text().strip()

# Fundo Ardósia (3.2): o cinza do padrão com um pouco de azul. Ver especificação, 3.2.
ARDOSIA = {"surface-base": "#15181C", "surface-container": "#272A2F", "surface-container-high": "#30343A", "surface-elevated": "#3C4147",
           "border-subtle": "#373C41", "border-default": "#4D5359", "border-control": "#757B83", "border-emphasis": "#989FA7"}

RAIZ = Path(__file__).resolve().parent.parent
SAIDA = RAIZ / "tokens"

# Seções 2.2 a 2.5 e 7.4: id, nome, ação, texto sobre a ação, acento, container, texto do container, hover, pressed.
FAMILIAS = [
    ("orange", "Laranja", "#E85D02", "#FFFFFF", "#FF996B", "#823B15", "#FEDFD1", "#E15A01", "#D55202"),
    ("teal", "Verde-petróleo", "#01A796", "#FFFFFF", "#35D2BD", "#215E55", "#BDEFE6", "#03A291", "#059888"),
    ("violet", "Violeta", "#8462C6", "#FFFFFF", "#C1A5FF", "#564671", "#EDE0FF", "#805DC1", "#7754B7"),
    ("plum", "Ameixa", "#AC579A", "#FFFFFF", "#EE94DA", "#6A4060", "#FEDBF5", "#A75395", "#9D4A8C"),
    ("emerald", "Esmeralda", "#18865B", "#FFFFFF", "#6ECEA0", "#265740", "#C7EED9", "#0E8157", "#00784F"),
    ("fern", "Samambaia", "#657D50", "#FFFFFF", "#A9C095", "#435234", "#DAEBCA", "#61794C", "#587043"),
    ("copper", "Cobre", "#AC604C", "#FFFFFF", "#F19F8A", "#77493C", "#FFDED5", "#A75C48", "#9D533F"),
    ("gold", "Dourado", "#AC821F", "#FFFFFF", "#DAB250", "#69542D", "#F7E3C3", "#A77D18", "#9E7401"),
    ("steel", "Aço", "#5E7793", "#FFFFFF", "#9EBBD9", "#475668", "#D5E7FF", "#5A738E", "#516A85"),
    ("graphite", "Grafite", "#6B7681", "#FFFFFF", "#ADB9C5", "#444A4F", "#DDE6F0", "#67727D", "#5E6974"),
    ("wine", "Vinho", "#BE5169", "#FFFFFF", "#E58A9F", "#7D444E", "#FFDDE1", "#B94C65", "#AF435C"),
    ("abyssal", "Azul abissal", "#3E7AA8", "#FFFFFF", "#79B4DA", "#245173", "#D3E8FE", "#3976A3", "#306D9A"),
]
SEMANTICAS = {"error": ("Erro", "#FF6478"), "warning": ("Aviso", "#FFD45A"), "success": ("Sucesso", "#5AD477"), "info": ("Informação", "#55B2FF")}
# Seção 10: paletas de dados. Na sequencial, os passos 1 e 2 são escuros de propósito (o "pouco" da escala) e só valem em áreas contíguas com legenda.
PALETAS = {
    "categorical": ["#EE7733", "#007DC5", "#33BBEE", "#EE3377", "#DF3813", "#009988", "#BBBBBB"],
    "sequential": ["#481D6F", "#414487", "#306A8E", "#21918C", "#32B67A", "#86D549", "#E5E419"],
    "diverging": ["#457ABA", "#578CB8", "#8FB9CF", "#C4C9C5", "#E5B477", "#DF8051", "#C0574E"],
    "thermal": ["#4178C2", "#4D9AC6", "#69B9B1", "#A7C96B", "#E6C35C", "#E88A45", "#D94F45"],
}
css = ["/* Open Design: tokens. Gerado por ferramentas/gerar_tokens.py a partir de especificacao/open-design.md. Não edite à mão.",
       "   Variáveis com nomes em inglês (category-subcategory-property-state). Quem as liga aos componentes é componentes/open-design.css. */"]
fontes = [
    ("Inter", "inter-latin-wght-normal.woff2", "normal", "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD"),
    ("Inter", "inter-latin-ext-wght-normal.woff2", "normal", "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF"),
    ("Inter", "inter-latin-wght-italic.woff2", "italic", "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD"),
    ("Source Serif 4", "source-serif-4-latin-wght-normal.woff2", "normal", "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD"),
    ("Source Serif 4", "source-serif-4-latin-ext-wght-normal.woff2", "normal", "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF"),
    ("Source Serif 4", "source-serif-4-latin-wght-italic.woff2", "italic", "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD"),
]
for fam, arq, estilo, faixa in fontes:
    css.append(f'@font-face {{ font-family: "{fam}"; src: url("../fontes/{arq}") format("woff2"); font-weight: 100 900; font-style: {estilo}; font-display: swap; unicode-range: {faixa}; }}')
# Código e símbolos (JetBrains Mono e Symbols Nerd Font)
css += ['@font-face { font-family: "JetBrains Mono"; src: url("../fontes/JetBrainsMono-latin.woff2") format("woff2"); font-weight: 100 800; font-style: normal; font-display: swap; unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD; }', '@font-face { font-family: "JetBrains Mono"; src: url("../fontes/JetBrainsMono-latin-ext.woff2") format("woff2"); font-weight: 100 800; font-style: normal; font-display: swap; unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF; }', '@font-face { font-family: "JetBrains Mono"; src: url("../fontes/JetBrainsMono-Italic-latin.woff2") format("woff2"); font-weight: 100 800; font-style: italic; font-display: swap; unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD; }', '@font-face { font-family: "Symbols Nerd Font"; src: url("../fontes/SymbolsNerdFont-Regular.woff2") format("woff2"); font-weight: 400; font-style: normal; font-display: swap; unicode-range: U+23FB-23FE, U+2630, U+2665, U+26A1, U+276C-2771, U+2B58, U+E000-F8FF, U+F0000-FFFFF; }']

r = [":root {", "  /* Primitivas: superfícies neutras (seção 3.2, cinzas com R = G = B) */",
     "  --primitive-color-gray-1000: #000000;", "  --primitive-color-gray-950: #181818;", "  --primitive-color-gray-900: #2A2A2A;", "  --primitive-color-gray-850: #343434;", "  --primitive-color-gray-800: #404040;",
     "  /* Primitivas: texto e bordas (3.4 e 3.5) */",
     "  --primitive-color-gray-100: #F4F4F4;", "  --primitive-color-gray-300: #C7C7C7;", "  --primitive-color-gray-400: #ADADAD;", "  --primitive-color-gray-500: #848484;",
     "  --primitive-color-gray-450: #9E9E9E;", "  --primitive-color-gray-550: #7A7A7A;", "  --primitive-color-gray-650: #525252;", "  --primitive-color-gray-750: #3B3B3B;",
     "  /* Primitivas: famílias de identidade (2.3 a 2.5 e 7.4) */"]
for f in FAMILIAS:
    i = f[0]
    r += [f"  --primitive-color-{i}-action: {f[2]};", f"  --primitive-color-{i}-on-action: {f[3]};", f"  --primitive-color-{i}-accent: {f[4]};",
          f"  --primitive-color-{i}-container: {f[5]};", f"  --primitive-color-{i}-on-container: {f[6]};",
          f"  --primitive-color-{i}-action-hover: {f[7]};", f"  --primitive-color-{i}-action-pressed: {f[8]};"]
r.append("  /* Primitivas: semânticas fixas (2.6) */")
for k, (_, v) in SEMANTICAS.items():
    r.append(f"  --primitive-color-{k}: {v};")
r.append("  /* Primitivas: paletas de dados (seção 10) */")
for k, cs in PALETAS.items():
    for n, v in enumerate(cs, 1):
        r.append(f"  --primitive-chart-{k}-{n}: {v};")
r += [
    "",
    "  /* Semânticas: Dark Theme (o único da 2.0). Superfícies em degraus de luminosidade L* parecidos: 8, 17, 21, 27. */",
    "  --surface-canvas: var(--primitive-color-gray-1000); /* só fora do app: moldura, letterbox */",
    "  --surface-base: var(--primitive-color-gray-950); /* fundo do app */",
    "  --surface-container: var(--primitive-color-gray-900); /* cartões, painéis, grupos e barras */",
    "  --surface-container-high: var(--primitive-color-gray-850); /* o que fica dentro de um container: trilho, chip, cabeçalho de tabela */",
    "  --surface-elevated: var(--primitive-color-gray-800); /* menus, diálogos, folhas, snackbar, dica */",
    "  --surface-bar: var(--surface-container);", "  --surface-panel: var(--surface-container);",
    "  --surface-floating: var(--surface-elevated);", "  --surface-modal: var(--surface-elevated);",
    "  --surface-scrim: rgb(0 0 0 / 0.56);",
    "  --surface-disabled: rgb(244 244 244 / 0.12); /* fundo de controle desabilitado */",
    "  --text-primary: var(--primitive-color-gray-100);", "  --text-secondary: var(--primitive-color-gray-300);",
    "  --text-tertiary: var(--primitive-color-gray-400);",
    "  --text-disabled: rgb(244 244 244 / 0.38); /* 38% do texto principal: bem abaixo do terciário, igual em qualquer superfície */",
    "  --text-inverse: var(--primitive-color-gray-950);",
    "  --border-subtle: var(--primitive-color-gray-750); /* divisores e contorno decorativo */",
    "  --border-default: var(--primitive-color-gray-650); /* contorno de cartão e separação visível */",
    "  --border-control: var(--primitive-color-gray-550); /* limite de controle: campo, caixa, botão contornado (3:1 sobre container) */",
    "  --border-emphasis: var(--primitive-color-gray-450); /* hover de controle */",
    "  --border-disabled: rgb(244 244 244 / 0.12);",
    "  --border-overlay: rgb(255 255 255 / 0.12); /* contorno de 1 px do que flutua (16% no OLED) */",
    "  --border-focus: #FFFFFF;",
    "  --border-width-subtle: 2px;", "  --border-width-default: 2px;", "  --border-width-emphasis: 4px;", "  --border-width-focus: 2px;", "  --divider-width: 1px;",
    "  --focus-ring-offset: 2px; /* anel por fora, com o fundo aparecendo entre ele e o controle */",
    "  --focus-ring-offset-inset: -2px; /* itens encostados em listas, menus, abas e tabelas */",
    "",
]
for k in SEMANTICAS:
    r += [f"  --feedback-{k}-foreground: var(--primitive-color-{k});", f"  --feedback-{k}-background: color-mix(in oklab, var(--primitive-color-{k}) 16%, var(--surface-container)); /* derivado: a 2.0 só define a cor */",
          f"  --feedback-{k}-on-solid: var(--text-inverse);"]
r += [
    "",
    "  /* Identidade padrão: Orange (primária) e Teal (complementar). <html data-familia=\"violet\"> troca a primária; data-secundaria, a complementar. */",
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
    "  /* Sombras (3.6): duas camadas, uma curta que marca a borda e uma longa que dá distância, com opacidade de tema escuro. */",
    "  --shadow-low: 0 1px 2px rgb(0 0 0 / 0.40), 0 2px 6px rgb(0 0 0 / 0.32);",
    "  --shadow-medium: 0 2px 4px rgb(0 0 0 / 0.40), 0 8px 16px rgb(0 0 0 / 0.40);",
    "  --shadow-high: 0 4px 8px rgb(0 0 0 / 0.45), 0 16px 32px rgb(0 0 0 / 0.50);",
    "  --shadow-highlight: inset 0 1px 0 rgb(255 255 255 / 0.06); /* fio de luz no topo do que é elevado */",
    "  /* Movimento (6.2) */",
    "  --motion-fast: 120ms;", "  --motion-normal: 160ms;", "  --motion-slow: 220ms;", "  --motion-special: 300ms;",
    "  --motion-easing: cubic-bezier(0.2, 0, 0, 1); /* padrão */", "  --motion-easing-enter: cubic-bezier(0, 0, 0, 1);", "  --motion-easing-exit: cubic-bezier(0.3, 0, 1, 1);",
    "  /* Layout (9.1): classes de janela */",
    "  --breakpoint-medium: 600px;", "  --breakpoint-expanded: 840px;", "  --breakpoint-large: 1200px;", "  --breakpoint-xlarge: 1600px;",
    "  /* Estados */",
    "  --state-hover: rgb(255 255 255 / 0.08);", "  --state-pressed: rgb(255 255 255 / 0.12);",
    "  /* Tipografia (5.1 a 5.3) */",
    '  --font-family-sans: Inter, "Symbols Nerd Font", system-ui, sans-serif;',
    '  --font-family-serif: "Source Serif 4", "Symbols Nerd Font", Georgia, serif;',
    '  --font-family-mono: "JetBrains Mono", "Symbols Nerd Font", ui-monospace, monospace;',
]
ESCALA = [("display-lg", 48, 56, 600), ("display-md", 40, 48, 600), ("headline-lg", 32, 40, 600), ("headline-md", 28, 36, 600), ("headline-sm", 24, 32, 600),
          ("title-lg", 20, 28, 600), ("title-md", 18, 24, 600), ("title-sm", 16, 24, 500), ("body-lg", 16, 24, 400), ("body-md", 14, 20, 400), ("body-sm", 12, 16, 400),
          ("label-lg", 14, 20, 500), ("label-md", 12, 16, 500), ("label-sm", 11, 16, 500)]
for n, t, l, p in ESCALA:
    r.append(f"  --type-{n}: {p} {t}px/{l}px var(--font-family-sans);")
r.append("  /* Parágrafo (5.4): entrelinha de 1,5 para texto que quebra linha (WCAG 1.4.8). */")
r.append("  --type-body-md-paragraph: 400 14px/21px var(--font-family-sans);")
r.append("  --type-body-sm-paragraph: 400 12px/18px var(--font-family-sans);")
r.append("}")
css += r
# Famílias escolhidas
for f in FAMILIAS:
    i = f[0]
    css.append(f':root[data-familia="{i}"] {{ --action-primary-background: var(--primitive-color-{i}-action); --action-primary-background-hover: var(--primitive-color-{i}-action-hover); '
               f'--action-primary-background-pressed: var(--primitive-color-{i}-action-pressed); --action-primary-foreground: var(--primitive-color-{i}-on-action); '
               f'--accent-primary-foreground: var(--primitive-color-{i}-accent); --container-primary-background: var(--primitive-color-{i}-container); '
               f'--container-primary-foreground: var(--primitive-color-{i}-on-container); }}')
# Cor secundária escolhida (data-secundaria, 2.2.0): os mesmos papéis da primária, para a complementar.
css.append('/* Cor secundária (13): <html data-secundaria="violet"> troca a complementar (padrão: teal). */')
for f in FAMILIAS:
    i = f[0]
    css.append(f':root[data-secundaria="{i}"] {{ --action-secondary-background: var(--primitive-color-{i}-action); --action-secondary-background-hover: var(--primitive-color-{i}-action-hover); '
               f'--action-secondary-background-pressed: var(--primitive-color-{i}-action-pressed); --action-secondary-foreground: var(--primitive-color-{i}-on-action); '
               f'--accent-secondary-foreground: var(--primitive-color-{i}-accent); --container-secondary-background: var(--primitive-color-{i}-container); '
               f'--container-secondary-foreground: var(--primitive-color-{i}-on-container); }}')
css.append('/* Opção OLED (3.2): escala própria, com degraus como os do padrão (1,15; 1,11; 1,21) a partir do preto.')
css.append('   A primeira camada fica acima da faixa em que a tela OLED esmaga os pretos. Sem sombra visível no preto, o contorno do que flutua sobe para 16%. */')
css.append(':root[data-superficie="oled"] { --surface-base: #000000; --surface-container: #151515; --surface-container-high: #1F1F1F; --surface-elevated: #2E2E2E; --border-overlay: rgb(255 255 255 / 0.16); }')
css.append('/* Opção Ardósia (3.2): cinza azulado, nos mesmos degraus de luminosidade (OKLCH L) do padrão, com croma de 0,009 a 0,014 no matiz 255.')
css.append('   Superfícies e contornos mudam juntos; texto e famílias continuam os mesmos, e os contrastes ficam a menos de 1% dos do padrão. */')
css.append(':root[data-superficie="ardosia"] { ' + ' '.join(f'--{k}: {v};' for k, v in ARDOSIA.items()) + ' }')
css.append("/* Cor de categoria: data-categoria com o id da família (violet). */")
for f in FAMILIAS:
    i = f[0]
    css.append(f'[data-categoria="{i}"] {{ --category-background: var(--primitive-color-{i}-container); --category-foreground: var(--primitive-color-{i}-on-container); '
               f'--category-accent: var(--primitive-color-{i}-accent); --category-action: var(--primitive-color-{i}-action); }}')
(SAIDA / "tokens.css").write_text("\n".join(css) + "\n")

dados = {"name": "Open Design", "version": VERSAO, "source": "especificacao/open-design.md",
         "families": [dict(zip(["id", "label", "action", "onAction", "accent", "container", "onContainer", "hover", "pressed"], f)) for f in FAMILIAS],
         "semantic": {k: {"label": v[0], "color": v[1]} for k, v in SEMANTICAS.items()},
         "charts": PALETAS, "chartAdjacentOrder": {"withoutOthers": {"2": [1, 2], "3": [1, 2, 3], "4": [1, 2, 5, 3], "5": [1, 2, 5, 6, 3], "6": [1, 2, 4, 3, 5, 6]}, "withOthers": {"3": [2, 5, 7], "4": [2, 3, 5, 7], "5": [2, 1, 3, 5, 7], "6": [1, 2, 5, 3, 4, 7]}},
         "ardosia": {"base": ARDOSIA["surface-base"], "container": ARDOSIA["surface-container"], "containerHigh": ARDOSIA["surface-container-high"], "elevated": ARDOSIA["surface-elevated"],
                     "borderSubtle": ARDOSIA["border-subtle"], "borderDefault": ARDOSIA["border-default"], "borderControl": ARDOSIA["border-control"], "borderEmphasis": ARDOSIA["border-emphasis"]},
         "oled": {"base": "#000000", "container": "#151515", "containerHigh": "#1F1F1F", "elevated": "#2E2E2E", "borderOverlay": "rgb(255 255 255 / 0.16)"},
         "typeScale": [{"token": n.replace("-", "."), "size": t, "lineHeight": l, "weight": p} for n, t, l, p in ESCALA]}
(SAIDA / "tokens.json").write_text(json.dumps(dados, ensure_ascii=False, indent=1) + "\n")
print("tokens/tokens.css e tokens/tokens.json gerados")
