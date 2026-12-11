/* Open Design · ponte para a Brasa (brasa-compat.js)
   Carregue depois de open-design.js, só em projetos vindos da Brasa. Faz o que o brasa.js fazia e o
   open-design.js não faz: sombra do cabeçalho de site, bordas da faixa que rola para o lado, índice que
   acompanha a rolagem, e os controles antigos com data-pref, data-alternar-menu e data-restaurar-preferencias. */
(function () {
  var OD = window.OpenDesign;
  var traduz = {
    densidade: function (v) { return v === 'normal' ? 'equilibrada' : v; },
    paleta: function (v) { return { sobria: 'teal', mare: 'teal', ametista: 'roxo' }[v]; }
  };
  window.Brasa = {
    preferencias: function () { return OD ? OD.preferencias() : {}; },
    definir: function (nome, valor) {
      if (!OD) return;
      var o = {};
      if (nome === 'paleta') { var s = traduz.paleta(valor); if (s) o.secundaria = s; }
      else if (nome === 'densidade') o.densidade = traduz.densidade(valor);
      else if (nome === 'movimento') o.movimento = valor === 'reduzido' ? 'reduzido' : 'normal';
      else if (nome === 'tema') o.tema = valor;
      OD.definir(o);
    },
    restaurar: function () { if (OD) OD.restaurar(); },
    cor: function (nome) { return getComputedStyle(document.documentElement).getPropertyValue('--cor-' + nome).trim(); },
    coresDeDados: function () { var c = []; for (var i = 1; i <= 6; i++) c.push(window.Brasa.cor('dado-' + i)); return c; }
  };

  function iniciar() {
    document.addEventListener('change', function (ev) {
      var el = ev.target.closest && ev.target.closest('[data-pref]');
      if (!el) return;
      var valor = el.type === 'checkbox' ? (el.checked ? (el.dataset.ligado || 'sim') : (el.dataset.desligado || 'nao')) : el.value;
      window.Brasa.definir(el.dataset.pref, valor);
    });
    document.addEventListener('click', function (ev) {
      var alvo = ev.target.closest ? ev.target : ev.target.parentElement;
      if (alvo.closest('[data-alternar-menu]')) {
        var aberto = document.body.getAttribute('data-menu') === 'aberto';
        if (aberto) document.body.removeAttribute('data-menu'); else document.body.setAttribute('data-menu', 'aberto');
      }
      if (alvo.closest('[data-restaurar-preferencias]')) window.Brasa.restaurar();
    });

    var cabecalho = document.querySelector('.cabecalho');
    function rolou() { if (cabecalho) cabecalho.toggleAttribute('data-rolado', window.scrollY > 4); }
    window.addEventListener('scroll', rolou, { passive: true });
    rolou();

    function bordas(el) {
      el.toggleAttribute('data-mais-esq', el.scrollLeft > 2);
      el.toggleAttribute('data-mais-dir', el.scrollLeft + el.clientWidth < el.scrollWidth - 2);
    }
    document.querySelectorAll('.rolagem-x').forEach(function (el) {
      el.addEventListener('scroll', function () { bordas(el); }, { passive: true });
      if ('ResizeObserver' in window) new ResizeObserver(function () { bordas(el); }).observe(el);
      bordas(el);
    });

    document.querySelectorAll('[data-acompanhar-rolagem]').forEach(function (nav) {
      var links = Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]'));
      var secoes = links.map(function (a) { try { return document.querySelector(a.getAttribute('href')); } catch (e) { return null; } });
      function atualizar() {
        var limite = window.innerHeight * 0.3, atual = 0;
        secoes.forEach(function (s, i) { if (s && s.getBoundingClientRect().top <= limite) atual = i; });
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) atual = secoes.length - 1;
        links.forEach(function (a, i) { if (i === atual) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current'); });
      }
      window.addEventListener('scroll', atualizar, { passive: true });
      window.addEventListener('resize', atualizar);
      atualizar();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
