# Sensação: vibração, som e toque (1.3)

Vocabulário do Minijogos (`lib/sensacao.ts`), igual na web e no Compose:

| Evento | Web (`navigator.vibrate`) | Nativo |
|---|---|---|
| `toque` | 8 ms | impacto leve |
| `peca` | 15 ms | impacto médio |
| `erro` | 40, 40, 40 | notificação de erro |
| `vitoria` | 30, 60, 30, 60, 60 | notificação de sucesso |
| `derrota` | 80 ms | notificação de aviso |
| `fim-de-tempo` (Compose) | — | 600 ms |

- Web: `OpenDesign.vibrar('erro')`; desliga com `<html data-od-vibrar="nao">`. Em Capacitor, o projeto troca por `@capacitor/haptics`. Compose: `odVibrar(contexto, OdEvento.Erro, ligada)`.
- Preferências do app, num grupo "Preferências" das configurações: **Vibração ligada** e **Sons desligados** por padrão (ninguém leva susto ao atualizar). Sons curtos gerados no código, sem arquivo de terceiros.
- Vibrar em todo toque de botão (o Minijogos faz no APK) é decisão pendente.
- Toque que afunda (`<html data-od-toque="afunda">`, escala `escala-pressionado` 0,97): o Minijogos usa; o padrão do Open Design é "nada se move ao pressionar". Decisão pendente; desligado por padrão.
