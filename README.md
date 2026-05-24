# 📝 Plateforme de Devoir de Synthèse — 2ème Année APIC

Plateforme complète pour faire passer un devoir de synthèse aux élèves de 2ème APIC sur ordinateurs, en réseau local (Wi-Fi de la salle).

---

## ✨ Fonctionnalités

### Pour les élèves
- 🏠 **Page d'accueil** : choix de la classe → choix du nom → confirmation
- ⏱️ **Compte à rebours** de 55 minutes (configurable) visible en permanence
- 💾 **Sauvegarde automatique** toutes les 10 secondes (résiliente aux coupures)
- 🔒 **Verrouillage après soumission** : impossible de modifier les réponses
- 🔁 **Reprise de session** : si l'élève rafraîchit, il retrouve ses réponses + le temps restant
- 📱 **Responsive** : fonctionne sur PC, tablette et téléphone

### Types d'exercices supportés
| Type | Description |
|------|-------------|
| `qcm` | QCM à choix unique |
| `qcm_multiple` | QCM à choix multiples |
| `vrai_faux` | Vrai / Faux |
| `remplir_vide` | Remplir les espaces vides (avec gestion des accents et majuscules) |
| `association` | Faire correspondre deux colonnes |
| `ordre` | Remettre des éléments dans l'ordre (drag & drop + boutons) |
| `ouverte` | Question à réponse libre (correction manuelle par le prof) |

### Pour le professeur
- 📊 **Tableau de bord en temps réel** (rafraîchi toutes les 5 sec)
- 👁️ **Vue détaillée** de chaque copie avec la correction
- ✏️ **Correction manuelle** des questions ouvertes
- 📥 **Export CSV** des notes pour Excel/Google Sheets
- 🔄 **Forcer la soumission** d'une copie (si élève a oublié)
- 🔐 **Protection par mot de passe**

### Sécurité
- Toutes les données restent **localement** sur l'ordinateur du professeur
- Base de données SQLite (1 seul fichier `data/devoir.db`)
- Pas d'envoi sur Internet
- L'élève ne peut pas accéder à la correction avant soumission
- Les bonnes réponses ne sont pas envoyées au navigateur de l'élève

---

## 🚀 Installation rapide

### 1. Prérequis
Installer **Node.js** (version 16 ou supérieure) sur l'ordinateur du professeur :
👉 https://nodejs.org/fr/

Vérifier l'installation :
```bash
node --version
npm --version
```

### 2. Installer les dépendances
Ouvrir un terminal dans le dossier du projet et lancer :
```bash
npm install
```

### 3. Lancer le serveur
```bash
npm start
```

Vous verrez s'afficher quelque chose comme :
```
╔════════════════════════════════════════════════════════════╗
║  PLATEFORME DE DEVOIR - 2ème APIC                          ║
║  Devoir de Synthèse - 2ème Année APIC                      ║
╠════════════════════════════════════════════════════════════╣
║  Serveur démarré avec succès ✓                             ║
╠════════════════════════════════════════════════════════════╣
║  📱 LIENS POUR LES ÉLÈVES :                                ║
║    http://192.168.1.42:3000/student/                       ║
║                                                            ║
║  👨‍🏫 LIEN POUR LE PROFESSEUR :                              ║
║    http://192.168.1.42:3000/teacher/                       ║
╚════════════════════════════════════════════════════════════╝
```

### 4. Donner l'adresse aux élèves
Les élèves ouvrent un navigateur sur leur ordinateur (Chrome, Firefox...) et tapent :
```
http://[ADRESSE_IP_DU_PROF]:3000/student/
```

Exemple : `http://192.168.1.42:3000/student/`

> 💡 **Astuce** : écrivez l'adresse au tableau. Tous les ordinateurs doivent être sur le **même réseau Wi-Fi** que celui du professeur.

---

## ⚙️ Configuration du devoir

Tout le contenu du devoir se trouve dans **un seul fichier** :

📁 `server/config.js`

### Modifier les classes et élèves

```javascript
classes: {
  "2APIC-1": [
    "Ahmed BENALI",
    "Fatima ZAHRAOUI",
    "Karim EL HASSANI",
    // ... ajoutez tous vos élèves
  ],
  "2APIC-2": [
    "...",
  ]
}
```

### Modifier les questions

Chaque question a la structure suivante :

#### QCM (choix unique)
```javascript
{
  id: "q1_1",                      // identifiant unique
  type: "qcm",
  enonce: "Qu'est-ce qu'un algorithme ?",
  points: 1,
  options: [
    "Une suite d'instructions ordonnées",
    "Un langage de programmation",
    "Un logiciel",
    "Un matériel"
  ],
  reponse_correcte: 0   // index de la bonne réponse (commence à 0)
}
```

#### Vrai / Faux
```javascript
{
  id: "q2_1",
  type: "vrai_faux",
  enonce: "Un algorithme doit toujours se terminer.",
  points: 0.5,
  reponse_correcte: true   // ou false
}
```

