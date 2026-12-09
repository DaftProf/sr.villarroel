/* Décoration de Navidad hispana (du 1er décembre au 6 janvier, Día de Reyes).
   Tout est dans ce fichier : pour l'enlever, supprimer la ligne <script src="navidad.js"> dans index.html.
   Les visiteurs peuvent aussi la masquer avec le bouton 🎄 en bas de page. */
(function () {
  var d = new Date(), m = d.getMonth() + 1, j = d.getDate();
  var saison = (m === 12) || (m === 1 && j <= 6) || /[?&]navidad/.test(location.search);
  if (!saison) return;
  var CLE = 'navidad_off';
  function lit() { try { return localStorage.getItem(CLE) === '1'; } catch (e) { return false; } }
  function ecrit(v) { try { v ? localStorage.setItem(CLE, '1') : localStorage.removeItem(CLE); } catch (e) {} }

  /* ---------- Dessins (SVG originaux) ---------- */
  var SVG = {
    papanoel: '<svg viewBox="0 0 100 100"><path d="M22 48 Q30 10 62 14 Q82 18 86 40 L74 44 Q70 30 58 30 Q40 30 36 48Z" fill="#D62828"/><circle cx="88" cy="44" r="7" fill="#fff"/><rect x="18" y="44" width="62" height="12" rx="6" fill="#fff"/><circle cx="50" cy="64" r="17" fill="#F6C9A8"/><path d="M28 64 Q30 98 50 98 Q70 98 72 64 Q66 76 58 72 Q50 80 42 72 Q34 76 28 64Z" fill="#fff"/><circle cx="43" cy="61" r="2.6" fill="#2B2D42"/><circle cx="57" cy="61" r="2.6" fill="#2B2D42"/><circle cx="50" cy="68" r="4" fill="#E98A7A"/><path d="M40 75 Q50 71 60 75" stroke="#ddd" stroke-width="3" fill="none" stroke-linecap="round"/></svg>',
    pesebre: '<svg viewBox="0 0 100 100"><path d="M50 3 l3 8 8 .5 -6.5 5 2.5 8 -7-4.6-7 4.6 2.5-8-6.5-5 8-.5z" fill="#FFC300"/><path d="M8 52 L50 26 L92 52" fill="none" stroke="#7A4A22" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><rect x="16" y="50" width="6" height="44" fill="#8B5A2B"/><rect x="78" y="50" width="6" height="44" fill="#8B5A2B"/><rect x="8" y="92" width="84" height="6" rx="3" fill="#C9A26B"/><path d="M28 92 Q28 62 34 58 Q40 62 40 92Z" fill="#2E6FBF"/><circle cx="34" cy="55" r="6" fill="#F6C9A8"/><path d="M27 56 Q34 44 41 56" fill="#2E6FBF"/><path d="M60 92 Q60 60 67 56 Q74 60 74 92Z" fill="#8C5E3C"/><circle cx="67" cy="53" r="6" fill="#E8B48C"/><rect x="72" y="50" width="3" height="42" fill="#5B3A1E"/><path d="M41 82 L59 82 L55 92 L45 92Z" fill="#C98B3B"/><path d="M42 82 Q50 76 58 82" fill="#F3D36B"/><circle cx="50" cy="78" r="4" fill="#F6C9A8"/></svg>',
    hallacas: '<svg viewBox="0 0 100 100"><g transform="rotate(-8 50 60)"><rect x="12" y="52" width="52" height="34" rx="5" fill="#3E8E3E"/><path d="M12 64 H64 M12 74 H64" stroke="#2C6B2C" stroke-width="2"/><path d="M38 52 V86 M12 69 H64" stroke="#E9D7B0" stroke-width="3"/></g><g transform="rotate(10 64 44)"><rect x="40" y="22" width="52" height="34" rx="5" fill="#4FA34F"/><path d="M40 34 H92 M40 44 H92" stroke="#327A32" stroke-width="2"/><path d="M66 22 V56 M40 39 H92" stroke="#E9D7B0" stroke-width="3"/></g><circle cx="66" cy="39" r="3" fill="#E9D7B0" transform="rotate(10 64 44)"/></svg>',
    flor: '<svg viewBox="0 0 100 100"><g fill="#2E7D32"><ellipse cx="50" cy="20" rx="9" ry="20" transform="rotate(20 50 50)"/><ellipse cx="50" cy="20" rx="9" ry="20" transform="rotate(110 50 50)"/><ellipse cx="50" cy="20" rx="9" ry="20" transform="rotate(200 50 50)"/><ellipse cx="50" cy="20" rx="9" ry="20" transform="rotate(290 50 50)"/></g><g fill="#D62828"><ellipse cx="50" cy="24" rx="8" ry="18"/><ellipse cx="50" cy="24" rx="8" ry="18" transform="rotate(60 50 50)"/><ellipse cx="50" cy="24" rx="8" ry="18" transform="rotate(120 50 50)"/><ellipse cx="50" cy="24" rx="8" ry="18" transform="rotate(180 50 50)"/><ellipse cx="50" cy="24" rx="8" ry="18" transform="rotate(240 50 50)"/><ellipse cx="50" cy="24" rx="8" ry="18" transform="rotate(300 50 50)"/></g><g fill="#FFC300"><circle cx="46" cy="47" r="3"/><circle cx="54" cy="47" r="3"/><circle cx="50" cy="54" r="3"/></g></svg>',
    pinata: '<svg viewBox="0 0 100 100"><path d="M50 8 L58 30 L82 18 L70 40 L94 50 L70 60 L82 82 L58 70 L50 92 L42 70 L18 82 L30 60 L6 50 L30 40 L18 18 L42 30Z" fill="#FF4FA3"/><circle cx="50" cy="50" r="18" fill="#FFC300"/><circle cx="50" cy="50" r="10" fill="#2EC4B6"/><path d="M50 92 v8 M40 70 l-6 22 M60 70 l6 22" stroke="#7B2CBF" stroke-width="3"/></svg>',
    reyes: '<svg viewBox="0 0 100 100"><path d="M6 70 L10 48 L18 60 L24 44 L30 60 L38 48 L42 70Z" fill="#FFC300"/><path d="M34 62 L38 34 L46 50 L52 30 L58 50 L66 34 L70 62Z" fill="#F4A261"/><path d="M58 70 L62 48 L70 60 L76 44 L82 60 L90 48 L94 70Z" fill="#E9C46A"/><circle cx="24" cy="44" r="3" fill="#D62828"/><circle cx="52" cy="30" r="3" fill="#2E6FBF"/><circle cx="76" cy="44" r="3" fill="#2E7D32"/><rect x="4" y="70" width="40" height="7" rx="3" fill="#C9962B"/><rect x="32" y="62" width="40" height="7" rx="3" fill="#C47A3A"/><rect x="56" y="70" width="40" height="7" rx="3" fill="#C9A13B"/></svg>',
    uvas: '<svg viewBox="0 0 100 100"><path d="M50 18 Q52 6 62 4" stroke="#6B4226" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="66" cy="16" rx="12" ry="6" fill="#4CAF50" transform="rotate(-20 66 16)"/><g fill="#7B2CBF"><circle cx="36" cy="30" r="9"/><circle cx="54" cy="28" r="9"/><circle cx="68" cy="34" r="9"/><circle cx="30" cy="46" r="9"/><circle cx="48" cy="44" r="9"/><circle cx="64" cy="50" r="9"/><circle cx="38" cy="60" r="9"/><circle cx="56" cy="62" r="9"/><circle cx="46" cy="76" r="9"/></g><g fill="#fff" opacity=".35"><circle cx="33" cy="27" r="2.5"/><circle cx="45" cy="41" r="2.5"/><circle cx="53" cy="59" r="2.5"/></g></svg>',
    gorro: '<svg viewBox="0 0 100 80"><path d="M10 56 Q22 8 62 6 Q88 6 92 34 L78 38 Q72 22 60 22 Q36 24 34 56Z" fill="#D62828"/><circle cx="92" cy="38" r="8" fill="#fff"/><rect x="4" y="50" width="62" height="16" rx="8" fill="#fff"/></svg>'
  };
  var NOMS = { papanoel: 'Papá Noel', pesebre: 'El pesebre (el belén)', hallacas: 'Las hallacas', flor: 'La flor de Pascua (la nochebuena)', pinata: 'La piñata de las posadas', reyes: 'Los Reyes Magos', uvas: 'Las doce uvas' };

  /* ---------- Guirnalda : branches + ampoules qui clignotent ---------- */
  function guirnalda() {
    var w = 120, couleurs = ['#FF3B3B', '#FFC300', '#2EC4B6', '#7BD148', '#FF4FA3', '#4D8CFF'];
    var motif = '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="36" viewBox="0 0 ' + w + ' 36">' +
      '<path d="M0 6 Q30 22 60 6 T120 6" fill="none" stroke="#1F6B33" stroke-width="9" stroke-linecap="round"/>' +
      '<path d="M0 6 Q30 22 60 6 T120 6" fill="none" stroke="#2F8F46" stroke-width="4" stroke-dasharray="2 5" stroke-linecap="round"/>' +
      '<circle cx="60" cy="7" r="5" fill="#D62828"/><circle cx="0" cy="7" r="5" fill="#D62828"/><circle cx="120" cy="7" r="5" fill="#D62828"/></svg>';
    var g = document.createElement('div');
    g.className = 'nv-guirnalda'; g.setAttribute('aria-hidden', 'true');
    g.style.backgroundImage = 'url("data:image/svg+xml,' + encodeURIComponent(motif) + '")';
    // Les ampoules sont dans un 2e calque en HTML pour pouvoir clignoter (une image de fond ne s'anime pas)
    var nb = Math.ceil(Math.max(screen.width, screen.height, 2000) / 30), html = '';
    for (var k = 0; k < nb; k++) html += '<i class="nv-luz nv-b' + (k % 3) + '" style="left:' + (k * 30 + 15) + 'px;background:' + couleurs[k % couleurs.length] + '"></i>';
    g.innerHTML = html;
    return g;
  }

  /* ---------- Frise de décor sous les drapeaux ---------- */
  function frise() {
    var f = document.createElement('div');
    f.className = 'nv-frise'; f.setAttribute('aria-hidden', 'true');
    var ordre = ['flor', 'papanoel', 'pinata', 'pesebre', 'hallacas', 'reyes', 'uvas', 'flor'];
    var h = '<span class="nv-titre">¡Feliz Navidad y próspero Año Nuevo!</span><span class="nv-dibujos">';
    ordre.forEach(function (k, i) { h += '<span class="nv-dibujo nv-d' + (i % 4) + '" title="' + NOMS[k] + '">' + SVG[k] + '</span>'; });
    f.innerHTML = h + '</span>';
    return f;
  }

  /* ---------- Étoiles qui tombent doucement ---------- */
  function estrellas() {
    var e = document.createElement('div');
    e.className = 'nv-estrellas'; e.setAttribute('aria-hidden', 'true');
    var sym = ['✦', '✧', '❄', '★'], h = '';
    for (var i = 0; i < 12; i++) {
      h += '<span style="left:' + (Math.random() * 100).toFixed(1) + 'vw;animation-delay:' + (-Math.random() * 18).toFixed(1) + 's;animation-duration:' + (14 + Math.random() * 10).toFixed(1) + 's;font-size:' + (10 + Math.random() * 10).toFixed(0) + 'px">' + sym[i % sym.length] + '</span>';
    }
    e.innerHTML = h;
    return e;
  }

  var CSS = '' +
    '.nv-guirnalda{position:relative;height:36px;margin-bottom:-36px;z-index:6;pointer-events:none;background-repeat:repeat-x;overflow:hidden}' +
    '.nv-luz{position:absolute;top:16px;width:10px;height:15px;margin-left:-5px;border-radius:50% 50% 50% 50%/40% 40% 60% 60%;box-shadow:0 0 8px 2px currentColor;color:rgba(255,230,120,.7);animation:nv-brilla 1.8s ease-in-out infinite}' +
    '.nv-luz::before{content:"";position:absolute;left:2px;top:-4px;width:6px;height:5px;background:#333;border-radius:2px}' +
    '.nv-b1{animation-delay:.6s}.nv-b2{animation-delay:1.2s}' +
    '@keyframes nv-brilla{0%,100%{opacity:1;filter:brightness(1.15)}50%{opacity:.45;filter:brightness(.8)}}' +
    '.logo{position:relative}' +
    '.nv-gorro{position:absolute;left:-10px;top:-16px;width:48px;transform:rotate(-18deg);pointer-events:none;filter:drop-shadow(0 2px 2px rgba(0,0,0,.3))}' +
    '@media (max-width:560px){.nv-gorro{width:38px;left:-8px;top:-13px}}' +
    '.nv-frise{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px 18px;padding:8px 14px;background:linear-gradient(90deg,#1F6B33,#2F8F46 50%,#1F6B33);color:#fff;position:relative;z-index:4;box-shadow:inset 0 3px 0 #D62828,inset 0 -3px 0 #D62828}' +
    '.nv-titre{font-family:"Baloo 2",sans-serif;font-weight:800;font-size:1.15rem;text-shadow:0 2px 0 rgba(0,0,0,.25);white-space:nowrap}' +
    '.nv-dibujos{display:flex;gap:10px;align-items:flex-end}' +
    '.nv-dibujo{display:inline-block;width:52px;height:52px;filter:drop-shadow(0 2px 2px rgba(0,0,0,.25));animation:nv-baila 3s ease-in-out infinite;transform-origin:50% 100%}' +
    '.nv-dibujo svg{width:100%;height:100%;display:block}' +
    '.nv-d1{animation-delay:.4s}.nv-d2{animation-delay:.8s}.nv-d3{animation-delay:1.2s}' +
    '@keyframes nv-baila{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(4deg) translateY(-2px)}}' +
    '@media (max-width:560px){.nv-dibujo{width:30px;height:30px}.nv-dibujos{gap:6px}.nv-titre{font-size:1rem}}' +
    '.nv-estrellas{position:fixed;inset:0;pointer-events:none;z-index:50;overflow:hidden}' +
    '.nv-estrellas span{position:absolute;top:-30px;color:#FFC300;opacity:.75;text-shadow:0 0 6px rgba(255,195,0,.6);animation:nv-cae linear infinite}' +
    '.nv-estrellas span:nth-child(3n){color:#9ED8FF;text-shadow:0 0 6px rgba(158,216,255,.7)}' +
    '@keyframes nv-cae{0%{transform:translate(0,-30px) rotate(0)}50%{transform:translate(24px,50vh) rotate(180deg)}100%{transform:translate(-12px,105vh) rotate(360deg)}}' +
    '.pied{border-top:6px solid transparent;border-image:repeating-linear-gradient(90deg,#D62828 0 18px,#fff 18px 36px,#2F8F46 36px 54px,#fff 54px 72px) 6}' +
    '.nv-bouton{background:none;border:2px solid rgba(0,0,0,.12);border-radius:999px;padding:2px 12px;color:inherit;font-size:.9rem}' +
    '@media (prefers-reduced-motion:reduce){.nv-luz,.nv-dibujo{animation:none}.nv-estrellas{display:none}}' +
    '@media print{.nv-guirnalda,.nv-frise,.nv-estrellas,.nv-gorro,.nv-bouton{display:none!important}}' +
    'body.nv-off .nv-guirnalda,body.nv-off .nv-frise,body.nv-off .nv-estrellas,body.nv-off .nv-gorro{display:none}' +
    'body.nv-off .pied{border-top:0}';

  function installe() {
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    var entete = document.querySelector('.entete');
    if (entete) entete.parentNode.insertBefore(guirnalda(), entete.nextSibling);
    var logo = document.querySelector('.logo');
    if (logo) { var g = document.createElement('span'); g.className = 'nv-gorro'; g.setAttribute('aria-hidden', 'true'); g.innerHTML = SVG.gorro; logo.insertBefore(g, logo.firstChild); }
    var drapeaux = document.querySelector('.banderas');
    if (drapeaux) drapeaux.parentNode.insertBefore(frise(), drapeaux.nextSibling);
    document.body.appendChild(estrellas());
    var pied = document.querySelector('.pied');
    if (pied) {
      var b = document.createElement('button'); b.className = 'nv-bouton'; b.type = 'button';
      var maj = function () { var off = document.body.classList.contains('nv-off'); b.textContent = off ? '🎄 Remettre la déco de Noël' : '🎄 Masquer la déco de Noël'; };
      b.onclick = function () { var off = !document.body.classList.contains('nv-off'); document.body.classList.toggle('nv-off', off); ecrit(off); maj(); };
      if (lit()) document.body.classList.add('nv-off');
      maj(); pied.appendChild(b);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', installe); else installe();
})();
