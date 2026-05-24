// ============================================================
//  PAGE D'ACCUEIL ÉLÈVE - Sélection classe et nom
// ============================================================

const API_PREFIX = window.API_PREFIX || '';
const PAGE_PREFIX = window.PAGE_PREFIX || '';

let config = null;
let selectedClass = null;
let selectedName = null;
let elevesData = [];

function goToStep(step) {
  document.querySelectorAll('.step').forEach(s => s.classList.add('hidden'));
  const el = document.getElementById(`step-${step}`);
  if (el) {
    el.classList.remove('hidden');
    el.classList.add('fade-in');
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function init() {
  try {
    config = await API.get(`${API_PREFIX}/api/config`);

    document.getElementById('devoir-titre').textContent = config.devoir.titre;
    document.getElementById('brand-title').textContent = config.devoir.titre;
    document.getElementById('brand-sub').textContent =
      `${config.devoir.matiere} — ${config.devoir.annee_scolaire}`;
    document.getElementById('devoir-info').textContent =
      `${config.devoir.etablissement} • ${config.devoir.professeur}`;
    document.getElementById('info-duree').textContent = `${config.devoir.duree_minutes} min`;
    document.getElementById('info-note').textContent = `${config.devoir.note_totale} pts`;
    document.getElementById('info-matiere').textContent = config.devoir.matiere;

    renderClasses();

    // Si une session est sauvegardée localement, proposer la reprise
    const saved = API.loadLocal('current_session');
    if (saved && saved.session_id) {
      // Vérifier si la session existe toujours et n'est pas soumise
      try {
        const start = await API.post(`${API_PREFIX}/api/session/demarrer`, {
          classe: saved.classe,
          nom_eleve: saved.nom_eleve
        });
        if (start.reprise) {
          if (confirm(`Une session en cours a été trouvée pour ${saved.nom_eleve} (${saved.classe}). Voulez-vous la reprendre ?`)) {
            sessionStorage.setItem('exam_session', JSON.stringify({
              ...start,
              classe: saved.classe,
              nom_eleve: saved.nom_eleve
            }));
            window.location.href = `${PAGE_PREFIX}/student/exam.html`;
            return;
          }
        }
      } catch (e) {
        if (e.message && e.message.includes('déjà soumis')) {
          API.removeLocal('current_session');
        }
      }
    }
  } catch (e) {
    alert('Erreur de chargement : ' + e.message);
  }
}

function renderClasses() {
  const list = document.getElementById('class-list');
  list.innerHTML = '';
  config.classes.forEach(cls => {
    const btn = document.createElement('button');
    btn.className = 'class-card';
    btn.textContent = cls;
    btn.onclick = () => selectClass(cls);
    list.appendChild(btn);
  });
}

async function selectClass(cls) {
  selectedClass = cls;
  document.getElementById('selected-class').textContent = cls;
  try {
    elevesData = await API.get(`${API_PREFIX}/api/eleves/${encodeURIComponent(cls)}`);
    renderNames(elevesData);
    goToStep('name');
  } catch (e) {
    alert('Erreur : ' + e.message);
  }
}

function renderNames(list) {
  const container = document.getElementById('name-list');
  container.innerHTML = '';
  list.forEach(eleve => {
    const btn = document.createElement('button');
    btn.className = 'name-card';
    const isDisabled = eleve.statut === 'soumis';
    if (isDisabled) btn.classList.add('disabled');

    let statusBadge = '';
    if (eleve.statut === 'soumis') {
      statusBadge = '<span class="name-status badge badge-success">✓ Soumis</span>';
    } else if (eleve.statut === 'en_cours') {
      statusBadge = '<span class="name-status badge badge-warning">⏳ En cours</span>';
    }

    btn.innerHTML = `<span>${eleve.nom}</span>${statusBadge}`;
    btn.disabled = isDisabled;
    if (!isDisabled) {
      btn.onclick = () => selectName(eleve.nom);
    }
    container.appendChild(btn);
  });
}

document.getElementById('search-name').addEventListener('input', (e) => {
  const q = e.target.value.toLowerCase().trim();
  if (!q) return renderNames(elevesData);
  const filtered = elevesData.filter(el => el.nom.toLowerCase().includes(q));
  renderNames(filtered);
});

function selectName(nom) {
  selectedName = nom;
  document.getElementById('confirm-class').textContent = selectedClass;
  document.getElementById('confirm-name').textContent = nom;
  document.getElementById('confirm-duree').textContent = `${config.devoir.duree_minutes} minutes`;
  goToStep('confirm');
}

document.getElementById('btn-start').addEventListener('click', async () => {
  const btn = document.getElementById('btn-start');
  btn.disabled = true;
  btn.textContent = '⏳ Démarrage...';

  try {
    const result = await API.post(`${API_PREFIX}/api/session/demarrer`, {
      classe: selectedClass,
      nom_eleve: selectedName
    });

    const sessionData = {
      ...result,
      classe: selectedClass,
      nom_eleve: selectedName
    };

    sessionStorage.setItem('exam_session', JSON.stringify(sessionData));
    API.saveLocal('current_session', {
      session_id: result.session_id,
      classe: selectedClass,
      nom_eleve: selectedName
    });

    window.location.href = `${PAGE_PREFIX}/student/exam.html`;
  } catch (e) {
    alert('Erreur : ' + e.message);
    btn.disabled = false;
    btn.textContent = '🚀 Démarrer le devoir';
  }
});

init();
