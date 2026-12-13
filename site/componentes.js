/* Site de amostra: exemplos que funcionam dos componentes para apps (seção 22 da especificação, só 2.0).
   Usa os utilitários que site.js expõe em window.AM. Identificadores em inglês; textos em português. */
(function () {
  'use strict';
  var AM = window.AM; if (!AM) return;
  var $ = AM.$, $$ = AM.$$, ic = AM.ic, icons = AM.icons;
  var MONTHS = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  var DOW = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'];
  function num(v) { var n = parseFloat(String(v).replace(/\s/g, '').replace(',', '.')); return isFinite(n) ? n : NaN; }
  function fmt(n, d) { return n.toLocaleString('pt-BR', { minimumFractionDigits: 0, maximumFractionDigits: d == null ? 2 : d }); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function toast(text, undo) { if (window.OpenDesign) OpenDesign.toast(undo ? { texto: text, acao: { rotulo: 'Desfazer', ao: undo } } : { texto: text, tipo: 'sucesso' }); }
  function setError(msgEl, field, text) {
    if (!msgEl) return;
    msgEl.hidden = !text; if (text) $('span', msgEl).textContent = text;
    var campo = msgEl.closest('.campo'); if (campo) { if (text) campo.setAttribute('data-estado', 'erro'); else campo.removeAttribute('data-estado'); }
    if (field) { field.setAttribute('data-state', text ? 'error' : ''); var inp = $('input', field); if (inp) { if (text) inp.setAttribute('aria-invalid', 'true'); else inp.removeAttribute('aria-invalid'); } }
  }
  /* Segurar um botão repete o passo (400 ms para começar, depois a cada 90 ms). */
  function holdRepeat(btn, fn) {
    var t1, t2;
    function stop() { clearTimeout(t1); clearInterval(t2); }
    btn.addEventListener('pointerdown', function () { stop(); t1 = setTimeout(function () { t2 = setInterval(function () { if (btn.disabled) stop(); else fn(); }, 90); btn.__held = true; }, 400); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) { btn.addEventListener(ev, stop); });
    btn.addEventListener('click', function (e) { if (btn.__held) { btn.__held = false; e.preventDefault(); return; } fn(); });
  }

  /* ---------- 22.1.1 Número com unidade: área ---------- */
  function setupArea() {
    var box = $('#kx-area'); if (!box) return;
    var w = $('#kx-larg'), l = $('#kx-comp'), u = $('#kx-comp-u'), out = $('#kx-area-res'), err = $('#kx-area-erro');
    function calc() {
      var a = num(w.value), b = num(l.value) * parseFloat(u.value), msg = '';
      if (w.value.trim() === '' || l.value.trim() === '') msg = '';
      else if (isNaN(a) || isNaN(b)) msg = 'Use só números, com vírgula ou ponto.';
      else if (a > 50 || b > 50) msg = 'Use até 50 m (' + (u.value === '1' ? '50 m' : '5.000 cm') + ').';
      else if (a <= 0 || b <= 0) msg = 'A medida precisa ser maior que zero.';
      setError(err, l.closest('.unit-field'), msg);
      out.textContent = (!msg && !isNaN(a) && !isNaN(b) && w.value && l.value) ? fmt(a * b) + ' m²' : '—';
    }
    [w, l, u].forEach(function (x) { x.addEventListener('input', calc); });
    calc();
  }

  /* ---------- 22.1.2 Quantidade: estoque com mínimo ---------- */
  var STOCK = [{ n: 'Parafuso 6 mm', q: 120, min: 50, u: 'un' }, { n: 'Fita isolante', q: 4, min: 10, u: 'rolos' }, { n: 'Tinta branca 18 L', q: 2, min: 1, u: 'latas' }];
  function setupStock() {
    var ul = $('#kx-estoque'); if (!ul) return;
    ul.innerHTML = STOCK.map(function (it, i) {
      return '<li class="action-row"><div class="front" style="padding-left:var(--space-4)"><span class="meta"><strong>' + it.n + '</strong><small data-k="info"></small></span>' +
        '<div class="stepper stepper-compact"><button type="button" data-k="menos" aria-label="Menos um ' + it.n + '">' + ic('minus') + '</button><input data-k="q" inputmode="numeric" value="' + it.q + '" aria-label="Quantidade de ' + it.n + '"><button type="button" data-k="mais" aria-label="Mais um ' + it.n + '">' + ic('plus') + '</button></div></div></li>';
    }).join('');
    $$('.action-row', ul).forEach(function (row, i) {
      var it = STOCK[i], inp = $('[data-k="q"]', row), minus = $('[data-k="menos"]', row), info = $('[data-k="info"]', row);
      function paint() {
        inp.value = it.q; minus.disabled = it.q <= 0;
        info.className = it.q < it.min ? 'am-estoque-baixo' : '';
        info.innerHTML = it.q < it.min ? ic('alert-triangle') + ' Abaixo do mínimo (' + it.min + ' ' + it.u + ')' : it.u + ' · mínimo ' + it.min;
        var svg = $('svg', info); if (svg) { svg.style.width = '14px'; svg.style.height = '14px'; svg.style.verticalAlign = '-2px'; }
        icons(info);
      }
      holdRepeat(minus, function () { if (it.q > 0) { it.q--; paint(); } });
      holdRepeat($('[data-k="mais"]', row), function () { if (it.q < 9999) { it.q++; paint(); } });
      inp.addEventListener('change', function () { var v = Math.round(num(inp.value)); it.q = isNaN(v) ? it.q : Math.max(0, Math.min(9999, v)); paint(); });
      paint();
    });
    icons(ul);
  }

  /* ---------- 22.1.3 Data e hora: calendário ---------- */
  function setupDate() {
    var box = $('#kx-data'); if (!box) return;
    var TODAY = new Date(2026, 11, 11), MAX = new Date(2026, 11, 11 + 60);
    var input = $('#kx-data-in'), cal = $('#kx-cal'), toggle = $('.date-field > button', box), err = $('#kx-data-erro'), help = $('#kx-data-ajuda');
    var sel = new Date(2026, 11, 14), view = new Date(2026, 11, 1);
    function same(a, b) { return a && b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate(); }
    function blocked(d) { return d < TODAY || d > MAX || d.getDay() === 0; }
    function str(d) { return ('0' + d.getDate()).slice(-2) + '/' + ('0' + (d.getMonth() + 1)).slice(-2) + '/' + d.getFullYear(); }
    function render() {
      var y = view.getFullYear(), m = view.getMonth(), first = (new Date(y, m, 1).getDay() + 6) % 7, days = new Date(y, m + 1, 0).getDate();
      var canPrev = new Date(y, m, 1) > new Date(TODAY.getFullYear(), TODAY.getMonth(), 1), canNext = new Date(y, m + 1, 1) <= MAX;
      var h = '<div class="calendar-head"><button type="button" data-cal="-1" aria-label="Mês anterior"' + (canPrev ? '' : ' disabled style="visibility:hidden"') + '>' + ic('chevron-left') + '</button><strong aria-live="polite">' + MONTHS[m].charAt(0).toUpperCase() + MONTHS[m].slice(1) + ' de ' + y + '</strong><button type="button" data-cal="1" aria-label="Próximo mês"' + (canNext ? '' : ' disabled style="visibility:hidden"') + '>' + ic('chevron-right') + '</button></div><div class="calendar-grid">';
      ['S', 'T', 'Q', 'Q', 'S', 'S', 'D'].forEach(function (d, i) { h += '<span class="dow" aria-hidden="true">' + d + '</span>'; });
      for (var i = 0; i < first; i++) h += '<span></span>';
      for (var d = 1; d <= days; d++) {
        var dt = new Date(y, m, d), lab = DOW[dt.getDay()] + ', ' + d + ' de ' + MONTHS[m] + (same(dt, TODAY) ? ' (hoje)' : '') + (blocked(dt) ? (dt.getDay() === 0 && dt >= TODAY && dt <= MAX ? ', sem entrega' : ', indisponível') : '');
        h += '<button type="button" data-dia="' + d + '" aria-label="' + lab + '"' + (same(dt, TODAY) ? ' data-today' : '') + (same(dt, sel) ? ' aria-pressed="true"' : '') + (blocked(dt) ? ' disabled' : '') + '>' + d + '</button>';
      }
      h += '</div><div class="calendar-quick"><button class="chip" type="button" data-rapido="0">Hoje</button><button class="chip" type="button" data-rapido="1">Amanhã</button><button class="chip" type="button" data-rapido="seg">Próxima segunda</button></div>';
      cal.innerHTML = h; icons(cal);
    }
    function choose(d, fromInput) {
      sel = d; view = new Date(d.getFullYear(), d.getMonth(), 1);
      if (!fromInput) input.value = str(d);
      setError(err, input.closest('.date-field'), ''); help.hidden = false;
      help.textContent = DOW[d.getDay()] + ', ' + d.getDate() + ' de ' + MONTHS[d.getMonth()] + (same(d, TODAY) ? ' (hoje)' : '');
      render();
    }
    function validate() {
      var v = input.value, m = v.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);
      if (!m) { setError(err, input.closest('.date-field'), v.length >= 10 ? 'Use o formato DD/MM/AAAA.' : ''); help.hidden = v.length >= 10; return; }
      var d = +m[1], mo = +m[2] - 1, y = +m[3], dt = new Date(y, mo, d), msg = '';
      if (mo < 0 || mo > 11) msg = 'O mês vai de 01 a 12.';
      else if (dt.getMonth() !== mo) msg = MONTHS[mo].charAt(0).toUpperCase() + MONTHS[mo].slice(1) + ' de ' + y + ' tem ' + new Date(y, mo + 1, 0).getDate() + ' dias.';
      else if (dt < TODAY) msg = 'A entrega precisa ser de hoje (' + str(TODAY) + ') em diante.';
      else if (dt > MAX) msg = 'Dá para agendar até ' + str(MAX) + '.';
      else if (dt.getDay() === 0) msg = 'Domingo não tem entrega. Escolha sábado ou segunda.';
      if (msg) { setError(err, input.closest('.date-field'), msg); help.hidden = true; } else choose(dt, true);
    }
    /* Digitou só números? As barras entram sozinhas (U6). */
    input.addEventListener('input', function () {
      var dg = input.value.replace(/\D/g, '').slice(0, 8), out = dg;
      if (dg.length > 4) out = dg.slice(0, 2) + '/' + dg.slice(2, 4) + '/' + dg.slice(4); else if (dg.length > 2) out = dg.slice(0, 2) + '/' + dg.slice(2);
      if (out !== input.value) input.value = out;
      validate();
    });
    toggle.addEventListener('click', function () { var open = cal.hidden; cal.hidden = !open; toggle.setAttribute('aria-expanded', open ? 'true' : 'false'); });
    cal.addEventListener('click', function (e) {
      var nav = e.target.closest('[data-cal]'), day = e.target.closest('[data-dia]'), q = e.target.closest('[data-rapido]');
      if (nav) { view = new Date(view.getFullYear(), view.getMonth() + +nav.getAttribute('data-cal'), 1); render(); $('[data-cal="' + nav.getAttribute('data-cal') + '"]', cal).focus(); }
      if (day) { choose(new Date(view.getFullYear(), view.getMonth(), +day.getAttribute('data-dia'))); var b = $('[aria-pressed="true"]', cal); if (b) b.focus(); }
      if (q) {
        var r = q.getAttribute('data-rapido'), d = new Date(TODAY);
        if (r === 'seg') { d.setDate(d.getDate() + ((8 - d.getDay()) % 7 || 7)); } else d.setDate(d.getDate() + +r);
        if (d.getDay() === 0) d.setDate(d.getDate() + 1);
        choose(d);
      }
    });
    render();
  }

  /* ---------- 22.1.4 Foto e arquivo ---------- */
  function setupFile() {
    var box = $('#kx-foto'); if (!box) return;
    var drop = $('#kx-drop'), input = $('#kx-file'), list = $('#kx-arquivos'), cam = $('#kx-cam'), dropHTML = drop.innerHTML, seq = 0;
    function size(b) { return b > 1e6 ? fmt(b / 1e6, 1) + ' MB' : fmt(Math.max(1, Math.round(b / 1e3)), 0) + ' kB'; }
    function now() { var d = new Date(); return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
    function add(name, bytes, thumb) {
      var el = document.createElement('div'); el.className = 'file-item'; seq++;
      if (bytes > 10e6) {
        el.setAttribute('data-state', 'error');
        el.innerHTML = '<span class="thumb">' + ic('alert-triangle') + '</span><span class="meta"><strong>' + esc(name) + '</strong><small>Tem ' + size(bytes) + '; o limite é 10 MB. Escolha uma imagem menor.</small></span><button class="botao botao-terciario" type="button" data-f="trocar">Trocar</button>';
        list.prepend(el); icons(el); return;
      }
      el.innerHTML = '<span class="thumb">' + (thumb ? '<img alt="" src="' + thumb + '">' : '') + '</span><span class="meta"><strong>' + esc(name) + '</strong><small>' + size(bytes) + ' · 0%</small><progress class="progresso" value="0" max="100" aria-label="Envio de ' + esc(name) + '"></progress></span><button class="botao botao-terciario" type="button" data-f="cancelar">Cancelar</button>';
      list.prepend(el); icons(el);
      var p = 0, bar = $('progress', el), small = $('small', el);
      el.__timer = setInterval(function () {
        p = Math.min(100, p + 7 + Math.random() * 12); bar.value = p; small.textContent = size(bytes) + ' · ' + Math.round(p) + '%';
        if (p >= 100) {
          clearInterval(el.__timer); bar.remove(); small.textContent = size(bytes) + ' · adicionada às ' + now();
          var b = $('[data-f]', el); b.outerHTML = '<button class="botao botao-terciario botao-icone" type="button" data-f="remover" aria-label="Remover ' + esc(name) + '">' + ic('trash') + '</button>'; icons(el);
        }
      }, 160);
    }
    function handle(f) { if (!f) return; var ok = /^image\//.test(f.type); add(f.name, f.size, ok && f.size <= 10e6 ? URL.createObjectURL(f) : null); }
    input.addEventListener('change', function () { handle(input.files[0]); input.value = ''; });
    drop.addEventListener('dragover', function (e) { e.preventDefault(); if (drop.getAttribute('data-state') !== 'over') { drop.setAttribute('data-state', 'over'); $('strong', drop).textContent = 'Solte para adicionar'; } });
    drop.addEventListener('dragleave', function (e) { if (!drop.contains(e.relatedTarget)) { drop.removeAttribute('data-state'); $('strong', drop).textContent = 'Adicionar foto'; } });
    drop.addEventListener('drop', function (e) { e.preventDefault(); drop.removeAttribute('data-state'); $('strong', drop).textContent = 'Adicionar foto'; handle(e.dataTransfer.files[0]); });
    list.addEventListener('click', function (e) {
      var b = e.target.closest('[data-f]'); if (!b) return;
      var el = b.closest('.file-item'), k = b.getAttribute('data-f');
      if (k === 'cancelar') { clearInterval(el.__timer); el.remove(); toast('Envio cancelado.'); }
      if (k === 'trocar') { el.remove(); input.click(); }
      if (k === 'remover') { var next = el.nextSibling; el.remove(); toast('Foto removida.', function () { list.insertBefore(el, next); }); }
    });
    /* Tirar foto: visor simulado (no app, a câmera do aparelho). */
    box.addEventListener('click', function (e) {
      if (e.target.closest('#kx-cam')) {
        drop.removeAttribute('data-state');
        drop.innerHTML = '<div class="camera-view" style="width:100%;max-width:260px"><span class="hint">Enquadre a nota fiscal</span><span class="frame"></span><div class="controls"><button type="button" data-cam="x" aria-label="Fechar a câmera">' + ic('x') + '</button><button class="shutter" type="button" data-cam="foto" aria-label="Tirar foto"></button><button type="button" aria-label="Flash desligado">' + ic('bolt-off') + '</button></div></div>';
        icons(drop); $('[data-cam="foto"]', drop).focus();
      }
      var c = e.target.closest('[data-cam]'); if (!c) return;
      if (c.getAttribute('data-cam') === 'foto') add('foto-' + (1430 + seq) + '.jpg', 1.8e6 + seq * 1e5, 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4 4"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#5b6b7a"/><stop offset="1" stop-color="#c9b38f"/></linearGradient></defs><rect width="4" height="4" fill="url(#g)"/></svg>'));
      drop.innerHTML = dropHTML; icons(drop);
    });
  }

  /* ---------- 22.2.1 Filtros e ordenação ---------- */
  var ITEMS = [['Parafuso 6 mm', 'Ferragens', 120, 50], ['Bucha 8 mm', 'Ferragens', 30, 40], ['Dobradiça', 'Ferragens', 12, 6], ['Fita isolante', 'Elétrica', 4, 10], ['Tomada dupla', 'Elétrica', 18, 8], ['Disjuntor 20 A', 'Elétrica', 3, 4], ['Tinta branca 18 L', 'Pintura', 2, 1], ['Rolo de lã', 'Pintura', 6, 3]];
  function setupFilters() {
    var box = $('#kx-filtros'); if (!box) return;
    var list = $('#kx-f-lista'), count = $('#kx-f-conta'), order = $('#kx-f-ordem'), search = $('#kx-f-busca'), empty = $('#kx-f-vazio'), emptyTxt = $('#kx-f-vazio-txt');
    function norm(s) { return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); }
    function render() {
      var low = $('[data-kf="baixo"]', box).getAttribute('aria-pressed') === 'true';
      var cats = $$('[data-kf^="cat:"][aria-pressed="true"]', box).map(function (c) { return c.getAttribute('data-kf').slice(4); });
      var q = norm(search.value.trim());
      var rows = ITEMS.filter(function (it) { return (!low || it[2] < it[3]) && (!cats.length || cats.indexOf(it[1]) >= 0) && (!q || norm(it[0]).indexOf(q) >= 0); });
      var o = order.value;
      rows.sort(function (a, b) { return o === 'nome' ? a[0].localeCompare(b[0], 'pt-BR') : o === 'qtd' ? a[2] - b[2] : b[2] - a[2]; });
      count.textContent = rows.length === 1 ? '1 item' : rows.length + ' itens';
      list.hidden = !rows.length; empty.hidden = !!rows.length;
      if (!rows.length) {
        var parts = []; if (cats.length) parts.push('em ' + cats.join(' ou ')); if (low) parts.push('abaixo do mínimo'); if (q) parts.push('com "' + search.value.trim() + '"');
        emptyTxt.textContent = 'Nenhum item ' + parts.join(', ') + '. Tire um filtro ou limpe todos.';
      }
      list.innerHTML = rows.map(function (it) {
        var lowItem = it[2] < it[3];
        return '<li class="action-row"><div class="front" style="padding-left:var(--space-4)"><span class="meta"><strong>' + it[0] + '</strong><small' + (lowItem ? ' class="am-estoque-baixo"' : '') + '>' + it[1] + (lowItem ? ' · abaixo do mínimo (' + it[3] + ')' : '') + '</small></span><strong style="font:var(--type-title-md);font-variant-numeric:tabular-nums;padding-right:var(--space-3)">' + it[2] + '</strong></div></li>';
      }).join('');
    }
    box.addEventListener('click', function (e) { if (e.target.closest('[data-kf]')) setTimeout(render, 0); });
    $('#kx-f-limpar').addEventListener('click', function () { $$('[data-kf]', box).forEach(function (c) { c.setAttribute('aria-pressed', 'false'); }); search.value = ''; render(); search.focus(); });
    order.addEventListener('change', render); search.addEventListener('input', render);
    render();
  }

  /* ---------- 22.2.2 Lista com ações ---------- */
  function setupList() {
    var box = $('#kx-lista'); if (!box) return;
    var ul = $('#kx-l-ul'), bar = $('#kx-l-barra'), top = $('#kx-l-topo'), live = document.createElement('span');
    live.className = 'am-oculto'; live.setAttribute('aria-live', 'polite'); box.appendChild(live);
    var tasks = [['Comprar cimento', 'Obra Rua 7'], ['Rebocar parede', 'Sala'], ['Instalar tomadas', 'Cozinha'], ['Pintar teto', 'Quarto'], ['Limpar entulho', 'Quintal']].map(function (t, i) { return { id: i, t: t[0], s: t[1] }; });
    function rowHTML(k) {
      return '<li class="action-row" data-id="' + k.id + '"><div class="behind"><span class="left">' + ic('archive') + 'Arquivar</span><span class="right">Excluir' + ic('trash') + '</span></div>' +
        '<div class="front"><span class="check"><input type="checkbox" aria-label="Selecionar ' + k.t + '"></span><button class="handle" type="button" aria-label="Mover ' + k.t + ' (setas para cima e para baixo)">' + ic('grip-vertical') + '</button>' +
        '<span class="meta"><strong>' + k.t + '</strong><small>' + k.s + '</small></span><button class="more" type="button" aria-label="Ações de ' + k.t + '" aria-haspopup="menu" aria-expanded="false">' + ic('dots-vertical') + '</button></div></li>';
    }
    function render() {
      ul.innerHTML = tasks.map(rowHTML).join(''); icons(ul);
      $('#kx-l-total').textContent = tasks.length === 1 ? '1 tarefa' : tasks.length + ' tarefas';
      if (!tasks.length) ul.innerHTML = '<li class="vazio-simples" style="padding:var(--space-6) var(--space-4)">' + ic('list-check') + '<strong>Nenhuma tarefa</strong><span>As tarefas arquivadas ficam em Arquivo.</span></li>', icons(ul);
    }
    function idx(row) { var id = +row.getAttribute('data-id'); return tasks.findIndex(function (k) { return k.id === id; }); }
    function removeAt(i, verb) {
      var k = tasks.splice(i, 1)[0]; render();
      toast('"' + k.t + '" ' + verb + '.', function () { tasks.splice(Math.min(i, tasks.length), 0, k); render(); });
    }
    function move(i, d, focus) {
      var j = i + d; if (j < 0 || j >= tasks.length) return;
      var k = tasks.splice(i, 1)[0]; tasks.splice(j, 0, k); render();
      live.textContent = k.t + ': posição ' + (j + 1) + ' de ' + tasks.length;
      if (focus) { var r = $('[data-id="' + k.id + '"] .' + focus, ul); if (r) r.focus(); }
    }
    function closeMenu() { $$('.action-menu', ul).forEach(function (m) { var b = m.parentElement.querySelector('.more'); if (b) b.setAttribute('aria-expanded', 'false'); m.remove(); }); }
    /* Deslizar (dedo ou mouse) na linha; 40% da largura executa. */
    var sw = null;
    ul.addEventListener('pointerdown', function (e) {
      var front = e.target.closest('.front'); if (!front || e.target.closest('.handle, .more, .check, .action-menu') || ul.parentElement.querySelector('[data-selecting]')) return;
      sw = { row: front.parentElement, front: front, x: e.clientX, y: e.clientY, dx: 0, on: false, id: e.pointerId };
    });
    ul.addEventListener('pointermove', function (e) {
      if (!sw || e.pointerId !== sw.id) return;
      var dx = e.clientX - sw.x, dy = e.clientY - sw.y;
      if (!sw.on) { if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) { sw.on = true; sw.row.setAttribute('data-moving', ''); sw.front.setPointerCapture(e.pointerId); } else return; }
      sw.dx = dx; sw.front.style.transform = 'translateX(' + dx + 'px)'; sw.row.setAttribute('data-dir', dx > 0 ? 'left' : 'right');
    });
    function endSwipe() {
      if (!sw) return; var s = sw; sw = null; if (!s.on) return;
      s.row.removeAttribute('data-moving');
      var w = s.row.offsetWidth, i = idx(s.row);
      if (Math.abs(s.dx) > w * 0.4) { s.front.style.transform = 'translateX(' + (s.dx > 0 ? w : -w) + 'px)'; setTimeout(function () { removeAt(i, s.dx > 0 ? 'arquivada' : 'excluída'); }, 180); }
      else { s.front.style.transform = ''; setTimeout(function () { s.row.removeAttribute('data-dir'); }, 220); }
    }
    ul.addEventListener('pointerup', endSwipe); ul.addEventListener('pointercancel', endSwipe);
    /* Arrastar pela alça. */
    var dr = null;
    ul.addEventListener('pointerdown', function (e) {
      var h = e.target.closest('.handle'); if (!h) return;
      e.preventDefault(); h.setPointerCapture(e.pointerId);
      dr = { row: h.closest('.action-row'), id: e.pointerId, moved: false }; dr.row.setAttribute('data-dragging', '');
    });
    ul.addEventListener('pointermove', function (e) {
      if (!dr || e.pointerId !== dr.id) return;
      var rows = $$('.action-row', ul).filter(function (r) { return r !== dr.row; }), before = null;
      for (var i = 0; i < rows.length; i++) { var b = rows[i].getBoundingClientRect(); if (e.clientY < b.top + b.height / 2) { before = rows[i]; break; } }
      if (before !== dr.row.nextElementSibling) { ul.insertBefore(dr.row, before); dr.moved = true; }
    });
    function endDrag() {
      if (!dr) return; var row = dr.row, moved = dr.moved; dr = null; row.removeAttribute('data-dragging');
      if (!moved) return;
      var ids = $$('.action-row', ul).map(function (r) { return +r.getAttribute('data-id'); });
      tasks.sort(function (a, b) { return ids.indexOf(a.id) - ids.indexOf(b.id); });
      var k = tasks[ids.indexOf(+row.getAttribute('data-id'))]; live.textContent = k.t + ': posição ' + (ids.indexOf(k.id) + 1) + ' de ' + tasks.length;
    }
    ul.addEventListener('pointerup', endDrag); ul.addEventListener('pointercancel', endDrag);
    ul.addEventListener('keydown', function (e) {
      var h = e.target.closest('.handle'); if (h && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) { e.preventDefault(); move(idx(h.closest('.action-row')), e.key === 'ArrowUp' ? -1 : 1, 'handle'); }
      if (e.key === 'Escape') { var open = $('.action-menu', ul); if (open) { var b = open.parentElement.querySelector('.more'); closeMenu(); b.focus(); } }
    });
    /* Menu ⋮: a alternativa a todos os gestos (U28). */
    ul.addEventListener('click', function (e) {
      var more = e.target.closest('.more'), mi = e.target.closest('[data-acao]'), row = e.target.closest('.action-row');
      if (more) {
        var was = more.getAttribute('aria-expanded') === 'true'; closeMenu(); if (was) return;
        var i = idx(row), m = document.createElement('div'); m.className = 'menu action-menu'; m.setAttribute('role', 'menu');
        m.innerHTML = '<button class="menu-item" role="menuitem" type="button" data-acao="up"' + (i === 0 ? ' disabled' : '') + '>' + ic('arrow-up') + 'Mover para cima</button><button class="menu-item" role="menuitem" type="button" data-acao="down"' + (i === tasks.length - 1 ? ' disabled' : '') + '>' + ic('arrow-down') + 'Mover para baixo</button><button class="menu-item" role="menuitem" type="button" data-acao="arq">' + ic('archive') + 'Arquivar</button><div class="menu-separador"></div><button class="menu-item menu-item-perigo" role="menuitem" type="button" data-acao="exc">' + ic('trash') + 'Excluir</button>';
        row.appendChild(m); icons(m); more.setAttribute('aria-expanded', 'true'); $('.menu-item:not(:disabled)', m).focus(); return;
      }
      if (mi) { var a = mi.getAttribute('data-acao'), j = idx(row); closeMenu(); if (a === 'up') move(j, -1, 'more'); if (a === 'down') move(j, 1, 'more'); if (a === 'arq') removeAt(j, 'arquivada'); if (a === 'exc') removeAt(j, 'excluída'); return; }
      if (ul.hasAttribute('data-selecting') && row && !e.target.closest('input')) { var cb = $('input', row); cb.checked = !cb.checked; }
      if (ul.hasAttribute('data-selecting')) setTimeout(selCount, 0);
    });
    document.addEventListener('click', function (e) { if (!e.target.closest('#kx-l-ul .action-menu, #kx-l-ul .more')) closeMenu(); });
    /* Seleção múltipla. */
    function selCount() {
      $$('.action-row', ul).forEach(function (r) { r.setAttribute('aria-selected', $('input', r).checked ? 'true' : 'false'); });
      var n = $$('.action-row input:checked', ul).length; $('#kx-l-conta').textContent = n === 1 ? '1 selecionada' : n + ' selecionadas';
      $('#kx-l-arq').disabled = $('#kx-l-exc').disabled = !n;
    }
    function selecting(on) {
      if (on) ul.setAttribute('data-selecting', ''); else ul.removeAttribute('data-selecting');
      bar.hidden = !on; top.hidden = on; if (on) { selCount(); $('#kx-l-sair').focus(); } else { $$('.action-row', ul).forEach(function (r) { r.removeAttribute('aria-selected'); }); $('#kx-l-sel').focus(); }
    }
    $('#kx-l-sel').addEventListener('click', function () { selecting(true); });
    $('#kx-l-sair').addEventListener('click', function () { selecting(false); });
    function bulk(verb) {
      var ids = $$('.action-row', ul).filter(function (r) { return $('input', r).checked; }).map(function (r) { return +r.getAttribute('data-id'); });
      var before = tasks.slice(); tasks = tasks.filter(function (k) { return ids.indexOf(k.id) < 0; });
      selecting(false); render(); toast(ids.length + (ids.length === 1 ? ' tarefa ' + verb : ' tarefas ' + verb + 's') + '.', function () { tasks = before; render(); });
    }
    $('#kx-l-arq').addEventListener('click', function () { bulk('arquivada'); });
    $('#kx-l-exc').addEventListener('click', function () { bulk('excluída'); });
    render();
  }

  /* ---------- 22.3.1 Assistente passo a passo: orçamento de piso ---------- */
  function setupWizard() {
    var box = $('#kx-wiz'); if (!box) return;
    var MAT = [['Porcelanato 60 × 60', 1.44], ['Laminado', 2.2], ['Vinílico', 3.1]];
    var data = { nome: 'Sala', larg: '', comp: '', mat: 0, perda: 10 }, step = 0, done = false;
    var TITLES = ['Qual é o ambiente?', 'Quais são as medidas?', 'Qual piso?', 'Revise o orçamento'];
    function area() { return num(data.larg) * num(data.comp); }
    function boxes() { return Math.ceil(area() * (1 + data.perda / 100) / MAT[data.mat][1]); }
    function body() {
      if (step === 0) return '<div class="campo" style="margin:0"><label for="kw-nome">Nome do ambiente</label><input class="entrada" id="kw-nome" value="' + esc(data.nome) + '"><span class="ajuda">Ex.: Sala, Cozinha, Quarto 2</span></div>';
      if (step === 1) return '<div class="campo" style="margin:0"><label for="kw-larg">Largura</label><div class="unit-field"><input id="kw-larg" inputmode="decimal" value="' + esc(data.larg) + '"><span class="unit">m</span></div></div><div class="campo" style="margin:0"><label for="kw-comp">Comprimento</label><div class="unit-field"><input id="kw-comp" inputmode="decimal" value="' + esc(data.comp) + '"><span class="unit">m</span></div></div>';
      if (step === 2) return '<div class="grade-opcoes" role="radiogroup" aria-label="Piso">' + MAT.map(function (m, i) { return '<button class="cartao-opcao" type="button" role="radio" data-mat="' + i + '" aria-checked="' + (data.mat === i) + '" aria-pressed="' + (data.mat === i) + '"><strong>' + m[0] + '</strong><small>' + fmt(m[1]) + ' m² por caixa</small></button>'; }).join('') + '</div><div class="campo" style="margin:0"><span class="rotulo">Sobra para cortes</span><div class="segmentado" role="group" aria-label="Sobra para cortes">' + [5, 10, 15].map(function (p) { return '<button type="button" data-perda="' + p + '" aria-pressed="' + (data.perda === p) + '">' + p + '%</button>'; }).join('') + '</div><span class="ajuda">10% é o comum; 15% para piso na diagonal.</span></div>';
      return '<dl class="review-list">' + [['Ambiente', esc(data.nome), 0], ['Medidas', fmt(num(data.larg)) + ' × ' + fmt(num(data.comp)) + ' m = ' + fmt(area()) + ' m²', 1], ['Piso', MAT[data.mat][0] + ', sobra de ' + data.perda + '%', 2]].map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + r[1] + '</dd><button class="botao botao-terciario" type="button" data-editar="' + r[2] + '">Editar</button></div>'; }).join('') + '</dl><div class="result-line"><span>Comprar</span><strong>' + boxes() + ' caixas</strong></div>';
    }
    function render(errors) {
      if (done) {
        box.innerHTML = '<div class="vazio-simples" style="padding:var(--space-3) 0">' + ic('circle-check') + '<strong>Orçamento salvo</strong><span>' + boxes() + ' caixas de ' + MAT[data.mat][0].toLowerCase() + ' para ' + esc(data.nome) + '.</span><button class="botao" type="button" data-w="novo">Novo orçamento</button></div>';
        $('svg', box).style.color = 'var(--feedback-success-foreground)'; icons(box); $('[data-w="novo"]', box).focus(); return;
      }
      var steps = ''; for (var i = 0; i < 4; i++) steps += '<li' + (i < step ? ' data-done' : '') + (i === step ? ' aria-current="step"' : '') + '><span class="am-oculto">Passo ' + (i + 1) + (i < step ? ', feito' : '') + '</span></li>';
      var sum = errors && errors.length ? '<div class="error-summary" role="alert" tabindex="-1"><strong>' + (errors.length === 1 ? 'Falta 1 informação' : 'Faltam ' + errors.length + ' informações') + '</strong><ul>' + errors.map(function (er) { return '<li><a href="#' + er[0] + '">' + er[1] + '</a></li>'; }).join('') + '</ul></div>' : '';
      box.innerHTML = '<div class="wizard-head"><small>Passo ' + (step + 1) + ' de 4</small><h4 tabindex="-1">' + TITLES[step] + '</h4><ol class="wizard-steps">' + steps + '</ol></div>' + sum + '<div class="wizard-body">' + body() + '</div>' +
        '<div class="wizard-foot">' + (step ? '<button class="botao" type="button" data-w="voltar">Voltar</button>' : '<button class="botao botao-terciario" type="button" data-w="rascunho">Salvar e sair</button>') + '<button class="botao botao-primario" type="button" data-w="seguir">' + (step === 3 ? 'Salvar orçamento' : 'Continuar') + '</button></div>';
      (errors || []).forEach(function (er) {
        var inp = $('#' + er[0], box), f = inp.closest('.unit-field') || inp, c = inp.closest('.campo');
        c.setAttribute('data-estado', 'erro'); if (f.classList.contains('unit-field')) f.setAttribute('data-state', 'error'); inp.setAttribute('aria-invalid', 'true');
        c.insertAdjacentHTML('beforeend', '<span class="mensagem mensagem-erro">' + ic('alert-circle') + er[1] + '.</span>');
      });
      icons(box);
    }
    function read() {
      var n = $('#kw-nome', box), l = $('#kw-larg', box), c = $('#kw-comp', box);
      if (n) data.nome = n.value.trim(); if (l) data.larg = l.value.trim(); if (c) data.comp = c.value.trim();
    }
    function check() {
      var e = [];
      if (step === 0 && !data.nome) e.push(['kw-nome', 'Informe o nome do ambiente']);
      if (step === 1) {
        [['larg', 'kw-larg', 'a largura'], ['comp', 'kw-comp', 'o comprimento']].forEach(function (f) {
          var v = num(data[f[0]]);
          if (!data[f[0]]) e.push([f[1], 'Informe ' + f[2]]); else if (isNaN(v) || v <= 0 || v > 50) e.push([f[1], 'Use para ' + f[2] + ' um número entre 0,1 e 50']);
        });
      }
      return e;
    }
    box.addEventListener('click', function (e) {
      var w = e.target.closest('[data-w]'), ed = e.target.closest('[data-editar]'), mt = e.target.closest('[data-mat]'), pd = e.target.closest('[data-perda]'), a = e.target.closest('.error-summary a');
      if (a) { e.preventDefault(); var t = $(a.getAttribute('href'), box); if (t) t.focus(); return; }
      if (mt) { data.mat = +mt.getAttribute('data-mat'); $$('[data-mat]', box).forEach(function (b) { b.setAttribute('aria-checked', b === mt); b.setAttribute('aria-pressed', b === mt); }); }
      if (pd) data.perda = +pd.getAttribute('data-perda');
      if (ed) { read(); step = +ed.getAttribute('data-editar'); render(); $('h4', box).focus(); }
      if (!w) return;
      var k = w.getAttribute('data-w'); read();
      if (k === 'novo') { done = false; step = 0; data = { nome: '', larg: '', comp: '', mat: 0, perda: 10 }; render(); $('#kw-nome', box).focus(); return; }
      if (k === 'rascunho') { toast('Rascunho salvo. Continue de onde parou quando quiser.'); return; }
      if (k === 'voltar') { step--; render(); $('h4', box).focus(); return; }
      var errs = check(); if (errs.length) { render(errs); $('.error-summary', box).focus(); return; }
      if (step === 3) { done = true; render(); return; }
      step++; render(); $('h4', box).focus();
    });
    box.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.matches('input')) { e.preventDefault(); $('[data-w="seguir"]', box).click(); } });
    render();
  }

  /* ---------- 22.3.2 Permissão explicada ---------- */
  function setupPermission() {
    var box = $('#kx-perm'), seg = $('#kx-perm-estados'); if (!box) return;
    var V = {
      antes: '<div class="permission-ask">' + ic('map-pin') + '<h4>Usar sua localização como partida?</h4><p>O Rotas usa a localização só para marcar onde você está agora.</p><ul><li>' + ic('check') + 'Só enquanto o app está aberto.</li><li>' + ic('check') + 'Fica no aparelho; nada é enviado.</li><li>' + ic('check') + 'Sem ela, você digita o endereço de partida.</li></ul><div class="grupo-acoes"><button class="botao" type="button" data-ir="negada">Agora não</button><button class="botao botao-primario" type="button" data-ir="sistema">Continuar</button></div></div>',
      sistema: '<div class="system-dialog" role="dialog" aria-label="Pedido do sistema">' + ic('map-pin') + '<p>Permitir que o <b>Rotas</b> acesse a localização deste dispositivo?</p><button type="button" data-ir="ok">Durante o uso do app</button><button type="button" data-ir="ok">Apenas esta vez</button><button type="button" data-ir="negada">Não permitir</button><small>Janela do Android: o app não controla o texto.</small></div>',
      ok: '<div class="aviso" data-tipo="sucesso">' + ic('circle-check') + '<div><p class="aviso-titulo">Partida: sua localização</p><p>Rua XV de Novembro, 300. Toque para trocar.</p></div></div>',
      negada: '<div class="pilha"><div class="connection-banner">' + ic('map-pin-off') + '<span>Sem localização. Digite o endereço de partida.</span></div><div class="campo" style="margin:0"><label for="kp-end">Endereço de partida</label><input class="entrada" id="kp-end" placeholder="Rua, número e bairro"></div><button class="botao botao-terciario" type="button" data-ir="antes" style="justify-self:start">' + ic('current-location') + '<span>Usar minha localização</span></button></div>',
      sempre: '<div class="aviso" data-tipo="aviso">' + ic('lock') + '<div><p class="aviso-titulo">A localização está bloqueada para o Rotas</p><p>Para ativar: Configurações › Apps › Rotas › Permissões › Localização.</p><div class="grupo-acoes" style="margin-top:var(--space-3)"><button class="botao" type="button">Abrir configurações</button><button class="botao botao-terciario" type="button" data-ir="negada">Digitar endereço</button></div></div></div>'
    };
    function show(k) {
      box.innerHTML = V[k]; icons(box);
      $$('button', seg).forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-kp') === k ? 'true' : 'false'); });
      var f = $('.permission-ask .icone', box); if (f) f.style.boxSizing = 'content-box';
    }
    box.addEventListener('click', function (e) { var b = e.target.closest('[data-ir]'); if (b) { show(b.getAttribute('data-ir')); var nb = $('button', box); if (nb) nb.focus(); } });
    seg.addEventListener('click', function (e) { var b = e.target.closest('[data-kp]'); if (b) show(b.getAttribute('data-kp')); });
    show('antes');
  }

  /* ---------- 22.4 Conexão, sincronização, puxar para atualizar ---------- */
  function setupConnection() {
    var box = $('#kx-con'); if (!box) return;
    var area = $('#kx-pull'), content = $('.pull-content', area), ind = $('.pull-indicator', area), banner = $('#kx-con-banner'), sync = $('#kx-con-sync'), off = $('#kx-con-off');
    var minutes = 14 * 60 + 5, busy = false;
    function hhmm() { return Math.floor(minutes / 60) + ':' + ('0' + minutes % 60).slice(-2); }
    function setSync(st, html) { sync.setAttribute('data-state', st); sync.innerHTML = html; icons(sync); }
    function paint() {
      banner.hidden = !off.checked; $('#kx-con-hora1').textContent = hhmm();
      if (off.checked) setSync('error', ic('cloud-off') + 'Sem internet · dados de ' + hhmm()); else setSync('ok', ic('cloud-check') + 'Atualizado às <b id="kx-con-hora2">' + hhmm() + '</b>');
    }
    function refresh() {
      if (busy) return; busy = true;
      area.setAttribute('data-state', 'refreshing'); content.style.transform = 'translateY(56px)'; ind.style.transform = 'translateY(8px)';
      setSync('busy', ic('refresh') + 'Atualizando…');
      setTimeout(function () {
        busy = false; area.removeAttribute('data-state'); content.style.transform = ''; ind.style.transform = '';
        if (!off.checked) { minutes += 7; toast('Lista atualizada.'); } else toast('Sem internet. Os dados continuam os de ' + hhmm() + '.');
        paint();
      }, 1200);
    }
    var p = null;
    area.addEventListener('pointerdown', function (e) { if (busy) return; p = { y: e.clientY, id: e.pointerId, dy: 0 }; });
    area.addEventListener('pointermove', function (e) {
      if (!p || e.pointerId !== p.id) return; var dy = e.clientY - p.y; if (dy < 6 && !p.on) return;
      if (!p.on) { p.on = true; area.setPointerCapture(e.pointerId); area.setAttribute('data-moving', ''); }
      p.dy = Math.max(0, Math.min(90, dy * 0.5)); content.style.transform = 'translateY(' + p.dy + 'px)';
      ind.style.transform = 'translateY(' + (p.dy - 48) + 'px) rotate(' + p.dy * 4 + 'deg)';
    });
    function end() { if (!p) return; var s = p; p = null; area.removeAttribute('data-moving'); if (!s.on) return; if (s.dy >= 50) refresh(); else { content.style.transform = ''; ind.style.transform = ''; } }
    area.addEventListener('pointerup', end); area.addEventListener('pointercancel', end);
    $('#kx-con-atualizar').addEventListener('click', refresh);
    $('#kx-con-tentar').addEventListener('click', refresh);
    off.addEventListener('change', paint);
    paint();
  }

  /* ---------- 22.5 App Rotas ---------- */
  var DEPOT = { t: 'Depósito', s: 'Rua XV de Novembro, 300', x: 60, y: 270 };
  var STOPS = [{ id: 1, t: 'Mercado Bom Preço', s: 'Av. Brasil, 820', x: 250, y: 205 }, { id: 2, t: 'Padaria Central', s: 'Rua das Flores, 45', x: 105, y: 175 }, { id: 3, t: 'Escola Municipal', s: 'Rua Itajaí, 1200', x: 205, y: 285 }, { id: 4, t: 'Rua das Palmeiras, 120', s: 'Casa 2', x: 185, y: 95 }];
  var EXTRA = { id: 5, t: 'Farmácia Vida', s: 'Rua Sete de Setembro, 210', x: 130, y: 60 };
  function setupRoutes() {
    var app = $('[data-am-app="rotas"]'); if (!app) return;
    var order = STOPS.slice(), roundTrip = false, best = null, timer = null, base = null;
    var KM = 0.03; /* km por unidade do mapa */
    function d(a, b) { var dx = a.x - b.x, dy = a.y - b.y; return Math.sqrt(dx * dx + dy * dy) * KM * 1.25; /* 1,25: ruas não são retas */ }
    function length(seq) { var s = 0, p = DEPOT; seq.forEach(function (q) { s += d(p, q); p = q; }); if (roundTrip) s += d(p, DEPOT); return s; }
    function perms(a) { if (a.length < 2) return [a]; var r = []; a.forEach(function (x, i) { perms(a.slice(0, i).concat(a.slice(i + 1))).forEach(function (p) { r.push([x].concat(p)); }); }); return r; }
    function mapSVG() {
      var s = '<rect width="300" height="330" fill="#1b1d1f"/><path d="M0 120 C60 110 90 140 150 130 S250 100 300 115 L300 135 C250 122 210 150 150 150 S60 132 0 140Z" fill="#1a2733"/><rect x="200" y="235" width="70" height="40" rx="6" fill="#1e2b21"/><rect x="20" y="20" width="60" height="50" rx="6" fill="#1e2b21"/>';
      [40, 100, 160, 220, 280].forEach(function (x) { s += '<line x1="' + x + '" y1="0" x2="' + x + '" y2="330" stroke="#2a2e32" stroke-width="7"/>'; });
      [30, 90, 180, 240, 300].forEach(function (y) { s += '<line x1="0" y1="' + y + '" x2="300" y2="' + y + '" stroke="#2a2e32" stroke-width="7"/>'; });
      s += '<line x1="0" y1="210" x2="300" y2="190" stroke="#363b40" stroke-width="12"/><text x="8" y="203" fill="#7d8389" font-size="8" font-family="sans-serif" transform="rotate(-4 8 203)">Av. Brasil</text><text x="236" y="259" fill="#5f7a64" font-size="7" font-family="sans-serif">Praça</text>';
      return s;
    }
    function routeSVG(seq) { var pts = [DEPOT].concat(seq); if (roundTrip) pts.push(DEPOT); var p = pts.map(function (q) { return q.x + ',' + q.y; }).join(' '); return '<polyline points="' + p + '" fill="none" stroke="#000" stroke-opacity=".55" stroke-width="8" stroke-linejoin="round"/><polyline points="' + p + '" fill="none" stroke="var(--accent-primary-foreground)" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>'; }
    function km(v) { return fmt(v, 1) + ' km'; }
    function mins(v) { return Math.round(v / 24 * 60 + order.length * 3); }
    function paint() {
      var L = length(order);
      $$('[data-am-mapa]', app).forEach(function (m) {
        var svg = $('[data-am-mapa-base]', m); svg.innerHTML = mapSVG() + (m.hasAttribute('data-vazio') ? '' : routeSVG(order));
        $$('.map-marker', m).forEach(function (x) { x.remove(); });
        if (m.hasAttribute('data-vazio')) return;
        var h = '<span class="map-marker" data-kind="start" style="left:' + DEPOT.x / 3 + '%;top:' + DEPOT.y / 3.3 + '%" role="img" aria-label="Partida: ' + DEPOT.t + '"><span>' + ic('home') + '</span></span>';
        order.forEach(function (q, i) { h += '<button type="button" class="map-marker" data-kind="stop" data-stop="' + q.id + '" style="left:' + q.x / 3 + '%;top:' + q.y / 3.3 + '%" aria-pressed="false" aria-label="Parada ' + (i + 1) + ': ' + q.t + '"><span>' + (i + 1) + '</span></button>'; });
        if (!m.querySelector('.map-me')) h += '<span class="map-me" style="left:' + (DEPOT.x + 34) / 3 + '%;top:' + (DEPOT.y + 22) / 3.3 + '%"></span>';
        m.insertAdjacentHTML('beforeend', h); icons(m);
      });
      $$('[data-am-rota-resumo]', app).forEach(function (r) { r.innerHTML = '<div><strong>' + km(L) + '</strong><small>distância</small></div><div><strong>' + mins(L) + ' min</strong><small>sem trânsito</small></div><div><strong>' + order.length + '</strong><small>paradas</small></div>'; });
      var eco = $('[data-am-rota-economia]', app);
      if (base != null && base - L > 0.05) { eco.hidden = false; $('span', eco).textContent = km(base - L) + ' a menos que a ordem anterior'; } else eco.hidden = true;
      var list = $('[data-am-rota-lista]', app);
      list.innerHTML = '<li class="route-stop" data-kind="start"><span class="pin">' + ic('home') + '</span><span class="meta"><strong>' + DEPOT.t + '</strong><small>Partida · ' + DEPOT.s + '</small></span></li>' + order.map(function (q, i) {
        return '<li class="route-stop" data-id="' + q.id + '"><span class="pin">' + (i + 1) + '</span><span class="meta"><strong>' + q.t + '</strong><small>' + q.s + '</small></span><button type="button" class="handle" aria-label="Mover ' + q.t + ' (setas)">' + ic('grip-vertical') + '</button><button type="button" class="more" aria-label="Ações de ' + q.t + '" aria-expanded="false">' + ic('dots-vertical') + '</button></li>';
      }).join('');
      icons(list);
    }
    function setOrder(next, msg) {
      var prev = order.slice(), prevBase = base; base = length(prev); order = next; paint();
      if (msg) { AM.phoneSnack(app, msg, 'inicio'); app.__amDesfazer = function () { order = prev; base = prevBase; paint(); }; }
    }
    function move(i, dlt, focusCls) {
      var j = i + dlt; if (j < 0 || j >= order.length) return; var n = order.slice(), k = n.splice(i, 1)[0]; n.splice(j, 0, k); base = null; order = n; paint();
      var f = $('[data-am-rota-lista] [data-id="' + k.id + '"] .' + focusCls, app); if (f) f.focus();
    }
    function idOf(el) { var li = el.closest('[data-id]'); return li ? order.findIndex(function (q) { return q.id === +li.getAttribute('data-id'); }) : -1; }
    app.addEventListener('click', function (e) {
      var t = e.target, b = t.closest('[data-rota]');
      var mk = t.closest('.map-marker[data-stop]');
      if (mk) { var on = mk.getAttribute('aria-pressed') !== 'true'; $$('.map-marker[data-stop]', app).forEach(function (x) { x.setAttribute('aria-pressed', 'false'); }); mk.setAttribute('aria-pressed', on ? 'true' : 'false'); }
      var more = t.closest('.route-stop .more'), mi = t.closest('.route-stop [data-acao]');
      if (more) {
        var open = $('.route-stop .action-menu', app), was = open && open.parentElement === more.parentElement; if (open) open.remove(); if (was) return;
        var i = idOf(more), m = document.createElement('div'); m.className = 'menu action-menu'; m.setAttribute('role', 'menu');
        m.innerHTML = '<button class="menu-item" role="menuitem" type="button" data-acao="up"' + (i === 0 ? ' disabled' : '') + '>' + ic('arrow-up') + 'Mover para cima</button><button class="menu-item" role="menuitem" type="button" data-acao="down"' + (i === order.length - 1 ? ' disabled' : '') + '>' + ic('arrow-down') + 'Mover para baixo</button><div class="menu-separador"></div><button class="menu-item menu-item-perigo" role="menuitem" type="button" data-acao="del">' + ic('trash') + 'Remover parada</button>';
        more.parentElement.style.position = 'relative'; more.parentElement.appendChild(m); icons(m); $('.menu-item:not(:disabled)', m).focus(); return;
      }
      if (mi) { var a = mi.getAttribute('data-acao'), j = idOf(mi); mi.closest('.action-menu').remove(); if (a === 'up') move(j, -1, 'more'); if (a === 'down') move(j, 1, 'more'); if (a === 'del') { var n = order.slice(), gone = n.splice(j, 1)[0]; setOrder(n, '"' + gone.t + '" removida.'); } return; }
      if (!t.closest('.action-menu')) { var om = $('.route-stop .action-menu', app); if (om) om.remove(); }
      if (!b) return;
      var k = b.getAttribute('data-rota');
      if (k === 'otimizar') {
        var all = perms(order); best = all.reduce(function (m, p) { return length(p) < length(m) ? p : m; }, all[0]);
        AM.showScreen(app, 'calculando'); var bar = $('[data-am-rota-barra]', app), prog = $('[data-am-rota-prog]', app), n = 0;
        clearInterval(timer); timer = setInterval(function () {
          n = Math.min(all.length, n + Math.ceil(all.length / 12)); bar.value = n / all.length * 100; prog.textContent = n + ' de ' + all.length;
          if (n >= all.length) {
            clearInterval(timer); AM.showScreen(app, 'inicio');
            var saved = length(order) - length(best);
            if (saved > 0.05) setOrder(best, 'Ordem otimizada: ' + km(saved) + ' a menos.'); else AM.phoneSnack(app, 'A ordem atual já é a mais curta.');
          }
        }, 120);
      }
      if (k === 'cancelar') { clearInterval(timer); AM.showScreen(app, 'inicio'); }
      if (k === 'add') { if (!order.some(function (q) { return q.id === 5; })) { AM.showScreen(app, 'inicio'); setOrder(order.concat([EXTRA]), 'Farmácia Vida adicionada no fim.'); } else AM.showScreen(app, 'inicio'); }
    });
    app.addEventListener('change', function (e) { if (e.target.matches('[data-rota="volta"]')) { roundTrip = e.target.checked; base = null; paint(); } });
    app.addEventListener('keydown', function (e) { var h = e.target.closest('.route-stop .handle'); if (h && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) { e.preventDefault(); move(idOf(h), e.key === 'ArrowUp' ? -1 : 1, 'handle'); } if (e.key === 'Escape') { var om = $('.route-stop .action-menu', app); if (om) om.remove(); } });
    /* Arrastar pela alça. */
    var dr = null;
    app.addEventListener('pointerdown', function (e) { var h = e.target.closest('.route-stop .handle'); if (!h) return; e.preventDefault(); h.setPointerCapture(e.pointerId); dr = { li: h.closest('.route-stop'), id: e.pointerId, moved: false }; dr.li.setAttribute('data-dragging', ''); });
    app.addEventListener('pointermove', function (e) {
      if (!dr || e.pointerId !== dr.id) return; var list = dr.li.parentElement;
      var rows = $$('.route-stop[data-id]', list).filter(function (r) { return r !== dr.li; }), before = null;
      for (var i = 0; i < rows.length; i++) { var bb = rows[i].getBoundingClientRect(); if (e.clientY < bb.top + bb.height / 2) { before = rows[i]; break; } }
      if (before !== dr.li.nextElementSibling) { list.insertBefore(dr.li, before); dr.moved = true; }
    });
    function end() { if (!dr) return; var s = dr; dr = null; s.li.removeAttribute('data-dragging'); if (!s.moved) return; var ids = $$('[data-am-rota-lista] .route-stop[data-id]', app).map(function (r) { return +r.getAttribute('data-id'); }); base = null; order = ids.map(function (id) { return order.filter(function (q) { return q.id === id; })[0]; }); paint(); }
    app.addEventListener('pointerup', end); app.addEventListener('pointercancel', end);
    paint();
  }

  /* ---------- 22.6 Gráficos comuns ---------- */
  function setupCharts() {
    var box = $('#kx-graficos'); if (!box) return;
    var C = function (i) { return 'var(--primitive-chart-categorical-' + i + ')'; }, S = function (i) { return 'var(--primitive-chart-sequential-' + i + ')'; };
    function table(head, rows) { return '<details class="am-kit-tabela"><summary>Ver como tabela</summary><table class="tabela"><thead><tr>' + head.map(function (h) { return '<th>' + h + '</th>'; }).join('') + '</tr></thead><tbody>' + rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></details>'; }
    /* Linha: 2 séries, legenda com o último valor. */
    var hrs = ['08', '10', '12', '14', '16', '18', '20'], cpu = [38, 41, 47, 52, 49, 44, 40], disk = [33, 34, 36, 39, 40, 38, 36];
    var W = 300, H = 140, L = 26, B = 120, T = 10, sx = function (i) { return L + i * (W - L - 8) / (hrs.length - 1); }, sy = function (v) { return B - (v - 30) / 30 * (B - T); };
    var line = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Temperatura de CPU e disco das 8h às 20h">';
    [30, 45, 60].forEach(function (g) { line += '<line x1="' + L + '" x2="' + (W - 8) + '" y1="' + sy(g) + '" y2="' + sy(g) + '" stroke="var(--border-subtle)"/><text x="' + (L - 4) + '" y="' + (sy(g) + 3) + '" text-anchor="end">' + g + '</text>'; });
    hrs.forEach(function (h, i) { line += '<text x="' + sx(i) + '" y="' + (H - 4) + '" text-anchor="' + (i === hrs.length - 1 ? 'end' : i ? 'middle' : 'start') + '">' + h + 'h</text>'; });
    [[cpu, 1], [disk, 2]].forEach(function (s) { line += '<polyline fill="none" stroke="' + C(s[1]) + '" stroke-width="2.5" stroke-linejoin="round" points="' + s[0].map(function (v, i) { return sx(i) + ',' + sy(v); }).join(' ') + '"/><circle cx="' + sx(6) + '" cy="' + sy(s[0][6]) + '" r="3.5" fill="' + C(s[1]) + '"/>'; });
    line += '</svg>';
    /* Barras: uma série, uma cor, valor no fim da barra. */
    var cats = [['Moradia', 1450], ['Mercado', 1120], ['Transporte', 380], ['Lazer', 290], ['Saúde', 210]], bar = '<svg viewBox="0 0 300 150" role="img" aria-label="Gastos por categoria em dezembro">';
    cats.forEach(function (c, i) { var y = 6 + i * 28, w = c[1] / 1450 * 170; bar += '<text x="0" y="' + (y + 14) + '">' + c[0] + '</text><rect x="74" y="' + y + '" width="' + w + '" height="20" rx="3" fill="' + C(1) + '"/><text x="' + (80 + w) + '" y="' + (y + 14) + '" style="fill:var(--text-primary)">R$ ' + fmt(c[1], 0) + '</text>'; });
    bar += '</svg>';
    /* Rosca (10.6, 2.0.6): até 5 partes, a maior primeiro, "Outros" em cinza no fim; cores na ordem para partes encostadas
       (com "Outros", 5 partes: 2, 1, 3, 5, 7) e separador de 2 px na cor do fundo. Total no centro, valor e % na legenda. */
    var ORD5 = [2, 1, 3, 5, 7];
    var parts = [['Ferragens', 162], ['Hidráulica', 41], ['Elétrica', 25], ['Pintura', 8], ['Outros', 14]], tot = parts.reduce(function (s, p) { return s + p[1]; }, 0), a0 = -Math.PI / 2, donut = '<svg viewBox="0 0 140 140" role="img" aria-label="Estoque por setor">';
    parts.forEach(function (p, i) {
      var a1 = a0 + p[1] / tot * Math.PI * 2, R = 64, r = 40, big = a1 - a0 > Math.PI ? 1 : 0;
      var P = function (ang, rad) { return (70 + rad * Math.cos(ang)).toFixed(2) + ' ' + (70 + rad * Math.sin(ang)).toFixed(2); };
      donut += '<path d="M' + P(a0, R) + ' A' + R + ' ' + R + ' 0 ' + big + ' 1 ' + P(a1, R) + ' L' + P(a1, r) + ' A' + r + ' ' + r + ' 0 ' + big + ' 0 ' + P(a0, r) + 'Z" fill="' + C(ORD5[i]) + '" stroke="var(--surface-container)" stroke-width="2" stroke-linejoin="round"/>';
      a0 = a1;
    });
    donut += '<text x="70" y="68" text-anchor="middle" style="fill:var(--text-primary);font:600 18px var(--font-family-sans)">' + tot + '</text><text x="70" y="84" text-anchor="middle">itens</text></svg>';
    /* Barra empilhada (10.6): mesma ordem de cores e de partes em todas as barras, a maior parte primeiro, separador de 2 px. */
    var stackCats = ['Moradia', 'Mercado', 'Transporte', 'Lazer', 'Outros'], months = [['Out', [1450, 980, 360, 240, 150]], ['Nov', [1450, 1040, 410, 180, 120]], ['Dez', [1450, 1120, 380, 290, 210]]];
    var stack = '<div class="chart-stack" role="img" aria-label="Gastos de outubro a dezembro por categoria">' + months.map(function (m) { return '<span>' + m[0] + '</span><span class="bar">' + m[1].map(function (v, i) { return '<i style="--c:' + C(ORD5[i]) + ';flex:' + v + '" title="' + stackCats[i] + ': R$ ' + fmt(v, 0) + '"></i>'; }).join('') + '</span>'; }).join('') + '</div>';
    /* Mapa de calor: sequencial de 7 passos. */
    var days = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'], heat = '<div class="heatmap" style="--cols:12" role="img" aria-label="Entregas por dia da semana e hora em novembro; mais entregas nas tardes de sexta e sábado">', vals = [];
    days.forEach(function (dd, r) {
      heat += '<span>' + dd + '</span>';
      for (var c = 0; c < 12; c++) {
        var v = r === 6 ? (c > 1 && c < 6 ? 1 : 0) : Math.max(0, Math.min(6, Math.round(2 + 2.2 * Math.sin((c - 1) / 3.2) + (r >= 4 ? 1.6 : 0) + ((r * 7 + c * 3) % 5 === 0 ? -1 : 0))));
        vals.push(v); heat += '<i style="--c:' + S(v + 1) + '" title="' + dd + ' ' + (8 + c) + 'h: ' + v * 3 + ' entregas"></i>';
      }
    });
    heat += '<span></span>'; for (var c = 0; c < 12; c++) heat += '<span style="text-align:center">' + (c % 3 === 0 ? (8 + c) + 'h' : '') + '</span>';
    heat += '</div><div class="heat-scale"><span>menos</span><span class="bar">' + [1, 2, 3, 4, 5, 6, 7].map(function (i) { return '<i style="--c:' + S(i) + '"></i>'; }).join('') + '</span><span>mais</span></div>';
    box.innerHTML =
      '<div class="chart-card"><header><strong>Temperatura do servidor</strong><small>hoje, 8h às 20h · °C</small></header>' + line + '<ul class="chart-legend"><li><i style="--c:' + C(1) + '"></i>CPU <b>40 °C</b></li><li><i style="--c:' + C(2) + '"></i>Disco <b>36 °C</b></li></ul><span class="am-nota">Categórica: uma cor por série; a legenda traz o último valor.</span>' + table(['Hora', 'CPU', 'Disco'], hrs.map(function (h, i) { return [h + 'h', cpu[i] + ' °C', disk[i] + ' °C']; })) + '</div>' +
      '<div class="chart-card"><header><strong>Gastos por categoria</strong><small>dezembro · R$</small></header>' + bar + '<span class="am-nota">Uma série só: uma cor só. O valor fica na ponta da barra, sem eixo.</span>' + table(['Categoria', 'Valor'], cats.map(function (c) { return [c[0], 'R$ ' + fmt(c[1], 0)]; })) + '</div>' +
      '<div class="chart-card"><header><strong>Estoque por setor</strong><small>hoje · itens</small></header><div class="chart-split">' + donut + '<ul class="chart-legend">' + parts.map(function (p, i) { return '<li><i style="--c:' + C(ORD5[i]) + '"></i>' + p[0] + ' <b>' + p[1] + '</b> (' + Math.round(p[1] / tot * 100) + '%)</li>'; }).join('') + '</ul></div><span class="am-nota">Até 5 partes, a maior primeiro; o resto vira "Outros", em cinza e no fim. Cores na ordem para partes encostadas, com separador de 2 px.</span>' + table(['Setor', 'Itens', '%'], parts.map(function (p) { return [p[0], p[1], Math.round(p[1] / tot * 100) + '%']; })) + '</div>' +
      '<div class="chart-card"><header><strong>Gastos por categoria, mês a mês</strong><small>out a dez · R$</small></header>' + stack + '<ul class="chart-legend">' + stackCats.map(function (c, i) { return '<li><i style="--c:' + C(ORD5[i]) + '"></i>' + c + '</li>'; }).join('') + '</ul><span class="am-nota">Barra empilhada: mesma ordem de partes e de cores em todas as barras, a maior primeiro.</span>' + table(['Mês'].concat(stackCats), months.map(function (m) { return [m[0]].concat(m[1].map(function (v) { return 'R$ ' + fmt(v, 0); })); })) + '</div>' +
      '<div class="chart-card"><header><strong>Entregas por dia e hora</strong><small>novembro</small></header>' + heat + '<span class="am-nota">Sequencial: quanto mais claro, mais entregas. Passe o mouse para ver o número.</span></div>';
  }

  /* ---------- 22.3.1 Salvamento automático ---------- */
  function setupSave() {
    var box = $('#kx-salvar'); if (!box) return;
    var st = $('#kx-s-status'), txt = $('#kx-s-texto'), fail = $('#kx-s-falha'), t, d;
    function set(state, html) { st.setAttribute('data-state', state); st.innerHTML = html; icons(st); }
    function save() {
      set('busy', ic('refresh') + 'Salvando…');
      clearTimeout(t); t = setTimeout(function () {
        if (fail.checked) { set('error', ic('alert-triangle') + 'Não salvou<button class="botao botao-terciario" type="button">Tentar de novo</button>'); $('button', st).addEventListener('click', save); }
        else set('ok', ic('check') + 'Salvo');
      }, 700);
    }
    txt.addEventListener('input', function () { clearTimeout(d); d = setTimeout(save, 500); });
    fail.addEventListener('change', save);
  }

  /* ---------- 22.3.2 Backup ---------- */
  function setupBackup() {
    var box = $('#kx-backup'); if (!box) return;
    var conf = $('#kx-b-conf'), imp = $('#kx-b-imp'), impTxt = $('#kx-b-imp-txt'), kind = 'ok', idle = 'Substitui os dados deste aparelho pelos do arquivo';
    $('#kx-b-exp-btn').addEventListener('click', function () {
      var b = this; b.disabled = true; b.textContent = 'Exportando…';
      setTimeout(function () { b.disabled = false; b.textContent = 'Exportar'; $('#kx-b-exp-txt').textContent = 'Último backup: hoje · partidas-2026-12-13.json, 84 KB'; toast('Backup salvo em Downloads.'); }, 800);
    });
    $('#kx-b-imp-btn').addEventListener('click', function () {
      if (kind === 'erro') { imp.setAttribute('data-state', 'error'); impTxt.textContent = 'Esse arquivo não é um backup deste app. Nada foi alterado.'; conf.hidden = true; return; }
      imp.removeAttribute('data-state'); impTxt.textContent = 'partidas-2026-12-02.json'; conf.hidden = false; $('#kx-b-cancelar').focus();
    });
    $('#kx-b-cancelar').addEventListener('click', function () { conf.hidden = true; impTxt.textContent = idle; $('#kx-b-imp-btn').focus(); });
    $('#kx-b-substituir').addEventListener('click', function () { conf.hidden = true; impTxt.textContent = 'Importado hoje: 57 partidas'; toast('Backup importado: 57 partidas.'); $('#kx-b-imp-btn').focus(); });
    $('#kx-b-arquivo').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return; kind = b.getAttribute('data-f');
      $$('button', this).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      imp.removeAttribute('data-state'); conf.hidden = true; impTxt.textContent = idle;
    });
  }

  /* ---------- 22.3.3 Copiar e compartilhar ---------- */
  function setupShare() {
    var box = $('#kx-share'); if (!box) return;
    var text = $('#kx-sh-texto').textContent, cp = $('#kx-sh-copiar'), t;
    function copied() {
      cp.setAttribute('data-state', 'done'); cp.innerHTML = ic('check') + '<span>Copiado</span>'; icons(cp);
      clearTimeout(t); t = setTimeout(function () { cp.removeAttribute('data-state'); cp.innerHTML = ic('copy') + '<span>Copiar</span>'; icons(cp); }, 2000);
    }
    function copy() { (navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(text) : Promise.reject()).then(copied, copied); }
    cp.addEventListener('click', copy);
    $('#kx-sh-comp').addEventListener('click', function () {
      if (navigator.share) navigator.share({ text: text }).catch(function () {});
      else { copy(); toast('Este navegador não compartilha direto. O texto foi copiado.'); }
    });
  }

  /* ---------- 22.3.4 Primeira utilização ---------- */
  function setupOnboarding() {
    var box = $('#kx-onb'); if (!box) return;
    var pages = [['calculator', 'Contas sem papel', 'Placar, dinheiro e vidas de cada jogador somados na hora.'], ['device-floppy', 'Nada se perde', 'A partida fica salva sozinha, mesmo se o celular desligar.'], ['users', 'Do seu jeito', 'Nomes e cores dos jogadores para achar cada um de relance.']], i = 0;
    function draw(focus) {
      var last = i === pages.length - 1, p = pages[i];
      box.innerHTML = '<div class="onboarding" role="group" aria-roledescription="apresentação" aria-label="Primeira utilização, tela ' + (i + 1) + ' de ' + pages.length + '">' +
        '<div class="onboarding-top">' + (last ? '<span style="height:40px"></span>' : '<button class="botao botao-terciario" type="button" data-a="skip">Pular</button>') + '</div>' +
        '<div class="onboarding-page"><span class="art">' + ic(p[0]) + '</span><h4 tabindex="-1">' + p[1] + '</h4><p>' + p[2] + '</p></div>' +
        '<div class="onboarding-foot"><ol class="onboarding-dots">' + pages.map(function (_, k) { return '<li' + (k === i ? ' aria-current="step"' : '') + '><span class="am-oculto">Tela ' + (k + 1) + '</span></li>'; }).join('') + '</ol>' +
        '<span class="grupo-acoes" style="margin:0">' + (i ? '<button class="botao" type="button" data-a="back">Voltar</button>' : '') + '<button class="botao botao-primario" type="button" data-a="next">' + (last ? 'Começar' : 'Próximo') + '</button></span></div></div>';
      icons(box); if (focus) $('h4', box).focus();
    }
    box.addEventListener('click', function (e) {
      var a = e.target.closest('[data-a]'); if (!a) return; a = a.getAttribute('data-a');
      if (a === 'next' && i < pages.length - 1) { i++; draw(true); }
      else if (a === 'back') { i--; draw(true); }
      else { i = 0; toast(a === 'skip' ? 'Apresentação pulada. O app abre direto.' : 'Pronto. O app abre na tela inicial.'); draw(false); }
    });
    draw(false);
  }

  function init() { setupArea(); setupStock(); setupDate(); setupFile(); setupFilters(); setupList(); setupWizard(); setupPermission(); setupConnection(); setupRoutes(); setupCharts(); setupSave(); setupBackup(); setupShare(); setupOnboarding(); icons(document); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
