"""Copia o Open Design para um projeto e registra de onde veio.

Os projetos não editam a cópia: para atualizar, rode este script de novo a partir de uma versão nova do
repositório OpenDesign. Cada cópia recebe um OPEN-DESIGN.md com a versão, a tag, o commit de origem e o
hash de cada arquivo. Se algum arquivo da cópia foi editado no projeto, o script para e mostra quais
(use --forcar para sobrescrever mesmo assim).

Uso, na raiz do repositório OpenDesign:
  python3 ferramentas/instalar.py web     ../MeuSite/open-design            # tokens, componentes e fontes
  python3 ferramentas/instalar.py web     ../MeuSite/open-design --icones   # + icones/tabler
  python3 ferramentas/instalar.py android ../MeuApp/opendesign              # módulo Jetpack Compose

Na Web, carregue open-design/tokens/tokens.css, open-design/componentes/open-design.css e
open-design/componentes/open-design.js, nessa ordem. No Android, include(":opendesign") no settings.gradle.kts."""
import argparse
import hashlib
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[1]
REPO = "https://github.com/AndrExAgris/OpenDesign"
REGISTRO = "OPEN-DESIGN.md"
IGNORAR = {"build", ".gradle", "__pycache__", ".DS_Store"}

PARTES = {
    "web": [("tokens/tokens.css", "tokens/tokens.css"), ("tokens/tokens.json", "tokens/tokens.json"),
            ("componentes/open-design.css", "componentes/open-design.css"), ("componentes/open-design.js", "componentes/open-design.js"),
            ("fontes", "fontes"), ("LICENSE", "LICENSE")],
    "android": [("android/opendesign", "."), ("LICENSE", "LICENSE")],
}


def git(*args):
    try:
        return subprocess.run(["git", "-C", str(RAIZ), *args], capture_output=True, text=True, check=True).stdout.strip()
    except (subprocess.CalledProcessError, FileNotFoundError):
        return ""


def arquivos(origem):
    for p in sorted(origem.rglob("*")):
        if p.is_file() and not (set(p.relative_to(origem).parts) & IGNORAR):
            yield p, p.relative_to(origem)


def hash_de(p):
    return hashlib.sha256(p.read_bytes()).hexdigest()[:16]


def ler_registro(destino):
    reg = destino / REGISTRO
    if not reg.exists():
        return None
    m = re.search(r"```json\n(.*?)\n```", reg.read_text(), re.S)
    return json.loads(m.group(1)) if m else None


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("parte", choices=PARTES)
    ap.add_argument("destino")
    ap.add_argument("--icones", action="store_true", help="copia também icones/tabler (só web)")
    ap.add_argument("--forcar", action="store_true", help="sobrescreve arquivos editados no projeto")
    a = ap.parse_args()

    destino = Path(a.destino).resolve()
    versao = (RAIZ / "VERSION").read_text().strip()
    tag = git("describe", "--tags", "--exact-match") or f"v{versao} (sem tag)"
    commit = git("rev-parse", "HEAD") or "desconhecido"
    if git("status", "--porcelain"):
        print("Aviso: o repositório OpenDesign tem mudanças não salvas em commit; o registro aponta para o último commit.", file=sys.stderr)

    # Arquivos da cópia anterior editados no projeto.
    antigo = ler_registro(destino)
    if antigo and not a.forcar:
        editados = [n for n, h in antigo["arquivos"].items() if (destino / n).exists() and hash_de(destino / n) != h]
        if editados:
            print("Arquivos da cópia foram editados no projeto (use --forcar para sobrescrever):", *editados, sep="\n  ", file=sys.stderr)
            sys.exit(1)
    elif destino.exists() and any(destino.iterdir()) and not antigo and not a.forcar:
        print(f"{destino} já existe e não tem {REGISTRO}. Apague a pasta antes ou use --forcar.", file=sys.stderr)
        sys.exit(1)

    partes = list(PARTES[a.parte])
    if a.icones:
        partes.append(("icones/tabler", "icones/tabler"))
    novos = {}
    for origem_rel, alvo_rel in partes:
        origem = RAIZ / origem_rel
        if origem.is_file():
            pares = [(origem, Path(alvo_rel))]
        else:
            pares = [(p, Path(alvo_rel) / rel) for p, rel in arquivos(origem)]
        for p, rel in pares:
            alvo = destino / rel
            alvo.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(p, alvo)
            novos[rel.as_posix()] = hash_de(alvo)

    # Remove o que a versão anterior tinha e esta não tem mais.
    removidos = []
    if antigo:
        for n in antigo["arquivos"]:
            if n not in novos and (destino / n).exists():
                (destino / n).unlink()
                removidos.append(n)

    dados = {"versao": versao, "tag": tag, "commit": commit, "parte": a.parte, "arquivos": novos}
    (destino / REGISTRO).write_text(
        f"# Open Design {versao}\n\n"
        f"Cópia do design system [OpenDesign]({REPO}), tag `{tag}`, commit `{commit[:12]}`.\n\n"
        "Não edite estes arquivos: as mudanças do design system são feitas no repositório OpenDesign. "
        "Para atualizar, rode na raiz dele:\n\n"
        f"    python3 ferramentas/instalar.py {a.parte} <caminho desta pasta>{' --icones' if a.icones else ''}\n\n"
        f"O projeto registra a versão em uso (`{versao}`) no arquivo OPEN-DESIGN-VERSAO da raiz dele; "
        "o que mudou desde então está no CHANGELOG.md do OpenDesign.\n\n"
        "Registro da cópia (usado pelo script para detectar edições locais):\n\n"
        "```json\n" + json.dumps(dados, indent=1, ensure_ascii=False) + "\n```\n"
    )
    print(f"Open Design {versao} ({tag}) copiado para {destino}: {len(novos)} arquivos" + (f", {len(removidos)} removidos" if removidos else ""))


if __name__ == "__main__":
    main()
