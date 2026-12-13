/* Site de amostra: capítulo "Propostas em aberto". Só ilustra decisões pendentes de docs/analise-aaa-2.0.md.
   Usa os componentes da 2.0; o que está em discussão muda só dentro de #propostas-aaa (classes pr-*). */
(function () {
  'use strict';
  var AM = window.AM; if (!AM) return;
  var $ = AM.$, $$ = AM.$$, ic = AM.ic, icons = AM.icons;
  function lin(v) { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }
  function rgb(c) { var m = c.match(/[\d.]+/g); return m ? m.slice(0, 3).map(Number) : [0, 0, 0]; }
  function lum(c) { var x = rgb(c); return 0.2126 * lin(x[0]) + 0.7152 * lin(x[1]) + 0.0722 * lin(x[2]); }
  function cr(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  function n2(v) { return v.toFixed(2).replace('.', ','); }
  function verdict(r, big) {
    var aa = big ? 3 : 4.5, aaa = big ? 4.5 : 7;
    return '<small class="pr-nota">' + n2(r) + ':1 · ' + (r >= aaa ? '<b class="pr-ok">AAA</b>' : r >= aa ? '<b class="pr-meio">AA</b>' : '<b class="pr-falha">falha</b>') + '</small>';
  }
  /* Cor computada em rgb(), para medir o contraste de qualquer valor CSS. */
  function solid(css) { var p = document.createElement('span'); p.style.color = css; document.body.appendChild(p); var c = getComputedStyle(p).color; p.remove(); return c; }
  var FAM = [['orange', 'Laranja'], ['teal', 'Verde-petróleo'], ['violet', 'Violeta'], ['plum', 'Ameixa'], ['emerald', 'Esmeralda'], ['fern', 'Samambaia'], ['copper', 'Cobre'], ['gold', 'Dourado'], ['steel', 'Aço'], ['graphite', 'Grafite'], ['wine', 'Vinho'], ['abyssal', 'Azul abissal']];

  /* Botões em contexto: a mesma tela com o rótulo atual e com o rótulo grande. */
  function context() {
    var box = $('#pr-contexto'); if (!box) return;
    function screen(big) {
      return '<div class="pr-lado' + (big ? ' pr-grande' : '') + '"><span class="pr-selo' + (big ? '' : ' pr-selo-atual') + '">' + (big ? 'Proposta: 19 px/700' : '2.0 atual: 14 px/600') + '</span>' +
        '<div class="pr-tela">' +
        '<div class="dialogo pr-dialogo-parado"><h2>Excluir a partida?</h2><p>A partida de sábado sai do histórico.</p><div class="grupo-acoes"><button class="botao" type="button">Cancelar</button><button class="botao botao-destrutivo botao-forte" type="button">Excluir</button></div></div>' +
        '<div class="grupo-acoes pr-rodape"><button class="botao" type="button">Voltar</button><button class="botao botao-primario" type="button">Salvar orçamento</button></div>' +
        '<div class="grupo-acoes pr-rodape"><button class="botao botao-primario" type="button">' + ic('plus') + 'Novo lançamento</button><button class="botao botao-primario botao-icone" type="button" aria-label="Adicionar">' + ic('plus') + '</button></div>' +
        '</div></div>';
    }
    box.innerHTML = '<div class="pr-par">' + screen(false) + screen(true) + '</div><p class="pr-nota" style="margin-top:var(--space-2)">Na compacta, a proposta é 16 px/600 (só AA), para o rótulo caber no botão de 32 px.</p>';
    icons(box);
    $('#pr-dens-sel').addEventListener('click', function (e) {
      var b = e.target.closest('[data-pr-d]'); if (!b) return;
      box.setAttribute('data-pr-d', b.getAttribute('data-pr-d'));
      $$('[data-pr-d]', this).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
    });
  }

  /* As doze famílias: botão primário real de cada uma, nos dois tamanhos, com o contraste medido. */
  function families() {
    var box = $('#pr-botoes'); if (!box) return;
    var cs = getComputedStyle(document.documentElement), h = '<div class="pr-tab-botoes"><span class="pr-cab">Família</span><span class="pr-cab">2.0 atual: 14 px/600</span><span class="pr-cab">Proposta: 19 px/700</span>';
    FAM.forEach(function (f) {
      var bg = cs.getPropertyValue('--primitive-color-' + f[0] + '-action').trim(), r = cr(solid(bg), 'rgb(255,255,255)');
      var b = '<button class="botao botao-primario" type="button" style="--b-fundo:' + bg + '">Salvar</button>';
      h += '<span class="pr-rot">' + f[1] + '<small class="pr-nota">' + bg.toUpperCase() + '</small></span><span class="pr-cel">' + b + verdict(r, false) + '</span><span class="pr-cel pr-grande">' + b + verdict(r, true) + '</span>';
    });
    box.innerHTML = h + '</div>';
  }

  /* Erro sobre superfície elevada: atual, vermelho mais claro, faixa de erro. */
  function errors() {
    var box = $('#pr-erro-amostras'); if (!box) return;
    function field(kind) {
      var msg = 'Esse nome já existe. Escolha outro.';
      var m = kind === 'faixa' ? '<div class="pr-faixa-erro" id="pr-m-' + kind + '">' + ic('alert-circle') + '<span>' + msg + '</span></div>'
        : '<span class="mensagem mensagem-erro" id="pr-m-' + kind + '"' + (kind === 'claro' ? ' style="color:#FF95A2"' : '') + '>' + ic('alert-circle') + '<span>' + msg + '</span></span>';
      return '<div class="dialogo pr-dialogo-parado"><h2>Renomear jogador</h2><div class="campo" data-estado="erro" style="margin:0"><label for="pr-in-' + kind + '">Nome</label><input class="entrada" id="pr-in-' + kind + '" value="Ana" aria-invalid="true" aria-describedby="pr-m-' + kind + '"' + (kind === 'claro' ? ' style="border-color:#FF95A2"' : '') + '>' + m + '</div><div class="grupo-acoes"><button class="botao" type="button">Cancelar</button><button class="botao botao-primario" type="button">Salvar</button></div></div>';
    }
    var cols = [['atual', '2.0 atual', 'Vermelho de erro #FF6478'], ['claro', 'Opção A', 'Vermelho mais claro, #FF95A2, só em superfície elevada'], ['faixa', 'Opção B', 'Faixa de erro com texto branco']];
    box.innerHTML = cols.map(function (c) { return '<div class="pr-lado"><span class="pr-selo' + (c[0] === 'atual' ? ' pr-selo-atual' : '') + '">' + c[1] + '</span><strong>' + c[2] + '</strong>' + field(c[0]) + '<small class="pr-nota" data-pr-medida="' + c[0] + '"></small></div>'; }).join('');
    icons(box);
    cols.forEach(function (c) {
      var m = $('#pr-m-' + c[0]), dlg = m.closest('.dialogo'), txt = $('span', m) || m;
      var bg = c[0] === 'faixa' ? getComputedStyle(m).backgroundColor : getComputedStyle(dlg).backgroundColor, r = cr(getComputedStyle(txt).color, bg);
      $('[data-pr-medida="' + c[0] + '"]', box).innerHTML = 'Texto da mensagem: ' + n2(r) + ':1 · ' + (r >= 7 ? '<b class="pr-ok">AAA</b>' : r >= 4.5 ? '<b class="pr-meio">AA</b>' : '<b class="pr-falha">falha</b>');
    });
  }

  function init() { context(); families(); errors(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
