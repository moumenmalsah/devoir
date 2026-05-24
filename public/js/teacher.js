// ============================================================
//  INTERFACE PROFESSEUR
// ============================================================

const API_PREFIX = window.API_PREFIX || '';
const isTcsf = window.TCSF || false;

let token = sessionStorage.getItem('prof_token') || '';
let dashboardData = null;
let refreshInterval = null;

// ============================================================
// LOGIN
// ============================================================
document.getElementById('login-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const pwd = document.getElementById('login-password').value;
  const errorEl = document.getElementById('login-error');
  errorEl.classList.add('hidden');

  try {
    const r = await API.post(`${API_PREFIX}/api/prof/login`, { mot_de_passe: pwd });
    token = r.token;
    sessionStorage.setItem('prof_token', token);
    showApp();
  } catch (err) {
    errorEl.textContent = 'Mot de passe incorrect.';
    errorEl.classList.remove('hidden');
  }
});

function showApp() {
  document.getElementById('login-screen').classList.add('hidden');
  document.getElementById('app').classList.remove('hidden');
  loadData();
  // Auto-refresh toutes les 5 secondes
  refreshInterval = setInterval(loadData, 5000);
}

function logout() {
  sessionStorage.removeItem('prof_token');
  if (refreshInterval) clearInterval(refreshInterval);
  window.location.reload();
}

// Vérifier si déjà connecté
if (token) {
  // Essayer de charger les données
  (async () => {
    try {
      await fetchDashboard();
      showApp();
    } catch (e) {
      sessionStorage.removeItem('prof_token');
      token = '';
    }
  })();
}

// ============================================================
// CHARGEMENT DES DONNÉES
// ============================================================
async function fetchDashboard() {
  const res = await fetch(`${API_PREFIX}/api/prof/dashboard`, {
    headers: { 'x-prof-token': token }
  });
  if (!res.ok) throw new Error('Unauthorized');
  return res.json();
}

async function loadData() {
  try {
    dashboardData = await fetchDashboard();
    renderStats();
    renderClassStats();
    populateClassFilter();
    renderTable();
  } catch (e) {
    console.error('Erreur chargement:', e);
  }
}

// ============================================================
// STATISTIQUES
// ============================================================
function renderStats() {
  const stats = dashboardData.stats;
  document.getElementById('stat-classes').textContent = Object.keys(stats.par_classe).length;
  document.getElementById('stat-connected').textContent = stats.total;
  document.getElementById('stat-submitted').textContent = stats.soumis;
  document.getElementById('stat-pending').textContent = stats.en_cours;
}

function renderClassStats() {
  const container = document.getElementById('class-stats');
  container.innerHTML = '';
  const noteTotal = dashboardData.note_totale;

  for (const [classe, s] of Object.entries(dashboardData.stats.par_classe)) {
    const pct = s.total_eleves > 0 ? (s.ont_soumis / s.total_eleves) * 100 : 0;
    const card = document.createElement('div');
    card.className = 'class-stat-card';
    card.innerHTML = `
      <h3>${classe}</h3>
      <div class="row"><span>Élèves inscrits</span><strong>${s.total_eleves}</strong></div>
      <div class="row"><span>Ont commencé</span><strong>${s.ont_commence}</strong></div>
      <div class="row"><span>Ont soumis</span><strong>${s.ont_soumis}</strong></div>
      <div class="row"><span>Moyenne</span><strong>${s.moyenne !== null ? s.moyenne + '/' + noteTotal : '—'}</strong></div>
      <div class="progress-bar"><div class="progress-bar-fill" style="width: ${pct}%"></div></div>
      <button class="btn btn-secondary" style="width:100%;margin-top:0.5rem;padding:0.35rem;font-size:0.8rem;"
              onclick="exportCSVClasse('${classe}')">📥 CSV ${classe}</button>
    `;
    container.appendChild(card);
  }
}

function populateClassFilter() {
  const sel = document.getElementById('filter-class');
  const current = sel.value;
  sel.innerHTML = '<option value="">Toutes les classes</option>';
  for (const classe of Object.keys(dashboardData.stats.par_classe)) {
    const opt = document.createElement('option');
    opt.value = classe;
    opt.textContent = classe;
    sel.appendChild(opt);
  }
  sel.value = current;
}

