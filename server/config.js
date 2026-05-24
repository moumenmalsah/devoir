// ============================================================
//  CONFIGURATION DU DEVOIR Nº 3 S2 - 3ème APIC
//  Thèmes : Programmation XLOGO & Tableur Excel
// ============================================================

module.exports = {
  // ---- Informations générales ----
  devoir: {
    titre: "Devoir Nº 3 - Second Semestre 3APIC",
    matiere: "Informatique",
    duree_minutes: 15,
    note_totale: 20,
    annee_scolaire: "2025/2026",
    etablissement: "Lycée Hassi Berkane",
    professeur: "Pr. Malsah Moumen"
  },

  // ---- Liste des classes et leurs élèves ----
  classes: {
    "3APIC-1": [
      "صلحي فدوي",
      "حدوشي طارق",
      "القضاوي أحلام",
      "رحوية فاطمة الزهراء",
      "فكروني محمد"
    ],
    "3APIC-2": [
      "لمطالسي رميساء",
      "الصغير عبد الله",
      "الصنوبري محمد",
      "دالي ليلي",
      "فاتحي محمد",
      "السالمي حمزة",
      "الحمدي يوسف",
      "زريوح ياسر",
      "دالي انس",
      "لمطالسي آية",
      "لمطالسي زكرياء",
      "العادل عز الدين",
      "بشيري ملاك",
      "الكوش خديجة",
      "الزروقي يسرى",
      "البوشاوني آية",
      "ربيع فاطمة الزهراء",
      "زريوحي شكري",
      "فكروني محمد",
      "الحدوشي أيوب",
      "لمطالسي صلاح الدين",
      "الطيبي اسماعيل",
      "حلافي لمياء",
      "حدو حمزة",
      "العبادي هشام",
      "الرامي اية",
      "المعروفي يونس"
    ],
    "3APIC-3": [
      "معروفي سمير"
    ],
    "3APIC-4": [
      "سهيلة القاوسي"
    ]
  },

  // ---- Mot de passe enseignant ----
  mot_de_passe_prof: "prof2026",

  // ---- Authentification HTTP de base (pour ngrok) ----
  // Activez ceci si vous exposez le serveur via ngrok.
  // Les élèves devront saisir identifiant + mot de passe avant d'accéder au devoir.
  auth_ngrok: {
    enabled: false,       // passer à true pour activer
    username: "3apic",
    password: "devoir2026"
  },

  // ============================================================
  //   QUESTIONS DU DEVOIR
  //   Thèmes : XLOGO (programmation) & Excel (tableur)
  // ============================================================
  exercices: [
    // ============== EXERCICE 1 : QCM XLOGO ==============
    {
      id: "ex1",
      titre: "Exercice 1 : QCM - Programmation XLOGO",
      consigne: "Choisissez la bonne réponse pour chaque question sur XLOGO.",
      points_total: 4,
      questions: [
        {
          id: "q1_1",
          type: "qcm",
          enonce: "Que signifie l'instruction « AV 100 » en XLOGO ?",
          points: 1,
          options: [
            "Avancer la tortue de 100 pas",
            "Tourner à droite de 100 degrés",
            "Afficher la valeur 100",
            "Reculer de 100 pas"
          ],
          reponse_correcte: 0
        },
        {
          id: "q1_2",
          type: "qcm",
          enonce: "Quelle instruction permet de répéter une séquence en XLOGO ?",
          points: 1,
          options: [
            "SI",
            "REPETE",
            "AV",
            "TANTQUE"
          ],
          reponse_correcte: 1
        },
        {
          id: "q1_3",
          type: "qcm",
          enonce: "Que fait l'instruction « TD 90 » en XLOGO ?",
          points: 1,
          options: [
            "Tourner à gauche de 90 degrés",
            "Tourner à droite de 90 degrés",
            "Avancer de 90 pas",
            "Tracer un cercle de 90 pixels"
          ],
          reponse_correcte: 1
        },
        {
          id: "q1_4",
          type: "qcm",
          enonce: "À quoi sert l'instruction « LC » en XLOGO ?",
          points: 1,
          options: [
            "Lancer un calcul",
            "Lève le Crayon (ne pas tracer)",
            "Afficher le dernier caractère",
            "Lire une constante"
          ],
          reponse_correcte: 1
        }
      ]
    },

    // ============== EXERCICE 2 : QCM EXCEL ==============
    {
      id: "ex2",
      titre: "Exercice 2 : QCM - Tableur Excel",
      consigne: "Choisissez la bonne réponse pour chaque question sur Excel.",
      points_total: 3,
      questions: [
        {
          id: "q2_1",
          type: "qcm",
          enonce: "Dans Excel, une formule commence toujours par quel symbole ?",
          points: 1,
          options: [
            "Le signe =",
            "Le signe +",
            "Le signe $",
            "Le signe @"
          ],
          reponse_correcte: 0
        },
        {
          id: "q2_2",
          type: "qcm",
          enonce: "Quelle fonction permet de calculer la somme d'une plage de cellules ?",
          points: 1,
          options: [
            "=MOYENNE()",
            "=SOMME()",
            "=NB()",
            "=MAX()"
          ],
          reponse_correcte: 1
        },
        {
          id: "q2_3",
          type: "qcm",
          enonce: "Dans Excel, que représente la cellule « B3 » ?",
          points: 1,
          options: [
            "La colonne B et la ligne 3",
            "La ligne B et la colonne 3",
            "La feuille B et la ligne 3",
            "La cellule à la position B:3"
          ],
          reponse_correcte: 0
        }
      ]
    },

    // ============== EXERCICE 3 : VRAI / FAUX ==============
    {
      id: "ex3",
      titre: "Exercice 3 : Vrai ou Faux (XLOGO & Excel)",
      consigne: "Indiquez si chaque affirmation est vraie ou fausse.",
      points_total: 3,
      questions: [
        {
          id: "q3_1",
          type: "vrai_faux",
          enonce: "En XLOGO, l'instruction « TG 90 » fait tourner la tortue de 90 degrés vers la droite.",
          points: 0.5,
          reponse_correcte: false
        },
        {
          id: "q3_2",
          type: "vrai_faux",
          enonce: "L'instruction « REPETE 4 [AV 100 TD 90] » permet de tracer un carré en XLOGO.",
          points: 0.5,
          reponse_correcte: true
        },
        {
          id: "q3_3",
          type: "vrai_faux",
          enonce: "Dans Excel, on peut sélectionner plusieurs cellules à la fois.",
          points: 0.5,
          reponse_correcte: true
        },
        {
          id: "q3_4",
          type: "vrai_faux",
          enonce: "La fonction « MOYENNE » dans Excel sert à additionner des valeurs.",
          points: 0.5,
          reponse_correcte: false
        },
        {
          id: "q3_5",
          type: "vrai_faux",
          enonce: "En XLOGO, la tortue laisse toujours une trace quand elle se déplace.",
          points: 0.5,
          reponse_correcte: false
        },
        {
          id: "q3_6",
          type: "vrai_faux",
          enonce: "Dans Excel, un classeur peut contenir plusieurs feuilles de calcul.",
          points: 0.5,
          reponse_correcte: true
        }
      ]
    },

    // ============== EXERCICE 4 : REMPLIR LES VIDES ==============
    {
      id: "ex4",
      titre: "Exercice 4 : Compléter les phrases",
      consigne: "Complétez les phrases suivantes avec les mots qui conviennent.",
      points_total: 3,
      questions: [
        {
          id: "q4_1",
          type: "remplir_vide",
          enonce: "En XLOGO, l'instruction ___ permet de faire avancer la tortue d'un certain nombre de pas.",
          points: 1,
          reponses_correctes: ["av", "avance"]
        },
        {
          id: "q4_2",
          type: "remplir_vide",
          enonce: "Dans Excel, la fonction ___ permet de calculer la somme des valeurs d'une plage de cellules.",
          points: 1,
          reponses_correctes: ["somme"]
        },
        {
          id: "q4_3",
          type: "remplir_vide",
          enonce: "En XLOGO, le ___ est le personnage que l'on contrôle à l'écran et qui laisse une trace.",
          points: 1,
          reponses_correctes: ["tortue", "curseur"]
        }
      ]
    },

    // ============== EXERCICE 5 : ASSOCIATION ==============
    {
      id: "ex5",
      titre: "Exercice 5 : Faire correspondre",
      consigne: "Associez chaque instruction XLOGO à son rôle.",
      points_total: 2,
      questions: [
        {
          id: "q5_1",
          type: "association",
          enonce: "Associez chaque instruction XLOGO à sa signification :",
          points: 2,
          gauche: [
            "AV",
            "TD",
            "REPETE",
            "RE"
          ],
          droite: [
            "Avancer la tortue",
            "Tourner à Droite",
            "Répéter une séquence",
            "Reculer la tortue"
          ],
          reponse_correcte: [0, 1, 2, 3]
        }
      ]
    },

    // ============== EXERCICE 6 : ORDRE ==============
    {
      id: "ex6",
      titre: "Exercice 6 : Remettre dans l'ordre",
      consigne: "Remettez les étapes dans l'ordre correct pour tracer un carré en XLOGO.",
      points_total: 2,
      questions: [
        {
          id: "q6_1",
          type: "ordre",
          enonce: "Remettez dans l'ordre les étapes pour tracer un carré en XLOGO :",
          points: 2,
          elements: [
            "Ouvrir le logiciel XLOGO",
            "Taper l'instruction REPETE 4 [AV 100 TD 90]",
            "Appuyer sur la touche Entrée",
            "Observer le carré tracé par la tortue"
          ],
          reponse_correcte: [0, 1, 2, 3]
        }
      ]
    },

    // ============== EXERCICE 7 : QUESTIONS OUVERTES ==============
    {
      id: "ex7",
      titre: "Exercice 7 : Questions à réponse courte",
      consigne: "Répondez aux questions suivantes. (Correction manuelle par le professeur)",
      points_total: 3,
      questions: [
        {
          id: "q7_1",
          type: "ouverte",
          enonce: "Expliquez la différence entre les instructions « AV » et « RE » en XLOGO.",
          points: 1.5,
          lignes: 3
        },
        {
          id: "q7_2",
          type: "ouverte",
          enonce: "Citez trois fonctions d'Excel et expliquez brièvement à quoi chacune sert.",
          points: 1.5,
          lignes: 4
        }
      ]
    }
  ]
};
