# Open Design

Um design system para apps e sites de tema escuro. Ele define cores, superfícies, tipografia, espaçamento, movimento, estados e componentes, com a mesma base para a Web e para o Android (Jetpack Compose). A identidade fica por conta de quem usa: a pessoa escolhe a cor de destaque entre 12 famílias, e o resto (neutros, cores de estado, contrastes) continua igual.

Versão no arquivo [`VERSION`](VERSION) (versionamento semântico); o que mudou em cada versão, e o que os projetos precisam fazer para atualizar, está no [`CHANGELOG.md`](CHANGELOG.md).

## Princípios

1. **Consistência:** componentes e padrões se comportam de maneira previsível, em todo app.
2. **Adaptabilidade:** cada produto adapta a composição à plataforma e à finalidade.
3. **Personalização:** a pessoa escolhe a cor de destaque, o fundo (Cinza, Ardósia ou OLED), o nível de animação e a densidade.
4. **Acessibilidade:** WCAG 2.2 AA, alvos de toque de 48 dp, foco visível e navegação por teclado.
5. **Conforto visual:** interfaces escuras, contraste adequado e nenhum estímulo em excesso.
6. **Simplicidade:** nada de efeito decorativo que não traga informação ou função.
7. **Manutenibilidade:** tudo sai de tokens, então uma mudança é feita num lugar só.

## O que contém

- **Especificação** (`especificacao/open-design.md`): a referência completa. Fundamentos, componentes, padrões, acessibilidade, regras de produto e as decisões que levaram a cada valor.
- **Tokens** (`tokens/`): os valores da especificação em CSS (`tokens.css`) e em JSON (`tokens.json`), para qualquer outra plataforma.
- **Componentes para a Web** (`componentes/`): `open-design.css`, com os componentes, e `open-design.js`, com as preferências de aparência, painéis, diálogos e toasts.
- **Componentes para Android** (`android/`): um módulo Jetpack Compose com o mesmo tema e os mesmos componentes, gerado dos mesmos tokens.
- **Fontes** (`fontes/`): Inter (interface), Source Serif 4 (leitura longa), JetBrains Mono (código) e Symbols Nerd Font (ícones de terminal).
- **Ícones** (`icones/tabler/`): os SVG da Tabler Icons, contorno e preenchido.
- **Site** (`site/open-design-site.html`): a documentação visual, com exemplos ao vivo de tudo.

## Como abrir o site

Abra `site/open-design-site.html` no navegador. É um arquivo único, com fontes, ícones e estilos embutidos: funciona sem servidor e sem internet, e pode ser enviado para outra pessoa como está.

O botão de configurações, no canto superior direito, abre a Aparência. As escolhas valem para o site inteiro e mostram, nos próprios exemplos, como cada opção funciona.

## Como usar num projeto

### Web

1. Copie o Open Design para o projeto com o script de instalação, na raiz deste repositório: `python3 ferramentas/instalar.py web ../MeuSite/open-design` (acrescente `--icones` para trazer os SVG da Tabler). Ele copia `tokens/`, `componentes/` e `fontes/` e grava um `OPEN-DESIGN.md` com a versão e o commit de origem. Nada vem de CDN.
2. Carregue nesta ordem, com o script no `<head>` e sem `defer` (ele aplica a aparência antes de a página aparecer, sem piscar):

```html
<html lang="pt-BR" data-familia="orange" data-densidade="equilibrada">
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="stylesheet" href="open-design/tokens/tokens.css">
  <link rel="stylesheet" href="open-design/componentes/open-design.css">
  <script src="open-design/componentes/open-design.js"></script>
</head>
```

3. Os atributos do `<html>` são os padrões do projeto; o que a pessoa escolher na Aparência fica guardado e vence:

| Atributo | Valores | Padrão |
|---|---|---|
| `data-familia` | `orange`, `teal`, `violet`, `plum`, `emerald`, `fern`, `copper`, `gold`, `steel`, `graphite`, `wine`, `abyssal` | `orange` |
| `data-superficie` | `padrao` (Cinza), `ardosia` (cinza azulado), `oled` (preto) | `padrao` |
| `data-od-toque` | `afunda` (profundidade ao toque), `fixo` | `afunda` |
| `data-movimento` | `completo`, `reduzido`, `nenhum` | segue o sistema: `reduzido` se ele pedir menos movimento, `completo` se não |
| `data-densidade` | `compacta`, `equilibrada`, `arejada` | `equilibrada` |

4. Para a tela de Aparência pronta, igual à do site, use um contêiner vazio: `<div class="pilha" data-od-aparencia></div>`. Ela traz a cor de destaque, o fundo (Cinza, Ardósia ou OLED), a profundidade ao toque, as animações, a densidade e "Restaurar o padrão". Os textos seguem o `lang` do `<html>` (português, ou inglês com `lang="en"`); a página que troca de idioma chama `OpenDesign.montarAparencia(true)` para montar de novo.
5. `data-od-chave="meu-app"` no `<html>` separa as preferências de dois projetos servidos no mesmo endereço.

### Android

Copie o módulo com `python3 ferramentas/instalar.py android ../MeuApp/opendesign` e envolva o app em `OpenDesignTema(prefs) { … }`. Detalhes em `android/README.md`.

### Atualizar um projeto

Os projetos não editam a cópia: as mudanças do design system são feitas aqui. Para atualizar, rode o mesmo comando a partir da versão nova. O script compara a cópia com o registro em `OPEN-DESIGN.md`, para se algum arquivo foi editado no projeto e remove o que a versão nova não tem mais.

### Outras plataformas

Um projeto sem CSS (uma ferramenta de terminal, um jogo em Godot) usa os valores de `tokens/tokens.json`.

### Ao mudar os tokens

Os valores nascem na especificação. Depois de mudá-la:

```bash
python3 ferramentas/gerar_tokens.py              # tokens/tokens.css e tokens.json
python3 android/ferramentas/gerar_compose.py     # Kotlin dos tokens para o Android
python3 ferramentas/gerar_site.py                # site/open-design-site.html
```

## Estrutura

```
especificacao/open-design.md   a especificação completa
tokens/                        tokens.css e tokens.json (gerados)
componentes/                   open-design.css e open-design.js, para a Web
android/                       módulo Jetpack Compose, geradores e exemplo
fontes/                        fontes woff2 e suas licenças
icones/tabler/                 ícones SVG (contorno e preenchido)
site/open-design-site.html     o site, em arquivo único (gerado)
site/fonte/                    o código do site: HTML, CSS e JS
ferramentas/                   geradores dos tokens e do site, e o instalador
```

## Créditos

- **Idealização e design:** André
- **Programação:** Claude (Claude Code)

## Licença

O Open Design é distribuído sob a GNU General Public License, versão 3 (veja `LICENSE`).

As partes de terceiros mantêm as próprias licenças:

- Inter, Source Serif 4 e JetBrains Mono: SIL Open Font License 1.1.
- Symbols Nerd Font e Tabler Icons: MIT.

Os textos estão em `fontes/licencas/` e `icones/tabler/LICENSE`.
