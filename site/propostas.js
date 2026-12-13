/* Site de amostra: capítulo "Propostas (análise AAA)". Só ilustra docs/analise-aaa-2.0.md.
   Usa cores fixas (hex) e classes pr-*, para não depender dos tokens da 2.0 nem mudá-los. */
(function () {
  'use strict';
  var AM = window.AM; if (!AM) return;
  var $ = AM.$, $$ = AM.$$;
  function lin(v) { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }
  function lum(h) { h = h.replace('#', ''); return 0.2126 * lin(parseInt(h.substr(0, 2), 16)) + 0.7152 * lin(parseInt(h.substr(2, 2), 16)) + 0.0722 * lin(parseInt(h.substr(4, 2), 16)); }
  function cr(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  function n2(v) { return v.toFixed(2).replace('.', ','); }

  /* 1. Botões: atual, texto grande, ajuste mínimo. */
  var FAM = [['Orange', '#F56819', [['#E85D02', 'ΔL 3,5'], ['#CA5000', 'ΔL 9,9']]], ['Teal', '#20C2AF', [['#01A796', 'ΔL 7,9'], ['#019A8A', 'ΔL 11,7']]], ['Gold', '#B58B2B', [['#AC821F', 'ΔL 2,9'], ['#987000', 'ΔL 9,0']]],
    ['Violet', '#8462C6'], ['Plum', '#AC579A'], ['Emerald', '#18865B'], ['Fern', '#657D50'], ['Copper', '#AC604C'], ['Steel', '#5E7793'], ['Graphite', '#6B7681'], ['Wine', '#BE5169'], ['Abyssal', '#3E7AA8']];
  function verdict(c, big) {
    var r = cr('#FFFFFF', c), aa = big ? 3 : 4.5, aaa = big ? 4.5 : 7;
    return '<small class="pr-nota">' + n2(r) + ':1 · ' + (r >= aaa ? '<b class="pr-ok">AAA</b>' : r >= aa ? '<b class="pr-meio">AA</b>' : '<b class="pr-falha">falha</b>') + '</small>';
  }
  function btn(c, big, label) { return '<span class="pr-botao' + (big ? ' pr-grande' : '') + '" style="background:' + c + '">' + (label || 'Salvar') + '</span>'; }
  function buttons() {
    var box = $('#pr-botoes'); if (!box) return;
    var h = '<div class="pr-tab-botoes"><span class="pr-cab">Família</span><span class="pr-cab">Atual: 14 px/500</span><span class="pr-cab">Proposta B: 19 px/700, mesma cor</span><span class="pr-cab">Proposta C: menor ajuste + 19 px/700</span>';
    FAM.forEach(function (f) {
      h += '<span class="pr-rot">' + f[0] + '<small class="pr-nota">' + f[1] + '</small></span>';
      h += '<span class="pr-cel">' + btn(f[1]) + verdict(f[1], false) + '</span>';
      h += '<span class="pr-cel">' + btn(f[1], true) + verdict(f[1], true) + '</span>';
      h += '<span class="pr-cel">' + (f[2] ? f[2].map(function (o) { return '<span class="pr-opcao">' + btn(o[0], true) + '<small class="pr-nota">' + o[0] + ' · ' + o[1] + '</small>' + verdict(o[0], true) + '</span>'; }).join('') : '<small class="pr-nota">Sem mudança de cor</small>') + '</span>';
    });
    box.innerHTML = h + '</div>';
  }

  /* 5. Gráficos: rosca e barra empilhada, ordem numérica × recomendada, com simulação de daltonismo. */
  var CAT = ['#EE7733', '#007DC5', '#33BBEE', '#EE3377', '#DF3813', '#009988', '#BBBBBB'];
  var VALS = [34, 24, 18, 14, 10];
  function donut(order, gap) {
    var tot = VALS.reduce(function (s, v) { return s + v; }, 0), a0 = -Math.PI / 2, s = '<svg viewBox="0 0 140 140" class="pr-rosca" role="img" aria-label="Rosca de exemplo">';
    order.forEach(function (ci, i) {
      var a1 = a0 + VALS[i] / tot * Math.PI * 2, R = 64, r = 38, big = a1 - a0 > Math.PI ? 1 : 0;
      var P = function (ang, rad) { return (70 + rad * Math.cos(ang)).toFixed(2) + ' ' + (70 + rad * Math.sin(ang)).toFixed(2); };
      s += '<path d="M' + P(a0, R) + ' A' + R + ' ' + R + ' 0 ' + big + ' 1 ' + P(a1, R) + ' L' + P(a1, r) + ' A' + r + ' ' + r + ' 0 ' + big + ' 0 ' + P(a0, r) + 'Z" fill="' + CAT[ci] + '"' + (gap ? ' stroke="#2A2A2A" stroke-width="2"' : '') + '/>';
      a0 = a1;
    });
    return s + '</svg>';
  }
  function stacked(order, gap) {
    var rows = [[40, 25, 15, 12, 8], [30, 30, 20, 10, 10], [22, 28, 24, 16, 10]], s = '<svg viewBox="0 0 220 110" class="pr-empilhada" role="img" aria-label="Barras empilhadas de exemplo">';
    rows.forEach(function (r, j) {
      var x = 0;
      order.forEach(function (ci, i) { var w = r[i] * 2.2; s += '<rect x="' + x + '" y="' + (j * 36 + 4) + '" width="' + Math.max(0, w - (gap ? 2 : 0)) + '" height="26" fill="' + CAT[ci] + '"/>'; x += w; });
    });
    return s + '</svg>';
  }
  function charts() {
    var box = $('#pr-graficos'); if (!box) return;
    var numeric = [0, 1, 2, 3, 4], rec = [0, 1, 6, 4, 2];
    function legend(order) { return '<ul class="pr-legenda">' + order.map(function (ci, i) { return '<li><i style="background:' + CAT[ci] + '"></i>Série ' + (ci + 1) + ' <b>' + VALS[i] + '%</b></li>'; }).join('') + '</ul>'; }
    box.innerHTML =
      '<div class="pr-par"><div class="pr-lado"><span class="pr-selo pr-selo-atual">2.0 atual</span><strong>Ordem 1, 2, 3, 4, 5, sem separador</strong><div class="pr-graf" data-pr-cvd>' + donut(numeric, false) + stacked(numeric, false) + '</div>' + legend(numeric) + '<small class="pr-nota">Menor distância entre vizinhas: 3,7 (tritanopia, séries 4 e 5)</small></div>' +
      '<div class="pr-lado"><span class="pr-selo">Proposta</span><strong>Ordem 1, 2, 7, 5, 3, separador de 2 px</strong><div class="pr-graf" data-pr-cvd>' + donut(rec, true) + stacked(rec, true) + '</div>' + legend(rec) + '<small class="pr-nota">Menor distância entre vizinhas: 22,0 nos quatro tipos de visão</small></div></div>';
    var sel = $('#pr-cvd');
    sel.addEventListener('change', function () { $$('[data-pr-cvd]').forEach(function (g) { g.style.filter = sel.value ? 'url(#pr-f-' + sel.value + ')' : ''; }); });
  }

  /* 8. Densidade: tabela densa atual × proposta. */
  function density() {
    var box = $('#pr-densidade'); if (!box) return;
    var rows = [['srv-app-01', '41 °C', '62%', 'há 2 min'], ['srv-app-02', '39 °C', '48%', 'há 2 min'], ['srv-db-01', '52 °C', '81%', 'há 5 min'], ['nobreak-1', '—', '34%', 'há 1 h']];
    function table(p) {
      return '<table class="pr-tabela ' + (p ? 'pr-tab-proposta' : 'pr-tab-atual') + '"><thead><tr><th>Máquina</th><th class="n">Temp.</th><th class="n">CPU</th><th>Leitura</th></tr></thead><tbody>' + rows.map(function (r) { return '<tr><td>' + r[0] + '</td><td class="n">' + r[1] + '</td><td class="n">' + r[2] + '</td><td class="meta">' + r[3] + '</td></tr>'; }).join('') + '</tbody></table>' +
        '<p class="pr-par-texto ' + (p ? 'pr-txt-proposta' : 'pr-txt-atual') + '">Leituras a cada 5 minutos. O nobreak só envia o estado da bateria; a temperatura não está disponível neste modelo.</p><p class="pr-par-texto ' + (p ? 'pr-txt-proposta' : 'pr-txt-atual') + '">Toque numa máquina para ver o histórico das últimas 24 horas.</p>';
    }
    box.innerHTML = '<div class="pr-par"><div class="pr-lado pr-dens"><span class="pr-selo pr-selo-atual">2.0 atual</span><strong>Cabeçalho 12 px, metadado terciário, parágrafo 14/20</strong>' + table(false) + '</div><div class="pr-lado pr-dens"><span class="pr-selo">Proposta</span><strong>Cabeçalho 14 px, metadado secundário, parágrafo 14/21 com 1 em entre parágrafos</strong>' + table(true) + '</div></div>';
    $('#pr-dens-sel').addEventListener('click', function (e) { var b = e.target.closest('[data-pr-d]'); if (!b) return; box.setAttribute('data-pr-d', b.getAttribute('data-pr-d')); $$('[data-pr-d]', this).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); });
  }


  /* 4 e 9. Sobreposições: modal sobre scrim e flutuantes sem scrim, com as cores de cada coluna. */
  function overlays() {
    $$('.pr-sob').forEach(function (el) {
      var high = el.hasAttribute('data-pr-snack-alta');
      el.innerHTML =
        '<div class="pr-mock"><div class="pr-mcard"><b>Gastos de dezembro</b><span>R$ 1.120</span></div><div class="pr-mcard"><b>Mercado</b><span>R$ 640</span></div><span class="pr-mbotao">Novo lançamento</span>' +
        '<div class="pr-scrim"></div><div class="pr-dialogo"><b>Excluir lançamento?</b><span>O lançamento de R$ 42,90 some do mês.</span><div class="pr-dacoes"><span>Cancelar</span><span class="pr-dperigo">Excluir</span></div></div></div>' +
        '<div class="pr-mock"><div class="pr-mcard pr-mcard-menu"><b>Transporte</b><span>R$ 210</span><div class="pr-menu-flut"><span>Editar</span><span>Duplicar</span><span>Mover</span></div></div><div class="pr-mcard"><b>Mercado</b><span>R$ 640</span></div><div class="pr-mcard"><b>Farmácia</b><span>R$ 95</span></div>' +
        '<div class="pr-snack' + (high ? ' pr-snack-alta' : '') + '">Lançamento salvo. <b>Desfazer</b></div></div>';
    });
  }

  function init() { buttons(); charts(); density(); overlays(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
