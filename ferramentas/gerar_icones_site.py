#!/usr/bin/env python3
"""Gera site/fonte/icones.js com os ícones Tabler que o site usa (data-i="nome" e ic('nome') em site/fonte/*.html e site/fonte/*.js).

Mantém os que já estavam no arquivo (alguns nomes são montados no JavaScript).
Uso, na raiz do repositório:  python3 ferramentas/gerar_icones_site.py
"""
import json
import pathlib
import re
import sys

RAIZ = pathlib.Path(__file__).resolve().parent.parent
SITE = RAIZ / 'site' / 'fonte'
SAIDA = SITE / 'icones.js'
FONTE = RAIZ / 'icones' / 'tabler' / 'outline'


def main():
    atual = {}
    if SAIDA.exists():
        m = re.search(r'window\.AM_ICONES = (\{.*\});', SAIDA.read_text(encoding='utf-8'), re.S)
        if m:
            atual = json.loads(m.group(1))
    fontes = [SITE / 'index.html'] + [f for f in sorted(SITE.glob('*.js')) if f.name != 'icones.js']
    texto = ''.join(f.read_text(encoding='utf-8') for f in fontes)
    nomes = set(atual) | set(re.findall(r'data-i="([a-z0-9-]+)"', texto)) | set(re.findall(r"\bic\('([a-z0-9-]+)'", texto))
    saida, faltam = {}, []
    for n in sorted(nomes):
        arq = FONTE / f'{n}.svg'
        if not arq.exists():
            if n in atual:
                saida[n] = atual[n]
            else:
                faltam.append(n)
            continue
        corpo = re.search(r'<svg[^>]*>(.*)</svg>', arq.read_text(encoding='utf-8'), re.S).group(1)
        corpo = re.sub(r'<path stroke="none" d="M0 0h24v24H0z" fill="none"\s*/>', '', corpo)
        saida[n] = ' '.join(corpo.split())
    if faltam:
        sys.exit('ícones que não existem no Tabler: ' + ', '.join(faltam))
    SAIDA.write_text('/* Ícones Tabler (MIT, Paweł Kuna) usados no site de amostra. Gerado de icones/tabler/outline por ferramentas/gerar_icones_site.py. */\n'
                     'window.AM_ICONES = ' + json.dumps(saida, ensure_ascii=False, separators=(',', ':')) + ';\n', encoding='utf-8')
    print(f'{SAIDA.relative_to(RAIZ)}: {len(saida)} ícones')


if __name__ == '__main__':
    main()
