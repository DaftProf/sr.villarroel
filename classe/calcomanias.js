/* Calcomanías : autocollants ronds (message en espagnol + dessin) et médailles or / argent / bronze.
   Utilisé par les fiches élèves (album) et par le tableau de bord du professeur. */
(function () {
  'use strict';
  if (window.SV_CAL) return;
  // [id, message, dessin, couleur du bord, couleur du fond, petite légende]
  var L = [
    ['chevere', '¡Chévere!', '😎', '#e53935', '#fff3e0', 'Venezuela · Colombia'],
    ['bacan', '¡Qué bacán!', '🦜', '#00897b', '#e0f2f1', 'Chile · Perú'],
    ['padre', '¡Qué padre!', '🌮', '#f4511e', '#fff8e1', 'México'],
    ['chido', '¡Qué chido!', '🌶️', '#c62828', '#ffebee', 'México'],
    ['puravida', '¡Pura vida!', '🦥', '#43a047', '#e8f5e9', 'Costa Rica'],
    ['crack', '¡Eres un crack!', '⚽', '#1e88e5', '#e3f2fd', ''],
    ['buenisimo', '¡Buenísimo!', '👍', '#fb8c00', '#fff3e0', ''],
    ['excelente', '¡Excelente!', '⭐', '#d81b60', '#fce4ec', ''],
    ['fenomenal', '¡Fenomenal!', '🎉', '#8e24aa', '#f3e5f5', ''],
    ['delujo', '¡De lujo!', '💎', '#3949ab', '#e8eaf6', ''],
    ['tepasaste', '¡Te pasaste!', '🔥', '#e64a19', '#fbe9e7', 'Te luciste'],
    ['brillante', '¡Brillante!', '💡', '#f9a825', '#fffde7', ''],
    ['bienhecho', '¡Bien hecho!', '✅', '#2e7d32', '#e8f5e9', ''],
    ['siguesasi', '¡Sigue así!', '🚀', '#0277bd', '#e1f5fe', ''],
    ['volando', '¡Vas volando!', '🦅', '#6d4c41', '#efebe9', 'Como el cóndor'],
    ['lolograste', '¡Lo lograste!', '🏔️', '#546e7a', '#eceff1', 'Cumbre andina'],
    ['mejoraste', '¡Cómo mejoraste!', '📈', '#00acc1', '#e0f7fa', ''],
    ['esfuerzo', '¡Qué esfuerzo!', '💪', '#ef6c00', '#fff3e0', ''],
    ['equipo', '¡Gran equipo!', '🤝', '#5e35b1', '#ede7f6', 'Trabajo en equipo'],
    ['creativo', '¡Qué creatividad!', '🎨', '#ec407a', '#fce4ec', ''],
    ['pronuncia', '¡Gran pronunciación!', '🎤', '#7b1fa2', '#f3e5f5', 'Expresión oral'],
    ['conversa', '¡Gran conversación!', '🗣️', '#0097a7', '#e0f7fa', 'Expresión oral'],
    ['oido', '¡Qué buen oído!', '🎧', '#3949ab', '#e8eaf6', 'Comprensión oral'],
    ['lector', '¡Gran lector!', '📖', '#00897b', '#e0f2f1', 'Comprensión escrita'],
    ['pluma', '¡Pluma de oro!', '✍️', '#f9a825', '#fffde7', 'Expresión escrita'],
    ['cumbia', '¡A todo ritmo!', '🪇', '#d84315', '#fbe9e7', 'Cumbia · salsa'],
    ['llama', '¡Llamativo!', '🦙', '#8d6e63', '#efebe9', 'Los Andes'],
    ['jaguar', '¡Valiente!', '🐆', '#f57f17', '#fff8e1', 'Como un jaguar'],
    ['colibri', '¡Qué rapidez!', '🐦', '#26a69a', '#e0f2f1', 'Como un colibrí'],
    ['sol', '¡Brillas!', '☀️', '#ffb300', '#fff8e1', 'Como el sol · Inti'],
    ['pinata', '¡Qué fiesta!', '🪅', '#e91e63', '#fce4ec', ''],
    ['cafe', '¡Con mucha energía!', '☕', '#6d4c41', '#efebe9', 'Café de Colombia'],
    ['corona', '¡Majestad!', '👑', '#c49000', '#fff8e1', 'Del español'],
    ['espanol1', '¡N.º 1 en español!', '🏆', '#c62828', '#ffebee', '']
  ];
  var MEDAL = {
    oro: { txt: '¡Primer lugar!', c: ['#fff6c2', '#f6c623', '#b8860b'], rib: ['#d32f2f', '#1565c0'], n: '1' },
    plata: { txt: '¡Segundo lugar!', c: ['#ffffff', '#c9d1d9', '#7d8790'], rib: ['#1565c0', '#2e7d32'], n: '2' },
    bronce: { txt: '¡Tercer lugar!', c: ['#ffe0c2', '#d08a4c', '#8a4b1d'], rib: ['#6a1b9a', '#ef6c00'], n: '3' }
  };
  var ACT = { EE: ['✍️', 'Expresión escrita'], EO: ['🗣️', 'Expresión oral'], CO: ['🎧', 'Comprensión oral'], CE: ['📖', 'Comprensión escrita'], ATT: ['🌟', 'Actitud'], '': ['⭐', ''] };
  var THEMES = [
    [/\bIA\b|inteligencia artificial|robot|tecnolog/i, '🤖'], [/navidad|reyes|nochebuena/i, '🎄'], [/mural|arte|pint|artist|cuadro|museo/i, '🎨'],
    [/famil|herman|padre/i, '👨‍👩‍👧'], [/comida|cocina|desayun|merienda|aliment/i, '🌮'], [/m[úu]sica|canci|cantant|baile/i, '🎸'],
    [/deporte|f[úu]tbol|equipo/i, '⚽'], [/ciudad|barrio|calle|pueblo/i, '🏙️'], [/viaje|vacacion|turis/i, '✈️'], [/escuela|colegio|instituto|clase/i, '🏫'],
    [/medio ambiente|planeta|naturaleza|clima/i, '🌎'], [/trabajo|empleo|profesi|empresa|negoci/i, '💼'], [/europa/i, '🇪🇺'], [/fiesta|celebr|cumplea/i, '🎉'],
    [/movi|actividad|ocio|tiempo libre|haciendo|hacer/i, '🏃'], [/animal|mascota/i, '🐶'], [/casa|habitaci|vivienda/i, '🏠'], [/ropa|moda/i, '👕'], [/salud|cuerpo|m[ée]dic/i, '🩺']
  ];
  function themeEmoji(t) { for (var i = 0; i < THEMES.length; i++) if (THEMES[i][0].test(t || '')) return THEMES[i][1]; return '📚'; }
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var uid = 0;
  function fitSize(t, base, max) { var n = (t || '').length; return n <= max ? base : Math.max(9, Math.round(base * max / n)); }

  // calcomanía ronde : message en arc en haut, dessin au centre, légende en bas
  function round(txt, emo, ring, bg, sub, size) {
    var id = 'svc' + (++uid), s = size || 96;
    return '<svg class="svcal" width="' + s + '" height="' + s + '" viewBox="0 0 120 120" role="img" aria-label="' + esc(txt) + '">' +
      '<defs><path id="' + id + 't" d="M 15 60 A 45 45 0 0 1 105 60"/><path id="' + id + 'b" d="M 8 62 A 52 52 0 0 0 112 62"/>' +
      '<radialGradient id="' + id + 'g" cx="40%" cy="35%" r="75%"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="' + bg + '"/></radialGradient></defs>' +
      '<circle cx="60" cy="60" r="58" fill="' + ring + '"/><circle cx="60" cy="60" r="56" fill="none" stroke="#fff" stroke-width="1.5" stroke-dasharray="2 3" opacity=".6"/>' +
      '<circle cx="60" cy="60" r="38" fill="url(#' + id + 'g)" stroke="#fff" stroke-width="3"/>' +
      '<text font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="' + fitSize(txt, 12, 16) + '" fill="#fff" stroke="rgba(0,0,0,.35)" stroke-width=".7" paint-order="stroke"><textPath href="#' + id + 't" startOffset="50%" text-anchor="middle">' + esc(txt) + '</textPath></text>' +
      '<text x="60" y="71" font-size="32" text-anchor="middle">' + emo + '</text>' +
      (sub ? '<text font-family="Arial,sans-serif" font-weight="700" font-size="' + fitSize(sub, 8.5, 22) + '" fill="#fff"><textPath href="#' + id + 'b" startOffset="50%" text-anchor="middle">' + esc(sub) + '</textPath></text>' : '<text x="60" y="113" font-size="9" text-anchor="middle" fill="#fff">★ ★ ★</text>') +
      '</svg>';
  }
  // médaille : rubans, disque métallique, chiffre, dessin, message
  function medal(kind, emo, sub, size) {
    var m = MEDAL[kind] || MEDAL.oro, id = 'svm' + (++uid), s = size || 96;
    return '<svg class="svcal" width="' + s + '" height="' + Math.round(s * 1.2) + '" viewBox="0 0 120 144" role="img" aria-label="' + esc(m.txt) + '">' +
      '<defs><radialGradient id="' + id + 'g" cx="38%" cy="32%" r="80%"><stop offset="0" stop-color="' + m.c[0] + '"/><stop offset=".55" stop-color="' + m.c[1] + '"/><stop offset="1" stop-color="' + m.c[2] + '"/></radialGradient>' +
      '<path id="' + id + 't" d="M 26 88 A 36 36 0 0 1 94 88"/></defs>' +
      '<polygon points="30,0 56,0 66,52 46,58" fill="' + m.rib[0] + '"/><polygon points="90,0 64,0 54,52 74,58" fill="' + m.rib[1] + '"/>' +
      '<circle cx="60" cy="90" r="50" fill="url(#' + id + 'g)" stroke="' + m.c[2] + '" stroke-width="3"/>' +
      '<circle cx="60" cy="90" r="41" fill="none" stroke="#fff" stroke-width="1.5" stroke-dasharray="1 3" opacity=".8"/>' +
      '<text font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="11" fill="#5d3a00"><textPath href="#' + id + 't" startOffset="50%" text-anchor="middle">' + esc(m.txt) + '</textPath></text>' +
      '<text x="60" y="104" font-size="30" text-anchor="middle">' + emo + '</text>' +
      '<circle cx="60" cy="122" r="9" fill="' + m.c[2] + '"/><text x="60" y="126" font-family="Arial Black,Arial" font-size="11" font-weight="900" text-anchor="middle" fill="#fff">' + m.n + '</text>' +
      (sub ? '<text x="60" y="141" font-family="Arial,sans-serif" font-size="8.5" font-weight="700" text-anchor="middle" fill="#5d3a00">' + esc(sub) + '</text>' : '') +
      '</svg>';
  }
  // g : identifiant enregistré ; 'oro|EE', 'seq|🤖|Etapa 2', 'chevere'…
  function info(g) {
    g = String(g || ''); var p = g.split('|');
    if (MEDAL[p[0]]) { var a = ACT[p[1] || ''] || ACT['']; return { kind: 'medal', id: g, txt: MEDAL[p[0]].txt, emo: a[0], sub: a[1] }; }
    if (p[0] === 'seq') return { kind: 'round', id: g, txt: '¡Crack de la ' + (p[2] || 'Etapa') + '!', emo: p[1] || '📚', ring: '#00695c', bg: '#e0f2f1', sub: p[3] || '' };
    for (var i = 0; i < L.length; i++) if (L[i][0] === g) return { kind: 'round', id: g, txt: L[i][1], emo: L[i][2], ring: L[i][3], bg: L[i][4], sub: L[i][5] };
    var old = { pluma: 'pluma', oido: 'oido', lector: 'lector', voz: 'pronuncia', campeon: 'espanol1', equipo: 'equipo', esfuerzo: 'esfuerzo', corona: 'corona', sol: 'sol', pinata: 'pinata', llama: 'llama' }[g];
    if (old && old !== g) return info(old);
    return { kind: 'round', id: g, txt: '¡Muy bien!', emo: '🏅', ring: '#1565c0', bg: '#e3f2fd', sub: '' };
  }
  function render(g, size) { var i = info(g); return i.kind === 'medal' ? medal(g.split('|')[0], i.emo, i.sub, size) : round(i.txt, i.emo, i.ring, i.bg, i.sub, size); }
  // calcomanía personnalisée pour la fiche (séquence + Etapa)
  function forFiche(title, etapaTxt) {
    var e = (etapaTxt || '').match(/Etapa\s*\d+/i);
    var m = (title || '').match(/Secuencia[^:]*:\s*(.*?)(Problem[áa]tica|A−A\+|$)/), short = (m ? m[1] : (title || '').replace(/^.*?:\s*/, '')).replace(/[¡!¿?]/g, '').trim().slice(0, 16);
    return 'seq|' + themeEmoji((m ? m[1] : '') + ' ' + (title || '') + ' ' + (etapaTxt || '')) + '|' + (e ? e[0] : 'Etapa') + '|' + short;
  }
  window.SV_CAL = { list: L, medals: ['oro', 'plata', 'bronce'], act: ACT, render: render, info: info, forFiche: forFiche, themeEmoji: themeEmoji };
})();
