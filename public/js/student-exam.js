// ============================================================
//  PAGE DU DEVOIR - Logique principale
// ============================================================

const API_PREFIX = window.API_PREFIX || '';
const PAGE_PREFIX = window.PAGE_PREFIX || '';

const session = JSON.parse(sessionStorage.getItem('exam_session') || 'null');
if (!session) {
  alert('Session expirée. Retour à l\'accueil.');
  window.location.href = `${PAGE_PREFIX}/student/`;
}

let config = null;
let reponses = session.reponses || {};
let timeLeft = session.temps_restant || 0;
let timerInterval = null;
let saveTimeout = null;
let submitting = false;
let totalQuestions = 0;
let questionsList = [];

// ============================================================
// INITIALISATION
// ============================================================
async function init() {
  document.getElementById('student-name').textContent = session.nom_eleve;
  document.getElementById('student-class').textContent = session.classe;

  try {
    config = await API.get(`${API_PREFIX}/api/config`);
    renderExam();
    startTimer();
    updateProgress();
    renderExerciceNav();

    // Sauvegarde automatique périodique
    setInterval(() => saveAnswers(), 10000);

    // Avertir si l'élève quitte la page
    window.addEventListener('beforeunload', (e) => {
      if (!submitting) {
        saveAnswers();
        e.preventDefault();
        e.returnValue = 'Voulez-vous vraiment quitter ? Vos réponses sont sauvegardées mais le devoir n\'est pas encore soumis.';
      }
    });
  } catch (e) {
    alert('Erreur de chargement : ' + e.message);
  }
}

// ============================================================
// TIMER
// ============================================================
function startTimer() {
  updateTimerDisplay();
  timerInterval = setInterval(() => {
    timeLeft--;
    updateTimerDisplay();

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      autoSubmit();
      return;
    }
  }, 1000);
}

