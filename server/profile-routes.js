// ============================================================
//  GÉNÉRATEUR DE ROUTES PAR PROFIL
//  Crée les routes API + pages pour un profil donné
// ============================================================

const path = require('path');
const fs = require('fs');
const os = require('os');

const MAX_TENTATIVES = 999;

function getLocalIPs() {
  const interfaces = os.networkInterfaces();
  const ips = [];
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      if (iface.family === 'IPv4' && !iface.internal) {
        ips.push(iface.address);
      }
    }
  }
  return ips;
}

function creerBase(db, isTcsf) {
  const schema = `
    CREATE TABLE IF NOT EXISTS sessions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      classe TEXT NOT NULL,
      nom_eleve TEXT NOT NULL,
      date_debut TEXT NOT NULL,
      date_fin TEXT,
      statut TEXT DEFAULT 'en_cours',
      reponses TEXT DEFAULT '{}',
      note_auto REAL DEFAULT 0,
      note_manuelle REAL DEFAULT 0,
      note_finale REAL DEFAULT 0,
      temps_restant INTEGER,
      ip_address TEXT,
      UNIQUE(classe, nom_eleve)
    );
    CREATE INDEX IF NOT EXISTS idx_classe ON sessions(classe);
    CREATE INDEX IF NOT EXISTS idx_statut ON sessions(statut);
    CREATE TABLE IF NOT EXISTS tentatives_ip (
      ip_address TEXT NOT NULL,
      profile TEXT NOT NULL,
      tentatives INTEGER DEFAULT 0,
      UNIQUE(ip_address, profile)
    );
  `;

  let extra = '';
  if (isTcsf) {
    extra = `
      ALTER TABLE sessions ADD COLUMN note_auto_3 REAL DEFAULT 0;
      ALTER TABLE sessions ADD COLUMN note_auto_4 REAL DEFAULT 0;
      ALTER TABLE sessions ADD COLUMN note_manuelle_3 REAL DEFAULT 0;
      ALTER TABLE sessions ADD COLUMN note_manuelle_4 REAL DEFAULT 0;
      ALTER TABLE sessions ADD COLUMN note_finale_3 REAL DEFAULT 0;
      ALTER TABLE sessions ADD COLUMN note_finale_4 REAL DEFAULT 0;
    `;
  }

  db.exec(schema);
  if (isTcsf) {
    try { db.exec(extra); } catch (e) {
      // Tables already have columns
    }
  }
}

function nettoyerTexte(s) {
  return String(s || '')
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ');
}

function corrigerDevoir(reponses, config) {
  let note_auto = 0;
  let note_auto_3 = 0;
  let note_auto_4 = 0;
  let note_manuelle_max = 0;
  let note_manuelle_max_3 = 0;
  let note_manuelle_max_4 = 0;
  const details = {};

  for (const exercice of config.exercices) {
    for (const question of exercice.questions) {
      const reponse = reponses[question.id];
      const points = question.points;
      let pointsObtenus = 0;
      let correct = false;
      const qDevoir = question.devoir || 0;

      switch (question.type) {
        case 'qcm':
          if (reponse !== undefined && reponse !== null && parseInt(reponse) === question.reponse_correcte) {
            pointsObtenus = points;
            correct = true;
          }
          break;
        case 'qcm_multiple': {
          const correctSet = new Set(question.reponse_correcte);
          const userSet = new Set((reponse || []).map(x => parseInt(x)));
          if (correctSet.size === userSet.size &&
              [...correctSet].every(x => userSet.has(x))) {
            pointsObtenus = points;
            correct = true;
          }
          break;
        }
        case 'vrai_faux':
          if (reponse !== undefined && reponse !== null &&
              Boolean(reponse) === Boolean(question.reponse_correcte)) {
            pointsObtenus = points;
            correct = true;
          }
          break;
        case 'remplir_vide': {
          const rep = nettoyerTexte(reponse);
          const correctes = question.reponses_correctes.map(nettoyerTexte);
          if (rep && correctes.includes(rep)) {
            pointsObtenus = points;
            correct = true;
          }
          break;
        }
        case 'association': {
          if (Array.isArray(reponse) && Array.isArray(question.reponse_correcte)) {
            const nbTotal = question.reponse_correcte.length;
            let nbCorrect = 0;
            for (let i = 0; i < nbTotal; i++) {
              if (parseInt(reponse[i]) === question.reponse_correcte[i]) nbCorrect++;
            }
            pointsObtenus = (nbCorrect / nbTotal) * points;
            correct = nbCorrect === nbTotal;
          }
          break;
        }
        case 'ordre': {
          if (Array.isArray(reponse) && Array.isArray(question.reponse_correcte)) {
            const nbTotal = question.reponse_correcte.length;
            let nbCorrect = 0;
            for (let i = 0; i < nbTotal; i++) {
              if (parseInt(reponse[i]) === question.reponse_correcte[i]) nbCorrect++;
            }
            pointsObtenus = (nbCorrect / nbTotal) * points;
            correct = nbCorrect === nbTotal;
          }
          break;
        }
        case 'ouverte':
          note_manuelle_max += points;
          if (qDevoir === 3) note_manuelle_max_3 += points;
          if (qDevoir === 4) note_manuelle_max_4 += points;
          pointsObtenus = null;
          correct = null;
          break;
      }

      note_auto += pointsObtenus;
      if (qDevoir === 3) note_auto_3 += pointsObtenus;
      if (qDevoir === 4) note_auto_4 += pointsObtenus;

      details[question.id] = {
        type: question.type,
        points_max: points,
        points_obtenus: pointsObtenus,
        correct: correct,
        reponse_eleve: reponse,
        devoir: qDevoir
      };
    }
  }

  return {
    note_auto: Math.round(note_auto * 100) / 100,
    note_auto_3: Math.round(note_auto_3 * 100) / 100,
    note_auto_4: Math.round(note_auto_4 * 100) / 100,
    note_manuelle_max,
    note_manuelle_max_3,
    note_manuelle_max_4,
    details
  };
}

