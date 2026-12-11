# Usar com o Claude Code

O Open Design é só CSS, um script e fontes: funciona em qualquer projeto web (HTML puro, React, Vue, Svelte, Astro) sem build. Baixe o pacote do sistema e coloque a pasta `open-design/` dentro do projeto.

## Conteúdo do pacote

```
open-design/
  README.md                 regras de uso (comece aqui)
  percepcao-de-cor.md       método das cores
  estado-das-decisoes.md    o que está aprovado
  tokens.json               os mesmos valores, para ferramentas e para fora da web
  tokens.css                variáveis e @font-face
  components/bundle.css     componentes
  components/<Nome>/        guia (README.md) e exemplo (preview.html) de cada componente
  scripts/open-design.js    preferências, menu de configurações, gaveta, abas
  fonts/                    Geist, Literata, JetBrains Mono, Symbols Nerd Font
  icones/tabler/outline/    os 5.200 ícones da Tabler 3.50.0 em SVG
  assets/Licencas/          licenças das fontes e dos ícones
  android/                  Jetpack Compose: tokens resolvidos, módulo opendesign/, geradores, exemplo
```

## Pedido para uma aplicação nova

> Use o design system em `open-design/` como base visual desta aplicação. Leia primeiro `open-design/README.md` e siga as regras dele. Carregue `tokens.css`, `components/bundle.css` e `scripts/open-design.js` como o README manda, use as classes dos componentes (o guia de cada um está em `open-design/components/<Nome>/README.md` e o exemplo em `preview.html`) e os ícones de `open-design/icones/tabler/outline/` como SVG inline. Nada de cores, espaços, raios ou fontes escritos à mão: só `var(--...)`. Se precisar de um componente que não existe, crie uma classe com prefixo do projeto que use só os tokens. Configurações no rodapé do menu lateral (ou na engrenagem, se só houver barra superior; no celular, no item "Mais"): o primeiro item é sempre Aparência, pronto no componente `Aparencia`, e as opções do projeto vêm depois. O tema só se troca lá. Teste nos modos escuro e claro e em 360 px.

## Pedido para um app Android nativo (Jetpack Compose)

> Use o Open Design, que está em `open-design/`, como tema deste app Android em Jetpack Compose. Leia `open-design/android/README.md`. Copie `open-design/android/opendesign/` para a raiz do projeto como módulo (`include(":opendesign")` e `implementation(project(":opendesign"))`), compile e corrija o que o compilador apontar sem mudar o visual. Envolva o app em `OpenDesignTema(prefs)` com `rememberOdPreferencias()` e `enableEdgeToEdge()`. Use os componentes `Od*` (barra inferior, tela de configurações com Aparência como primeiro item e as opções do app depois, diálogos, folhas, toasts, leituras, estados de recurso, gráfico, escalas, grade) e as cores de `OdTema.cores`; nada de cores, tamanhos ou fontes escritos à mão. Ícones novos: `python3 open-design/android/ferramentas/gerar_icones.py Nome=nome-tabler`. Cores dinâmicas do Android ficam desligadas, com "Sistema" opcional só para a cor principal. Teste nos modos escuro e claro, com fonte grande e com TalkBack.

Exemplo de uso de tudo junto: `open-design/android/exemplo/MainActivity.kt`.

## App híbrido ou multiplataforma

Se o app roda numa WebView (Capacitor, Tauri, PWA), use a parte web normalmente: `TelaApp`, `NavInferior`, `TelaConfiguracoes`, `FolhaInferior`, `Dialogo` e `OpenDesign.toast()` já tratam áreas seguras, toque de 48 px e o botão Voltar. Ponha `viewport-fit=cover` na meta viewport.

## Fora da web e do Android

Godot, aplicações de terminal e GTK não leem CSS: use `android/tokens-resolvidos.json`, que já tem as cores resolvidas por modo, medidas em números, sombras em camadas e tempos em ms. A exportação pronta para esses alvos ainda está nos próximos passos.