#### Remplir le vide
Utilisez `___` (3 underscores) à l'emplacement à remplir.
```javascript
{
  id: "q3_1",
  type: "remplir_vide",
  enonce: "Un ___ est une suite d'instructions ordonnées.",
  points: 1,
  reponses_correctes: ["algorithme", "algorithm"]  // plusieurs orthographes acceptées
}
```
*Note : la casse et les accents sont automatiquement ignorés.*

#### Association
```javascript
{
  id: "q4_1",
  type: "association",
  enonce: "Associez chaque mot à sa définition :",
  points: 3,
  gauche: ["Algorithme", "Variable", "Boucle"],
  droite: [
    "Suite ordonnée d'instructions",
    "Emplacement mémoire",
    "Répétition d'instructions"
  ],
  reponse_correcte: [0, 1, 2]   // gauche[0] <-> droite[0], etc.
}
```

#### Ordre
```javascript
{
  id: "q5_1",
  type: "ordre",
  enonce: "Remettez dans l'ordre les étapes d'un algorithme :",
  points: 2,
  elements: [
    "Lire le nombre A",
    "Lire le nombre B",
    "Calculer S = A + B",
    "Afficher S"
  ],
  reponse_correcte: [0, 1, 2, 3]   // ordre attendu (indices originaux)
}
```

#### Question ouverte
```javascript
{
  id: "q6_1",
  type: "ouverte",
  enonce: "Donnez la différence entre une variable et une constante.",
  points: 1.5,
  lignes: 3    // hauteur du textarea
}
```
*Ces questions sont corrigées manuellement par le professeur.*

### Changer le mot de passe professeur
```javascript
mot_de_passe_prof: "mon_nouveau_mdp"
```

### Changer la durée
```javascript
devoir: {
  duree_minutes: 55,    // changez ici
  note_totale: 20,      // somme des points
  // ...
}
```

---

## 👨‍🏫 Guide d'utilisation pour le professeur

### Le jour du devoir

1. **Préparer le devoir** : modifier `server/config.js` avec vos vraies questions et vos vrais élèves.

2. **Démarrer le serveur** : `npm start`

3. **Noter l'adresse IP affichée** dans le terminal (ex: `192.168.1.42:3000`).

4. **Ouvrir le tableau de bord** : aller sur `http://localhost:3000/teacher/` et se connecter avec le mot de passe.

5. **Donner l'adresse aux élèves** : par exemple écrire au tableau :
   ```
   http://192.168.1.42:3000/student/
   ```

6. **Suivre en temps réel** depuis le tableau de bord :
   - Voir qui s'est connecté
   - Voir le statut (en cours / soumis)
   - Voir les notes au fur et à mesure des soumissions

7. **Corriger les questions ouvertes** :
   - Cliquer sur "Voir" pour une copie
   - Saisir la note dans le champ "Note manuelle"
   - Cliquer sur "Enregistrer"

8. **Exporter les notes** : bouton "📥 Exporter CSV" en haut à droite.

### Récupérer les données après le devoir
Toutes les données sont dans **un seul fichier** :
```
data/devoir.db
```
Faites une copie de sauvegarde après chaque devoir !

---

## 🛟 Dépannage

### Les élèves ne peuvent pas se connecter
- Vérifier que tous les ordinateurs sont sur le **même Wi-Fi**.
- Désactiver temporairement le **pare-feu Windows** sur l'ordinateur du prof, ou ajouter une exception pour Node.js.
- Tester depuis l'ordinateur du prof : `http://localhost:3000/student/` doit fonctionner.

### Trouver l'adresse IP manuellement
**Windows** (cmd) :
```
ipconfig
```
Cherchez "Adresse IPv4" dans le résultat.

**Mac/Linux** :
```
ifconfig
```

### Un élève a un problème (rafraîchissement, crash...)
- Ses réponses sont **automatiquement sauvegardées**. Il peut revenir sur l'adresse, choisir sa classe et son nom, et il reprendra exactement où il en était (timer compris).
- Si nécessaire, le professeur peut **réinitialiser une copie** en supprimant la ligne correspondante de la base de données SQLite.

### Le serveur ne démarre pas
- Vérifier que le port 3000 n'est pas déjà utilisé.
- Changer le port : `PORT=4000 npm start`

---

## 📁 Structure du projet

```
devoir-2apic-synthese/
├── package.json                # Dépendances Node.js
├── server/
│   ├── index.js                # Serveur Express + API
│   └── config.js               # ⭐ Configuration (à éditer)
├── public/
│   ├── css/
│   │   ├── main.css            # Styles communs
│   │   ├── student.css         # Styles élève
│   │   └── teacher.css         # Styles prof
│   ├── js/
│   │   ├── api.js              # Client API
│   │   ├── student-home.js     # Page d'accueil élève
│   │   ├── student-exam.js     # Page du devoir
│   │   └── teacher.js          # Interface prof
│   ├── student/
│   │   ├── index.html          # Accueil élève
│   │   └── exam.html           # Devoir
│   └── teacher/
│       └── index.html          # Tableau de bord
└── data/
    └── devoir.db               # Base de données (générée auto)
```

---

## 📝 Licence et crédits

Plateforme développée pour les professeurs d'informatique au Maroc.
Libre d'utilisation et de modification pour un usage pédagogique.

**Bon devoir à vos élèves ! 🎓**
