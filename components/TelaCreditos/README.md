# Tela de créditos e licenças (1.3)

Aberta pela última seção ("Sobre") das configurações. Os três apps têm uma, com pequenas diferenças (lista de decisões).

Estrutura com a `ListaConfiguracoes`:

1. Sem título: **Versão**, **Licença** (ex.: GPL-3.0, com a frase "código aberto: você pode usar, estudar, mudar e redistribuir") e **Código-fonte** (link).
2. **Quem fez**: "Idealização e design: André" e "Programação: …".
3. **Créditos**: uma linha por material de terceiros, com o item, o autor na descrição e a licença no valor à direita (Ícones Tabler, Paweł Kuna, MIT; fontes; ícones game-icons.net com os autores, CC BY 3.0...).
4. Nos apps nativos, cada licença abre o texto completo (`TelaTextoLicenca`, em `superficie-codigo` e fonte de código).

```html
<section class="grupo-config"><h2 class="grupo-config-titulo">Créditos</h2>
  <div class="lista-config">
    <div class="linha-config"><span class="linha-texto"><span class="linha-titulo">Ícones Tabler</span><span class="linha-descricao">Paweł Kuna</span></span><span class="linha-valor">MIT</span></div>
  </div>
</section>
```