// ============================================================
// TABLEAU DES SESSIONS
// ============================================================
function renderTable() {
  if (!dashboardData) return;
  const tbody = document.getElementById('sessions-tbody');
  const noteTotal = dashboardData.note_totale;

  const filterClass = document.getElementById('filter-class').value;
  const filterStatus = document.getElementById('filter-status').value;
  const filterSearch = document.getElementById('filter-search').value.toLowerCase();

  let sessions = dashboardData.sessions.slice();
  if (filterClass) sessions = sessions.filter(s => s.classe === filterClass);
  if (filterStatus) sessions = sessions.filter(s => s.statut === filterStatus);
  if (filterSearch) sessions = sessions.filter(s => s.nom_eleve.toLowerCase().includes(filterSearch));

  if (sessions.length === 0) {
    const cols = isTcsf ? 10 : 9;
    tbody.innerHTML = `<tr><td colspan="${cols}" class="text-center text-soft" style="padding: 2rem;">
      Aucune session trouvée.
    </td></tr>`;
    return;
  }

  tbody.innerHTML = sessions.map(s => {
    const statusBadge = s.statut === 'soumis'
      ? '<span class="badge badge-success">✓ Soumis</span>'
      : '<span class="badge badge-warning">⏳ En cours</span>';

    const noteClass = s.note_finale >= noteTotal * 0.6 ? 'note-good'
                    : s.note_finale >= noteTotal * 0.4 ? 'note-mid'
                    : 'note-bad';

    const debut = s.date_debut ? new Date(s.date_debut).toLocaleTimeString('fr-FR') : '—';
    const fin = s.date_fin ? new Date(s.date_fin).toLocaleTimeString('fr-FR') : '—';

    if (isTcsf) {
      return `
        <tr>
          <td><strong>${s.classe}</strong></td>
          <td>${escapeHtml(s.nom_eleve)}</td>
          <td>${debut}</td>
          <td>${fin}</td>
          <td>${statusBadge}</td>
          <td class="note-cell">${s.note_auto_3 || 0}</td>
          <td class="note-cell">${s.note_auto_4 || 0}</td>
          <td class="note-cell">${s.note_manuelle || 0}</td>
          <td class="note-cell ${noteClass}">${s.note_finale || 0} / ${noteTotal}</td>
          <td style="display: flex; gap: 0.3rem;">
            <button class="btn btn-secondary" style="padding: 0.4rem 0.75rem; font-size: 0.85rem;"
                    onclick="ouvrirCopie(${s.id})">👁 Voir</button>
            ${s.statut === 'soumis' ? `<button class="btn btn-danger" style="padding: 0.4rem 0.75rem; font-size: 0.85rem;"
                    onclick="supprimerCopie(${s.id})">🗑 Supprimer</button>` : ''}
          </td>
        </tr>
      `;
    }

    return `
      <tr>
        <td><strong>${s.classe}</strong></td>
        <td>${escapeHtml(s.nom_eleve)}</td>
        <td>${debut}</td>
        <td>${fin}</td>
        <td>${statusBadge}</td>
        <td class="note-cell">${s.note_auto || 0}</td>
        <td class="note-cell">${s.note_manuelle || 0}</td>
        <td class="note-cell ${noteClass}">${s.note_finale || 0} / ${noteTotal}</td>
        <td style="display: flex; gap: 0.3rem;">
          <button class="btn btn-secondary" style="padding: 0.4rem 0.75rem; font-size: 0.85rem;"
                  onclick="ouvrirCopie(${s.id})">👁 Voir</button>
          ${s.statut === 'soumis' ? `<button class="btn btn-danger" style="padding: 0.4rem 0.75rem; font-size: 0.85rem;"
                  onclick="supprimerCopie(${s.id})">🗑 Supprimer</button>` : ''}
        </td>
      </tr>
    `;
  }).join('');
}

