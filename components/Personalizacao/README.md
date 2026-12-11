# Personalizacao

Teste de combinações: escolha primária e secundária entre as dez cores de destaque e veja os componentes reagirem, com as cores de estado fixas.

**Atributos:** `data-primaria` e `data-secundaria` no `<html>` (ou em qualquer contêiner), com um destes valores: `laranja`, `teal`, `roxo`, `indigo`, `malva`, `lima`, `fucsia`, `oliva`, `bronze`, `grafite`. Sem atributo: laranja e teal.

**O que você fornece:** a tela de preferências onde o usuário escolhe, e o armazenamento da escolha (ainda não definido pelo sistema).

- Os componentes nunca usam uma família pelo nome: usam `primaria`, `primaria-texto`, `primaria-fundo`, `primaria-sobre` e o mesmo para `secundaria`. Trocar o atributo troca tudo.
- O anel `foco` acompanha a primária.
- O sistema não impõe combinações. Sugestões futuras serão só recomendações.
- Mesmo com primária vermelha ou amarela, erro e aviso continuam com ícone e texto, que é o que os separa.