function updateTimerDisplay() {
  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  document.getElementById('timer-display').textContent =
    `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  const timerEl = document.getElementById('timer');
  timerEl.classList.remove('warning', 'danger');
  if (timeLeft <= 60) timerEl.classList.add('danger');
  else if (timeLeft <= 300) timerEl.classList.add('warning');
}

// ============================================================
// RENDU DU DEVOIR
// ============================================================
function renderExam() {
  const container = document.getElementById('exam-content');
  container.innerHTML = '';
  questionsList = [];
  let globalQNum = 0;

  config.exercices.forEach((ex, exIdx) => {
    const section = document.createElement('section');
    section.className = 'exercice-section fade-in';
    section.id = `ex-${ex.id}`;

    let html = `
      <div class="exercice-header">
        <h2 class="exercice-title">${escapeHtml(ex.titre)}</h2>
        <div class="exercice-meta">
          <span class="badge badge-info">${ex.questions.length} question${ex.questions.length > 1 ? 's' : ''}</span>
          <span class="badge badge-neutral">${ex.points_total} pts</span>
        </div>
        <p class="exercice-consigne">${escapeHtml(ex.consigne)}</p>
      </div>
    `;

    ex.questions.forEach(q => {
      globalQNum++;
      questionsList.push(q.id);
      html += renderQuestion(q, globalQNum);
    });

    section.innerHTML = html;
    container.appendChild(section);
  });

  totalQuestions = globalQNum;

  // Section de soumission
  const submitSection = document.createElement('section');
  submitSection.className = 'submit-section fade-in';
  submitSection.innerHTML = `
    <h2>Vous avez terminé ?</h2>
    <p class="text-soft mt-1">Vérifiez bien toutes vos réponses avant de soumettre.</p>
    <div class="submit-summary mt-3">
      <span id="submit-summary-text">— / — questions répondues</span>
    </div>
    <br>
    <button class="btn btn-primary btn-large mt-2" onclick="confirmSubmit()">
      ✓ Soumettre le devoir
    </button>
  `;
  container.appendChild(submitSection);

  // Attacher les listeners après le rendu
  attachListeners();
  restoreAnswers();
}

function renderQuestion(q, num) {
  let html = `
    <div class="question" data-qid="${q.id}">
      <div class="question-header">
        <div class="question-enonce">
          <span class="question-num">Q${num}.</span>
          ${renderEnonce(q)}
        </div>
        <span class="question-points">${q.points} pt${q.points > 1 ? 's' : ''}</span>
      </div>
      <div class="question-body">
        ${renderQuestionBody(q)}
      </div>
    </div>
  `;
  return html;
}

function renderEnonce(q) {
  if (q.type === 'remplir_vide') {
    // Remplace ___ par un input
    return q.enonce
      .split('___')
      .map((part, i, arr) => {
        if (i === arr.length - 1) return escapeHtml(part);
        return escapeHtml(part) +
          `<input type="text" class="fill-input" data-qid="${q.id}" placeholder="...">`;
      })
      .join('');
  }
  return escapeHtml(q.enonce);
}

function renderQuestionBody(q) {
  switch (q.type) {
    case 'qcm':
      return renderQCM(q, false);
    case 'qcm_multiple':
      return renderQCM(q, true);
    case 'vrai_faux':
      return renderVraiFaux(q);
    case 'remplir_vide':
      return '';  // l'input est dans l'énoncé
    case 'association':
      return renderAssociation(q);
    case 'ordre':
      return renderOrdre(q);
    case 'ouverte':
      return renderOuverte(q);
    default:
      return `<em>Type de question inconnu : ${q.type}</em>`;
  }
}

function renderQCM(q, multiple) {
  const letters = 'ABCDEFGH';
  const inputType = multiple ? 'checkbox' : 'radio';
  let html = '<div class="options">';
  q.options.forEach((opt, i) => {
    html += `
      <label class="option" data-qid="${q.id}" data-value="${i}">
        <input type="${inputType}" name="q_${q.id}" value="${i}">
        <span><span class="option-letter">${letters[i]}.</span>${escapeHtml(opt)}</span>
      </label>
    `;
  });
  html += '</div>';
  return html;
}

function renderVraiFaux(q) {
  return `
    <div class="vf-buttons">
      <button type="button" class="vf-btn" data-qid="${q.id}" data-value="true">✓ Vrai</button>
      <button type="button" class="vf-btn" data-qid="${q.id}" data-value="false">✗ Faux</button>
    </div>
  `;
}

function renderAssociation(q) {
  let html = '<div class="association-table">';
  q.gauche.forEach((item, i) => {
    html += `
      <div class="assoc-row">
        <div class="assoc-left"><strong>${i + 1}.</strong> ${escapeHtml(item)}</div>
        <select class="assoc-right" data-qid="${q.id}" data-index="${i}">
          <option value="">— Choisir —</option>
          ${q.droite.map((d, j) => `<option value="${j}">${escapeHtml(d)}</option>`).join('')}
        </select>
      </div>
    `;
  });
  html += '</div>';
  return html;
}

function renderOrdre(q) {
  let html = `<div class="order-list" data-qid="${q.id}">`;
  q.elements.forEach((el, i) => {
    html += `
      <div class="order-item" draggable="true" data-original-index="${i}">
        <span class="order-handle">⋮⋮</span>
        <span class="order-num"></span>
        <span class="order-text">${escapeHtml(el)}</span>
        <div class="order-buttons">
          <button class="order-btn btn-up" type="button" title="Monter">▲</button>
          <button class="order-btn btn-down" type="button" title="Descendre">▼</button>
        </div>
      </div>
    `;
  });
  html += '</div>';
  return html;
}

function renderOuverte(q) {
  return `
    <div class="open-question">
      <textarea class="textarea open-input" data-qid="${q.id}"
                rows="${q.lignes || 3}"
                placeholder="Tapez votre réponse ici..."></textarea>
      <div class="info-note">ℹ️ Cette question sera corrigée manuellement par votre professeur.</div>
    </div>
  `;
}

// ============================================================
// ATTACHER LES LISTENERS
// ============================================================
function attachListeners() {
  // QCM
  document.querySelectorAll('.option input').forEach(input => {
    input.addEventListener('change', (e) => {
      const label = e.target.closest('.option');
      const qid = label.dataset.qid;
      const isMulti = input.type === 'checkbox';

      if (isMulti) {
        const checked = document.querySelectorAll(`input[name="q_${qid}"]:checked`);
        reponses[qid] = Array.from(checked).map(c => parseInt(c.value));
      } else {
        // Mettre à jour les classes visuelles
        document.querySelectorAll(`.option[data-qid="${qid}"]`).forEach(opt => {
          opt.classList.remove('selected');
        });
        label.classList.add('selected');
        reponses[qid] = parseInt(input.value);
      }
      onAnswerChange();
    });

    // Pour les checkboxes : maintenir l'apparence
    if (input.type === 'checkbox') {
      input.addEventListener('change', (e) => {
        e.target.closest('.option').classList.toggle('selected', e.target.checked);
      });
    }
  });

  // Vrai/Faux
  document.querySelectorAll('.vf-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const qid = btn.dataset.qid;
      const value = btn.dataset.value === 'true';
      document.querySelectorAll(`.vf-btn[data-qid="${qid}"]`).forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      reponses[qid] = value;
      onAnswerChange();
    });
  });

  // Remplir le vide
  document.querySelectorAll('.fill-input').forEach(input => {
    input.addEventListener('input', () => {
      reponses[input.dataset.qid] = input.value;
      onAnswerChange();
    });
  });

  // Association
  document.querySelectorAll('.assoc-right').forEach(sel => {
    sel.addEventListener('change', () => {
      const qid = sel.dataset.qid;
      if (!Array.isArray(reponses[qid])) reponses[qid] = [];
      const idx = parseInt(sel.dataset.index);
      reponses[qid][idx] = sel.value === '' ? null : parseInt(sel.value);
      onAnswerChange();
    });
  });

  // Ordre - boutons up/down
  document.querySelectorAll('.order-list').forEach(list => {
    const qid = list.dataset.qid;

    list.querySelectorAll('.btn-up').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.order-item');
        if (item.previousElementSibling) {
          list.insertBefore(item, item.previousElementSibling);
          updateOrderAnswer(qid);
        }
      });
    });

    list.querySelectorAll('.btn-down').forEach(btn => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.order-item');
        if (item.nextElementSibling) {
          list.insertBefore(item.nextElementSibling, item);
          updateOrderAnswer(qid);
        }
      });
    });

    // Drag & drop
    let dragSrc = null;
    list.querySelectorAll('.order-item').forEach(item => {
      item.addEventListener('dragstart', () => {
        dragSrc = item;
        item.classList.add('dragging');
      });
      item.addEventListener('dragend', () => {
        item.classList.remove('dragging');
        list.querySelectorAll('.order-item').forEach(i => i.classList.remove('drag-over'));
      });
      item.addEventListener('dragover', (e) => {
        e.preventDefault();
        if (item !== dragSrc) item.classList.add('drag-over');
      });
      item.addEventListener('dragleave', () => item.classList.remove('drag-over'));
      item.addEventListener('drop', (e) => {
        e.preventDefault();
        if (dragSrc && dragSrc !== item) {
          const rect = item.getBoundingClientRect();
          const before = e.clientY < rect.top + rect.height / 2;
          list.insertBefore(dragSrc, before ? item : item.nextElementSibling);
          updateOrderAnswer(qid);
        }
        item.classList.remove('drag-over');
      });
    });

    updateOrderAnswer(qid);
  });

  // Ouverte
  document.querySelectorAll('.open-input').forEach(ta => {
    ta.addEventListener('input', () => {
      reponses[ta.dataset.qid] = ta.value;
      onAnswerChange();
    });
  });
}

function updateOrderAnswer(qid) {
  const list = document.querySelector(`.order-list[data-qid="${qid}"]`);
  const items = Array.from(list.querySelectorAll('.order-item'));
  reponses[qid] = items.map(it => parseInt(it.dataset.originalIndex));
  items.forEach((it, i) => {
    it.querySelector('.order-num').textContent = (i + 1) + '.';
  });
  onAnswerChange();
}

// ============================================================
// RESTAURER LES RÉPONSES (en cas de reprise)
// ============================================================
function restoreAnswers() {
  for (const [qid, val] of Object.entries(reponses)) {
    if (val === null || val === undefined) continue;

    // QCM simple
    const radio = document.querySelector(`input[name="q_${qid}"][value="${val}"]`);
    if (radio && radio.type === 'radio') {
      radio.checked = true;
      radio.closest('.option').classList.add('selected');
    }
    // QCM multiple
    if (Array.isArray(val)) {
      val.forEach(v => {
        const cb = document.querySelector(`input[name="q_${qid}"][value="${v}"][type="checkbox"]`);
        if (cb) {
          cb.checked = true;
          cb.closest('.option').classList.add('selected');
        }
      });
    }
    // Vrai/Faux
    const vf = document.querySelector(`.vf-btn[data-qid="${qid}"][data-value="${val}"]`);
    if (vf) vf.classList.add('selected');

    // Remplir
    const fill = document.querySelector(`.fill-input[data-qid="${qid}"]`);
    if (fill && typeof val === 'string') fill.value = val;

    // Ouverte
    const open = document.querySelector(`.open-input[data-qid="${qid}"]`);
    if (open && typeof val === 'string') open.value = val;

    // Association
    if (Array.isArray(val)) {
      document.querySelectorAll(`.assoc-right[data-qid="${qid}"]`).forEach(sel => {
        const idx = parseInt(sel.dataset.index);
        if (val[idx] !== undefined && val[idx] !== null) {
          sel.value = val[idx];
        }
      });
    }

    // Ordre - réorganiser
    const orderList = document.querySelector(`.order-list[data-qid="${qid}"]`);
    if (orderList && Array.isArray(val)) {
      const items = Array.from(orderList.querySelectorAll('.order-item'));
      // val contient les originalIndex dans le nouvel ordre
      val.forEach(originalIdx => {
        const item = items.find(i => parseInt(i.dataset.originalIndex) === originalIdx);
        if (item) orderList.appendChild(item);
      });
      updateOrderAnswer(qid);
    }
  }
  updateProgress();
}

// ============================================================
// PROGRESSION
// ============================================================
function updateProgress() {
  const grid = document.getElementById('progress-grid');
  grid.innerHTML = '';
  let answered = 0;

  questionsList.forEach((qid, i) => {
    const isAnswered = isQuestionAnswered(qid);
    if (isAnswered) answered++;

    const dot = document.createElement('div');
    dot.className = 'progress-dot' + (isAnswered ? ' answered' : '');
    dot.textContent = i + 1;
    dot.title = `Question ${i + 1}` + (isAnswered ? ' (répondue)' : '');
    dot.onclick = () => {
      const el = document.querySelector(`.question[data-qid="${qid}"]`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };
    grid.appendChild(dot);
  });

  document.getElementById('progress-text').textContent =
    `${answered} / ${totalQuestions} questions répondues`;

  const summaryText = document.getElementById('submit-summary-text');
  if (summaryText) {
    summaryText.textContent = `${answered} / ${totalQuestions} questions répondues`;
  }
}

function isQuestionAnswered(qid) {
  const v = reponses[qid];
  if (v === undefined || v === null) return false;
  if (typeof v === 'string') return v.trim().length > 0;
  if (Array.isArray(v)) {
    if (v.length === 0) return false;
    return v.some(x => x !== null && x !== undefined && x !== '');
  }
  return true;
}

function renderExerciceNav() {
  const nav = document.getElementById('exercice-nav');
  let html = '';
  config.exercices.forEach((ex, i) => {
    html += `
      <a href="#ex-${ex.id}" style="display: block; padding: 0.4rem 0; color: var(--color-ink-soft); text-decoration: none; border-bottom: 1px solid var(--color-line);">
        <strong>${i + 1}.</strong> ${escapeHtml(ex.titre.replace(/^Exercice \d+\s*:\s*/i, ''))}
      </a>
    `;
  });
  nav.innerHTML = html;
}

// ============================================================
// SAUVEGARDE
// ============================================================
function onAnswerChange() {
  updateProgress();
  // Debounce la sauvegarde
  if (saveTimeout) clearTimeout(saveTimeout);
  saveTimeout = setTimeout(() => saveAnswers(), 1000);
}

async function saveAnswers() {
  if (submitting) return;
  const statusEl = document.getElementById('save-status');
  statusEl.classList.remove('error');
  statusEl.classList.add('saving');
  statusEl.querySelector('span').textContent = 'Sauvegarde...';

  try {
    await API.post(`${API_PREFIX}/api/session/sauvegarder`, {
      session_id: session.session_id,
      reponses,
      temps_restant: timeLeft
    });
    statusEl.classList.remove('saving', 'error');
    statusEl.querySelector('span').textContent = 'Sauvegardé ✓';

    // Sauvegarde locale en backup
    API.saveLocal('exam_backup_' + session.session_id, {
      reponses,
      timeLeft,
      timestamp: Date.now()
    });
  } catch (e) {
    statusEl.classList.remove('saving');
    statusEl.classList.add('error');
    statusEl.querySelector('span').textContent = 'Erreur de sauvegarde';
    console.error('Save error:', e);
  }
}

// ============================================================
// SOUMISSION
// ============================================================
function confirmSubmit() {
  const answered = questionsList.filter(q => isQuestionAnswered(q)).length;
  const unanswered = totalQuestions - answered;

  const warningEl = document.getElementById('modal-submit-warning');
  if (unanswered > 0) {
    warningEl.classList.remove('hidden');
    warningEl.innerHTML = `<strong>⚠️ Attention :</strong> Il vous reste ${unanswered} question${unanswered > 1 ? 's' : ''} sans réponse. Vous pouvez quand même soumettre, mais ces points seront perdus.`;
  } else {
    warningEl.classList.add('hidden');
  }

  document.getElementById('modal-submit-text').textContent =
    `Vous avez répondu à ${answered} / ${totalQuestions} questions. Une fois soumis, vous ne pourrez plus modifier vos réponses.`;

  document.getElementById('modal-submit').classList.remove('hidden');
}

function closeModal(id) {
  document.getElementById(id).classList.add('hidden');
}

async function doSubmit() {
  if (submitting) return;
  submitting = true;
  const btn = document.getElementById('btn-confirm-submit');
  btn.disabled = true;
  btn.textContent = 'Soumission en cours...';

  try {
    // Sauvegarder une dernière fois
    await API.post(`${API_PREFIX}/api/session/sauvegarder`, {
      session_id: session.session_id,
      reponses,
      temps_restant: timeLeft
    });

    const result = await API.post(`${API_PREFIX}/api/session/soumettre`, {
      session_id: session.session_id,
      reponses
    });

    clearInterval(timerInterval);
    API.removeLocal('current_session');
    API.removeLocal('exam_backup_' + session.session_id);

    closeModal('modal-submit');
    showResult(result);
  } catch (e) {
    alert('Erreur lors de la soumission : ' + e.message);
    btn.disabled = false;
    btn.textContent = 'Confirmer la soumission';
    submitting = false;
  }
}

async function autoSubmit() {
  document.getElementById('modal-timeout').classList.remove('hidden');
  setTimeout(async () => {
    submitting = true;
    try {
      const result = await API.post(`${API_PREFIX}/api/session/soumettre`, {
        session_id: session.session_id,
        reponses
      });
      API.removeLocal('current_session');
      closeModal('modal-timeout');
      showResult(result);
    } catch (e) {
      alert('Erreur : ' + e.message);
    }
  }, 2500);
}

function showResult(result) {
  document.getElementById('result-name').textContent =
    `${session.nom_eleve} — ${session.classe}`;

  const score = result.note_auto;
  const total = result.note_totale_possible;
  const auto_max = total - (result.note_manuelle_max || 0);

  document.getElementById('result-score').innerHTML = result.note_manuelle_max > 0
    ? `${score}<small>/${auto_max}</small>`
    : `${score}<small>/${total}</small>`;

  document.getElementById('result-message').textContent = result.message;
  document.getElementById('modal-result').classList.remove('hidden');
}

function exitExam() {
  sessionStorage.removeItem('exam_session');
  window.location.href = `${PAGE_PREFIX}/student/`;
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

init();