// ============================================================
// DÉTAIL D'UNE COPIE
// ============================================================
async function ouvrirCopie(id) {
  try {
    const res = await fetch(`${API_PREFIX}/api/prof/copie/${id}`, {
      headers: { 'x-prof-token': token }
    });
    const data = await res.json();
    renderCopie(data);
  } catch (e) {
    alert('Erreur : ' + e.message);
  }
}

function renderCopie(data) {
  const { session, reponses, correction, exercices, note_totale } = data;
  const auto_max = note_totale - correction.note_manuelle_max;
  const noteFinale = session.note_finale || session.note_auto || 0;

  let html = `
    <div class="close-modal" onclick="closeModal('modal-copie')">×</div>
    <div class="copie-header">
      <div>
        <h2>${escapeHtml(session.nom_eleve)}</h2>
        <div class="text-soft">${session.classe}</div>
        <div class="text-soft" style="font-size: 0.85rem; margin-top: 0.25rem;">
          ${session.date_debut ? '📅 Début : ' + new Date(session.date_debut).toLocaleString('fr-FR') : ''}
        </div>
        ${session.date_fin ? `<div class="text-soft" style="font-size: 0.85rem;">📅 Fin : ${new Date(session.date_fin).toLocaleString('fr-FR')}</div>` : ''}
      </div>
      <div class="copie-score">
        <div class="copie-score-num">${noteFinale}</div>
        <div class="copie-score-total">/ ${note_totale}</div>
        <div class="text-soft" style="font-size: 0.85rem; margin-top: 0.25rem;">
          Auto : ${session.note_auto || 0}/${auto_max}<br>
          Manuel : ${session.note_manuelle || 0}/${correction.note_manuelle_max}
          ${isTcsf ? `<br>D3 : ${session.note_auto_3 || 0} pts | D4 : ${session.note_auto_4 || 0} pts` : ''}
        </div>
      </div>
    </div>
  `;

  if (session.statut === 'en_cours') {
    html += `<div class="alert alert-warning mb-2">
      ⏳ Cette copie est encore en cours. Vous pouvez la forcer à soumettre.
      <button class="btn btn-primary mt-2" onclick="forcerSoumission(${session.id})">Forcer la soumission</button>
    </div>`;
  }

  // Rendu de chaque exercice avec correction
  exercices.forEach(ex => {
    html += `<div class="correction-ex">
      <h3>${escapeHtml(ex.titre)}</h3>`;

    ex.questions.forEach(q => {
      const det = correction.details[q.id] || {};
      const rep = reponses[q.id];
      let classQ = 'manuel';
      let icon = '✏️';

      if (q.type !== 'ouverte') {
        if (det.correct === true) { classQ = 'correct'; icon = '✓'; }
        else if (det.correct === false) { classQ = 'incorrect'; icon = '✗'; }
        else if (det.points_obtenus > 0) { classQ = 'partial'; icon = '◐'; }
      }

      html += `<div class="correction-q ${classQ}">
        <div class="correction-enonce">${icon} ${escapeHtml(q.enonce)}
          <span class="badge badge-neutral" style="margin-left: 0.5rem;">${det.points_obtenus !== null && det.points_obtenus !== undefined ? det.points_obtenus : '?'}/${q.points} pt${q.points > 1 ? 's' : ''}</span>
        </div>
        <div><strong>Réponse de l'élève :</strong></div>
        <div class="correction-reponse">${formatReponse(q, rep)}</div>`;

      if (q.type !== 'ouverte') {
        html += `<div><strong>Bonne réponse :</strong></div>
          <div class="correction-reponse">${formatReponse(q, q.reponse_correcte, true)}</div>`;
      }

      html += `</div>`;
    });

    html += `</div>`;
  });

  // Note manuelle (questions ouvertes)
  if (correction.note_manuelle_max > 0) {
    html += `
      <div class="card" style="background: var(--color-accent-soft);">
        <h3>✏️ Note pour les questions ouvertes</h3>
        <p class="text-soft mb-2">Saisissez la note attribuée pour les questions ouvertes (sur ${correction.note_manuelle_max} points).</p>
        <div class="manuel-input">
          <input type="number" id="manuel-input" min="0" max="${correction.note_manuelle_max}" step="0.25"
                 value="${session.note_manuelle || 0}">
          <span>/ ${correction.note_manuelle_max}</span>
          <button class="btn btn-primary" onclick="enregistrerNoteManuelle(${session.id}, ${correction.note_manuelle_max})">
            Enregistrer
          </button>
        </div>
      </div>
    `;
  }

  if (session.statut === 'soumis') {
    html += `<div class="text-center mt-2">
      <button class="btn btn-danger" onclick="supprimerCopie(${session.id})">🗑 Supprimer cette copie</button>
    </div>`;
  }

  html += `<div class="text-center mt-1">
    <button class="btn btn-secondary" onclick="closeModal('modal-copie')">Fermer</button>
  </div>`;

  document.getElementById('copie-content').innerHTML = html;
  document.getElementById('modal-copie').classList.remove('hidden');
}

