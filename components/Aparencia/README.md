# Aparencia

A tela de Aparência: o mesmo conjunto de opções, na mesma ordem, em todo app e site do Open Design. No celular é uma subtela da `TelaConfiguracoes`; no desktop, uma subtela do `MenuConfiguracoes`; no Android nativo, `OdConteudoAparencia`.

**Classes:** no celular, linhas da `ListaConfiguracoes` (empilhadas com segmentado ou amostras, e interruptor). No painel do desktop, `.config-grupo` com `.rotulo` e o controle. Todas as opções usam `data-od-definir="chave=valor"`; "Restaurar aparência padrão" usa `data-od-restaurar`.

**O que você fornece:** nada além da linha que abre a tela. Não acrescente opções do projeto aqui; elas vão nos grupos da tela de configurações.

| Ordem | Opção | Controle | Valores |
|---|---|---|---|
| 1 | Tema | segmentado | Sistema (padrão), Claro, Escuro |
| 2 | Cor principal | 10 amostras (mais "Sistema" no Android 12+) | Laranja (padrão) e as outras nove |
| 3 | Cor secundária | 10 amostras | Teal (padrão) e as outras nove |
| 4 | Densidade | segmentado | Compacta, Equilibrada (padrão), Arejada |
| 5 | Reduzir animações | interruptor | desligado (padrão) |
| fim | Restaurar aparência padrão | ação | volta tudo ao padrão e mostra um toast com Desfazer |

- As mudanças valem na hora, sem botão de salvar, e ficam guardadas no aparelho (`localStorage` na web, `SharedPreferences` no Android).
- Tema só se troca aqui. Nada de sol e lua no cabeçalho.
- A linha que abre esta tela é a primeira da tela de configurações e mostra o resumo: "Sistema, Laranja, Equilibrada".
- Restaurar não pede confirmação: é fácil de refazer, então o toast oferece Desfazer.
