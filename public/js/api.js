// ============================================================
//  API CLIENT - Communication avec le serveur
// ============================================================

const API = {
  async get(path) {
    const res = await fetch(path);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.json();
  },

  async post(path, data) {
    const res = await fetch(path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data || {})
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ error: `HTTP ${res.status}` }));
      throw new Error(err.error || `HTTP ${res.status}`);
    }
    return res.json();
  },

  // Storage local pour résilience hors-ligne
  saveLocal(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) { console.warn('LocalStorage error:', e); }
  },

  loadLocal(key, fallback = null) {
    try {
      const v = localStorage.getItem(key);
      return v ? JSON.parse(v) : fallback;
    } catch (e) { return fallback; }
  },

  removeLocal(key) {
    try { localStorage.removeItem(key); } catch (e) {}
  }
};

// Vérifier la connexion au serveur en continu
let serverOnline = true;
async function checkConnection() {
  const statusEl = document.getElementById('connection-status');
  try {
    await fetch('/api/ping', { method: 'GET', cache: 'no-cache' });
    if (!serverOnline) {
      serverOnline = true;
      if (statusEl) {
        statusEl.textContent = '● En ligne';
        statusEl.className = 'badge badge-success';
      }
    }
  } catch (e) {
    serverOnline = false;
    if (statusEl) {
      statusEl.textContent = '● Connexion perdue';
      statusEl.className = 'badge badge-danger';
    }
  }
}

if (typeof window !== 'undefined') {
  setInterval(checkConnection, 5000);
}