function formatReponse(q, rep, isCorrect = false) {
  if (rep === null || rep === undefined || rep === '') {
    return '<em class="text-muted">— Pas de réponse —</em>';
  }

  switch (q.type) {
    case 'qcm': {
      const idx = parseInt(rep);
      const letter = 'ABCDEFGH'[idx] || '?';
      return `<strong>${letter}.</strong> ${q.options ? escapeHtml(q.options[idx] || '') : ''}`;
    }
    case 'qcm_multiple': {
      if (!Array.isArray(rep)) return '<em>—</em>';
      return rep.map(i => `<strong>${'ABCDEFGH'[i]}.</strong> ${q.options ? escapeHtml(q.options[i] || '') : ''}`).join('<br>');
    }
    case 'vrai_faux':
      return rep === true || rep === 'true' ? '✓ Vrai' : '✗ Faux';
    case 'remplir_vide':
      if (isCorrect) return `<strong>${q.reponses_correctes.map(escapeHtml).join(' / ')}</strong>`;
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

async function enregistrerNoteManuelle(id, max) {
  const val = parseFloat(document.getElementById('manuel-input').value);
  if (isNaN(val) || val < 0 || val > max) {
    alert(`La note doit être entre 0 et ${max}`);
    return;
  }
  try {
    await fetch(`${API_PREFIX}/api/prof/copie/${id}/note-manuelle`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-prof-token': token },
      body: JSON.stringify({ note_manuelle: val })
    });
    closeModal('modal-copie');
    await loadData();
  } catch (e) {
    alert('Erreur : ' + e.message);
  }
}

async function supprimerCopie(id) {
  if (!confirm('⚠️ Voulez-vous vraiment supprimer définitivement cette copie ? Cette action est irréversible.')) return;
  try {
    await fetch(`${API_PREFIX}/api/prof/copie/${id}/reinitialiser`, {
      method: 'POST',
      headers: { 'x-prof-token': token }
    });
    closeModal('modal-copie');
    await loadData();
  } catch (e) {
    alert('Erreur : ' + e.message);
  }
}

async function forcerSoumission(id) {
  if (!confirm('Voulez-vous vraiment soumettre cette copie ? L\'élève ne pourra plus modifier ses réponses.')) return;
  try {
    await fetch(`${API_PREFIX}/api/prof/copie/${id}/forcer-soumission`, {
      method: 'POST',
      headers: { 'x-prof-token': token }
    });
    closeModal('modal-copie');
    await loadData();
  } catch (e) {
    alert('Erreur : ' + e.message);
  }
}

function closeModal(id) {
  document.getElementById(id).classList.add('hidden');
}

// ============================================================
// EXPORT CSV
// ============================================================
function exportCSV() {
  const url = `${API_PREFIX}/api/prof/export-csv?token=${encodeURIComponent(token)}`;
  window.location.href = url;
}

function exportCSVClasse(classe) {
  const url = `${API_PREFIX}/api/prof/export-csv?classe=${encodeURIComponent(classe)}&token=${encodeURIComponent(token)}`;
  window.location.href = url;
}

function imprimerReponses() {
  const classe = document.getElementById('filter-class').value;
  const params = new URLSearchParams({ token });
  if (classe) params.set('classe', classe);
  window.open(`${API_PREFIX}/api/prof/impression?${params}`, '_blank');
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
