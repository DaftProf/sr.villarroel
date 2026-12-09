/* =====================================================================
   Trace écrite de rattrapage (élèves absents)
   Fichier à ajouter au script « Fiches interactives » (à côté de seance_maison.gs).
   Dans doPost, juste à côté de la ligne « mc_ » :
     if (String(b.a || '').indexOf('rt_') === 0) return rattrapage_(b, lock);
   Feuilles créées automatiquement : Rattrapage, RattrapageVus (+ MaisonData pour le texte).
   ===================================================================== */
function rtCodes_() { return mcSheet_('Rattrapage', ['code', 'classe', 'fiche', 'titre', 'cree', 'expire', 'actif', 'eleves', 'url']); }
function rtVus_() { return mcSheet_('RattrapageVus', ['code', 'eleve', 'nom', 'date']); }
function rtCode_(code) {
  code = String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); if (!/^[A-Z0-9]{6}$/.test(code)) return null;
  const sh = rtCodes_(), rs = mcRows_(sh, code); if (!rs.length) return null;
  const v = sh.getRange(rs[0], 1, 1, 9).getValues()[0];
  if (v[6] !== true && v[6] !== 'TRUE') return null;
  if (+v[5] < Date.now()) return null;
  let el = []; try { el = JSON.parse(v[7] || '[]'); } catch (e) {}
  return { row: rs[0], code: code, c: String(v[1]), f: String(v[2]), ti: String(v[3]), exp: +v[5], el: el, u: String(v[8] || ''), d: +v[4] };
}
function rattrapage_(b, lock) {
  const a = b.a;
  /* ---- côté élève (avec le code reçu) ---- */
  if (a === 'rt_ouvrir' || a === 'rt_lire') {
    const cache = CacheService.getScriptCache(), nf = +(cache.get('rtfail') || 0);
    if (nf > 40) return out_({ ok: false, err: 'bloque' });
    const k = rtCode_(b.code);
    if (!k) { cache.put('rtfail', String(nf + 1), 600); return out_({ ok: false, err: 'code' }); }
    if (a === 'rt_ouvrir') return out_({ ok: true, c: k.c, ti: k.ti, exp: k.exp, el: k.el });
    const moi = k.el.filter(function (x) { return x[0] === String(b.e || ''); })[0];
    if (!moi) return out_({ ok: false, err: 'eleve' });
    lock.waitLock(20000);
    rtVus_().appendRow([k.code, moi[0], moi[1], Date.now()]);
    return out_({ ok: true, c: k.c, ti: k.ti, exp: k.exp, n: moi[1], d: k.d, tr: JSON.parse(mcGet_('r|' + k.code) || '{}') });
  }
  /* ---- côté professeur (mot de passe du tableau de bord) ---- */
  if (b.k !== CLE_PROF) return out_({ ok: false, err: 'cle' });
  if (a === 'rt_creer') {
    const el = Array.isArray(b.el) ? b.el.filter(function (x) { return Array.isArray(x) && x[0]; }).map(function (x) { return [String(x[0]).slice(0, 60), String(x[1] || '').slice(0, 60)]; }) : [];
    if (!b.c || !el.length || !b.tr) return out_({ ok: false, err: 'requete' });
    const tr = JSON.stringify(b.tr); if (tr.length > 200000) return out_({ ok: false, err: 'taille' });
    lock.waitLock(20000);
    const sh = rtCodes_(); let code;
    do { code = ''; for (let i = 0; i < 6; i++) code += MC_ALPHA.charAt(Math.floor(Math.random() * MC_ALPHA.length)); } while (mcRows_(sh, code).length || mcRows_(mcCodes_(), code).length);
    const j = Math.min(60, Math.max(1, +b.jours || 15)), exp = Date.now() + j * 864e5;
    sh.appendRow([code, String(b.c), String(b.f || '').slice(0, 80), String(b.ti || '').slice(0, 150), Date.now(), exp, true, JSON.stringify(el), String(b.u || '').slice(0, 300)]);
    mcPut_('r|' + code, tr);
    return out_({ ok: true, code: code, exp: exp });
  }
  if (a === 'rt_liste') {
    const sc = rtCodes_(), sv = rtVus_(), vus = {};
    if (sv.getLastRow() >= 2) sv.getRange(2, 1, sv.getLastRow() - 1, 4).getValues().forEach(function (r) {
      if (!r[0]) return; const o = vus[r[0]] = vus[r[0]] || {}; if (!o[r[1]]) o[r[1]] = +r[3];
    });
    const L = sc.getLastRow() < 2 ? [] : sc.getRange(2, 1, sc.getLastRow() - 1, 9).getValues()
      .filter(function (r) { return r[0]; })
      .map(function (r) { let el = []; try { el = JSON.parse(r[7] || '[]'); } catch (e) {} return { code: r[0], c: r[1], f: r[2], ti: r[3], cree: +r[4], exp: +r[5], actif: (r[6] === true || r[6] === 'TRUE') && +r[5] > Date.now(), el: el, vus: vus[r[0]] || {} }; })
      .sort(function (x, y) { return y.cree - x.cree; }).slice(0, 200);
    return out_({ ok: true, liste: L });
  }
  if (a === 'rt_fin') {
    const sh = rtCodes_(), rs = mcRows_(sh, String(b.code || '').toUpperCase()); if (!rs.length) return out_({ ok: false, err: 'code' });
    lock.waitLock(20000); sh.getRange(rs[0], 7).setValue(false); return out_({ ok: true });
  }
  return out_({ ok: false, err: 'action' });
}
