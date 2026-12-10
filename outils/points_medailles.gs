/* =====================================================================
   Médailles des séances → points dans le tableau Notas 2026-2027
   1re place (oro) : « x » = 1 point ; 2e (plata) et 3e (bronce) : « y » = ½ point.
   La case est celle de la séquence et de l'étapa de la fiche (colonne « Activité » pour les étapas
   d'évaluation 5 et 8, dont la case contient la note). Ajouté au script « Fiches interactives ».
   Dans doPost, à côté de la ligne « rt_ » :
     if (String(b.a || '').indexOf('pt_') === 0) return points_(b, lock);
   ===================================================================== */
const NOTAS_ID = 'ID_DU_TABLEUR_NOTAS'; // identifiant réel uniquement dans le script Google
const NOTAS_ONGLET = { '5AF': '5AF', '5C': '5C', '5D': '5D', '4A': '4A', '4B': '4B', '4C': '4C', '1BC': '1D', 'TAB': 'TAB', 'Bachelor': 'Bach-26-27' };
function ptNorm_(s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z]/g, ''); }
// « Mandy B. » contre « BLAIN Mandy » (NOM en majuscules, puis prénom)
function ptMeme_(court, complet) {
  const c = String(court || '').trim().split(/\s+/), avecIni = c.length > 1 && /\.$/.test(c[c.length - 1]);
  const prenom = ptNorm_((avecIni ? c.slice(0, -1) : c).join('')), ini = avecIni ? ptNorm_(c[c.length - 1]) : '';
  const mots = String(complet || '').trim().split(/\s+/); let k = 0;
  while (k < mots.length - 1 && mots[k] === mots[k].toUpperCase() && /[A-ZÀ-Ý]/.test(mots[k])) k++;
  const nom = mots.slice(0, k), pre = mots.slice(k);
  if (!pre.length || (ptNorm_(pre.join('')) !== prenom && ptNorm_(pre[0]) !== prenom)) return false;
  if (!ini) return true;
  const nomColle = ptNorm_(nom.join('')), initiales = nom.map(function (w) { return ptNorm_(w).charAt(0); }).join('');
  return nomColle.indexOf(ini) === 0 || initiales.indexOf(ini) === 0;
}
function points_(b, lock) {
  if (b.k !== CLE_PROF) return out_({ ok: false, err: 'cle' });
  if (b.a !== 'pt_medaille') return out_({ ok: false, err: 'action' });
  const med = String(b.g || '').split('|')[0], lettre = med === 'oro' ? 'x' : (med === 'plata' || med === 'bronce') ? 'y' : '';
  if (!lettre) return out_({ ok: true, rien: 'pas une médaille' });
  const mf = String(b.f || '').match(/S(\d+)[^0-9]*?Etapa\s*_?(\d+)/i);
  if (!mf) return out_({ ok: false, err: 'Séquence ou étapa introuvable dans « ' + b.f + ' »' });
  const seq = +mf[1], et = +mf[2], onglet = NOTAS_ONGLET[b.c];
  if (!onglet) return out_({ ok: false, err: 'Classe ' + b.c + ' absente du tableau Notas' });
  lock.waitLock(20000);
  const sh = SpreadsheetApp.openById(NOTAS_ID).getSheetByName(onglet);
  if (!sh) return out_({ ok: false, err: 'Onglet ' + onglet + ' introuvable' });
  const V = sh.getDataRange().getValues();
  // colonne cible : « Etapa N » de la séquence ; pour les étapas d'évaluation (5 et 8), la colonne « Activité » de la même partie
  const evalu = et === 5 || et === 8;
  let cible = null;
  for (let r = 0; r < V.length - 1 && !cible; r++) {
    for (let c = 0; c < V[r].length; c++) {
      const m = String(V[r][c]).match(/^SECUENCIA:\s*S(\d+)\b/i); if (!m || +m[1] !== seq) continue;
      const h = V[r + 1]; let fin = c + 1; while (fin < h.length && !/^SECUENCIA/i.test(String(V[r][fin])) && String(h[fin]).trim() !== '') fin++;
      let col = -1;
      for (let j = c + 1; j < fin; j++) {
        const t = String(h[j]).trim();
        if (!evalu && new RegExp('^Etapa\\s*' + et + '\\b', 'i').test(t)) col = j;
      }
      if (evalu) {
        const aEtapa = h.slice(c + 1, fin).some(function (t) { return new RegExp('^Etapa\\s*(' + et + '\\b|Final)', 'i').test(String(t).trim()); });
        if (aEtapa) for (let j = c + 1; j < fin; j++) if (/^Activit/i.test(String(h[j]).trim())) col = j;
      }
      if (col >= 0) { cible = { r: r + 2, c: c, col: col }; break; }
    }
  }
  if (!cible) return out_({ ok: false, err: 'Colonne S' + seq + ' Etapa ' + et + ' introuvable dans l\'onglet ' + onglet });
  const roster = (classes_()[b.c] || []), log = mcSheet_('PointsMedailles', ['date', 'classe', 'fiche', 'eleve', 'medaille', 'case', 'cle']);
  const props = PropertiesService.getScriptProperties(), res = [];
  (Array.isArray(b.ids) ? b.ids : []).forEach(function (id) {
    const court = (roster.filter(function (x) { return x[0] === id; })[0] || [])[1] || String(b.noms && b.noms[id] || '');
    const cle = 'pt|' + b.c + '|' + b.f + '|' + id + '|' + b.g + '|' + String(b.corr || '');
    if (props.getProperty(cle)) { res.push({ id: id, n: court, deja: true }); return; }
    const lignes = [];
    for (let r = cible.r; r < V.length; r++) { const nm = String(V[r][cible.c] || '').trim(); if (!nm || /^SECUENCIA/i.test(nm)) break; if (ptMeme_(court, nm)) lignes.push(r); }
    if (lignes.length !== 1) { res.push({ id: id, n: court, err: lignes.length ? 'plusieurs élèves possibles' : 'élève introuvable' }); return; }
    const cell = sh.getRange(lignes[0] + 1, cible.col + 1), v = cell.getValue();
    if (typeof v === 'number') { res.push({ id: id, n: court, err: 'case avec une note' }); return; }
    cell.setValue(String(v || '') + lettre);
    props.setProperty(cle, '1');
    const a1 = cell.getA1Notation();
    log.appendRow([new Date(), b.c, b.f, String(V[lignes[0]][cible.c]), med, onglet + '!' + a1, cle]);
    res.push({ id: id, n: court, nom: String(V[lignes[0]][cible.c]), lettre: lettre, case: onglet + '!' + a1 });
  });
  return out_({ ok: true, res: res, colonne: String(V[cible.r - 1][cible.col]) });
}
