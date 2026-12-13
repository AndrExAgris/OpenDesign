#!/usr/bin/env python3
"""Gera site/open-design-site.html: o site de amostra num único arquivo, sem servidor nem internet, a partir de site/fonte/.

Gera antes site/fonte/icones.js (ferramentas/gerar_icones_site.py). Embute as folhas de estilo (com as fontes em base64), os scripts e os ícones. Fontes cujo
unicode-range não cobre nenhum caractere do site ficam de fora (hoje, a Symbols Nerd Font).

Uso, na raiz do repositório:  python3 ferramentas/gerar_site.py
Rode depois de qualquer mudança em site/fonte/, tokens/, componentes/ ou fontes/.
"""
import base64
import importlib.util
import pathlib
import re
import sys

RAIZ = pathlib.Path(__file__).resolve().parent.parent
SITE = RAIZ / 'site' / 'fonte'
SAIDA = RAIZ / 'site' / 'open-design-site.html'
MIME = {'.woff2': 'font/woff2', '.woff': 'font/woff', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp'}


def faixas(unicode_range):
    for parte in unicode_range.split(','):
        parte = parte.strip().upper().replace('U+', '')
        if '-' in parte:
            a, b = parte.split('-')
        elif '?' in parte:
            a, b = parte.replace('?', '0'), parte.replace('?', 'F')
        else:
            a = b = parte
        yield int(a, 16), int(b, 16)


def embutir_css(caminho, usados):
    css = caminho.read_text(encoding='utf-8')

    def face(m):
        bloco = m.group(0)
        r = re.search(r'unicode-range:\s*([^;}]+)', bloco)
        if r and not any(a <= c <= b for a, b in faixas(r.group(1)) for c in usados):
            return '/* fonte sem uso no site, omitida */'
        return bloco

    css = re.sub(r'@font-face\s*\{[^}]*\}', face, css)

    def url(m):
        alvo = m.group(2)
        if alvo.startswith(('data:', 'http:', 'https:', '#')):
            return m.group(0)
        arq = (caminho.parent / alvo).resolve()
        if not arq.exists():
            sys.exit(f'arquivo não encontrado: {alvo} (em {caminho.relative_to(RAIZ)})')
        dados = base64.b64encode(arq.read_bytes()).decode('ascii')
        return f'url("data:{MIME.get(arq.suffix, "application/octet-stream")};base64,{dados}")'

    return re.sub(r'url\((["\']?)([^)"\']+)\1\)', url, css)


def main():
    # Os ícones primeiro: o site pode ter passado a usar um ícone novo.
    spec = importlib.util.spec_from_file_location('icones', RAIZ / 'ferramentas' / 'gerar_icones_site.py')
    mod = importlib.util.module_from_spec(spec); spec.loader.exec_module(mod); mod.main()
    html = (SITE / 'index.html').read_text(encoding='utf-8')
    links = re.findall(r'<link rel="stylesheet" href="([^"]+)">', html)
    scripts = re.findall(r'<script src="([^"]+)"( defer)?></script>', html)
    # Todo o texto que o site pode mostrar: decide quais fontes embutir.
    texto = html + ''.join((SITE / s).read_text(encoding='utf-8') for s, _ in scripts)
    texto += ''.join((SITE / l).read_text(encoding='utf-8') for l in links)
    usados = {ord(c) for c in set(texto)}

    for href in links:
        css = embutir_css((SITE / href).resolve(), usados)
        html = html.replace(f'<link rel="stylesheet" href="{href}">', f'<style data-origem="{href}">\n{css}\n</style>', 1)

    adiados = []
    for src, defer in scripts:
        js = (SITE / src).read_text(encoding='utf-8').replace('</script', '<\\/script')
        bloco = f'<script data-origem="{src}">\n{js}\n</script>'
        if defer:  # scripts com defer vão para o fim do body, na mesma ordem
            adiados.append(bloco)
            html = html.replace(f'<script src="{src}" defer></script>\n', '', 1).replace(f'<script src="{src}" defer></script>', '', 1)
        else:
            html = html.replace(f'<script src="{src}"></script>', bloco, 1)
    html = html.replace('</body>', '\n'.join(adiados) + '\n</body>', 1)

    marcacao = re.sub(r'<(script|style)\b.*?</\1>', '', html, flags=re.S)
    resto = re.findall(r'(?:src|href)="(?!https?:|#|data:|mailto:)([^"]+)"', marcacao)
    if resto:
        sys.exit('referências locais que ficaram de fora: ' + ', '.join(sorted(set(resto))))
    aviso = '<!-- Gerado por ferramentas/gerar_site.py a partir de site/fonte/. Não edite à mão: edite site/fonte/ e gere de novo. -->\n'
    html = html.replace('<!DOCTYPE html>\n', '<!DOCTYPE html>\n' + aviso, 1)
    SAIDA.write_text(html, encoding='utf-8')
    print(f'{SAIDA.relative_to(RAIZ)}: {SAIDA.stat().st_size / 1e6:.1f} MB')


if __name__ == '__main__':
    main()
