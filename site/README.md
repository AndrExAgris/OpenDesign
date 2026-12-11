# Site de amostra

O Open Design inteiro em uso: fundamentos, todos os componentes em todos os estados, padrões compostos e apps em moldura de celular (Minijogos, Ferramentas, Contas e Leitor; na 2.0 também Rotas). Na 2.0 há ainda o capítulo "Componentes para apps" (seção 22 da especificação).

## Como abrir

**Para ver ou mandar para outras pessoas:** `open-design-site.html`. É um arquivo só, com CSS, JavaScript, ícones e fontes embutidos. Abre com dois cliques em qualquer navegador, sem servidor e sem internet, e tudo funciona, inclusive o lado a lado.

Ele é gerado a partir dos arquivos desta pasta. Depois de qualquer mudança em `site/`, `v2/`, `tokens.css`, `components/bundle.css` ou nas fontes, rode na raiz:

```sh
python3 scripts/gerar-site-unico.py
```

O script também atualiza `icones.js` (por `scripts/gerar-icones-site.py`) com os ícones que o site passou a usar.

**Para editar:** abra `index.html` direto ou sirva a raiz com `python3 -m http.server 8000` e abra http://localhost:8000/site/.

## Controles do topo

- **Versão**: 1.3 ou 2.0. A troca mantém a seção aberta e a tela de cada celular. **Lado a lado** abre as duas versões juntas, com a rolagem sincronizada.
- **Cor principal / Família de identidade**: 10 famílias na 1.3, 12 na 2.0. Ao trocar de versão, a família vai para a mais parecida do outro lado.
- **Densidade**: compacta, padrão (equilibrada) ou confortável (arejada).
- **Tema**: só na 1.3. A 2.0 tem apenas o escuro.
- **Base OLED** (só na 2.0): surface.base em preto puro.
- **Toque que afunda**: decisão pendente (ver `estado-das-decisoes.md`). Desligado no padrão.

Endereço direto: `?versao=2.0&familia=violet&densidade=compacta#botoes`.

## Arquivos

- `index.html`: o conteúdo.
- `site.css`: o que é só do site (prefixo `am-`). Usa apenas variáveis do sistema, então troca junto com a versão.
- `site.js`: controles, conteúdo gerado (famílias com contraste medido na página, tipos, matrizes de estados, gráficos) e navegação dos celulares.
- `componentes.js`: os exemplos que funcionam do capítulo "Componentes para apps" e o app Rotas (só 2.0).
- `open-design-site.html`: gerado; não edite à mão.
- `icones.js`: os ícones Tabler usados, gerados a partir de `icones/tabler/outline` por `scripts/gerar-icones-site.py`.

Os estados hover, pressionado e foco das matrizes são simulados com as classes `f-hover`, `f-press` e `f-foco`, para aparecerem parados lado a lado.

Na 2.0, as mudanças feitas por causa das regras de produto e usabilidade (seção 21 da especificação) têm um selo com o código da regra (§ U4, § J2…); passar o mouse mostra a regra. Embaixo de cada celular há a lista do que mudou. Na 1.3 nada disso aparece.
