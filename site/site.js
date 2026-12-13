/* Site de amostra do Open Design: controles do topo, conteúdo gerado (cores, tipos, matrizes de estados) e os celulares.
   Identificadores em inglês; textos da página em português. */
(function () {
  'use strict';
  var root = document.documentElement;
  var STORE = 'od-amostra';
  var state = {};
  try { state = JSON.parse(localStorage.getItem(STORE) || '{}') || {}; } catch (e) { state = {}; }
  function save() { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) {} }
  function $(s, el) { return (el || document).querySelector(s); }
  function $$(s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); }
  function isV2() { return root.getAttribute('data-od-versao') === '2.0'; }
  var embedded = root.hasAttribute('data-embutido');

  /* ---------- Famílias ---------- */
  var CURRENT = [['laranja', 'Laranja'], ['teal', 'Teal'], ['roxo', 'Roxo'], ['indigo', 'Índigo'], ['malva', 'Malva'], ['lima', 'Lima'], ['fucsia', 'Fúcsia'], ['oliva', 'Oliva'], ['bronze', 'Bronze'], ['grafite', 'Grafite']];
  var V2 = [['orange', 'Laranja'], ['teal', 'Verde-petróleo'], ['violet', 'Violeta'], ['plum', 'Ameixa'], ['emerald', 'Esmeralda'], ['fern', 'Samambaia'], ['copper', 'Cobre'], ['gold', 'Dourado'], ['steel', 'Aço'], ['graphite', 'Grafite'], ['wine', 'Vinho'], ['abyssal', 'Azul abissal']];
  var TO_V2 = { laranja: 'orange', teal: 'teal', roxo: 'violet', indigo: 'abyssal', malva: 'plum', lima: 'emerald', fucsia: 'wine', oliva: 'fern', bronze: 'copper', grafite: 'graphite' };
  var TO_CURRENT = { orange: 'laranja', teal: 'teal', violet: 'roxo', plum: 'malva', emerald: 'lima', fern: 'oliva', copper: 'bronze', gold: 'laranja', steel: 'indigo', graphite: 'grafite', wine: 'fucsia', abyssal: 'indigo' };

  /* ---------- Cor computada e contraste ---------- */
  var canvas = document.createElement('canvas'); canvas.width = canvas.height = 1;
  var ctx = canvas.getContext('2d', { willReadFrequently: true });
  var probe = document.createElement('span'); probe.style.display = 'none';
  function rgbOf(cssValue) {
    if (!probe.isConnected) document.body.appendChild(probe);
    probe.style.color = ''; probe.style.color = cssValue;
    var c = getComputedStyle(probe).color;
    /* Cores translúcidas (texto desabilitado, películas) são compostas sobre o fundo da página antes de medir. */
    probe.style.color = 'var(--fundo)'; var bg = getComputedStyle(probe).color;
    ctx.globalAlpha = 1; ctx.fillStyle = bg; ctx.fillRect(0, 0, 1, 1); ctx.fillStyle = c; ctx.fillRect(0, 0, 1, 1);
    var d = ctx.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2]];
  }
  function hex(rgb) { return '#' + rgb.map(function (v) { return ('0' + v.toString(16)).slice(-2); }).join('').toUpperCase(); }
  function lum(rgb) { var a = rgb.map(function (v) { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2]; }
  function ratio(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  function level(r) { return r >= 4.5 ? 'ok' : r >= 3 ? 'grande' : 'falha'; }
  function ratioLabel(r) { var n = r.toFixed(2).replace('.', ','); return n + ':1 ' + (r >= 4.5 ? 'AA' : r >= 3 ? 'só texto grande' : 'falha AA'); }
  function contrastTag(r, prefix) { return '<span class="am-contraste" data-nivel="' + level(r) + '">' + (prefix || '') + ratioLabel(r) + '</span>'; }

  /* ---------- Ícones ---------- */
  function icons(scope) {
    var map = window.AM_ICONES || {};
    $$('svg[data-i]', scope).forEach(function (s) {
      if (s.__done) return; s.__done = true;
      s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('fill', 'none'); s.setAttribute('stroke', 'currentColor');
      s.setAttribute('stroke-width', '2'); s.setAttribute('stroke-linecap', 'round'); s.setAttribute('stroke-linejoin', 'round');
      if (!s.hasAttribute('aria-label')) s.setAttribute('aria-hidden', 'true');
      s.innerHTML = map[s.getAttribute('data-i')] || '';
    });
  }
  function ic(name, cls) { return '<svg class="icone' + (cls ? ' ' + cls : '') + '" data-i="' + name + '"></svg>'; }

  /* ---------- Versão, família, densidade, tema ---------- */
  function anchor() {
    var best = null;
    $$('[id].am-secao, [id].am-capitulo').forEach(function (el) { var t = el.getBoundingClientRect().top; if (t <= 130 && (!best || t > best.t)) best = { el: el, t: t }; });
    return best;
  }
  function setVersion(v) {
    if (v === 'lado') { openSideBySide(); return; }
    var a = anchor();
    if (v === '2.0') {
      var cur = (window.OpenDesign && OpenDesign.preferencias().primaria) || 'laranja';
      root.setAttribute('data-od-versao', '2.0');
      root.setAttribute('data-familia', state.familia || TO_V2[cur] || 'orange');
      root.setAttribute('data-theme', 'escuro');
    } else {
      root.removeAttribute('data-od-versao'); root.removeAttribute('data-familia');
      if (window.OpenDesign) OpenDesign.definir({});
    }
    state.versao = v; save();
    refresh();
    if (a) holdAnchor(a.el, a.t);
  }
  /* Mantém a seção no mesmo lugar enquanto a página se reacomoda (fontes da outra versão chegando, imagens, gráficos). */
  function holdAnchor(el, top) {
    var until = Date.now() + 1500;
    function fix() { var d = el.getBoundingClientRect().top - top; if (Math.abs(d) > 1) window.scrollBy({ top: d, behavior: 'instant' }); if (Date.now() < until) requestAnimationFrame(fix); }
    fix();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { renderType(); fix(); });
    var stop = function () { until = 0; };
    window.addEventListener('wheel', stop, { once: true, passive: true }); window.addEventListener('touchstart', stop, { once: true, passive: true }); window.addEventListener('keydown', stop, { once: true });
  }
  function setFamily(id) {
    if (isV2()) { root.setAttribute('data-familia', id); state.familia = id; save(); }
    else if (window.OpenDesign) OpenDesign.definir({ primaria: id });
    renderColors(); markControls();
  }
  document.addEventListener('open-design:preferencias', function () { if (isV2()) root.setAttribute('data-theme', 'escuro'); });

  function fillFamilySelect() {
    var sel = $('#am-cor'); if (!sel) return;
    var list = isV2() ? V2 : CURRENT;
    var cur = isV2() ? root.getAttribute('data-familia') : root.getAttribute('data-primaria');
    sel.innerHTML = list.map(function (f) { return '<option value="' + f[0] + '"' + (f[0] === cur ? ' selected' : '') + '>' + f[1] + '' + '</option>'; }).join('');
  }
  function markControls() {
    var v = isV2() ? '2.0' : '1.3';
    $$('[data-am-versao]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-am-versao') === v ? 'true' : 'false'); });
    var dens = root.getAttribute('data-densidade');
    $$('[data-am-densidade]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-am-densidade') === dens ? 'true' : 'false'); });
    var th = root.getAttribute('data-theme');
    $$('[data-am-tema]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-am-tema') === th ? 'true' : 'false'); });
    var o = $('#am-oled'); if (o) o.checked = root.getAttribute('data-superficie') === 'oled';
    var t = $('#am-toque'); if (t) t.checked = root.getAttribute('data-od-toque') === 'afunda';
    fillFamilySelect();
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-am-versao]'); if (b) { setVersion(b.getAttribute('data-am-versao')); return; }
    b = e.target.closest('[data-am-densidade]');
    if (b) { var d = b.getAttribute('data-am-densidade'); if (window.OpenDesign) OpenDesign.definir({ densidade: d }); else root.setAttribute('data-densidade', d); markControls(); return; }
    b = e.target.closest('[data-am-tema]'); if (b) { if (window.OpenDesign) OpenDesign.definir({ tema: b.getAttribute('data-am-tema') }); refresh(); return; }
    b = e.target.closest('[data-am-familia]'); if (b) { setFamily(b.getAttribute('data-am-familia')); return; }
  });
  document.addEventListener('change', function (e) {
    if (e.target.id === 'am-cor') setFamily(e.target.value);
    if (e.target.id === 'am-oled') { if (e.target.checked) root.setAttribute('data-superficie', 'oled'); else root.removeAttribute('data-superficie'); state.oled = e.target.checked; save(); renderSurfaces(); }
    if (e.target.id === 'am-toque') { if (e.target.checked) root.setAttribute('data-od-toque', 'afunda'); else root.removeAttribute('data-od-toque'); state.toque = e.target.checked; save(); }
  });

  /* ---------- Lado a lado ---------- */
  function openSideBySide() {
    if ($('.am-lado')) return;
    var a = anchor(); var hash = a ? '#' + a.el.id : location.hash;
    var dens = root.getAttribute('data-densidade');
    var fam = isV2() ? root.getAttribute('data-familia') : TO_V2[root.getAttribute('data-primaria')] || 'orange';
    var base = location.pathname + '?embutido&densidade=' + dens + (root.getAttribute('data-superficie') === 'oled' ? '&superficie=oled' : '');
    var box = document.createElement('div'); box.className = 'am-lado';
    box.innerHTML = '<div class="am-lado-barra"><strong>Lado a lado</strong><span class="am-nota">A rolagem acompanha a seção aberta nos dois lados.</span><span class="empurra" style="flex:1"></span><button class="botao" type="button" data-am-fechar-lado>' + ic('x') + '<span>Fechar</span></button></div>' +
      '<div class="am-lado-paineis"><div><strong>1.3</strong><iframe title="Versão 1.3" src="' + base + '&versao=1.3' + hash + '"></iframe></div>' +
      '<div><strong>2.0</strong><iframe title="Versão 2.0" src="' + base + '&versao=2.0&familia=' + fam + hash + '"></iframe></div></div>';
    document.body.appendChild(box); icons(box); document.body.style.overflow = 'hidden';
    /* Sincronia por postMessage: funciona também aberto direto do arquivo (file://), onde um quadro não lê o outro. */
    var frames = $$('iframe', box), lock = 0, last = null;
    function onMsg(e) {
      var d = e.data; if (!d || d.am !== 'pos') return;
      var i = frames.findIndex(function (f) { return f.contentWindow === e.source; }); if (i < 0) return;
      last = d.pos; if (Date.now() < lock) return;
      lock = Date.now() + 120; frames[1 - i].contentWindow.postMessage({ am: 'ir', pos: d.pos }, '*');
    }
    window.addEventListener('message', onMsg);
    box.querySelector('[data-am-fechar-lado]').addEventListener('click', function () {
      window.removeEventListener('message', onMsg);
      box.remove(); document.body.style.overflow = '';
      if (last) window.__amGo(last);
      markControls();
    });
  }
  /* Dentro do lado a lado: avisa a posição ao quadro de cima e obedece ao outro lado. */
  if (root.hasAttribute('data-embutido') && window.parent !== window) {
    var quiet = 0;
    window.addEventListener('scroll', function () { if (Date.now() > quiet) window.parent.postMessage({ am: 'pos', pos: window.__amAnchor() }, '*'); }, { passive: true });
    window.addEventListener('message', function (e) { if (e.data && e.data.am === 'ir') { quiet = Date.now() + 150; window.__amGo(e.data.pos); } });
  }
  /* Posição relativa à seção visível: usada para sincronizar os dois lados. */
  window.__amAnchor = function () {
    var secs = $$('[id].am-secao, [id].am-capitulo'), y = 90;
    for (var i = secs.length - 1; i >= 0; i--) {
      var r = secs[i].getBoundingClientRect();
      if (r.top <= y) return { id: secs[i].id, f: Math.min(1, (y - r.top) / Math.max(1, r.height)) };
    }
    return { id: null, f: window.scrollY };
  };
  window.__amGo = function (pos) {
    if (!pos.id) { window.scrollTo({ top: pos.f, behavior: 'instant' }); return; }
    var el = document.getElementById(pos.id); if (!el) return;
    var r = el.getBoundingClientRect();
    window.scrollTo({ top: window.scrollY + r.top - 90 + pos.f * r.height, behavior: 'instant' });
  };

  /* ---------- Índice lateral ---------- */
  function buildIndex() {
    var nav = $('#am-indice'); if (!nav) return;
    var html = '';
    $$('.am-capitulo').forEach(function (c) {
      var h = $('h2', c); if (!h) return;
      html += '<a class="am-nivel-1' + (c.classList.contains('so-v2i') ? ' so-v2i' : '') + '" href="#' + c.id + '">' + h.textContent + '</a>';
      $$('.am-secao', c).forEach(function (s) { var h3 = $('h3', s); if (h3 && s.id) html += '<a class="am-nivel-2" href="#' + s.id + '">' + h3.firstChild.textContent.trim() + '</a>'; });
    });
    nav.innerHTML = html;
    var links = $$('a', nav);
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function () {
        var a = anchor(); if (!a) return;
        links.forEach(function (l) { l.setAttribute('aria-current', l.getAttribute('href') === '#' + a.el.id ? 'true' : 'false'); });
      }, { rootMargin: '-120px 0px -60% 0px' });
      $$('.am-secao[id], .am-capitulo[id]').forEach(function (s) { io.observe(s); });
    }
  }

  /* ---------- Fundamentos ---------- */
  function swatch(bg, fg, title, code) {
    return '<div class="am-amostra"><div style="background:' + bg + ';color:' + (fg || 'var(--texto)') + '">Aa</div><div><strong>' + title + '</strong><code>' + code + '</code></div></div>';
  }
  function renderColors() {
    var box = $('#am-familias'); if (!box) return;
    var html = '';
    if (isV2()) {
      V2.forEach(function (f) {
        var id = f[0], p = '--primitive-color-' + id;
        var act = rgbOf('var(' + p + '-action)'), white = [255, 255, 255];
        var acc = rgbOf('var(' + p + '-accent)'), cont = rgbOf('var(' + p + '-container)'), onc = rgbOf('var(' + p + '-on-container)');
        var base = rgbOf('var(--surface-base)');
        html += '<div class="am-familia">' +
          '<div class="am-familia-acao" style="background:var(' + p + '-action);color:var(' + p + '-on-action)"><strong>' + f[1] + '</strong><span>' + id + ' · ação ' + hex(act) + '</span></div>' +
          '<div class="am-familia-tons">' +
          '<div style="background:var(' + p + '-action-hover);color:#fff"><small>hover</small>' + hex(rgbOf('var(' + p + '-action-hover)')) + '</div>' +
          '<div style="background:var(' + p + '-action-pressed);color:#fff"><small>pressionado</small>' + hex(rgbOf('var(' + p + '-action-pressed)')) + '</div>' +
          '<div style="background:var(--surface-base);color:var(' + p + '-accent)"><small>acento</small>' + hex(acc) + '</div></div>' +
          '<div class="am-familia-tons" style="grid-template-columns:1fr"><div style="background:var(' + p + '-container);color:var(' + p + '-on-container)"><small>container / texto do container</small>' + hex(cont) + ' / ' + hex(onc) + '</div></div>' +
          '<div class="am-familia-rodape"><span class="am-contraste">acento sobre a base</span>' + contrastTag(ratio(acc, base)) + '</div>' +
          '</div>';
      });
    } else {
      CURRENT.forEach(function (f) {
        var k = f[0];
        var c = rgbOf('var(--' + k + ')'), on = rgbOf('var(--' + k + '-sobre)'), tx = rgbOf('var(--' + k + '-texto)'), bg = rgbOf('var(--' + k + '-fundo)');
        var surf = rgbOf('var(--fundo)');
        html += '<div class="am-familia"><div class="am-familia-acao" style="background:var(--' + k + ');color:var(--' + k + '-sobre)"><strong>' + f[1] + '</strong><span>' + k + ' · ' + hex(c) + '</span></div>' +
          '<div class="am-familia-tons"><div style="background:var(--fundo);color:var(--' + k + '-texto)"><small>-texto</small>' + hex(tx) + '</div>' +
          '<div style="background:var(--' + k + '-fundo);color:var(--texto)"><small>-fundo</small>' + hex(bg) + '</div>' +
          '<div style="background:var(--' + k + ');color:var(--' + k + '-sobre)"><small>-sobre</small>' + hex(on) + '</div></div>' +
          '<div class="am-familia-rodape">' + contrastTag(ratio(on, c), 'sobre: ') + contrastTag(ratio(tx, surf), 'texto: ') + '</div></div>';
      });
    }
    box.innerHTML = html;
    var cfg = $('#am-amostras-cfg');
    if (cfg) {
      var list = isV2() ? V2 : CURRENT, cur = isV2() ? root.getAttribute('data-familia') : root.getAttribute('data-primaria');
      cfg.innerHTML = list.map(function (f) {
        var bg = isV2() ? 'var(--primitive-color-' + f[0] + '-action)' : 'var(--' + f[0] + ')';
        var fg = isV2() ? '#fff' : 'var(--' + f[0] + '-sobre)';
        return '<button type="button" class="amostra-cor" data-am-familia="' + f[0] + '" aria-pressed="' + (f[0] === cur) + '" style="--cor:' + bg + ';--sobre:' + fg + '" aria-label="' + f[1] + '" title="' + f[1] + '">' + ic('check', 'icone-p') + '</button>';
      }).join('');
      icons(cfg);
    }
  }

  function renderSurfaces() {
    var list = isV2()
      ? [['--surface-base', 'surface.base', 'Fundo do app'], ['--surface-container', 'surface.container', 'Cartões, painéis, grupos e barras (bar e panel são apelidos)'], ['--surface-container-high', 'surface.container-high', 'Dentro de um container: trilho, chip, cabeçalho de tabela'], ['--surface-elevated', 'surface.elevated', 'Menus, diálogos, folhas, snackbar, dica']]
      : [['--superficie-codigo', 'superficie-codigo', 'Blocos técnicos'], ['--fundo', 'fundo', 'Fundo da tela'], ['--superficie', 'superficie', 'Painéis e barras'], ['--superficie-sutil', 'superficie-sutil', 'Trilhos e cabeçalhos'], ['--superficie-elevada', 'superficie-elevada', 'Menus e diálogos']];
    $('#am-escada').innerHTML = list.map(function (s) { return '<div style="background:var(' + s[0] + ')"><span><strong>' + s[1] + '</strong> <span class="am-nota">' + s[2] + '</span></span><code class="am-codigo">' + hex(rgbOf('var(' + s[0] + ')')) + '</code></div>'; }).join('');
    var base = rgbOf(isV2() ? 'var(--surface-base)' : 'var(--fundo)');
    var texts = isV2()
      ? [['--text-primary', 'text.primary', 'Texto principal'], ['--text-secondary', 'text.secondary', 'Texto de apoio'], ['--text-tertiary', 'text.tertiary', 'Metadados e placeholder'], ['--text-disabled', 'text.disabled', 'Desabilitado (38%)']]
      : [['--texto', 'texto', 'Texto principal'], ['--texto-2', 'texto-2', 'Texto de apoio'], ['--texto-3', 'texto-3', 'Metadados'], ['--texto-desabilitado', 'texto-desabilitado', 'Desabilitado']];
    $('#am-textos').innerHTML = '<h4 class="am-sub" style="margin-top:0">Texto</h4>' + texts.map(function (t) {
      var r = ratio(rgbOf('var(' + t[0] + ')'), base);
      return '<div class="am-linha" style="justify-content:space-between;padding:6px 0"><span style="color:var(' + t[0] + ');font-weight:500">' + t[2] + ' ' + '' + '</span><span class="am-codigo">' + t[1] + ' ' + hex(rgbOf('var(' + t[0] + ')')) + ' · ' + r.toFixed(1).replace('.', ',') + ':1</span></div>';
    }).join('');
    var borders = isV2()
      ? [['--border-subtle', 'border.subtle', 'Divisor'], ['--border-default', 'border.default', 'Contorno'], ['--border-control', 'border.control', 'Limite de controle'], ['--border-emphasis', 'border.emphasis', 'Hover de controle']]
      : [['--borda', 'borda', 'Divisória'], ['--borda-controle', 'borda-controle', 'Controle'], ['--borda-enfatizada', 'borda-enfatizada', 'Ênfase']];
    $('#am-bordas').innerHTML = '<h4 class="am-sub" style="margin-top:0">Bordas</h4>' + borders.map(function (b) {
      return '<div class="am-linha" style="justify-content:space-between;padding:6px 0"><span style="display:inline-block;width:120px;height:32px;border-radius:var(--raio-controle);border:var(--borda-fina) solid var(' + b[0] + ')"></span><span class="am-codigo">' + b[1] + ' ' + hex(rgbOf('var(' + b[0] + ')')) + ' · ' + ratio(rgbOf('var(' + b[0] + ')'), rgbOf('var(--superficie)')).toFixed(1).replace('.', ',') + ':1 no container</span></div>';
    }).join('') + '<p class="am-nota" style="margin:var(--e-2) 0 0">' + (isV2() ? 'Bordas de 2 px só em controles; contêineres se separam pela superfície, sem contorno (2.0.6). Divisores de 1 px, foco de 2 px. Campos, caixas e botões contornados usam border.control (3:1, WCAG 1.4.11).' : 'Largura única de 1 px.') + '</p>';
  }

  function renderPalettes() {
    var box = $('#am-paletas'); if (!box) return;
    var names = { categorical: 'Categórica (Paul Tol vibrant)', sequential: 'Sequencial (Viridis)', diverging: 'Divergente (azul → neutro → laranja/vermelho)', thermal: 'Térmica (azul frio → vermelho quente)' };
    box.innerHTML = '<p>Quatro paletas propostas, separadas da identidade. Categorias com rótulo direto ou forma além da cor.</p>' + Object.keys(names).map(function (k) {
      var n = k === 'categorical' ? 7 : 7, s = '';
      for (var i = 1; i <= n; i++) s += '<span style="background:var(--primitive-chart-' + k + '-' + i + ')">' + hex(rgbOf('var(--primitive-chart-' + k + '-' + i + ')')) + '</span>';
      return '<p class="am-sub" style="margin:var(--e-3) 0 6px">' + names[k] + '</p><div class="am-paleta">' + s + '</div>';
    }).join('');
  }

  function renderType() {
    var box = $('#am-tipos'); if (!box) return;
    var sample = 'Configurações da partida';
    var rows = isV2()
      ? ['display-lg', 'display-md', 'headline-lg', 'headline-md', 'headline-sm', 'title-lg', 'title-md', 'title-sm', 'body-lg', 'body-md', 'body-sm', 'label-lg', 'label-md', 'label-sm'].map(function (t) { return ['style="font:var(--type-' + t + ')"', t.replace('-', '.')]; })
        .concat([['style="font:600 32px/40px var(--font-family-serif)"', 'serif (editorial)'], ['style="font:400 14px/20px var(--font-family-mono)"', 'mono (código)']])
      : [['class="editorial-destaque"', 'editorial-destaque'], ['class="ui-titulo-pagina"', 'ui-titulo-pagina'], ['class="ui-titulo"', 'ui-titulo'], ['class="ui-subtitulo"', 'ui-subtitulo'], ['class="ui"', 'ui (corpo)'], ['class="ui-medio"', 'ui-medio'], ['class="ui-pequeno"', 'ui-pequeno'], ['class="leitura-destaque"', 'leitura-destaque'], ['class="leitura"', 'leitura'], ['class="editorial-leitura"', 'editorial-leitura'], ['style="font:400 14px/20px var(--font-codigo)"', 'código']];
    box.innerHTML = rows.map(function (r) { return '<div class="am-tipo"><code>' + r[1] + '</code><div ' + r[0] + ' data-am-medir>' + (/leitura/.test(r[1]) && !/editorial/.test(r[1]) ? '1.234,56' : sample) + '</div></div>'; }).join('');
    $$('[data-am-medir]', box).forEach(function (el) {
      var cs = getComputedStyle(el), code = el.previousElementSibling;
      code.textContent += ' · ' + parseFloat(cs.fontSize) + '/' + (parseFloat(cs.lineHeight) || '—') + ' · ' + cs.fontWeight;
    });
  }

  function renderGeometry() {
    var sp = isV2() ? [1, 2, 3, 4, 6, 8, 10, 12, 16].map(function (n) { return ['--space-' + n, 'space.' + n]; }) : [1, 2, 3, 4, 5, 6, 7, 8].map(function (n) { return ['--e-' + n, 'e-' + n]; });
    $('#am-espacos').innerHTML = sp.map(function (s) { return '<div class="am-espaco"><i style="width:var(' + s[0] + ')"></i>' + s[1] + ' · <span data-am-px="' + s[0] + '"></span></div>'; }).join('');
    var rd = isV2() ? [['--radius-none', 'none'], ['--radius-xs', 'xs'], ['--radius-sm', 'sm'], ['--radius-md', 'md'], ['--radius-lg', 'lg'], ['--radius-xl', 'xl'], ['--radius-full', 'full']]
      : [['--raio-tecnico', 'tecnico'], ['--raio-indicador', 'indicador'], ['--raio-controle', 'controle'], ['--raio-painel', 'painel'], ['--raio-flutuante', 'flutuante'], ['--raio-total', 'total']];
    $('#am-raios').innerHTML = rd.map(function (r) { return '<div class="am-raio" style="border-radius:var(' + r[0] + ')">' + r[1] + '<br><span data-am-px="' + r[0] + '"></span></div>'; }).join('');
    var sh = isV2() ? [['none', 'integrada', 'sem sombra'], ['var(--shadow-low)', 'shadow.low', 'cartão informativo'], ['var(--shadow-medium), var(--shadow-highlight)', 'shadow.medium', 'menu, snackbar, dica'], ['var(--shadow-high), var(--shadow-highlight)', 'shadow.high', 'diálogo, folha']]
      : [['var(--sombra-relevo)', 'sombra-relevo', 'botões'], ['var(--sombra-afundado)', 'sombra-afundado', 'campos'], ['var(--sombra-cartao)', 'sombra-cartao', 'cartões dos apps'], ['var(--sombra-menu)', 'sombra-menu', 'menus'], ['var(--sombra-dialogo)', 'sombra-dialogo', 'diálogos']];
    $('#am-sombras').innerHTML = sh.map(function (s) { return '<div class="am-sombra" style="box-shadow:' + s[0] + '"><span><strong>' + s[1] + '</strong><br>' + s[2] + '</span></div>'; }).join('');
    var sizes = isV2() ? [12, 16, 20, 24, 32, 40] : [16, 18, 24];
    $('#am-tamanhos-icone').innerHTML = sizes.map(function (n) { return '<span class="am-linha" style="gap:6px">' + ic('star').replace('class="icone"', 'class="icone" style="width:' + n + 'px;height:' + n + 'px"') + '<span class="am-nota">' + n + '</span></span>'; }).join('');
    $$('[data-am-px]').forEach(function (el) {
      probe.style.width = 'var(' + el.getAttribute('data-am-px') + ')'; if (!probe.isConnected) document.body.appendChild(probe);
      probe.style.display = 'block'; probe.style.position = 'absolute'; var w = getComputedStyle(probe).width; probe.style.display = 'none'; probe.style.width = '';
      el.textContent = w === 'auto' ? '' : Math.round(parseFloat(w)) + ' px';
    });
    icons($('#am-tamanhos-icone'));
  }
  var ICON_LIST = ['home', 'search', 'settings', 'star', 'heart', 'bell', 'user', 'users', 'calendar', 'clock', 'lock', 'eye', 'filter', 'refresh', 'plus', 'x', 'check', 'trash', 'copy', 'pencil', 'share', 'download', 'upload', 'send', 'bookmark', 'folder', 'file-text', 'camera', 'map-pin', 'mail', 'phone', 'cloud', 'sun', 'moon', 'wifi', 'battery-3', 'player-play', 'trophy', 'help', 'info-circle', 'alert-triangle', 'circle-check', 'circle-x', 'adjustments-horizontal', 'external-link', 'menu-2', 'dots', 'chevron-right', 'arrow-left', 'palette', 'grid-dots', 'puzzle', 'cards', 'world', 'math', 'abc'];
  function renderIcons() { var b = $('#am-icones'); b.innerHTML = ICON_LIST.map(function (n) { return '<div>' + ic(n) + n + '</div>'; }).join(''); icons(b); }

  /* ---------- Matrizes de estados ---------- */
  var COLS = ['Normal', 'Hover', 'Pressionado', 'Foco', 'Selecionado', 'Desativado', 'Erro', 'Carregando'];
  var NA = '<span class="am-nota">—</span>';
  function btn(cls, label, extra) { return '<button type="button" class="botao ' + cls + '"' + (extra || '') + '>' + label + '</button>'; }
  function navItem(cls, extra) { return '<a href="#navegacao" class="nav-item ' + (cls || '') + '"' + (extra || '') + ' style="width:150px">' + ic('server') + '<span class="nav-rotulo">Servidores</span></a>'; }
  function tab(cls, extra) { return '<div class="abas" style="border:0"><button type="button" role="tab" class="aba ' + (cls || '') + '" aria-selected="false"' + (extra || '') + '>Métricas</button></div>'; }
  function bottomItem(extra) { return '<div class="nav-inferior" style="width:96px;min-height:0;border:0;background:none;padding:0"><a href="#navegacao"' + (extra || '') + '><span class="marca-icone">' + ic('home') + '</span>Início</a></div>'; }
  function menuItem(cls, extra) { return '<div class="menu" style="position:static;width:170px;box-shadow:none"><button type="button" class="menu-item ' + (cls || '') + '"' + (extra || '') + '>' + ic('copy') + 'Duplicar</button></div>'; }
  function catCard(cls, extra, square) {
    return '<button type="button" class="cartao-atalho ' + (square ? 'cartao-atalho-quadro ' : '') + (cls || '') + '" data-categoria="roxo" style="--cor-categoria:var(--roxo);width:' + (square ? 170 : 110) + 'px"' + (extra || '') + '>' +
      (square ? '<span class="quadro-icone">' + ic('puzzle') + '</span>' : '<span class="cartao-atalho-icone">' + ic('puzzle') + '</span>') + '<span class="cartao-atalho-nome">Lógica</span></button>';
  }
  function optCard(cls, extra) { return '<button type="button" class="cartao-opcao ' + (cls || '') + '" aria-pressed="false"' + (extra || '') + ' style="width:170px"><strong>Dois jogadores</strong><small>No mesmo aparelho</small></button>'; }
  function cfgRow(cls, extra, tail) { return '<div class="lista-config" style="width:230px"><button type="button" class="linha-config ' + (cls || '') + '"' + (extra || '') + '>' + ic('volume') + '<span class="linha-texto"><span class="linha-titulo">Sons</span></span>' + (tail || ic('chevron-right', 'linha-seta')) + '</button></div>'; }
  var MATRICES = {
    botoes: [
      ['Primário', function (s) { return ({ normal: btn('botao-primario', 'Salvar'), hover: btn('botao-primario f-hover', 'Salvar'), press: btn('botao-primario f-press', 'Salvar'), foco: btn('botao-primario f-foco', 'Salvar'), sel: NA, des: btn('botao-primario', 'Salvar', ' disabled'), erro: NA, load: btn('botao-primario', '<span>Salvar</span>', ' aria-busy="true"') })[s]; }],
      ['Secundário', function (s) { return ({ normal: btn('', 'Cancelar'), hover: btn('f-hover', 'Cancelar'), press: btn('f-press', 'Cancelar'), foco: btn('f-foco', 'Cancelar'), sel: NA, des: btn('', 'Cancelar', ' disabled'), erro: NA, load: btn('', '<span>Cancelar</span>', ' aria-busy="true"') })[s]; }],
      ['Contornado', function (s) { return ({ normal: btn('botao-contornado', 'Filtrar'), hover: btn('botao-contornado f-hover', 'Filtrar'), press: btn('botao-contornado f-press', 'Filtrar'), foco: btn('botao-contornado f-foco', 'Filtrar'), sel: NA, des: btn('botao-contornado', 'Filtrar', ' disabled'), erro: NA, load: NA })[s]; }],
      ['Terciário', function (s) { return ({ normal: btn('botao-terciario', 'Ver mais'), hover: btn('botao-terciario f-hover', 'Ver mais'), press: btn('botao-terciario f-press', 'Ver mais'), foco: btn('botao-terciario f-foco', 'Ver mais'), sel: NA, des: btn('botao-terciario', 'Ver mais', ' disabled'), erro: NA, load: NA })[s]; }],
      ['Destrutivo', function (s) { return ({ normal: btn('botao-destrutivo', 'Excluir'), hover: btn('botao-destrutivo f-hover', 'Excluir'), press: btn('botao-destrutivo f-press', 'Excluir'), foco: btn('botao-destrutivo f-foco', 'Excluir'), sel: NA, des: btn('botao-destrutivo', 'Excluir', ' disabled'), erro: btn('botao-destrutivo botao-forte', 'Excluir tudo'), load: NA })[s]; }],
      ['Ícone', function (s) { var i = ic('star'); return ({ normal: btn('botao-icone', i, ' aria-label="Favorito"'), hover: btn('botao-icone f-hover', i, ' aria-label="Favorito"'), press: btn('botao-icone f-press', i, ' aria-label="Favorito"'), foco: btn('botao-icone f-foco', i, ' aria-label="Favorito"'), sel: btn('botao-icone', ic('star'), ' aria-label="Favorito" aria-pressed="true" style="--b-texto:var(--primaria-texto)"'), des: btn('botao-icone', i, ' aria-label="Favorito" disabled'), erro: NA, load: NA })[s]; }],
      ['Seta (sem preenchimento)', function (s) { var i = ic('chevron-left'), x = ' aria-label="Anterior"'; return ({ normal: btn('botao-terciario botao-icone', i, x), hover: btn('botao-terciario botao-icone f-hover', i, x), press: btn('botao-terciario botao-icone f-press', i, x), foco: btn('botao-terciario botao-icone f-foco', i, x), sel: btn('botao-terciario botao-icone', ic('star'), ' aria-label="Favorito" aria-pressed="true"'), des: btn('botao-terciario botao-icone', i, x + ' disabled'), erro: NA, load: NA })[s]; }],
      ['Flutuante', function (s) { var f = function (c) { return '<button type="button" class="fab ' + c + '" aria-label="Adicionar">' + ic('plus') + '</button>'; }; return ({ normal: f(''), hover: f('f-hover'), press: f('f-press'), foco: f('f-foco'), sel: NA, des: NA, erro: NA, load: NA })[s]; }]
    ],
    campos: [
      ['Entrada', function (s) { var e = function (c, x) { return '<input class="entrada ' + c + '" placeholder="Nome"' + (x || '') + ' aria-label="Nome" style="width:150px">'; }; return ({ normal: e(''), hover: e('f-hover'), press: NA, foco: e('f-foco', ' value="srv-app"'), sel: e('', ' value="10.0.0.12" readonly title="Somente leitura"'), des: e('', ' disabled value="srv-app"'), erro: '<span class="campo" data-estado="erro">' + e('', ' value="andre@" aria-invalid="true"') + '</span>', load: '<div class="busca" style="width:150px">' + ic('search') + '<input class="entrada" value="sudo" aria-label="Busca"><span class="roda" style="position:absolute;right:10px;top:50%;margin-top:-8px;width:16px;height:16px"></span></div>' })[s]; }],
      ['Seleção', function (s) { var e = function (c, x) { return '<select class="selecao ' + c + '"' + (x || '') + ' aria-label="Categoria" style="width:150px"><option>Mercado</option></select>'; }; return ({ normal: e(''), hover: e('f-hover'), press: NA, foco: e('f-foco'), sel: NA, des: e('', ' disabled'), erro: '<span class="campo" data-estado="erro">' + e('', ' aria-invalid="true"') + '</span>', load: NA })[s]; }],
      ['Área de texto', function (s) { var e = function (c, x) { return '<textarea class="area-texto ' + c + '" rows="2"' + (x || '') + ' aria-label="Observações" style="width:150px;min-height:0">Compras</textarea>'; }; return ({ normal: e(''), hover: e('f-hover'), press: NA, foco: e('f-foco'), sel: e('', ' readonly'), des: e('', ' disabled'), erro: '<span class="campo" data-estado="erro">' + e('', ' aria-invalid="true"') + '</span>', load: NA })[s]; }]
    ],
    selecao: [
      ['Caixa', function (s) { var e = function (x, c) { return '<label class="escolha"><input type="checkbox" class="' + (c || '') + '"' + (x || '') + '>Sons</label>'; }; return ({ normal: e(''), hover: e('', 'f-hover'), press: NA, foco: e('', 'f-foco'), sel: e(' checked'), des: e(' disabled'), erro: e(' data-am-indet') + '<span class="am-nota">indeterminada</span>', load: NA })[s]; }],
      ['Opção', function (s) { var e = function (x, c) { return '<label class="escolha"><input type="radio" name="am-r-' + s + '" class="' + (c || '') + '"' + (x || '') + '>Fácil</label>'; }; return ({ normal: e(''), hover: e('', 'f-hover'), press: NA, foco: e('', 'f-foco'), sel: e(' checked'), des: e(' disabled'), erro: NA, load: NA })[s]; }],
      ['Interruptor', function (s) { var e = function (x, c) { return '<input type="checkbox" role="switch" class="interruptor ' + (c || '') + '" aria-label="Vibração"' + (x || '') + '>'; }; return ({ normal: e(''), hover: NA, press: NA, foco: e('', 'f-foco'), sel: e(' checked'), des: e(' disabled'), erro: NA, load: NA })[s]; }],
      ['Chip', function (s) { var e = function (x, c) { return '<button type="button" class="chip ' + (c || '') + '" aria-pressed="false"' + (x || '') + '>Para 2</button>'; }; return ({ normal: e(''), hover: e('', 'f-hover'), press: e('', 'f-press'), foco: e('', 'f-foco'), sel: e(' aria-pressed="true"').replace('aria-pressed="false" aria-pressed="true"', 'aria-pressed="true"'), des: e(' disabled'), erro: NA, load: NA })[s]; }],
      ['Segmentado', function (s) { var e = function (i) { return '<div class="segmentado"><button type="button"' + (i ? ' aria-pressed="true"' : '') + '>Médio</button><button type="button">Difícil</button></div>'; }; return ({ normal: e(false), hover: NA, press: NA, foco: NA, sel: e(true), des: '<div class="segmentado"><button type="button" disabled>Médio</button><button type="button" disabled>Difícil</button></div>', erro: NA, load: NA })[s]; }]
    ],
    navegacao: [
      ['Item lateral', function (s) { return ({ normal: navItem(), hover: navItem('f-hover'), press: navItem('f-press'), foco: navItem('f-foco'), sel: navItem('', ' aria-current="page"'), des: navItem('', ' aria-disabled="true" style="color:var(--texto-desabilitado);width:150px"'), erro: NA, load: NA })[s]; }],
      ['Aba', function (s) { return ({ normal: tab(), hover: tab('f-hover'), press: NA, foco: tab('f-foco'), sel: tab('', ' aria-selected="true"').replace('aria-selected="false" aria-selected="true"', 'aria-selected="true"'), des: tab('', ' aria-disabled="true"'), erro: NA, load: NA })[s]; }],
      ['Item de menu', function (s) { return ({ normal: menuItem(), hover: menuItem('f-hover'), press: NA, foco: menuItem('f-foco'), sel: menuItem('', ' style="background:var(--primaria-fundo)"'), des: menuItem('', ' disabled'), erro: '<div class="menu" style="position:static;width:170px;box-shadow:none"><button type="button" class="menu-item menu-item-perigo">' + ic('trash') + 'Excluir</button></div>', load: NA })[s]; }],
      ['Barra inferior', function (s) { return ({ normal: bottomItem(), hover: NA, press: NA, foco: bottomItem(' class="f-foco"'), sel: bottomItem(' aria-current="page"'), des: NA, erro: NA, load: NA })[s]; }]
    ],
    cartoes: [
      ['Categoria suave', function (s) { return ({ normal: catCard(), hover: catCard('f-hover'), press: catCard('f-press'), foco: catCard('f-foco'), sel: NA, des: catCard('', ' aria-disabled="true"'), erro: NA, load: NA })[s]; }],
      ['Categoria quadro', function (s) { return ({ normal: catCard('', '', true), hover: catCard('f-hover', '', true), press: catCard('f-press', '', true), foco: catCard('f-foco', '', true), sel: NA, des: catCard('', ' aria-disabled="true"', true), erro: NA, load: NA })[s]; }],
      ['Seleção', function (s) { return ({ normal: optCard(), hover: optCard('f-hover'), press: NA, foco: optCard('f-foco'), sel: optCard('', ' aria-pressed="true"').replace('aria-pressed="false" aria-pressed="true"', 'aria-pressed="true"'), des: optCard('', ' disabled'), erro: NA, load: '<div class="painel" style="width:170px"><span class="esqueleto esqueleto-texto" style="width:70%"></span><span class="esqueleto esqueleto-texto" style="width:45%;margin-top:6px"></span></div>' })[s]; }]
    ],
    listas: [
      ['Linha de configuração', function (s) { return ({ normal: cfgRow(), hover: cfgRow('f-hover'), press: cfgRow('f-press'), foco: cfgRow('f-foco'), sel: cfgRow('', ' aria-selected="true"', ic('check')), des: cfgRow('', ' aria-disabled="true"'), erro: '<div class="lista-config" style="width:230px"><button type="button" class="linha-config linha-config-perigo">' + ic('trash') + '<span class="linha-texto"><span class="linha-titulo">Apagar tudo</span></span></button></div>', load: cfgRow('', '', '<span class="roda"></span>') })[s]; }]
    ]
  };
  var KEYS = ['normal', 'hover', 'press', 'foco', 'sel', 'des', 'erro', 'load'];
  function renderMatrices() {
    $$('[data-am-matriz]').forEach(function (box) {
      var rows = MATRICES[box.getAttribute('data-am-matriz')]; if (!rows) return;
      var html = '<span></span>' + COLS.map(function (c) { return '<span class="am-cab">' + c + '</span>'; }).join('');
      rows.forEach(function (r) { html += '<span class="am-rot">' + r[0] + '</span>' + KEYS.map(function (k) { return '<div class="am-cel">' + r[1](k) + '</div>'; }).join(''); });
      box.innerHTML = html; icons(box);
    });
    $$('[data-am-indet]').forEach(function (i) { i.indeterminate = true; });
  }

  /* ---------- Categorias ---------- */
  var CATS = [['roxo', 'puzzle', 'Lógica', 'Sudoku, Campo Minado, Rainhas'], ['indigo', 'math', 'Números', '2048, Sudoku Killer'], ['teal', 'abc', 'Palavras', 'Termo, Forca, Caça-palavras'], ['fucsia', 'brain', 'Memória', 'Pares, Sequência'], ['lima', 'world', 'Geografia', 'Bandeiras, Capitais'], ['bronze', 'cards', 'Cartas', 'Paciência, Truco']];
  function renderCategories() {
    var a = $('#am-cats-suave'), b = $('#am-cats-quadro');
    if (a) a.innerHTML = CATS.map(function (c) { return '<li><button class="cartao-atalho" type="button" data-categoria="' + c[0] + '" style="--cor-categoria:var(--' + c[0] + ')"><span class="cartao-atalho-icone">' + ic(c[1]) + '</span><span class="cartao-atalho-nome">' + c[2] + '</span></button></li>'; }).join('');
    if (b) b.innerHTML = CATS.slice(0, 4).map(function (c) { return '<li><button class="cartao-atalho cartao-atalho-quadro" type="button" data-categoria="' + c[0] + '" style="--cor-categoria:var(--' + c[0] + ')"><span class="quadro-icone">' + ic(c[1]) + '</span><span class="cartao-atalho-nome">' + c[2] + '</span><span class="cartao-atalho-descricao">' + c[3] + '</span></button></li>'; }).join('');
    icons(a); icons(b);
  }

  /* ---------- Gráficos (SVG com cores por variável: trocam com a versão sem redesenhar) ---------- */
  function barChart(svg, w, h) {
    var data = [['Mercado', 1120], ['Moradia', 1450], ['Transporte', 380], ['Lazer', 290], ['Saúde', 210]];
    var max = 1600, left = 8, bottom = h - 24, bw = (w - left * 2) / data.length;
    var s = '';
    [0, 0.5, 1].forEach(function (g) { var y = bottom - g * (bottom - 12); s += '<line x1="' + left + '" x2="' + (w - left) + '" y1="' + y + '" y2="' + y + '" stroke="var(--borda)" stroke-width="1"/>'; });
    data.forEach(function (d, i) {
      var bh = d[1] / max * (bottom - 12), x = left + i * bw + bw * 0.18;
      s += '<rect x="' + x + '" y="' + (bottom - bh) + '" width="' + bw * 0.64 + '" height="' + bh + '" rx="3" fill="var(--am-serie-' + (i + 1) + ')"/>';
      s += '<text x="' + (x + bw * 0.32) + '" y="' + (h - 8) + '" text-anchor="middle">' + d[0] + '</text>';
      s += '<text x="' + (x + bw * 0.32) + '" y="' + (bottom - bh - 5) + '" text-anchor="middle">' + d[1].toLocaleString('pt-BR') + '</text>';
    });
    svg.innerHTML = s;
  }
  function lineChart(svg, w, h) {
    var series = [[22, 25, 31, 28, 45, 62, 80, 87, 84, 70], [40, 42, 41, 44, 43, 45, 47, 46, 48, 47], [10, 12, 9, 15, 20, 18, 24, 22, 19, 17]];
    var bottom = h - 22, top = 10, left = 40, right = w - 8, s = '';
    [0, 50, 100].forEach(function (g) { var y = bottom - g / 100 * (bottom - top); s += '<line x1="' + left + '" x2="' + right + '" y1="' + y + '" y2="' + y + '" stroke="var(--borda)" stroke-width="1"/><text x="' + (left - 6) + '" y="' + (y + 4) + '" text-anchor="end">' + g + '%</text>'; });
    ['08:00', '10:00', '12:00', '14:00'].forEach(function (t, i) { var anchor = (isV2() && i === 3) ? 'end' : 'middle'; /* 2.0: o último rótulo alinha pelo fim e não sai do gráfico */ s += '<text x="' + (left + i * (right - left) / 3) + '" y="' + (h - 6) + '" text-anchor="' + anchor + '">' + t + '</text>'; });
    series.forEach(function (d, k) {
      var pts = d.map(function (v, i) { return (left + i * (right - left) / (d.length - 1)).toFixed(1) + ',' + (bottom - v / 100 * (bottom - top)).toFixed(1); });
      s += '<polyline points="' + pts.join(' ') + '" fill="none" stroke="var(--am-serie-' + (k + 1) + ')" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"' + (k === 2 ? ' stroke-dasharray="5 4"' : '') + '/>';
    });
    svg.innerHTML = s;
  }
  function renderCharts() {
    var b = $('#am-grafico-barras'); if (b) barChart(b, 360, 180);
    var l = $('#am-grafico-linhas'); if (l) lineChart(l, 360, 180);
    $$('[data-am-grafico="barras"]').forEach(function (s) { barChart(s, 360, 170); });
    $$('[data-am-grafico="linhas"]').forEach(function (s) { lineChart(s, 720, 180); });
    var lb = $('#am-legenda-barras'); if (lb) lb.innerHTML = ['Mercado', 'Moradia', 'Transporte', 'Lazer', 'Saúde'].map(function (n, i) { return '<span><i style="background:var(--am-serie-' + (i + 1) + ')"></i>' + n + '</span>'; }).join('');
    var ll = $('#am-legenda-linhas'); if (ll) ll.innerHTML = ['srv-app-02', 'srv-app-01', 'srv-bd-01 (tracejada)'].map(function (n, i) { return '<span><i style="background:var(--am-serie-' + (i + 1) + ')"></i>' + n + '</span>'; }).join('');
  }

  /* ---------- Tabuleiro ---------- */
  function renderBoard() {
    var b = $('#am-tabuleiro'); if (!b) return;
    var given = '1 . 3 | . 5 6 / . 5 . | 1 . 3 / 2 . 1 | . 6 . / . 6 . | 2 . 1 / 3 . 2 | . 1 . / . 1 . | 3 . 2'.replace(/[|/]/g, ' ').split(/\s+/).filter(Boolean);
    var played = { 1: '4', 6: '6', 8: '2', 13: '3', 15: '5', 21: '4', 29: '6', 31: '4' };
    var errors = { 8: 1, 21: 1, 29: 1 };
    b.innerHTML = given.map(function (v, i) {
      var cls = [], txt = v === '.' ? (played[i] || '') : v;
      if (v === '.' && played[i]) cls.push('am-j');
      if (errors[i]) cls.push('am-erro');
      if (i === 15) cls.push('am-sel');
      else if (Math.floor(i / 6) === 2 || i % 6 === 3) cls.push('am-rel');
      return '<span class="' + cls.join(' ') + '">' + txt + '</span>';
    }).join('');
  }

  /* ---------- Celulares ---------- */
  var SCREEN_NAMES = { inicio: 'Início', categoria: 'Categoria', preparo: 'Antes do jogo', partida: 'Partida', mais: 'Mais', creditos: 'Créditos', grupo: 'Grupo', ferramenta: 'Ferramenta', transacoes: 'Transações', detalhe: 'Detalhe', config: 'Ajustes', artigo: 'Artigo', salvos: 'Salvos (vazio)', adicionar: 'Adicionar parada', calculando: 'Calculando', vazio: 'Rota vazia', semrede: 'Sem internet' };
  function showScreen(app, id) {
    var screens = $$('[data-am-tela]', app), target = null;
    screens.forEach(function (s) { var on = s.getAttribute('data-am-tela') === id; s.classList.toggle('am-ativa', on); if (on) target = s; });
    if (!target) return;
    $$('[data-am-popup]', app).forEach(function (p) { p.hidden = true; });
    var nav = $('.nav-inferior', app);
    if (nav) {
      nav.hidden = target.hasAttribute('data-sem-nav');
      var links = $$('a[data-am-ir]', nav), match = links.filter(function (a) { return a.getAttribute('data-am-ir') === id; })[0];
      if (match) links.forEach(function (a) { if (a === match) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    }
    $$('.tela-conteudo', target).forEach(function (c) { c.scrollTop = 0; });
    $$('[data-am-botoes] .chip', app).forEach(function (c) { c.setAttribute('aria-pressed', c.getAttribute('data-am-ir') === id ? 'true' : 'false'); });
    state.telas = state.telas || {}; state.telas[app.getAttribute('data-am-app')] = id; save();
  }
  /* U4 e U27: ação reversível executa na hora e mostra Desfazer; com ação, 10 s e pausa com o mouse ou o foco. */
  function phoneSnack(app, text, back) {
    var host = $('.tela-app', app); if (!host) return;
    $$('.am-snack', host).forEach(function (o) { o.remove(); });
    var t = document.createElement('div');
    t.className = 'toast am-snack'; t.setAttribute('role', 'status');
    if (back) t.setAttribute('data-volta', back);
    t.innerHTML = '<svg class="icone" data-i="circle-check"></svg><span class="toast-texto">' + text + '</span><button class="botao botao-terciario" type="button" data-am-desfazer>Desfazer</button>';
    host.appendChild(t); icons(t);
    var timer, start = function () { timer = setTimeout(function () { t.remove(); }, 10000); }, stop = function () { clearTimeout(timer); };
    t.addEventListener('mouseenter', stop); t.addEventListener('mouseleave', start);
    t.addEventListener('focusin', stop); t.addEventListener('focusout', start);
    start();
  }
  function setupPhones() {
    $$('[data-am-app]').forEach(function (app) {
      var bar = $('[data-am-botoes]', app);
      bar.innerHTML = $$('[data-am-tela]', app).map(function (s) { var id = s.getAttribute('data-am-tela'); return '<button type="button" class="chip" aria-pressed="false" data-am-ir="' + id + '">' + (SCREEN_NAMES[id] || id) + '</button>'; }).join('');
      var saved = state.telas && state.telas[app.getAttribute('data-am-app')];
      showScreen(app, saved || 'inicio');
    });
  }
  document.addEventListener('click', function (e) {
    var app = e.target.closest('[data-am-app]'); if (!app) return;
    var go = e.target.closest('[data-am-ir]');
    var close = e.target.closest('[data-am-fechar-popup]');
    if (close) { var p = close.closest('[data-am-popup]'); if (p) p.hidden = true; }
    var undo = e.target.closest('[data-am-desfazer]');
    if (undo) { var sn = undo.closest('.am-snack'), back = sn && sn.getAttribute('data-volta'); if (sn) sn.remove(); if (back) showScreen(app, back); if (app.__amDesfazer) { app.__amDesfazer(); app.__amDesfazer = null; } return; }
    var snackBtn = isV2() && e.target.closest('[data-am-snack]');
    if (snackBtn) phoneSnack(app, snackBtn.getAttribute('data-am-snack'), snackBtn.getAttribute('data-am-volta'));
    if (go) { e.preventDefault(); showScreen(app, go.getAttribute('data-am-ir')); if (window.OpenDesign) OpenDesign.vibrar('toque'); return; }
    var open = e.target.closest('[data-am-resultado], [data-am-confirmar]');
    if (open) { var scr = open.closest('[data-am-tela]'), pop = scr && $('[data-am-popup]', scr); if (pop) { pop.hidden = false; icons(pop); var fc = $('[data-am-foco]', pop); if (fc) fc.focus(); } }
  });

  /* ---------- Interações genéricas da amostra ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target;
    var seg = t.closest('.segmentado button');
    if (seg && !seg.closest('.am-topo') && !seg.hasAttribute('data-od-definir') && !seg.disabled) {
      $$('button', seg.parentElement).forEach(function (b) { b.setAttribute('aria-pressed', b === seg ? 'true' : 'false'); });
    }
    var chip = t.closest('button.chip[aria-pressed]');
    if (chip && !chip.closest('[data-am-botoes]') && !chip.closest('.am-estados')) chip.setAttribute('aria-pressed', chip.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
    var opt = t.closest('.grade-opcoes .cartao-opcao');
    if (opt) $$('.cartao-opcao', opt.parentElement).forEach(function (c) { c.setAttribute('aria-pressed', c === opt ? 'true' : 'false'); });
    var fav = t.closest('.botao-favorito'); if (fav) fav.setAttribute('aria-pressed', fav.getAttribute('aria-pressed') === 'true' ? 'false' : 'true');
    var tab = t.closest('[role="tab"]:not([aria-controls])');
    if (tab && !tab.closest('.am-estados')) $$('[role="tab"]', tab.parentElement).forEach(function (x) { x.setAttribute('aria-selected', x === tab ? 'true' : 'false'); });
    var tree = t.closest('.arvore-item');
    if (tree) { var li = tree.parentElement; if (li.hasAttribute('aria-expanded')) li.setAttribute('aria-expanded', li.getAttribute('aria-expanded') === 'true' ? 'false' : 'true'); else { $$('.arvore [aria-selected]').forEach(function (x) { x.removeAttribute('aria-selected'); }); li.setAttribute('aria-selected', 'true'); } }
    var mi = t.closest('.am-mestre-item'); if (mi) $$('.am-mestre-item', mi.parentElement).forEach(function (x) { x.setAttribute('aria-selected', x === mi ? 'true' : 'false'); });
    if (t.closest('#am-toast') && window.OpenDesign) OpenDesign.toast({ texto: 'Alterações salvas.', acao: { rotulo: 'Desfazer', ao: function () {} } });
    if (t.closest('a[href="#navegacao"], a[href="#painel"], a[href="#cartoes"]') && !t.closest('.am-indice')) e.preventDefault();
  });

  /* ---------- Montagem ---------- */
  function refresh() {
    renderColors(); renderSurfaces(); renderPalettes(); renderType(); renderGeometry(); markControls();
    renderCharts(); $$('.am-snack').forEach(function (t) { t.remove(); });
  }
  function init() {
    if (state.toque) root.setAttribute('data-od-toque', 'afunda');
    if (new URLSearchParams(location.search).get('superficie') === 'oled' || state.oled) root.setAttribute('data-superficie', 'oled');
    if (isV2()) root.setAttribute('data-theme', 'escuro');
    renderIcons(); renderMatrices(); renderCategories(); renderCharts(); renderBoard(); setupPhones();
    refresh(); buildIndex(); icons(document);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { renderType(); });
    if (location.hash) { var el = document.getElementById(location.hash.slice(1)); if (el) setTimeout(function () { el.scrollIntoView({ behavior: 'instant' }); }, 50); }
  }
  /* Para site/componentes.js (exemplos da seção 22). */
  window.AM = { $: $, $$: $$, icons: icons, ic: ic, isV2: isV2, phoneSnack: phoneSnack, showScreen: showScreen };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