function filtrerQuestionsPourEleve(exercices) {
  return exercices.map(ex => ({
    id: ex.id,
    titre: ex.titre,
    consigne: ex.consigne,
    points_total: ex.points_total,
    questions: ex.questions.map(q => {
      const pub = {
        id: q.id,
        type: q.type,
        enonce: q.enonce,
        points: q.points
      };
      if (q.options) pub.options = q.options;
      if (q.gauche) pub.gauche = q.gauche;
      if (q.droite) pub.droite = q.droite;
      if (q.elements) pub.elements = q.elements;
      if (q.lignes) pub.lignes = q.lignes;
      return pub;
    })
  }));
}

function formatReponse(q, rep, config) {
  if (rep === null || rep === undefined || rep === '') return '<em>— Pas de réponse —</em>';
  switch (q.type) {
    case 'qcm': {
      const idx = parseInt(rep);
      const letters = 'ABCDEFGH';
      return `<strong>${letters[idx] || '?'}.</strong> ${q.options ? escapeHtml(q.options[idx] || '') : ''}`;
    }
    case 'qcm_multiple': {
      if (!Array.isArray(rep)) return '<em>—</em>';
      const letters = 'ABCDEFGH';
      return rep.map(i => `<strong>${letters[i]}.</strong> ${q.options ? escapeHtml(q.options[i] || '') : ''}`).join('<br>');
    }
    case 'vrai_faux':
      return rep === true || rep === 'true' ? '✓ Vrai' : '✗ Faux';
    case 'remplir_vide':
      return `"<strong>${escapeHtml(String(rep))}</strong>"`;
    case 'association':
      if (!Array.isArray(rep)) return '<em>—</em>';
      return rep.map((r, i) => {
        const gauche = q.gauche ? q.gauche[i] : `Élément ${i + 1}`;
        const droite = (r !== null && r !== undefined && q.droite) ? q.droite[r] : '—';
        return `<strong>${escapeHtml(gauche)}</strong> → ${escapeHtml(droite)}`;
      }).join('<br>');
    case 'ordre':
      if (!Array.isArray(rep) || !q.elements) return '<em>—</em>';
      return rep.map((idx, pos) => `<strong>${pos + 1}.</strong> ${escapeHtml(q.elements[idx] || '?')}`).join('<br>');
    case 'ouverte':
      return escapeHtml(String(rep));
    default:
      return escapeHtml(String(rep));
  }
}

