# Site de amostra

O Open Design inteiro em uso: fundamentos, todos os componentes em todos os estados, padrões compostos e quatro apps em moldura de celular (Minijogos, Ferramentas, Contas e Leitor).

## Como abrir

Na raiz do repositório:

```sh
python3 -m http.server 8000
```

Depois abra http://localhost:8000/site/. Abrir o arquivo direto (file://) também funciona, mas o modo lado a lado precisa do servidor.

## Controles do topo

- **Versão**: 1.3 ou 2.0. A troca mantém a seção aberta e a tela de cada celular. **Lado a lado** abre as duas versões juntas, com a rolagem sincronizada.
- **Cor principal / Família de identidade**: 10 famílias na 1.3, 12 na 2.0. Ao trocar de versão, a família vai para a mais parecida do outro lado.
- **Densidade**: compacta, padrão (equilibrada) ou confortável (arejada).
- **Tema**: só na 1.3. A 2.0 tem apenas o escuro.
- **Seleção** (só na 2.0): selecionado com fundo ou só com borda. É a decisão em aberto; a seção "Controle de seleção" mostra as duas lado a lado.
- **Toque que afunda**: decisão pendente (ver `estado-das-decisoes.md`). Desligado no padrão.

Endereço direto: `?versao=2.0&familia=violet&densidade=compacta&selecao=borda#botoes`.

## Arquivos

- `index.html`: o conteúdo.
- `site.css`: o que é só do site (prefixo `am-`). Usa apenas variáveis do sistema, então troca junto com a versão.
- `site.js`: controles, conteúdo gerado (famílias com contraste medido na página, tipos, matrizes de estados, gráficos) e navegação dos celulares.
- `icones.js`: os ícones Tabler usados, gerados a partir de `icones/tabler/outline`.

Os estados hover, pressionado e foco das matrizes são simulados com as classes `f-hover`, `f-press` e `f-foco`, para aparecerem parados lado a lado.
