/* Aides des fiches professeur (devant les élèves)
   1. Les boutons 🔊 deviennent ⏹ pendant la lecture : un 2e clic arrête la voix.
   2. Traduction : clic sur une phrase du texte (ou d'une ligne de transcription) → traduction en français.
      Bouton « 🇫🇷 Traduction » : traduction de tout le texte, phrase par phrase.
   Chargé à la fin de chaque fiche prof. */
(function () {
  if (window.__svAidesProf) return; window.__svAidesProf = 1;
  var hasTTS = 'speechSynthesis' in window;

  /* ---------- 1. Lecture : lancer / arrêter ---------- */
  var playing = null, poll = null;
  function busy() { return hasTTS && (speechSynthesis.speaking || speechSynthesis.pending); }
  function reset() {
    if (playing) { playing.innerHTML = playing.dataset.svLabel; playing.classList.remove('sv-playing'); delete playing.dataset.svLabel; }
    playing = null; if (poll) { clearInterval(poll); poll = null; }
  }
  function isSpeakBtn(b) { return b && (b.dataset.svLabel || /^\s*🔊/.test(b.textContent || '')); }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('button, .btn');
    if (!isSpeakBtn(b) || !hasTTS) return;
    if (playing === b || (busy() && b.dataset.svLabel)) { // 2e clic : on arrête
      e.preventDefault(); e.stopImmediatePropagation(); speechSynthesis.cancel(); reset(); return;
    }
    if (playing) reset();
    // le clic d'origine lance la lecture ; on regarde juste après
    setTimeout(function () {
      if (!busy()) return;
      playing = b; b.dataset.svLabel = b.innerHTML; b.classList.add('sv-playing');
      b.innerHTML = '⏹ ' + (/Leer el texto/i.test(b.textContent) ? 'Parar la lectura' : 'Parar');
      var idle = 0;
      poll = setInterval(function () { if (busy()) { idle = 0; return; } if (++idle > 2) reset(); }, 250);
    }, 80);
  }, true);

  /* ---------- 2. Traduction ---------- */
  var css = document.createElement('style');
  css.textContent = [
    '.sv-playing{background:#d7432e!important;border-color:#d7432e!important;color:#fff!important}',
    '.sv-trpop{position:absolute;z-index:90;max-width:min(560px,92vw);background:#fffdf3;border:2px solid #e0a800;border-radius:10px;box-shadow:0 8px 24px #0003;padding:10px 14px 10px;font-size:17px;line-height:1.5;color:#1d2330}',
    '.sv-trpop .es{color:#555;font-size:14px;margin-bottom:4px}',
    '.sv-trpop .fr{font-weight:600}',
    '.sv-trpop .x{position:absolute;top:2px;right:6px;border:0;background:none;font-size:18px;cursor:pointer;color:#777}',
    '.sv-trall{margin:8px 0 14px;background:#fffdf3;border:2px solid #e0a800;border-radius:10px;padding:10px 16px;line-height:1.7}',
    '.sv-trall p{margin:6px 0}.sv-trall .es{color:#666;font-size:14px;display:block}',
    '.sv-sentclick{cursor:help}',
    '::highlight(sv-sent){background:#ffe58a}'
  ].join('\n');
  document.head.appendChild(css);

  var CACHE = {};
  try { CACHE = JSON.parse(localStorage.getItem('sv-trad-cache') || '{}'); } catch (e) {}
  function saveCache() { try { var k = Object.keys(CACHE); if (k.length > 600) k.slice(0, 200).forEach(function (x) { delete CACHE[x]; }); localStorage.setItem('sv-trad-cache', JSON.stringify(CACHE)); } catch (e) {} }

  function translate(t) {
    t = t.replace(/\s+/g, ' ').trim();
    if (!t) return Promise.resolve('');
    if (CACHE[t]) return Promise.resolve(CACHE[t]);
    var g = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=es&tl=fr&dt=t&q=' + encodeURIComponent(t);
    return fetch(g).then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (j) { return (j[0] || []).map(function (x) { return x[0]; }).join(''); })
      .catch(function () {
        var m = 'https://api.mymemory.translated.net/get?langpair=es|fr&q=' + encodeURIComponent(t.slice(0, 480));
        return fetch(m).then(function (r) { return r.json(); }).then(function (j) { return (j.responseData && j.responseData.translatedText) || ''; });
      })
      .then(function (fr) { if (fr) { CACHE[t] = fr; saveCache(); } return fr; });
  }

  // phrases : on coupe après . ! ? … (et les guillemets fermants) suivis d'un espace
  function sentences(text) {
    var out = [], re = /[^.!?…]+(?:[.!?…]+[»"”)\]]*|$)/g, m;
    while ((m = re.exec(text))) { var s = m[0]; if (s.trim()) out.push({ s: s, a: m.index, b: m.index + s.length }); if (!s) re.lastIndex++; }
    return out;
  }
  function plain(el) { // texte de l'élément, les trous de transcription remplacés par la réponse
    var k = el.cloneNode(true);
    k.querySelectorAll('.gap[data-a]').forEach(function (g) { g.replaceWith(document.createTextNode(g.dataset.a.split('/')[0])); });
    k.querySelectorAll('small, button, input, .ans.hid').forEach(function (x) { x.remove(); });
    return (k.textContent || '').replace(/\[\s*…\s*\]/g, '…').replace(/\s+/g, ' ').trim();
  }

  var pop = null;
  function closePop() { if (pop) { pop.remove(); pop = null; } try { CSS.highlights && CSS.highlights.delete('sv-sent'); } catch (e) {} }
  function showPop(anchorRect, es) {
    closePop();
    pop = document.createElement('div'); pop.className = 'sv-trpop';
    pop.innerHTML = '<button class="x" type="button" aria-label="Fermer">×</button><div class="es"></div><div class="fr">⏳ Traduction…</div>';
    pop.querySelector('.es').textContent = es;
    pop.querySelector('.x').onclick = closePop;
    document.body.appendChild(pop);
    var top = anchorRect.bottom + window.scrollY + 8, left = Math.max(8, Math.min(anchorRect.left + window.scrollX, window.scrollX + document.documentElement.clientWidth - pop.offsetWidth - 8));
    pop.style.top = top + 'px'; pop.style.left = left + 'px';
    var me = pop;
    translate(es).then(function (fr) { if (me === pop) me.querySelector('.fr').textContent = fr || 'Traduction indisponible (pas de connexion ?)'; })
      .catch(function () { if (me === pop) me.querySelector('.fr').textContent = 'Traduction indisponible (pas de connexion ?)'; });
  }

  // position du clic dans le texte de l'élément
  function offsetAt(root, x, y) {
    var node, off;
    if (document.caretPositionFromPoint) { var p = document.caretPositionFromPoint(x, y); if (!p) return -1; node = p.offsetNode; off = p.offset; }
    else if (document.caretRangeFromPoint) { var r = document.caretRangeFromPoint(x, y); if (!r) return -1; node = r.startContainer; off = r.startOffset; }
    else return -1;
    if (!root.contains(node)) return -1;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n, pos = 0;
    while ((n = w.nextNode())) { if (n === node) return pos + off; pos += n.nodeValue.length; }
    return -1;
  }
  function rangeFor(root, a, b) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n, pos = 0, r = document.createRange(), set = false;
    while ((n = w.nextNode())) {
      var L = n.nodeValue.length;
      if (!set && a <= pos + L) { r.setStart(n, Math.max(0, a - pos)); set = true; }
      if (set && b <= pos + L) { r.setEnd(n, Math.max(0, b - pos)); return r; }
      pos += L;
    }
    return set ? r : null;
  }

  var BLK = 'p,li,h1,h2,h3,h4,h5,h6,div,td,th,blockquote,figcaption,header';
  function blockOf(t, root) { var b = t.closest(BLK); return b && root.contains(b) ? b : root; }
  function leafBlocks(root) {
    var all = [].slice.call(root.querySelectorAll(BLK)).filter(function (b) { return !b.querySelector(BLK) && (b.textContent || '').trim(); });
    return all.length ? all : [root];
  }
  function onTextClick(e) {
    var root = blockOf(e.target, e.currentTarget);
    if (e.target.closest('.word, input, button, a, .gap')) return; // le mot souligné garde sa traduction
    var sel = window.getSelection && String(window.getSelection()); if (sel && sel.trim().length > 2) return;
    var full = '', w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), n; while ((n = w.nextNode())) full += n.nodeValue;
    var off = offsetAt(root, e.clientX, e.clientY); if (off < 0) return;
    var ss = sentences(full), hit = null;
    ss.forEach(function (s) { if (off >= s.a && off <= s.b) hit = hit || s; });
    if (!hit) return;
    var lead = hit.s.length - hit.s.replace(/^\s+/, '').length, a = hit.a + lead, b = hit.a + hit.s.replace(/\s+$/, '').length;
    var r = rangeFor(root, a, b); if (!r) return;
    try { if (window.Highlight && CSS.highlights) CSS.highlights.set('sv-sent', new Highlight(r)); } catch (x) {}
    var rects = r.getClientRects(), last = rects[rects.length - 1] || root.getBoundingClientRect();
    showPop({ left: rects[0] ? rects[0].left : last.left, bottom: last.bottom }, hit.s.replace(/\s+/g, ' ').trim());
  }
  function onLineClick(e) { // transcriptions : une ligne = une phrase (trous remplis par la réponse)
    if (e.target.closest('.gap, input, button, a')) return;
    var li = e.currentTarget, es = plain(li); if (!es) return;
    var r = li.getBoundingClientRect(); showPop({ left: r.left, bottom: r.bottom }, es);
  }

  function fullTranslation(textEl, btn) {
    var box = textEl.parentNode.querySelector('.sv-trall');
    if (box) { box.remove(); btn.innerHTML = '🇫🇷 Traducción'; return; }
    box = document.createElement('div'); box.className = 'sv-trall'; box.innerHTML = '<i>⏳ Traduction…</i>';
    textEl.insertAdjacentElement('afterend', box); btn.innerHTML = '🙈 Ocultar la traducción';
    var ss = [];
    leafBlocks(textEl).forEach(function (bl) { sentences(plain(bl)).forEach(function (s) { s = s.s.trim(); if (s) ss.push(s); }); });
    Promise.all(ss.map(function (s) { return translate(s).catch(function () { return ''; }); })).then(function (frs) {
      box.innerHTML = '';
      ss.forEach(function (s, i) { var p = document.createElement('p'); p.innerHTML = '<span class="es"></span><b></b>'; p.firstChild.textContent = s; p.lastChild.textContent = frs[i] || '—'; box.appendChild(p); });
      if (!frs.some(Boolean)) box.innerHTML = '<i>Traduction indisponible (pas de connexion ?)</i>';
    });
  }

  function addTrButton(textEl, toolbar) {
    if (!toolbar || toolbar.querySelector('.sv-trbtn')) return;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'btn sec sv-trbtn'; b.innerHTML = '🇫🇷 Traducción';
    b.title = 'Traduction de tout le texte, phrase par phrase';
    b.onclick = function () { fullTranslation(textEl, b); };
    var ref = toolbar.querySelector('span'); toolbar.insertBefore(b, ref || null);
  }

  function setup() {
    document.querySelectorAll('.text').forEach(function (t) {
      if (t.dataset.svTr) return; t.dataset.svTr = 1;
      t.classList.add('sv-sentclick'); t.addEventListener('click', onTextClick);
      var tb = t.previousElementSibling; if (tb && tb.classList.contains('toolbar')) {
        addTrButton(t, tb);
        var hint = tb.querySelector('span'); if (hint && !/phrase/.test(hint.textContent)) hint.textContent = 'Clique sur un mot souligné pour sa traduction, ou sur une phrase pour la traduire.';
      }
    });
    document.querySelectorAll('ol.tr').forEach(function (ol) {
      if (ol.dataset.svTr) return; ol.dataset.svTr = 1;
      ol.querySelectorAll('li').forEach(function (li) { li.classList.add('sv-sentclick'); li.addEventListener('click', onLineClick); });
      var grp = ol.closest('[data-grp]') || ol; var tb = grp.previousElementSibling;
      if (tb && tb.classList.contains('toolbar')) addTrButton(ol, tb);
    });
  }
  document.addEventListener('click', function (e) { if (pop && !pop.contains(e.target) && !e.target.closest('.sv-sentclick')) closePop(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closePop(); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setup); else setup();
  setTimeout(setup, 800); // pages qui construisent leur contenu un peu plus tard
})();
