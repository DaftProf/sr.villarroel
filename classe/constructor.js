/* =====================================================================
   Constructor de frases – comprendre la grammaire exigée en construisant
   · 1. Observa  : la phrase modèle en blocs colorés (une couleur = une nature de mot)
   · 2. Construye : le « moule » de la phrase (cases colorées) + les blocs mélangés,
                    dont 1 ou 2 pièges (gusta / gustan, está / esta…)
   · 3. Inventa  : redit le modèle en changeant une chose (la personne, un nombre, un mot du même thème),
                    seulement si ce changement a un sens dans la phrase ; puis la phrase part dans le brouillon de la Tarea en casa.
   Données : D.gram.cards ([français, espagnol]) et D.gram.es (les mots en gras = la grammaire clé).
   Module commun : SV_CONSTRUCTOR.mount(élément, options)
   ===================================================================== */
(function () {
  'use strict';
  if (window.SV_CONSTRUCTOR) return;

  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var noAcc = function (w) { return String(w || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(); };
  var shuffle = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  var set = function (s) { var o = {}; s.split(' ').forEach(function (w) { if (w) o[w] = 1; }); return o; };
  var SRC_DIR = (function () { var sc = document.currentScript || document.querySelector('script[src*="constructor.js"]'); return sc ? sc.src.replace(/[^\/]*$/, '') : 'https://daftprof.github.io/sr.villarroel/classe/'; })();

  /* ---------- natures de mots ---------- */
  var CAT = {
    suj:  { fr: 'sujet',        c: '#0e9f9a', ex: 'Le pronom sujet dit qui fait l\'action (souvent on peut l\'enlever en espagnol).' },
    verb: { fr: 'verbe',        c: '#e4572e', ex: 'Le verbe : l\'action. Sa terminaison change selon qui fait l\'action.' },
    pron: { fr: 'pronom',       c: '#d6539b', ex: 'Le petit pronom (me, te, se, le…) se place juste avant le verbe conjugué.' },
    det:  { fr: 'déterminant',  c: '#f2a900', ex: 'Le déterminant (el, la, un, mi…) s\'accorde avec le nom : masculin / féminin, singulier / pluriel.' },
    nom:  { fr: 'nom',          c: '#2f80ed', ex: 'Le nom : une personne, un objet, un lieu, une idée.' },
    adj:  { fr: 'adjectif',     c: '#27ae60', ex: 'L\'adjectif décrit le nom et s\'accorde avec lui. Il se place souvent après le nom.' },
    prep: { fr: 'préposition', g: 'une',  c: '#8d6e63', ex: 'La préposition (a, de, en, con…) relie les mots. Al = a + el, del = de + el.' },
    neg:  { fr: 'négation', g: 'une',     c: '#37474f', ex: 'La négation se place avant le verbe : no + verbe.' },
    adv:  { fr: 'adverbe',      c: '#8e44ad', ex: 'L\'adverbe précise le verbe ou l\'adjectif (muy, también, bien…).' },
    lien: { fr: 'mot de liaison', c: '#607d8b', ex: 'Le mot de liaison relie deux idées (y, pero, porque, que…).' },
    int:  { fr: 'mot interrogatif', c: '#0097c7', ex: 'Le mot interrogatif porte toujours un accent : ¿qué?, ¿cómo?, ¿dónde?…' },
    coi:  { fr: 'pronom complément', c: '#d6539b', ex: 'Avec gustar, encantar…, le petit pronom dit À QUI ça plaît : me (à moi), te (à toi), le (à lui, à elle, à vous), nos (à nous), os (à vous), les (à eux, à elles). Il est OBLIGATOIRE.' },
    ton:  { fr: 'pronom tonique', c: '#ad1457', ex: 'Après une préposition (a, de, con, para, por…) : mí, ti, él, ella, usted, nosotros, vosotros, ellos… Avec gustar, a mí / a ti sert à insister : on peut l\'enlever (a mí me gusta = me gusta).' },
    num:  { fr: 'nombre', c: '#00897b', ex: 'Le nombre (uno, dos, siete, veinte, cien…) : pour compter, dire l\'heure ou la date.' },
    exp:  { fr: 'expression', c: '#5d6d7e', ex: 'Une expression toute faite (salutation, politesse) : elle se dit en bloc.' },
    pind: { fr: 'pronom indéfini', c: '#b0417a', ex: 'Il remplace un nom de façon vague : todo, nada, algo, alguien, muchos, otros…' },
    pos:  { fr: 'possessif',    c: '#c2185b', ex: 'Le possessif tonique (mío, tuyo, nuestro…) : « es nuestro », « el mío ». Il s\'accorde avec le nom dont il parle.' },
    pun:  { fr: 'ponctuation', g: 'une',  c: '#90a4ae', ex: 'En espagnol, la question s\'ouvre avec ¿ et l\'exclamation avec ¡.' }
  };
  var un = function (C) { return C.g || 'un'; };
  var ORDER = ['exp', 'suj', 'ton', 'coi', 'pron', 'pind', 'neg', 'verb', 'det', 'num', 'nom', 'adj', 'pos', 'prep', 'adv', 'int', 'lien', 'pun'];

  var SUJ = set('yo tú él ella usted nosotros nosotras vosotros vosotras ellos ellas ustedes');
  var PRON = set('me te se nos os le les mí ti conmigo contigo');
  var PRON_AMB = set('la los las lo');
  var DET = set('el la los las un una unos unas mi mis tu tus su sus nuestro nuestra nuestros nuestras vuestro vuestra vuestros vuestras este esta estos estas ese esa esos esas aquel aquella aquellos aquellas otro otra otros otras todo toda todos todas cada algún alguna algunos algunas ningún ninguna varios varias mucho mucha muchos muchas poco poca pocos pocas cuánto cuánta cuántos cuántas tanto tanta tantos tantas mismo misma mismos mismas primer primera primero segundo segunda tercer tercera último última');
  var NUM = set('uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete dieciocho diecinueve veinte veintiuno veintidós treinta cuarenta cincuenta sesenta setenta ochenta noventa cien ciento doscientos doscientas trescientos trescientas cuatrocientos quinientos seiscientos setecientos ochocientos novecientos mil millón millones media medio');
  var PREP = set('a al de del en con por para sin sobre desde hasta entre hacia según contra tras ante bajo durante');
  var POS = set('mío mía míos mías tuyo tuya tuyos tuyas suyo suya suyos suyas nuestro nuestra nuestros nuestras vuestro vuestra vuestros vuestras');
  var EXP = set('hola adiós gracias vale bienvenido bienvenidos');
  var NEG = set('no nunca tampoco nada nadie jamás ni');
  var INT = set('qué cómo dónde cuándo cuánto cuánta cuántos cuántas quién quiénes cuál cuáles adónde');
  var LIEN = set('ojalá y e o u pero porque que si como cuando donde mientras aunque sino pues entonces quien');
  var ADV = set('muy también bien mal más menos hoy mañana ayer ahora siempre aquí allí ahí allá ya todavía después antes luego pronto tarde temprano rápido despacio solo sólo casi bastante demasiado así además dentro fuera cerca lejos encima debajo delante detrás juntos juntas mucho poco tanto nunca primero sí claro');
  var VIRR = set('tenga tengas tengamos tengan haga hagan sea sean vaya vayan pueda puedan quiera quieran hicieron tuvieron pusieron dijeron vinieron quisieron supieron pudieron estuvieron dieron convirtieron sirvieron pidieron siguieron durmieron murieron hiciste tuviste dijiste ir ser ver dar soy eres es somos sois son estoy estás está estamos estáis están voy vas va vamos vais van hay he has ha hemos habéis han tengo tienes tiene tenemos tenéis tienen hago haces hace hacemos hacéis hacen puedo puedes puede podemos podéis pueden quiero quieres quiere queremos queréis quieren fue fui fuiste fuimos fueron era eras éramos erais eran iba ibas íbamos iban había habían hubo sé sabes sabe sabemos saben digo dices dice decimos dicen vengo vienes viene venimos vienen pongo pones pone salgo sales sale doy das da damos dan veo ves ve vemos ven gusta gustan encanta encantan interesa interesan duele duelen cuesta cuestan prefiero prefieres prefiere juego juegas juega jugamos juegan duermo duermes duerme pienso piensas piensa vuelvo vuelve empiezo empieza conozco tuve tuvo hice hizo pude pudo puse puso dije dijo vine vino estuve estuvo quise quiso supe supo fuera fueran fuese estuviera estuvieran tuviera haya hayan hubiera hubieran sea sean esté estén tenga tengan haga hagan pueda puedan vaya vayan sería serían haría podría tendría habría iría seré será serán');
  var NOT_INF = set('regular lugar mar bar par ayer mujer placer hogar azúcar dólar collar militar popular familiar particular escolar cáncer carácter taller alfiler álbum señor color amor dolor mayor menor mejor peor calor olor flor favor sabor exterior interior anterior posterior superior inferior primer tercer cualquier alrededor collar pilar altar hangar néctar radar súper láser póster líder cráter chófer');
  var VEND = /(o|as|a|amos|áis|an|es|e|emos|éis|en|imos|ís|é|aste|ó|asteis|aron|í|iste|ió|isteis|ieron|aba|abas|ábamos|aban|ía|ías|íamos|ían|ará|erá|irá|arán|erán|irán|aría|ería|iría|ara|iera|ase|iese|aran|ieran|aras|ieras)$/;
  var STRONGV = /(rá|rán|rás|remos|réis|ían|aban|aron|ieron|ía|ías|aba|abas|ábamos|íamos|ó|é|aste|iste|amos|emos|imos|ará|erá|irá|aría|ería|iría)$/;
  var VENDF = new RegExp('^' + VEND.source);
  // radicaux de verbes courants (en plus de ceux du vocabulaire de l'Etapa) : évite de prendre un verbe pour un nom
  // verbes réguliers courants (en plus de ceux du vocabulaire de l'Etapa), à l'infinitif : radical + classe sûrs
  var VINF = 'cultivar fabricar dibujar tomar inventar nacer proteger contaminar respetar luchar sufrir aprobar recordar prohibir construir desaparecer hacer poner tener decir salir venir hablar trabajar estudiar vivir ayudar simbolizar comer reunir llamar celebrar preparar cantar bailar regalar decorar comprar cenar desear esperar mirar escuchar escribir abrir recibir compartir creer beber aprender comprender llegar pasar tomar llevar viajar visitar cocinar limpiar pintar dibujar nadar subir bajar entrar levantar duchar desayunar cenar gustar encantar interesar necesitar deber correr llorar aplaudir cepillar esconder saltar engañar transcribir ahorrar permitir mejorar cambiar utilizar automatizar existir grabar recuperar inspirar denunciar defender colaborar decidir mezclar querer comisionar iniciar responder aceptar juzgar usar crear manipular indicar trabajar pasear patinar regresar terminar ganar perder vender enviar programar informar comunicar explicar contestar preguntar describir observar representar luchar protestar criticar organizar participar cuidar salvar proteger realizar reflejar expresar transformar comparar adornar regar besar abrazar saludar navegar descansar arreglar charlar chatear tocar practicar montar escalar acampar ordenar fregar planchar lavar peinar maquillar afeitar acostar levantar parecer conocer nacer ofrecer agradecer aparecer desaparecer sufrir asistir insistir ocurrir resumir cumplir imprimir repartir partir dividir abusar actuar ahorrar alquilar amar andar apagar apoyar apreciar aprovechar avanzar bailar buscar callar caminar cargar charlar cobrar colgar comentar compartir consultar controlar copiar cortar crecer cruzar dejar descubrir diseñar disfrutar durar echar elegir emocionar empujar encender entrenar escoger esquiar estropear evitar faltar firmar formar funcionar gastar golpear guardar hablar imaginar importar intentar invitar llenar lograr manejar mandar marcar matar meter montar mostrar nevar notar obligar odiar olvidar opinar pagar pegar presentar prestar probar quedar quitar reciclar reír repetir reservar respetar romper sacar seguir sentir señalar sorprender subir sustituir tardar tirar trabajar tratar valer viajar votar'.split(' ');
  var STEMCLS = {}; function addInf(w) { w = noAcc(w).replace(/se$/, ''); var m = w.match(/^([a-zñ]{2,})(ar|er|ir)$/); if (m && !STEMCLS[m[1]]) STEMCLS[m[1]] = m[2]; }
  VINF.forEach(addInf);
  var VREG = Object.keys(STEMCLS);
  function startVerb(x, next) {
    // premier mot de la phrase, en majuscule : verbe s'il a une terminaison verbale et que la suite n'est pas un verbe
    var lw = x.t.toLowerCase(), na = noAcc(lw);
    if (/(ad|ed|id)$/.test(na) && STEMCLS[na.slice(0, -2)]) return true;
    if (!/(o|as|a|amos|áis|an|es|e|emos|éis|en|imos|ís|é|aste|ó|aron|í|iste|ió|ieron|aba|aban|ía|ían|ando|iendo|me|te|lo|la|nos)$/.test(lw)) return false;
    if (next && /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+$/.test(next.t)) { var nl = next.t.toLowerCase(); if (VIRR[nl] || STRONGV.test(nl)) return false; }
    return true;
  }
  var AUX_PART = set('habría habrías habríamos habrían hubieras hubiéramos he has ha hemos habéis han había habían hubo haya hayan hubiera hubieran fue fueron es son era eran sido será serán');

  function tokens(es) {
    var out = [], re = /[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+|\d+(?:[.,]\d+)?|…|\.\.\.|[¿?¡!.,;:—()«»"]/g, m;
    while ((m = re.exec(es))) out.push(m[0] === '...' ? '…' : m[0]);
    return out;
  }
  function stemsFrom(D) {
    var st = [];
    (D && D.vocab || []).forEach(function (s) { (s.cats || []).forEach(function (c) { (c.items || []).forEach(function (it) {
      var w = noAcc(String(it.es || '').replace(/\([^)]*\)/g, ' ').trim().split(/\s+/)[0] || '').replace(/se$/, '');
      if (/^[a-zñ]{2,}(ar|er|ir)$/.test(w) && !NOT_INF[w]) { st.push(w.slice(0, -2)); addInf(w); }
    }); }); });
    return st;
  }
  function isVerbish(w, STEMS) {
    if (typeof diphVerb === 'function' && !/^(merienda|meriendas|almuerzo|almuerzos|recuerdo|recuerdos|sueño|sueños|vuelo|vuelos|prueba|pruebas|cuento|cuentos|muestra|muestras|fuerza|fuerzas|tienda|tiendas|vuelta|vueltas|puerta)$/.test(w.toLowerCase()) && diphVerb(w)) return true;
    var lw = w.toLowerCase(), na = noAcc(lw);
    if (VIRR[lw]) return true;
    if (/(ando|iendo|yendo)(me|te|se|nos|os|lo|la|los|las|le|les)*$/.test(na) && na.length > 5) return true;
    if (/(ar|er|ir)(me|te|se|nos|os|lo|la|los|las|le|les)?$/.test(na) && na.length > 3 && !NOT_INF[lw]) return true;
    var ALL = STEMS.concat(VREG);
    for (var i = 0; i < ALL.length; i++) { var s = noAcc(ALL[i]); if (s.length > 2 && na.indexOf(s) === 0 && VENDF.test(na.slice(s.length)) && na.length - s.length <= 6) return true; }
    return false;
  }
  /* Nature de chaque mot de la phrase (règles simples, suffisantes pour les phrases modèles) */
  function tag(toks, STEMS) {
    var T = toks.map(function (t) { return { t: t, c: '' }; });
    var isW = function (x) { return x && /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+$/.test(x.t); };
    T.forEach(function (x) { var lw = x.t.toLowerCase(); x.c0 = DET[lw] || NUM[lw] ? 'det' : PREP[lw] ? 'prep' : (ADV[lw] || /mente$/.test(lw)) ? 'adv' : PRON[lw] ? 'det' : ''; });
    var cl = false, sub = false; // le groupe a déjà un verbe ? groupe introduit par que / ojalá / si… ?
    T.forEach(function (x, i) {
      if (i && (T[i - 1].c === 'pun' || T[i - 1].c === 'lien')) { cl = false; sub = T[i - 1].c === 'lien'; }
      tag1(x, i);
      if (x.c === 'verb') cl = true;
    });
    function tag1(x, i) {
      var w = x.t, lw = w.toLowerCase(), prev = T[i - 1], next = T[i + 1];
      var pc = prev ? prev.c : '', nlw = next ? next.t.toLowerCase() : '';
      if (!isW(x)) { x.c = /^\d/.test(w) ? 'num' : 'pun'; return; }
      var start = !prev || prev.c === 'pun';
      if (EXP[lw] || (/^(buenos|buenas)$/.test(lw) && /^(días|tardes|noches)$/.test(nlw)) || (/^(días|tardes|noches)$/.test(lw) && prev && /^(buenos|buenas)$/i.test(prev.t)) || (lw === 'tal' && prev && /^qu[eé]$/i.test(prev.t))) { x.c = 'exp'; return; }
      if (lw === 'como' && (pc === 'neg' || pc === 'suj')) { x.c = 'verb'; return; }
      if (INT[lw]) { x.c = 'int'; return; }
      if (pc === 'prep' && !SUJ[lw] && !PRON[lw] && !VIRR[lw] && lw !== 'hace' && isVerbish(w, STEMS) && !/(ar|er|ir|ando|iendo|arse|erse|irse)$/.test(noAcc(lw))) { x.c = 'nom'; return; }
      if (SUJ[lw] && pc === 'prep') { x.c = 'ton'; return; }
      if (SUJ[lw]) { x.c = 'suj'; return; }
      if (NEG[lw]) { x.c = 'neg'; return; }
      if (PRON[lw]) { x.c = (lw === 'mí' || lw === 'ti') ? 'pron' : 'pron'; return; }
      var nn = T[i + 2], nnV = nn && isW(nn) && (VIRR[nn.t.toLowerCase()] || STRONGV.test(nn.t.toLowerCase()) || isVerbish(nn.t, STEMS));
      if (PRON_AMB[lw] && next && isW(next) && isVerbish(next.t, STEMS) && !DET[nlw] && !nnV && (start || pc === 'neg' || pc === 'pron' || pc === 'suj' || pc === 'lien' || pc === 'verb')) { x.c = 'pron'; return; }
      if (lw === 'lo' && next && isW(next) && (isVerbish(next.t, STEMS) || VIRR[nlw] || AUX_PART[nlw]) && !/^(que|mejor|peor|importante|indígena)$/.test(nlw)) { x.c = 'pron'; return; }
      if (lw === 'lo') { x.c = 'det'; return; }
      if (prev && prev.t.toLowerCase() === 'lo' && pc === 'det' && /(o|e|l)$/.test(lw) && !/^(que|tanto|mismo)$/.test(lw) && !VIRR[lw] && !(T[i - 2] && /^por$/i.test(T[i - 2].t))) { x.c = 'adj'; return; }
      if (POS[lw] && (!next || !isW(next) || pc === 'det')) { x.c = 'pos'; return; }
      if (next && isW(next) && /(ando|iendo|yendo)$/.test(noAcc(nlw)) && (VIRR[lw] || isVerbish(w, STEMS) || /^(sigue|sigues|sigo|siguen|seguimos|va|vas|voy|van|vamos|está|están|estoy|estás|estamos|estaba|estaban|seguía|seguían)$/.test(lw)) && pc !== 'det') { x.c = 'verb'; return; }
      if (start && next && isW(next) && /(ando|iendo|yendo|ándo|iéndo)/.test(noAcc(nlw)) && /(o|as|a|es|e|an|en|amos|emos|imos)$/.test(lw)) { x.c = 'verb'; return; }
      if (pc === 'verb' && prev && !AUX_PART[prev.t.toLowerCase()] && !/^(puedo|puedes|puede|podemos|pueden|quiero|quieres|quiere|queremos|quieren|prefiero|prefieres|prefiere|debo|debe|sabe|sé)$/.test(prev.t.toLowerCase()) && !VIRR[lw] && !ADV[lw] && !PREP[lw] && !DET[lw] && /[oa]s?$/.test(lw) && !/(ando|iendo|yendo|ado|ido|ada|ida)$/.test(lw) && next && next.c0 === 'prep') { x.c = 'nom'; return; }
      if (VIRR[lw] && pc !== 'prep' && (pc !== 'det' || /^(es|son|está|están|era|eran|fue|fueron|ha|han|hay|será|sería)$/.test(lw))) { x.c = 'verb'; return; }
      if (pc === 'det' && ADV[lw] && !/mente$/.test(lw)) { x.c = 'nom'; return; }
      if (prev && prev.t.toLowerCase() === 'ni' && !isVerbish(w, STEMS)) { x.c = 'nom'; return; }
      if (pc === 'det' && prev && /^(algunos|algunas|muchos|muchas|todos|todas|otros|otras|uno|una|varios|varias|pocos|pocas|unos|unas)$/.test(prev.t.toLowerCase()) && (VIRR[lw] || (isVerbish(w, STEMS) && !(next && next.c0 === 'det')))) { x.c = 'verb'; return; }
      if (pc === 'nom' && !cl && /(a|e|an|en|as|es)$/.test(lw) && (isVerbish(w, STEMS) || next && (next.t === '…' || nlw === 'que'))) { x.c = 'verb'; return; }
      var pp = T[i - 2];
      if (prev && /^(es|son|era|eran|está|están|estaba|sigue|siguen|siendo|parece|fue|soy|eres|somos)$/.test(prev.t.toLowerCase()) && !(/^(fue|fueron)$/.test(prev.t.toLowerCase()) && /(ad|id|ít)[oa]s?$/.test(lw)) && !isVerbish(w, STEMS) && !VIRR[lw] && !PREP[lw] && !LIEN[lw] && !ADV[lw] && !DET[lw] && !POS[lw] && w.charAt(0) === lw.charAt(0) && /([oa]s?|e|es|l|les|z|ces|s|n)$/.test(lw) && !/^(todo|toda|todos|todas|mucho|poco|nada|algo|así)$/.test(lw) && !(next && isW(next) && /^(de|del)$/.test(nlw))) { if (lw === 'tan') { x.c = 'adv'; return; } if (!/^(un|una|el|la|los|las|mi|tu|su|muy|más|menos)$/.test(lw)) { x.c = 'adj'; return; } }
      if (lw === 'viva' || lw === 'vivo') { if (prev && /^(sigue|siguen|está|están|es)$/.test(prev.t.toLowerCase())) { x.c = 'adj'; return; } }
      if (lw === 'recto' && prev && prev.t.toLowerCase() === 'todo') { x.c = 'adv'; return; }
      if (pc === 'adv' && prev && /^(muy|más|menos|tan|bastante|demasiado)$/.test(prev.t.toLowerCase()) && /([oa]s?|e|es|l|les|z|ces)$/.test(lw) && !isVerbish(w, STEMS) && !ADV[lw] && (prev.t.toLowerCase() === 'muy' || (pp && pp.c === 'nom' && (/[oa]s?$/.test(lw) || /^(de|del)$/.test(nlw)) && nlw !== 'que') || (pp && /^(es|son|era|eran|está|están|estaba|sería|será|fue|soy|eres|somos|parece|parecen)$/.test(pp.t.toLowerCase())))) { x.c = 'adj'; return; }
      if (pc === 'verb' && prev && /^(sería|será|es|era|parece)$/.test(prev.t.toLowerCase()) && /^(mejor|peor|necesario|necesaria|importante|posible|imposible|fácil|difícil|normal|útil|justo|justa)$/.test(lw)) { x.c = 'adj'; return; }
      if (lw === 'embargo' && prev && prev.t.toLowerCase() === 'sin') { prev.c = 'lien'; x.c = 'lien'; return; }
      if (PREP[lw]) { x.c = 'prep'; return; }
      if (NUM[lw]) { x.c = 'num'; return; }
      if (DET[lw]) {
        if (/^(mucho|poco|tanto|todo|primero)$/.test(lw) && (!next || !isW(next) || pc === 'verb' || (lw === 'primero' && (PRON[nlw] || isVerbish(next.t, STEMS) || STRONGV.test(nlw))))) { x.c = 'adv'; return; }
        x.c = 'det'; return;
      }
      if (LIEN[lw]) { x.c = 'lien'; return; }
      if (ADV[lw] || /mente$/.test(lw)) { x.c = 'adv'; return; }
      if (!start && w[0] !== lw[0]) { x.c = 'nom'; return; }               // nom propre
      if (start && !VIRR[lw] && (isVerbish(w, STEMS) || (next && /^(det|prep|adv)$/.test(next.c0 || '') && startVerb(x, next)))) { x.c = 'verb'; return; }
      var plw = prev ? prev.t.toLowerCase() : '', HAB = /^(he|has|ha|hemos|habéis|han|había|habías|habíamos|habían|hubo|haya|hayan|hubiera|hubieras|hubiéramos|hubieran|habría|habrías|habríamos|habrían|sido)$/.test(plw), SERP = /^(fue|fueron|fui|será|serán|sido)$/.test(plw);
      if (prev && ((HAB && /(ado|ido|ído|ada|ida|ados|idos|adas|idas|to|ta|tos|tas|cho|cha)$/.test(lw)) || (SERP && /(ado|ido|ída|ído|ada|ida|ados|idos|adas|idas|ita|ito|itas|itos|ta|tas|cho|cha)$/.test(lw)))) { x.c = 'verb'; return; }
      if (pc === 'det' && /^(roj|azul|verde|amarill|blanc|negr|morad|rosa|naranja|dorad|platead|grand|pequeñ|buen|mal|mejor|peor)/.test(lw) && next && isW(next) && (VIRR[nlw] || isVerbish(next.t, STEMS))) { x.c = 'adj'; return; }
      if (/^(nuev|viej|buen|mal|gran|pequeñ|primer|últim|otr|mism)/.test(lw) && /([oa]s?|n)$/.test(lw) && next && isW(next) && !VIRR[nlw] && !isVerbish(next.t, STEMS) && !PREP[nlw] && !LIEN[nlw]) { x.c = 'adj'; return; }
      if (pc === 'det') { x.c = 'nom'; return; }
      var nxF = next && (DET[nlw] || PREP[nlw] || NEG[nlw] || PRON[nlw] || INT[nlw] || /^\d/.test(next.t));
      if (pc === 'nom' && !cl && !VIRR[lw] && (/[^áé](an|en)$/.test(lw) || /[ae]$/.test(lw) && (nxF || sub))) { x.c = 'verb'; return; }
      if (pc === 'lien' && !cl && VEND.test(lw) && next && next.c !== 'pun' && !/^[¿?¡!.,;:…]$/.test(next.t) && !DET[lw]) { x.c = 'verb'; return; }
      if (pc === 'nom' && /([oa]s?|es?|l|les|z|ces)$/.test(lw) && !VIRR[lw] && !STRONGV.test(lw) && !(isVerbish(w, STEMS) && !/[oa]s?$/.test(lw))) { x.c = 'adj'; return; }
      if (pc === 'int' && next && (PRON[nlw] || SUJ[nlw] || PRON_AMB[nlw] || isVerbish(next.t, STEMS) || STRONGV.test(nlw))) { x.c = 'nom'; return; }
      if ((pc === 'pron' || pc === 'neg' || pc === 'suj' || pc === 'int') && VEND.test(lw)) { x.c = 'verb'; return; }
      if (pc === 'verb' && /(e|es|l|les|z|ces|[oa]s?)$/.test(lw) && prev && /^(es|son|está|están|era|eran|soy|estoy|eres|estás|somos|parece|parecen|fue|fueron|sea|sean|estaba|estaban|estuvo|era|eran|será|serán|sería)$/.test(prev.t.toLowerCase()) && !isVerbish(w, STEMS)) { x.c = 'adj'; return; }
      if (STRONGV.test(lw) && pc !== 'prep' && pc !== 'det') { x.c = 'verb'; return; }
      if (start && STRONGV.test(lw)) { x.c = 'verb'; return; }
      if ((pc === 'verb') && /^(contento|contenta|cansad|enfad|nervios|aburrid|interesante|grande|pequeñ)/.test(lw)) { x.c = 'adj'; return; }
      if (isVerbish(w, STEMS)) { x.c = 'verb'; return; }
      if (pc === 'verb' && /([oa]s?)$/.test(lw) && prev && /^(es|son|está|están|era|eran|soy|estoy|parece|fue)$/.test(prev.t.toLowerCase())) { x.c = 'adj'; return; }
      x.c = 'nom';
    }
    // gustar, encantar… : a + pronom tonique, puis le pronom complément (me, te, le, nos, os, les)
    var GV = /^(gusta|gustan|encanta|encantan|interesa|interesan|duele|duelen|apetece|apetecen|molesta|molestan|gustaba|gustaban|gustó|gustaron|encantaba|encantaban)$/;
    T.forEach(function (x, i) {
      var nx = T[i + 1], nx2 = T[i + 2], lw = x.t.toLowerCase();
      if (/^(me|te|le|nos|os|les)$/.test(lw) && nx && (GV.test(nx.t.toLowerCase()) || nx2 && GV.test(nx2.t.toLowerCase()) && /^(no)$/.test(nx.t.toLowerCase()))) x.c = 'coi';
      if (/^(mí|ti|él|ella|usted|nosotros|nosotras|vosotros|vosotras|ellos|ellas|ustedes)$/.test(lw) && T[i - 1] && T[i - 1].t.toLowerCase() === 'a' && T.some(function (y) { return GV.test(y.t.toLowerCase()); })) x.c = 'ton';
    });
    // un nom suivi d'un mot en -o/-a (sans verbe avant) : adjectif
    T.forEach(function (x, i) { var p = T[i - 1]; if (x.c === 'nom' && p && p.c === 'nom' && /([oa]s?|e|es)$/.test(x.t) && x.t[0] === x.t[0].toLowerCase()) x.c = 'adj'; });
    return T;
  }

  /* ---------- le verbe : radical + terminaison ---------- */
  var TENSES = {
    'présent':      { ar: ['o', 'as', 'a', 'amos', 'áis', 'an'], er: ['o', 'es', 'e', 'emos', 'éis', 'en'], ir: ['o', 'es', 'e', 'imos', 'ís', 'en'] },
    'imparfait':    { ar: ['aba', 'abas', 'aba', 'ábamos', 'abais', 'aban'], er: ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'], ir: ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'] },
    'passé simple': { ar: ['é', 'aste', 'ó', 'amos', 'asteis', 'aron'], er: ['í', 'iste', 'ió', 'imos', 'isteis', 'ieron'], ir: ['í', 'iste', 'ió', 'imos', 'isteis', 'ieron'] },
    'gérondif':     { ar: ['ando'], er: ['iendo'], ir: ['iendo'] },
    'participe passé': { ar: ['ado'], er: ['ido'], ir: ['ido'] }
  };
  var OPTS = { 'gérondif': ['ando', 'iendo', 'ado', 'ido'], 'participe passé': ['ado', 'ido', 'ando', 'iendo'] };
  var INFT = { 'futur': ['é', 'ás', 'á', 'emos', 'éis', 'án'], 'conditionnel': ['ía', 'ías', 'ía', 'íamos', 'íais', 'ían'] };
  var GUST = /^(gust|encant|interes|dol|apetec|molest|fascin|importor)$/;
  /* Découpe un verbe conjugué en radical + terminaison, SEULEMENT si le radical est celui d'un verbe régulier connu
     (vocabulaire de l'Etapa ou liste VINF) : jamais de découpage douteux. prev = mot d'avant (auxiliaire → participe). */
  /* verbes à diphtongue (e → ie, o → ue, u → ue) et à alternance (e → i) au présent */
  var DIPH = {
    jugar: 'u>ue', soler: 'o>ue', poder: 'o>ue', soñar: 'o>ue', dormir: 'o>ue', volver: 'o>ue', contar: 'o>ue', costar: 'o>ue', encontrar: 'o>ue', almorzar: 'o>ue', recordar: 'o>ue', llover: 'o>ue', mover: 'o>ue', probar: 'o>ue', morir: 'o>ue', acostar: 'o>ue', colgar: 'o>ue', mostrar: 'o>ue', devolver: 'o>ue', resolver: 'o>ue',
    querer: 'e>ie', preferir: 'e>ie', empezar: 'e>ie', pensar: 'e>ie', entender: 'e>ie', despertar: 'e>ie', cerrar: 'e>ie', comenzar: 'e>ie', merendar: 'e>ie', nevar: 'e>ie', sentir: 'e>ie', perder: 'e>ie', encender: 'e>ie', divertir: 'e>ie', mentir: 'e>ie', recomendar: 'e>ie', sentar: 'e>ie',
    pedir: 'e>i', servir: 'e>i', repetir: 'e>i', vestir: 'e>i', elegir: 'e>i', medir: 'e>i', reír: 'e>i', seguir: 'e>i'
  };
  var PRES = { ar: ['o', 'as', 'a', 'amos', 'áis', 'an'], er: ['o', 'es', 'e', 'emos', 'éis', 'en'], ir: ['o', 'es', 'e', 'imos', 'ís', 'en'] };
  function diphVerb(w) {
    var lw = w.toLowerCase();
    var infs = Object.keys(DIPH);
    for (var n = 0; n < infs.length; n++) {
      var inf = infs[n], cls = noAcc(inf).slice(-2), st = inf.slice(0, -2), ch = DIPH[inf].split('>'), from = ch[0], to = ch[1];
      if (inf === 'reír') { cls = 'ir'; st = 're'; }
      var p = st.lastIndexOf(from); if (p < 0) continue;
      var dst = st.slice(0, p) + to + st.slice(p + from.length);
      if (inf === 'seguir') dst = 'sig';           // sigo, sigues… (gu → g devant o est géré plus bas)
      var wrongTo = to === 'ue' ? 'ie' : to === 'ie' ? (st.charAt(p - 1) === 'u' ? 'i' : 'ue') : 'ie', wst = st.slice(0, p) + wrongTo + st.slice(p + from.length);
      var E = PRES[cls];
      for (var k = 0; k < 6; k++) {
        var diph = k !== 3 && k !== 4, rad = diph ? dst : st, e = E[k];
        if (inf === 'seguir') { rad = diph ? (k === 0 ? 'sig' : 'sigu') : 'segu'; }
        if (lw === rad + e) {
          var opts = inf === 'seguir' ? [rad, diph ? 'segu' : 'sigu', 'siegu'] : [st, dst, wst];
          return { rad: w.slice(0, rad.length), end: e, tense: 'présent', cls: cls, opts: E.filter(function (x, i) { return E.indexOf(x) === i; }), dip: { inf: inf, from: from, to: to, st: st, dst: dst, p: p, ok: rad, radOpts: opts, diph: diph } };
        }
      }
    }
    return null;
  }
  function splitVerb(w, STEMS, prev) {
    var lw = w.toLowerCase();
    if (/^(visto|vista|escrito|escrita|hecho|hecha|dicho|puesto|vuelto|abierto|muerto|roto|descubierto|cubierto)s?$/.test(lw) && AUX_PART[String(prev || '').toLowerCase()]) return null;
    var dv = diphVerb(w); if (dv) return dv;
    if (VIRR[lw] && !/^(gusta|gustan|encanta|encantan|interesa|interesan)$/.test(lw)) return null;
    if (/(me|te|se|nos|os|lo|la|los|las|le|les)$/.test(noAcc(lw)) && /[áéí]/.test(lw)) return null; // mirándote, levantándome…
    var pv = String(prev || '').toLowerCase(), aux = !!AUX_PART[pv];
    var found = null;
    Object.keys(TENSES).forEach(function (tn) {
      if (aux !== (tn === 'participe passé')) return;
      ['ar', 'er', 'ir'].forEach(function (cls) {
        TENSES[tn][cls].forEach(function (e) {
          if (lw.length - e.length < 2 || lw.slice(-e.length) !== e) return;
          var rad = lw.slice(0, -e.length);
          if (STEMCLS[noAcc(rad)] !== cls) return;
          if (!found || e.length > found.end.length) found = { rad: w.slice(0, rad.length), end: e, tense: tn, cls: cls };
        });
      });
    });
    if (!found && !aux) Object.keys(INFT).forEach(function (tn) { INFT[tn].forEach(function (e) {
      if (lw.slice(-e.length) !== e) return; var rad = lw.slice(0, -e.length), m = noAcc(rad).match(/^(.+)(ar|er|ir)$/);
      if (m && STEMCLS[m[1]] === m[2] && (!found || e.length > found.end.length)) found = { rad: w.slice(0, rad.length), end: e, tense: tn, cls: 'inf' };
    }); });
    if (!found) return null;
    var opts;
    if (GUST.test(noAcc(found.rad)) && found.tense === 'présent') opts = ['a', 'an'];
    else if (OPTS[found.tense]) opts = OPTS[found.tense].slice();
    else if (found.cls === 'inf') opts = INFT[found.tense].slice();
    else opts = TENSES[found.tense][found.cls].slice();
    var seen = {}; opts = opts.filter(function (e) { if (seen[e]) return false; seen[e] = 1; return true; });
    found.opts = opts;
    return found;
  }

  /* ---------- grammaire clé (mots en gras de « Gramática exigida ») ---------- */
  function keyInfo(D) {
    var es = String(D && D.gram && D.gram.es || ''), d = document.createElement('div'); d.innerHTML = es;
    var bold = Array.prototype.map.call(d.querySelectorAll('b,strong'), function (b) { return b.textContent; }).join(' ');
    var all = noAcc(d.textContent || '');
    var words = {}; (noAcc(bold).match(/[a-zñ]+/g) || []).forEach(function (w) { if (w.length > 1 && !/^(los|las|el|la|de|con|y|o|un|una|verbos?|presente|pasado|futuro|singular|plural|persona|yo|tu)$/.test(w)) words[w] = 1; });
    var rx = [];
    if (/gerundio/.test(all)) rx.push(/(ando|iendo|yendo)(me|te|se|nos|lo|la)*$/);
    if (/imperfecto/.test(all) && !/subjuntivo/.test(all)) rx.push(/(aba|abas|abamos|aban|ia|ias|iamos|ian)$/);
    if (/(indefinido|preterito perfecto simple|preterito)/.test(all)) rx.push(/(e|o|aste|iste|aron|ieron|amos|imos)$/);
    if (/subjuntivo/.test(all)) rx.push(/(ara|aras|aran|iera|ieras|ieran|ase|iese|e|es|en|a|as|an)$/);
    if (/(pasiva|participio)/.test(all)) rx.push(/(ado|ido|ada|ida|ados|idos|adas|idas)$/);
    if (/futuro/.test(all)) rx.push(/(are|ere|ire|ara|era|ira|aran|eran|iran)$/);
    if (/condicional/.test(all)) rx.push(/(aria|eria|iria|arias|erias|irias|arian|erian|irian)$/);
    if (/(gustar|encantar)/.test(all)) ['gusta', 'gustan', 'encanta', 'encantan', 'me', 'te', 'le', 'nos', 'os', 'les'].forEach(function (w) { words[w] = 1; });
    if (/\bser\b/.test(all) || /\bestar\b/.test(all)) ['es', 'son', 'soy', 'eres', 'esta', 'estan', 'estoy', 'estas', 'somos', 'estamos'].forEach(function (w) { words[w] = 1; });
    if (/interrogativ|pregunta/.test(all)) rx.push(/^(que|como|donde|cuando|cuanto|cuanta|cuantos|cuantas|quien|quienes|cual|cuales)$/);
    return { words: words, rx: rx };
  }
  function isKey(x, KI) {
    if (x.c === 'pun' || x.c === 'det' && /^\d/.test(x.t)) return false;
    var n = noAcc(x.t);
    if (KI.words[n]) return true;
    if (x.c === 'verb' || x.c === 'int') for (var i = 0; i < KI.rx.length; i++) if (KI.rx[i].test(n)) return true;
    return false;
  }

  /* ---------- pièges : la même pièce, avec une petite erreur ---------- */
  var SWAP = { el: 'la', la: 'el', los: 'las', las: 'los', un: 'una', una: 'un', unos: 'unas', unas: 'unos', mi: 'mis', mis: 'mi', tu: 'tus', tus: 'tu', su: 'sus', sus: 'su', este: 'esta', esta: 'este', a: 'en', en: 'a', de: 'en', al: 'a el', del: 'de el', por: 'para', para: 'por', es: 'está', 'está': 'es', son: 'están', 'están': 'son', soy: 'estoy', estoy: 'soy', eres: 'estás', 'estás': 'eres', hay: 'está', muy: 'mucho', mucho: 'muy', 'qué': 'que', 'cómo': 'como', 'dónde': 'donde', 'cuándo': 'cuando', 'cuánto': 'cuanto', 'quién': 'quien', 'él': 'el', 'tú': 'tu', 'mí': 'mi', 'sí': 'si', gusta: 'gustan', gustan: 'gusta', encanta: 'encantan', encantan: 'encanta', me: 'yo', te: 'tú' };
  var known = null;
  function variants(x) {
    var w = x.t, lw = w.toLowerCase(), out = [], cap = function (v) { return w[0] !== lw[0] ? v.charAt(0).toUpperCase() + v.slice(1) : v; };
    if (SWAP[lw]) out.push(SWAP[lw]);
    if (x.c === 'verb') {
      if (/[aeó]n$/.test(lw) && lw.length > 3) out.push(lw.slice(0, -1));
      else if (/[ae]$/.test(lw) && lw.length > 2) out.push(lw + 'n');
      if (/o$/.test(lw) && lw.length > 2 && !/(ando|iendo)$/.test(lw)) { out.push(lw.slice(0, -1) + 'a'); out.push(lw.slice(0, -1) + 'e'); }
      if (/[ae]s$/.test(lw) && lw.length > 3) out.push(lw.slice(0, -1));
      if (/ó$/.test(lw)) out.push(lw.slice(0, -1) + 'o');
      if (/é$/.test(lw)) out.push(lw.slice(0, -1) + 'e');
      if (/ía$/.test(lw)) out.push(lw.replace(/ía$/, 'ia'));
      if (/ando$/.test(lw)) out.push(lw.replace(/ando$/, 'iendo'));
      if (/iendo$/.test(lw)) out.push(lw.replace(/iendo$/, 'ando'));
      if (/aba$/.test(lw)) out.push(lw.replace(/aba$/, 'ía'));
      if (/(ar|er|ir)$/.test(lw) && lw.length > 3) out.push(lw.slice(0, -2) + 'o');
    } else if (x.c === 'adj') {
      if (/o$/.test(lw)) out.push(lw.slice(0, -1) + 'a'); else if (/a$/.test(lw)) out.push(lw.slice(0, -1) + 'o');
      if (/s$/.test(lw)) out.push(lw.slice(0, -1)); else if (/[aeo]$/.test(lw)) out.push(lw + 's');
    } else if (x.c === 'nom') {
      if (/[aeo]$/.test(lw) && w[0] === lw[0]) out.push(lw + 's'); else if (/[aeo]s$/.test(lw)) out.push(lw.slice(0, -1));
    }
    var seen = {}; seen[lw] = 1;
    out = out.filter(function (v) { if (!v || seen[v]) return false; seen[v] = 1; return true; });
    if (known) { var real = out.filter(function (v) { return /\s/.test(v) || known(v); }); if (real.length) out = real.concat(out.filter(function (v) { return real.indexOf(v) < 0; })); }
    return out.map(cap);
  }
  function hintFor(good, bad, frase) {
    var g = good.toLowerCase(), b = bad.toLowerCase();
    if (noAcc(g) === noAcc(b)) return 'Regarde bien l\'accent : « ' + good + ' » et « ' + bad + ' » ne sont pas le même mot.';
    if (g === b + 'n' || b === g + 'n') return 'Singulier ou pluriel ? Cherche le mot qui commande le verbe' + (/^(gusta|encanta|interesa|duele)/.test(g) ? ' : avec gustar, c\'est la chose aimée (après le verbe).' : '.');
    if (/^(el|la|los|las|un|una|unos|unas|este|esta)$/.test(g)) return 'Masculin ou féminin, singulier ou pluriel ? Regarde le nom qui suit.';
    if (/^(mi|mis|tu|tus|su|sus)$/.test(g)) return 'Le possessif s\'accorde avec le nom : un seul objet ou plusieurs ?';
    if (/^(es|son|soy|eres|está|están|estoy|estás|hay)$/.test(g)) return 'Ser ou estar ? Une caractéristique → ser ; un lieu, un état, une action en cours → estar.';
    if (/^(por|para)$/.test(g)) return 'Por ou para ? Para = le but, la destination ; por = la cause, le moyen, le lieu traversé.';
    if (/^(a|en|de|al|del)$/.test(g)) return 'Quelle préposition ? Aller vers un lieu → a ; être dans un lieu → en.';
    if (/^(muy|mucho)$/.test(g)) return 'Devant un adjectif ou un adverbe → muy ; avec un verbe ou un nom → mucho.';
    if (/^(me|te|yo|tú)$/.test(g)) return 'Pronom sujet ou petit pronom ? Avec gustar, on dit me gusta (pas yo gusta).';
    if (/(ando|iendo)$/.test(g)) return 'Le gérondif : -ar → -ando ; -er / -ir → -iendo.';
    if (/(aba|ía)$/.test(g)) return 'L\'imparfait : -ar → -aba ; -er / -ir → -ía.';
    if (/s$/.test(b) !== /s$/.test(g)) return 'Singulier ou pluriel ? Relis la phrase en français : ' + frase;
    return 'Ce n\'est pas la bonne forme. Qui fait l\'action ? Relis la phrase en français : ' + frase;
  }

  /* ---------- styles ---------- */
  var CSS = [
    '.svk{--k:#7030a0;font-size:15.5px}',
    '.svk-top{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:6px}',
    '.svk-steps{display:flex;gap:4px;flex-wrap:wrap}',
    '.svk-steps span{font-size:13px;padding:3px 9px;border-radius:999px;background:#efe6f7;color:#5b2a86;font-weight:700}',
    '.svk-steps span.on{background:#7030a0;color:#fff}',
    '.svk-nav{margin-left:auto;display:flex;gap:6px;align-items:center;font-size:13.5px;color:#5b2a86}',
    '.svk-nav button,.svk-act button{font:inherit;font-size:14.5px;border:2px solid #c9b3de;background:#fff;color:#5b2a86;border-radius:10px;padding:5px 11px;cursor:pointer;font-weight:700}',
    '.svk-nav button:disabled{opacity:.4;cursor:default}',
    '.svk-act{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;align-items:center}',
    '.svk-act button.pri{background:#7030a0;border-color:#7030a0;color:#fff}',
    '.svk-fr{display:flex;align-items:center;gap:8px;background:#fff;border:1px dashed #c9b3de;border-radius:10px;padding:6px 10px;margin:4px 0 8px;font-style:italic;color:#3d2a52}',
    '.svk-fr img{width:22px;height:15px;border-radius:2px;flex:none;box-shadow:0 0 0 1px #0002}',
    '.svk-row{display:flex;flex-wrap:wrap;gap:8px 6px;align-items:flex-end;min-height:62px;padding:6px 2px}',
    '.svk-b{position:relative;display:inline-flex;flex-direction:column;align-items:center;cursor:pointer;user-select:none;-webkit-user-select:none;transition:transform .15s}',
    '.svk-b .p{position:relative;display:flex;align-items:center;gap:5px;font-weight:800;color:#fff;font-size:17px;padding:7px 12px 6px;border-radius:9px;background:linear-gradient(180deg,rgba(255,255,255,.35),rgba(255,255,255,0) 45%),var(--c);box-shadow:0 4px 0 rgba(0,0,0,.28),0 6px 10px rgba(0,0,0,.15),inset 0 -2px 0 rgba(0,0,0,.12);text-shadow:0 1px 1px rgba(0,0,0,.3);transform:perspective(300px) rotateX(8deg)}',
    '.svk-b .p:before,.svk-b .p:after{content:"";position:absolute;top:-5px;width:11px;height:6px;border-radius:50% 50% 0 0;background:var(--c);box-shadow:inset 0 2px 0 rgba(255,255,255,.4)}',
    '.svk-b .p:before{left:9px}.svk-b .p:after{right:9px}',
    '.svk-b .p img{width:24px;height:24px;margin:-3px 0 -3px -5px;background:radial-gradient(circle,#fff 58%,rgba(255,255,255,0) 72%);border-radius:50%;filter:drop-shadow(0 1px 1px rgba(0,0,0,.25))}',
    '.svk-slot .h img{width:20px;height:20px;opacity:.55;margin-right:3px}',
    '.svk-leg img{width:16px;height:16px;vertical-align:-3px;margin-right:2px}',
    '.svk-b .l{font-size:10.5px;font-weight:700;color:var(--c);margin-top:6px;white-space:nowrap;filter:brightness(.8)}',
    '.svk-b.pun .p{font-size:20px;padding:5px 8px;min-width:24px;justify-content:center}',
    '.svk-b.key .p{box-shadow:0 0 0 3px #ffd54f,0 0 14px 3px rgba(255,213,79,.85),0 4px 0 rgba(0,0,0,.28)}',
    '.svk-b.key .l:after{content:" ⭐"}',
    '.svk-b:hover{transform:translateY(-2px)}',
    '.svk-b.used{opacity:.25;pointer-events:none}',
    '.svk-b.shake{animation:svkshake .4s}',
    '@keyframes svkshake{20%,60%{transform:translateX(-6px)}40%,80%{transform:translateX(6px)}}',
    '.svk-b.pop .p{animation:svkpop .35s}',
    '@keyframes svkpop{0%{transform:perspective(300px) rotateX(8deg) scale(.6)}70%{transform:perspective(300px) rotateX(8deg) scale(1.12)}100%{transform:perspective(300px) rotateX(8deg) scale(1)}}',
    '.svk-slot{display:inline-flex;flex-direction:column;align-items:center}',
    '.svk-slot .h{min-width:54px;height:38px;border-radius:9px;border:2.5px dashed var(--c);background:color-mix(in srgb,var(--c) 12%,#fff);display:flex;align-items:center;justify-content:center;color:var(--c);font-size:11px;font-weight:800;padding:0 6px}',
    '.svk-slot.next .h{animation:svkglow 1.2s infinite}',
    '@keyframes svkglow{50%{box-shadow:0 0 0 4px color-mix(in srgb,var(--c) 30%,transparent)}}',
    '.svk-tray{background:#f6f0fb;border-radius:12px;padding:8px;margin-top:6px}',
    '.svk-msg{margin-top:8px;padding:7px 10px;border-radius:9px;font-size:14.5px;display:none}',
    '.svk-msg.on{display:block}.svk-msg.ok{background:#e8f5e9;color:#1b5e20;border:1px solid #a5d6a7}.svk-msg.ko{background:#fff3e0;color:#8a4b00;border:1px solid #ffcc80}.svk-msg.info{background:#f1e9f8;color:#4a2470;border:1px solid #d9c6ea}',
    '.svk-leg{display:flex;flex-wrap:wrap;gap:4px 10px;margin-top:8px;font-size:12px;color:#555}',
    '.svk-leg i{display:inline-block;width:11px;height:11px;border-radius:3px;background:var(--c);margin-right:3px;vertical-align:-1px}',
    '.svk-pick{display:flex;flex-wrap:wrap;gap:5px;margin-top:6px;padding:8px;border-radius:10px;background:#fff;border:2px solid var(--c)}',
    '.svk-pick button{font:inherit;font-size:14px;border:1px solid #ddd;border-radius:999px;background:#fafafa;padding:3px 10px;cursor:pointer}',
    '.svk-stars{font-size:13.5px;color:#7a5200;font-weight:700}',
    '.svk-done{text-align:center;font-size:17px;padding:10px}',
    '.svk-end{display:inline-block;margin-left:2px;padding:0 4px;border-radius:5px;background:#b71c1c;box-shadow:0 0 0 2px #fff8}',
    '.svk-b.given .p{opacity:.92}',
    '.svk-ends{background:#fdecec;border:2px dashed #e57373}',
    '.svk-b.endc .p{font-size:18px}',
    '.svk-dv{color:#ffeb3b;text-decoration:underline}',
    '.svk-slot .h{white-space:nowrap}',
    '.svk-b.svk-can{outline:3px solid #ffb300;outline-offset:2px;border-radius:12px;cursor:pointer}',
    '.svk-b.svk-fix{opacity:.6}'
  ].join('\n');

  function catImg(o, c) { return o.icons ? '<img src="' + o.icons + c + '.webp" alt="" loading="lazy" onerror="this.remove()">' : ''; }
  function blockHTML(x, o, extra) {
    var C = CAT[x.c] || CAT.nom;
    return '<span class="svk-b ' + x.c + (x.key ? ' key' : '') + (extra || '') + '" style="--c:' + C.c + '" data-t="' + esc(x.t) + '" data-c="' + x.c + '"><span class="p">' + (x.c !== 'pun' ? catImg(o, x.c) : '') + esc(x.t) + '</span>' + (x.c !== 'pun' ? '<span class="l">' + C.fr + '</span>' : '<span class="l">&nbsp;</span>') + '</span>';
  }
  var FLAG_FR = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 2"><rect width="1" height="2" fill="#0055a4"/><rect x="1" width="1" height="2" fill="#fff"/><rect x="2" width="1" height="2" fill="#ef4135"/></svg>');

  // banque de phrases en plus, par séquence (clé « 5-S3 », « T-S5 »…)
  var XB = null;
  function seqKey(id) { var m = String(id || '').match(/^([0-9T])e?[-_]S(\d)/) || String(id || '').match(/(^|[^A-Za-z0-9])([0-9T])e?[-_]S(\d)/); if (!m) return ''; return m.length === 4 ? m[2] + '-S' + m[3] : m[1] + '-S' + m[2]; }
  function extraFor(id, cb) {
    var k = seqKey(id); if (!k) { cb(null); return; }
    function done() { cb(XB && XB[k] || null); }
    if (XB) { done(); return; }
    fetch(SRC_DIR + 'frases-extra.json?v=20261220d').then(function (r) { return r.json(); }).then(function (j) { XB = j || {}; done(); }).catch(function () { XB = {}; done(); });
  }
  /* ---------- Inventa : quels changements ont un sens dans cette phrase ? ---------- */
  var PNOM = ['yo', 'tú', 'él / ella / usted', 'nosotros', 'vosotros', 'ellos / ellas / ustedes'];
  var PSENS = ['tu parles de toi', 'tu parles à une personne que tu tutoies', 'tu parles d\'une autre personne, ou tu vouvoies quelqu\'un (usted)', 'tu parles de toi et d\'autres personnes', 'tu parles à plusieurs personnes', 'tu parles de plusieurs personnes, ou tu en vouvoies plusieurs (ustedes)'];
  var REFL = ['me', 'te', 'se', 'nos', 'os', 'se'], POSS = ['mi', 'tu', 'su'];
  var PARAD = ['soy eres es somos sois son', 'estoy estás está estamos estáis están', 'tengo tienes tiene tenemos tenéis tienen', 'voy vas va vamos vais van', 'hago haces hace hacemos hacéis hacen', 'puedo puedes puede podemos podéis pueden', 'quiero quieres quiere queremos queréis quieren', 'vengo vienes viene venimos venís vienen', 'digo dices dice decimos decís dicen', 'salgo sales sale salimos salís salen', 'pongo pones pone ponemos ponéis ponen', 'veo ves ve vemos veis ven', 'doy das da damos dais dan', 'sé sabes sabe sabemos sabéis saben', 'traigo traes trae traemos traéis traen', 'conozco conoces conoce conocemos conocéis conocen', 'he has ha hemos habéis han', 'era eras era éramos erais eran', 'fui fuiste fue fuimos fuisteis fueron', 'tuve tuviste tuvo tuvimos tuvisteis tuvieron', 'hice hiciste hizo hicimos hicisteis hicieron', 'estuve estuviste estuvo estuvimos estuvisteis estuvieron', 'iba ibas iba íbamos ibais iban', 'haré harás hará haremos haréis harán', 'tendré tendrás tendrá tendremos tendréis tendrán', 'podré podrás podrá podremos podréis podrán', 'saldré saldrás saldrá saldremos saldréis saldrán'].map(function (l) { return l.split(' '); });
  function parad(w, prev) {
    var lw = w.toLowerCase();
    for (var n = 0; n < PARAD.length; n++) if (PARAD[n].indexOf(lw) >= 0) return PARAD[n];
    if (/^(gust|encant|interes|duel|dol|apetec|molest|fascin|llueve|nieva|hay$|parece)/.test(noAcc(lw))) return null;
    var sp = splitVerb(w, [], prev); if (!sp) return null;
    if (sp.dip) { if (/^(llover|nevar|elegir|corregir|oler|reír|sonreír)$/.test(sp.dip.inf) || /seguir$/.test(sp.dip.inf)) return null; return PRES[sp.cls].map(function (e, k) { return (k === 3 || k === 4 ? sp.dip.st : sp.dip.dst) + e; }); }
    var E = sp.cls === 'inf' ? INFT[sp.tense] : TENSES[sp.tense] && TENSES[sp.tense][sp.cls]; if (!E || E.length !== 6 || /gérondif|participe/.test(sp.tense)) return null;
    var rad = sp.rad.toLowerCase(), F = E.map(function (e) { return rad + e; });
    // orthographe : je n'invente pas de formes pour les verbes qui changent de consonne (busqué, llegué, cojo…)
    if (/^(continu|actu|envi|esqui|cri|gui|confi|prohib|reun|aisl|and)$/.test(noAcc(rad)) || (sp.cls !== 'ar' && sp.cls !== 'inf' && /([aeiou]|pon|ten|ven|sal|val|sab|cab|sat)$/.test(noAcc(rad)))) return null;
    if (sp.cls !== 'inf' && /(c|g|z|gu|qu)$/.test(rad) && (/subjonctif|passé simple/.test(sp.tense) || sp.cls !== 'ar')) return null;
    return F;
  }
  // mots du même thème (m / f), au singulier ; pl = pluriel
  var TH = [
    { n: 'la famille', un: 1, m: 'hermano primo tío abuelo amigo', f: 'hermana prima tía abuela amiga' },
    { n: 'la famille', un: 0, m: 'padre hermano abuelo tío primo', f: 'madre hermana abuela tía prima' },
    { n: 'les animaux', un: 2, m: 'perro gato conejo caballo pájaro', f: 'tortuga serpiente gata perra' },
    { n: 'la nourriture', un: 0, m: 'chocolate queso guacamole arroz pescado pan', f: 'tortilla fruta carne pizza sopa' },
    { n: 'les affaires de classe', un: 2, m: 'lápiz bolígrafo cuaderno libro', f: 'goma regla mochila hoja' },
    { n: 'les plats', un: 3, m: 'tacos churros frijoles tomates plátanos', f: 'fresas quesadillas naranjas manzanas aceitunas' }
  ];
  var ADJT = [
    { n: 'le caractère', l: 'simpátic divertid tímid seri generos trabajador' }, { n: 'les émotions', l: 'cansad content nervios enfadad preocupad tranquil' }
  ];
  var INFS = ['bailar', 'cantar', 'nadar', 'leer', 'cocinar', 'dibujar', 'viajar', 'dormir'];
  var AGES = ['diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'veinte', 'treinta', 'cuarenta'], HRS = ['dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce'];
  var CITY = ['Madrid', 'Barcelona', 'Sevilla', 'Valencia', 'Lima', 'Bogotá', 'Buenos Aires', 'París'];
  function low(x) { return x ? x.t.toLowerCase() : ''; }
  function pick3(good, all) { var a = shuffle(all.filter(function (f, k) { return f !== good && all.indexOf(f) === k; })).slice(0, 3); return shuffle(a.concat([good])); }
  function changes(T, k) {
    var x = T[k], p = T[k - 1], q = T[k + 1], lw = low(x), is2 = T.some(function (y) { return y.t === '¿'; });
    // 1. la personne du verbe
    if (x.c === 'verb') {
      var F = parad(x.t, p && p.t); 
      var conj = T.filter(function (y, j) { return y.c === 'verb' && !/(ar|er|ir|ír|ando|iendo|yendo|ado|ido)(me|te|se|nos|os|lo|la|los|las|le|les)?$/.test(low(y)); });
      if (F && conj.length === 1 && conj[0] === x && !T.some(function (y) { return /^(que|ojalá|hay|gusta|gustan|encanta|encantan|hace|usted|ustedes)$/.test(low(y)); })) {
        var idx = F.indexOf(lw), sj = -1, rf = -1, cop = F[0] === 'soy' || F[0] === 'estoy' || F[0] === 'era' || F[0] === 'fui', third = idx === 2 || idx === 5;
        T.forEach(function (y, j) { if (y.c === 'suj') sj = j; });
        if (/^(siento)$/.test(lw) || T.some(function (y) { return /(ar|er|ir|ándo|iéndo)(me|te|nos|os)$/.test(low(y)); })) return null;
        if (is2 && lw === 'vamos') return null;
        if (p && /^(me|te|se|nos|os)$/.test(low(p))) { if (low(p) !== REFL[idx]) return null; rf = k - 1; }
        else if (p && /^(lo|la|los|las|le|les)$/.test(low(p)) && p.c !== 'nom') { /* complément : ne change pas */ }
        if (F[0] === F[2] && (idx === 0 || idx === 2)) { idx = sj >= 0 ? (low(T[sj]) === 'yo' ? 0 : 2) : /^\s*(j'|j’|je\b)/i.test(T.fr || '') ? 0 : 2; third = idx === 2; }
        if (third && sj < 0) return null;                                                  // sujet = un nom : la personne ne peut pas changer
        if (T.some(function (y) { return /^(conmigo|contigo|mí|ti|nuestro|nuestra|nuestros|nuestras|vuestro|vuestra|vuestros|vuestras|mío|tuyo)$/.test(low(y)); })) return null;
        if (T.filter(function (y) { return y.c === 'suj'; }).length > 1) return null;
        if (F[0] === 'fui' && q && /^(a|al)$/.test(low(q))) cop = false;
        var after = T.slice(k + 1), agree = /^llam/.test(lw) && !is2 || cop && after.some(function (y) { return y.c === 'adj' || y.c === 'nom'; }) || after.some(function (y) { return /^(solo|sola|juntos|juntas)$/.test(low(y)); });
        var poss = []; T.forEach(function (y, j) { if (/^(mi|mis|tu|tus|su|sus)$/.test(low(y))) poss.push(j); });
        if (poss.length && POSS.indexOf(low(T[poss[0]]).replace(/s$/, '')) !== (idx > 2 ? -9 : idx)) return null;
        var voc = is2 && T.some(function (y, j) { return y.t === ',' && T[j + 1] && T[j + 1].c !== 'verb'; });
        var opts = [];
        F.forEach(function (f, n) {
          if (n === idx || f === lw) return;
          if ((agree || poss.length || voc) && (n > 2) !== (idx > 2)) return;
          if (is2 && (idx === 1 || idx === 4) && (n === 0 || n === 3)) return;            // on ne se pose pas la question à soi-même
          var st = {}; st[k] = f;
          if (rf >= 0) st[rf] = REFL[n];
          if (sj >= 0) st[sj] = ['yo', 'tú', 'ella', 'nosotros', 'vosotros', 'ellos'][n];
          poss.forEach(function (j) { st[j] = POSS[n] + (/s$/.test(low(T[j])) ? 's' : ''); });
          var r = rf >= 0 ? REFL[n] + ' ' : '';
          opts.push({ lab: PNOM[n], set: st, ask: 'Quelle forme va avec « ' + PNOM[n] + ' » ?', good: f, forms: pick3(f, F), sens: PSENS[n],
            why: PNOM[n] + ' → ' + r + f + (rf >= 0 ? ' (le pronom change aussi : ' + REFL[idx] + ' → ' + REFL[n] + ')' : ''),
            no: function (w) { var a = []; F.forEach(function (g, m) { if (g === w) a.push(PNOM[m]); }); return 'c\'est la forme de ' + a.join(' ou '); } });
        });
        return opts.length ? { titre: 'Changer la personne : la même phrase avec…', opts: opts } : null;
      }
      // 1 bis. l'infinitif à la fin (me gusta bailar., quiero bailar.)
      if (/^(bailar|cantar|nadar|leer|cocinar|dibujar|viajar|dormir|jugar|correr|escribir|estudiar|descansar)$/.test(lw) && p && /^(gusta|encanta|quiero|quieres|quiere|puedo|puedes|prefiero|prefieres)$/.test(low(p)) && q && /^[.!?]$/.test(q.t))
        return { titre: 'Changer l\'activité :', opts: INFS.filter(function (w) { return w !== lw; }).map(function (w) { var st = {}; st[k] = w; return { lab: w, set: st }; }) };
      return null;
    }
    var me = T.some(function (y) { return /^(yo|me|mi|mis|tengo|tienes|soy|eres|vivo|vives|estoy|estás|quiero|quieres|nos|te|tú)$/.test(low(y)); });
    // 2. un nombre : l'âge ou l'heure
    if (x.c === 'num' || NUM[lw]) {
      if (q && /^años?$/.test(low(q)) && /^(tengo|tienes|tiene)$/.test(low(p)) && AGES.indexOf(lw) >= 0) return { titre: 'Changer l\'âge :', opts: AGES.filter(function (w) { return w !== lw; }).map(function (w) { var st = {}; st[k] = w; return { lab: w, set: st }; }) };
      var MAT = T.some(function (y) { return /^(levant|despiert|despert|duch|desayun|empiez|empez)/.test(low(y)); }), SOIR = T.some(function (y) { return /^(acuest|acost|cen)/.test(low(y)); });
      var HR = MAT ? ['seis', 'siete', 'ocho', 'nueve', 'diez'] : SOIR ? ['ocho', 'nueve', 'diez', 'once', 'doce'] : HRS.slice(0, 7);
      if (p && low(p) === 'las' && HRS.indexOf(lw) >= 0 && (!q || /^(pun|lien|adv|prep)$/.test(q.c)) && me) return { titre: 'Changer l\'heure :', opts: HR.filter(function (w) { return w !== lw; }).map(function (w) { var st = {}; st[k] = w; return { lab: w, set: st }; }) };
      return null;
    }
    // 3. une ville, si on parle de soi
    if (CITY.indexOf(x.t) >= 0 || (/^(Lyon|Marsella|Toulouse|Besançon)$/.test(x.t))) {
      if (p && (low(p) === 'en' || low(p) === 'de') && T.some(function (y) { return /^(vivo|vives|soy|eres|vivimos)$/.test(low(y)); })) return { titre: 'Changer la ville :', opts: CITY.filter(function (w) { return w !== x.t; }).map(function (w) { var st = {}; st[k] = w; return { lab: w, set: st }; }) };
      return null;
    }
    // 4. un nom du même thème : l'élève choisit ensuite le bon déterminant
    if (x.c === 'nom' && p && p.c === 'det' && me && !(q && /^(adj|prep)$/.test(q.c)) && !(T[k - 2] && T[k - 2].c === 'nom')) {
      var d = low(p), ind = /^(un|una)$/.test(d), pl = /^(los|las|mis|tus|sus)$/.test(d);
      var D3 = /^(el|la)$/.test(d) ? ['el', 'la'] : ind ? ['un', 'una'] : /^(los|las)$/.test(d) ? ['los', 'las'] : null, pos = /^(mi|tu|su)$/.test(d);
      if (!D3 && !pos) return null;
      for (var n = 0; n < TH.length; n++) {
        var h = TH[n], M = h.m.split(' '), Fm = h.f.split(' ');
        if (h.un === 1 && !ind) continue; if (h.un === 0 && (ind || pl)) continue; if (h.un === 3 && !pl) continue; if (h.un === 2 && pl) continue;
        if (pos && h.n !== 'la famille' && h.un !== 2) continue;
        if (M.indexOf(lw) < 0 && Fm.indexOf(lw) < 0) continue;
        var av = T[k - 2];
        if (h.n !== 'la famille' && !(av && (av.c === 'verb' || h.n === 'les animaux' && low(av) === 'con'))) return null;
        if (T.some(function (y) { return y.c === 'adj' || y.c === 'nom' && y !== x && /^(inventor|chilen|canadiens|alumn)/.test(low(y)); })) { if (M.indexOf(lw) >= 0 && Fm.indexOf(lw) < 0) Fm = []; else M = []; }
        var dit = {}; T.forEach(function (y) { dit[low(y)] = 1; });
        M = M.filter(function (w) { return !dit[w + 's']; }); Fm = Fm.filter(function (w) { return !dit[w + 's']; });
        return { titre: 'Changer le mot (' + h.n + ') :', opts: shuffle(M.concat(Fm).filter(function (w) { return w !== lw; })).slice(0, 7).map(function (w) {
          var fem = Fm.indexOf(w) >= 0, st = {}; st[k] = w; if (pos) return { lab: w, set: st };
          var good = D3[fem ? 1 : 0]; st[k - 1] = good;
          return { lab: w, set: st, forms: D3.slice(), good: good, ask: 'Quel déterminant va avec « ' + w + ' » ?', why: good + ' ' + w + ' : ' + w + ' est ' + (fem ? 'féminin' : 'masculin') + (pl ? ' pluriel' : ''), no: function () { return '« ' + w + ' » est ' + (fem ? 'féminin' : 'masculin'); } };
        }) };
      }
      return null;
    }
    // 5. un adjectif du même thème, à la même forme
    if (x.c === 'adj' && me && /(o|a|os|as)$/.test(lw)) {
      var en = lw.match(/(os|as|o|a)$/)[1], ra = lw.slice(0, -en.length);
      for (var z = 0; z < ADJT.length; z++) { var L = ADJT[z].l.split(' ').filter(function (w) { return w !== 'trabajador'; }); if (L.indexOf(ra) < 0) continue;
        return { titre: 'Changer l\'adjectif (' + ADJT[z].n + ') :', opts: L.filter(function (w) { return w !== ra; }).map(function (w) { var g = w + en, st = {}; st[k] = g; return { lab: w + 'o / ' + w + 'a', set: st, good: g, forms: shuffle([w + 'o', w + 'a', w + 'os', w + 'as']), ask: 'Quelle forme va dans cette phrase ?', why: g + ' : même genre et même nombre que « ' + x.t + ' »', no: function () { return 'regarde la terminaison de « ' + x.t + ' »'; } }; }) }; }
    }
    return null;
  }
  function buildS(D, o, STEMS, KI) {
    // seulement de vraies phrases : au moins 3 mots, un verbe, pas d'amorce (…), pas de terme de grammaire
    var S = [];
    (D.gram && D.gram.cards || []).forEach(function (c) {
      var es = String(c[1] || ''), n = (es.match(/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/g) || []).length;
      var full = /^[¿¡]?[A-ZÁÉÍÓÚÑ]/.test(es.trim()) && /[.?!]$/.test(es.trim());
      if (n > 13 || /[=→\/+()…]|\.\.\./.test(es) || /[=→+]/.test(String(c[0] || '')) || /\b(gerundio|verbo|infinitivo|condicional|subjuntivo|participio|presente|imperfecto)\b/i.test(es)) return;
      // carte « verbe seul » (quiero, sueño con…) : seulement si on sait découper le verbe (radical + terminaison)
      var short = n < (full ? 2 : 3) || !(/^[¿¡]?[A-ZÁÉÍÓÚÑ]/.test(es.trim()) || /[.?!]$/.test(es.trim()));
      if (short) { var w0 = (es.match(/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/g) || []); if (n > 2 || !w0.length || !splitVerb(w0[0], STEMS, '') || (n === 2 && !PREP[w0[1].toLowerCase()])) return; }
      if ((es.match(/,/g) || []).length > 2) return;   // conjugaison en liste
      var T = tag(tokens(es), STEMS);
      if (short) T[0].c = 'verb';
      if (!T.some(function (x) { return x.c === 'verb'; })) return;
      T.forEach(function (x) { x.key = isKey(x, KI); });
      if (!T.some(function (x) { return x.key; })) T.forEach(function (x) { if (x.c === 'verb' && !T._k) { x.key = true; T._k = 1; } });
      // le verbe à décomposer : le verbe ⭐ s'il se découpe sans risque, sinon le premier verbe qui se découpe
      var vs = T.map(function (x, k) { return x.c === 'verb' ? { k: k, sp: splitVerb(x.t, STEMS, T[k - 1] && T[k - 1].t) } : null; }).filter(function (v) { return v && v.sp; });
      var pickV = vs.filter(function (v) { return T[v.k].key; })[0] || vs[0];
      if (pickV) T[pickV.k].sp = pickV.sp;
      // impératif avec tú (« Sigue todo recto. » / « Continue tout droit. ») : même forme que él au présent
      var f0 = T.filter(function (x) { return x.c !== 'pun'; })[0];
      if (f0 && f0.sp && f0.sp.tense === 'présent' && /^(a|e)$/.test(f0.sp.end) && !/^\s*(je|j'|tu|il|elle|on|nous|vous|ils|elles|qu|est-ce|où|quand|comment|pourquoi|combien)\b/i.test(c[0]) && /^[A-ZÀ-Ý]/.test(String(c[0]).trim()) && !/\?/.test(es)) f0.sp.imper = true;
      T.fr = c[0]; S.push({ fr: c[0], es: es, T: T });
    });
    // gustar : on ajoute une version avec « a mí / a ti » (pour insister), pour apprendre à les reconnaître et à les choisir
    var addG = {};
    S.slice().forEach(function (x) {
      var j = 0; while (x.T[j] && x.T[j].c === 'pun') j++;
      var p = x.T[j]; if (!p || p.c !== 'coi' || x.T.some(function (y) { return y.c === 'ton'; })) return;
      var lw = p.t.toLowerCase(), ton = lw === 'me' ? 'mí' : lw === 'te' ? 'ti' : ''; if (!ton || addG[lw]) return;
      var es = x.es.replace(new RegExp('^([¿¡]?)' + p.t), function (m0, q) { return q + 'A ' + ton + ' ' + lw; });
      if (es === x.es) return;
      var fr = (lw === 'me' ? 'Moi, ' : 'Toi, ') + x.fr.charAt(0).toLowerCase() + x.fr.slice(1);
      var T = tag(tokens(es), STEMS); T.forEach(function (y) { y.key = isKey(y, KI); });
      var vs = T.map(function (y, k) { return y.c === 'verb' ? { k: k, sp: splitVerb(y.t, STEMS, T[k - 1] && T[k - 1].t) } : null; }).filter(function (v) { return v && v.sp; });
      if (vs[0]) T[vs[0].k].sp = vs[0].sp;
      T.fr = fr; S.splice(S.indexOf(x) + 1, 0, { fr: fr, es: es, T: T }); addG[lw] = 1;
    });
    // phrases en plus (frases-extra.json) : une par notion de l'Etapa, puis une qui mélange les notions
    if (o.extra && o.extra.length && o.notions && o.notions.length) {
      var NO = o.notions, have = {}, add = [], MAXX = NO.length > 1 ? Math.min(4, NO.length + 1) : 2;
      S.forEach(function (x) { have[x.es.toLowerCase()] = 1; });
      function inN(e) { return e[2].length && e[2].every(function (id) { return NO.indexOf(id) >= 0; }); }
      function okE(e) { return !have[String(e[0]).toLowerCase()] && add.indexOf(e) < 0; }
      NO.forEach(function (id) { if (add.length >= MAXX - (NO.length > 1 ? 1 : 0)) return; var e = o.extra.filter(function (e) { return okE(e) && e[2].length === 1 && e[2][0] === id; })[0] || o.extra.filter(function (e) { return okE(e) && e[2].indexOf(id) >= 0 && inN(e); })[0]; if (e) add.push(e); });
      if (NO.length > 1) { var mx = o.extra.filter(function (e) { return okE(e) && e[2].length > 1 && inN(e); })[0]; if (mx) add.push(mx); }
      if (NO.length === 1 && add.length < MAXX) { var e2 = o.extra.filter(function (e) { return okE(e) && inN(e); })[0]; if (e2) add.push(e2); }
      add.slice(0, MAXX).forEach(function (e) {
        var es = String(e[0]), T = tag(tokens(es), STEMS); if (!T.some(function (x) { return x.c === 'verb'; })) return;
        T.forEach(function (x) { x.key = isKey(x, KI); });
        var vs = T.map(function (x, k) { return x.c === 'verb' ? { k: k, sp: splitVerb(x.t, STEMS, T[k - 1] && T[k - 1].t) } : null; }).filter(function (v) { return v && v.sp; });
        var pickV = vs.filter(function (v) { return T[v.k].key; })[0] || vs[0]; if (pickV) T[pickV.k].sp = pickV.sp;
        if (!T.some(function (x) { return x.key; })) T.forEach(function (x) { if (x.c === 'verb' && !T._k) { x.key = true; T._k = 1; } });
        var f0 = T.filter(function (x) { return x.c !== 'pun'; })[0];
        if (f0 && f0.sp && /^¡/.test(es) && f0.sp.tense === 'présent') f0.sp.imper = true;
        T.fr = e[1]; S.push({ fr: e[1], es: es, T: T, extra: 1 });
      });
    }
    // seulement les phrases vérifiées une par une (classe/constructor-verif.js) : catégories et découpage du verbe garantis
    var V = window.SV_KVERIF;
    if (!V) return [];
    return S.filter(function (x) {
      var v = V[String(x.es).trim()]; if (!v || !v.c || v.c.length !== x.T.length) return false;
      x.T.forEach(function (t, k) {
        t.c = v.c[k];
        if (t.c !== 'verb') delete t.sp;
        else if (t.sp) { var key = k + '|' + t.sp.rad + '+' + t.sp.end + ' ' + t.sp.tense; if (key !== v.sp) delete t.sp; else t.sp.imper = !!v.imp; }
      });
      return true;
    });
  }
  function mount(root, o) {
    o = o || {};
    known = o.known || null;
    var D = o.D || {}, say = o.say || function () {}, store = o.store || { get: function () { return null; }, set: function () {} };
    if (!document.getElementById('svk-css')) { var st = document.createElement('style'); st.id = 'svk-css'; st.textContent = CSS; document.head.appendChild(st); }
    var STEMS = stemsFrom(D), KI = keyInfo(D);
    var S = buildS(D, o, STEMS, KI);
    if (S.length < 1) return false;
    var GL = null; fetch(SRC_DIR + 'glossaire.json').then(function (r) { return r.json(); }).then(function (g) { GL = g; }).catch(function () { GL = {}; });
    var i = 0, step = 0, built = [], pool = [], ends = [], U = [], stars = +(store.get('svk-stars') || 0), done = {};
    try { done = JSON.parse(store.get('svk-done') || '{}') || {}; } catch (e) { done = {}; }

    root.classList.add('svk');
    var legend = '<div class="svk-leg">' + ORDER.filter(function (k) { return S.some(function (s) { return s.T.some(function (x) { return x.c === k; }); }); }).map(function (k) { return '<span style="--c:' + CAT[k].c + '">' + (o.icons && k !== 'pun' ? catImg(o, k) : '<i></i>') + CAT[k].fr + '</span>'; }).join('') + '<span>⭐ = la grammaire exigée</span></div>';

    var PERS = ['yo', 'tú', 'él / ella / usted', 'nosotros', 'vosotros', 'ellos / ellas / ustedes'];
    function endInfo(sp, e) {
      if (sp.tense === 'gérondif') return e === 'ando' ? '-ando : gérondif des verbes en -ar' : e === 'iendo' ? '-iendo : gérondif des verbes en -er et -ir' : '-' + e + ' : participe passé, pas le gérondif';
      if (sp.tense === 'participe passé') return e === 'ado' ? '-ado : participe passé des verbes en -ar' : e === 'ido' ? '-ido : participe passé des verbes en -er et -ir' : '-' + e + ' : gérondif, pas le participe passé';
      if (sp.imper) return e === sp.end ? '-' + e + ' : impératif avec tú (c\'est la forme de él au présent)' : '-' + e + ' : ce n\'est pas la terminaison de l\'impératif avec tú (forme de él au présent : -' + sp.end + ')';
      if (GUST.test(noAcc(sp.rad))) return e === 'a' ? '-a : une seule chose aimée (singulier)' : '-an : plusieurs choses aimées (pluriel)';
      var L = sp.cls === 'inf' ? INFT[sp.tense] : TENSES[sp.tense][sp.cls], who = [];
      L.forEach(function (x, k) { if (x === e && who.indexOf(PERS[k]) < 0) who.push(PERS[k]); });
      return '-' + e + ' : ' + (who.length ? who.join(' ou ') : 'une autre personne') + ' (' + sp.tense + ')';
    }
    function msg(cls, h) { var m = root.querySelector('.svk-msg'); if (!m) return; m.className = 'svk-msg on ' + cls; m.innerHTML = h; }
    function head() {
      var labs = ['1. Construye', '2. Comprende'].concat(canInvent(S[i].T) ? ['3. Inventa'] : []);
      return '<div class="svk-top"><div class="svk-steps">' + labs.map(function (l, k) { return '<span class="' + (k === step ? 'on' : '') + '">' + l + '</span>'; }).join('') + '</div>' +
        '<div class="svk-nav"><button type="button" data-k="prev"' + (i ? '' : ' disabled') + '>◀</button>Frase ' + (i + 1) + ' / ' + S.length + (done[i] ? ' ✅' : '') + '<button type="button" data-k="next"' + (i < S.length - 1 ? '' : ' disabled') + '>▶</button><span class="svk-stars">⭐ ' + stars + '</span></div></div>' +
        '<div class="svk-fr"><img src="' + FLAG_FR + '" alt="FR">' + (step === 2 ? '<b>Modèle :</b> ' : '') + esc(S[i].fr) + '</div>';
    }
    function go(n) { i = n; step = 0; startBuild(); render(); }
    function bindNav() {
      var p = root.querySelector('[data-k="prev"]'), n = root.querySelector('[data-k="next"]');
      if (p) p.onclick = function () { if (i > 0) go(i - 1); };
      if (n) n.onclick = function () { if (i < S.length - 1) go(i + 1); };
    }
    function explain(x) {
      var C = CAT[x.c] || CAT.nom, tr = GL ? (GL[x.t.toLowerCase()] || GL[noAcc(x.t)] || '') : '';
      say(x.t, 'es');
      var v = x.sp && x.sp.dip ? ' <br>🧩 ' + esc(radInfo(x.sp.dip, x.sp.dip.ok)) : '';
      v += x.sp ? ' <br>🧩 <b style="color:' + C.c + '">' + esc(x.sp.rad) + '</b> = le radical (il ne change pas) + <b style="color:#b71c1c">' + esc(x.sp.end) + '</b> = la terminaison → ' + esc(endInfo(x.sp, x.sp.end)) + '.' : '';
      msg('info', '<b style="color:' + C.c + '">' + esc(x.t) + '</b>' + (tr ? ' (' + esc(tr) + ')' : '') + ' → <b>' + C.fr + '</b>. ' + C.ex + v + (x.key ? ' <b>⭐ C\'est la grammaire exigée de l\'Etapa.</b>' : ''));
    }
    // un bloc « verbe » découpé : radical | terminaison
    function verbHTML(x, extra) {
      var C = CAT.verb;
      return '<span class="svk-b verb' + (x.key ? ' key' : '') + (extra || '') + '" style="--c:' + C.c + '"><span class="p">' + (o.icons ? catImg(o, 'verb') : '') + esc(x.sp.rad) + '<span class="svk-end">' + esc(x.sp.end) + '</span></span><span class="l">verbe : radical + terminaison</span></span>';
    }

    function render() {
      var s = S[i], h = head();
      if (step === 0) {
        while (U[built.length] && U[built.length].given) built.push(-1);   // pièce donnée (radical régulier)
        var next = built.length, nu = U[next];
        h += '<div style="font-size:13.5px;color:#555">Les mots sont dans le désordre. Remplis le moule dans l\'ordre : chaque case montre la nature du mot qu\'il faut. Quand une case est encadrée en <b style="color:#b71c1c">rouge</b>, choisis la bonne forme dans la boîte rouge. Attention aux intrus !</div>' +
          '<div class="svk-row">' + U.map(function (u, k) {
            var C = CAT[u.c] || CAT.nom, col = u.opts ? '#b71c1c' : C.c;
            if (k < built.length) {
              if (u.kind) return '<span class="svk-b ' + u.c + (u.kind === 'end' ? ' endp' : '') + ' pop' + (u.given ? ' given' : '') + '" style="--c:' + (u.kind === 'end' ? '#b71c1c' : C.c) + '"><span class="p">' + (u.kind === 'end' ? '' : catImg(o, u.c)) + (u.html || esc(u.t)) + '</span><span class="l">' + esc(u.lab) + '</span></span>';
              return blockHTML(u, o, ' pop');
            }
            if (u.given) return '<span class="svk-slot" style="--c:' + C.c + '"><span class="h">' + esc(u.lab) + '</span></span>';
            return '<span class="svk-slot' + (k === next ? ' next' : '') + '" style="--c:' + col + '"><span class="h">' + (u.c === 'pun' ? 'ponct.' : (u.kind ? '' : catImg(o, u.c)) + esc(u.lab || C.fr)) + (u.key ? ' ⭐' : '') + '</span></span>';
          }).join('') + '</div>' +
          (nu && nu.opts ? '<div class="svk-tray svk-ends"><div style="font-size:13px;font-weight:700;color:#b71c1c">' + esc(nu.ask) + '</div><div class="svk-row">' + nu.optsShuf.map(function (e, k) { return '<span class="svk-b endc" data-e="' + k + '" style="--c:#b71c1c"><span class="p">' + e.html + '</span><span class="l">' + esc(nu.lab) + '</span></span>'; }).join('') + '</div></div>' : '') +
          '<div class="svk-tray"><div class="svk-row">' + pool.map(function (x, k) { return blockHTML({ t: x.t, c: x.c }, o, x.used ? ' used' : '').replace('class="svk-b', 'data-i="' + k + '" class="svk-b'); }).join('') + '</div></div>' +
          '<div class="svk-act"><button type="button" data-a="undo">↩️ Enlever la dernière pièce</button><button type="button" data-a="help">💡 Aide</button></div><div class="svk-msg"></div>';
        root.innerHTML = h; bindNav();
        Array.prototype.forEach.call(root.querySelectorAll('.svk-tray .svk-b[data-i]'), function (b) { b.onclick = function () { place(+b.dataset.i, b); }; });
        Array.prototype.forEach.call(root.querySelectorAll('.svk-ends .svk-b'), function (b) { b.onclick = function () { placeChoice(+b.dataset.e, b); }; });
        root.querySelector('[data-a="undo"]').onclick = function () {
          while (built.length && built[built.length - 1] === -1) built.pop();
          if (!built.length) { render(); return; }
          var k = built.pop(); if (k >= 0 && pool[k]) pool[k].used = false;
          render();
        };
        root.querySelector('[data-a="help"]').onclick = function () {
          var u = U[built.length]; if (!u) return;
          if (u.opts) { msg('info', u.help); return; }
          var C = CAT[u.c]; msg('info', 'Il faut maintenant ' + un(C) + ' <b style="color:' + C.c + '">' + C.fr + '</b>. ' + C.ex);
        };
        return;
      }
      if (step === 1) {
        h += '<div style="font-size:13.5px;color:#555">Touche chaque pièce : tu l\'entends, tu vois sa nature et à quoi elle sert. Les pièces ⭐ sont la grammaire exigée.</div>' +
          '<div class="svk-row">' + s.T.map(function (x, k) { return (x.sp ? verbHTML(x) : blockHTML(x, o)).replace('class="svk-b', 'data-i="' + k + '" class="svk-b'); }).join('') + '</div>' +
          '<div class="svk-act"><button type="button" data-a="listen">🔊 Écouter la phrase</button>' + (canInvent(s.T) ? '<button type="button" class="pri" data-a="inv">✏️ 3. Inventa : une autre phrase avec ce modèle</button>' : '') + (i < S.length - 1 ? '<button type="button" data-a="nx">Frase siguiente ▶</button>' : '') + '<button type="button" data-a="again">🔁 Reconstruire</button></div><div class="svk-msg"></div>' + legend;
        root.innerHTML = h; bindNav();
        Array.prototype.forEach.call(root.querySelectorAll('.svk-row .svk-b'), function (b) { b.onclick = function () { explain(s.T[+b.dataset.i]); }; });
        root.querySelector('[data-a="listen"]').onclick = function () { say(s.es, 'es'); };
        if (root.querySelector('[data-a="inv"]')) root.querySelector('[data-a="inv"]').onclick = function () { step = 2; startInventa(); render(); };
        root.querySelector('[data-a="again"]').onclick = function () { go(i); };
        if (root.querySelector('[data-a="nx"]')) root.querySelector('[data-a="nx"]').onclick = function () { go(i + 1); };
        var kv = s.T.filter(function (x) { return x.sp; })[0];
        if (kv) msg('info', '🧩 Le verbe <b>' + esc(kv.t) + '</b> = <b>' + esc(kv.sp.rad) + '</b> (radical) + <b>' + esc(kv.sp.end) + '</b> (terminaison) → ' + esc(endInfo(kv.sp, kv.sp.end)) + '.');
        return;
      }
      if (step === 2) { renderInventa(h); return; }
    }
    var COI = { me: 'à moi (yo)', te: 'à toi (tú)', le: 'à lui, à elle, à vous (él, ella, usted)', nos: 'à nous (nosotros)', os: 'à vous (vosotros)', les: 'à eux, à elles, à vous (ellos, ellas, ustedes)' };
    var TON = { 'mí': 'moi', ti: 'toi', 'él': 'lui', ella: 'elle', usted: 'vous (politesse)', nosotros: 'nous', nosotras: 'nous', vosotros: 'vous', vosotras: 'vous', ellos: 'eux', ellas: 'elles', ustedes: 'vous (pluriel)' };
    var capIf = function (ref, w) { return ref && ref.charAt(0) !== ref.charAt(0).toLowerCase() ? w.charAt(0).toUpperCase() + w.slice(1) : w; };
    function radHTML(r, dp) { var i = dp.p, seg = r.length - dp.st.length + dp.from.length; return esc(r.slice(0, i)) + '<b class="svk-dv">' + esc(r.slice(i, i + seg)) + '</b>' + esc(r.slice(i + seg)); }
    function radInfo(dp, r) {
      var want = dp.ok.toLowerCase(), rl = r.toLowerCase();
      if (rl === want) return dp.diph ? 'Oui : ' + dp.inf + ' est un verbe à diphtongue (' + dp.from + ' → ' + dp.to + ') avec yo, tú, él, ellos.' : 'Oui : avec nosotros et vosotros, pas de diphtongue (' + dp.inf + ' → ' + dp.st + '-).';
      if (rl === dp.st) return 'Pas ici : ' + dp.inf + ' diphtongue (' + dp.from + ' → ' + dp.to + ') avec yo, tú, él / ella / usted et ellos. Seuls nosotros et vosotros gardent ' + dp.st + '-.';
      if (rl === dp.dst) return 'Pas ici : avec nosotros et vosotros, le radical ne change pas : ' + dp.st + '-.';
      return 'Ce n\'est pas la bonne diphtongue : pour ' + dp.inf + ', ' + dp.from + ' devient ' + dp.to + ' (et pas autre chose).';
    }
    function startBuild() {
      var s = S[i]; built = []; U = [];
      s.T.forEach(function (x, ti) {
        var lw = x.t.toLowerCase();
        if (x.sp) {
          var sp = x.sp, dp = sp.dip;
          if (dp) U.push({ t: sp.rad, c: 'verb', kind: 'rad', key: x.key, lab: 'radical', ask: '🧩 Quel radical pour ce verbe ? (' + dp.inf + ')', help: 'Regarde qui fait l\'action. ' + dp.inf + ' : ' + dp.from + ' → ' + dp.to + ' avec yo, tú, él, ellos ; pas de changement avec nosotros et vosotros.', html: radHTML(sp.rad.toLowerCase(), dp),
            opts: dp.radOpts.map(function (r) { return { v: capIf(sp.rad, r), html: radHTML(capIf(sp.rad, r), dp) }; }), info: function (v) { return radInfo(dp, v); } });
          else U.push({ t: sp.rad, c: 'verb', kind: 'rad', given: true, key: x.key, lab: 'radical' });
          U.push({ t: sp.end, c: 'verb', kind: 'end', key: x.key, lab: 'terminaison', ask: '🧩 ' + sp.rad + '… : choisis la terminaison', help: 'Qui fait l\'action ? Cherche le sujet dans la phrase en français : « ' + esc(s.fr) + ' ». La terminaison change selon la personne.', html: esc(sp.end),
            opts: sp.opts.map(function (e) { return { v: e, html: '-' + esc(e) }; }), info: function (v) { return endInfo(sp, v); } });
        } else if (x.c === 'coi') {
          U.push({ t: x.t, c: 'coi', kind: 'coi', key: x.key, lab: 'pronom complément', ask: '🧩 À qui ça plaît ? Choisis le pronom', help: CAT.coi.ex + ' Relis : « ' + esc(s.fr) + ' ».', html: esc(x.t),
            opts: ['me', 'te', 'le', 'nos', 'os', 'les'].map(function (w) { return { v: capIf(x.t, w), html: esc(capIf(x.t, w)) }; }), info: function (v) { var w = v.toLowerCase(); return '« ' + v + ' » = ' + COI[w] + (w === lw ? '.' : '. Relis : « ' + S[i].fr + ' ».'); } });
        } else if (x.c === 'ton') {
          U.push({ t: x.t, c: 'ton', kind: 'ton', key: x.key, lab: 'pronom tonique', ask: '🧩 a + … : choisis le pronom tonique', help: CAT.ton.ex, html: esc(x.t),
            opts: ['mí', 'ti', 'él', 'ella', 'nosotros', 'vosotros', 'ellos'].map(function (w) { return { v: w, html: esc(w) }; }), info: function (v) { return 'a ' + v + ' = à ' + (TON[v] || v) + (v === x.t ? '.' : '. Relis : « ' + S[i].fr + ' ».'); } });
        } else U.push({ t: x.t, c: x.c, key: x.key });
      });
      U.forEach(function (u) { if (u.opts) u.optsShuf = shuffle(u.opts); });
      pool = U.filter(function (u) { return !u.kind; }).map(function (x) { return { t: x.t, c: x.c, key: x.key, good: true }; });
      // intrus : 3 ou 4 pièces fausses (accord, ser/estar, préposition en double…)
      var traps = [], has = function (w) { w = w.toLowerCase(); return s.T.some(function (y) { return y.t.toLowerCase() === w; }) || traps.some(function (t) { return t.t.toLowerCase() === w; }); };
      var gust = s.T.some(function (x) { return x.c === 'coi'; }), ton = s.T.some(function (x) { return x.c === 'ton'; });
      if (gust) {
        // avec gustar : « a mí / a ti » sont des pièges quand la phrase n'en a pas (ils ne sont pas obligatoires), et yo / tú ne vont jamais avec gusta
        if (!ton && !has('mí')) traps.push({ t: 'mí', c: 'ton', good: false, why: 'Ici, la phrase n\'a pas de « a mí » : il n\'est pas obligatoire (me gusta suffit). On l\'ajoute seulement pour insister.' });
        if (!has('yo')) traps.push({ t: 'yo', c: 'suj', good: false, why: 'Avec gustar, jamais « yo » : on dit me gusta (à moi, ça plaît).' });
      }
      var cand = s.T.filter(function (x) { return !x.sp && x.key && !/^(coi|ton)$/.test(x.c); }).concat(s.T.filter(function (x) { return !x.sp && !x.key && /^(det|verb|adj|prep|int|nom|pos|pron)$/.test(x.c); }));
      for (var k = 0; k < cand.length && traps.length < 4; k++) {
        var v = variants(cand[k]).filter(function (w) { return !has(w); });
        if (v.length) traps.push({ t: v[0], c: SUJ[v[0].toLowerCase()] ? 'suj' : cand[k].c, key: cand[k].key, good: false, of: cand[k].t });
      }
      var preps = s.T.filter(function (x) { return x.c === 'prep'; });
      ['a', 'en', 'de', 'con', 'por', 'para'].forEach(function (pp) { if (traps.length < 4 && preps.length && !has(pp) && traps.filter(function (t) { return t.c === 'prep'; }).length < (traps.length < 2 ? 3 : 2)) traps.push({ t: pp, c: 'prep', good: false, of: preps[0].t }); });
      if (traps.length < 3 && !preps.length) ['de', 'en'].forEach(function (pp) { if (traps.length < 3 && !has(pp)) traps.push({ t: pp, c: 'prep', good: false, extra: true }); });
      pool = shuffle(pool.concat(traps));
    }
    function finished() {
      var s = S[i];
      if (!done[i]) { done[i] = 1; stars++; store.set('svk-stars', String(stars)); store.set('svk-done', JSON.stringify(done)); }
      step = 1; render(); setTimeout(function () { say(s.es, 'es'); }, 350);
      var kv = s.T.filter(function (x) { return x.sp; })[0];
      msg('ok', '🎉 ¡Muy bien! Tu as construit la phrase.' + (kv ? ' 🧩 <b>' + esc(kv.sp.rad) + '</b> + <b>' + esc(kv.sp.end) + '</b> → ' + esc(endInfo(kv.sp, kv.sp.end)) + '.' + (kv.sp.dip ? ' ' + esc(radInfo(kv.sp.dip, kv.sp.dip.ok)) : '') : '') + ' Touche les pièces pour comprendre la phrase.');
    }
    function shake(el) { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); }
    function placeChoice(k, el) {
      var u = U[built.length]; if (!u || !u.opts) return;
      var v = u.optsShuf[k].v;
      if (v.toLowerCase() !== u.t.toLowerCase()) { shake(el); msg('ko', '🪤 ' + esc(u.info(v))); return; }
      built.push(-2);
      var whole = u.kind === 'end' ? U[built.length - 2].t + u.t : u.t; say(whole, 'es');
      if (built.length >= U.length) { finished(); return; }
      render(); msg('ok', '✔ ' + esc(u.info(v)));
    }
    function place(k, el) {
      var s = S[i], want = U[built.length], p = pool[k];
      if (!want || p.used) return;
      if (want.opts) { shake(el); msg('ko', 'Choisis d\'abord dans la <b>boîte rouge</b> : ' + esc(want.ask.replace(/^🧩\s*/, '')) + '.'); return; }
      if (p.why) { shake(el); msg('ko', '🪤 Intrus ! ' + esc(p.why)); return; }
      if (p.c !== want.c) { shake(el); var C = CAT[want.c]; msg('ko', 'Pas ici : cette case attend ' + un(C) + ' <b style="color:' + C.c + '">' + C.fr + '</b>, et « ' + esc(p.t) + ' » est ' + un(CAT[p.c]) + ' <b style="color:' + CAT[p.c].c + '">' + CAT[p.c].fr + '</b>.'); return; }
      if (!p.good || p.t !== want.t) {
        shake(el);
        msg('ko', p.good ? 'C\'est bien ' + un(CAT[want.c]) + ' ' + CAT[want.c].fr + ', mais pas celui-là ici. Relis la phrase en français.' : p.extra ? '🪤 Intrus ! Ce mot n\'est pas dans la phrase. Relis : « ' + esc(s.fr) + ' ».' : '🪤 Intrus ! ' + hintFor(p.of || want.t, p.t, '« ' + esc(s.fr) + ' »'));
        return;
      }
      p.used = true; built.push(k); say(p.t, 'es');
      if (built.length >= U.length) { finished(); return; }
      render(); msg('ok', '✔ ' + esc(p.t));
    }

    /* ---------- 3. Inventa ----------
       But : redire le modèle en changeant UNE chose (la personne, un nombre, un mot du même thème).
       La fiche ne propose que des changements qui ont un sens dans CETTE phrase ; l'élève choisit la bonne forme. */
    var mine = [];
    function startInventa() { mine = S[i].T.map(function (x) { return { t: x.t, c: x.c, key: x.key }; }); mine.fr = S[i].fr; }
    function canInvent(T) { return T.some(function (x, k) { return !!changes(T, k); }); }
    function phrase(T) { return T.map(function (x) { return x.t; }).join(' ').replace(/\s+([?!.,;:…»)])/g, '$1').replace(/([¿¡«(])\s+/g, '$1'); }
    function capLike(w, model) { return model[0] !== model[0].toLowerCase() ? w.charAt(0).toUpperCase() + w.slice(1) : w; }
    function renderInventa(h) {
      var tx = phrase(mine), any = false;
      h += '<div style="font-size:13.5px;color:#555">🎯 <b>But :</b> dire autre chose avec le même modèle. Touche une pièce entourée : tu changes la personne, le nombre ou le mot, puis tu choisis la bonne forme.</div>' +
        '<div class="svk-row">' + mine.map(function (x, k) { var ok = !!changes(mine, k); any = any || ok; return blockHTML(x, o, ok ? ' svk-can' : ' svk-fix').replace('class="svk-b', 'data-i="' + k + '" class="svk-b'); }).join('') + '</div><div class="svk-pickw"></div>' +
        '<div class="svk-act"><button type="button" data-a="listen">🔊 Écouter ma phrase</button>' + (o.toBrouillon ? '<button type="button" class="pri" data-a="copy">➕ Mettre ma phrase dans mon brouillon</button>' : '') + '<button type="button" data-a="reset">↩️ Revenir au modèle</button>' + (i < S.length - 1 ? '<button type="button" data-a="nx">Frase siguiente ▶</button>' : '') + '</div><div class="svk-msg"></div>';
      root.innerHTML = h; bindNav();
      Array.prototype.forEach.call(root.querySelectorAll('.svk-row .svk-b'), function (b) { b.onclick = function () { pick(+b.dataset.i); }; });
      root.querySelector('[data-a="listen"]').onclick = function () { say(tx, 'es'); };
      root.querySelector('[data-a="reset"]').onclick = function () { startInventa(); render(); };
      if (root.querySelector('[data-a="nx"]')) root.querySelector('[data-a="nx"]').onclick = function () { go(i + 1); };
      if (root.querySelector('[data-a="copy"]')) root.querySelector('[data-a="copy"]').onclick = function () { if (o.toBrouillon(tx)) msg('ok', '✔ Ta phrase est dans ton brouillon (Tarea en casa), juste en dessous. Tu peux la modifier.'); };
    }
    function pick(k) {
      var x = mine[k], ch = changes(mine, k), box = root.querySelector('.svk-pickw'); box.innerHTML = '';
      if (!ch) { explain(S[i].T[k] && S[i].T[k].t === x.t ? S[i].T[k] : x); return; }
      var C = CAT[x.c];
      ask(box, C.c, ch.titre, ch.opts.map(function (p) { return p.lab; }), function (n) {
        var p = ch.opts[n];
        if (!p.forms) { apply(p, ''); return; }
        // deuxième temps : l'élève choisit la bonne forme
        ask(box, '#b71c1c', p.ask, p.forms, function (m, b) {
          if (p.forms[m] === p.good) { apply(p, '✔ ' + p.why); return; }
          b.disabled = true; b.style.opacity = '.4'; msg('ko', '❌ ' + esc(p.forms[m]) + ' : ' + esc(p.no ? p.no(p.forms[m]) : 'ce n\'est pas la bonne forme') + '. Essaie encore !');
        });
      });
    }
    function ask(box, col, titre, labs, cb) {
      box.innerHTML = '<div class="svk-pick" style="--c:' + col + '"><b style="color:' + col + ';width:100%">' + titre + '</b>' + labs.map(function (l, n) { return '<button type="button" data-n="' + n + '">' + esc(l) + '</button>'; }).join('') + '</div>';
      Array.prototype.forEach.call(box.querySelectorAll('button'), function (b) { b.onclick = function () { cb(+b.dataset.n, b); }; });
    }
    function apply(p, why) {
      Object.keys(p.set).forEach(function (k) { mine[k] = { t: capLike(p.set[k], mine[k].t), c: mine[k].c, key: mine[k].key }; });
      if (p.sens) mine.fr = p.lab === 'yo' ? 'Je' : '';
      var tx = phrase(mine); say(tx, 'es'); render();
      msg('ok', (why ? esc(why) + '<br>' : '✔ ') + '« <b>' + esc(tx) + '</b> » ' + (p.sens ? '→ ' + esc(p.sens) : ''));
    }
    root._svk = { n: S.length, T: function (k) { return S[k].T; }, inventa: function (k) { i = k; step = 2; startInventa(); render(); } };
    startBuild(); render();
    return true;
  }

  window.SV_CONSTRUCTOR = { mount: mount, buildS: function (D, o) { D = D || {}; return buildS(D, o || {}, stemsFrom(D), keyInfo(D)); }, changes: changes, paradigme: parad, extraFor: extraFor, seqKey: seqKey, tag: function (es) { return tag(tokens(es), []); }, tagD: function (es, D) { return tag(tokens(es), stemsFrom(D)); }, split: function (w, D, prev) { if (D) stemsFrom(D); return splitVerb(w, [], prev); }, CAT: CAT, FLAG_FR: FLAG_FR, _setXB: function (j) { XB = j; } };
})();
