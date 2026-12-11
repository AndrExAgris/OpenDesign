# TelaConfiguracoes

Tela de configurações de app no celular, aberta pelo item "Mais" da barra inferior. O primeiro item é sempre **Aparência**, igual em todo app e site; o resto é de cada projeto.

**Classes:** `TelaApp` com `ListaConfiguracoes` dentro. Subtelas: `<main class="tela-conteudo" data-od-telas>` com uma `<div data-od-tela="id" data-od-titulo="Título">` por tela (a primeira é a inicial); a linha que abre usa `data-od-ir="id"`; o botão voltar da barra usa `data-od-voltar data-od-voltar-auto` (some na tela inicial); o título da barra tem `data-od-titulo-tela`.

**O que você fornece:** os grupos do seu projeto (dados, velocidade de atualização, notificações, conta…) e o "Sobre". A linha Aparência e a tela dela vêm prontas (veja `Aparencia`); as opções usam `data-od-definir`, então funcionam sem código.

- Ordem: **Aparência** (sempre a primeira linha, sozinha no topo, com o resumo das escolhas: tema, cor principal e densidade), depois os grupos do projeto, por fim "Sobre".
- O resumo usa `data-od-valor="tema"`, `data-od-valor="primaria"` e `data-od-valor="densidade"`, que o script mantém atualizados.
- Grupos do projeto: títulos curtos por assunto, linhas da `ListaConfiguracoes`. Escolha com 2 a 5 opções curtas: segmentado na linha. Mais opções ou rótulos longos: linha com seta que abre uma subtela ou uma `FolhaInferior`.
- O botão Voltar do Android (e do navegador) volta para a tela anterior.
- Ações destrutivas do projeto (apagar histórico) pedem confirmação num `Dialogo`.
- No desktop, o mesmo arranjo fica no `MenuConfiguracoes`: Aparência primeiro, opções do projeto depois.
- No Compose: `OdTelaConfiguracoes(preferencias, aoMudar, versao = "1.0.0") { /* grupos do projeto */ }`.

## "Mais" em seções nomeadas (1.3)

Vem do Minijogos (08/12/2026). A tela "Mais" (ou "Configurações" no desktop) é dividida em seções com título (`.grupo-config` + `.grupo-config-titulo`), cada configuração abrindo a sua tela:

1. **Aparência**: a linha Aparência, sempre primeiro.
2. **Preferências**: do app (Sons, Vibração, cor dos ícones...). Vibração ligada e sons desligados por padrão.
3. Seções do projeto: **Progresso** (recordes, importar, exportar, apagar com confirmação) num jogo; **Partida** (jogadores) no Assistente; **Ferramentas em segundo plano** no Ferramentas.
4. **Sobre**: Versão e "Créditos e licenças" (componente `TelaCreditos`).

No Compose, `OdTelaConfiguracoes` já monta Aparência primeiro e Sobre no fim; as seções do projeto vão no conteúdo como `OdGrupoConfig("Preferências") { … }`.
