/* =====================================================================
   Fiches pédagogiques d'apprentissage – module commun « classe »
   · syntaxe dans le brouillon de la Tarea en casa
   · encadré « En clase (brouillon) » sans correction (écoute + pistes)
   · élève identifié (classe + prénom), sauvegarde en ligne (Google Sheets)
   · séance en direct avec le professeur (code), mode miroir pour le prof
   ===================================================================== */
(function () {
  'use strict';
  if (window.__SV_CLASSE__) return; window.__SV_CLASSE__ = 1;

  /* ---------- réglages ---------- */
  var API_DEFAUT = 'https://script.google.com/macros/s/AKfycbwEe5XGCvpdz3xcWgB5Y0-Pyov1EqalILFTDhbyii-s3iBv8vanVoU1gb4CvrmgJNWP/exec'; // adresse du script Google (remplie après le déploiement)
  var API = (function () { try { var q = new URLSearchParams(location.search).get('api'); return q || localStorage.getItem('sv-api') || API_DEFAUT; } catch (e) { return API_DEFAUT; } })();
  var BASE = 'https://daftprof.github.io/sr.villarroel/';
  var LIBS = BASE + 'classe/net-libs.js';
  var NET_PREFIX = 'sv-fiches-';
  var MQTT_URLS = ['wss://broker.emqx.io:8084/mqtt', 'wss://broker.hivemq.com:8884/mqtt'];
  var PEER_OPTS = { debug: 0, config: { iceServers: [
    { urls: 'stun:stun.l.google.com:19302' }, { urls: 'stun:stun1.l.google.com:19302' },
    { urls: 'turn:openrelay.metered.ca:80', username: 'openrelayproject', credential: 'openrelayproject' },
    { urls: 'turn:openrelay.metered.ca:443', username: 'openrelayproject', credential: 'openrelayproject' },
    { urls: 'turn:openrelay.metered.ca:443?transport=tcp', username: 'openrelayproject', credential: 'openrelayproject' }] } };

  var QS = new URLSearchParams(location.search);
  if (QS.has('testbus')) window.SV_TEST_BUS = 1;
  if (QS.get('api')) { try { localStorage.setItem('sv-api', QS.get('api')); } catch (e) {} }
  var MIRROR = QS.has('mirror');
  var FILE = decodeURIComponent(location.pathname.split('/').pop() || 'fiche').replace(/\.html?$/i, '');
  var FID = FILE;
  var NIV = /^T_/i.test(FILE) ? 'T' : /^1_/.test(FILE) ? '1' : /^4e?_/i.test(FILE) ? '4' : /^5e?_/i.test(FILE) ? '5' : /negociacion|bachelor/i.test(FILE) ? 'B' : '';
  var CLASSES = { '5': ['5AF', '5C', '5D'], '4': ['4A', '4B', '4C'], '1': ['1BC'], 'T': ['TAB'], 'B': ['Bachelor'] };
  var CLS_LABEL = { '5AF': '5e A-F', '5C': '5e C', '5D': '5e D', '4A': '4e A', '4B': '4e B', '4C': '4e C', '1BC': '1re', 'TAB': 'Terminale', 'Bachelor': 'Bachelor' };

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  function lsGet(k, d) { try { var v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function rid(n) { return Math.random().toString(36).slice(2, 2 + (n || 8)); }
  var K = window.__SVK || {};
  var ST = K.store || null;
  var hasStore = !!(ST && ST.get);
  var sget = function (k) { return hasStore ? ST.get(k) : lsGet('sv-' + FID + k, null); };
  var sset = function (k, v) { if (MIRROR) return; if (hasStore) ST.set(k, v); else lsSet('sv-' + FID + k, v); };
  if (MIRROR && hasStore) { ST.set = function () {}; }
  var speak = function (t) { if (K.say) K.say(t, 'es'); else if (window.speechSynthesis) { speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(t); u.lang = 'es-ES'; u.rate = .9; speechSynthesis.speak(u); } };

  /* ---------- styles ---------- */
  var css = document.createElement('style');
  css.textContent = [
    '.e-sx{text-decoration:underline wavy #8e24aa;text-decoration-thickness:2px;text-underline-offset:3px;background:#f3e5f5}',
    '.hl .e-sx{color:transparent}',
    '.box.enclase{border-color:#1565c0;background:#eef5ff;display:block!important;overflow:visible!important}',
    /* certaines fiches ont déjà une classe .enclase en flex : le brouillon garde toute la largeur */
    '#enclase .hlwrap,#enclase .ec-note{display:block;width:100%;box-sizing:border-box}#enclase .sv-wt,#enclase .toolbar{width:100%;box-sizing:border-box}#enclase .hlwrap textarea.draft{width:100%;box-sizing:border-box}',
    '.box.enclase textarea:not(.draft){width:100%;font:inherit;font-size:calc(17px * var(--zoom,1));line-height:1.6;border:2px solid #90b4e6;border-radius:9px;padding:10px;background:#fff;resize:vertical;min-height:150px;box-sizing:border-box}',
    '.box.enclase .ec-pistes{margin-top:8px}',
    '.box.enclase .ec-pistes li{margin:4px 0}',
    '.box.enclase .ec-note{font-size:14px;color:#355;margin:4px 0 8px}',
    '.sv-pill{position:fixed;right:10px;top:var(--svtop,90px);z-index:9998;display:flex;gap:6px;align-items:center;font-family:inherit}',
    '.sv-pill button{font:inherit;font-size:14px;border:none;border-radius:999px;padding:8px 14px;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.2);background:#fff;color:#1a3a6b;font-weight:bold}',
    '.sv-pill button.live{background:#c62828;color:#fff}',
    '.sv-pill button.on{background:#2e7d32;color:#fff}',
    '.sv-dot{display:inline-block;width:9px;height:9px;border-radius:50%;background:#bbb;margin-right:5px;vertical-align:middle}',
    '.sv-dot.ok{background:#2e7d32}.sv-dot.wait{background:#f9a825}.sv-dot.ko{background:#c62828}',
    '.sv-modal{position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:9999;display:none;align-items:flex-start;justify-content:center;overflow:auto;padding:20px 10px}',
    '.sv-modal.on{display:flex}',
    '.sv-card{background:#fff;border-radius:14px;max-width:640px;width:100%;padding:18px 20px;box-shadow:0 10px 30px rgba(0,0,0,.3);font-size:16px}',
    '.sv-card h3{margin:0 0 8px;color:#1a3a6b}',
    '.sv-card .sv-g{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}',
    '.sv-card .sv-g button{font:inherit;font-size:15px;border:2px solid #c7d6ee;background:#f6f9ff;border-radius:10px;padding:8px 12px;cursor:pointer}',
    '.sv-card .sv-g button.sel{border-color:#1565c0;background:#1565c0;color:#fff}',
    '.sv-card .sv-act{display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end;margin-top:12px}',
    '.sv-card .sv-act button{font:inherit;border:none;border-radius:9px;padding:9px 16px;cursor:pointer;font-weight:bold}',
    '.sv-b1{background:#1565c0;color:#fff}.sv-b2{background:#e8edf5;color:#1a3a6b}.sv-b3{background:#c62828;color:#fff}',
    '.sv-card input.sv-code{font:inherit;font-size:22px;letter-spacing:4px;text-transform:uppercase;width:170px;padding:6px 10px;border:2px solid #90b4e6;border-radius:9px}',
    '.sv-muted{color:#666;font-size:14px}',
    '.sv-toast{position:fixed;left:50%;bottom:90px;transform:translateX(-50%);background:#1a3a6b;color:#fff;padding:10px 16px;border-radius:10px;z-index:10000;max-width:90vw;font-size:15px;display:none;box-shadow:0 4px 14px rgba(0,0,0,.3)}',
    '.sv-toast.on{display:block}',
    '.sv-watch{outline:4px solid #f9a825!important;outline-offset:2px}',
    'body.sv-mirror .sv-pill{display:none}',
    'body.sv-noaide #app input.gap,body.sv-noaide #app input.gap.ok,body.sv-noaide #app input.gap.ko,body.sv-noaide #app input.gap.acc{background:#fff!important;border-color:#b8c7e0!important;color:inherit!important;font-weight:normal!important}',
    'body.sv-noaide #app .fb,body.sv-noaide #app .vfr,body.sv-noaide #app [data-score]{visibility:hidden!important}',
    'body.sv-noaide .prod .fb{visibility:visible!important}',
    // compréhension (écoute / lecture) : jamais d'indicateur de bonne réponse, ni en classe ni à la maison, tant que le professeur n'a pas corrigé
    'body.sv-nocomp #app input.gap.ok:not(#qz input),body.sv-nocomp #app input.gap.ko:not(#qz input),body.sv-nocomp #app input.gap.acc:not(#qz input),body.sv-noaide #app input.gap.ok{background:#fffef5!important;border-color:#555!important;color:inherit!important;font-weight:normal!important}',
    'body.sv-nocomp .sv-cbox .fb,body.sv-nocomp .sv-cbox .vfr,body.sv-nocomp .sv-cbox [data-score],body.sv-nocomp #app table.vf .vfr{visibility:hidden!important}',
    'body.sv-nocomp .sv-cbox .prod .fb{visibility:visible!important}',
    '#app input.gap.long[data-must="[]"]{width:100%;max-width:100%;box-sizing:border-box;text-align:left;height:2.4em}',
    '.sv-fine{position:fixed;left:50%;top:12%;transform:translateX(-50%);width:min(680px,94vw);max-height:75vh;overflow:auto;z-index:10001;background:#fff;border:3px solid #1565c0;border-radius:14px;box-shadow:0 8px 30px rgba(0,0,0,.35);padding:14px 16px;font-size:16px;line-height:1.5}',
    '.sv-fine>button{float:right;border:0;background:#eee;border-radius:8px;padding:4px 10px;cursor:pointer}',
    '.box.sv-trace{border:2px solid #2e7d32;background:#f1f8e9}',
    '.box.sv-trace h3{margin:6px 0;color:#2e7d32;font-size:17px}',
    '.box.sv-trace .tx{line-height:1.9;font-size:17px}',
    '.box.sv-trace .legend{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 8px;font-size:13px}',
    '.box.sv-trace .legend span{padding:1px 6px}',
    '.box.sv-trace .tv{background:#ffe0b2;border-radius:3px;padding:0 2px;font-weight:bold}',
    '.box.sv-trace .tg0{border-bottom:3px solid #2e7dd7}.box.sv-trace .tg1{border-bottom:3px solid #d7432e}.box.sv-trace .tg2{border-bottom:3px solid #8e44ad}.box.sv-trace .tg3{border-bottom:3px solid #2ea44f}.box.sv-trace .tg4{border-bottom:3px solid #e08a00}',
    '.box.sv-corr{border:2px solid #1565c0;background:#f3f8ff}',
    '.sv-trace .btn,.sv-corr .btn{font:inherit;font-size:15px;border:1px solid #c7d6ee;border-radius:8px;background:#fff;color:#1a3a6b;font-weight:600;padding:5px 10px;cursor:pointer;margin-top:6px}',
    '.sv-g button.taken{opacity:.45;cursor:not-allowed;text-decoration:line-through}',
    '.sv-g button.taken small{text-decoration:none;font-size:12px}',
    '.sv-g button.pm{border-color:#f9a825!important;background:#fff8e1!important}',
    '.sv-conv{background:#6a1b9a!important}',
    '.sv-album{display:flex;flex-wrap:wrap;gap:10px;margin:10px 0;max-height:60vh;overflow:auto}',
    '.sv-gw{text-align:center;font-size:12px;width:100px}',
    '.sv-wincal div{animation:svpop 1s ease-out}',
    '@keyframes svpop{0%{transform:scale(.2) rotate(-30deg)}70%{transform:scale(1.15) rotate(6deg)}100%{transform:scale(1) rotate(0)}}',
    '.sv-gom{width:84px;height:84px;margin:0 auto;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#ffe082 60%,#ffb300);border:4px solid #fff;box-shadow:0 0 0 3px #f9a825,0 3px 8px rgba(0,0,0,.25);display:flex;flex-direction:column;align-items:center;justify-content:center;transform:rotate(-6deg)}',
    '.sv-gom span{font-size:36px;line-height:1}',
    '.sv-gom small{font-size:9.5px;font-weight:800;color:#5d4037;max-width:74px;line-height:1.05;margin-top:2px}',
    '.sv-pill [data-p="gom"]{background:#fff3c4;color:#7a5200}',
    '.sv-lock{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:9998;background:#c62828;color:#fff;font-weight:800;font-size:19px;padding:10px 20px;border-radius:14px;box-shadow:0 4px 14px rgba(0,0,0,.3);display:none}',
    'textarea.sv-locked{background:#f2f2f2!important;cursor:not-allowed}',
    '.sv-win{position:fixed;inset:0;z-index:10002;background:rgba(10,20,40,.75);color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;font-size:28px;gap:10px;cursor:pointer}',
    '.sv-win div{font-size:110px;animation:svpulse2 1s infinite}',
    '.sv-win small{font-size:18px;opacity:.9}',
    '@keyframes svpulse2{50%{transform:scale(1.15)}}',
    '.hl .pen-v{background:rgba(251,140,0,.38);border-radius:4px}',
    '.hl .pen-g{background:rgba(30,136,229,.30);border-radius:4px}',
    '.hl .e-sx{color:transparent}',
    '.sv-wt{display:flex;flex-wrap:wrap;gap:4px;align-items:center;margin:6px 0 2px}',
    '.sv-wt button{font:inherit;font-size:17px;min-width:36px;height:36px;border:1px solid #c7d6ee;border-radius:8px;background:#fff;cursor:pointer;padding:0 8px}',
    '.sv-wt .sv-acc{display:flex;flex-wrap:wrap;gap:3px}',
    '.sv-wt .sv-pens{display:flex;flex-wrap:wrap;gap:4px;margin-left:auto}',
    '.sv-wt .pv{background:#fff3e0;border-color:#fb8c00;font-size:14px}',
    '.sv-wt .pg{background:#e3f2fd;border-color:#64b5f6;font-size:14px}',
    '.box.enclase .hlwrap .hl,.box.enclase .hlwrap textarea{min-height:230px}',
    '.box.enclase .hlwrap textarea.draft{width:100%;box-sizing:border-box;background:transparent;outline:none}',
    '.box.enclase .hlwrap .hl{box-sizing:border-box}',
    '.sv-oblig{background:#fff8e1;border:2px solid #ffb300;border-radius:10px;padding:8px 10px;margin:6px 0 8px}',
    '.sv-ol{margin-top:5px;display:flex;flex-wrap:wrap;gap:5px;align-items:center}',
    '.sv-chip{display:inline-block;background:#fff;border:2px solid #ffcc80;border-radius:999px;padding:3px 10px;font-size:14.5px;cursor:pointer}',
    '.sv-chip.ok{background:#e8f5e9;border-color:#66bb6a;color:#1b5e20;font-weight:bold}',
    '.sv-chip.g{border-color:#90caf9;background:#e3f2fd;cursor:default}',
    '.sv-read{display:inline-flex;align-items:center;gap:2px;border:2px solid #9ec5f0;background:#eef6ff;border-radius:10px;padding:2px 6px;margin-right:6px;cursor:pointer;vertical-align:middle;font:inherit}',
    '.sv-read img.ic{margin:0!important}',
    '.sv-read span{font-size:15px}',
    '.svw{cursor:pointer;border-radius:3px}',
    '.svw:hover{background:#fff3c4}',
    '.sv-tip{position:absolute;z-index:10001;background:#1d2330;color:#fff;border-radius:8px;padding:6px 10px;font-size:15px;max-width:270px;display:none;box-shadow:0 4px 12px rgba(0,0,0,.3)}',
    '.sv-timer{position:fixed;top:calc(var(--svtop,60px) + 48px);right:10px;z-index:9999;background:#1a3a6b;color:#fff;font-weight:800;font-size:26px;padding:6px 18px;border-radius:14px;box-shadow:0 4px 14px rgba(0,0,0,.3);display:none}',
    '.sv-timer small{font-size:14px;font-weight:600;opacity:.9}',
    '.sv-timer.low{background:#e65100}',
    '.sv-timer.end{background:#c62828;animation:svpulse 1s infinite}',
    '.sv-timer.pause{opacity:.75}',
    '@keyframes svpulse{50%{transform:scale(1.08)}}',
    '.sv-remind{margin:6px 0 8px;padding:7px 10px;border-radius:9px;background:#eef7ee;border:1px solid #b9dcbb;font-size:14px}',
    '.sv-remind.on{background:#fff3e0;border:2px solid #fb8c00;font-size:15px}',
    '.sv-remind button{margin-left:6px}'
  ].join('\n');
  document.head.appendChild(css);
  if (MIRROR) document.body.classList.add('sv-mirror');

  function toast(t, ms) {
    var el = $('#sv-toast'); if (!el) { el = document.createElement('div'); el.id = 'sv-toast'; el.className = 'sv-toast'; document.body.appendChild(el); }
    el.textContent = t; el.classList.add('on'); clearTimeout(el._t); el._t = setTimeout(function () { el.classList.remove('on'); }, ms || 4500);
  }

  /* =====================================================================
     1. Syntaxe (règles intégrées)
     ===================================================================== */
  var D_SET = K.DSET || null;
  function kn(w) { w = (w || '').toLowerCase(); if (!w) return false; if (K.known) return K.known(w); return D_SET ? D_SET.has(w) : false; }
  var DET = {
    el: ['m', 's'], un: ['m', 's'], este: ['m', 's'], ese: ['m', 's'], aquel: ['m', 's'], del: ['m', 's'], al: ['m', 's'],
    la: ['f', 's'], una: ['f', 's'], esta: ['f', 's'], esa: ['f', 's'], aquella: ['f', 's'],
    los: ['m', 'p'], unos: ['m', 'p'], estos: ['m', 'p'], esos: ['m', 'p'], aquellos: ['m', 'p'],
    las: ['f', 'p'], unas: ['f', 'p'], estas: ['f', 'p'], esas: ['f', 'p'], aquellas: ['f', 'p']
  };
  var POSS = { mi: 's', tu: 's', su: 's', mis: 'p', tus: 'p', sus: 'p' };
  var INVAR = { lunes: 1, martes: 1, 'miércoles': 1, jueves: 1, viernes: 1, crisis: 1, 'análisis': 1, paraguas: 1, 'cumpleaños': 1, 'tenis': 1, 'virus': 1, 'autobús': 1, 'país': 1, 'mes': 1, 'compás': 1, 'gas': 1, 'dios': 1, 'adiós': 1, 'lápiz': 0, 'tos': 1, 'ciempiés': 1, 'atlas': 1, 'tórax': 1, 'interés': 1, 'inglés': 1, 'francés': 1, 'japonés': 1, 'portugués': 1, 'estrés': 1, 'revés': 1, 'ciprés': 1, 'después': 1, 'jamás': 1, 'más': 1, 'menos': 1, 'antes': 1, 'pues': 1, 'tras': 1, 'tres': 1, 'seis': 1, 'dos': 1 };
  var FEM_A_MASC = { 'día': 1, mapa: 1, problema: 1, tema: 1, sistema: 1, programa: 1, idioma: 1, clima: 1, planeta: 1, drama: 1, poema: 1, esquema: 1, dilema: 1, 'pijama': 1, sofá: 1, 'cometa': 0, 'telegrama': 1, 'crucigrama': 1, 'diploma': 1, 'emblema': 1, 'fantasma': 1, 'panorama': 1, 'lema': 1, 'enigma': 1, 'karma': 1, 'aroma': 1, 'idiota': 2, 'guía': 2, 'policía': 2, 'atleta': 2, 'deportista': 2, 'artista': 2, 'turista': 2, 'periodista': 2, 'dentista': 2, 'taxista': 2, 'pianista': 2, 'futbolista': 2, 'ciclista': 2, 'muralista': 2, 'activista': 2, 'feminista': 2, 'colega': 2, 'poeta': 2, 'pirata': 2, 'astronauta': 2, 'papa': 1, 'cura': 2, 'mañana': 2, 'tranvía': 1, 'vodka': 1, 'koala': 1, 'gorila': 1, 'puma': 1, 'yoga': 1, 'manga': 2, 'pizza': 0 };
  var FEM_O = { mano: 1, foto: 1, moto: 1, radio: 2, 'libido': 1, 'seo': 0, 'modelo': 2, 'testigo': 2, 'soprano': 2 };
  var EL_FEM = { agua: 1, aula: 1, arma: 1, 'águila': 1, hacha: 1, alma: 1, 'área': 1, hambre: 1, ave: 1, ala: 1, 'ama': 1, 'hada': 1, 'habla': 1, 'arpa': 1, 'asma': 1, 'aria': 1, 'ancla': 1, 'acta': 1, 'alba': 1, 'aura': 1 };
  var FEM_END = /(ción|sión|xión|dad|tad|tud|umbre|eza|triz|itis)$/;
  var MASC_END = /(aje|or|ón|án|ín|és|ema)$/;
  var MASC_EXC = { flor: 'f', labor: 'f', 'razón': 'f', 'canción': 'f', 'opinión': 'f', 'región': 'f', 'religión': 'f', 'estación': 'f', 'lección': 'f', 'pasión': 'f', 'televisión': 'f', 'imagen': 'f', 'sartén': 'f', 'sirena': 'f', 'mujer': 'f', 'gente': 'f', 'clase': 'f', 'calle': 'f', 'noche': 'f', 'tarde': 'f', 'leche': 'f', 'carne': 'f', 'nieve': 'f', 'fuente': 'f', 'llave': 'f', 'nave': 'f', 'frase': 'f', 'parte': 'f', 'muerte': 'f', 'suerte': 'f', 'serie': 'f', 'especie': 'f', 'superficie': 'f', 'torre': 'f', 'fiebre': 'f', 'sangre': 'f', 'madre': 'f', 'base': 'f', 'clave': 'f', 'corte': 0, 'mente': 'f', 'frente': 0, 'piel': 'f', 'sal': 'f', 'miel': 'f', 'cárcel': 'f', 'red': 'f', 'pared': 'f', 'sed': 'f', 'vez': 'f', 'voz': 'f', 'luz': 'f', 'paz': 'f', 'cruz': 'f', 'nariz': 'f', 'raíz': 'f', 'actriz': 'f', 'tos': 'f', 'col': 'f', 'ley': 'f', 'grey': 'f', 'mies': 'f', 'tribu': 'f', 'serie ': 'f' };
  var MASC_KNOWN = { coche: 'm', padre: 'm', hombre: 'm', nombre: 'm', 'árbol': 'm', 'papel': 'm', 'hotel': 'm', 'animal': 'm', 'restaurante': 'm', 'café': 'm', 'té': 'm', 'deporte': 'm', 'diente': 'm', 'puente': 'm', 'viaje': 'm', 'traje': 'm', 'equipo': 'm', 'pie': 'm', 'reloj': 'm', 'lápiz': 'm', 'pez': 'm', 'arroz': 'm', 'mes': 'm', 'país': 'm', 'jueves': 'm', 'lunes': 'm', 'martes': 'm', 'viernes': 'm', 'hambre': 0, 'cine': 'm', 'baile': 'm', 'parque': 'm', 'barrio': 'm', 'colegio': 'm', 'instituto': 'm', 'tren': 'm', 'avión': 'm', 'balón': 'm', 'jardín': 'm', 'amor': 'm', 'color': 'm', 'calor': 'm', 'mar': 0, 'arte': 0, 'sol': 'm', 'mural': 'm', 'cuadro': 'm', 'pintor': 'm', 'poder': 'm', 'rey': 'm', 'jefe': 'm', 'cliente': 0, 'estudiante': 0, 'cantante': 0, 'presidente': 'm', 'joven': 0, 'tigre': 'm', 'elefante': 'm', 'postre': 'm', 'aire': 'm', 'norte': 'm', 'sur': 'm', 'este': 'm', 'oeste': 'm', 'golpe': 'm', 'billete': 'm', 'chocolate': 'm', 'tomate': 'm', 'aceite': 'm', 'juguete': 'm', 'paquete': 'm', 'bosque': 'm', 'lago': 'm', 'mensaje': 'm', 'personaje': 'm', 'paisaje': 'm', 'idioma': 'm' };
  function nounGender(n) {
    var w = n.toLowerCase(), sg = w;
    if (MASC_EXC[w] !== undefined) return MASC_EXC[w] || null;
    if (MASC_KNOWN[w] !== undefined) return MASC_KNOWN[w] || null;
    if (FEM_A_MASC[sg] !== undefined) return FEM_A_MASC[sg] === 1 ? 'm' : FEM_A_MASC[sg] === 2 ? null : 'f';
    if (FEM_O[sg] !== undefined) return FEM_O[sg] === 1 ? 'f' : null;
    if (/(ista|ante|ente|iente)$/.test(sg)) return null;
    if (FEM_END.test(sg)) return 'f';
    if (/[^ií]o$/.test(sg) || /ío$/.test(sg)) return 'm';
    if (/a$/.test(sg)) return 'f';
    if (/(aje|ema)$/.test(sg)) return 'm';
    return null;
  }
  function singularOf(w) {
    var lw = w.toLowerCase();
    if (INVAR[lw] !== undefined) return null;
    if (/[^s]s$/.test(lw) || /ses$/.test(lw)) {
      if (/es$/.test(lw)) { var a = lw.slice(0, -2); if (a.length > 1 && kn(a)) return a; var a2 = a.replace(/c$/, 'z'); if (kn(a2)) return a2; }
      var b = lw.slice(0, -1); if (b.length > 1 && kn(b)) return b;
    }
    return null;
  }
  function pluralOf(w) { var lw = w.toLowerCase(); if (/[aeiouáéó]$/.test(lw)) return kn(lw + 's') ? lw + 's' : null; if (/z$/.test(lw)) return kn(lw.slice(0, -1) + 'ces') ? lw.slice(0, -1) + 'ces' : null; return kn(lw + 'es') ? lw + 'es' : null; }
  var COLORS = { rojo: 1, roja: 1, rojos: 1, rojas: 1, azul: 1, azules: 1, verde: 1, verdes: 1, amarillo: 1, amarilla: 1, amarillos: 1, amarillas: 1, negro: 1, negra: 1, negros: 1, negras: 1, blanco: 1, blanca: 1, blancos: 1, blancas: 1, gris: 1, grises: 1, morado: 1, morada: 1, marrón: 1, naranja: 1, rosa: 1, 'francés': 1, 'francesa': 1, 'franceses': 1, 'español': 1, 'española': 1, 'españoles': 1, 'mexicano': 1, 'mexicana': 1, 'mexicanos': 1, 'inglés': 1, 'inglesa': 1, 'alemán': 1, 'alemana': 1, 'italiano': 1, 'italiana': 1, 'europeo': 1, 'europea': 1, 'europeos': 1, 'colombiano': 1, 'colombiana': 1, 'argentino': 1, 'argentina': 0 };
  var CLIT_TRIG = { que: 1, no: 1, nadie: 1, nunca: 1, ya: 1, se: 1, me: 1, te: 1, nos: 1, os: 1, 'también': 1, tampoco: 1, yo: 1, 'tú': 1, 'él': 1, ella: 1, usted: 1, nosotros: 1, nosotras: 1, vosotros: 1, ellos: 1, ellas: 1, ustedes: 1, siempre: 1, todos: 1, 'sí': 1, si: 1, cuando: 1, donde: 1, como: 1 };
  var VERBISH = /(aba|abas|aban|ábamos|ía|ías|ían|íamos|aron|ieron|ará|erá|irá|arán|erán|irán|aré|eré|iré|aste|iste|amos|emos|imos|ó)$/;
  var COLOR_NOUN = { violeta: 1, naranja: 1, rosa: 1, lila: 1, rojo: 1, azul: 1, verde: 1, amarillo: 1, negro: 1, blanco: 1, gris: 1, morado: 1 };
  var NOT_NOUN = { y: 1, o: 1, e: 1, u: 1, que: 1, de: 1, en: 1, con: 1, por: 1, para: 1, a: 1, muy: 1, 'más': 1, menos: 1, no: 1, se: 1, me: 1, te: 1, le: 1, lo: 1, nos: 1, les: 1, es: 1, son: 1, 'está': 1, 'están': 1, era: 1, fue: 1, otro: 1, otra: 1, otros: 1, otras: 1, mismo: 1, misma: 1, todo: 1, toda: 1, todos: 1, todas: 1, primer: 1, primero: 1, primera: 1, 'último': 1, 'última': 1, segundo: 1, segunda: 1, gran: 1, buen: 1, mal: 1, nuevo: 1, nueva: 1, 'pequeño': 1, 'pequeña': 1, gran: 1, mejor: 1, peor: 1, cual: 1, cuales: 1, 'cuál': 1, 'qué': 1, poco: 1, poca: 1, mucho: 1, mucha: 1, muchos: 1, muchas: 1, cada: 1, tan: 1, tanto: 1, tanta: 1, sino: 1, pero: 1, si: 1, 'sí': 1 };
  var SUBJ = { yo: '1s', 'tú': '2s', tu: '2s?', 'él': '3s', ella: '3s', usted: '3s', nosotros: '1p', nosotras: '1p', vosotros: '2p', vosotras: '2p', ellos: '3p', ellas: '3p', ustedes: '3p' };
  var SKIP_AFTER_SUBJ = { no: 1, non: 1, me: 1, te: 1, se: 1, nos: 1, os: 1, lo: 1, la: 1, los: 1, las: 1, le: 1, les: 1, 'también': 1, tampoco: 1, siempre: 1, nunca: 1, ya: 1, 'todavía': 1, solo: 1, 'sólo': 1, casi: 1, a: 0 };
  var STOP_AFTER_SUBJ = { y: 1, o: 1, que: 1, pero: 1, de: 1, en: 1, con: 1, por: 1, para: 1, a: 1, 'sí': 1, mismo: 1, misma: 1, mismos: 1, mismas: 1, dos: 1, tres: 1, todos: 1, todas: 1, solos: 1, solas: 1, solo: 0, 'tampoco': 0, bien: 1, mal: 1, 'aquí': 1, 'allí': 1, 'también': 0, como: 1, cuando: 1, porque: 1, 'qué': 1, 'cómo': 1, si: 1, sino: 1, 'más': 1, menos: 1, muy: 1, ahora: 1, hoy: 1, entonces: 1 };
  var YO_IRR = { soy: 1, estoy: 1, voy: 1, doy: 1, he: 1, 'sé': 1, fui: 1, era: 1, iba: 1, 'veía': 1, tengo: 1, hago: 1, pongo: 1, salgo: 1, vengo: 1, digo: 1, traigo: 1, oigo: 1, conozco: 1, quepo: 1, valgo: 1, estuve: 1, tuve: 1, hice: 1, pude: 1, puse: 1, quise: 1, supe: 1, vine: 1, dije: 1, traje: 1, anduve: 1, hubo: 0, 'había': 1, 'podía': 1 };
  var EL_ONLY = { es: 1, 'está': 1, tiene: 1, va: 1, hace: 1, hay: 1, ha: 1, sabe: 1, puede: 1, quiere: 1, prefiere: 1, juega: 1, vive: 1, come: 1, habla: 1, pone: 1, sale: 1, viene: 1, dice: 1, piensa: 1, siente: 1, duerme: 1, vuelve: 1, empieza: 1, cuesta: 1, gusta: 1, encanta: 1, trabaja: 1, estudia: 1, lleva: 1, mira: 1, escucha: 1, escribe: 1, lee: 1, ve: 1, da: 1, sigue: 1, pide: 1 };
  var SER = { soy: 1, eres: 1, es: 1, somos: 1, sois: 1, son: 1, era: 1, eras: 1, 'éramos': 1, eran: 1, fue: 1, fueron: 1, 'será': 1, 'serán': 1 };
  var ESTARF = { estoy: 1, 'estás': 1, 'está': 1, estamos: 1, 'estáis': 1, 'están': 1, estaba: 1, estabas: 1, 'estábamos': 1, estaban: 1, estuvo: 1, estuve: 1 };
  var ESTADO = /^(cansad|enferm|content|enfadad|preocupad|ocupad|nervios|sentad|mojad|estresad|agotad|dormid|despiert|muert|vivo$|viva$|harto|harta|lleno|llena|vacío|vacía|abiert|cerrad|sucio|sucia|limpio|limpia|roto|rota|listo para)/;
  var CARACT = /^(alt[oa]s?|baj[oa]s?|guap[oa]s?|simpátic[oa]s?|inteligentes?|grandes?|pequeñ[oa]s?|rubi[oa]s?|moren[oa]s?|frances[ae]s?|francés|español[ae]?s?|mexican[oa]s?|ingles[ae]s?|inglés|estudiantes?|profesor[ae]?s?|médic[oa]s?|jóvenes?|joven|viej[oa]s?|feos?|feas?|delgad[oa]s?|gord[oa]s?|altos?)$/;
  var ADJ_MUY = /^(grandes?|pequeñ[oa]s?|bonit[oa]s?|guap[oa]s?|alt[oa]s?|baj[oa]s?|simpátic[oa]s?|interesantes?|importantes?|difícil(es)?|fácil(es)?|car[oa]s?|barat[oa]s?|buen[oa]s?|mal[oa]s?|divertid[oa]s?|aburrid[oa]s?|feliz|felices|trist[es]+|cansad[oa]s?|bien|mal|rápid[oa]s?|lent[oa]s?|famos[oa]s?|nuev[oa]s?|viej[oa]s?)$/;
  function personOf(v) {
    var w = v.toLowerCase();
    if (/mos$/.test(w)) return '1p';
    if (/(áis|éis|ís|ais|eis)$/.test(w) && w.length > 3) return '2p';
    if (/(n)$/.test(w) && w.length > 2) return '3p';
    if (/(aste|iste)$/.test(w)) return '2s';
    if (/s$/.test(w) && w.length > 2) return '2s';
    if (YO_IRR[w]) return '1s';
    if (/o$/.test(w)) return '1s';
    if (EL_ONLY[w]) return '3s';
    if (/[ae]$/.test(w) && !/(ía|aba|ara|iera|ase|iese|ere|are)$/.test(w) && kn(w.slice(0, -1) + 'o')) return '3s';
    if (/ó$/.test(w)) return '3s';
    return '';
  }
  var EXTRA_W = { hallaca: 1, hallacas: 1, aguinaldo: 1, aguinaldos: 1, parranda: 1, parrandas: 1, comecocos: 1, posada: 1, posadas: 1, 'buñuelo': 1, 'buñuelos': 1, turrones: 1, villancico: 1, villancicos: 1, nochebuena: 1, nochevieja: 1, roscón: 1 };
  function extraKnown(w) {
    var lw = (w || '').toLowerCase(); if (!lw) return false;
    if (EXTRA_W[lw]) return true;
    var m = lw.match(/^(.+?)(c?it[oa]s?|cit[oa]s?)$/);
    if (m) { var st = m[1]; if (kn(st) || kn(st + 'a') || kn(st + 'o') || kn(st + 'e') || kn(st.replace(/c$/, ''))) return true; }
    var E = [['ar', /(o|as|a|amos|áis|an|aba|abas|ábamos|aban|é|aste|ó|aron|ando|ado|ada|ados|adas|ar)$/], ['er', /(o|es|e|emos|éis|en|ía|ías|íamos|ían|í|iste|ió|ieron|iendo|ido|ida|idos|idas|er)$/], ['ir', /(o|es|e|imos|ís|en|ía|ías|íamos|ían|í|iste|ió|ieron|iendo|ido|ida|idos|idas|ir)$/]];
    for (var i = 0; i < E.length; i++) { var mm = lw.match(E[i][1]); if (mm) { var stem = lw.slice(0, -mm[1].length); if (stem.length > 2 && kn(stem + E[i][0])) return true; } }
    return false;
  }
  var START_COMMON = {}; ('cuando donde como si que porque pero y e o u ni luego hoy mañana ayer ahora entonces aquí allí ahí allá después antes primero segundo tercero finalmente también tampoco además siempre nunca jamás ya sí no en con para por de a al del sin según hacia hasta desde entre sobre bajo cómo dónde qué quién cuánto cuánta cuál mucha mucho poca poco cada toda todo otra otro esta este esa ese aquella aquel cierto cierta ninguna ninguno alguna alguno nadie nada algo uno una el la lo un gran buen mal mejor peor solo sólo casi muy tan bien mal quizás quizá tal así claro bueno vale hola adiós gracias perdón').split(' ').forEach(function (w) { START_COMMON[w] = 1; });
  var NAMES = (function () {
    var set = {}, tx = ((document.getElementById('app') || document.body).innerText || '');
    var re = /([^.!?¿¡\n:;«"—]\s+)([A-ZÁÉÍÓÚÑ][a-záéíóúñü]+)/g, m;
    while ((m = re.exec(tx))) set[m[2].toLowerCase()] = 1;
    var caps = {}, low = {}, r2 = /[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/g;
    while ((m = r2.exec(tx))) { var w = m[0]; if (w[0] !== w[0].toLowerCase()) caps[w.toLowerCase()] = 1; else low[w] = 1; }
    Object.keys(caps).forEach(function (w) { if (!low[w] && w.length > 1 && !SUBJ[w] && !DET[w] && !POSS[w]) set[w] = 1; });
    return set;
  })();
  var DIPH_BAD = (function () {
    var V = { querer: ['quier', 'quer'], poder: ['pued', 'pod'], jugar: ['jueg', 'jug'], preferir: ['prefier', 'prefer'], dormir: ['duerm', 'dorm'], pensar: ['piens', 'pens'],
      volver: ['vuelv', 'volv'], sentir: ['sient', 'sent'], entender: ['entiend', 'entend'], empezar: ['empiez', 'empez'], cerrar: ['cierr', 'cerr'], encontrar: ['encuentr', 'encontr'],
      contar: ['cuent', 'cont'], 'soñar': ['sueñ', 'soñ'], recordar: ['recuerd', 'record'], costar: ['cuest', 'cost'], perder: ['pierd', 'perd'], despertar: ['despiert', 'despert'],
      acostar: ['acuest', 'acost'], mover: ['muev', 'mov'], volar: ['vuel', 'vol'], merendar: ['meriend', 'merend'], tener: ['tien', 'ten'], venir: ['vien', 'ven'], colgar: ['cuelg', 'colg'], almorzar: ['almuerz', 'almorz'], llover: ['lluev', 'llov'], nevar: ['niev', 'nev'] };
    var bad = {}, SKIP = { jugo: 1, costa: 1, costas: 1, pode: 0, ven: 1, vene: 0, nevas: 0, cont: 1, vola: 0, volo: 1, mova: 1 };
    Object.keys(V).forEach(function (inf) {
      var ar = /ar$/.test(inf), ir = /ir$/.test(inf), L = V[inf][0], S = V[inf][1];
      var ends = ar ? ['as', 'a', 'an'] : ['es', 'e', 'en'];
      if (!ar) ends.push('o');
      if (inf === 'tener' || inf === 'venir') ends = ['es', 'e', 'en'];
      ends.forEach(function (en) { var w = S + en, ok = L + en; if (!SKIP[w]) bad[w] = ok; });
    });
    bad.teno = 'tengo'; bad.veno = 'vengo';
    return bad;
  })();
  var NOT_INF_C = {}; 'lugar mar bar par ayer mujer placer hogar azúcar dólar collar militar popular familiar particular escolar cáncer carácter taller alfiler señor color amor dolor mayor menor mejor peor calor olor flor favor sabor exterior interior primer tercer cualquier alrededor pilar altar líder'.split(' ').forEach(function (w) { NOT_INF_C[w] = 1; });
  var PERS_FR = { '1s': 'yo', '2s': 'tú', '3s': 'él / ella', '1p': 'nosotros', '2p': 'vosotros', '3p': 'ellos / ellas' };
  function syntaxe(text) {
    var out = [], toks = [], re = /[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+|\d+|[^\sA-Za-zÁÉÍÓÚÜÑáéíóúüñ\d]/g, m;
    while ((m = re.exec(text))) toks.push({ t: m[0], s: m.index, e: m.index + m[0].length, w: /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+$/.test(m[0]), n: /^\d+$/.test(m[0]) });
    var W = toks.filter(function (t) { return t.w || t.n; });
    function adj(a, b) { return a && b && !/[.!?,;:¿¡—\n()«»"→…]/.test(text.slice(a.e, b.s)); }
    function four(w) { var st = w.replace(/[oa]s?$/, ''); return kn(st + 'o') && kn(st + 'a') && kn(st + 'os') && kn(st + 'as'); }
    function add(a, b, msg) { out.push({ s: a.s, e: b.e, type: 'sx', msg: msg }); }
    for (var i = 0; i < W.length; i++) {
      var t = W[i], lw = t.t.toLowerCase(), nx = W[i + 1], nx2 = W[i + 2], pv = W[i - 1];
      var nl = nx ? nx.t.toLowerCase() : '', nl2 = nx2 ? nx2.t.toLowerCase() : '', pl = pv ? pv.t.toLowerCase() : '';
      var proper = nx && nx.t[0] !== nx.t[0].toLowerCase() && nx.t[0] !== nl[0] ? true : false;
      // déterminant + nom : genre et nombre
      var clit = /^(la|las|los|lo)$/.test(lw) && (CLIT_TRIG[pl] || (nx && VERBISH.test(nl)));
      if (DET[lw] && !clit && nx && adj(t, nx) && nx.w && !proper && !NOT_NOUN[nl] && kn(nl)) {
        var g = DET[lw][0], n = DET[lw][1];
        if (COLORS[nl] && nx2 && adj(nx, nx2) && nx2.w && kn(nl2) && !NOT_NOUN[nl2] && !COLORS[nl2] && nounGender(nl2) && !/^(y|o|de|que)$/.test(nl2)) {
          add(nx, nx2, 'Ordre des mots : en espagnol, la couleur ou la nationalité se place après le nom (« ' + lw + ' ' + nl2 + ' ' + nl + ' »).');
        } else {
          var sg = singularOf(nl), isPl = !!sg, base = sg || nl;
          if (n === 'p' && !isPl && INVAR[nl] === undefined && pluralOf(nl)) add(t, nx, 'Accord : « ' + lw + ' » est au pluriel, le nom aussi (« ' + pluralOf(nl) + ' »).');
          else if (n === 's' && isPl && lw !== 'al' && lw !== 'del') add(t, nx, 'Accord : « ' + lw + ' » est au singulier, mais « ' + nl + ' » est au pluriel.');
          else {
            var gn = nounGender(base);
            if (gn && gn !== g && !COLOR_NOUN[base] && !(g === 'm' && (lw === 'el' || lw === 'un' || lw === 'del' || lw === 'al') && EL_FEM[base])) {
              var good = { el: 'la', la: 'el', un: 'una', una: 'un', los: 'las', las: 'los', unos: 'unas', unas: 'unos', este: 'esta', esta: 'este', estos: 'estas', estas: 'estos', ese: 'esa', esa: 'ese', esos: 'esas', esas: 'esos', del: 'de la', al: 'a la', aquel: 'aquella', aquella: 'aquel' }[lw];
              add(t, nx, 'Accord : « ' + nl + ' » est ' + (gn === 'f' ? 'féminin' : 'masculin') + ' → « ' + good + ' ' + nl + ' ».');
            } else if (gn && nx2 && adj(nx, nx2) && nx2.w && nl2.length >= 4 && !DET[nl2] && !EL_ONLY[nl2] && !SER[nl2] && !ESTARF[nl2] && !VERBISH.test(nl2) && /[oa]s?$/.test(nl2) && kn(nl2)) {
              // nom + adjectif
              var aEnd = nl2.match(/([oa])(s?)$/), want = (gn === 'f' ? 'a' : 'o') + (isPl ? 's' : '');
              var alt = nl2.replace(/[oa]s?$/, want);
              if (alt !== nl2 && four(nl2) && !NOT_NOUN[nl2]) add(nx, nx2, 'Accord : l\'adjectif s\'accorde avec « ' + nl + ' » → « ' + alt + ' ».');
            }
          }
        }
      }
      // det + nom + es/está/son… + adjectif (accord de l'attribut)
      if (DET[lw] && !clit && !proper && pl !== 'de' && pl !== 'del' && nx && nx2 && W[i + 3] && adj(t, nx) && adj(nx, nx2) && adj(nx2, W[i + 3]) && kn(nl) && !NOT_NOUN[nl] && /^(es|está|era|estaba|son|están|eran|estaban|parece|parecen)$/.test(nl2)) {
        var at = W[i + 3], al = at.t.toLowerCase(), gn2 = nounGender(singularOf(nl) || nl), pl2 = !!singularOf(nl);
        if (gn2 && al.length >= 4 && !/^(solo|sólo|mucho|poco|todo|tanto|medio|demasiado)$/.test(al) && /[oa]s?$/.test(al) && kn(al) && !VERBISH.test(al) && !CARACT.test('x')) {
          var want2 = (gn2 === 'f' ? 'a' : 'o') + (pl2 ? 's' : ''), alt2 = al.replace(/[oa]s?$/, want2);
          if (alt2 !== al && four(al)) add(nx2, at, 'Accord : « ' + nl + ' » est ' + (gn2 === 'f' ? 'féminin' : 'masculin') + (pl2 ? ' pluriel' : '') + ' → « ' + alt2 + ' ».');
        }
      }
      // article + possessif
      if ((lw === 'el' || lw === 'la' || lw === 'los' || lw === 'las') && POSS[nl] && adj(t, nx)) add(t, nx, 'On ne met pas d\'article devant « ' + nl + ' » : écris seulement « ' + nl + ' … ».');
      // possessif + nom : nombre
      if (POSS[lw] && nx && adj(t, nx) && nx.w && kn(nl) && !NOT_NOUN[nl] && !proper) {
        var sgp = singularOf(nl);
        if (POSS[lw] === 's' && sgp) add(t, nx, 'Accord : nom au pluriel → « ' + lw + 's ' + nl + ' ».');
        if (POSS[lw] === 'p' && !sgp && INVAR[nl] === undefined && pluralOf(nl)) add(t, nx, 'Accord : « ' + lw + ' » est au pluriel → « ' + lw.slice(0, -1) + ' ' + nl + ' » ou « ' + lw + ' ' + pluralOf(nl) + ' ».');
      }
      // sujet + verbe
      if (SUBJ[lw] && SUBJ[lw] !== '2s?' && nx && adj(t, nx) && !(pv && adj(pv, t) && /^(y|e|ni|o)$/.test(pl))) {
        var j = i + 1; while (W[j] && SKIP_AFTER_SUBJ[W[j].t.toLowerCase()] && adj(W[j - 1], W[j])) j++;
        var v = W[j];
        if (v && v.w && adj(W[j - 1], v) && !STOP_AFTER_SUBJ[v.t.toLowerCase()] && kn(v.t) && v.t[0] === v.t[0].toLowerCase()) {
          var vp = personOf(v.t), sp = SUBJ[lw];
          if (vp && vp !== sp && !(sp === '1s' && vp === '3s' && !EL_ONLY[v.t.toLowerCase()] && !/[ae]$/.test(v.t.toLowerCase())) && !(sp === '3s' && vp === '1s' && /^(he|era|iba|había|podía|tenía|quería|estaba|fui)$/.test(v.t.toLowerCase())) && !(sp === '1s' && vp === '3s' && /(ía|aba)$/.test(v.t.toLowerCase())))
            add(t, v, 'Le verbe ne correspond pas au sujet « ' + lw + ' » : il faut la forme de « ' + PERS_FR[sp] + ' » (ici : ' + PERS_FR[vp] + ').');
        }
      }
      // groupe nominal sujet (nom propre, déterminant/possessif + nom) + verbe
      (function () {
        var sp = '', k = -1, start = t;
        var sentStart = !pv || /[.!?¿¡\n:;]/.test(text.slice(pv.e, t.s));
        var isName = t.w && t.t[0] !== t.t[0].toLowerCase() && !SUBJ[lw] && !DET[lw] && !POSS[lw] && (!kn(lw) || NAMES[lw] || !sentStart || (!START_COMMON[lw] && !/(s|mente)$/.test(lw) && !SER[lw] && !ESTARF[lw] && !EL_ONLY[lw] && !personOf(lw))) && t.t.length > 1 && !(pv && adj(pv, t) && (DET[pl] || POSS[pl] || /^(de|del|y|e|o|u|ni|a|al|con|para|por|en|sin|que)$/.test(pl)));
        if (isName && !(pv && adj(pv, t) && pv.t[0] !== pv.t[0].toLowerCase() && !sentStart)) {
          k = i + 1; while (W[k] && adj(W[k - 1], W[k]) && W[k].w && W[k].t[0] !== W[k].t[0].toLowerCase()) k++;
          sp = '3s';
          if (W[k] && /^(y|e|ni|o)$/i.test(W[k].t) && adj(W[k - 1], W[k])) return;
        } else if ((DET[lw] || POSS[lw]) && !clit && nx && adj(t, nx) && nx.w && !proper && kn(nl) && !NOT_NOUN[nl] && (sentStart || /^(que|pero|porque|cuando|si)$/.test(pl) || /[,]/.test(text.slice(pv.e, t.s)))) {
          var plur = DET[lw] ? DET[lw][1] === 'p' : POSS[lw] === 'p';
          if (lw === 'el' || lw === 'la' || lw === 'los' || lw === 'las' || !DET[lw] || true) { sp = plur ? '3p' : '3s'; k = i + 2; }
          if (nl === 'gente') sp = '3s';
        }
        if (!sp || !W[k] || !adj(W[k - 1], W[k])) return;
        while (W[k] && SKIP_AFTER_SUBJ[W[k].t.toLowerCase()] && adj(W[k - 1], W[k])) k++;
        var v = W[k]; if (!v || !v.w || !adj(W[k - 1], v)) return;
        var vl = v.t.toLowerCase();
        if (STOP_AFTER_SUBJ[vl] || v.t[0] !== vl[0] || !kn(vl) || DET[vl] || POSS[vl] || NOT_NOUN[vl] && !SER[vl] && !ESTARF[vl]) return;
        var vp = personOf(vl);
        if (!(vp === '3s' || vp === '3p') || vp === sp) return;
        if (vp === '3p' && !/(an|en|án|én)$/.test(vl)) return;
        if (vp === '3s' && !(EL_ONLY[vl] || SER[vl] || ESTARF[vl] || /[aeó]$/.test(vl))) return;
        var subjEnd = W[k - 1]; var kk = k - 1; while (kk > i && SKIP_AFTER_SUBJ[W[kk].t.toLowerCase()]) kk--; add(v, v, 'Le verbe ne correspond pas au sujet : « ' + text.slice(start.s, W[kk].e) + ' » est ' + (sp === '3s' ? 'singulier (comme él / ella)' : 'pluriel (comme ellos / ellas)') + ', le verbe aussi.');
      })();
      // verbe non conjugué, préposition oubliée
      var INFV = function (w) { var l = (w || '').toLowerCase().replace(/(se|me|te|lo|la|le|nos)$/, function (c, x, i, all) { return all.length - c.length > 3 ? '' : c; }); return /^[a-záéíóúñ]{2,}(ar|er|ir)$/.test(l) && !NOT_INF_C[l] && kn(l); };
      if (SUBJ[lw] && SUBJ[lw] !== '2s?' && nx && adj(t, nx) && nx.w) {
        var jj = i + 1; while (W[jj] && /^(no|también|tampoco|siempre|nunca|me|te|se|nos|os)$/.test(W[jj].t.toLowerCase()) && adj(W[jj - 1], W[jj])) jj++;
        var vv = W[jj]; if (vv && vv.w && adj(W[jj - 1], vv) && INFV(vv.t)) add(vv, vv, 'Le verbe n\'est pas conjugué : après « ' + lw + ' », conjugue « ' + vv.t.toLowerCase() + ' » (ex. : yo hablo, él habla).');
      }
      if (/^(voy|vas|va|vamos|vais|van|iba|ibas|íbamos|iban)$/.test(lw) && nx && adj(t, nx) && INFV(nx.t)) add(t, nx, 'Il manque « a » : ir a + infinitif (voy a ' + nl + ').');
      if (/^(tengo|tienes|tiene|tenemos|tenéis|tienen|tenía|tenías|tenían|tuve|tuvo)$/.test(lw) && nx && adj(t, nx) && INFV(nx.t)) add(t, nx, 'Il manque « que » : tener que + infinitif (tengo que ' + nl + ').');
      if (/^(empiez|empez|comienz|comenz|aprend|ayud|enseñ|vuelv|volv)[a-záéíóú]*$/.test(lw) && !DET[pl] && nx && adj(t, nx) && INFV(nx.t)) add(t, nx, 'Il manque « a » : ' + lw + ' a + infinitif.');
      if (/^(acab)[a-záéíóú]*$/.test(lw) && nx && adj(t, nx) && INFV(nx.t)) add(t, nx, 'Il manque « de » : acabar de + infinitif.');
      if (/^(antes|después)$/.test(lw) && nx && adj(t, nx) && INFV(nx.t)) add(t, nx, 'Il manque « de » : ' + lw + ' de + infinitif.');
      if (/^(voy|vas|va|vamos|vais|van|fui|fue|fuimos|fueron|llego|llega|llegan|viajo|viaja|viajan|vuelvo|vuelve)$/.test(lw) && nx && adj(t, nx) && (/^(casa|clase|clases)$/.test(nl) || (nx.w && nx.t[0] !== nl[0] && !SUBJ[nl]))) add(t, nx, 'Il manque la préposition « a » (voy a ' + nx.t + ').');
      if (lw === 'en' && nx && adj(t, nx) && /^(lunes|martes|miércoles|jueves|viernes|sábado|domingo|sábados|domingos)$/.test(nl)) add(t, nx, 'Les jours : « el ' + nl + ' » (sans « en »).');
      if (/^(gusto|gustas|gustamos|gustáis|encanto|encantas)$/.test(lw) && /^(me|te|le|nos|os|les)$/.test(pl) && adj(pv, t)) add(t, t, 'Avec gustar, le verbe s\'accorde avec la chose aimée : ' + pl + ' gusta (un nom singulier, un verbe) / ' + pl + ' gustan (un nom pluriel).');
      // mots français
      var FRW = { non: 'no', oui: 'sí', mais: 'pero', avec: 'con', pour: 'para', 'très': 'muy', aussi: 'también', et: 'y', parce: 'porque', est: 'es / está', je: 'yo', il: 'él', elle: 'ella', nous: 'nosotros', vous: 'vosotros', ils: 'ellos', elles: 'ellas', le: 0, les: 0 };
      if (FRW[lw]) add(t, t, '« ' + t.t + ' » est un mot français. En espagnol : « ' + FRW[lw] + ' ».');
      // verbes à diphtongue écrits sans diphtongue
      if (DIPH_BAD[lw]) add(t, t, 'Verbe à diphtongue : écris « ' + DIPH_BAD[lw] + ' ».');
      // ser / estar
      if (ESTARF[lw] && nx && adj(t, nx) && CARACT.test(nl) && !ESTADO.test(nl)) add(t, nx, 'Une caractéristique (nationalité, profession, description) → ser, pas estar.');
      if (SER[lw] && nx && adj(t, nx) && ESTADO.test(nl)) add(t, nx, 'Un état passager (cansado, enfermo, contento…) → estar, pas ser.');
      if (SER[lw] && nx && nx.n && nx2 && /^años?$/.test(nl2) && adj(nx, nx2)) add(t, nx2, 'L\'âge : on dit « tener … años » (tengo 15 años), pas ser.');
      // hay + article défini
      if (lw === 'hay' && nx && adj(t, nx) && /^(el|la|los|las)$/.test(nl)) add(t, nx, 'Après « hay », pas d\'article défini : « hay un / una / unos… » ou « hay » + nom.');
      // double négation mal placée
      if (/^(nadie|nunca|tampoco|nada|ninguno|ninguna|jamás)$/.test(lw) && nl === 'no' && adj(t, nx) && (!pv || /[.!?¿¡\n]/.test(text.slice(pv.e, t.s)) || !adj(pv, t) || /^(y|pero|que)$/.test(pl))) add(t, nx, 'Quand « ' + lw + ' » est avant le verbe, on n\'ajoute pas « no ».');
      // más mejor
      if (lw === 'más' && /^(mejor|mejores|peor|peores|mayor|mayores|menor|menores)$/.test(nl) && adj(t, nx)) add(t, nx, 'On ne dit pas « más ' + nl + ' » : « ' + nl + ' » suffit.');
      // mucho + adjectif
      if (/^(mucho|mucha)$/.test(lw) && nx && adj(t, nx) && ADJ_MUY.test(nl)) add(t, nx, 'Devant un adjectif : « muy » (muy ' + nl + '), pas « ' + lw + ' ».');
      // la gente son
      if (lw === 'gente' && nx && adj(t, nx) && /^(son|están|tienen|van|hacen|piensan|creen|dicen|viven|quieren)$/.test(nl)) add(t, nx, '« La gente » est singulier : le verbe aussi (« ' + ({ son: 'es', 'están': 'está', tienen: 'tiene', van: 'va', hacen: 'hace', piensan: 'piensa', creen: 'cree', dicen: 'dice', viven: 'vive', quieren: 'quiere' }[nl]) + ' »).');
    }
    return out;
  }

  /* ---------- ponctuation : on attend que la phrase soit finie ----------
     Pendant que l'élève écrit sa phrase, pas de reproche sur le point final, ni sur « ? » / « ! » qui ne sont pas encore fermés,
     ni sur le mot qu'il est en train de taper. La phrase est « finie » quand il met . ? ! …, passe à la ligne ou quitte la case. */
  var TYPING = null;
  var QSTART = /^(qué|cómo|dónde|cuándo|cuánto|cuánta|cuántos|cuántas|quién|quiénes|cuál|cuáles|adónde)$/i;
  function finFiltre(text, res) {
    var out = res;
    if (TYPING && TYPING.v === text) {
      var pos = TYPING.pos, ls = text.lastIndexOf('\n', pos - 1) + 1, le = text.indexOf('\n', pos); if (le < 0) le = text.length;
      var before = text.slice(ls, pos), m = before.match(/^[\s\S]*[.!?…]/), ss = ls + (m ? m[0].length : 0);
      var rest = text.slice(pos, le), open = !/[.!?…]/.test(rest);
      out = res.filter(function (x) {
        if (x.e === pos || (x.s <= pos && x.e >= pos)) { if (x.type === 'sp' || x.type === 'ac') return false; }
        if (open && x.type === 'pu' && x.s >= ss && x.s <= le && !/Majuscule/.test(x.msg)) return false;
        return true;
      });
    }
    // une question commencée sans « ¿ » (phrase finie seulement)
    var re = /[^.!?…\n]+([.!?…]|\n|$)/g, mm;
    while ((mm = re.exec(text))) {
      if (!mm[0].trim()) { if (re.lastIndex === mm.index) re.lastIndex++; continue; }
      var st = mm.index, seg = mm[0], end = st + seg.length;
      var closed = /[.!?…\n]$/.test(seg) || !(TYPING && TYPING.v === text && TYPING.pos >= st && TYPING.pos <= end);
      var w = seg.match(/^\s*[«"(]?\s*([A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+)/);
      if (closed && w && QSTART.test(w[1]) && seg.indexOf('¿') < 0 && seg.indexOf('?') < 0) {
        var ws = st + seg.indexOf(w[1]);
        if (!out.some(function (x) { return x.s <= ws && x.e > ws; })) out.push({ s: ws, e: ws + w[1].length, type: 'pu', msg: 'C\'est une question ? Commence par « ¿ » et termine par « ? » (¿' + w[1] + '…?).' });
      }
      if (re.lastIndex === mm.index) re.lastIndex++;
    }
    out.sort(function (a, b) { return a.s - b.s; });
    return out;
  }
  function majTyping(t) {
    var p = t.closest('.prod'); if (!p) return;
    TYPING = { v: t.value, pos: t.selectionEnd || 0 };
  }
  document.addEventListener('input', function (e) { var t = e.target; if (t && t.matches && t.matches('.prod .ptext textarea')) majTyping(t); }, true);
  ['keyup', 'click'].forEach(function (ev) { document.addEventListener(ev, function (e) { var t = e.target; if (t && t.matches && t.matches('.prod .ptext textarea') && document.activeElement === t) majTyping(t); }, true); });
  document.addEventListener('focusout', function (e) { var t = e.target; if (!t || !t.matches || !t.matches('.prod .ptext textarea')) return; TYPING = null; var p = t.closest('.prod'); if (p && K.getL) setTimeout(function () { try { K.getL()(p.dataset.p); } catch (er) {} }, 30); }, true);
  window.SV_syntaxe = syntaxe;
  if (!MIRROR || true) {
    if (K.getA) {
      var _an = K.getA();
      K.setA(function (text) {
        var base = (_an(text) || []).filter(function (x) { return !(x.type === 'sp' && extraKnown(text.slice(x.s, x.e))); });
        var extra = [];
        try { extra = syntaxe(text); } catch (e) { extra = []; }
        extra.forEach(function (x) { if (!base.some(function (b) { return x.s < b.e && b.s < x.e; })) base.push(x); });
        base.sort(function (a, b) { return a.s - b.s || b.e - a.e; });
        var res = [], lastE = -1; base.forEach(function (x) { if (x.s >= lastE) { res.push(x); lastE = x.e; } });
        return finFiltre(text, res);
      });
    }
    if (K.getL) {
      var _lc = K.getL();
      K.setL(function (i) {
        _lc(i);
        $$('.prod[data-p="' + i + '"] .ptext textarea').forEach(function (t) { var tx = t.value; renderHL(t, tx.trim() && K.getA ? K.getA()(tx) : []); });
        var box = document.querySelector('[data-cbox="' + i + '"]');
        if (box) { var ok = box.querySelector('.fb.ok'); if (ok) ok.innerHTML = '✅ Je ne vois pas d\'erreur. Relis quand même ton texte : je repère les fautes fréquentes (orthographe, accents, accords, sujet-verbe, ser/estar…), pas toutes.'; }
      });
      $$('.prod').forEach(function (p) { try { K.getL()(p.dataset.p); } catch (e) {} });
    }
  }
  // légende : ajouter « syntaxe »
  $$('.prod').forEach(function (p) {
    var g = $('.e-gr', p);
    if (g && !$('.e-sx', g.parentNode)) { var s = document.createElement('span'); s.className = 'e-sx'; s.textContent = 'syntaxe (accords, ordre des mots)'; g.parentNode.insertBefore(document.createTextNode(' '), g.nextSibling); g.parentNode.insertBefore(s, g.nextSibling.nextSibling); }
  });

  /* =====================================================================
     2. Encadré « En clase (brouillon) »
     ===================================================================== */
  var DD = K.D || null;
  var strip = function (h) { var d = document.createElement('div'); d.innerHTML = h || ''; return (d.textContent || '').replace(/\s+/g, ' ').trim(); };
  function pistes() {
    var L = [];
    if (DD && DD.cons && DD.cons.length) L.push('Relis la consigne : <i>' + esc(strip(DD.cons[DD.cons.length - 1].es)) + '</i> Qui parle ? À qui ? Combien de phrases ?');
    if (DD && DD.gram && DD.gram.es) L.push('Utilise la grammaire exigée : <b>' + esc(strip(DD.gram.es)) + '</b>');
    var starts = [];
    if (DD && DD.tools) DD.tools.forEach(function (g) { (g.items || []).forEach(function (x) { if (starts.length < 6) starts.push(Array.isArray(x) ? x[0] : (x.es || x)); }); });
    if (starts.length) L.push('Des débuts de phrases pour t\'aider : ' + starts.map(function (s) { return '<span class="ec-start">« ' + esc(strip(s)) + ' »</span>'; }).join(' · '));
    var voc = [];
    if (DD && DD.vocab) DD.vocab.forEach(function (set) { (set.cats || []).forEach(function (c) { (c.items || []).forEach(function (it) { voc.push(it.es); }); }); });
    if (voc.length) { var pick = []; for (var k = 0; k < voc.length && pick.length < 4; k += Math.max(1, Math.floor(voc.length / 4))) pick.push(voc[k]); L.push('Place au moins 3 mots du vocabulaire de l\'Etapa, par exemple : <b>' + pick.map(esc).join(', ') + '</b>.'); }
    L.push('Relis-toi à voix haute avec 🔊 : est-ce que chaque phrase a un sujet et un verbe conjugué ?');
    return L;
  }
  /* ---------- outils d'écriture : lettres espagnoles + stylos de couleur ---------- */
  var PENS = lsGet('sv-pens-' + FID, {}); // { key: [{t, n, c}] }
  function savePens() { lsSet('sv-pens-' + FID, PENS); }
  function penRanges(key, tx) {
    var out = [];
    (PENS[key] || []).forEach(function (m) { var r = markRange(m, tx); if (r) out.push({ s: r[0], e: r[1], c: m.c }); });
    return out;
  }
  function renderHL(ta, issues) {
    var hl = ta.previousElementSibling; if (!hl || !hl.classList.contains('hl')) return;
    var tx = ta.value, key = ta.dataset.k, iss = issues || [], pens = penRanges(key, tx);
    var cuts = [0, tx.length]; iss.concat(pens).forEach(function (r) { cuts.push(r.s, r.e); });
    cuts = cuts.filter(function (x, i, a) { return x >= 0 && x <= tx.length && a.indexOf(x) === i; }).sort(function (a, b) { return a - b; });
    var h = '';
    for (var i = 0; i < cuts.length - 1; i++) {
      var s0 = cuts[i], e0 = cuts[i + 1], cl = [];
      pens.forEach(function (r) { if (r.s <= s0 && r.e >= e0) cl.push('pen-' + r.c); });
      iss.forEach(function (r) { if (r.s <= s0 && r.e >= e0) cl.push('e-' + r.type); });
      var seg = esc(tx.slice(s0, e0));
      h += cl.length ? '<span class="' + cl.join(' ') + '">' + seg + '</span>' : seg;
    }
    hl.innerHTML = h + '\n';
  }
  function wordAt(tx, s, e) {
    var L = /[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]/;
    if (e > s) { while (s < e && /\s/.test(tx[s])) s++; while (e > s && /\s/.test(tx[e - 1])) e--; while (s > 0 && L.test(tx[s - 1]) && L.test(tx[s])) s--; while (e < tx.length && L.test(tx[e]) && L.test(tx[e - 1])) e++; return e > s ? [s, e] : null; }
    var a = s, b = s;
    while (a > 0 && L.test(tx[a - 1])) a--; while (b < tx.length && L.test(tx[b])) b++;
    return b > a ? [a, b] : null;
  }
  function markRange(m, tx) { var f = 0, k = -1, i2 = -1; while (k < m.n) { i2 = tx.indexOf(m.t, f); if (i2 < 0) return null; k++; f = i2 + 1; } return [i2, i2 + m.t.length]; }
  function applyPen(ta, c) {
    var tx = ta.value, r = wordAt(tx, ta.selectionStart, ta.selectionEnd), key = ta.dataset.k;
    if (!r) { toast(c === 'x' ? 'Place le curseur dans un mot coloré pour l\'effacer.' : 'Sélectionne d\'abord un mot (ou place le curseur dedans), puis touche le stylo.'); return; }
    var t = tx.slice(r[0], r[1]), n = 0, from = 0, idx;
    while ((idx = tx.indexOf(t, from)) >= 0 && idx < r[0]) { n++; from = idx + 1; }
    PENS[key] = (PENS[key] || []).filter(function (m) { var mr = markRange(m, tx); return !(mr && mr[0] < r[1] && r[0] < mr[1]); });
    if (c !== 'x') PENS[key].push({ t: t, n: n, c: c });
    savePens(); renderHLfor(ta); changed(); renderOblig();
    try { ta.focus(); ta.setSelectionRange(r[1], r[1]); } catch (e) {}
  }
  function renderHLfor(ta) {
    if (ta.classList.contains('enclase-t')) renderHL(ta);
    else { var p = ta.closest('.prod'); if (p && K.getL) { try { K.getL()(p.dataset.p); } catch (e) {} } else renderHL(ta); }
  }
  function writingTools(ta) {
    if (MIRROR || ta._svTools) return; ta._svTools = 1;
    var bar = document.createElement('div'); bar.className = 'sv-wt';
    bar.innerHTML = '<span class="sv-acc">' + ['á', 'é', 'í', 'ó', 'ú', 'ñ', 'ü', '¿', '¡'].map(function (c) { return '<button type="button" data-ch="' + c + '">' + c + '</button>'; }).join('') + '</span>' +
      '<span class="sv-pens"><button type="button" data-pen="v" class="pv" title="Surligner en orange un mot du vocabulaire obligatoire">🖍️ Vocabulaire obligatoire</button><button type="button" data-pen="g" class="pg" title="Surligner en bleu la grammaire obligatoire">🖍️ Grammaire obligatoire</button><button type="button" data-pen="x" title="Effacer la couleur d\'un mot">🧽</button></span>';
    var wrap = ta.closest('.hlwrap') || ta; wrap.parentNode.insertBefore(bar, wrap);
    // Tarea en casa / préparation à la maison : pas de vocabulaire ni de grammaire obligatoires → pas de stylos
    var pr = ta.closest('.prod'), ph = pr && pr.firstElementChild ? pr.firstElementChild.textContent : '';
    if (!ta.classList.contains('enclase-t') && pr && /(casa|maison|Entrenamiento)/i.test(ph) && !/^\s*En clase/i.test(ph)) { var pe = $('.sv-pens', bar); if (pe) pe.remove(); }
    $$('button', bar).forEach(function (b) {
      b.addEventListener('mousedown', function (e) { e.preventDefault(); });
      b.addEventListener('touchstart', function (e) { e.preventDefault(); b.click(); }, { passive: false });
      b.onclick = function () {
        if (b.dataset.ch) { var s0 = ta.selectionStart, e0 = ta.selectionEnd; ta.value = ta.value.slice(0, s0) + b.dataset.ch + ta.value.slice(e0); ta.selectionStart = ta.selectionEnd = s0 + 1; ta.focus(); ta.dispatchEvent(new Event('input', { bubbles: true })); }
        else applyPen(ta, b.dataset.pen);
      };
    });
  }

  function buildEnClase() {
    if ($('.box.enclase')) return;
    var anchor = ($('#app .gx') || {}).closest ? $('#app .gx').closest('.box') : null;
    if (!anchor && $('#app .two.clase')) { anchor = $('#app .two.clase'); var nx = anchor.nextElementSibling; while (nx && /\b(ej|ej2)\b/.test(nx.className)) { anchor = nx; nx = nx.nextElementSibling; } }
    if (!anchor) anchor = $('#tarea');
    if (!anchor) { var pr = $('#app .prod'); if (pr && pr.previousElementSibling) anchor = pr.previousElementSibling; }
    if (!anchor) anchor = $('#app .box.obj');
    if (!anchor || !$('#app')) return;
    var P = pistes();
    var box = document.createElement('div');
    box.className = 'box enclase'; box.id = 'enclase';
    box.innerHTML = '<b>✍️ En clase (brouillon)</b><div class="ec-note">Écris ici ta réponse à la consigne <b>En clase</b>. Ici, pas de correction : tu écris librement. Ton texte est gardé, même si tu fermes la fiche.</div>' +
      '<div class="sv-oblig" hidden></div>' +
      '<div class="hlwrap"><div class="hl" aria-hidden="true"></div><textarea class="draft enclase-t" data-k="enclase" rows="7" spellcheck="false" autocomplete="off" autocapitalize="sentences" placeholder="Escribe aquí…"></textarea></div>' +
      '<div class="toolbar" style="margin-top:8px"><button class="btn sec" type="button" data-ec="listen">🔊 Écouter ce que j\'ai écrit</button><button class="btn sec" type="button" data-ec="piste">💡 Une piste</button><span class="sv-muted" data-ec="cnt"></span></div>' +
      '<ol class="ec-pistes"></ol>';
    anchor.parentNode.insertBefore(box, anchor.nextSibling);
    var ta = $('textarea', box), ol = $('.ec-pistes', box), shown = 0;
    ta.value = sget('enclase') || '';
    var cnt = function () { var n = (ta.value.match(/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/g) || []).length; $('[data-ec="cnt"]', box).textContent = n ? n + ' mot' + (n > 1 ? 's' : '') : ''; };
    var grow = function () { ta.style.height = 'auto'; ta.style.height = Math.max(230, ta.scrollHeight + 4) + 'px'; };
    cnt(); setTimeout(function () { grow(); renderHL(ta); }, 50);
    ta.addEventListener('input', function () { if (MIRROR) { cnt(); grow(); renderHL(ta); return; } sset('enclase', ta.value); cnt(); grow(); renderHL(ta); changed(); renderOblig(); });
    writingTools(ta);
    $('[data-ec="listen"]', box).onclick = function () { if (ta.value.trim()) speak(ta.value); else toast('Écris d\'abord quelque chose 🙂'); };
    $('[data-ec="piste"]', box).onclick = function () {
      if (shown >= P.length) { toast('Tu as vu toutes les pistes : à toi de jouer !'); return; }
      var li = document.createElement('li'); li.innerHTML = P[shown++]; ol.appendChild(li);
      $$('.ec-start', li).forEach(function (s) { s.style.cursor = 'pointer'; s.onclick = function () { speak(s.textContent.replace(/[«»]/g, '')); }; });
      if (shown >= P.length) this.textContent = '💡 Toutes les pistes sont affichées';
    };
  }
  var CONV = /Conversaci/i.test(((K.D && K.D.etapa) || '') + ' ' + (($('#app .etapa, #app .etapaT') || {}).textContent || ''));
  if (DD && !CONV) buildEnClase();
  $$('.prod .ptext textarea').forEach(function (t) { writingTools(t); });
  if (!MIRROR) {
    var _iv = lsGet('sv-in-' + FID, null); if (_iv) setInVals(_iv);
    var onIn = function (e) { var x = e.target; if (!x || !x.matches || !x.matches('#app input.gap, #app table.vf input[type=radio]') || x.closest('#qz') || APPLYING) return; lsSet('sv-in-' + FID, inVals()); changed(); };
    document.addEventListener('input', onIn, true); document.addEventListener('change', onIn, true);
  }
  $$('.prod').forEach(function (p) { try { if (K.getL) K.getL()(p.dataset.p); } catch (e) {} });

  /* ---------- mots et grammaire obligatoires (attribués par le professeur) ---------- */
  var OBL = lsGet('sv-obl-' + FID, null); // {v:[...], g:[[label,n]], to:'...'}
  var noAcc = function (w) { return (w || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); };
  function vocUsed(es, text) {
    var T = noAcc(text);
    var toks = T.match(/[a-zñ]+/g) || [];
    return es.split(/\s*(?:\/|→|=)\s*/).some(function (alt) {
      var w = noAcc(alt).replace(/\([^)]*\)/g, ' ').replace(/\b(el|la|los|las|un|una|unos|unas)\b/g, ' ').replace(/\+.*$/, '').replace(/\s+/g, ' ').trim();
      if (!w) return false;
      var ws = w.split(' ');
      if (ws.length === 1 && /(ar|er|ir|arse|erse|irse)$/.test(ws[0]) && ws[0].length > 4) {
        var stem = ws[0].replace(/(arse|erse|irse|ar|er|ir)$/, '');
        return toks.some(function (t) { return t.indexOf(stem.slice(0, Math.max(3, stem.length - 1))) === 0 && t.length - stem.length <= 6; });
      }
      if (ws.length === 1) { var base = ws[0].replace(/(es|s)$/, ''); return toks.some(function (t) { return t === ws[0] || t.replace(/(es|s)$/, '') === base; }); }
      return T.indexOf(w) >= 0;
    });
  }
  function allText() { return $$('textarea.draft, textarea.enclase-t').map(function (t) { return t.value; }).join('\n'); }
  function renderOblig() {
    var box = $('.sv-oblig'); if (!box) return;
    if (OBL && OBL.auto) OBL = null;
    if (!OBL || (!(OBL.v || []).length && !(OBL.g || []).length)) { box.hidden = true; return; }
    box.hidden = false;
    var tx = allText(), nv = 0;
    var blue = 0; Object.keys(PENS).forEach(function (k) { (PENS[k] || []).forEach(function (m) { if (m.c === 'g') blue++; }); });
    var gtot = (OBL.g || []).reduce(function (a, x) { return a + (+x[1] || 1); }, 0);
    var vh = (OBL.v || []).map(function (w) { var ok = vocUsed(w, tx); if (ok) nv++; return '<span class="sv-chip' + (ok ? ' ok' : '') + '" data-say="' + esc(w) + '">' + (ok ? '✔ ' : '') + esc(w) + '</span>'; }).join('');
    var gh = (OBL.g || []).map(function (x) { return '<span class="sv-chip g">' + esc(x[0]) + (x[1] > 1 ? ' × ' + x[1] : '') + '</span>'; }).join('');
    box.innerHTML = '<b>📌 Obligatoire' + (OBL.to ? ' (' + esc(OBL.to) + ')' : '') + '</b>' +
      ((OBL.v || []).length ? '<div class="sv-ol"><span>📚 Vocabulaire <small>' + nv + ' / ' + OBL.v.length + '</small> :</span> ' + vh + '</div>' : '') +
      ((OBL.g || []).length ? '<div class="sv-ol"><span>🧩 Grammaire :</span> ' + gh + ' <small class="sv-muted">— surligne-la avec le stylo bleu : ' + blue + ' / ' + gtot + '</small></div>' : '');
    $$('[data-say]', box).forEach(function (c) { c.onclick = function () { speak(c.dataset.say); }; });
  }

  /* ---------- consignes : lire à voix haute + traduire chaque mot ---------- */

  /* ---------- Vidéos de grammaire (site) : bouton dans « Gramática exigida » ---------- */
  // Une vidéo vaut pour TOUS les niveaux (demande de M. Villarroel) : seul le test « ok » sur la grammaire de l'Etapa compte ; « niv » n'est plus utilisé.
  var VIDEOS_GRAM = [
    { t: 'Le présent', f: 'El_presente.mp4?v=3', img: 'El_presente.jpg?v=3', niv: '54',
      ok: function (g) { return /\bpresente\b(?!\s*!)/.test(g.replace(/presente de(l)? subjuntivo/g, '')); } },
    { t: 'Ser y Estar', f: 'Ser_y_estar.mp4?v=3', img: 'Ser_y_estar.jpg?v=3', niv: '54',
      ok: function (g) { return /\bser\b/.test(g) && /\bestar\b/.test(g) && !/imperfecto|indefinido|gerundio/.test(g); } },
    { t: 'Me gusta · Me encanta', f: 'Me_gusta.mp4?v=5', img: 'Me_gusta.jpg?v=5', niv: '54',
      ok: function (g) { g = g.replace(/gustar[ií]a\w*/g, ''); return /gusta|encant/.test(g); } },
    { t: 'Los posesivos', f: 'Los_posesivos.mp4?v=3', img: 'Los_posesivos.jpg?v=3', niv: '5',
      ok: function (g) { return /posesiv/.test(g); } },
    { t: 'Los verbos con diptongo', f: 'Los_verbos_con_diptongo.mp4?v=5', img: 'Los_verbos_con_diptongo.jpg?v=5', niv: '541',
      ok: function (g) { return /diptong/.test(g); } },
    { t: 'El pretérito indefinido', f: 'El_preterito_indefinido.mp4?v=4', img: 'El_preterito_indefinido.jpg?v=3', niv: '41T',
      ok: function (g) { return /indefinido(?!s)/.test(g); } },
    { t: 'El pretérito imperfecto', f: 'El_preterito_imperfecto.mp4?v=4', img: 'El_preterito_imperfecto.jpg?v=3', niv: '41T',
      ok: function (g) { return /imperfecto/.test(g.replace(/imperfecto de(l)? subjuntivo|subjuntivo imperfecto/g, '')); } },
    { t: 'El imperativo', f: 'El_imperativo.mp4?v=5', img: 'El_imperativo.jpg?v=5', niv: '41',
      ok: function (g) { return /imperativo/.test(g); } },
    { t: 'El futuro', f: 'El_futuro.mp4?v=5', img: 'El_futuro.jpg?v=5', niv: '41T',
      ok: function (g) { return /futuro(?! próximo)/.test(g); } },
    { t: 'El presente de subjuntivo', f: 'El_presente_de_subjuntivo.mp4?v=5', img: 'El_presente_de_subjuntivo.jpg?v=5', niv: '1TB',
      ok: function (g) { return /(?<!imperfecto de )(?<!imperfecto del )subjuntivo(?! imperfecto)/.test(g); } },
    { t: 'La negación', f: 'La_negacion.mp4?v=3', img: 'La_negacion.jpg?v=3', niv: '5',
      ok: function (g) { return /negaci|nunca|ni … ni|ni\.\.\. ni/.test(g); } },
    { t: 'Los diminutivos', f: 'Los_diminutivos.mp4?v=5', img: 'Los_diminutivos.jpg?v=5', niv: '5',
      ok: function (g) { return /diminutiv/.test(g); } },
    { t: 'Estar + gerundio', f: 'El_gerundio.mp4?v=5', img: 'El_gerundio.jpg?v=5', niv: '41',
      ok: function (g) { return /gerundio/.test(g); } },
    { t: 'También, tampoco', f: 'Tambien_tampoco.mp4?v=5', img: 'Tambien_tampoco.jpg?v=5', niv: '4',
      ok: function (g) { return /tambi[ée]n|tampoco|a m[ií] s[ií]/.test(g.replace(/sino tambi[ée]n|después, tambi[ée]n/g, '')); } },
    { t: 'Traducir « on »', f: 'Traducir_on.mp4?v=3', img: 'Traducir_on.jpg?v=3', niv: '1T',
      ok: function (g) { return /se \+ (3|verbo)|« ?on ?»/.test(g); } },
    { t: 'El condicional', f: 'El_condicional.mp4?v=5', img: 'El_condicional.jpg?v=5', niv: '1T',
      ok: function (g) { return /condicional/.test(g); } },
    { t: 'Las perífrasis con gerundio', f: 'Las_perifrasis.mp4?v=5', img: 'Las_perifrasis.jpg?v=5', niv: '1T',
      ok: function (g) { return /seguir[^·]{0,16}gerundio|llevar \+|acabar \+ gerundio/.test(g); } },
    { t: 'El pretérito perfecto', f: 'El_preterito_perfecto.mp4?v=3', img: 'El_preterito_perfecto.jpg?v=3', niv: '1T',
      ok: function (g) { return /pret[ée]rito perfecto/.test(g); } },
    { t: 'Los indefinidos', f: 'Los_indefinidos.mp4', img: 'Los_indefinidos.jpg', niv: 'T',
      ok: function (g) { return /indefinidos/.test(g); } },
    { t: '¿Indefinido, imperfecto o perfecto?', f: 'Los_tiempos_del_pasado.mp4', img: 'Los_tiempos_del_pasado.jpg', niv: '1T',
      ok: function (g) { return /\b(indefinido|imperfecto|perfecto)\b(?! de subjuntivo)[\s\S]*\b(indefinido|imperfecto|perfecto)\b(?! de subjuntivo)/.test(g); } },
    { t: 'Hay y estar', f: 'Hay_y_estar.mp4', img: 'Hay_y_estar.jpg', niv: '54',
      ok: function (g) { return /\bhay\b(?! que)/.test(g); } },
    { t: 'Se + verbo', f: 'Se_verbo.mp4', img: 'Se_verbo.jpg', niv: '54',
      ok: function (g) { return /\bse\b(<\\?\/b>)? ?(\+|habla|cena|come|celebra)/.test(g); } },
    { t: 'Los números y los precios', f: 'Los_numeros_y_los_precios.mp4', img: 'Los_numeros_y_los_precios.jpg', niv: '5',
      ok: function (g) { return /precio|n[úu]meros(?!\s*de 0)/.test(g); } },
    { t: 'Antes y hoy', f: 'Antes_y_hoy.mp4', img: 'Antes_y_hoy.jpg', niv: '41',
      ok: function (g) { return /\bantes\b|ya no|todav[íi]a|marcadores del pasado/.test(g) && !/ni… ni|negaci/.test(g); } },
    { t: 'Los relativos', f: 'Los_relativos.mp4', img: 'Los_relativos.jpg', niv: '1T',
      ok: function (g) { return /relativo/.test(g); } },
    { t: 'La voz pasiva', f: 'La_voz_pasiva.mp4?v=5', img: 'La_voz_pasiva.jpg?v=5', niv: '1T',
      ok: function (g) { return /voz pasiva|\bfue [a-zñ]+[ai]do[^·]*\bpor\b/.test(g); } },
    { t: 'El pluscuamperfecto', f: 'El_pluscuamperfecto.mp4', img: 'El_pluscuamperfecto.jpg', niv: '1T',
      ok: function (g) { return /pluscuamperfecto(?!(<\/b>)? de subjuntivo)/.test(g); } },
    { t: 'El imperfecto de subjuntivo', f: 'El_imperfecto_de_subjuntivo.mp4', img: 'El_imperfecto_de_subjuntivo.jpg', niv: '1T',
      ok: function (g) { return /imperfecto de(l)? subjuntivo|subjuntivo imperfecto/.test(g); } },
    { t: 'La concordancia de los tiempos', f: 'La_concordancia_de_los_tiempos.mp4?v=5', img: 'La_concordancia_de_los_tiempos.jpg?v=5', niv: '1T',
      ok: function (g) { return /concordancia(<\/b>)? de (los )?tiempos/.test(g); } },
    { t: 'Tener que, hay que, deber, poder', f: 'Tener_que_hay_que_deber_poder.mp4', img: 'Tener_que_hay_que_deber_poder.jpg', niv: '41T',
      ok: function (g) { return /tener que|\bdeber\b|hay que|puedo \+ infinitivo/.test(g); } },
    { t: 'Los conectores lógicos', f: 'Los_conectores_logicos.mp4?v=5', img: 'Los_conectores_logicos.jpg?v=5', niv: '541T',
      ok: function (g) { return /conectores|por eso|así que/.test(g); } },
    { t: '¡Me presento!', f: 'Presentarse.mp4', img: 'Presentarse.jpg', niv: '54',
      ok: function (g) { return /me llamo/.test(g); } },
    { t: 'Las preguntas', f: 'Las_preguntas.mp4', img: 'Las_preguntas.jpg', niv: '54',
      ok: function (g) { return /preguntas|interrogativ|¿(a )?(qué|dónde|cómo|cuándo|cuánt|quién|por qué)/.test(g); } },
    { t: 'Los números de 0 a 20', f: 'Los_numeros_de_0_a_20.mp4', img: 'Los_numeros_de_0_a_20.jpg', niv: '5',
      ok: function (g) { return /n[úu]meros\s+de 0/.test(g); } },
    { t: 'Los irregulares del presente', f: 'Los_irregulares_del_presente.mp4', img: 'Los_irregulares_del_presente.jpg', niv: '54',
      ok: function (g) { return /irregulares en|presente con yo|regulares e irregulares|los irregulares \(|\bhago\b|\btengo\b|\bsalgo\b/.test(g); } },
    { t: 'Los comparativos', f: 'Los_comparativos.mp4?v=5', img: 'Los_comparativos.jpg?v=5', niv: '541T',
      ok: function (g) { return /comparativos|más… que|más tarde que|tan… como/.test(g); } },
    { t: 'Oponer y conceder', f: 'Oponer_y_conceder.mp4?v=5', img: 'Oponer_y_conceder.jpg?v=5', niv: '41T',
      ok: function (g) { return /aunque|a pesar de|sin embargo|no… sino|mientras que|concesi/.test(g); } },
    { t: 'Desde, desde hace, hace, durante', f: 'Desde_desde_hace_hace_durante.mp4', img: 'Desde_desde_hace_hace_durante.jpg', niv: '541T',
      ok: function (g) { return /desde hace|\bdesde\b|\bdurante\b|llevar \+ gerundio/.test(g); } },
    { t: 'Me gustaría + infinitivo', f: 'Me_gustaria.mp4', img: 'Me_gustaria.jpg', niv: '4',
      ok: function (g) { return /gustaría|quisiera/.test(g); } },
    { t: 'Ser + adjetivo y el plural', f: 'Ser_adjetivo_plural.mp4?v=5', img: 'Ser_adjetivo_plural.jpg?v=5', niv: '5',
      ok: function (g) { return /ser\s*\+\s*adjetivo|el plural|concordancia: alto/.test(g); } },
    { t: '¿Qué tiempo hace?', f: 'El_tiempo.mp4', img: 'El_tiempo.jpg', niv: '5',
      ok: function (g) { return /hace calor|hace frío|llueve|nieva|qué tiempo/.test(g); } },
    { t: 'Ir a + infinitivo', f: 'Ir_a_infinitivo.mp4', img: 'Ir_a_infinitivo.jpg', niv: '5',
      ok: function (g) { return /ir a \+ infinitivo|voy a|futuro próximo/.test(g); } }
  ];
  function videosGrammaire(frame) {
    if (!DD || !DD.gram || !DD.gram.es) return;
    var g = String(DD.gram.es).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').toLowerCase();
    var vids = VIDEOS_GRAM.filter(function (v) { return v.ok(g); });
    if (!vids.length) return;
    var root = SRC_DIR.replace(/classe\/$/, '') + 'docs/videos-grammaire/';
    if (!document.getElementById('svVidCss')) {
      var st = document.createElement('style'); st.id = 'svVidCss';
      st.textContent = '.sv-vids{display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end;margin:2px 0 8px}' +
        '.sv-vidbtn{font:inherit;font-weight:800;font-size:.9rem;cursor:pointer;border:none;border-radius:999px;padding:6px 14px;background:#7030a0;color:#fff;box-shadow:0 3px 0 rgba(0,0,0,.15)}' +
        '.sv-vidbtn:hover{filter:brightness(1.1)}' +
        '.sv-vidov{position:fixed;inset:0;z-index:9999;background:rgba(20,10,30,.72);display:flex;align-items:center;justify-content:center;padding:14px}' +
        '.sv-vidbox{position:relative;width:min(760px,100%);background:#fff;border-radius:16px;padding:10px;box-shadow:0 20px 60px rgba(0,0,0,.4)}' +
        '.sv-vidbox video{display:block;width:100%;aspect-ratio:16/9;border-radius:10px;background:#000}' +
        '.sv-vidbox .sv-vt{font-weight:800;margin:2px 40px 8px 4px;color:#3a1a55}' +
        '.sv-vidx{position:absolute;top:6px;right:8px;border:none;background:#eee;border-radius:50%;width:32px;height:32px;font-size:18px;cursor:pointer}';
      document.head.appendChild(st);
    }
    var row = document.createElement('div'); row.className = 'sv-vids';
    vids.forEach(function (v) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'sv-vidbtn';
      b.textContent = '🎬 Vidéo : ' + v.t;
      b.addEventListener('click', function () { ouvrirVideo(root + v.f, root + v.img, v.t); });
      row.appendChild(b);
    });
    var gh = frame.querySelector('.sv-gh');
    if (gh && gh.nextSibling) frame.insertBefore(row, gh.nextSibling); else frame.appendChild(row);
  }
  function ouvrirVideo(src, poster, titre) {
    var ov = document.createElement('div'); ov.className = 'sv-vidov';
    ov.innerHTML = '<div class="sv-vidbox"><div class="sv-vt">🎬 ' + titre + '</div><button class="sv-vidx" type="button" aria-label="Fermer">✕</button>' +
      '<video controls autoplay playsinline preload="metadata"></video></div>';
    var vid = ov.querySelector('video'); vid.src = src; vid.poster = poster;
    function fermer() { try { vid.pause(); } catch (e) {} ov.remove(); document.removeEventListener('keydown', esc); }
    function esc(e) { if (e.key === 'Escape') fermer(); }
    ov.addEventListener('click', function (e) { if (e.target === ov) fermer(); });
    ov.querySelector('.sv-vidx').addEventListener('click', fermer);
    document.addEventListener('keydown', esc);
    document.body.appendChild(ov);
  }
  var SRC_DIR = (function () { var sc = document.currentScript || $$('script[src*="fiche-classe"]')[0]; return sc ? sc.src.replace(/[^\/]*$/, '') : BASE + 'classe/'; })();
  var GLOSS = null;
  function loadGloss() { if (GLOSS) return Promise.resolve(GLOSS); return fetch(SRC_DIR + 'glossaire.json').then(function (r) { return r.json(); }).then(function (g) { GLOSS = g; return g; }).catch(function () { GLOSS = {}; return GLOSS; }); }
  var tipEl = document.createElement('div'); tipEl.className = 'sv-tip'; document.body.appendChild(tipEl);
  document.addEventListener('click', function (e) { if (!e.target.closest || !e.target.closest('.svw')) tipEl.style.display = 'none'; }, true);
  function showTip(el) {
    loadGloss().then(function (G) {
      var w = el.textContent, lw = w.toLowerCase(), tr = G[lw] || G[noAcc(lw)] || '';
      if (!tr) { var hit = Object.keys(G).filter(function (k) { return noAcc(k) === noAcc(lw); })[0]; if (hit) tr = G[hit]; }
      tipEl.innerHTML = '<b>' + esc(w) + '</b>' + (tr ? ' → ' + esc(tr) : (w[0] !== lw[0] ? ' <i>(nom propre)</i>' : ' <i>(regarde le vocabulaire de l\'Etapa)</i>'));
      var r = el.getBoundingClientRect(); tipEl.style.display = 'block';
      tipEl.style.left = Math.max(8, Math.min(window.innerWidth - 280, r.left + window.scrollX)) + 'px'; tipEl.style.top = (r.bottom + window.scrollY + 6) + 'px';
    });
    speak(el.textContent);
  }
  function wrapWords(root, skipSel) {
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (n) {
      var p = n.parentElement; if (!p || (skipSel && p.closest(skipSel)) || p.closest('.svw,button,.tr,.hint,b.t')) return;
      if (!/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]/.test(n.nodeValue)) return;
      var f = document.createDocumentFragment(), re = /([A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+)/g, last = 0, m, t = n.nodeValue;
      while ((m = re.exec(t))) { if (m.index > last) f.appendChild(document.createTextNode(t.slice(last, m.index))); var sp = document.createElement('span'); sp.className = 'svw'; sp.textContent = m[1]; f.appendChild(sp); last = m.index + m[1].length; }
      if (last < t.length) f.appendChild(document.createTextNode(t.slice(last)));
      p.replaceChild(f, n);
    });
  }
  function readerButton(img, getText) {
    if (!img || img._svr) return; img._svr = 1;
    var b = document.createElement('button'); b.type = 'button'; b.className = 'sv-read'; b.title = 'Écouter la consigne';
    img.parentNode.insertBefore(b, img); b.appendChild(img); b.insertAdjacentHTML('beforeend', '<span>🔊</span>');
    b.addEventListener('click', function (e) { e.stopPropagation(); e.preventDefault(); speak(getText()); });
  }
  function textOf(el) { var c = el.cloneNode(true); $$('.tr,.hint,b.t,button,.sv-read', c).forEach(function (x) { x.remove(); }); return (c.textContent || '').replace(/\s+/g, ' ').trim(); }
  function consignes() {
    var tb = $('#tarea');
    if (tb) {
      var tdiv = !tb.classList.contains('two') && tb.querySelector('.tr') ? tb.querySelector('.tr').previousElementSibling : null;
      if (tdiv) { readerButton(tb.querySelector('img.ic'), function () { return textOf(tdiv); }); wrapWords(tdiv); }
    }
    $$('#app .two').forEach(function (tw) {
      var ct = tw.querySelector('.ct'); if (!ct) return;
      readerButton(tw.querySelector('.lab img.ic'), function () { return textOf(ct); });
      wrapWords(ct);
    });
    $$('#app p.cons').forEach(function (pc) {
      if (pc._svr) return; pc._svr = 1;
      var bt = document.createElement('button'); bt.type = 'button'; bt.className = 'sv-read'; bt.title = 'Écouter la consigne'; bt.innerHTML = '<span>🔊</span>';
      bt.addEventListener('click', function (e) { e.stopPropagation(); e.preventDefault(); speak(textOf(pc)); });
      pc.insertBefore(bt, pc.firstChild); wrapWords(pc);
    });
    $$('#app .ej2').forEach(function (d) { wrapWords(d, '.el'); });
    $$('#app .gram2').forEach(function (g) {
      readerButton(g.querySelector(':scope > img.ic'), function () { var c = g.cloneNode(true); $$('.toolbar,.card,.grid,.gl,.rep,div', c).forEach(function (x) { x.remove(); }); return (c.textContent || '').replace(/\s+/g, ' ').trim(); });
      wrapWords(g, '.toolbar,.card,.grid,.gl,.rep');
    });
    var gx = $('#app .gx'), cb = gx ? gx.closest('.box') : null;
    if (cb) {
      Array.prototype.forEach.call(cb.children, function (d) {
        if (d.classList.contains('ej')) { wrapWords(d, 'b'); return; }
        if (d.classList.contains('gx')) { readerButton(d.querySelector('img.ic'), function () { return textOf(d).replace(/^Gramática exigida\s*:?\s*/, ''); }); wrapWords(d, 'b'); return; }
        var img = d.querySelector(':scope > img.ic');
        if (img) { readerButton(img, function () { return textOf(d); }); wrapWords(d); }
      });
    }
    document.addEventListener('click', function (e) { var w = e.target.closest && e.target.closest('.svw'); if (w) { e.stopPropagation(); showTip(w); } }, true);
  }
  if (DD && !MIRROR) consignes();

  /* ---------- verrouillage de la saisie (fin de l'exercice) ---------- */
  var LOCK = false, LOCKFINAL = false, lockEl = null;
  function setLock(on, fin) {
    if (MIRROR) return;
    LOCK = !!on; LOCKFINAL = !!(on && fin);
    $$('textarea.draft, textarea.enclase-t, .prod input, .prod textarea, #app input.gap').forEach(function (t) { t.readOnly = LOCK; t.classList.toggle('sv-locked', LOCK); });
    compInputs().forEach(function (x) { if (x.type === 'radio') x.disabled = LOCK; });
    $$('.sv-wt').forEach(function (w) { w.style.display = LOCK ? 'none' : ''; });
    if (!lockEl) { lockEl = document.createElement('div'); lockEl.className = 'sv-lock'; document.body.appendChild(lockEl); }
    lockEl.style.display = LOCK ? 'block' : 'none';
    lockEl.innerHTML = LOCKFINAL ? '🔒 Exercice terminé : on ne peut plus écrire.' : '⏰ Temps écoulé : on pose les stylos !';
    if (LOCK) { try { document.activeElement && document.activeElement.blur(); } catch (e) {} }
  }

  /* ---------- en classe (séance) : pas d'aides, puis correction ---------- */
  var REVEAL = false;
  setTimeout(function () { try { noAide(); } catch (e) {} }, 60); setTimeout(function () { try { noAide(); } catch (e) {} }, 1500);
  var convEl = null;
  function noAide() {
    document.body.classList.toggle('sv-nocomp', !REVEAL);
    compInputs().forEach(function (x) { var bx = x.closest('.box') || x.parentNode; if (bx && bx.classList) bx.classList.add('sv-cbox'); });
    if (MIRROR) { document.body.classList.add('sv-noaide'); return; }
    document.body.classList.toggle('sv-noaide', !!(LIVE && !REVEAL));
    if (CONV) {
      var ro = !!LIVE;
      $$('textarea.draft, #app input.gap').forEach(function (t) { if (!LOCK) { t.readOnly = ro; t.classList.toggle('sv-locked', ro); } });
      $$('.sv-wt').forEach(function (w) { w.style.display = ro || LOCK ? 'none' : ''; });
      if (!convEl) { convEl = document.createElement('div'); convEl.className = 'sv-lock sv-conv'; document.body.appendChild(convEl); }
      convEl.style.display = ro && !LOCK ? 'block' : 'none';
      convEl.innerHTML = '🗣️ Jour de conversation : tu peux relire ton brouillon, mais pas écrire.';
    }
  }
  function reveal(act, d) {
    REVEAL = true; noAide();
    // travail en classe : pas de correction automatique, seulement la correction fine de Claude
    if (act === 'clase') {
      var mf = fineMap(MYFINE); if (mf && mf.clase && d && d.t0 && (mf.clase.t || 0) >= d.t0) return;
      var old = $('#sv-corr-wait'); if (old) old.remove();
      var wb = document.createElement('div'); wb.className = 'box sv-corr'; wb.id = 'sv-corr-wait';
      wb.innerHTML = '<b>🧠 Correction fine en cours</b><div>' + (d && d.team ? 'Claude corrige le texte de ton équipe (la partie de chacun, avec son prénom) : la correction arrive ici dans 1 à 2 minutes.' : 'Claude corrige ton travail : la correction arrive ici dans 1 à 2 minutes.') + '</div>';
      placeBox(wb); return;
    }
    if (act !== 'clase') compInputs().forEach(function (x) {
      if (x.type === 'radio') { if (x.checked) try { x.dispatchEvent(new Event('change', { bubbles: true })); } catch (e) {} return; }
      if (!x.value) return;
      if (x._run) { try { x._run(); } catch (e) {} } else { try { x.dispatchEvent(new Event('change', { bubbles: true })); } catch (e) {} }
    });
    if (act !== 'comp') $$('.prod').forEach(function (p) { try { if (K.getL) K.getL()(p.dataset.p); } catch (e) {} });
  }
  var nrm = function (v) { return (v || '').trim().replace(/\s+/g, ' ').replace(/[.!?¿¡,;:«»"]/g, '').trim(); };
  function svLev(a, b) { if (Math.abs(a.length - b.length) > 2) return 9; var d = [], i, j; for (j = 0; j <= b.length; j++) d[j] = j; for (i = 1; i <= a.length; i++) { var p = d[0]; d[0] = i; for (j = 1; j <= b.length; j++) { var t = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1)); p = t; } } return d[b.length]; }
  function svNear(a, b) { var L = Math.max(a.length, b.length); return L >= 4 && svLev(a, b) <= (L >= 8 ? 2 : 1); }
  function svToks(x) { return noAcc(nrm(String(x)).toLowerCase()).split(' ').filter(Boolean); }
  function svCtx(x) { var c = x && x.closest && x.closest('li, .q, td, p'); if (!c) return []; var k = c.cloneNode(true); $$('input, textarea, .fb, small', k).forEach(function (e) { e.remove(); }); return svToks((k.textContent || '').replace(/\(\d+\)/g, ' ')); }
  // x (facultatif) = le champ : les mots déjà écrits dans la phrase sont acceptés ; data-w = il suffit que le mot attendu soit dans la réponse ; orthographe proche = 0,5
  function gapScore(v, ans, x) {
    v = nrm(v); if (!v) return 0;
    for (var i = 0; i < ans.length; i++) { var a = nrm(ans[i]); if (v === a) return 1; if (v.toLowerCase() === a.toLowerCase()) return 0.75; if (noAcc(v) === noAcc(a)) return 0.5; }
    var vt = svToks(v), raw = v.toLowerCase().split(' '), word = x && x.dataset && x.dataset.w, ctx = x ? svCtx(x) : [];
    for (i = 0; i < ans.length; i++) {
      var at = svToks(ans[i]); if (!at.length) continue;
      for (var k = 0; k + at.length <= vt.length; k++) {
        if (!at.every(function (w, j) { return vt[k + j] === w; })) continue;
        var rest = vt.slice(0, k).concat(vt.slice(k + at.length));
        if (word || rest.every(function (w) { return ctx.indexOf(w) >= 0; })) return raw.slice(k, k + at.length).join(' ') === nrm(ans[i]).toLowerCase() ? 1 : 0.5;
      }
    }
    for (i = 0; i < ans.length; i++) { var as = svToks(ans[i]).join(' '); if (svNear(vt.join(' '), as)) return 0.5; if (word && vt.some(function (w) { return svNear(w, as); })) return 0.5; }
    return 0;
  }
  function mustScore(v, must) {
    v = (v || '').trim(); if (!v) return 0;
    var lw = (v.match(/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/g) || []).map(function (w) { return w.toLowerCase(); }), acc = false, miss = false;
    (must || []).forEach(function (alts) { alts = [].concat(alts); if (alts.some(function (a) { return lw.indexOf(a.toLowerCase()) >= 0; })) return; if (alts.some(function (a) { return lw.map(noAcc).indexOf(noAcc(a)) >= 0; })) acc = true; else if (alts.some(function (a) { return lw.some(function (w) { return svNear(noAcc(w), noAcc(a.toLowerCase())); }); })) acc = true; else miss = true; });
    return miss ? 0 : acc ? 0.5 : 1;
  }
  function questionOf(x) { // texte de la question autour d'un champ de réponse (sans les réponses des élèves)
    var c = x.closest('li, tr, p, .q, label') || x.parentNode; if (!c) return '';
    var k = c.cloneNode(true); $$('input, textarea, select, button', k).forEach(function (e) { e.remove(); });
    return (k.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 300);
  }
  function compReport() {
    var pts = 0, tot = 0, det = [];
    $$('#app input.gap[data-a]').forEach(function (x) { if (x.closest('#qz')) return; tot++; var g = gapScore(x.value, x.dataset.a.split('/'), x); pts += g; det.push([x.value, x.dataset.a.split('/')[0], g]); });
    $$('#app input[data-must]').forEach(function (x) { if (x.closest('#qz')) return; tot++; var must = []; try { must = JSON.parse(x.dataset.must); } catch (e) {} var g = mustScore(x.value, must); pts += g; det.push([x.value, '', g, questionOf(x), must]); });
    $$('#app table.vf tbody tr').forEach(function (tr) {
      var a = tr.dataset.a, ch = tr.querySelector('input[type=radio]:checked'), ok = ch && ch.value === a;
      if (a === 'F') { tot++; var must = []; try { must = JSON.parse(tr.dataset.must || '[]'); } catch (e) {} var inp = tr.querySelector('input.gap'); var g = (ok ? 0.5 : 0) + (ok && must.length ? mustScore(inp ? inp.value : '', must) * 0.5 : ok ? 0.5 : 0); pts += g; det.push([(ch ? ch.value : '–') + (inp && inp.value ? ' : ' + inp.value : ''), 'F', g]); }
      else { tot++; pts += ok ? 1 : 0; det.push([ch ? ch.value : '–', 'V', ok ? 1 : 0]); }
    });
    return tot ? { pts: Math.round(pts * 10) / 10, tot: tot, det: det } : null;
  }
  function taskText() {
    var ec = $('.box.enclase'); var cb = $('#app .gx') ? $('#app .gx').closest('.box') : null;
    var t = '';
    if (cb) t = textOf(cb).slice(0, 700);
    else if ($('#app .two.clase .ct')) t = textOf($('#app .two.clase .ct')).slice(0, 700);
    return t;
  }

  /* ---------- rapport de correction (calculé sur la tablette de l'élève) ---------- */
  function report() {
    // le dialogue écrit (recopié dans le brouillon) est corrigé à part : il ne compte pas dans la copie
    var ec = $$('textarea.enclase-t').map(function (t) { return t.value; }).join('\n').replace(/💬 Diálogo escrito\n(?:— [^\n]*(?:\n|$))*/g, '').trim();
    var tx = ec || $$('.prod textarea.draft').map(function (t) { return t.value; }).join('\n').trim();
    var words = (tx.match(/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/g) || []).length;
    var iss = []; try { iss = tx && K.getA ? K.getA()(tx) || [] : []; } catch (e) { iss = []; }
    if (!iss.some(function (x) { return x.type === 'sx'; })) { try { iss = iss.concat(syntaxe(tx) || []); } catch (e) {} }
    var F = {}; iss.forEach(function (x) { F[x.type] = (F[x.type] || 0) + 1; });
    var W = { sx: 2, gr: 2, sp: 1, ac: 1, pu: 0.5 }, wf = 0; Object.keys(F).forEach(function (k) { wf += F[k] * (W[k] == null ? 1 : W[k]); });
    var vT = OBL && OBL.v ? OBL.v.length : 0, vU = vT ? OBL.v.filter(function (w) { return vocUsed(w, tx); }).length : 0;
    var gT = OBL && OBL.g ? OBL.g.reduce(function (a, x) { return a + (+x[1] || 1); }, 0) : 0, gD = 0;
    Object.keys(PENS).forEach(function (k) { if (ec ? k === 'enclase' : k !== 'enclase') (PENS[k] || []).forEach(function (m) { if (m.c === 'g') gD++; }); });
    var langue = words ? Math.max(0, 10 - wf * 10 / Math.max(4, words / 5)) : 0;
    var consigne;
    if (vT || gT) consigne = 10 * ((vT ? vU / vT : 1) * (gT ? 0.6 : 1) + (gT ? Math.min(1, gD / gT) * (vT ? 0.4 : 1) : 0));
    else consigne = Math.min(10, words / 4);
    var C = compReport();
    var r = { act: CONV ? 'EO' : words && !C ? 'EE' : C ? ($('#app video') ? 'CO' : 'CE') : 'EE', words: words, f: F, comp: C, task: taskText(), name: ME ? ME.n : '', id: ME ? ME.id : '', c: ME ? ME.c : '', fiche: FID, title: document.title, seq: ((document.querySelector('header') || {}).textContent || '').replace(/\s+/g, ' ').trim().slice(0, 120), etapa: (K.D && K.D.etapa) || '', wf: Math.round(wf * 10) / 10, vU: vU, vT: vT, gD: Math.min(gD, gT), gT: gT, langue: Math.round(langue * 10) / 10, consigne: Math.round(consigne * 10) / 10, src: ec ? 'enclase' : 'tarea', text: tx.slice(0, 4000) };
    var prodScore = r.langue + r.consigne;
    if (C && words) r.score = Math.round((prodScore / 2 + C.pts / C.tot * 10) * 10) / 10;
    else if (C) r.score = Math.round(C.pts / C.tot * 200) / 10;
    else r.score = Math.round(prodScore * 10) / 10;
    r.sorties = PENN; r.malus = malusSorties(); // le tableau de bord du professeur retire ce malus de la note
    return r;
  }
  /* ---------- trace écrite envoyée par le professeur (gardée dans la fiche) ---------- */
  var TRACE = lsGet('sv-trace-' + FID, null), MYFINE = fineMap(lsGet('sv-fine-' + FID, null));
  function fineMap(f) { if (!f) return null; if (f.html || f.txt) { var m = {}; m[f.act || 'clase'] = f; return m; } return (f.comp || f.clase || f.dlg) ? f : null; }
  function cleanHTML(h) { // seulement du texte mis en forme : <span class="tv|tgN">, <b>, <i>, <br>
    var t = document.createElement('template'); t.innerHTML = String(h || ''); var out = '';
    (function walk(n) { [].forEach.call(n.childNodes, function (c) {
      if (c.nodeType === 3) { out += esc(c.textContent); return; }
      if (c.nodeType !== 1) return; var tg = c.tagName.toLowerCase();
      if (tg === 'br') { out += '<br>'; return; }
      var cl = (c.getAttribute('class') || '').split(/\s+/).filter(function (x) { return /^(tv|tg\d)$/.test(x); }).join(' ');
      var ok = /^(b|i|em|strong|u|span)$/.test(tg);
      if (ok) out += '<' + (tg === 'span' ? 'span' + (cl ? ' class="' + cl + '"' : '') : tg) + '>';
      walk(c); if (ok) out += '</' + tg + '>'; }); })(t.content);
    return out;
  }
  function anchorAfterWork() { return $('#enclase') || $('#app .prod') || $('#tarea') || $('#app .box:last-of-type'); }
  function placeBox(box) { var a = anchorAfterWork(); if (a && a.parentNode) a.parentNode.insertBefore(box, a.nextSibling); else if ($('#app')) $('#app').appendChild(box); }
  function showTrace(tr) {
    var old = $('.box.sv-trace'); if (old) old.remove(); if (!tr || !tr.html) return;
    var box = document.createElement('div'); box.className = 'box sv-trace'; box.id = 'sv-trace';
    box.innerHTML = '<b>📝 Trace écrite</b> <span class="sv-muted">(envoyée par ton professeur' + (tr.t ? ' le ' + new Date(tr.t).toLocaleDateString('fr-FR') : '') + ')</span>' +
      (tr.title ? '<h3>' + esc(tr.title) + '</h3>' : '') + (tr.leg ? '<div class="legend">' + cleanHTML(tr.leg) + '</div>' : '') +
      '<div class="tx">' + cleanHTML(tr.html) + '</div><button type="button" class="btn">🔊 Leer</button>';
    $('button', box).onclick = function () { speak(tr.plain || box.querySelector('.tx').textContent); };
    placeBox(box);
  }
  function gotTrace(tr, quiet) {
    if (!tr || !tr.html) return; var same = TRACE && TRACE.t === tr.t; TRACE = tr; if (!MIRROR) lsSet('sv-trace-' + FID, TRACE); showTrace(TRACE);
    if (!same && !quiet) { toast('📝 Ton professeur t\'a envoyé la trace écrite : elle reste dans ta fiche.', 5000); var b = $('#sv-trace'); if (b && b.scrollIntoView) b.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    if (!MIRROR) changed();
  }
  function compBox() { var x = $('#app input.gap[data-a], #app input[data-must], #app table.vf'); return x ? x.closest('.box') : null; }
  function showMyFine(m) {
    $$('.box.sv-corr').forEach(function (b) { b.remove(); }); m = fineMap(m); if (!m) return;
    ['comp', 'clase', 'dlg'].forEach(function (a) {
      var f = m[a]; if (!f || !(f.html || f.txt)) return;
      var box = document.createElement('div'); box.className = 'box sv-corr'; box.id = 'sv-corr-' + a;
      box.innerHTML = '<b>🧠 Correction de ton professeur – ' + (a === 'comp' ? 'compréhension' : a === 'dlg' ? 'dialogue écrit' : 'travail en classe') + '</b>' + (f.note ? ' — <b>' + esc(f.note) + '</b>' : '') + '<div>' + (f.html || esc(f.txt || '')) + '</div>';
      var cb = a === 'comp' ? compBox() : null;
      if (cb && cb.parentNode) cb.parentNode.insertBefore(box, cb.nextSibling); else placeBox(box);
    });
  }
  if (TRACE) setTimeout(function () { showTrace(TRACE); }, 60);
  if (MYFINE) setTimeout(function () { showMyFine(MYFINE); }, 60);
  function fineShow(f) {
    if (!f) return; var w = document.createElement('div'); w.className = 'sv-fine';
    w.innerHTML = '<b>📝 Correction de ton professeur</b><button type="button">✕</button><div>' + (f.html || esc(f.txt || '')) + '</div>';
    document.body.appendChild(w); $('button', w).onclick = function () { w.remove(); };
    MYFINE = fineMap(MYFINE) || {}; MYFINE[f.act || 'clase'] = f; if (!MIRROR) { lsSet('sv-fine-' + FID, MYFINE); changed(); } showMyFine(MYFINE);
  }
  function winner(d) {
    var w = document.createElement('div'); w.className = 'sv-win';
    var pl = d.place || 1, med = d.dlg ? '🏆' : ['🥇', '🥈', '🥉'][pl - 1] || '🏆', lug = d.dlg ? '¡Ganaste el diálogo!' : ['¡Primer lugar!', '¡Segundo lugar!', '¡Tercer lugar!'][pl - 1] || '¡Ganaste!';
    w.innerHTML = '<div>' + med + '</div><b>' + lug + ' ' + (d.dlg ? (d.self ? 'Tu as gagné le dialogue !' : 'Ton côté a gagné le dialogue !') : d.self ? 'Ta copie est sur le podium !' : 'La copie de ton équipe est sur le podium !') + '</b>' + (d.names ? '<small>' + esc(d.names) + '</small>' : '');
    document.body.appendChild(w); w.onclick = function () { w.remove(); }; setTimeout(function () { w.remove(); }, 9000);
  }

  /* ---------- minuteur (lancé par le professeur) ---------- */
  var TIMER = null, timerEl = null, timerDone = false;
  function beep() { try { var C = new (window.AudioContext || window.webkitAudioContext)(); [0, .35, .7].forEach(function (d) { var o = C.createOscillator(), g = C.createGain(); o.frequency.value = 880; o.connect(g); g.connect(C.destination); g.gain.setValueAtTime(.25, C.currentTime + d); g.gain.exponentialRampToValueAtTime(.001, C.currentTime + d + .3); o.start(C.currentTime + d); o.stop(C.currentTime + d + .3); }); } catch (e) {} }
  function setTimer(d) {
    TIMER = d && d.total ? d : null; timerDone = false;
    if (TIMER && !LOCKFINAL && (TIMER.paused ? TIMER.left > 0 : TIMER.end > Date.now())) setLock(false);
    if (!timerEl) { timerEl = document.createElement('div'); timerEl.className = 'sv-timer'; document.body.appendChild(timerEl); }
    tickTimer();
  }
  function tickTimer() {
    if (!timerEl) return;
    if (!TIMER) { timerEl.style.display = 'none'; return; }
    var left = TIMER.paused ? TIMER.left : Math.max(0, Math.round((TIMER.end - Date.now()) / 1000));
    var mm = Math.floor(left / 60), ss = left % 60;
    timerEl.style.display = 'block';
    timerEl.className = 'sv-timer' + (left <= 60 ? ' low' : '') + (left === 0 ? ' end' : '') + (TIMER.paused ? ' pause' : '');
    timerEl.innerHTML = left === 0 ? '⏰ ¡Se acabó el tiempo!' : '⏱️ ' + mm + ':' + String(ss).padStart(2, '0') + (TIMER.paused ? ' ⏸' : '') + (TIMER.label ? ' <small>' + esc(TIMER.label) + '</small>' : '');
    if (left === 0 && !timerDone && !TIMER.paused) { timerDone = true; beep(); if (TIMER.lock !== false) { setLock(true); sendState(true); } }
  }
  setInterval(tickTimer, 250);

  /* =====================================================================
     3. Textes de la fiche, identité, sauvegarde en ligne
     ===================================================================== */
  function compInputs() { return $$('#app input.gap, #app table.vf input[type=radio]').filter(function (x) { return !x.closest('#qz'); }); }
  function inVals() { return compInputs().map(function (x) { return x.type === 'radio' ? (x.checked ? 1 : 0) : x.value; }); }
  function setInVals(a) {
    var L = compInputs(); if (!a || a.length !== L.length) return;
    L.forEach(function (x, i) { if (x.type === 'radio') x.checked = !!a[i]; else if (x.value !== a[i]) x.value = a[i] || ''; });
  }
  function collect() { var o = {}; var iv = inVals(); if (iv.some(function (v) { return v && v !== 0; })) o.__in = JSON.stringify(iv); $$('textarea.draft, textarea.enclase-t').forEach(function (t) { if (t.dataset.k && t.value) o[t.dataset.k] = t.value; }); if (Object.keys(PENS).some(function (k) { return PENS[k] && PENS[k].length; })) o.__pens = JSON.stringify(PENS); if (OBL) o.__oblig = JSON.stringify(OBL); if (TRACE) o.__trace = JSON.stringify(TRACE); if (MYFINE) o.__fine = JSON.stringify(MYFINE); return o; }
  var APPLYING = false;
  function applyTexts(o) {
    APPLYING = true;
    if (o.__pens) { try { PENS = JSON.parse(o.__pens) || {}; if (!MIRROR) savePens(); } catch (e) {} }
    if (o.__oblig) { try { OBL = JSON.parse(o.__oblig); if (!MIRROR) lsSet('sv-obl-' + FID, OBL); } catch (e) {} }
    if (o.__trace) { try { var tr = JSON.parse(o.__trace); if (!TRACE || TRACE.t !== tr.t) { TRACE = tr; if (!MIRROR) lsSet('sv-trace-' + FID, TRACE); showTrace(TRACE); } } catch (e) {} }
    if (o.__fine) { try { var fi = fineMap(JSON.parse(o.__fine)); if (fi && JSON.stringify(fi) !== JSON.stringify(MYFINE)) { MYFINE = fi; if (!MIRROR) lsSet('sv-fine-' + FID, MYFINE); showMyFine(MYFINE); } } catch (e) {} }
    if (o.__in) { try { var a = JSON.parse(o.__in); setInVals(a); if (!MIRROR) lsSet('sv-in-' + FID, a); } catch (e) {} }
    $$('textarea.draft, textarea.enclase-t').forEach(function (t) {
      var k = t.dataset.k; if (!(k in o)) return;
      if (t.value === o[k]) return;
      t.value = o[k]; sset(k, o[k]);
      try { t.dispatchEvent(new Event('input', { bubbles: true })); } catch (e) {}
    });
    $$('.prod').forEach(function (p) { try { if (K.getL) K.getL()(p.dataset.p); } catch (e) {} });
    $$('textarea.enclase-t').forEach(function (t) { renderHL(t); });
    renderOblig();
    APPLYING = false;
  }
  var ME = lsGet('sv-moi', null); // {c, id, n}
  var MAJ_KEY = 'sv-maj-' + FID;
  function localMaj() { return +(lsGet(MAJ_KEY, 0) || 0); }
  var saveT = null, liveT = null;
  function changed() {
    if (MIRROR || APPLYING) return;
    lsSet(MAJ_KEY, Date.now());
    clearTimeout(saveT); saveT = setTimeout(cloudSave, LIVE && LIVE.st === 'on' ? 15000 : 2500); // en séance, le professeur reçoit déjà le texte en direct : on enregistre moins souvent pour ne pas encombrer le serveur
    sendState();
    pill();
  }
  if (!MIRROR) document.addEventListener('input', function (e) { if (e.target && e.target.matches && e.target.matches('textarea.draft')) changed(); }, true);

  function apiGet(params) {
    if (!API) return Promise.reject(new Error('noapi'));
    var u = API + (API.indexOf('?') < 0 ? '?' : '&') + Object.keys(params).map(function (k) { return k + '=' + encodeURIComponent(params[k]); }).join('&');
    return fetch(u, { method: 'GET', redirect: 'follow' }).then(function (r) { return r.json(); });
  }
  function apiPost(body) {
    if (!API) return Promise.reject(new Error('noapi'));
    return fetch(API, { method: 'POST', redirect: 'follow', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) }).then(function (r) { return r.json(); });
  }
  var CLOUD = 'off';
  function cloudSave() {
    if (!ME || !API || MIRROR) return;
    CLOUD = 'wait'; pill();
    apiPost({ a: 'save', e: ME.id, c: ME.c, n: ME.n, f: FID, t: localMaj(), d: collect() })
      .then(function (r) { CLOUD = r && r.ok ? 'ok' : 'ko'; pill(); })
      .catch(function () { CLOUD = 'ko'; pill(); });
  }
  function cloudLoad() {
    if (!ME || !API || MIRROR) return;
    CLOUD = 'wait'; pill();
    apiGet({ a: 'load', e: ME.id, f: FID }).then(function (r) {
      if (!r || !r.ok) { CLOUD = 'ko'; pill(); return; }
      if (r.d && +r.t > localMaj()) { applyTexts(r.d); lsSet(MAJ_KEY, +r.t); toast('☁️ Ton travail a été récupéré.'); CLOUD = 'ok'; }
      else if (Object.keys(collect()).length && (!r.t || localMaj() > +r.t)) cloudSave();
      else CLOUD = 'ok';
      pill();
    }).catch(function () { CLOUD = 'ko'; pill(); });
  }
  var ROSTER = {}; // classe -> [[id, nom]]
  function loadRoster() {
    if (Object.keys(ROSTER).length) return Promise.resolve(ROSTER);
    var cached = lsGet('sv-roster', null);
    if (cached && cached.t && Date.now() - cached.t < 7 * 864e5) { ROSTER = cached.r; return Promise.resolve(ROSTER); }
    return apiGet({ a: 'classes' }).then(function (r) { if (r && r.ok) { ROSTER = r.classes; lsSet('sv-roster', { t: Date.now(), r: ROSTER }); } return ROSTER; });
  }

  /* ---------- fenêtre « Qui es-tu ? » ---------- */
  var modal = document.createElement('div'); modal.className = 'sv-modal'; modal.innerHTML = '<div class="sv-card"></div>';
  document.body.appendChild(modal);
  modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
  function closeModal() { modal.classList.remove('on'); }
  var WHO_REDRAW = null;
  function orgCheck() {
    return;
    if (!ME || !LIVE || !LIVE.teams || modal.classList.contains('on')) return;
    var o = LIVE.teams.org, m = ME.mode;
    var bad = (o === 'solo' && m !== 'solo') || (o === 'binome' && m !== 'binome') || ((o === 'groupe3' || o === 'groupe4') && m !== 'groupe');
    if (bad && o !== 'prof') { toast('Ton professeur a changé l\'organisation : choisis avec qui tu travailles.'); openWho(); }
  }
  function openWho(after, rosterOverride) {
    var card = $('.sv-card', modal); modal.classList.add('on');
    var classes = rosterOverride ? Object.keys(rosterOverride) : (CLASSES[NIV] || Object.keys(CLASSES).reduce(function (a, k) { return a.concat(CLASSES[k]); }, []));
    var cur = { c: ME && classes.indexOf(ME.c) >= 0 ? ME.c : (classes.length === 1 ? classes[0] : ''), id: ME ? ME.id : '', n: ME ? ME.n : '',
      mode: ME && /^(solo|binome|groupe)$/.test(ME.mode || '') ? ME.mode : '', w: ME && ME.w ? ME.w.slice() : [] };
    // séance en classe : sur les ordinateurs partagés du collège, le prénom et le binôme d'avant ne sont pas repris
    if (LIVE && LIVE.code && (!ME || ME.live !== LIVE.code)) { cur.id = ''; cur.n = ''; cur.w = []; cur.mode = ''; }
    var ORGN = 'libre'; // les élèves choisissent toujours : seul, binôme (2) ou groupe (3 à 8)
    var MODES = { libre: ['solo', 'binome', 'groupe'], solo: ['solo'], binome: ['binome'], groupe3: ['groupe'], groupe4: ['groupe'], prof: ['solo'] }[ORGN] || ['solo', 'binome', 'groupe'];
    if (MODES.indexOf(cur.mode) < 0) cur.mode = MODES.length === 1 ? MODES[0] : '';
    var MAXW = function () { return cur.mode === 'binome' ? 1 : cur.mode === 'groupe' ? 7 : 0; };
    var lastList = null, lastErr = '';
    WHO_REDRAW = function () { if (modal.classList.contains('on') && lastList) draw(lastList, lastErr); };
    function takenInfo(id) { var T = LIVE && LIVE.teams && LIVE.teams.taken; var t = T && T[id]; if (!t) return null; if (t.w && t.w.indexOf(cur.id) >= 0) return null; if (cur.mode === 'groupe' && t.mode === 'groupe' && (!t.team || t.n < MAXW() + 1)) return null; return t; }
    function pickedMe(id) { var T = LIVE && LIVE.teams && LIVE.teams.taken; var t = T && T[cur.id]; return !!(t && t.w && t.w.indexOf(id) >= 0); }
    function draw(list, err) {
      list = list || []; lastList = list; lastErr = err || '';
      var modeH = '<div style="margin-top:10px"><b>1. Je travaille :</b><div class="sv-g" data-g="m">' +
        [['solo', ORGN === 'prof' ? '👥 Mon professeur fait les groupes' : '👤 Seul(e)'], ['binome', '👥 En binôme'], ['groupe', '👨‍👩‍👧 En groupe (3 à 8)']].filter(function (m) { return MODES.indexOf(m[0]) >= 0; }).map(function (m) { return '<button type="button" data-m="' + m[0] + '" class="' + (cur.mode === m[0] ? 'sel' : '') + '">' + m[1] + '</button>'; }).join('') + '</div></div>';
      var clsH = !cur.mode ? '' : '<div style="margin-top:10px"><b>2. Ma classe :</b><div class="sv-g" data-g="c">' + classes.map(function (c) { return '<button type="button" data-c="' + c + '" class="' + (c === cur.c ? 'sel' : '') + '">' + esc(CLS_LABEL[c] || c) + '</button>'; }).join('') + '</div></div>';
      var nameH = !(cur.mode && cur.c) ? '' : '<div><b>3. Mon prénom :</b>' + (err ? '<div class="sv-muted" style="color:#c62828">' + err + '</div>' : '') + '<div class="sv-g" data-g="n">' + list.map(function (x) { return '<button type="button" data-id="' + esc(x[0]) + '" data-n="' + esc(x[1]) + '" class="' + (x[0] === cur.id ? 'sel' : '') + '">' + esc(x[1]) + '</button>'; }).join('') + '</div></div>';
      var mx = MAXW();
      var withH = !(mx && cur.id) ? '' : '<div><b>4. ' + (mx === 1 ? 'Mon binôme (touche son prénom) :' : 'Mes camarades de groupe (2 à 7) :') + '</b> <span class="sv-muted">Chacun écrit sur son propre ordinateur ou sa tablette. Les camarades déjà pris sont grisés.</span><div class="sv-g" data-g="w">' +
        list.filter(function (x) { return x[0] !== cur.id; }).map(function (x) { var t = takenInfo(x[0]), sel = cur.w.indexOf(x[0]) >= 0, pm = pickedMe(x[0]);
          return '<button type="button" data-id="' + esc(x[0]) + '" class="' + (sel ? 'sel' : '') + (t && !sel ? ' taken' : '') + (pm && !sel ? ' pm' : '') + '"' + (t && !sel ? ' disabled title="' + esc(t.lab) + '"' : '') + '>' + (pm && !sel ? '⭐ ' : '') + esc(x[1]) + (t && !sel ? '<small> · ' + esc(t.lab) + '</small>' : '') + '</button>'; }).join('') + '</div>' +
        (list.some(function (x) { return pickedMe(x[0]); }) ? '<div class="sv-muted">⭐ = ce camarade t\'a déjà choisi(e).</div>' : '') + '</div>';
      var ok = cur.id && cur.mode && (cur.mode === 'solo' || (cur.mode === 'binome' && cur.w.length === 1) || (cur.mode === 'groupe' && cur.w.length >= 2 && cur.w.length <= MAXW()));
      card.innerHTML = '<h3>👤 Qui es-tu ?</h3><div class="sv-muted">Ton travail est enregistré et tu le retrouves sur un autre appareil (téléphone, tablette, ordinateur).</div>' + '<div style="margin:8px 0 2px"><button type="button" class="sv-b2" data-a="maison">🏠 Séance à la maison (j\'ai un code)</button></div>' + modeH + clsH + nameH + withH +
        '<div class="sv-act">' + (ME ? '<button type="button" class="sv-b2" data-a="out">Ce n\'est pas moi : me déconnecter</button>' : '') + '<button type="button" class="sv-b2" data-a="close">Plus tard</button><button type="button" class="sv-b1" data-a="ok" ' + (ok ? '' : 'disabled style="opacity:.5"') + '>C\'est moi ✔</button></div>';
      $$('[data-g="m"] button', card).forEach(function (b) { b.onclick = function () { cur.mode = b.dataset.m; var m = MAXW(); if (cur.w.length > m) cur.w = cur.w.slice(0, m); draw(list, err); }; });
      $$('[data-g="c"] button', card).forEach(function (b) { b.onclick = function () { cur.c = b.dataset.c; cur.id = ''; cur.w = []; refresh(); }; });
      $$('[data-g="n"] button', card).forEach(function (b) { b.onclick = function () { cur.id = b.dataset.id; cur.n = b.dataset.n; cur.w = cur.w.filter(function (x) { return x !== cur.id; }); draw(list, err); }; });
      $$('[data-g="w"] button', card).forEach(function (b) { b.onclick = function () {
        var id = b.dataset.id, k = cur.w.indexOf(id); if (b.disabled) return;
        if (k >= 0) cur.w.splice(k, 1); else { if (MAXW() === 1) cur.w = [id]; else if (cur.w.length < MAXW()) cur.w.push(id); else toast('Ton groupe est complet (' + (MAXW() + 1) + ' élèves).'); }
        draw(list, err); }; });
      $('[data-a="close"]', card).onclick = function () { WHO_REDRAW = null; closeModal(); };
      $('[data-a="maison"]', card).onclick = function () { WHO_REDRAW = null; openMaison(); };
      if ($('[data-a="out"]', card)) $('[data-a="out"]', card).onclick = function () { if (ME && ME.maison) { lsSet('sv-moi', null); location.reload(); return; } ME = null; lsSet('sv-moi', null); closeModal(); pill(); toast('Tu es déconnecté(e).'); };
      $('[data-a="ok"]', card).onclick = function () {
        if (!ok) return;
        var nm = cur.n || (list.filter(function (x) { return x[0] === cur.id; })[0] || [])[1];
        var wn = cur.w.map(function (id) { return (list.filter(function (x) { return x[0] === id; })[0] || [])[1] || id; });
        var changedId = !ME || ME.id !== cur.id;
        ME = { c: cur.c, id: cur.id, n: nm, mode: cur.mode, w: cur.mode === 'solo' ? [] : cur.w.slice(), wn: cur.mode === 'solo' ? [] : wn, g: '', live: LIVE && LIVE.code || '' };
        lsSet('sv-moi', ME); WHO_REDRAW = null; closeModal(); pill();
        toast('Bonjour ' + nm + ' !' + (wn.length ? ' Tu travailles avec ' + wn.join(', ') + '.' : '') + ' Ton travail est enregistré.');
        if (changedId) { cloudLoad(); GOM = null; loadGoms(); }
        if (LIVE) { hello(); }
        if (after) after();
      };
    }
    function refresh() {
      if (!cur.c) { draw([]); return; }
      if (rosterOverride) { draw(rosterOverride[cur.c] || []); return; }
      draw(null, '');
      card.querySelector('[data-g="n"]') && (card.querySelector('[data-g="n"]').innerHTML = '<span class="sv-muted">Chargement…</span>');
      loadRoster().then(function (R) { draw(R[cur.c] || [], (R[cur.c] || []).length ? '' : 'Liste introuvable.'); })
        .catch(function () { draw([], API ? 'Pas de connexion à la liste des élèves. Réessaie dans un moment.' : 'La sauvegarde en ligne n\'est pas encore activée par ton professeur.'); });
    }
    refresh();
  }

  /* ---------- gommettes (gardées pour toujours, dans le tableau Google) ---------- */
  var GOMS = [];
  (function () { if (window.SV_CAL) return; var sc = document.createElement('script'); sc.src = SRC_DIR + 'calcomanias.js'; sc.onload = function () { pill(); }; document.head.appendChild(sc); })();
  var ACT_LAB = { EE: 'Expression écrite', EO: 'Expression orale', CO: 'Compréhension orale', CE: 'Compréhension écrite', '': '' };
  var GOM = lsGet('sv-gom', null); // {id, l:[[g,act,fiche,t]]}
  function gomInfo(id) { return GOMS.filter(function (x) { return x[0] === id; })[0] || ['?', '🏅', 'Gommette']; }
  function myGoms() { return GOM && ME && GOM.id === ME.id ? GOM.l : []; }
  function loadGoms() {
    if (!ME || !API || MIRROR) return;
    apiGet({ a: 'gom', e: ME.id }).then(function (r) { if (r && r.ok) { GOM = { id: ME.id, l: r.g || [] }; lsSet('sv-gom', GOM); pill(); } }).catch(function () {});
  }
  function gomHTML(g, big) { return window.SV_CAL ? SV_CAL.render(g[0], big ? 180 : 88) : '<span style="font-size:40px">🏅</span>'; }
  function gomName(id) { return window.SV_CAL ? SV_CAL.info(id).txt : 'Calcomanía'; }
  function openAlbum() {
    var card = $('.sv-card', modal); modal.classList.add('on');
    var L = myGoms().slice().sort(function (a, b) { return b[3] - a[3]; });
    card.innerHTML = '<h3>🏅 Mis calcomanías (' + L.length + ')</h3>' + (L.length ? '<div class="sv-album">' + L.map(function (g) {
      var d = g[3] ? new Date(g[3]).toLocaleDateString('fr-FR') : '';
      return '<div class="sv-gw">' + gomHTML(g) + '<div class="sv-muted">' + esc(d) + (g[1] ? '<br>' + esc(ACT_LAB[g[1]] || g[1]) : '') + '</div></div>'; }).join('') + '</div>' : '<p class="sv-muted">Tu n\'as pas encore de calcomanía. Travaille bien en classe : ton professeur en donne aux meilleurs !</p>') +
      '<div class="sv-act"><button type="button" class="sv-b1" data-a="close">Fermer</button></div>';
    $('[data-a="close"]', card).onclick = closeModal;
  }
  function gotGom(g) {
    if (!ME) return; if (!GOM || GOM.id !== ME.id) GOM = { id: ME.id, l: [] };
    GOM.l.push([g.id, g.act || '', FID, g.t || Date.now()]); lsSet('sv-gom', GOM); pill();
    var w = document.createElement('div'); w.className = 'sv-win sv-wincal';
    w.innerHTML = '<div>' + gomHTML([g.id], true) + '</div><b>¡Enhorabuena! Nueva calcomanía</b><small>Elle reste dans ton album 🏅 pour toujours.</small>';
    document.body.appendChild(w); w.onclick = function () { w.remove(); }; setTimeout(function () { w.remove(); }, 8000);
  }

  /* ---------- pastille en bas à droite ---------- */
  var pillEl = document.createElement('div'); pillEl.className = 'sv-pill';
  pillEl.innerHTML = '<button type="button" data-p="gom" hidden></button><button type="button" data-p="who"></button><button type="button" data-p="live"></button>';
  if (!MIRROR) document.body.appendChild(pillEl);
  function placePill() { var h = document.querySelector('header'); var b = h ? h.getBoundingClientRect().bottom : 0; document.documentElement.style.setProperty('--svtop', Math.max(8, b + 8) + 'px'); }
  placePill(); window.addEventListener('scroll', placePill, { passive: true }); window.addEventListener('resize', placePill);
  function pill() {
    var b1 = $('[data-p="who"]', pillEl), b2 = $('[data-p="live"]', pillEl);
    var dot = CLOUD === 'ok' ? 'ok' : CLOUD === 'wait' ? 'wait' : CLOUD === 'ko' ? 'ko' : '';
    b1.innerHTML = ME ? '<span class="sv-dot ' + dot + '"></span>' + (ME.maison ? '🏠 ' : '') + (ME.maison ? '' : ME.mode === 'groupe' ? '👨‍👩‍👧 ' : ME.mode === 'binome' ? '👥 ' : '👤 ') + esc(ME.n) + (ME.g ? ' · ' + esc(ME.g) : (ME.wn && ME.wn.length ? ' + ' + esc(ME.wn.join(', ')) : '')) : '👤 Me connecter';
    b1.title = ME ? (CLOUD === 'ok' ? 'Travail enregistré en ligne' : CLOUD === 'ko' ? 'Pas de connexion : ton travail reste sur cet appareil' : 'Enregistrement…') : 'Choisir ma classe et mon prénom';
    reminders();
    noAide();
    var bg = $('[data-p="gom"]', pillEl), ng = myGoms().length; bg.hidden = !ME; bg.innerHTML = '🏅 ' + ng; bg.title = 'Mis calcomanías';
    b2.className = LIVE ? 'live' : '';
    b2.innerHTML = LIVE ? '<span class="sv-dot ' + (LIVE.st === 'on' ? 'ok' : LIVE.st === 'wait' ? 'wait' : 'ko') + '" style="background:#fff"></span>Séance ' + esc(LIVE.code) : '🎓 Séance en classe';
  }
  $('[data-p="who"]', pillEl).onclick = function () { openWho(); };
  $('[data-p="gom"]', pillEl).onclick = function () { openAlbum(); };
  // rappel dans la Tarea en casa : se connecter pour la retrouver en classe
  function reminders() {
    if (MIRROR) return;
    $$('.prod, #transBox').forEach(function (p) {
      var r = $('.sv-remind', p);
      if (!r) { r = document.createElement('div'); r.className = 'sv-remind'; p.insertBefore(r, p.children[1] || null); }
      if (ME) r.innerHTML = '<span class="sv-dot ok"></span>Connecté(e) : <b>' + esc(ME.n) + '</b>. Ta Tarea est enregistrée : tu la retrouveras en classe.';
      else { r.innerHTML = '🔐 <b>Connecte-toi (classe + prénom)</b> pour retrouver ta Tarea en classe, sur n\'importe quel appareil. <button type="button" class="btn sec">👤 Me connecter</button>'; $('button', r).onclick = function () { openWho(); }; }
      r.classList.toggle('on', !ME);
    });
  }
  $('[data-p="live"]', pillEl).onclick = function () { if (LIVE) openLiveInfo(); else openJoin(); };

  /* =====================================================================
     4. Séance en direct (élève)
     ===================================================================== */
  var LIVE = null; // {code, link, st, watched}
  function loadLibs() {
    if (window.Peer && window.mqtt) return Promise.resolve();
    if (window.SV_TEST_BUS) return Promise.resolve();
    return new Promise(function (res, rej) { var s = document.createElement('script'); s.src = LIBS; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
  }
  function topic(code, dir) { return 'sv-fiches/' + code.toLowerCase() + '/' + dir; }
  function Link(code, myId, onMsg, onStatus) {
    var self = this; this.code = code; this.id = myId; this.mode = null; this.queue = []; this.onMsg = onMsg; this.onStatus = onStatus; this.tries = 0;
    if (window.SV_TEST_BUS) { var bc = new BroadcastChannel('svbus-' + code); this.bc = bc; bc.onmessage = function (e) { var d = e.data; if (d.dir === 'down' && (d.m.to === '*' || d.m.to === self.id)) onMsg(d.m); }; this.mode = 't'; setTimeout(function () { onStatus('on'); }, 30); return; }
    this.tryPeer();
  }
  Link.prototype.tryPeer = function () {
    var self = this; this.onStatus('wait'); var done = false;
    var fail = function () { if (done) return; done = true; try { self.peer && self.peer.destroy(); } catch (e) {} self.tryMqtt(); };
    setTimeout(fail, 9000);
    try {
      this.peer = new Peer(undefined, PEER_OPTS);
      this.peer.on('error', fail);
      this.peer.on('open', function () {
        var c = self.peer.connect(NET_PREFIX + self.code.toLowerCase(), { reliable: true });
        c.on('open', function () { if (done) { try { c.close(); } catch (e) {} return; } done = true; self.conn = c; self.mode = 'p'; self.onStatus('on'); self.flush(); });
        c.on('data', function (d) { try { var m = typeof d === 'string' ? JSON.parse(d) : d; if (!m.to || m.to === '*' || m.to === self.id) self.onMsg(m); } catch (e) {} });
        c.on('close', function () { if (self.mode === 'p') { self.mode = null; self.onStatus('off'); setTimeout(function () { self.tryPeer(); }, 2500); } });
        c.on('error', fail);
      });
    } catch (e) { fail(); }
  };
  Link.prototype.tryMqtt = function () {
    var self = this; if (this.mq) return;
    try {
      this.mq = mqtt.connect(MQTT_URLS[this.tries++ % 2], { clientId: 'el-' + rid(6), reconnectPeriod: 4000, connectTimeout: 8000 });
      this.mq.on('connect', function () { self.mq.subscribe(topic(self.code, 'down')); self.mode = 'm'; self.onStatus('on'); self.flush(); });
      this.mq.on('close', function () { if (self.mode === 'm') self.onStatus('off'); });
      this.mq.on('error', function () { self.onStatus('off'); });
      this.mq.on('message', function (t, p) { try { var d = JSON.parse(p.toString()); if (d.to === '*' || d.to === self.id || !d.to) self.onMsg(d); } catch (e) {} });
    } catch (e) { this.onStatus('off'); }
  };
  Link.prototype.send = function (msg) {
    msg.id = this.id; var s = JSON.stringify(msg);
    if (this.mode === 't') { this.bc.postMessage({ dir: 'up', m: msg }); return true; }
    if (this.mode === 'p' && this.conn && this.conn.open) { try { this.conn.send(s); return true; } catch (e) {} }
    if (this.mode === 'm' && this.mq && this.mq.connected) { this.mq.publish(topic(this.code, 'up'), s); return true; }
    if (msg.t === 'state') this.queue = this.queue.filter(function (q) { return q.t !== 'state'; });
    this.queue.push(msg); return false;
  };
  Link.prototype.flush = function () { var q = this.queue; this.queue = []; var self = this; q.forEach(function (m) { self.send(m); }); };
  Link.prototype.close = function () { try { this.peer && this.peer.destroy(); } catch (e) {} try { this.mq && this.mq.end(true); } catch (e) {} try { this.bc && this.bc.close(); } catch (e) {} };

  function anchorInfo() {
    var els = $$('#app > *, #app .box, #app h2, #app h3'), y = window.scrollY, best = -1, off = 0;
    for (var i = 0; i < els.length; i++) { var r = els[i].getBoundingClientRect(); if (r.top + window.scrollY <= y + 2) { best = i; off = y - (r.top + window.scrollY); } else break; }
    return { a: best, o: Math.round(off) };
  }
  function screenInfo() {
    var a = document.activeElement, f = a && a.matches && a.matches('textarea, input') ? (a.dataset.k || '') : '';
    var an = anchorInfo();
    return { w: window.innerWidth, h: window.innerHeight, y: Math.round(window.scrollY), a: an.a, o: an.o, z: +(getComputedStyle(document.documentElement).getPropertyValue('--zoom') || 1), f: f, flips: $$('.card.flip').map(function (c) { return $$('.card').indexOf(c); }) };
  }
  var lastTexts = '';
  var AWAY = false, AWAYN = 0;
  function setAway(on) {
    if (MIRROR || !LIVE || !LIVE.link || AWAY === on) return;
    AWAY = on; if (on) AWAYN++;
    // sorties d'écran : plus de compteur ni de pénalité en classe (demande du 11/12/2026)
    try { LIVE.link.send({ t: 'state', away: AWAY, awayN: AWAYN, name: ME ? ME.n : '?', c: ME ? ME.c : '' }); } catch (e) {}
  }
  document.addEventListener('visibilitychange', function () { setAway(document.hidden); });
  window.addEventListener('pagehide', function () { setAway(true); });
  // plus de « sortie » sur une simple perte de focus (son, vidéo, clavier, centre de contrôle) : seulement onglet changé ou page fermée
  window.addEventListener('focus', function () { setAway(false); });
  /* travail collaboratif en direct : sous chaque zone d'écriture, ce qu'écrivent les autres membres du binôme / groupe */
  var MATES = [];
  function matesDraw() {
    $$('.sv-mates').forEach(function (b) { b.remove(); });
    if (!MATES.length || !LIVE) return;
    $$('textarea.draft, textarea.enclase-t').forEach(function (t) {
      var k = t.dataset.k; if (!k) return;
      var parts = MATES.filter(function (m) { return m.texts && String(m.texts[k] || '').trim(); });
      var b = document.createElement('div'); b.className = 'sv-mates';
      b.innerHTML = '<div class="svm-h">👥 ' + (MATES.length > 1 ? 'Ton groupe écrit' : esc(String(MATES[0].name || '').split(' ')[0]) + ' écrit') + ' en direct</div>' +
        (parts.length ? parts.map(function (m) { return '<div class="svm-p"><b>' + esc(String(m.name || '').split(' ')[0]) + ' :</b> ' + esc(m.texts[k]).replace(/\n/g, '<br>') + '</div>'; }).join('') : '<div class="svm-p" style="color:#999">Rien pour l\'instant…</div>');
      t.parentNode.insertBefore(b, t.nextSibling);
    });
  }
  /* texte d'équipe : chaque élève ajoute ses lignes depuis son appareil ; chaque ligne porte le prénom de son auteur */
  var TLINES = [], TLEDIT = null;
  function teamDraw() {
    var box = $('.sv-team'), ta = $('textarea.enclase-t');
    var on = !!(LIVE && LIVE.link && MATES.length && ta && !MIRROR);
    if (!on) { if (box) box.remove(); if (ta) { var hw0 = ta.closest('.hlwrap') || ta; hw0.style.display = ''; } var tg0 = $('.sv-team-perso'); if (tg0) tg0.remove(); return; }
    var hw = ta.closest('.hlwrap') || ta;
    if (!box) {
      box = document.createElement('div'); box.className = 'sv-team';
      hw.parentNode.insertBefore(box, hw);
      var tg = document.createElement('button'); tg.type = 'button'; tg.className = 'sv-team-perso'; tg.textContent = '📝 Mon brouillon personnel';
      tg.onclick = function () { hw.style.display = hw.style.display === 'none' ? '' : 'none'; };
      hw.parentNode.insertBefore(tg, hw);
      hw.style.display = 'none';
    }
    var myId = ME && ME.id, noms = MATES.map(function (m) { return String(m.name || '').split(' ')[0]; });
    var h = '<div class="svt-h">👥 Texte de l\'équipe <small>avec ' + esc(noms.join(', ')) + ' : chacun écrit ses lignes sur son appareil, son prénom s\'affiche devant</small></div><div class="svt-l">';
    h += TLINES.length ? TLINES.map(function (l) {
      var mine = l.id === myId;
      if (TLEDIT === l.k && mine && !LOCK) return '<div class="svt-r mine"><b>' + esc(String(l.n || '').split(' ')[0]) + ' :</b> <input class="svt-ed" value="' + esc(l.tx) + '"> <button type="button" data-ok="' + esc(l.k) + '">✔</button><button type="button" data-del="' + esc(l.k) + '" title="Supprimer ma ligne">🗑</button></div>';
      return '<div class="svt-r' + (mine ? ' mine' : '') + '"' + (mine && !LOCK ? ' data-ed="' + esc(l.k) + '" title="Clique pour corriger ta ligne"' : '') + '><b>' + esc(String(l.n || '').split(' ')[0]) + ' :</b> ' + esc(l.tx) + '</div>';
    }).join('') : '<div class="svt-r" style="color:#888">Personne n\'a encore écrit. Commence !</div>';
    h += '</div>' + (LOCK ? '' : '<div class="svt-add"><input class="svt-in" placeholder="Écris ta phrase en espagnol…" autocomplete="off" spellcheck="false"><button type="button" class="svt-go">➕ Ajouter ma ligne</button></div>');
    var keep = $('.svt-in', box), kv = keep ? keep.value : '', had = keep && document.activeElement === keep;
    box.innerHTML = h;
    var inp = $('.svt-in', box);
    if (inp) { inp.value = kv; if (had) inp.focus(); var go = function () { var v = inp.value.trim(); if (!v || !LIVE || !LIVE.link) return; LIVE.link.send({ t: 'tline', op: 'add', txt: v.slice(0, 600) }); inp.value = ''; inp.focus(); }; $('.svt-go', box).onclick = go; inp.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); go(); } }; }
    $$('[data-ed]', box).forEach(function (r) { r.onclick = function () { TLEDIT = r.dataset.ed; teamDraw(); var e = $('.svt-ed', box); if (e) e.focus(); }; });
    $$('[data-ok]', box).forEach(function (b) { b.onclick = function () { var e = $('.svt-ed', box); if (e && e.value.trim()) LIVE.link.send({ t: 'tline', op: 'edit', k: b.dataset.ok, txt: e.value.trim().slice(0, 600) }); TLEDIT = null; }; });
    $$('[data-del]', box).forEach(function (b) { b.onclick = function () { LIVE.link.send({ t: 'tline', op: 'del', k: b.dataset.del }); TLEDIT = null; }; });
    var ed = $('.svt-ed', box); if (ed) ed.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); var b = $('[data-ok]', box); if (b) b.click(); } };
  }
  if (!MIRROR) { var stT = document.createElement('style'); stT.textContent = '.sv-team{border:2px solid #6a1b9a;border-radius:12px;padding:8px 10px;margin:6px 0;background:#faf7ff}.svt-h{font-weight:800;color:#6a1b9a;margin-bottom:4px}.svt-h small{font-weight:400;color:#555;display:block}.svt-r{padding:4px 6px;border-bottom:1px dashed #e0d4ee;font-size:16px}.svt-r.mine{background:#f1e7fb;cursor:pointer}.svt-r b{color:#6a1b9a}.svt-add{display:flex;gap:6px;margin-top:6px}.svt-in,.svt-ed{flex:1;font:inherit;font-size:16px;padding:6px 8px;border:1px solid #c9b3e0;border-radius:8px}.svt-add button,.svt-r button{font:inherit;font-weight:700;border:none;border-radius:8px;padding:6px 10px;background:#6a1b9a;color:#fff;cursor:pointer}.sv-team-perso{font:inherit;font-size:13px;margin:2px 0 6px;border:1px solid #ccc;border-radius:999px;background:#fff;padding:3px 10px;cursor:pointer}'; document.head.appendChild(stT); }
  function sendState(force) {
    if (!LIVE || !LIVE.link) return;
    clearTimeout(liveT);
    liveT = setTimeout(function () {
      var tx = collect(), js = JSON.stringify(tx);
      var msg = { t: 'state', name: ME ? ME.n : '?', c: ME ? ME.c : '', mode: ME ? ME.mode || 'solo' : '', g: ME ? ME.g || '' : '', w: ME ? ME.w || [] : [], wn: ME ? ME.wn || [] : [], lock: LOCK, away: AWAY, awayN: AWAYN, fiche: FID, url: location.href.split('?')[0].split('#')[0], title: document.title, scr: screenInfo() };
      if (js !== lastTexts || force) { msg.texts = tx; lastTexts = js; }
      LIVE.link.send(msg);
    }, force ? 0 : (LIVE.link.mode === 'm' ? 1200 : 400));
  }
  if (!MIRROR) {
    window.addEventListener('scroll', function () { if (LIVE) sendState(); }, { passive: true });
    window.addEventListener('resize', function () { if (LIVE) sendState(); });
    document.addEventListener('click', function () { if (LIVE) setTimeout(sendState, 500); }, true);
    document.addEventListener('focusin', function () { if (LIVE) sendState(); }, true);
    setInterval(function () { if (LIVE) sendState(true); }, 8000);
    // connecté à une séance mais pas encore identifié (fenêtre fermée par erreur) : on redemande le prénom
    setInterval(function () {
      if (!LIVE || !LIVE.link || LIVE.link.mode == null || LIVE.ok) return;
      var m = document.querySelector('.sv-modal.on'); if (m) return;
      if (LIVE.roster) whoForLive(); else LIVE.link.send({ t: 'join', fiche: FID, c: ME ? ME.c : '' });
    }, 15000);
  }
  function onLiveMsg(d) {
    if (LIVE && !LIVE.prof && d && d.t !== 'end') { LIVE.prof = true; setTimeout(gateLycee, 0); }
    if (d.t === 'roster') { LIVE.roster = d; LIVE.teams = { org: d.org || 'libre', taken: d.taken || {} }; if (LIVE.pendingWho) { LIVE.pendingWho = false; whoForLive(); } }
    else if (d.t === 'mates') { MATES = (d.team || []).filter(function (m) { return m.id !== (ME && ME.id) && m.id !== LIVE.id; }); matesDraw(); teamDraw(); }
    else if (d.t === 'tlines') { TLINES = d.lines || []; teamDraw(); }
    else if (d.t === 'teams') { LIVE.teams = { org: d.org || 'libre', taken: d.taken || {} }; if (WHO_REDRAW) WHO_REDRAW(); orgCheck(); }
    else if (d.t === 'hello?') { hello(); }
    else if (d.t === 'msg') { toast('💬 Professeur : ' + d.text, 9000); }
    else if (d.t === 'watch') { document.body.classList.toggle('sv-watched', !!d.on); }
    else if (d.t === 'end') { toast('La séance est terminée. Ton travail reste enregistré.'); setTimer(null); setLock(false); leaveLive(); REVEAL = false; noAide(); }
    else if (d.t === 'timer') { setTimer(d.timer); }
    else if (d.t === 'oblig') { OBL = d.o || null; lsSet('sv-obl-' + FID, OBL); renderOblig(); if (OBL && !d.quiet) { toast('📌 Ton professeur t\'a donné du vocabulaire et de la grammaire obligatoires.'); var bx = $('.sv-oblig'); if (bx) bx.scrollIntoView({ behavior: 'smooth', block: 'center' }); } sendState(true); }
    else if (d.t === 'group') { if (ME) { ME.g = d.g || ''; if (d.w) { ME.w = d.w; ME.wn = d.wn || []; ME.mode = !d.w.length ? 'solo' : d.w.length === 1 ? 'binome' : 'groupe'; } lsSet('sv-moi', ME); pill(); if (!d.quiet) toast(ME.wn && ME.wn.length ? '👥 Ton professeur t\'a mis(e) avec ' + ME.wn.join(', ') + '.' : '👤 Tu travailles seul(e).'); sendState(true); } }
    else if (d.t === 'lock') { setLock(!!d.on, d.final); sendState(true); teamDraw(); if (d.on && saveT) { clearTimeout(saveT); saveT = null; cloudSave(); } }
    else if (d.t === 'correct') { if (LIVE && LIVE.link) LIVE.link.send({ t: 'report', r: report() }); }
    else if (d.t === 'reveal') { reveal(d.act, d); }
    else if (d.t === 'fine') { fineShow(d.f); }
    else if (d.t === 'trace') { gotTrace(d.tr, d.quiet); }
    else if (d.t === 'winner') { winner(d); }
    else if (d.t === 'gom') { gotGom(d.g || {}); }
    else if (d.t === 'dlg' || d.t === 'dlgtick' || d.t === 'dlgtx') { dlgMsg(d); }
  }
  function hello() { if (LIVE && LIVE.link && ME) { LIVE.link.send({ t: 'hello', name: ME.n, c: ME.c, mode: ME.mode || 'solo', g: ME.g || '', w: ME.w || [], wn: ME.wn || [], fiche: FID, url: location.href.split('?')[0].split('#')[0], title: document.title }); sendState(true); } }
  function whoForLive() {
    var R = LIVE.roster && LIVE.roster.classes;
    if (R && Object.keys(R).length) {
      if (ME && ME.live === LIVE.code && R[ME.c] && R[ME.c].some(function (x) { return x[0] === ME.id; })) { confirmMe(R); return; }
      openWho(function () { hello(); }, R);
    } else openWho(function () { hello(); });
  }
  function joinLive(code) {
    code = (code || '').trim().toUpperCase(); if (!code) return;
    if (LIVE) leaveLive();
    // toujours anonyme au départ : sur un ordinateur partagé, l'élève confirme d'abord qui il est
    var tmpId = 'anon-' + rid(6);
    LIVE = { code: code, st: 'wait' }; pill();
    lsSet('sv-live', { code: code, t: Date.now() });
    loadLibs().then(function () {
      LIVE.link = new Link(code, tmpId, onLiveMsg, function (st) {
        LIVE.st = st; pill();
        if (st === 'on') { LIVE.link.send({ t: 'join', fiche: FID, c: ME ? ME.c : '' }); if (LIVE.ok) hello(); else if (ME && ME.live === code) confirmMe(LIVE.roster && LIVE.roster.classes); else if (!LIVE.pendingWho) { LIVE.pendingWho = true; setTimeout(function () { if (LIVE && LIVE.pendingWho) { LIVE.pendingWho = false; whoForLive(); } }, 2500); } }
      });
    }).catch(function () { LIVE.st = 'off'; pill(); toast('Impossible de se connecter à la séance (réseau).'); });
  }
  // quand l'élève choisit son nom pendant une séance, son identifiant de connexion change
  var _setMe = function () { if (LIVE && LIVE.link && ME) { LIVE.link.id = ME.id; hello(); } };
  var _who = openWho; openWho = function (after, r) { _who(function () { if (LIVE) LIVE.ok = 1; okMark(); _setMe(); if (after) after(); }, r); };
  // « Tu es bien … ? » : évite qu'un élève soit connecté sous le nom de celui qui a utilisé l'ordinateur avant lui
  function okMark() { try { if (LIVE && ME) sessionStorage.setItem('sv-ok-' + LIVE.code, ME.id); } catch (e) {} }
  function confirmMe(R) {
    if (!LIVE || LIVE.ok || !ME) return;
    // simple rechargement (F5) dans le même onglet : pas de question
    try { if (sessionStorage.getItem('sv-ok-' + LIVE.code) === ME.id) { LIVE.ok = 1; _setMe(); return; } } catch (e) {}
    if (modal.classList.contains('on') && $('[data-a="me-ok"]', modal)) return;
    var card = $('.sv-card', modal); modal.classList.add('on');
    card.innerHTML = '<h3>👋 Tu es bien <b>' + esc(ME.n || '') + '</b>' + (ME.c ? ' (' + esc(ME.c) + ')' : '') + ' ?</h3>' + (ME.wn && ME.wn.length ? '<p>Avec : ' + esc(ME.wn.join(', ')) + '</p>' : '') +
      '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px"><button type="button" class="sv-b1" data-a="me-ok" style="font-size:18px;padding:12px 18px">✅ Oui, c\'est moi</button><button type="button" class="sv-b2" data-a="me-no" style="font-size:18px;padding:12px 18px">🔄 Non, je choisis mon nom</button></div>';
    $('[data-a="me-ok"]', card).onclick = function () { closeModal(); LIVE.ok = 1; okMark(); _setMe(); };
    $('[data-a="me-no"]', card).onclick = function () { ME.live = null; ME.w = []; ME.wn = []; ME.mode = ''; lsSet('sv-moi', ME); closeModal(); var RR = R || (LIVE.roster && LIVE.roster.classes); openWho(function () { hello(); }, RR && Object.keys(RR).length ? RR : undefined); };
  }
  function leaveLive() { MATES = []; TLINES = []; setTimeout(function () { try { teamDraw(); matesDraw(); } catch (e) {} }, 0); if (LIVE && LIVE.link) { try { LIVE.link.send({ t: 'bye' }); } catch (e) {} LIVE.link.close(); } LIVE = null; lsSet('sv-live', null); document.body.classList.remove('sv-watched'); pill(); setTimeout(gateLycee, 0); }
  function openJoin() {
    var card = $('.sv-card', modal); modal.classList.add('on');
    card.innerHTML = '<h3>🎓 Séance en classe</h3><div class="sv-muted">Écris le code donné par ton professeur.</div><div style="margin:12px 0"><input class="sv-code" maxlength="6" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="CODE"></div>' +
      '<div class="sv-act"><button type="button" class="sv-b2" data-a="close">Annuler</button><button type="button" class="sv-b1" data-a="go">Rejoindre</button></div>';
    var inp = $('input', card); setTimeout(function () { inp.focus(); }, 50);
    $('[data-a="close"]', card).onclick = closeModal;
    var go = function () { var c = inp.value.trim(); if (c.length < 3) { inp.focus(); return; } closeModal(); joinLive(c); };
    $('[data-a="go"]', card).onclick = go; inp.onkeydown = function (e) { if (e.key === 'Enter') go(); };
  }
  function openLiveInfo() {
    var card = $('.sv-card', modal); modal.classList.add('on');
    card.innerHTML = '<h3>🎓 Séance ' + esc(LIVE.code) + '</h3><div>' + (LIVE.st === 'on' ? '✅ Connecté(e) à ton professeur.' : '⏳ Connexion en cours…') + '</div><div class="sv-muted" style="margin-top:6px">Ton professeur peut voir ta fiche pendant la séance.' + (ME ? ' Tu es <b>' + esc(ME.n) + '</b>.' : '') + '</div>' +
      '<div class="sv-act"><button type="button" class="sv-b3" data-a="leave">Quitter la séance</button>' + (ME ? '' : '<button type="button" class="sv-b2" data-a="who">Choisir mon prénom</button>') + '<button type="button" class="sv-b1" data-a="close">OK</button></div>';
    $('[data-a="close"]', card).onclick = closeModal;
    $('[data-a="leave"]', card).onclick = function () { closeModal(); leaveLive(); };
    if ($('[data-a="who"]', card)) $('[data-a="who"]', card).onclick = function () { whoForLive(); };
  }

  /* ---------- sorties d'écran pendant la séance : avertissement puis malus ----------
     1re sortie : avertissement seulement ; ensuite -0,5 point par sortie (maximum -5 points) sur la note de la correction. */
  var PENN = 0;
  function penKey() { return 'sv-sorties-' + FID + '-' + (LIVE && LIVE.code || ''); }
  function malusSorties() { return 0; }
  function sortieAlerte() {
    var w = $('.sv-sortie'); if (!w) { w = document.createElement('div'); w.className = 'sv-sortie'; document.body.appendChild(w); }
    var m = malusSorties();
    w.innerHTML = '<b>⚠️ Tu es sorti(e) de la fiche</b><div>Sorties : <b>' + PENN + '</b>' + (m ? ' · <b>−' + String(m).replace('.', ',') + ' point' + (m > 1 ? 's' : '') + '</b> sur ta note' : ' · la prochaine fois, tu perds 0,5 point') + '</div><small>Reste sur la fiche pendant la séance : ton professeur voit chaque sortie.</small><button type="button">J\'ai compris</button>';
    w.style.display = 'block'; $('button', w).onclick = function () { w.style.display = 'none'; };
    var c = $('.sv-sortie-n'); if (!c) { c = document.createElement('div'); c.className = 'sv-sortie-n'; document.body.appendChild(c); }
    c.textContent = '🚪 ' + PENN + (m ? ' · −' + String(m).replace('.', ',') : ''); c.style.display = 'block';
  }

  /* ---------- Lycée (1re, Terminale) : « En clase » fermé hors de la séance, pas de copier-coller ---------- */
  var LYCEE = (NIV === 'T' || NIV === '1') && !MIRROR;
  var GATED = null;
  function gateLycee() {
    PENN = 0;
    if (!LYCEE) return;
    var open = !!(LIVE && LIVE.prof) || maisonOn();
    var change = GATED !== !open; GATED = !open;
    document.body.classList.toggle('sv-ecferme', !open);
    if (!open) $$('textarea.enclase-t').forEach(function (t) { t.readOnly = true; t.classList.add('sv-locked'); });
    else if (change) $$('textarea.enclase-t').forEach(function (t) { t.readOnly = LOCK; t.classList.toggle('sv-locked', LOCK); });
    $$('.box.enclase .sv-wt').forEach(function (w) { w.style.display = open ? '' : 'none'; });
    if (!open) {
      var cibles = $$('.sv-ecbox'); document.body.classList.toggle('sv-ecsans', !cibles.length); if (!cibles.length) cibles = $$('.box.enclase');
      cibles.forEach(function (bx) {
        if (bx.querySelector('.sv-ecmsg')) return;
        var m = document.createElement('div'); m.className = 'sv-ecmsg';
        m.innerHTML = '🔒 <b>En clase</b> : cette partie s\'ouvre en classe, quand tu rejoins la séance de ton professeur.';
        var lab = bx.querySelector('.svu-ec'); bx.insertBefore(m, lab ? lab.nextSibling : bx.firstChild);
      });
    }
    if (open) $$('.sv-ecmsg').forEach(function (m) { m.remove(); });
  }
  if (LYCEE) {
    var stL = document.createElement('style');
    stL.textContent = 'body.sv-ecferme .sv-ecbox > :not(.sv-ecmsg):not(.svu-ec){display:none!important}' +
      'body.sv-ecferme:not(.sv-ecsans) .box.enclase{display:none!important}' +
      'body.sv-ecferme.sv-ecsans .box.enclase > :not(.sv-ecmsg):not(b){display:none!important}' +
      '.sv-ecmsg{background:#eef3fb;border:2px dashed #90b4e6;border-radius:12px;padding:12px 14px;margin:6px 0;color:#1a3a6b;font-size:16px}' +
      '.box.tarea, .box.tarea *{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}';
    document.head.appendChild(stL);
    var nonCopie = function (e) { var t = e.target; if (!t || !t.closest) return; if (t.closest('.box.tarea, .prod, #tarea, .box.enclase, .sv-ecbox')) { e.preventDefault(); toast('✋ Le copier-coller est désactivé sur cette fiche : écris toi-même.'); } };
    ['copy', 'cut', 'paste', 'drop'].forEach(function (ev) { document.addEventListener(ev, nonCopie, true); });
    document.addEventListener('contextmenu', function (e) { if (e.target && e.target.closest && e.target.closest('.box.tarea')) e.preventDefault(); }, true);
    // texte inséré d'un coup (clavier prédictif mis à part) : on le refuse aussi
    document.addEventListener('beforeinput', function (e) { if (/^insertFrom(Paste|Drop)/.test(e.inputType || '') && e.target && e.target.closest && e.target.closest('.prod, #tarea, .box.enclase')) { e.preventDefault(); toast('✋ Le copier-coller est désactivé sur cette fiche : écris toi-même.'); } }, true);
  }
  if (!MIRROR) {
    var stS = document.createElement('style');
    stS.textContent = '.sv-sortie{display:none;position:fixed;left:50%;top:18%;transform:translateX(-50%);z-index:9800;background:#fff3cd;border:3px solid #e0a800;border-radius:16px;padding:16px 20px;max-width:440px;width:88%;box-shadow:0 10px 40px rgba(0,0,0,.3);font-size:17px;color:#5a4300;text-align:center}' +
      '.sv-sortie div{margin:6px 0}.sv-sortie small{display:block;color:#7a6520}.sv-sortie button{margin-top:10px;font:inherit;font-weight:800;border:none;border-radius:999px;padding:8px 18px;background:#e0a800;color:#fff;cursor:pointer}' +
      '.sv-sortie-n{display:none;position:fixed;left:10px;bottom:10px;z-index:9500;background:#fff3cd;border:2px solid #e0a800;border-radius:999px;padding:4px 12px;font-weight:800;color:#5a4300;font-size:14px}';
    document.head.appendChild(stS);
  }
  setTimeout(gateLycee, 0); setInterval(gateLycee, 1500);

  var SV_UNIFY = null;
  /* ---------- présentation commune des fiches : Tarea en casa en jaune, encadré « En clase » ---------- */
  (function () {
    var st = document.createElement('style');
    st.textContent = '.box.tarea{background:#fffbe6!important;border:1px solid #f3d27a!important;border-left:6px solid #f2c94c!important}' +
      '.box.tarea b.t,.box.tarea .t{color:#5a4300!important}' +
      '.svu-ec{display:inline-block;margin:0 0 8px;padding:4px 12px;border-radius:8px;background:#dbe7f5;color:#1a3a6b;font-weight:800;font-size:15px}';
    document.head.appendChild(st);
    function unify() {
      var root = document.getElementById('app') || document.body;
      var boxes = Array.prototype.slice.call(root.querySelectorAll('.box'));
      var cons = null, tar = root.querySelector('.box.tarea');
      if (tar) { var n = tar.nextElementSibling; while (n && !(n.classList && n.classList.contains('box'))) n = n.nextElementSibling; if (n && !n.classList.contains('obj') && !n.id) cons = n; }
      if (!cons) cons = boxes.filter(function (b) { return !b.id && !b.classList.contains('tarea') && !b.classList.contains('obj') && (b.querySelector('.gx') || b.querySelector('.ej')); })[0] || null;
      // fiche d'évaluation : la consigne de l'évaluation reste visible hors séance (lycée compris)
      var EVF = /Evaluaci[oó]n/i.test((K.D && K.D.etapa) || document.title || '');
      if (cons && EVF) {
        if (cons.querySelector('.svu-ec')) return;
        var le = document.createElement('div'); le.className = 'svu-ec'; le.textContent = '📋 Consigne de l\'évaluation';
        cons.insertBefore(le, cons.firstChild); return;
      }
      if (cons) cons.classList.add('sv-ecbox');
      if (!cons || cons.querySelector('.enclase, .svu-ec')) return;
      // « En clase : » écrit dans la consigne elle-même : on l'enlève, l'étiquette le remplace
      Array.prototype.slice.call(cons.querySelectorAll('b, strong')).forEach(function (b) { if (/^\s*En clase\s*:?\s*$/i.test(b.textContent)) b.remove(); });
      var w = document.createTreeWalker(cons, NodeFilter.SHOW_TEXT), tn; while ((tn = w.nextNode())) { if (/^\s*En clase\s*:\s*/i.test(tn.nodeValue)) { tn.nodeValue = tn.nodeValue.replace(/^\s*En clase\s*:\s*/i, ''); break; } }
      var lab = document.createElement('div'); lab.className = 'svu-ec'; lab.textContent = '🏫 En clase';
      cons.insertBefore(lab, cons.firstChild);
    }
    SV_UNIFY = unify;
    var tries = 0, t = setInterval(function () { unify(); if (++tries > 8) clearInterval(t); }, 400);
  })();

  /* =====================================================================
     4 bis. Séance à la maison (élève malade ou à distance, avec un code)
     ===================================================================== */
  var MAISON_CSS = [
    '.sv-mbox{margin:10px 0;padding:12px 14px;border-radius:12px;background:#fff8e1;border:2px solid #f9a825;font-size:15px;line-height:1.45}',
    '.sv-mbox h3{margin:0 0 6px;color:#8d4e00;font-size:18px}',
    '.sv-mbox ol{margin:6px 0 6px 0;padding-left:22px}.sv-mbox li{margin:3px 0}',
    '.sv-mbox .sv-mact{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}',
    '.sv-mbox button,.sv-rec button{font:inherit;font-size:15px;font-weight:700;border:none;border-radius:10px;padding:9px 14px;cursor:pointer;background:#fff;color:#8d4e00;border:2px solid #f9a825}',
    '.sv-mbox button.pri,.sv-rec button.pri{background:#2e7d32;border-color:#2e7d32;color:#fff}',
    '.sv-mobl{margin:6px 0;padding:8px 10px;background:#fff;border-radius:9px;border:1px dashed #f9a825}',
    '.sv-mobl span{display:inline-block;margin:2px 6px 2px 0;padding:2px 8px;border-radius:999px;background:#ffe0b2}',
    '.sv-mobl span.g{background:#d6e6ff}',
    '.sv-fr{display:block;margin:5px 0 2px;padding:5px 9px;border-radius:7px;background:#fff3cf;color:#4a3b00;font-style:italic;font-size:.95em}',
    'body:not(.sv-frmode) .sv-fr{display:none}',
    '.sv-meth{margin:8px 0;padding:8px 12px;background:#f1f8ff;border-left:4px solid #1565c0;border-radius:8px;font-size:14.5px}',
    '.sv-meth ol{margin:4px 0;padding-left:20px}',
    '.sv-rec{margin:10px 0;padding:12px 14px;border-radius:12px;background:#fce4ec;border:2px solid #d81b60}',
    '.sv-rec h3{margin:0 0 6px;color:#880e4f;font-size:17px}',
    '.sv-rec button{color:#880e4f;border-color:#d81b60}',
    '.sv-rec button.stop{background:#c62828;border-color:#c62828;color:#fff;animation:svpulse 1s infinite}',
    '.sv-rec .it{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:6px 0}',
    '.sv-rec audio{max-width:100%}'
  ].join('\n');
  (function () { var s = document.createElement('style'); s.textContent = MAISON_CSS; document.head.appendChild(s); })();
  var MAISON_FR = null; // traductions françaises des consignes (classe/maison-fr.json)
  function maisonOn() { return !!(ME && ME.maison); }
  function normT(s) { return String(s || '').replace(/\s+/g, ' ').trim().toLowerCase(); }
  function txtOf(html) { var d = document.createElement('div'); d.innerHTML = html || ''; return normT(d.textContent); }
  function findByText(html, root) {
    var t = txtOf(html).slice(0, 70); if (t.length < 8) return null;
    var cands = $$('div, p, li, span', root || $('#app')).filter(function (el) { return !el.closest('.sv-fr, .sv-mbox') && normT(el.textContent).indexOf(t) >= 0; });
    return cands.filter(function (el) { return !cands.some(function (o) { return o !== el && el.contains(o); }); })[0] || null;
  }
  function addFr(el, fr) { if (!el || !fr || $(':scope > .sv-fr', el)) return; var d = document.createElement('div'); d.className = 'sv-fr'; d.innerHTML = '🇫🇷 ' + fr; el.appendChild(d); }
  function loadMaisonFr() {
    if (MAISON_FR) return Promise.resolve(MAISON_FR);
    return fetch(SRC_DIR + 'maison-fr.json').then(function (r) { return r.json(); }).then(function (j) { MAISON_FR = j || {}; return MAISON_FR; }).catch(function () { MAISON_FR = {}; return MAISON_FR; });
  }
  function frTranslate() {
    var t = $('#tarea'); if (t) t.classList.add('on');
    loadMaisonFr().then(function (J) {
      var F = J[FID]; if (!F || !DD) return;
      if ($('#sv-mbox')) maisonBox();
      (DD.cons || []).forEach(function (c, i) { if (F.cons && F.cons[i]) addFr(findByText(c.es), F.cons[i]); });
      if (DD.gram && DD.gram.es && F.gram) addFr($('#app .gx') || findByText(DD.gram.es), F.gram);
      (DD.prod || []).forEach(function (p, i) { if (F.task && F.task[i] && p.task) addFr(findByText(p.task), F.task[i]); });
    });
  }
  // 2 verbes + 2 mots des flashcards, 4 notions de grammaire (seulement si le professeur n'a rien imposé)
  function seeded(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return function () { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 10000) / 10000; }; }
  function maisonOblig() {
    if (OBL && !OBL.auto) return OBL;
    var items = [];
    (DD && DD.vocab || []).forEach(function (set) { (set.cats || []).forEach(function (c) { (c.items || []).forEach(function (it) { if (it && it.es) items.push(it); }); }); });
    var clean = function (es) { return String(es).replace(/\([^)]*\)/g, '').replace(/\s+/g, ' ').trim(); };
    var isVerb = function (es) { return /^[a-záéíóúñü]{2,}(ar|er|ir|ír)(se)?$/i.test(clean(es)); };
    var rnd = seeded((ME ? ME.id : '') + '|' + FID);
    var pick = function (arr, n) { arr = arr.slice(); var out = []; while (arr.length && out.length < n) out.push(arr.splice(Math.floor(rnd() * arr.length), 1)[0]); return out; };
    var verbs = pick(items.filter(function (it) { return isVerb(it.es); }), 2);
    var wpool = items.filter(function (it) { var w = clean(it.es); return !isVerb(it.es) && !/[…?!¿¡.]/.test(w) && w.split(' ').length <= 3 && w.length > 1; });
    var noun = function (it) { return /^(el|la|los|las|un|una)\s/i.test(clean(it.es)); };
    var words = pick(wpool.filter(noun), 4 - verbs.length); if (words.length < 4 - verbs.length) words = words.concat(pick(wpool.filter(function (it) { return !noun(it); }), 4 - verbs.length - words.length));
    var G = [];
    if (DD && DD.gram && DD.gram.es) txtOf(DD.gram.es).split(/\s*[·;]\s*/).forEach(function (x) {
      x = x.replace(/^(et|y)\s+/i, '').trim(); if (x.length > 2 && G.length < 4) G.push([x.charAt(0).toUpperCase() + x.slice(1, 70), 1]);
    });
    var V = verbs.concat(words);
    OBL = { v: V.map(function (it) { return clean(it.es); }), fr: V.map(function (it) { return it.fr || ''; }), g: G, to: 'séance à la maison', auto: 1 };
    lsSet('sv-obl-' + FID, OBL);
    return OBL;
  }
  function maisonLabels() {
    var bt = $('#tarea b.t'); if (bt) bt.textContent = 'Tarea en casa (à faire avant le cours, puis envoyer)';
    $$('#app .enclase .el').forEach(function (el) { if (!el._svl) { el._svl = 1; el.insertAdjacentHTML('beforeend', ' <small>(à faire le jour du cours)</small>'); } });
    $$('.svu-ec').forEach(function (el) { if (/évaluation/.test(el.textContent)) return; el.textContent = '🏫 En clase (à faire le jour du cours)'; });
    var eb = $('#enclase > b'); if (eb) eb.textContent = '✍️ En clase (à faire le jour du cours) – mon brouillon';
  }
  function maisonMethod() {
    var ec = $('#enclase'); if (!ec || $('.sv-meth', ec)) return;
    var m = document.createElement('div'); m.className = 'sv-meth';
    m.innerHTML = '<b>🧭 Comment faire, pas à pas (tu es seul(e) : prends ton temps)</b><ol>' +
      '<li>Relis la consigne <b>En clase</b> et sa traduction en français (encadrés jaunes 🇫🇷).</li>' +
      '<li>Fais une liste de tes idées en français dans ta tête : <b>une idée = une phrase courte</b> en espagnol.</li>' +
      '<li>Si tu bloques, touche <b>💡 Une piste</b> : tu reçois un début de phrase à compléter.</li>' +
      '<li>Place les <b>4 mots obligatoires</b> et les <b>4 points de grammaire</b> (voir l\'encadré 📌), puis surligne-les avec les stylos orange et bleu.</li>' +
      '<li>Touche <b>🔊 Écouter</b> pour entendre ton texte et corriger ce qui sonne faux.</li>' +
      '<li>S\'il faut parler, enregistre-toi plus bas (🎙️), puis clique sur <b>📤 Envoyer à mon professeur</b>.</li></ol>';
    var n = $('.ec-note', ec); if (n) n.parentNode.insertBefore(m, n.nextSibling); else ec.appendChild(m);
  }
  /* --- enregistrements (gardés sur l'appareil jusqu'à l'envoi) --- */
  var RECS = []; // [{id, blob, mime, s}]
  function idb() { return new Promise(function (res, rej) { if (!window.indexedDB) return rej(); var r = indexedDB.open('sv-maison', 1); r.onupgradeneeded = function () { r.result.createObjectStore('recs', { keyPath: 'id' }); }; r.onsuccess = function () { res(r.result); }; r.onerror = rej; }); }
  function recKey() { return (ME ? ME.id : '') + '|' + FID; }
  function recSave() { idb().then(function (db) { var tx = db.transaction('recs', 'readwrite'); tx.objectStore('recs').put({ id: recKey(), l: RECS.map(function (r) { return { id: r.id, blob: r.blob, mime: r.mime, s: r.s }; }) }); }).catch(function () {}); }
  function recLoad() { return idb().then(function (db) { return new Promise(function (res) { var g = db.transaction('recs').objectStore('recs').get(recKey()); g.onsuccess = function () { RECS = (g.result && g.result.l) || []; res(); }; g.onerror = function () { res(); }; }); }).catch(function () {}); }
  function recBox() {
    var box = $('#sv-rec');
    if (!box) {
      box = document.createElement('div'); box.className = 'sv-rec'; box.id = 'sv-rec';
      var after = $('#enclase') || $('#tarea'); if (!after) return;
      after.parentNode.insertBefore(box, after.nextSibling);
    }
    box.innerHTML = '<h3>🎙️ Mon enregistrement oral (pour mon professeur)</h3><div class="sv-muted">Si une consigne te demande de parler, enregistre-toi ici (3 minutes au maximum par enregistrement). Tu peux t\'écouter, recommencer, puis tout envoyer avec la fiche.</div>' +
      '<div class="it"><button type="button" class="pri" data-r="go">🔴 M\'enregistrer</button><span class="sv-muted" data-r="t"></span></div>' +
      RECS.map(function (r, i) { return '<div class="it"><b>Enregistrement ' + (i + 1) + '</b> (' + r.s + ' s)<audio controls src="' + URL.createObjectURL(r.blob) + '"></audio><button type="button" data-del="' + i + '">🗑️ Effacer</button></div>'; }).join('');
    $$('[data-del]', box).forEach(function (b) { b.onclick = function () { if (!confirm('Effacer cet enregistrement ?')) return; RECS.splice(+b.dataset.del, 1); recSave(); recBox(); }; });
    var go = $('[data-r="go"]', box), tl = $('[data-r="t"]', box), MR = null;
    go.onclick = function () {
      if (MR) { MR.stop(); return; }
      if (RECS.length >= 4) { toast('4 enregistrements au maximum : efface-en un pour recommencer.'); return; }
      if (!navigator.mediaDevices || !window.MediaRecorder) { tl.textContent = '⚠️ Cet appareil ne permet pas de s\'enregistrer ici.'; return; }
      navigator.mediaDevices.getUserMedia({ audio: true }).then(function (st) {
        var opt = {}; try { if (MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported('audio/webm;codecs=opus')) opt.mimeType = 'audio/webm;codecs=opus'; opt.audioBitsPerSecond = 32000; } catch (e) {}
        try { MR = new MediaRecorder(st, opt); } catch (e) { MR = new MediaRecorder(st); }
        var ch = [], t0 = Date.now(), tm;
        MR.ondataavailable = function (e) { if (e.data && e.data.size) ch.push(e.data); };
        MR.onstop = function () {
          st.getTracks().forEach(function (x) { x.stop(); }); clearInterval(tm);
          var mime = (MR.mimeType || 'audio/webm').split(';')[0]; MR = null;
          RECS.push({ id: Date.now(), blob: new Blob(ch, { type: mime }), mime: mime, s: Math.round((Date.now() - t0) / 1000) });
          recSave(); recBox(); toast('🎙️ Enregistrement gardé. Écoute-le avant d\'envoyer.');
        };
        MR.start(1000);
        go.textContent = '⏹ Arrêter'; go.className = 'stop';
        tm = setInterval(function () { var s = Math.round((Date.now() - t0) / 1000); tl.textContent = '● ' + Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') + ' / 3:00'; if (s >= 180 && MR) MR.stop(); }, 500);
      }).catch(function () { tl.textContent = '⚠️ Autorise le micro (une fenêtre te le demande), puis réessaie.'; });
    };
  }
  function b64(blob) { return new Promise(function (res, rej) { var r = new FileReader(); r.onload = function () { res(String(r.result).split(',')[1] || ''); }; r.onerror = rej; r.readAsDataURL(blob); }); }
  function maisonSend() {
    if (!maisonOn()) return;
    var d = collect(), n = (allText().match(/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/g) || []).length, nb = compInputs().filter(function (x) { return x.type !== 'radio' && x.value.trim(); }).length;
    if (!$('#tarea') && !$('#enclase')) n = nb;
    if (!n && !RECS.length) { toast('Ta fiche est vide : écris (ou enregistre-toi) avant d\'envoyer.'); return; }
    if (!confirm('Envoyer ta fiche à ton professeur ?\n\n✍️ ' + n + (!$('#tarea') && !$('#enclase') ? ' case' + (n > 1 ? 's' : '') + ' remplie' + (n > 1 ? 's' : '') : ' mot' + (n > 1 ? 's' : '') + ' écrits') + '\n🎙️ ' + RECS.length + ' enregistrement' + (RECS.length > 1 ? 's' : '') + '\n\nTu pourras la renvoyer si tu la complètes.')) return;
    var bt = $('[data-m="send"]'); if (bt) { bt.disabled = true; bt.textContent = '⏳ Envoi…'; }
    var done = function (ok, msg) { if (bt) { bt.disabled = false; bt.textContent = '📤 Envoyer à mon professeur'; } toast(msg, 7000); if (ok) { lsSet('sv-menv-' + FID, Date.now()); maisonBox(); } };
    apiPost({ a: 'mc_envoyer', code: ME.maison, f: FID, u: location.origin + location.pathname, ti: document.title, d: JSON.stringify(d), na: RECS.length })
      .then(function (r) {
        if (!r || !r.ok) { done(false, r && r.err === 'code' ? '⛔ Ton code n\'est plus valable : demande un nouveau code à ton professeur.' : '⚠️ L\'envoi n\'a pas marché. Réessaie dans un moment.'); return; }
        var id = r.id, i = 0;
        var next = function () {
          if (i >= RECS.length) { done(true, '✅ Ta fiche est envoyée à ton professeur. ¡Muy bien!'); return; }
          var rc = RECS[i++];
          b64(rc.blob).then(function (data) { return apiPost({ a: 'mc_audio', code: ME.maison, id: id, i: i, m: rc.mime, s: rc.s, b: data }); })
            .then(function (r2) { if (!r2 || !r2.ok) throw new Error('audio'); next(); })
            .catch(function () { done(false, '⚠️ Le texte est envoyé, mais pas l\'enregistrement ' + i + '. Clique encore sur Envoyer.'); });
        };
        next();
      }).catch(function () { done(false, '⚠️ Pas de connexion. Ton travail reste sur cet appareil : réessaie plus tard.'); });
  }
  function maisonBox() {
    var app = $('#app'); if (!app) return;
    var box = $('#sv-mbox');
    if (!box) { box = document.createElement('div'); box.className = 'sv-mbox'; box.id = 'sv-mbox'; var ref = $('#tarea') || app.firstElementChild; ref.parentNode.insertBefore(box, ref); }
    var O = (OBL && !OBL.auto) ? OBL : {}, env = lsGet('sv-menv-' + FID, 0);
    var vh = (O.v || []).map(function (w, i) { return '<span>' + esc(w) + (O.fr && O.fr[i] ? ' <small>= ' + esc(O.fr[i]) + '</small>' : '') + '</span>'; }).join('');
    var gh = (O.g || []).map(function (x) { return '<span class="g">' + esc(x[0]) + '</span>'; }).join('');
    var GF = !$('#tarea') && !$('#enclase');
    if (GF) {
      box.innerHTML = '<h3>🏠 Séance à la maison – ' + esc(ME.n) + '</h3><div>Tu travailles seul(e), chez toi, sur la fiche de grammaire.</div><ol>' +
        '<li>Relis la leçon (les encadrés de règles) avant chaque exercice.</li><li>Remplis les cases. Si tu bloques, touche <b>💡 Piste</b>, puis <b>✅ Vérifier</b> : les cases rouges sont à corriger (attention aux accents).</li>' +
        '<li>Tes réponses restent enregistrées sur cet appareil.</li><li>À la fin, clique sur <b>📤 Envoyer à mon professeur</b>. Il verra toutes tes réponses.</li></ol>' +
        '<div class="sv-mact"><button type="button" class="pri" data-m="send">📤 Envoyer à mon professeur</button></div>' +
        (env ? '<div class="sv-muted" style="margin-top:6px">✅ Déjà envoyée le ' + new Date(env).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' }) + '. Tu peux la compléter et la renvoyer.</div>' : '');
      $('[data-m="send"]', box).onclick = maisonSend; return;
    }
    box.innerHTML = '<h3>🏠 Séance à la maison – ' + esc(ME.n) + '</h3>' +
      '<div>Tu travailles seul(e), chez toi. Tout est expliqué en français : lis les encadrés jaunes 🇫🇷 sous chaque consigne.</div><ol>' +
      '<li><b>Tarea en casa</b> : à faire avant le cours (lis la consigne, révise les flashcards, fais le brouillon).</li>' +
      '<li><b>En clase</b> : à faire le jour du cours, dans ton brouillon « En clase ».</li>' +
      '<li>Si on te demande de parler : enregistre-toi dans l\'encadré 🎙️.</li>' +
      '<li>À la fin, clique sur <b>📤 Envoyer à mon professeur</b>. Il verra ta fiche et t\'écoutera.</li></ol>' +
      ((O.v || []).length || (O.g || []).length ? '<div class="sv-mobl"><b>📌 Obligatoire dans ton texte</b>' +
        ((O.v || []).length ? '<div>📚 ' + (O.auto ? '4 mots des flashcards (2 verbes et 2 mots) : ' : 'Vocabulaire : ') + vh + '</div>' : '') +
        ((O.g || []).length ? '<div>🧩 Grammaire à utiliser : ' + gh + '</div>' + (MAISON_FR && MAISON_FR[FID] && MAISON_FR[FID].gram ? '<div><small>🇫🇷 En français : ' + esc(MAISON_FR[FID].gram) + '</small></div>' : '') : '') +
        '<small>Utilise-les dans ton texte <b>En clase</b>, puis surligne les mots avec le stylo orange 🖍️ et la grammaire avec le stylo bleu 🖍️.</small></div>' : '') +
      '<div class="sv-mact"><button type="button" data-m="fr">' + (document.body.classList.contains('sv-frmode') ? '🇪🇸 Cacher la traduction' : '🇫🇷 Afficher la traduction') + '</button>' +
      '<button type="button" class="pri" data-m="send">📤 Envoyer à mon professeur</button></div>' +
      (env ? '<div class="sv-muted" style="margin-top:6px">✅ Déjà envoyée le ' + new Date(env).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' }) + '. Tu peux la compléter et la renvoyer.</div>' : '');
    $('[data-m="fr"]', box).onclick = function () { document.body.classList.toggle('sv-frmode'); lsSet('sv-mfr', document.body.classList.contains('sv-frmode')); maisonBox(); };
    $('[data-m="send"]', box).onclick = maisonSend;
  }
  function applyMaison() {
    if (!maisonOn() || MIRROR) return;
    document.body.classList.add('sv-maison');
    if (lsGet('sv-mfr', true)) document.body.classList.add('sv-frmode');
    // pas de vocabulaire ni de grammaire obligatoires imposés pour la Tarea en casa (seulement si le professeur les donne en classe)
    if (OBL && OBL.auto) { OBL = null; lsSet('sv-obl-' + FID, null); }
    renderOblig();
    maisonLabels(); maisonMethod(); frTranslate(); maisonBox();
    recLoad().then(recBox);
  }
  function openMaison() {
    var card = $('.sv-card', modal); modal.classList.add('on');
    card.innerHTML = '<h3>🏠 Séance à la maison</h3><div class="sv-muted">Tu es malade ou tu suis le cours à distance ? Tape le code que ton professeur t\'a envoyé.</div>' +
      '<div style="margin:12px 0"><input type="text" data-m="code" maxlength="8" autocomplete="off" autocapitalize="characters" placeholder="CODE" style="font:inherit;font-size:24px;letter-spacing:4px;text-transform:uppercase;width:200px;padding:8px;border:2px solid #c7d6ee;border-radius:10px"></div>' +
      '<div class="sv-muted" data-m="err" style="color:#c62828"></div>' +
      '<div class="sv-act"><button type="button" class="sv-b2" data-a="back">← Retour</button><button type="button" class="sv-b1" data-a="ok">Entrer ✔</button></div>';
    var inp = $('[data-m="code"]', card), er = $('[data-m="err"]', card);
    setTimeout(function () { inp.focus(); }, 50);
    $('[data-a="back"]', card).onclick = function () { openWho(); };
    var go = function () {
      var code = inp.value.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
      if (code.length < 5) { er.textContent = 'Le code a 6 caractères.'; return; }
      er.textContent = 'Vérification…';
      apiPost({ a: 'mc_ouvrir', code: code }).then(function (r) {
        if (!r || !r.ok) { er.textContent = r && r.err === 'bloque' ? 'Trop d\'essais : attends quelques minutes.' : 'Code inconnu ou expiré. Vérifie-le ou demande un nouveau code.'; return; }
        ME = { c: r.c, id: r.e, n: r.n, mode: 'solo', w: [], wn: [], g: '', maison: code };
        lsSet('sv-moi', ME); closeModal(); pill(); cloudLoad();
        toast('¡Hola ' + r.n + ' ! Séance à la maison : tout est expliqué en français.', 6000);
        applyMaison(); var mb = $('#sv-mbox'); if (mb) mb.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }).catch(function () { er.textContent = 'Pas de connexion. Réessaie dans un moment.'; });
    };
    $('[data-a="ok"]', card).onclick = go;
    inp.onkeydown = function (e) { if (e.key === 'Enter') go(); };
  }

  /* =====================================================================
     5. Mode miroir (dans le tableau de bord du professeur)
     ===================================================================== */
  if (MIRROR) {
    var lastScr = null;
    var applyMirror = function (d) {
      if (d.texts) applyTexts(d.texts);
      if (d.maison) { document.body.classList.add('sv-maison'); maisonLabels(); }
      var sc = d.scr; if (!sc) return; lastScr = sc;
      if (sc.z) { try { document.documentElement.style.setProperty('--zoom', sc.z); } catch (e) {} }
      $$('.card').forEach(function (c, i) { c.classList.toggle('flip', (sc.flips || []).indexOf(i) >= 0); });
      $$('textarea').forEach(function (t) { t.classList.toggle('sv-watch', !!sc.f && t.dataset.k === sc.f); });
      requestAnimationFrame(function () {
        var els = $$('#app > *, #app .box, #app h2, #app h3'), el = els[sc.a];
        var y = sc.a < 0 ? (sc.y || 0) : el ? el.getBoundingClientRect().top + window.scrollY + (sc.o || 0) : sc.y;
        window.scrollTo(0, Math.max(0, y));
      });
    };
    window.addEventListener('message', function (e) { var d = e.data; if (d && d.sv === 'state') applyMirror(d); });
    document.addEventListener('click', function (e) { e.stopPropagation(); e.preventDefault(); }, true);
    document.addEventListener('keydown', function (e) { e.preventDefault(); }, true);
    try { parent.postMessage({ sv: 'ready', fiche: FID }, '*'); } catch (e) {}
  }


  /* =====================================================================
     Dialogue écrit entre groupes (séance en classe)
     ===================================================================== */
  var DLG = null, DLG_SENT = '', DLG_T = null;
  (function () {
    var st = document.createElement('style');
    st.textContent = [
      '.sv-dlg{border:3px solid #7a3cc2;border-radius:16px;background:#faf6ff;padding:12px 14px;margin:14px 0;font-size:17px}',
      '.sv-dlg h3{margin:0 0 6px;color:#5a2a99;font-size:20px}',
      '.sv-dlg .dl-who{font-size:15px;margin-bottom:8px}',
      '.sv-dlg .dl-clock{display:flex;align-items:center;gap:12px;flex-wrap:wrap;background:#fff;border-radius:12px;padding:8px 12px;margin:6px 0 10px;border:2px solid #e3d6f5}',
      '.sv-dlg .dl-clock .big{font-size:30px;font-weight:800;font-variant-numeric:tabular-nums;min-width:86px}',
      '.sv-dlg .dl-clock .ph{font-weight:700;font-size:18px}',
      '.sv-dlg .dl-bar{flex:1;min-width:120px;height:10px;background:#eee;border-radius:6px;overflow:hidden}.sv-dlg .dl-bar i{display:block;height:100%;background:#7a3cc2}',
      '.sv-dlg.mine .dl-clock{border-color:#2e9e4f;background:#effbf2}.sv-dlg.mine .dl-bar i{background:#2e9e4f}',
      '.sv-dlg .dl-thread{display:flex;flex-direction:column;gap:8px;max-height:46vh;overflow:auto;padding:2px}',
      '.sv-dlg .dl-turn{border-radius:14px;padding:8px 12px;max-width:88%}',
      '.sv-dlg .dl-turn.me{align-self:flex-end;background:#dff3e5;border:2px solid #9ad3ab}',
      '.sv-dlg .dl-turn.them{align-self:flex-start;background:#fff;border:2px solid #d7c6ee}',
      '.sv-dlg .dl-turn .lab{font-size:13px;font-weight:700;color:#5a2a99;margin-bottom:2px}',
      '.sv-dlg .dl-turn .ln{white-space:pre-wrap;line-height:1.45}.sv-dlg .dl-turn .ln b{font-size:13px;color:#666;font-weight:600}',
      '.sv-dlg .dl-turn.live{border-style:dashed}.sv-dlg .dl-turn.live .lab:after{content:" ✍️ en direct";color:#c2185b}',
      '.sv-dlg textarea{width:100%;box-sizing:border-box;min-height:90px;font-size:18px;padding:10px;border-radius:12px;border:2px solid #2e9e4f;margin-top:10px;font-family:inherit}',
      '.sv-dlg textarea:disabled{background:#f2f2f2;border-color:#ccc}',
      '.sv-dlg .dl-hint{font-size:14px;color:#666;margin-top:4px}',
      '.sv-mates{margin:6px 0 10px;border:2px dashed #6a1b9a;border-radius:10px;padding:6px 10px;background:#faf7ff;font-size:15px}.sv-mates .svm-h{font-weight:700;color:#6a1b9a;margin-bottom:2px}.sv-mates .svm-p{margin:3px 0;line-height:1.45}',
      '.sv-dlg .dl-turn.t2{background:#fff6e5;border-color:#f0c987}.sv-dlg .dl-L{display:inline-block;background:#5a2a99;color:#fff;border-radius:6px;padding:0 6px;margin-right:4px;font-size:13px}',
      '.sv-dlg.fix .dl-clock{border-color:#c2185b;background:#fff0f6}.sv-dlg.fix .dl-bar i{background:#c2185b}',
      '.sv-dlg .dl-fix{margin-top:10px;border:2px dashed #c2185b;border-radius:12px;padding:8px 10px;background:#fff}.sv-dlg .dl-fix b{color:#c2185b}',
      '.sv-dlg .dl-fix textarea{min-height:60px;margin-top:4px;border-color:#c2185b}'
    ].join('');
    document.head.appendChild(st);
  })();
  function dlgMe() { return (LIVE && LIVE.link && LIVE.link.id) || (ME && ME.id) || ''; }
  function dlgName(t) { return t ? (t.let ? t.let + ' · ' : '') + (t.role || t.lab || '') : ''; }
  function dlgIni(n) { return String(n || '').trim().split(/[\s-]+/).filter(Boolean).map(function (w) { return w.charAt(0).toUpperCase() + '.'; }).join(''); }
  function dlgFmt(n) { n = Math.max(0, Math.ceil(n)); return Math.floor(n / 60) + ':' + ('0' + n % 60).slice(-2); }
  function dlgMsg(d) {
    if (MIRROR) return;
    if (d.t === 'dlg') {
      if (!d.on) { dlgEnd(d); return; }
      var keep = DLG && DLG.mid === d.mid ? DLG : null;
      DLG = { mid: d.mid, teams: d.teams, me: d.me, think: d.think, write: d.write, fix: d.fix, turns: d.turns, task: d.task || '',
        turn: d.turn || 0, phase: d.phase || 'wait', left: d.left || 0, dur: 1, paused: !!d.paused,
        thread: d.thread || (keep ? keep.thread : {}), cur: keep ? keep.cur : {} };
      dlgBuild(); dlgDraw();
      if (!keep && LIVE && LIVE.link) { try { var docTx = $$('#app .box').filter(function (x) { return !x.closest('.sv-dlg') && !x.matches('#enclase,#tarea,.prod,.sv-corr,.sv-oblig'); }).map(function (x) { return x.innerText; }).join('\n').replace(/\n{3,}/g, '\n\n').slice(0, 7000); LIVE.link.send({ t: 'dlgdoc', mid: d.mid, doc: docTx, task: (typeof taskText === 'function' ? taskText() : '') || '', fiche: FID, title: document.title }); } catch (e) {} }
      if (!keep) { toast('💬 Dialogue écrit : ton groupe est face à « ' + DLG.teams.filter(function (t, i) { return i !== DLG.me; }).map(function (t) { return dlgName(t); }).join(', ') + ' ».', 7000); var b = $('.sv-dlg'); if (b) b.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      return;
    }
    if (!DLG) return;
    if (d.t === 'dlgtick') {
      var prevTurn = DLG.turn, prevPh = DLG.phase;
      DLG.turn = d.turn; DLG.phase = d.phase; DLG.left = d.left; DLG.dur = d.dur || 1; DLG.paused = !!d.paused;
      if (d.turn !== prevTurn) { dlgFreeze(prevTurn); DLG_SENT = ''; var ta = $('.sv-dlg textarea'); if (ta) ta.value = ''; }
      if (d.phase === 'fix' && prevPh !== 'fix') { if (d.turn === prevTurn) dlgFreeze(d.turn); DLG_SENT = ''; dlgFixBuild(); toast('✏️ Le temps est fini : tu as ' + dlgFmt(d.left) + ' pour corriger tes répliques.', 6000); }
      dlgDraw();
      if (d.phase === 'write' && dlgMine() && !DLG._wn) { DLG._wn = d.turn; var t2 = $('.sv-dlg textarea'); if (t2) t2.focus(); }
      if (d.phase !== 'write') DLG._wn = 0;
      return;
    }
    if (d.t === 'dlgfx' && d.mid === DLG.mid) {
      var e1 = (DLG.thread[d.turn] || {})[d.from]; if (e1) { e1.tx = d.txt; dlgDraw(true); }
      return;
    }
    if (d.t === 'dlgtx' && d.mid === DLG.mid) {
      if (d.from === dlgMe()) return;
      (DLG.cur[d.turn] = DLG.cur[d.turn] || {})[d.from] = { n: d.name, tx: d.txt, team: d.team };
      dlgDraw(true);
    }
  }
  function dlgMine() { return DLG && DLG.turn > 0 && ((DLG.turn - 1) % DLG.teams.length) === DLG.me; }
  function dlgFreeze(turn) {
    if (!turn) return;
    var cur = DLG.cur[turn] || {}, mine = $('.sv-dlg textarea');
    var th = DLG.thread[turn] = DLG.thread[turn] || {};
    Object.keys(cur).forEach(function (k) { if (cur[k].tx && cur[k].tx.trim()) th[k] = cur[k]; });
    var me = dlgMe(); if (DLG_SENT.trim()) th[me] = { n: ME ? ME.n : 'moi', tx: DLG_SENT, team: DLG.me };
  }
  /* correction finale : chaque élève corrige ses propres répliques */
  function dlgFixBuild() {
    var box = $('.sv-dlg'); if (!box || !DLG) return;
    var me = dlgMe(), old = $('.dl-fix', box); if (old) old.remove();
    var mine = Object.keys(DLG.thread).map(Number).sort(function (a, b) { return a - b; }).filter(function (k) { return DLG.thread[k][me] && String(DLG.thread[k][me].tx || '').trim(); });
    var f = document.createElement('div'); f.className = 'dl-fix';
    f.innerHTML = '<b>✏️ Correction finale</b> : relis tes répliques et corrige tes fautes (accents, conjugaison, orthographe…). Le professeur corrigera cette version.' +
      (mine.length ? mine.map(function (k) { return '<div style="margin-top:8px"><span class="dl-hint">Tour ' + k + '</span><textarea data-turn="' + k + '" spellcheck="true"></textarea></div>'; }).join('') : '<div class="dl-hint">Tu n\'as pas écrit de réplique : relis le dialogue.</div>');
    box.appendChild(f);
    $$('textarea', f).forEach(function (t) {
      var k = +t.dataset.turn; t.value = DLG.thread[k][me].tx;
      var tm = null;
      t.addEventListener('input', function () {
        if (!DLG || DLG.phase !== 'fix') return;
        DLG.thread[k][me].tx = t.value; dlgDraw(true);
        clearTimeout(tm); tm = setTimeout(function () { if (LIVE && LIVE.link && DLG) LIVE.link.send({ t: 'dlgfix', mid: DLG.mid, turn: k, txt: t.value.slice(0, 1500) }); }, 350);
      });
    });
    var mt = $('textarea:not([data-turn])', box); if (mt) mt.style.display = 'none';
    var first = $('textarea', f); if (first) first.focus();
  }
  function dlgBuild() {
    var box = $('.sv-dlg');
    if (!box) {
      box = document.createElement('div'); box.className = 'box sv-dlg';
      var host = $('#enclase');
      if (host) host.parentNode.insertBefore(box, host); else { var app = $('#app') || document.body; app.insertBefore(box, app.firstChild); }
    }
    var me = DLG.teams[DLG.me] || {}, others = DLG.teams.filter(function (t, i) { return i !== DLG.me; });
    box.innerHTML = '<h3>💬 Diálogo escrito</h3>' +
      '<div class="dl-who">' + ((me.ids || []).length > 1 ? 'Vous êtes' : 'Tu es') + ' <span class="dl-L">' + esc(me.let || (DLG.me + 1)) + '</span><b>' + esc(me.role || me.lab || '') + '</b> (' + esc(me.ini || me.lab || '') + ') · face à ' + others.map(function (t) { return '<span class="dl-L">' + esc(t.let || '') + '</span><b>' + esc(t.role || t.lab) + '</b> (' + esc(t.ini || t.lab) + ')'; }).join(', ') + '</div>' +
      (DLG.task ? '<div class="dl-hint" style="font-size:16px;color:#333;margin-bottom:6px">📝 ' + esc(DLG.task) + '</div>' : '') +
      '<div class="dl-clock"><span class="ph"></span><span class="big"></span><span class="dl-bar"><i></i></span></div>' +
      '<div class="dl-thread"></div>' +
      '<textarea placeholder="Attends ton tour…" spellcheck="true"></textarea><div class="dl-hint"></div>' +
      '<div class="dl-go" style="margin-top:8px"><button type="button" class="sv-b1" style="display:none"></button> <span class="dl-hint dl-goh"></span></div>';
    var ta = $('textarea', box);
    // l'élève (ou son côté) peut passer à la suite sans attendre la fin du temps
    $('.dl-go button', box).onclick = function () {
      if (!LIVE || !LIVE.link || !DLG) return;
      if (DLG.phase === 'write') { clearTimeout(DLG_T); LIVE.link.send({ t: 'dlgtx', mid: DLG.mid, turn: DLG.turn, txt: ta.value.slice(0, 1500) }); }
      LIVE.link.send({ t: 'dlgnext', mid: DLG.mid, turn: DLG.turn, ph: DLG.phase });
      DLG.readyAt = DLG.turn + DLG.phase; dlgDraw();
    };
    ta.addEventListener('input', function () {
      if (DLG && DLG.phase === 'fix') return;
      DLG_SENT = ta.value;
      clearTimeout(DLG_T);
      DLG_T = setTimeout(function () { if (LIVE && LIVE.link && DLG) LIVE.link.send({ t: 'dlgtx', mid: DLG.mid, turn: DLG.turn, txt: ta.value.slice(0, 1500) }); }, 350);
    });
  }
  function dlgDraw(onlyThread) {
    var box = $('.sv-dlg'); if (!box || !DLG) return;
    var T = DLG.teams, mine = dlgMine(), cur = DLG.turn ? T[(DLG.turn - 1) % T.length] : null;
    box.classList.toggle('mine', !!mine && DLG.phase !== 'fix'); box.classList.toggle('fix', DLG.phase === 'fix');
    if (!onlyThread) {
      var ph = $('.ph', box), big = $('.big', box), bar = $('.dl-bar i', box), ta = $('textarea:not([data-turn])', box), hint = $('.dl-clock ~ .dl-hint', box) || $('.dl-hint', box);
      if (DLG.phase === 'fix') {
        ph.textContent = (DLG.paused ? '⏸️ Pause · ' : '') + '✏️ Correction finale : corrige tes répliques';
        big.textContent = dlgFmt(DLG.left); bar.style.width = Math.max(0, Math.min(100, DLG.left / DLG.dur * 100)) + '%';
        if (ta) { ta.disabled = true; ta.style.display = 'none'; }
        if (!$('.dl-fix', box)) dlgFixBuild();
      }
      else if (DLG.phase === 'wait' || !DLG.turn) { ph.textContent = '⏳ Le dialogue va commencer…'; big.textContent = ''; bar.style.width = '0'; }
      else {
        var who = mine ? 'Votre tour' : 'Tour de ' + dlgName(cur);
        ph.textContent = (DLG.paused ? '⏸️ Pause · ' : '') + 'Tour ' + DLG.turn + '/' + DLG.turns + ' · ' + who + ' · ' + (DLG.phase === 'think' ? '🤔 Réflexion' : '✍️ Écriture');
        big.textContent = dlgFmt(DLG.left); bar.style.width = Math.max(0, Math.min(100, DLG.left / DLG.dur * 100)) + '%';
      }
      if (DLG.phase !== 'fix') {
      var can = mine && DLG.phase === 'write' && !DLG.paused;
      ta.disabled = !can;
      ta.placeholder = can ? 'Écris ta réplique en espagnol… (ton camarade écrit aussi la sienne)' : mine && DLG.phase === 'think' ? 'Réfléchissez ensemble : vous écrirez dans un instant.' : 'Lis ce que l\'autre groupe écrit en direct…';
      hint.textContent = can ? 'L\'autre côté voit ce que tu écris en direct.' : '';
      }
      var gb = $('.dl-go button', box), gh = $('.dl-goh', box);
      if (gb) {
        var key = DLG.turn + DLG.phase, done = DLG.readyAt === key;
        var lab = DLG.paused || !DLG.turn ? '' : DLG.phase === 'fix' ? '✅ J\'ai fini de corriger' : mine && DLG.phase === 'think' ? '✅ Prêt(e) : on écrit !' : mine && DLG.phase === 'write' ? '📤 Envoyer ma réplique' : '';
        gb.style.display = lab && !done ? '' : 'none'; gb.textContent = lab;
        gh.textContent = done ? (DLG.phase === 'fix' ? '✅ C\'est noté : on attend les autres.' : '✅ C\'est noté : on passe à la suite dès que tout le monde est prêt.') : '';
      }
    }
    var th = $('.dl-thread', box), h = '', me = dlgMe();
    function bubble(turn, data, live) {
      var ti = (turn - 1) % T.length, t = T[ti], keys = Object.keys(data || {});
      if (!keys.length && !live) return '';
      var lines = keys.map(function (k) { return '<div class="ln"><b>' + esc((data[k].n || '').split(' ')[0]) + ' (' + esc(dlgIni(data[k].n)) + ') :</b> ' + esc(data[k].tx || '') + '</div>'; }).join('');
      return '<div class="dl-turn ' + (ti === DLG.me ? 'me' : 'them') + (ti === 2 && ti !== DLG.me ? ' t2' : '') + (live ? ' live' : '') + '"><div class="lab">' + esc(dlgName(t)) + '</div>' + (lines || '<div class="ln" style="color:#999">…</div>') + '</div>';
    }
    var lastK = DLG.phase === 'fix' ? DLG.turn : DLG.turn - 1;
    for (var k = 1; k <= lastK; k++) h += bubble(k, DLG.thread[k], false);
    if (DLG.turn && DLG.phase !== 'fix') {
      var liveD = {}; var c = DLG.cur[DLG.turn] || {};
      Object.keys(c).forEach(function (x) { liveD[x] = c[x]; });
      if (mine) delete liveD[me];
      if (!mine || Object.keys(liveD).length) h += bubble(DLG.turn, liveD, DLG.phase === 'write');
    }
    var atBottom = th.scrollHeight - th.scrollTop - th.clientHeight < 40;
    th.innerHTML = h; if (atBottom || !onlyThread) th.scrollTop = th.scrollHeight;
  }
  function dlgEnd(d) {
    if (!DLG) return;
    if (d && d.thread && Object.keys(d.thread).length) DLG.thread = d.thread; else if (DLG.turn && DLG.phase !== 'fix') dlgFreeze(DLG.turn);
    var fx = $('.sv-dlg .dl-fix'); if (fx) fx.remove();
    var T = DLG.teams, txt = '💬 Diálogo escrito\n';
    Object.keys(DLG.thread).map(Number).sort(function (a, b) { return a - b; }).forEach(function (k) {
      var t = T[(k - 1) % T.length], data = DLG.thread[k];
      Object.keys(data).forEach(function (x) { if (String(data[x].tx || '').trim()) txt += '— ' + dlgName(t) + ' (' + (data[x].n || '').split(' ')[0] + ') : ' + String(data[x].tx).trim() + '\n'; });
    });
    var ta = $('textarea.enclase-t') || $('#enclase textarea');
    if (ta && txt.split('\n').length > 2) { ta.value = (ta.value.trim() ? ta.value.trim() + '\n\n' : '') + txt.trim(); ta.dispatchEvent(new Event('input', { bubbles: true })); }
    var box = $('.sv-dlg'); if (box) { var ta2 = $('textarea', box); if (ta2) { ta2.disabled = true; ta2.style.display = 'none'; } $('.ph', box).textContent = '✅ Dialogue terminé' + (ta ? ' : il est recopié dans ton brouillon « En clase ».' : '.'); $('.big', box).textContent = ''; $('.dl-bar i', box).style.width = '0'; }
    DLG = null;
    toast('✅ Dialogue terminé.');
  }


  /* =====================================================================
     Disposition des fiches (déc. 2026) :
     Tarea en casa (drapeau 🇫🇷 pour la traduction) → Gramática exigida (cadre violet :
     « Je construis pour comprendre » + flashcards + règle) → brouillon de la Tarea → documents →
     vocabulaire (cartes plus petites) → mini-quiz → En clase (en bas).
     ===================================================================== */
  var FLAG_FR = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><rect width="1" height="2" fill="#0055a4"/><rect x="1" width="1" height="2" fill="#fff"/><rect x="2" width="1" height="2" fill="#ef4135"/></svg>');
  (function () {
    var st = document.createElement('style');
    st.textContent = [
      '.sv-gramf{border:2px solid #b48ad6!important;background:#fbf7ff!important;border-left:7px solid #7030a0!important}',
      '.sv-gramf .gx,.sv-gramf .gram2{background:transparent!important;border:none!important;padding:0!important;margin:0 0 6px!important}',
      '.sv-gtabs{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 6px;border-bottom:2px solid #e3d3f1;padding-bottom:6px}',
      '.sv-gtabs button{font:inherit;font-size:14.5px;font-weight:700;border:2px solid #d9c6ea;background:#fff;color:#5b2a86;border-radius:999px;padding:5px 12px;cursor:pointer}',
      '.sv-gtabs button.on{background:#7030a0;border-color:#7030a0;color:#fff}',
      '.sv-gp[hidden]{display:none!important}',
      '.sv-gp .box.rule{margin:4px 0}',
      '.sv-flag{display:inline-flex;align-items:center;gap:5px;border:2px solid #f3d27a;background:#fff;border-radius:999px;padding:2px 9px 2px 5px;margin-left:8px;cursor:pointer;font:inherit;font-size:13px;color:#5a4300;vertical-align:middle}',
      '.sv-flag img,.sv-flagi{width:22px;height:15px;border-radius:2px;box-shadow:0 0 0 1px #0002;vertical-align:-2px}',
      '.box.tarea.on .sv-flag,.two.tarea.on .sv-flag{background:#fff3c4}',
      '#tarea .hint{display:none!important}',
      '.sv-docs{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}',
      '.sv-docs button{display:inline-flex;align-items:center;gap:6px;font:inherit;font-size:13.5px;border:1px solid #c7d6ee;border-radius:9px;background:#fff;padding:3px 8px 3px 3px;cursor:pointer;color:#1a3a6b}',
      '.sv-docs img{width:46px;height:34px;object-fit:cover;border-radius:6px}',
      '.sv-lb{position:fixed;inset:0;z-index:10050;background:rgba(10,20,40,.85);display:flex;align-items:center;justify-content:center;padding:14px;cursor:zoom-out}',
      '.sv-lb img{max-width:100%;max-height:100%;border-radius:8px;box-shadow:0 6px 30px #000a}',
      '#voc .grid{grid-template-columns:repeat(auto-fill,minmax(150px,1fr))!important;gap:6px!important}',
      '#voc .card{min-height:40px!important;padding:4px 8px!important;font-size:14.5px!important;gap:6px!important;border-radius:8px!important}',
      '#voc .card img{width:24px!important;height:24px!important}',
      '#voc .cat{margin:8px 0 4px!important;font-size:14px!important}',
      '.sv-ecsep{display:flex;align-items:center;gap:10px;margin:26px 0 8px;color:#1a3a6b;font-weight:800;font-size:18px}',
      '.sv-hint{font-size:14px;font-weight:400;color:#555;margin-top:3px}',
      '.sv-ecsep:after{content:"";flex:1;height:3px;border-radius:3px;background:#c7d6ee}'
    ].join('\n');
    document.head.appendChild(st);
  })();
  function flagTarea() {
    var tb = $('#tarea'); if (!tb || tb._svf) return; tb._svf = 1;
    var tr = $('.tr', tb);
    var gt = $('#goTarea'); if (gt) gt.remove();
    if (!tr || !tr.textContent.replace(/🇫🇷/g, '').trim()) return;
    // le drapeau en emoji ne s'affiche pas sous Windows : on met une vraie image
    var w = document.createTreeWalker(tr, NodeFilter.SHOW_TEXT), n; while ((n = w.nextNode())) { if (n.nodeValue.indexOf('🇫🇷') >= 0) { n.nodeValue = n.nodeValue.replace(/🇫🇷\s*/, ''); var im = document.createElement('img'); im.className = 'sv-flagi'; im.src = FLAG_FR; im.alt = 'FR'; im.style.marginRight = '6px'; n.parentNode.insertBefore(im, n); break; } }
    var b = document.createElement('button'); b.type = 'button'; b.className = 'sv-flag'; b.title = 'Voir la traduction en français';
    b.innerHTML = '<img src="' + FLAG_FR + '" alt="FR"><span>Traduction</span>';
    b.addEventListener('click', function (e) { e.stopPropagation(); tb.classList.toggle('on'); });
    var t = $('b.t', tb), lab = $('.lab', tb);
    if (t) t.parentNode.insertBefore(b, t.nextSibling); else if (lab) { b.style.margin = '6px 0 0'; lab.appendChild(b); } else tb.insertBefore(b, tb.firstChild);
  }
  function lightbox(src) { var d = document.createElement('div'); d.className = 'sv-lb'; d.innerHTML = '<img src="' + src + '" alt="">'; d.onclick = function () { d.remove(); }; document.body.appendChild(d); }
  function reorganise() {
    var app = $('#app'); if (!app || app._svr) return;
    var EVF = /Evaluaci[oó]n/i.test((DD && DD.etapa) || document.title || '');
    if (EVF) { // fiche de révision d'une évaluation : seulement les boutons des vidéos, sous « Gramática exigida »
      var ge = $('#app > .gram2') || $('#app .gx');
      if (ge && !$('#app .sv-vids')) { var gv = document.createElement('div'); ge.parentNode.insertBefore(gv, ge.nextSibling); try { videosGrammaire(gv); } catch (e) {} }
      return;
    }
    app._svr = 1;
    try { if (SV_UNIFY) SV_UNIFY(); } catch (e) {}
    var kids = function () { return Array.prototype.slice.call(app.children); };
    var tarea = $('#tarea'), obj = $('#app > .box.obj');
    var CONV = /Conversaci/i.test((DD && DD.etapa) || '');
    // Conversación : la Tarea en casa = se préparer à un dialogue improvisé avec un camarade
    if (!tarea && CONV) {
      tarea = document.createElement('div'); tarea.className = 'box tarea'; tarea.id = 'tarea';
      var esT = 'Prepárate para un <b>diálogo improvisado</b> con un compañero o una compañera: prepara tus <b>frases</b> y tus <b>comienzos de frase</b> (para empezar a hablar).';
      esT = esT.replace(/(<[^>]+>)|([A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+)/g, function (m, tg, w) { return tg || '<span class="svw">' + w + '</span>'; });
      tarea.innerHTML = '<div><b class="t">Tarea en casa</b><div>' + esT + '</div>' +
        '<div class="tr">🇫🇷 Prépare-toi à un <b>dialogue improvisé</b> avec un ou une camarade : prépare tes <b>phrases</b> et tes <b>débuts de phrases</b> (pour commencer à parler sans lire).</div></div>';
      if (obj) obj.parentNode.insertBefore(tarea, obj.nextSibling); else app.insertBefore(tarea, app.firstChild);
      tarea._svf = 0; flagTarea();
    }
    if (CONV) $$('#app > .box.prod').forEach(function (p) {
      var h = p.firstElementChild; if (!h || /^\s*En clase/i.test(h.textContent)) return;
      var w = document.createTreeWalker(h, NodeFilter.SHOW_TEXT), n, first = true; while ((n = w.nextNode())) { if (first && n.nodeValue.trim()) { n.nodeValue = 'Tarea en casa (brouillon) : je prépare mes phrases et mes débuts de phrases pour le dialogue'; first = false; } else if (!first) n.nodeValue = ''; }
    });
    // vocabulaire et mini-quiz : un titre clair et une petite explication
    $$('#app > h2').forEach(function (h) {
      if (h._svx) return;
      if (/Vocabulario/i.test(h.textContent)) {
        h._svx = 1;
        var w = document.createTreeWalker(h, NodeFilter.SHOW_TEXT), n; while ((n = w.nextNode())) n.nodeValue = n.nodeValue.replace(/Vocabulario\s*[–-]\s*Etapas\s/i, 'Vocabulario de las Etapas ').replace(/Vocabulario\s*[–-]\s*Etapa\s/i, 'Vocabulario de la Etapa ');
        h.insertAdjacentHTML('beforeend', '<div class="sv-hint">🧠 Mémorise : essaie de dire le mot en espagnol <b>avant</b> de retourner la carte.</div>');
      } else if (/Mini-quiz/i.test(h.textContent)) {
        h._svx = 1; h.insertAdjacentHTML('beforeend', '<div class="sv-hint">🎯 Un mini-quiz pour apprendre ton vocabulaire et t\'entraîner.</div>');
      }
    });
    if (!tarea) return;
    // 1. éléments de grammaire
    var gx = $('#app .gx'), g2 = $('#app > .gram2'), gcards = $('#gcards');
    var cardsWrap = gcards ? gcards.parentElement : null;
    var rules = $$('#app > .box.rule');
    if (!gx && !g2 && !cardsWrap) return;
    var frame = document.createElement('div'); frame.className = 'box sv-gramf'; frame.id = 'svGram';
    var gh = document.createElement('div'); gh.className = 'sv-gh'; frame.appendChild(gh);
    if (g2) gh.appendChild(g2); else if (gx) gh.appendChild(gx);
    // 🎬 bouton « Vidéo » : la vidéo de grammaire de la notion s'ouvre en petit, par-dessus la page
    try { videosGrammaire(frame); } catch (e) {}
    // 💡 le rappel de grammaire (toutes les notions de l'Etapa), juste avant la construction des phrases
    var rpBox = document.createElement('div'); rpBox.className = 'sv-rpbox'; frame.appendChild(rpBox);
    function mountRp() { if (window.SV_RAPPELS && DD && DD.gram) SV_RAPPELS.render(rpBox, DD.gram.es, String(FID).charAt(0)); }
    if (window.SV_RAPPELS) mountRp(); else { var rsc = document.createElement('script'); rsc.src = SRC_DIR + 'rappels.js?v=20261220a'; rsc.onload = mountRp; document.head.appendChild(rsc); }
    var tabs = document.createElement('div'); tabs.className = 'sv-gtabs'; frame.appendChild(tabs);
    var pK = document.createElement('div'); pK.className = 'sv-gp'; pK.dataset.gp = 'k';
    var pF = document.createElement('div'); pF.className = 'sv-gp'; pF.dataset.gp = 'f';
    var pR = document.createElement('div'); pR.className = 'sv-gp'; pR.dataset.gp = 'r';
    if (cardsWrap) pF.appendChild(cardsWrap);
    rules.forEach(function (r) { pR.appendChild(r); });
    [pK, pF, pR].forEach(function (p) { frame.appendChild(p); });
    var T = [['k', '🧱 Je construis pour comprendre'], ['f', '🃏 Flashcards'], ['r', '📘 La règle']].filter(function (x) { return x[0] === 'k' || (x[0] === 'f' && cardsWrap) || (x[0] === 'r' && rules.length); });
    tabs.innerHTML = T.map(function (x) { return '<button type="button" data-gt="' + x[0] + '">' + x[1] + '</button>'; }).join('');
    function showTab(k) { $$('button', tabs).forEach(function (b) { b.classList.toggle('on', b.dataset.gt === k); }); [pK, pF, pR].forEach(function (p) { p.hidden = p.dataset.gp !== k; }); lsSet('sv-gtab', k); }
    $$('button', tabs).forEach(function (b) { b.onclick = function () { showTab(b.dataset.gt); }; });
    // 2. En clase : encadré des consignes (ce qui reste autour de la grammaire) + brouillon En clase + fiches faites en classe
    var ec = [];
    var ecbox = $('#app > .sv-ecbox');
    if (ecbox && ecbox !== frame) ec.push(ecbox);
    var two = $('#app > .two.clase');
    if (two) { ec.push(two); var nx = two.nextElementSibling; while (nx && (/\b(ej2|ej)\b/.test(nx.className) || nx.matches('p.cons'))) { ec.push(nx); nx = nx.nextElementSibling; } }
    $$('#app > p.cons, #app > .ej2').forEach(function (x) { if (ec.indexOf(x) < 0) ec.push(x); });
    var ecb = $('#enclase'); if (ecb) ec.push(ecb);
    var trans = $('#transBox');
    $$('#app > .box').forEach(function (x) { if (x !== trans && ec.indexOf(x) < 0 && !x.closest('#qz') && !x.querySelector('#qz, #match') && (x.classList.contains('sv-cbox') || x.classList.contains('coBox') || x.querySelector('input.gap, table.vf, input[data-must]'))) ec.push(x); });
    // 3. travail de la Tarea en casa : brouillon(s), ou vidéo + transcription
    // Tarea = transcription (fiche de CO) : la Tarea en casa, c'est seulement la vidéo + la transcription.
    // La question d'expression (n° 4…) appartient à la fiche de compréhension orale : elle va en classe, juste après la fiche d'écoute.
    var tareaTx = String((DD && DD.tarea && (DD.tarea.fr || DD.tarea.es)) || ($('#tarea') || {}).textContent || '');
    var transTarea = !!trans && (!!(DD && DD.tareaTrans) || /transcri/i.test(tareaTx));
    var coQ = [];
    var prods = $$('#app > .box.prod').filter(function (p) { var t = (p.firstElementChild && p.firstElementChild.textContent) || ''; if (/^\s*En clase/i.test(t)) { ec.push(p); return false; } if (transTarea) { coQ.push(p); return false; } return true; }), work = [];
    if (coQ.length) {
      var lastCo = -1; ec.forEach(function (x, k) { if (x.classList && (x.classList.contains('coBox') || x.classList.contains('sv-cbox') || x.querySelector && x.querySelector('input.gap, table.vf'))) lastCo = k; });
      Array.prototype.splice.apply(ec, [lastCo >= 0 ? lastCo + 1 : ec.length, 0].concat(coQ));
      coQ.forEach(function (p) { var h = p.firstElementChild; if (h && !/fiche de compréhension/i.test(h.textContent)) h.insertAdjacentHTML('beforeend', ' <small class="sv-muted">(fiche de compréhension orale, en classe)</small>'); });
    }
    if (prods.length) work = prods;
    else if (trans) { var pv = trans.previousElementSibling; if (pv && pv.classList.contains('box') && pv.querySelector('.vframe, video, iframe')) work.push(pv);
      // « Metodología: las tres escuchas » : juste au-dessus du texte à trous
      var met = $$('#app > .box').filter(function (x) { return x !== trans && /^\s*🎧?\s*Metodología: las tres escuchas/.test(x.textContent); })[0]; if (met) work.push(met);
      work.push(trans); }
    var helpers = $$('#app > .box.tools, #app > .box.ojo');
    if (coQ.length) helpers = helpers.filter(function (hb) {
      if (!hb.classList.contains('tools')) return true;
      var k = ec.indexOf(coQ[0]); ec.splice(k < 0 ? ec.length : k, 0, hb);
      var b = $('b', hb); if (b) { var w = document.createTreeWalker(b, NodeFilter.SHOW_TEXT), n; while ((n = w.nextNode())) n.nodeValue = n.nodeValue.replace(/pour la Tarea en casa/i, 'pour la question 4'); }
      return false;
    });
    // 4. vocabulaire + mini-quiz
    var vocab = [], quiz = [];
    kids().forEach(function (el, k, all) {
      if ((el.tagName === 'H2' && /Vocabulario/i.test(el.textContent)) || el.classList.contains('vocT')) { vocab.push(el); var n2 = el.nextElementSibling; while (n2 && (n2.id === 'vtabs' || n2.classList.contains('toolbar') || n2.id === 'voc')) { vocab.push(n2); n2 = n2.nextElementSibling; } }
      if (el.tagName === 'H2' && /Mini-quiz/i.test(el.textContent)) { quiz.push(el); if (el.nextElementSibling) quiz.push(el.nextElementSibling); }
    });
    var tail = $$('#app > .box.bonus, #app > .box.kahoot, #app > nav.et');
    $$('#app > h2.sectit').forEach(function (h) { h.style.display = 'none'; });
    var placed = [obj, tarea, frame].concat(work, helpers, vocab, quiz, ec, tail);
    var docs = kids().filter(function (el) { return placed.indexOf(el) < 0 && el !== frame && !el.classList.contains('etapa') && !el.classList.contains('etapaT') && !(el.tagName === 'SPAN' && !el.className) && !(el.tagName === 'H2' && el.classList.contains('sectit')); });
    // en-tête (étape) puis le reste dans le bon ordre
    var after = obj || tarea.previousElementSibling;
    var seq = [tarea, frame].concat(work, helpers, docs, vocab, quiz);
    var sep = null;
    if (ec.length) { sep = document.createElement('div'); sep.className = 'sv-ecsep'; sep.textContent = '⬇️ La suite se fait en classe'; seq.push(sep); seq = seq.concat(ec); }
    seq = seq.concat(tail);
    var ref = after;
    seq.forEach(function (el) { if (!el) return; if (ref && ref.parentNode === app) app.insertBefore(el, ref.nextSibling); else app.insertBefore(el, app.firstChild); ref = el; });
    // miniatures des documents dans le brouillon (pour relire le document sans remonter)
    var imgs = $$('img.doc', app).filter(function (im) { return docs.some(function (d) { return d.contains(im); }); });
    if (prods.length && imgs.length) prods.forEach(function (p) {
      var bar = document.createElement('div'); bar.className = 'sv-docs';
      bar.innerHTML = imgs.map(function (im, k) { var cap = im.closest('figure') ? ($('figcaption', im.closest('figure')) || {}).textContent || '' : ''; var lab = (cap.match(/Doc\.\s*\d+/) || ['Document ' + (k + 1)])[0]; return '<button type="button" data-k="' + k + '" title="' + esc(cap) + '"><img src="' + im.src + '" alt="">📄 ' + esc(lab) + '</button>'; }).join('');
      $$('button', bar).forEach(function (b) { b.onclick = function () { lightbox(imgs[+b.dataset.k].src); }; });
      var head = p.firstElementChild; p.insertBefore(bar, head ? head.nextSibling : null);
    });
    // le Constructor de frases
    function mountK() {
      if (!window.SV_CONSTRUCTOR) return;
      if (!window.SV_RAPPELS && !mountK.w) { mountK.w = 1; var rs2 = document.createElement('script'); rs2.src = SRC_DIR + 'rappels.js?v=20261220a'; rs2.onload = rs2.onerror = mountK; document.head.appendChild(rs2); return; }
      if (!mountK.x) { mountK.x = 1; SV_CONSTRUCTOR.extraFor ? SV_CONSTRUCTOR.extraFor(FID, function (b) { mountK.bank = b; mountK(); }) : mountK(); return; }
      var NOT = window.SV_RAPPELS && DD.gram ? SV_RAPPELS.find(DD.gram.es, String(FID).charAt(0)).map(function (r) { return r.id; }) : [];
      var ok = SV_CONSTRUCTOR.mount(pK, {
        extra: mountK.bank, notions: NOT,
        D: DD, say: function (t, l) { if (K.say) K.say(t, l || 'es'); else speak(t); },
        known: K.known || null,
        analyse: K.getA ? function (t) { try { return K.getA()(t); } catch (e) { return []; } } : null,
        store: { get: function (k) { return lsGet('sv-k-' + FID + k, null); }, set: function (k, v) { lsSet('sv-k-' + FID + k, v); } },
        icons: SRC_DIR + 'img/k-',
        toBrouillon: prods.length && !MIRROR ? function (tx) {
          var ta = $('.ptext textarea', prods[0]); if (!ta) return false;
          ta.value = (ta.value.replace(/\s+$/, '') ? ta.value.replace(/\s+$/, '') + '\n' : '') + tx;
          ta.dispatchEvent(new Event('input', { bubbles: true })); return true;
        } : null
      });
      if (!ok) { var kb = $('button[data-gt="k"]', tabs); if (kb) kb.remove(); if (lsGet('sv-gtab', 'k') === 'k') showTab(cardsWrap ? 'f' : 'r'); }
    }
    var first = lsGet('sv-gtab', 'k'); if (!$('button[data-gt="' + first + '"]', tabs)) first = 'k'; showTab(first);
    if (window.SV_CONSTRUCTOR) mountK();
    else { var sv = document.createElement('script'); sv.src = SRC_DIR + 'constructor-verif.js?v=20261222a'; sv.onload = sv.onerror = function () { var sc = document.createElement('script'); sc.src = SRC_DIR + 'constructor.js?v=20261222a'; sc.onload = mountK; document.head.appendChild(sc); }; document.head.appendChild(sv); }
  }
  if (DD) { try { flagTarea(); reorganise(); } catch (e) { if (window.console) console.warn('reorganise', e); } }

  /* ---------- démarrage ---------- */
  renderOblig();
  if (!MIRROR) {
    pill(); setTimeout(loadGoms, 1500);
    if (ME) cloudLoad();
    if (maisonOn()) setTimeout(applyMaison, 300);
    var qcode = QS.get('code') || QS.get('seance');
    var prev = lsGet('sv-live', null);
    if (qcode) joinLive(qcode);
    else if (prev && prev.code && Date.now() - prev.t < 3 * 3600e3) joinLive(prev.code);
    window.addEventListener('pagehide', function () { if (saveT) { clearTimeout(saveT); cloudSave(); } });
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden' && saveT) { clearTimeout(saveT); cloudSave(); } });
  }
  window.SV_CLASSE = { joinLive: joinLive, leaveLive: leaveLive, collect: collect, applyTexts: applyTexts, me: function () { return ME; }, syntaxe: syntaxe, setApi: function (u) { API = u; lsSet('sv-api', u); } };
})();
