/* =====================================================================
   Séance à la maison (élève malade ou à distance)
   À ajouter au script « Fiches interactives » (CLE_PROF y est déjà défini).
   Dans doPost, juste après « const b = JSON.parse(...) » :
     if (String(b.a || '').indexOf('mc_') === 0) return maison_(b, lock);
   Feuilles créées automatiquement : Maison, MaisonEnvois, MaisonData.
   ===================================================================== */
const MC_ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
function mcSheet_(nom, entetes) { const ss = ss_(); let sh = ss.getSheetByName(nom); if (!sh) { sh = ss.insertSheet(nom); sh.appendRow(entetes); } return sh; }
function mcCodes_() { return mcSheet_('Maison', ['code', 'eleve', 'nom', 'classe', 'cree', 'expire', 'actif']); }
function mcEnvois_() { return mcSheet_('MaisonEnvois', ['id', 'code', 'eleve', 'nom', 'classe', 'fiche', 'url', 'titre', 'date', 'audios', 'vu']); }
function mcData_() { return mcSheet_('MaisonData', ['cle', 'partie', 'donnees']); }
function mcRows_(sh, val, regex) {
  if (sh.getLastRow() < 2) return [];
  const f = sh.getRange(2, 1, sh.getLastRow() - 1, 1).createTextFinder(val);
  if (regex) f.useRegularExpression(true); else f.matchEntireCell(true);
  return f.findAll().map(function (r) { return r.getRow(); });
}
function mcPut_(cle, str) {
  str = String(str || ''); const N = 45000, rows = [];
  for (let i = 0; i === 0 || i < str.length; i += N) rows.push([cle, rows.length, '~' + str.slice(i, i + N)]);
  const sh = mcData_(); sh.getRange(sh.getLastRow() + 1, 1, rows.length, 3).setValues(rows);
}
function mcGet_(cle) {
  const sh = mcData_(), rs = mcRows_(sh, cle); if (!rs.length) return null;
  return rs.map(function (r) { return sh.getRange(r, 1, 1, 3).getValues()[0]; })
    .sort(function (a, b) { return a[1] - b[1]; }).map(function (x) { return String(x[2]).replace(/^~/, ''); }).join('');
}
function mcCode_(code) {
  code = String(code || '').toUpperCase(); if (!/^[A-Z0-9]{5,8}$/.test(code)) return null;
  const sh = mcCodes_(), rs = mcRows_(sh, code); if (!rs.length) return null;
  const v = sh.getRange(rs[0], 1, 1, 7).getValues()[0];
  if (v[6] !== true && v[6] !== 'TRUE') return null;
  if (+v[5] < Date.now()) return null;
  return { row: rs[0], code: code, e: String(v[1]), n: String(v[2]), c: String(v[3]), exp: +v[5] };
}
function maison_(b, lock) {
  const a = b.a;
  /* ---- côté élève (avec son code) ---- */
  if (a === 'mc_ouvrir') {
    const cache = CacheService.getScriptCache(), nf = +(cache.get('mcfail') || 0);
    if (nf > 40) return out_({ ok: false, err: 'bloque' });
    const k = mcCode_(b.code);
    if (!k) { cache.put('mcfail', String(nf + 1), 600); return out_({ ok: false, err: 'code' }); }
    return out_({ ok: true, e: k.e, n: k.n, c: k.c, exp: k.exp });
  }
  if (a === 'mc_envoyer') {
    const k = mcCode_(b.code); if (!k) return out_({ ok: false, err: 'code' });
    const d = String(b.d || ''); if (d.length > 400000) return out_({ ok: false, err: 'taille' });
    lock.waitLock(20000);
    const id = Utilities.getUuid().replace(/-/g, '').slice(0, 10);
    mcEnvois_().appendRow([id, k.code, k.e, k.n, k.c, String(b.f || '').slice(0, 80), String(b.u || '').slice(0, 300), String(b.ti || '').slice(0, 150), Date.now(), +b.na || 0, '']);
    mcPut_('t|' + id, d);
    return out_({ ok: true, id: id });
  }
  if (a === 'mc_audio') {
    const k = mcCode_(b.code); if (!k) return out_({ ok: false, err: 'code' });
    const sh = mcEnvois_(), rs = mcRows_(sh, String(b.id || '')); if (!rs.length) return out_({ ok: false, err: 'envoi' });
    if (String(sh.getRange(rs[0], 2).getValue()) !== k.code) return out_({ ok: false, err: 'envoi' });
    const data = String(b.b || ''); if (!data || data.length > 8000000) return out_({ ok: false, err: 'taille' });
    lock.waitLock(20000);
    mcPut_('a|' + b.id + '|' + (+b.i || 1), JSON.stringify({ m: String(b.m || 'audio/webm').slice(0, 40), s: +b.s || 0, b: data }));
    return out_({ ok: true });
  }
  /* ---- côté professeur (mot de passe du tableau de bord) ---- */
  if (b.k !== CLE_PROF) return out_({ ok: false, err: 'cle' });
  if (a === 'mc_creer') {
    if (!b.e || !b.c) return out_({ ok: false, err: 'requete' });
    lock.waitLock(20000);
    const sh = mcCodes_(); let code;
    do { code = ''; for (let i = 0; i < 6; i++) code += MC_ALPHA.charAt(Math.floor(Math.random() * MC_ALPHA.length)); } while (mcRows_(sh, code).length);
    const j = Math.min(60, Math.max(1, +b.jours || 14)), exp = Date.now() + j * 864e5;
    sh.appendRow([code, String(b.e), String(b.n || '').slice(0, 60), String(b.c), Date.now(), exp, true]);
    return out_({ ok: true, code: code, exp: exp });
  }
  if (a === 'mc_liste') {
    const sc = mcCodes_(), se = mcEnvois_(), now = Date.now();
    const codes = sc.getLastRow() < 2 ? [] : sc.getRange(2, 1, sc.getLastRow() - 1, 7).getValues()
      .filter(function (r) { return r[0] && (r[6] === true || r[6] === 'TRUE') && +r[5] > now; })
      .map(function (r) { return { code: r[0], e: r[1], n: r[2], c: r[3], cree: +r[4], exp: +r[5] }; });
    const envois = se.getLastRow() < 2 ? [] : se.getRange(2, 1, se.getLastRow() - 1, 11).getValues()
      .filter(function (r) { return r[0]; })
      .map(function (r) { return { id: r[0], code: r[1], e: r[2], n: r[3], c: r[4], f: r[5], u: r[6], ti: r[7], t: +r[8], na: +r[9], vu: !!r[10] }; })
      .sort(function (x, y) { return y.t - x.t; }).slice(0, 300);
    return out_({ ok: true, codes: codes, envois: envois });
  }
  if (a === 'mc_lire') {
    const se = mcEnvois_(), rs = mcRows_(se, String(b.id || '')); if (!rs.length) return out_({ ok: false, err: 'envoi' });
    se.getRange(rs[0], 11).setValue(Date.now());
    const nAud = mcRows_(mcData_(), '^a\\|' + b.id + '\\|', true).length ? (function () {
      const sh = mcData_(); return mcRows_(sh, '^a\\|' + b.id + '\\|', true).map(function (r) { return String(sh.getRange(r, 1).getValue()).split('|')[2]; })
        .filter(function (x, i, A) { return A.indexOf(x) === i; }).map(Number).sort(function (x, y) { return x - y; });
    })() : [];
    return out_({ ok: true, d: mcGet_('t|' + b.id) || '{}', audios: nAud });
  }
  if (a === 'mc_audiolire') {
    const s = mcGet_('a|' + b.id + '|' + (+b.i || 1)); if (!s) return out_({ ok: false, err: 'audio' });
    const o = JSON.parse(s); return out_({ ok: true, m: o.m, s: o.s, b: o.b });
  }
  if (a === 'mc_fin') {
    const sh = mcCodes_(), rs = mcRows_(sh, String(b.code || '').toUpperCase()); if (!rs.length) return out_({ ok: false, err: 'code' });
    lock.waitLock(20000); sh.getRange(rs[0], 7).setValue(false); return out_({ ok: true });
  }
  if (a === 'mc_effacer') { // supprime un envoi et ses données
    const id = String(b.id || ''); if (!/^[a-f0-9]{10}$/.test(id)) return out_({ ok: false, err: 'requete' });
    lock.waitLock(20000);
    const se = mcEnvois_(), sd = mcData_();
    mcRows_(se, id).sort(function (x, y) { return y - x; }).forEach(function (r) { se.deleteRow(r); });
    mcRows_(sd, '^[ta]\\|' + id + '(\\||$)', true).sort(function (x, y) { return y - x; }).forEach(function (r) { sd.deleteRow(r); });
    return out_({ ok: true });
  }
  return out_({ ok: false, err: 'action' });
}
