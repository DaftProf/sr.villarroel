/* Drapeaux du bandeau : au survol ou au toucher, fiche du pays
   (carte du continent en blanc avec le pays en couleur, capitale, habitants, fleur et animal nationaux). */
(function () {
  'use strict';
  var P = {
    es: ['España', 'Madrid', 'los españoles', 'el clavel', 'el toro (símbolo popular)'],
    ve: ['Venezuela', 'Caracas', 'los venezolanos', 'la orquídea (flor de mayo)', 'el turpial'],
    mx: ['México', 'Ciudad de México', 'los mexicanos', 'la dalia', 'el águila real'],
    gt: ['Guatemala', 'Ciudad de Guatemala', 'los guatemaltecos', 'la monja blanca (orquídea)', 'el quetzal'],
    hn: ['Honduras', 'Tegucigalpa', 'los hondureños', 'la orquídea', 'el venado cola blanca'],
    sv: ['El Salvador', 'San Salvador', 'los salvadoreños', 'la flor de izote', 'el torogoz'],
    ni: ['Nicaragua', 'Managua', 'los nicaragüenses', 'el sacuanjoche', 'el guardabarranco'],
    cr: ['Costa Rica', 'San José', 'los costarricenses', 'la guaria morada', 'el yigüirro'],
    pa: ['Panamá', 'Ciudad de Panamá', 'los panameños', 'la flor del Espíritu Santo', 'el águila harpía'],
    cu: ['Cuba', 'La Habana', 'los cubanos', 'la mariposa', 'el tocororo'],
    do: ['República Dominicana', 'Santo Domingo', 'los dominicanos', 'la rosa de Bayahíbe', 'la cigua palmera'],
    pr: ['Puerto Rico', 'San Juan', 'los puertorriqueños', 'la flor de maga', 'el coquí'],
    co: ['Colombia', 'Bogotá', 'los colombianos', 'la orquídea', 'el cóndor andino'],
    ec: ['Ecuador', 'Quito', 'los ecuatorianos', 'la chuquiragua', 'el cóndor andino'],
    pe: ['Perú', 'Lima', 'los peruanos', 'la cantuta', 'la vicuña'],
    bo: ['Bolivia', 'Sucre (capital) y La Paz (sede del gobierno)', 'los bolivianos', 'la kantuta y el patujú', 'la llama'],
    cl: ['Chile', 'Santiago de Chile', 'los chilenos', 'el copihue', 'el huemul y el cóndor'],
    ar: ['Argentina', 'Buenos Aires', 'los argentinos', 'el ceibo', 'el hornero'],
    uy: ['Uruguay', 'Montevideo', 'los uruguayos', 'el ceibo', 'el tero'],
    py: ['Paraguay', 'Asunción', 'los paraguayos', 'la mburucuyá', 'el pájaro campana'],
    gq: ['Guinea Ecuatorial', 'Malabo', 'los ecuatoguineanos', 'la ceiba (árbol nacional)', 'el gorila (símbolo de su fauna)']
  };
  var CONT = { america: 'América', europa: 'Europa', africa: 'África' };
  var MAPS = null, loading = null;
  function maps() {
    if (MAPS) return Promise.resolve(MAPS);
    if (!loading) loading = fetch('paises-mapas.json').then(function (r) { return r.json(); }).then(function (j) { MAPS = j; return j; }).catch(function () { loading = null; return null; });
    return loading;
  }
  var css = document.createElement('style');
  css.textContent = [
    '.pais-pop{position:absolute;z-index:60;width:330px;max-width:calc(100vw - 16px);background:#fff;border-radius:16px;box-shadow:0 12px 36px rgba(0,0,0,.28);padding:12px 14px;font-size:15px;line-height:1.35;color:#1d2b3e}',
    '.pais-pop h4{margin:0 0 6px;font-size:19px;display:flex;align-items:center;gap:8px;color:#1a3a6b}',
    '.pais-pop h4 img{height:22px;border-radius:3px;box-shadow:0 0 0 1px rgba(0,0,0,.15)}',
    '.pais-pop .map{display:block;width:100%;height:230px;border-radius:10px;background:#bfe0f5;margin:4px 0 8px}',
    '.pais-pop .map .bg{fill:#fff;stroke:#9fb3c8;stroke-width:.6}',
    '.pais-pop .map .on{fill:#e63946;stroke:#9b1c25;stroke-width:.8}',
    '.pais-pop .map .ring{fill:none;stroke:#e63946;stroke-width:2.5}',
    '.pais-pop .cont{font-size:12px;color:#5b6b80;text-align:right;margin-top:-6px;margin-bottom:6px}',
    '.pais-pop dl{margin:0;display:grid;grid-template-columns:auto 1fr;gap:4px 8px}',
    '.pais-pop dt{font-weight:700;white-space:nowrap}.pais-pop dd{margin:0}',
    '.pais-pop .x{position:absolute;top:8px;right:10px;border:0;background:none;font-size:20px;cursor:pointer;color:#888}',
    '.banderas img{cursor:pointer}'
  ].join('');
  document.head.appendChild(css);
  var pop = null, cur = null, hideT = null;
  function close() { if (pop) { pop.remove(); pop = null; cur = null; } }
  function code(img) { var m = (img.getAttribute('src') || '').match(/\/([a-z]{2})\.svg/); return m ? m[1] : ''; }
  function show(img) {
    var k = code(img), d = P[k]; if (!d) return;
    if (cur === img && pop) return;
    close(); cur = img;
    pop = document.createElement('div'); pop.className = 'pais-pop'; pop.setAttribute('role', 'dialog');
    pop.innerHTML = '<button class="x" type="button" aria-label="Fermer">×</button><h4><img src="' + img.src + '" alt="">' + d[0] + '</h4>' +
      '<div class="mapbox"><svg class="map" viewBox="0 0 320 320"></svg></div>' +
      '<dl><dt>🏛️ Capital</dt><dd>' + d[1] + '</dd><dt>👥 Habitantes</dt><dd>' + d[2] + '</dd>' +
      '<dt>🌸 Flor nacional</dt><dd>' + d[3] + '</dd><dt>🐾 Animal nacional</dt><dd>' + d[4] + '</dd></dl>';
    document.body.appendChild(pop);
    var r = img.getBoundingClientRect(), pw = pop.offsetWidth;
    var left = Math.max(8, Math.min(window.scrollX + r.left + r.width / 2 - pw / 2, window.scrollX + document.documentElement.clientWidth - pw - 8));
    pop.style.left = left + 'px'; pop.style.top = (window.scrollY + r.bottom + 8) + 'px';
    pop.querySelector('.x').onclick = close;
    pop.addEventListener('mouseenter', function () { clearTimeout(hideT); });
    pop.addEventListener('mouseleave', function () { hideT = setTimeout(close, 300); });
    var box = pop;
    maps().then(function (M) {
      if (!M || pop !== box) return;
      var c = M.p[k]; if (!c) return;
      var s = '<path class="bg" d="' + M.reg[c.r].bg + '"/><path class="on" d="' + c.d + '"/>';
      if (c.small) s += '<circle class="ring" cx="' + c.c[0] + '" cy="' + c.c[1] + '" r="12"/>';
      box.querySelector('svg').innerHTML = s;
      var t = document.createElement('div'); t.className = 'cont'; t.textContent = CONT[c.r] || '';
      box.querySelector('.mapbox').appendChild(t);
    });
  }
  function init() {
    var bar = document.querySelector('.banderas'); if (!bar) return;
    Array.prototype.forEach.call(bar.querySelectorAll('img'), function (img) {
      img.setAttribute('tabindex', '0');
      img.addEventListener('click', function (e) { e.stopPropagation(); clearTimeout(hideT); if (cur === img && pop && !window.matchMedia('(hover: hover)').matches) close(); else show(img); });
      img.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(img); } });
      img.addEventListener('mouseenter', function () { if (window.matchMedia('(hover: hover)').matches) { clearTimeout(hideT); show(img); maps(); } });
      img.addEventListener('mouseleave', function () { if (window.matchMedia('(hover: hover)').matches) hideT = setTimeout(close, 300); });
    });
    document.addEventListener('click', function (e) { if (pop && !pop.contains(e.target)) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    window.addEventListener('resize', close);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