function escapeHtml(s) {
  if (s === null || s === undefined) return '';
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

module.exports = function creerRoutesProfil(app, basePath, config, db, dataDir, profileName) {
  const isTcsf = config.devoir.note_devoir_3 !== undefined;
  creerBase(db, isTcsf);

  const api = (p) => `${basePath}/api${p}`;
  const profToken = config.mot_de_passe_prof;

  function verifierProf(req, res, next) {
    const mdp = req.headers['x-prof-token'] || req.query.token;
    if (mdp !== profToken) {
      return res.status(401).json({ error: 'Mot de passe incorrect' });
    }
    next();
  }

  // ========== CONFIG PUBLIQUE ==========
  app.get(api('/config'), (req, res) => {
    res.json({
      devoir: config.devoir,
      classes: Object.keys(config.classes),
      exercices: filtrerQuestionsPourEleve(config.exercices)
    });
  });

  // ========== ÉLÈVES D'UNE CLASSE ==========
  app.get(api('/eleves/:classe'), (req, res) => {
    const eleves = config.classes[req.params.classe];
    if (!eleves) return res.status(404).json({ error: 'Classe inconnue' });

    const stmt = db.prepare('SELECT nom_eleve, statut FROM sessions WHERE classe = ?');
    const sessions = stmt.all(req.params.classe);
    const sessionMap = {};
    sessions.forEach(s => { sessionMap[s.nom_eleve] = s.statut; });

    res.json(eleves.map(nom => ({
      nom,
      statut: sessionMap[nom] || 'disponible'
    })));
  });

  // ========== DÉMARRER SESSION ==========
  app.post(api('/session/demarrer'), (req, res) => {
    const { classe, nom_eleve } = req.body;
    if (!config.classes[classe] || !config.classes[classe].includes(nom_eleve)) {
      return res.status(400).json({ error: 'Élève ou classe invalide' });
    }

    const existant = db.prepare('SELECT * FROM sessions WHERE classe = ? AND nom_eleve = ?')
      .get(classe, nom_eleve);

    if (existant) {
      if (existant.statut === 'soumis') {
        return res.status(403).json({
          error: 'Vous avez déjà soumis votre devoir. Impossible de recommencer.',
          deja_soumis: true
        });
      }
      return res.json({
        session_id: existant.id,
        date_debut: existant.date_debut,
        reponses: JSON.parse(existant.reponses || '{}'),
        temps_restant: existant.temps_restant,
        reprise: true
      });
    }

    const date_debut = new Date().toISOString();
    const ip = req.ip || req.connection.remoteAddress;
    const result = db.prepare(`
      INSERT INTO sessions (classe, nom_eleve, date_debut, statut, temps_restant, ip_address)
      VALUES (?, ?, ?, 'en_cours', ?, ?)
    `).run(classe, nom_eleve, date_debut, config.devoir.duree_minutes * 60, ip);

    res.json({
      session_id: result.lastInsertRowid,
      date_debut,
      reponses: {},
      temps_restant: config.devoir.duree_minutes * 60,
      reprise: false
    });
  });

  // ========== SAUVEGARDER ==========
  app.post(api('/session/sauvegarder'), (req, res) => {
    const { session_id, reponses, temps_restant } = req.body;
    const session = db.prepare('SELECT * FROM sessions WHERE id = ?').get(session_id);
    if (!session) return res.status(404).json({ error: 'Session introuvable' });
    if (session.statut === 'soumis') return res.status(403).json({ error: 'Devoir déjà soumis' });

    db.prepare(`UPDATE sessions SET reponses = ?, temps_restant = ? WHERE id = ?`)
      .run(JSON.stringify(reponses), temps_restant, session_id);
    res.json({ ok: true });
  });

  // ========== SOUMETTRE ==========
  app.post(api('/session/soumettre'), (req, res) => {
    const { session_id, reponses } = req.body;
    const session = db.prepare('SELECT * FROM sessions WHERE id = ?').get(session_id);
    if (!session) return res.status(404).json({ error: 'Session introuvable' });
    if (session.statut === 'soumis') return res.status(403).json({ error: 'Devoir déjà soumis' });

    const ip = req.ip || req.connection.remoteAddress;
    const ipEntry = db.prepare('SELECT tentatives FROM tentatives_ip WHERE ip_address = ? AND profile = ?')
      .get(ip, profileName);
    const ipTentatives = (ipEntry && ipEntry.tentatives) || 0;

    if (ipTentatives >= MAX_TENTATIVES) {
      return res.status(403).json({
        error: `Cet appareil a atteint le nombre maximum de tentatives (${MAX_TENTATIVES}).`,
        blocage_ip: true
      });
    }

    const correction = corrigerDevoir(reponses, config);
    const date_fin = new Date().toISOString();

    if (isTcsf) {
      const nf3 = Math.round((correction.note_auto_3) * 100) / 100;
      const nf4 = Math.round((correction.note_auto_4) * 100) / 100;
      const nf = nf3 + nf4;

      db.prepare(`
        UPDATE sessions
        SET reponses = ?, statut = 'soumis', date_fin = ?,
            note_auto = ?, note_finale = ?,
            note_auto_3 = ?, note_finale_3 = ?,
            note_auto_4 = ?, note_finale_4 = ?
        WHERE id = ?
      `).run(
        JSON.stringify(reponses), date_fin,
        correction.note_auto, nf,
        correction.note_auto_3, nf3,
        correction.note_auto_4, nf4,
        session_id
      );
    } else {
      db.prepare(`
        UPDATE sessions
        SET reponses = ?, statut = 'soumis', date_fin = ?,
            note_auto = ?, note_finale = ?
        WHERE id = ?
      `).run(JSON.stringify(reponses), date_fin, correction.note_auto, correction.note_auto, session_id);
    }

    db.prepare(`
      INSERT INTO tentatives_ip (ip_address, profile, tentatives)
      VALUES (?, ?, 1)
      ON CONFLICT(ip_address, profile) DO UPDATE SET tentatives = tentatives + 1
    `).run(ip, profileName);

    res.json({
      ok: true,
      note_auto: correction.note_auto,
      note_totale_possible: config.devoir.note_totale,
      note_manuelle_max: correction.note_manuelle_max,
      message: correction.note_manuelle_max > 0
        ? `Note automatique : ${correction.note_auto}/${config.devoir.note_totale - correction.note_manuelle_max}. Questions ouvertes à corriger.`
        : `Note finale : ${correction.note_auto}/${config.devoir.note_totale}`
    });
  });

  // ========== PING ==========
  app.get(api('/ping'), (req, res) => {
    res.json({ ok: true, time: Date.now(), profile: basePath || '/' });
  });

  // ========== PROF: LOGIN ==========
  app.post(api('/prof/login'), (req, res) => {
    const { mot_de_passe } = req.body;
    if (mot_de_passe === profToken) return res.json({ ok: true, token: profToken });
    res.status(401).json({ error: 'Mot de passe incorrect' });
  });

  // ========== PROF: DASHBOARD ==========
  app.get(api('/prof/dashboard'), verifierProf, (req, res) => {
    const sessions = db.prepare(`
      SELECT id, classe, nom_eleve, date_debut, date_fin, statut,
             note_auto, note_manuelle, note_finale, temps_restant
             ${isTcsf ? ', note_auto_3, note_finale_3, note_auto_4, note_finale_4' : ''}
      FROM sessions
      ORDER BY classe, nom_eleve
    `).all();

    const stats = {
      total: sessions.length,
      en_cours: sessions.filter(s => s.statut === 'en_cours').length,
      soumis: sessions.filter(s => s.statut === 'soumis').length,
      par_classe: {}
    };

    for (const classe of Object.keys(config.classes)) {
      const cls = sessions.filter(s => s.classe === classe);
      stats.par_classe[classe] = {
        total_eleves: config.classes[classe].length,
        ont_commence: cls.length,
        ont_soumis: cls.filter(s => s.statut === 'soumis').length,
        moyenne: cls.filter(s => s.statut === 'soumis').length > 0
          ? Math.round(cls.filter(s => s.statut === 'soumis').reduce((sum, s) => sum + s.note_finale, 0) / cls.filter(s => s.statut === 'soumis').length * 100) / 100
          : null
      };
    }

    res.json({ sessions, stats, note_totale: config.devoir.note_totale, isTcsf });
  });

  // ========== PROF: DÉTAIL COPIE ==========
  app.get(api('/prof/copie/:id'), verifierProf, (req, res) => {
    const session = db.prepare('SELECT * FROM sessions WHERE id = ?').get(req.params.id);
    if (!session) return res.status(404).json({ error: 'Introuvable' });

    const reponses = JSON.parse(session.reponses || '{}');
    const correction = corrigerDevoir(reponses, config);

    res.json({ session, reponses, correction, exercices: config.exercices, note_totale: config.devoir.note_totale, isTcsf });
  });

  // ========== PROF: NOTE MANUELLE ==========
  app.post(api('/prof/copie/:id/note-manuelle'), verifierProf, (req, res) => {
    const { note_manuelle } = req.body;
    const session = db.prepare('SELECT * FROM sessions WHERE id = ?').get(req.params.id);
    if (!session) return res.status(404).json({ error: 'Introuvable' });

    const nm = parseFloat(note_manuelle) || 0;
    const nf = Math.round((session.note_auto + nm) * 100) / 100;

    db.prepare(`UPDATE sessions SET note_manuelle = ?, note_finale = ? WHERE id = ?`)
      .run(nm, nf, req.params.id);

    res.json({ ok: true, note_finale: nf });
  });

  // ========== PROF: FORCER SOUMISSION ==========
  app.post(api('/prof/copie/:id/forcer-soumission'), verifierProf, (req, res) => {
    const session = db.prepare('SELECT * FROM sessions WHERE id = ?').get(req.params.id);
    if (!session) return res.status(404).json({ error: 'Introuvable' });
    if (session.statut === 'soumis') return res.status(400).json({ error: 'Déjà soumis' });

    const reponses = JSON.parse(session.reponses || '{}');
    const correction = corrigerDevoir(reponses, config);

    if (isTcsf) {
      db.prepare(`
        UPDATE sessions
        SET statut = 'soumis', date_fin = ?, note_auto = ?, note_finale = ?,
            note_auto_3 = ?, note_finale_3 = ?, note_auto_4 = ?, note_finale_4 = ?
        WHERE id = ?
      `).run(new Date().toISOString(), correction.note_auto, correction.note_auto,
        correction.note_auto_3, correction.note_auto_3,
        correction.note_auto_4, correction.note_auto_4,
        req.params.id);
    } else {
      db.prepare(`
        UPDATE sessions SET statut = 'soumis', date_fin = ?, note_auto = ?, note_finale = ? WHERE id = ?
      `).run(new Date().toISOString(), correction.note_auto, correction.note_auto, req.params.id);
    }

    res.json({ ok: true });
  });

  // ========== PROF: RÉINITIALISER ==========
  app.post(api('/prof/copie/:id/reinitialiser'), verifierProf, (req, res) => {
    db.prepare('DELETE FROM sessions WHERE id = ?').run(req.params.id);
    res.json({ ok: true });
  });

  // ========== PROF: IMPRESSION RÉPONSES ==========
  app.get(api('/prof/impression'), verifierProf, (req, res) => {
    const classe = req.query.classe;
    let query, params;
    if (classe) {
      query = `SELECT * FROM sessions WHERE classe = ? AND statut = 'soumis' ORDER BY classe, nom_eleve`;
      params = [classe];
    } else {
      query = `SELECT * FROM sessions WHERE statut = 'soumis' ORDER BY classe, nom_eleve`;
      params = [];
    }

    const sessions = db.prepare(query).all(...params);

    let html = `<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8">
<title>Impression réponses - ${escapeHtml(config.devoir.titre)}</title>
<style>
  @page { margin: 8mm; size: A4; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: Arial, sans-serif; font-size: 7.5pt; color: #222; }
  .page { page-break-after: always; display: flex; flex-direction: column; height: 277mm; padding: 0; }
  .student { flex: 1; display: flex; flex-direction: column; padding: 3mm 0; }
  .student + .student { border-top: 2px dashed #999; }
  h1 { font-size: 9pt; text-align: center; margin-bottom: 1px; }
  .entete { display: flex; justify-content: space-between; font-size: 7pt; border-bottom: 1px solid #333; padding-bottom: 2px; margin-bottom: 3px; }
  .entete strong { font-size: 8pt; }
  .question { display: flex; align-items: baseline; padding: 1px 0; border-bottom: 1px dotted #ddd; }
  .qnum { width: 16px; text-align: right; color: #888; font-weight: bold; padding-right: 3px; flex-shrink: 0; }
  .qtype { width: 30px; text-align: center; color: #666; font-size: 6pt; flex-shrink: 0; }
  .qreponse { flex: 1; padding: 0 2px; }
  .qpoints { width: 30px; text-align: center; flex-shrink: 0; }
  .correct { color: #2a7a3e; }
  .incorrect { color: #b53a3a; }
  .section-title { font-size: 7pt; font-weight: bold; margin: 2px 0 1px 0; color: #444; }
  .footer-note { text-align: right; font-size: 9pt; font-weight: bold; margin-top: 3px; padding-top: 2px; border-top: 2px solid #333; }
</style></head><body>`;

    function renderStudent(s, config) {
      const reponses = JSON.parse(s.reponses || '{}');
      const correction = corrigerDevoir(reponses, config);
      const noteTotal = config.devoir.note_totale;
      let h = `<div class="student"><h1>${escapeHtml(config.devoir.titre)}</h1>
<div class="entete">
  <span><strong>${escapeHtml(s.nom_eleve)}</strong> — ${escapeHtml(s.classe)}</span>
  <span>${escapeHtml(config.devoir.etablissement)}</span>
</div>`;
      let idx = 1;
      for (const exercice of config.exercices) {
        h += `<div class="section-title">${escapeHtml(exercice.titre)}</div>`;
        for (const q of exercice.questions) {
          const detail = correction.details[q.id];
          const rep = reponses[q.id];
          const isCorrect = detail && detail.correct;
          const ptsObtenus = detail ? detail.points_obtenus : null;
          let reponseHtml = formatReponse(q, rep, config);
          if (isCorrect === true) reponseHtml = `<span class="correct">✓</span> ` + reponseHtml;
          else if (isCorrect === false) reponseHtml = `<span class="incorrect">✗</span> ` + reponseHtml;
          const typeLabel = q.type === 'qcm' ? 'QCM' : q.type === 'vrai_faux' ? 'V/F' : q.type === 'remplir_vide' ? 'Trou' : q.type === 'association' ? 'Assoc' : q.type === 'ordre' ? 'Ordre' : '?';
          h += `<div class="question"><span class="qnum">${idx}</span><span class="qtype">${typeLabel}</span><span class="qreponse">${reponseHtml}</span><span class="qpoints">${ptsObtenus !== null ? ptsObtenus + '/' + q.points : '—'}</span></div>`;
          idx++;
        }
      }
      h += `<div class="footer-note">Note : ${s.note_finale || 0} / ${noteTotal}</div></div>`;
      return h;
    }

    for (let i = 0; i < sessions.length; i += 2) {
      html += `<div class="page">`;
      html += renderStudent(sessions[i], config);
      if (i + 1 < sessions.length) {
        html += renderStudent(sessions[i + 1], config);
      }
      html += `</div>`;
    }

    if (sessions.length === 0) {
      html += `<p style="text-align:center;color:#888;margin-top:40px;">Aucune copie soumise.</p>`;
    }

    html += `</body></html>`;
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.send(html);
  });

  // ========== PROF: EXPORT CSV ==========
  app.get(api('/prof/export-csv'), verifierProf, (req, res) => {
    const classe = req.query.classe;
    let query, params;

    if (classe) {
      query = `SELECT * FROM sessions WHERE classe = ? ORDER BY nom_eleve`;
      params = [classe];
    } else {
      query = `SELECT * FROM sessions ORDER BY classe, nom_eleve`;
      params = [];
    }

    const sessions = db.prepare(query).all(...params);

    let csv = '\uFEFF';
    if (isTcsf) {
      csv += 'Classe;Nom;Début;Fin;Statut;Note auto D3;Note auto D4;Note manuelle;Note finale D3;Note finale D4;Note finale\n';
    } else {
      csv += 'Classe;Nom;Début;Fin;Statut;Note auto;Note manuelle;Note finale;Sur\n';
    }

    for (const s of sessions) {
      if (isTcsf) {
        csv += `${s.classe};${s.nom_eleve};${s.date_debut || ''};${s.date_fin || ''};${s.statut};`;
        csv += `${s.note_auto_3 || 0};${s.note_auto_4 || 0};${s.note_manuelle || 0};`;
        csv += `${s.note_finale_3 || 0};${s.note_finale_4 || 0};${s.note_finale || 0}\n`;
      } else {
        csv += `${s.classe};${s.nom_eleve};${s.date_debut || ''};${s.date_fin || ''};${s.statut};`;
        csv += `${s.note_auto || 0};${s.note_manuelle || 0};${s.note_finale || 0};${config.devoir.note_totale}\n`;
      }
    }

    const suffix = classe ? `_${classe}` : '';
    const prefix = basePath.replace(/\//g, '_') || '';
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="notes${prefix}${suffix}_${new Date().toISOString().slice(0,10)}.csv"`);
    res.send(csv);
  });

  // ========== PAGES ==========
  const pagesPath = path.join(__dirname, '..', 'public', basePath.replace(/\//g, '') || 'student');
  if (fs.existsSync(pagesPath)) {
    app.get(`${basePath}/student`, (req, res) => res.redirect(`${basePath}/student/`));
    app.get(`${basePath}/teacher`, (req, res) => res.redirect(`${basePath}/teacher/`));
  }

  // ========== SERVER INFO ==========
  return {
    nom: config.devoir.titre,
    duree: config.devoir.duree_minutes,
    note: config.devoir.note_totale,
    ips: getLocalIPs(),
    port: process.env.PORT || 3000,
    path: basePath
  };
};
