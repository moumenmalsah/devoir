// ============================================================
//  SERVEUR PRINCIPAL - Plateforme de devoir multi-niveaux
//  Profiles : 3APIC (/), TCSF (/tcsf), TCLF (/tclf), 2APIC (/2apic)
// ============================================================

const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const fs = require('fs');
const Database = require('better-sqlite3');
const config = require('./config');
const configTcsf = require('./config-tcsf');
const configTclf = require('./config-tclf');
const config2Apic = require('./config-2apic');
const creerRoutesProfil = require('./profile-routes');

const app = express();
const PORT = process.env.PORT || 3000;

// ---- Middleware ----
app.use(bodyParser.json({ limit: '5mb' }));
app.use(bodyParser.urlencoded({ extended: true }));

// ---- Auth HTTP de base (pour tunnel public) ----
const authCfg = config.auth_ngrok;
if (authCfg && authCfg.enabled) {
  const { username, password } = authCfg;
  app.use((req, res, next) => {
    const auth = req.headers['authorization'];
    if (!auth) return res.status(401).setHeader('WWW-Authenticate', 'Basic realm="Devoir"').end();
    const base64 = auth.split(' ')[1];
    const decoded = Buffer.from(base64, 'base64').toString('utf-8');
    const [user, pass] = decoded.split(':');
    if (user === username && pass === password) return next();
    res.status(401).setHeader('WWW-Authenticate', 'Basic realm="Devoir"').end();
  });
}

// ---- Fichiers statiques ----
app.use(express.static(path.join(__dirname, '..', 'public')));

// ---- Répertoire des bases de données ----
const dataDir = path.join(__dirname, '..', 'data');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

// ---- Initialisation des profils ----
function ouvrirBase(nom) {
  const db = new Database(path.join(dataDir, `devoir_${nom}.db`));
  db.pragma('journal_mode = WAL');
  return db;
}

const profils = [
  { nom: '3apic', basePath: '', config, db: ouvrirBase('3apic') },
  { nom: 'tcsf', basePath: '/tcsf', config: configTcsf, db: ouvrirBase('tcsf') },
  { nom: 'tclf', basePath: '/tclf', config: configTclf, db: ouvrirBase('tclf') },
  { nom: '2apic', basePath: '/2apic', config: config2Apic, db: ouvrirBase('2apic') }
];

// Créer les routes pour chaque profil
const infos = profils.map(p => creerRoutesProfil(app, p.basePath, p.config, p.db, dataDir, p.nom));

// ---- Routes statiques profils ----
app.use('/tcsf', express.static(path.join(__dirname, '..', 'public', 'tcsf')));
app.use('/tclf', express.static(path.join(__dirname, '..', 'public', 'tclf')));
app.use('/2apic', express.static(path.join(__dirname, '..', 'public', '2apic')));

// ---- Ping global ----
app.get('/api/ping', (req, res) => {
  res.json({ ok: true, time: Date.now() });
});

// ---- Page d'accueil ----
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});
app.get('/student', (req, res) => res.redirect('/student/'));
app.get('/teacher', (req, res) => res.redirect('/teacher/'));

// ---- Démarrage ----
app.listen(PORT, '0.0.0.0', () => {
  console.log('\n╔════════════════════════════════════════════════════════════╗');
  console.log('║  PLATEFORME DE DEVOIR - Multi-niveaux                    ║');
  console.log('╠════════════════════════════════════════════════════════════╣');
  console.log('║  Serveur démarré avec succès ✓                           ║');
  console.log('╠════════════════════════════════════════════════════════════╣');
  console.log('║  📱 PROFILS ACTIFS :                                      ║');

  for (const info of infos) {
    const p = info.path || '(racine)';
    console.log(`║    ${p.padEnd(55)}║`);
    console.log(`║    ${info.nom.padEnd(55)}║`);
    console.log(`║    Durée: ${info.duree} min  |  Note: ${info.note} pts${' '.repeat(28)}║`);
    console.log('║    ──────────────────────────────────────────────────   ║');
  }

  console.log('║                                                            ║');
  console.log('║  📱 LIENS ÉLÈVES (locaux) :                               ║');

  const ips = [];
  const interfaces = require('os').networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      if (iface.family === 'IPv4' && !iface.internal) ips.push(iface.address);
    }
  }

  ips.forEach(ip => {
    profils.forEach(p => {
      const suffix = p.basePath ? `${p.basePath}/student/` : 'student/';
      const url = `http://${ip}:${PORT}/${suffix}`;
      console.log(`║    ${url.padEnd(56)}║`);
    });
  });

  console.log('║                                                            ║');
  console.log('║  👨‍🏫 LIENS PROFESSEUR :                                   ║');
  ips.forEach(ip => {
    profils.forEach(p => {
      const suffix = p.basePath ? `${p.basePath}/teacher/` : 'teacher/';
      const url = `http://${ip}:${PORT}/${suffix}`;
      console.log(`║    ${url.padEnd(56)}║`);
    });
  });

  console.log('║                                                            ║');
  console.log('║  💻 LOCAL :                                                ║');
  console.log(`║    http://localhost:${PORT}/student/${' '.repeat(38)}║`);
  console.log(`║    http://localhost:${PORT}/teacher/${' '.repeat(38)}║`);
  console.log(`║    http://localhost:${PORT}/tcsf/student/${' '.repeat(34)}║`);
  console.log(`║    http://localhost:${PORT}/tcsf/teacher/${' '.repeat(34)}║`);
  console.log(`║    http://localhost:${PORT}/tclf/student/${' '.repeat(34)}║`);
  console.log(`║    http://localhost:${PORT}/tclf/teacher/${' '.repeat(34)}║`);
  console.log(`║    http://localhost:${PORT}/2apic/student/${' '.repeat(34)}║`);
  console.log(`║    http://localhost:${PORT}/2apic/teacher/${' '.repeat(34)}║`);
  console.log('╠════════════════════════════════════════════════════════════╣');
  console.log(`║  🔑 Mot de passe prof : ${config.mot_de_passe_prof.padEnd(37)}║`);
  console.log('╚════════════════════════════════════════════════════════════╝');
  console.log('\nAppuyez sur Ctrl+C pour arrêter le serveur.\n');
});
