"""Exporta tokens.json (formato web, com aliases e valores CSS) para tokens-resolvidos.json:
cores já resolvidas por modo, medidas em números (dp/sp), sombras em camadas e movimento em ms.
Serve para qualquer plataforma que não usa CSS (Compose, Godot, GTK, terminal).

Uso: python3 exportar_tokens.py [caminho/tokens.json] [saida.json]"""
import json
import re
import sys
from pathlib import Path

AQUI = Path(__file__).resolve().parent
ENTRADA = Path(sys.argv[1]) if len(sys.argv) > 1 else AQUI.parent.parent / "tokens.json"
SAIDA = Path(sys.argv[2]) if len(sys.argv) > 2 else AQUI.parent / "tokens-resolvidos.json"

# Densidades: espelham as regras data-densidade do components/bundle.css.
DENSIDADES = {
    "compacta": {"fator": 0.75, "altura-controle": 30, "altura-item-nav": 30, "altura-barra-superior": 48},
    "equilibrada": {"fator": 1.0, "altura-controle": 36, "altura-item-nav": 36, "altura-barra-superior": 56},
    "arejada": {"fator": 1.25, "altura-controle": 44, "altura-item-nav": 44, "altura-barra-superior": 64},
}
DESTAQUE = ["laranja", "teal", "roxo", "indigo", "malva", "lima", "fucsia", "oliva", "bronze", "grafite"]
ESTADOS = ["sucesso", "erro", "aviso", "info"]


def numero(v):
    """'16px' -> 16, '120ms' -> 120, '0.08' -> 0.08, '4' -> 4. Devolve None se não for medida simples."""
    m = re.fullmatch(r"\s*(-?[\d.]+)\s*(px|ms|)\s*", str(v))
    if not m:
        return None
    n = float(m.group(1))
    return int(n) if n.is_integer() else n


def sombra(css):
    """'0 1px 2px #00000073, inset 0 1px 0 #ffffff0d' -> lista de camadas."""
    camadas = []
    for parte in re.split(r",(?![^(]*\))", css):
        p = parte.split()
        interna = p[0] == "inset"
        if interna:
            p = p[1:]
        cor = p[-1]
        nums = [numero(x) for x in p[:-1]]
        x, y, desfoque = nums[0], nums[1], nums[2] if len(nums) > 2 else 0
        esp = nums[3] if len(nums) > 3 else 0
        camadas.append({"x": x, "y": y, "desfoque": desfoque, "espalhamento": esp, "cor": cor, "interna": interna})
    return camadas


def main():
    t = json.loads(ENTRADA.read_text())
    temas = [th["id"] for th in t["color"]["themes"]]
    brutos = {c["name"]: c["value"] for c in t["color"]["tokens"]}

    def resolver(nome, tema, vistos=()):
        v = brutos[nome][tema]
        m = re.fullmatch(r"\{(.+)\}", v)
        if m:
            if m.group(1) in vistos:
                raise ValueError("alias circular: " + nome)
            return resolver(m.group(1), tema, vistos + (nome,))
        return v

    def alvo(nome, tema):
        """Cadeia de aliases: ['foco', 'primaria-texto', 'laranja-texto']."""
        cadeia = [nome]
        v = brutos[nome][tema]
        while (m := re.fullmatch(r"\{(.+)\}", v)):
            cadeia.append(m.group(1))
            v = brutos[m.group(1)][tema]
        return cadeia

    cores = {tema: {n: resolver(n, tema) for n in brutos} for tema in temas}
    # Tokens que dependem da escolha de primária/secundária (para o tema recalcular quando a pessoa troca a cor).
    dependentes = {}
    for n in brutos:
        cadeia = alvo(n, temas[0])
        for papel in ("primaria", "secundaria"):
            for i, elo in enumerate(cadeia):
                if elo == papel or elo.startswith(papel + "-"):
                    sufixo = elo[len(papel):].lstrip("-") or "cor"
                    if n not in (papel, f"{papel}-texto", f"{papel}-fundo", f"{papel}-sobre"):
                        dependentes[n] = {"papel": papel, "parte": sufixo}
                    break

    estilos = {}
    for g in t["type"]["groups"]:
        for s in g["styles"]:
            tam, alt = numero(s["fontSize"]), numero(s["lineHeight"])
            if tam is None or alt is None or s["lineHeight"].endswith("em") or str(s["lineHeight"]).replace(".", "").isdigit() and "px" not in s["lineHeight"]:
                continue  # relativos ao texto em volta (codigo-em-linha): não se aplicam fora da web
            ls = s.get("letterSpacing", "0em")
            estilos[s["name"]] = {
                "familia": s.get("family", g["family"]), "tamanho": tam, "altura_linha": alt, "peso": s["fontWeight"],
                "espacamento_letras_em": float(ls.replace("em", "")) if ls.endswith("em") else 0.0,
                "numeros_tabulares": "tnum" in s.get("fontFeatureSettings", ""), "uso": s.get("usage", ""),
            }

    medidas, textuais = {}, {}
    for x in t["dimensao"]["tokens"]:
        n = numero(x["value"])
        (medidas if n is not None else textuais)[x["name"]] = n if n is not None else x["value"]

    saida = {
        "nome": t["name"], "versao": t["version"], "gerado_de": "tokens.json",
        "unidades": "medidas em dp (Android) ou px (web); tamanhos de texto em sp; tempos em ms; cores #rrggbb ou #rrggbbaa",
        "temas": temas,
        "familias_destaque": DESTAQUE, "familias_estado": ESTADOS,
        "papeis_padrao": {"primaria": "laranja", "secundaria": "teal"},
        "cores": cores,
        "cores_dependentes": dependentes,
        "tipografia": {"familias": {"interface": "Geist", "editorial": "Literata", "codigo": "JetBrains Mono"}, "estilos": estilos},
        "espacos": {x["name"]: numero(x["value"]) for x in t["spacing"]["tokens"]},
        "raios": {x["name"]: numero(x["value"]) for x in t["radius"]["tokens"]},
        "sombras": {tema: {x["name"]: sombra(x["value"][tema]) for x in t["shadow"]["tokens"]} for tema in temas},
        "medidas": medidas, "medidas_web": textuais,
        "densidades": DENSIDADES,
        "estado": {x["name"]: numero(x["value"]) for x in t["estado"]["tokens"]},
        "movimento": {x["name"]: (numero(x["value"]) if numero(x["value"]) is not None else [float(v) for v in re.findall(r"[\d.]+", x["value"])]) for x in t["transicao"]["tokens"]},
    }
    SAIDA.write_text(json.dumps(saida, ensure_ascii=False, indent=1))
    print("tokens resolvidos:", SAIDA, "|", sum(len(v) for v in cores.values()), "cores,", len(estilos), "estilos de texto")


if __name__ == "__main__":
    main()
