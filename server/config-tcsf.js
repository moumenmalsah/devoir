module.exports = {
  devoir: {
    titre: "Devoir TCSF - OS & Word",
    matiere: "Informatique",
    duree_minutes: 30,
    note_totale: 40,
    note_devoir_3: 20,
    note_devoir_4: 20,
    annee_scolaire: "2025/2026",
    etablissement: "Lycée Hassi Berkane",
    professeur: "Pr. Malsah Moumen"
  },

  classes: {
    "TCSF": [
      "امغيزراتي آية",
      "فكروني وسيمة",
      "السالمي ملاك",
      "اصغير أسامة",
      "أصغير فاطمة الزهراء",
      "القضاوي فاطمة الزهراء",
      "البوزيدي نهاد",
      "الشيخي دعاء",
      "مشيتوي سليمة",
      "السعيدي بعدر هجر",
      "الخياطي اسماء",
      "عيساوي اكرام",
      "جربوع أسماء",
      "القاوسي فوزية",
      "الميري ياسين",
      "الهرواط نسرين",
      "العرباوي عبد الصمد",
      "القضاوي عبد الرحمان",
      "بلهرادة هدى"
    ]
  },

  mot_de_passe_prof: "prof2026",

  exercices: [
    // ==========================================================
    //  DEVOIR 3 : SYSTÈME D'EXPLOITATION (20 pts)
    //  10 QCM × 1pt = 10 | 8 V/F × 0.5pt = 4 | 6 Compléter × 1pt = 6
    // ==========================================================
    {
      id: "d3_qcm",
      titre: "QCM - Système d'exploitation",
      consigne: "Choisissez la bonne réponse pour chaque question.",
      points_total: 10,
      devoir: 3,
      questions: [
        {
          id: "d3q1",
          type: "qcm",
          devoir: 3,
          enonce: "Qu'est-ce qu'un système d'exploitation ?",
          points: 1,
          options: [
            "Un logiciel qui permet de naviguer sur Internet",
            "Un logiciel qui gère les ressources de l'ordinateur et sert d'intermédiaire entre l'utilisateur et le matériel",
            "Un langage de programmation",
            "Un type de processeur"
          ],
          reponse_correcte: 1
        },
        {
          id: "d3q2",
          type: "qcm",
          devoir: 3,
          enonce: "Lequel des suivants n'est PAS un système d'exploitation ?",
          points: 1,
          options: [
            "Windows",
            "Linux",
            "Microsoft Word",
            "macOS"
          ],
          reponse_correcte: 2
        },
        {
          id: "d3q3",
          type: "qcm",
          devoir: 3,
          enonce: "Dans Windows, quel raccourci permet de copier un fichier ?",
          points: 1,
          options: [
            "Ctrl + C",
            "Ctrl + V",
            "Ctrl + X",
            "Ctrl + Z"
          ],
          reponse_correcte: 0
        },
        {
          id: "d3q4",
          type: "qcm",
          devoir: 3,
          enonce: "Quel est le rôle du gestionnaire de fichiers (Explorateur Windows) ?",
          points: 1,
          options: [
            "Gérer les connexions Internet",
            "Organiser et gérer les fichiers et dossiers",
            "Modifier les images",
            "Jouer de la musique"
          ],
          reponse_correcte: 1
        },
        {
          id: "d3q5",
          type: "qcm",
          devoir: 3,
          enonce: "Que signifie le raccourci Ctrl + Z ?",
          points: 1,
          options: [
            "Couper",
            "Coller",
            "Annuler",
            "Sélectionner tout"
          ],
          reponse_correcte: 2
        },
        {
          id: "d3q6",
          type: "qcm",
          devoir: 3,
          enonce: "Quel est le rôle de la corbeille sous Windows ?",
          points: 1,
          options: [
            "Stocker temporairement les fichiers supprimés",
            "Nettoyer le disque dur",
            "Analyser les virus",
            "Compresser les fichiers"
          ],
          reponse_correcte: 0
        },
        {
          id: "d3q7",
          type: "qcm",
          devoir: 3,
          enonce: "Quel raccourci permet de basculer entre les fenêtres ouvertes ?",
          points: 1,
          options: [
            "Alt + Tab",
            "Ctrl + Alt",
            "Shift + Esc",
            "Windows + D"
          ],
          reponse_correcte: 0
        },
        {
          id: "d3q8",
          type: "qcm",
          devoir: 3,
          enonce: "Qu'est-ce qu'un fichier avec l'extension .exe ?",
          points: 1,
          options: [
            "Un fichier texte",
            "Un fichier exécutable",
            "Une image",
            "Une vidéo"
          ],
          reponse_correcte: 1
        },
        {
          id: "d3q9",
          type: "qcm",
          devoir: 3,
          enonce: "Quel est le rôle du pare-feu (firewall) ?",
          points: 1,
          options: [
            "Accélérer la connexion Internet",
            "Protéger l'ordinateur contre les accès non autorisés",
            "Nettoyer le disque dur",
            "Mettre à jour les logiciels"
          ],
          reponse_correcte: 1
        },
        {
          id: "d3q10",
          type: "qcm",
          devoir: 3,
          enonce: "Que permet le « Mode Sans Échec » de Windows ?",
          points: 1,
          options: [
            "Jouer à des jeux vidéo",
            "Démarrer Windows avec un minimum de pilotes et services",
            "Accélérer le démarrage",
            "Mettre à jour les pilotes automatiquement"
          ],
          reponse_correcte: 1
        }
      ]
    },
    {
      id: "d3_vf",
      titre: "Vrai ou Faux - Système d'exploitation",
      consigne: "Indiquez si chaque affirmation est vraie ou fausse.",
      points_total: 4,
      devoir: 3,
      questions: [
        {
          id: "d3vf1",
          type: "vrai_faux",
          devoir: 3,
          enonce: "Un système d'exploitation est indispensable pour qu'un ordinateur fonctionne.",
          points: 0.5,
          reponse_correcte: true
        },
        {
          id: "d3vf2",
          type: "vrai_faux",
          devoir: 3,
          enonce: "Windows est un système d'exploitation libre et open-source.",
          points: 0.5,
          reponse_correcte: false
        },
        {
          id: "d3vf3",
          type: "vrai_faux",
          devoir: 3,
          enonce: "Le système d'exploitation gère la mémoire et les périphériques.",
          points: 0.5,
          reponse_correcte: true
        },
        {
          id: "d3vf4",
          type: "vrai_faux",
          devoir: 3,
          enonce: "Ctrl + S permet d'enregistrer un fichier.",
          points: 0.5,
          reponse_correcte: true
        },
        {
          id: "d3vf5",
          type: "vrai_faux",
          devoir: 3,
          enonce: "Linux est un système d'exploitation payant.",
          points: 0.5,
          reponse_correcte: false
        },
        {
          id: "d3vf6",
          type: "vrai_faux",
          devoir: 3,
          enonce: "La corbeille permet de supprimer définitivement les fichiers immédiatement.",
          points: 0.5,
          reponse_correcte: false
        },
        {
          id: "d3vf7",
          type: "vrai_faux",
          devoir: 3,
          enonce: "Un ordinateur peut fonctionner sans système d'exploitation.",
          points: 0.5,
          reponse_correcte: false
        },
        {
          id: "d3vf8",
          type: "vrai_faux",
          devoir: 3,
          enonce: "Le disque dur est une mémoire volatile.",
          points: 0.5,
          reponse_correcte: false
        }
      ]
    },
    {
      id: "d3_comp",
      titre: "Compléter - Système d'exploitation",
      consigne: "Complétez les phrases par le mot qui convient.",
      points_total: 6,
      devoir: 3,
      questions: [
        {
          id: "d3rv1",
          type: "remplir_vide",
          devoir: 3,
          enonce: "Le ___ est l'écran principal qui s'affiche après le démarrage de Windows.",
          points: 1,
          reponses_correctes: ["bureau", "desktop"]
        },
        {
          id: "d3rv2",
          type: "remplir_vide",
          devoir: 3,
          enonce: "Un ___ est un conteneur permettant de ranger plusieurs fichiers.",
          points: 1,
          reponses_correctes: ["dossier", "répertoire", "repertoire"]
        },
        {
          id: "d3rv3",
          type: "remplir_vide",
          devoir: 3,
          enonce: "Le raccourci ___ + Alt + Suppr permet d'ouvrir le gestionnaire des tâches sous Windows.",
          points: 1,
          reponses_correctes: ["ctrl", "control"]
        },
        {
          id: "d3rv4",
          type: "remplir_vide",
          devoir: 3,
          enonce: "Un ___ est une unité de stockage amovible (clé USB par exemple).",
          points: 1,
          reponses_correctes: ["périphérique", "périphérique de stockage", "support"]
        },
        {
          id: "d3rv5",
          type: "remplir_vide",
          devoir: 3,
          enonce: "La ___ est la barre horizontale en bas de l'écran Windows contenant le menu Démarrer.",
          points: 1,
          reponses_correctes: ["barre des tâches", "tâche"]
        },
        {
          id: "d3rv6",
          type: "remplir_vide",
          devoir: 3,
          enonce: "Le ___ permet de lancer des programmes et de rechercher des fichiers sous Windows.",
          points: 1,
          reponses_correctes: ["menu démarrer", "demarrer", "menu start", "start"]
        }
      ]
    },

    // ==========================================================
    //  DEVOIR 4 : TRAITEMENT DE TEXTE (20 pts)
    //  12 QCM × 1pt = 12 | 2 Association × 2pt = 4 | 2 Ordre × 2pt = 4
    // ==========================================================
    {
      id: "d4_qcm",
      titre: "QCM - Traitement de texte",
      consigne: "Choisissez la bonne réponse pour chaque question.",
      points_total: 12,
      devoir: 4,
      questions: [
        {
          id: "d4q1",
          type: "qcm",
          devoir: 4,
          enonce: "Quel logiciel est un traitement de texte ?",
          points: 1,
          options: [
            "Microsoft Excel",
            "Microsoft Word",
            "Microsoft PowerPoint",
            "Microsoft Outlook"
          ],
          reponse_correcte: 1
        },
        {
          id: "d4q2",
          type: "qcm",
          devoir: 4,
          enonce: "Dans Word, quel onglet permet de modifier la police et la taille du texte ?",
          points: 1,
          options: [
            "Insertion",
            "Accueil",
            "Mise en page",
            "Révision"
          ],
          reponse_correcte: 1
        },
        {
          id: "d4q3",
          type: "qcm",
          devoir: 4,
          enonce: "Que permet le bouton « Gras » (B) dans Word ?",
          points: 1,
          options: [
            "Souligner le texte",
            "Mettre le texte en italique",
            "Mettre le texte en gras",
            "Changer la couleur du texte"
          ],
          reponse_correcte: 2
        },
        {
          id: "d4q4",
          type: "qcm",
          devoir: 4,
          enonce: "Quelle extension est associée aux documents Word ?",
          points: 1,
          options: [
            ".xlsx",
            ".pptx",
            ".docx",
            ".pdf"
          ],
          reponse_correcte: 2
        },
        {
          id: "d4q5",
          type: "qcm",
          devoir: 4,
          enonce: "Quel onglet permet d'insérer un tableau dans Word ?",
          points: 1,
          options: [
            "Accueil",
            "Insertion",
            "Création",
            "Références"
          ],
          reponse_correcte: 1
        },
        {
          id: "d4q6",
          type: "qcm",
          devoir: 4,
          enonce: "Que signifie le bouton « I » (Italique) dans Word ?",
          points: 1,
          options: [
            "Mettre en gras",
            "Souligner",
            "Mettre en italique",
            "Barrer le texte"
          ],
          reponse_correcte: 2
        },
        {
          id: "d4q7",
          type: "qcm",
          devoir: 4,
          enonce: "Comment aligner un texte au centre dans Word ?",
          points: 1,
          options: [
            "Ctrl + G",
            "Ctrl + D",
            "Ctrl + E",
            "Ctrl + L"
          ],
          reponse_correcte: 2
        },
        {
          id: "d4q8",
          type: "qcm",
          devoir: 4,
          enonce: "Quel menu permet d'imprimer un document Word ?",
          points: 1,
          options: [
            "Accueil",
            "Insertion",
            "Fichier",
            "Affichage"
          ],
          reponse_correcte: 2
        },
        {
          id: "d4q9",
          type: "qcm",
          devoir: 4,
          enonce: "Quel raccourci permet de sélectionner tout le texte d'un document ?",
          points: 1,
          options: [
            "Ctrl + A",
            "Ctrl + T",
            "Ctrl + E",
            "Ctrl + S"
          ],
          reponse_correcte: 0
        },
        {
          id: "d4q10",
          type: "qcm",
          devoir: 4,
          enonce: "Comment justifier un texte dans Word ?",
          points: 1,
          options: [
            "Ctrl + J",
            "Ctrl + G",
            "Ctrl + D",
            "Ctrl + Maj + L"
          ],
          reponse_correcte: 0
        },
        {
          id: "d4q11",
          type: "qcm",
          devoir: 4,
          enonce: "Que permet l'onglet « Mise en page » dans Word ?",
          points: 1,
          options: [
            "Changer la police",
            "Modifier les marges et l'orientation du document",
            "Ajouter des images",
            "Vérifier l'orthographe"
          ],
          reponse_correcte: 1
        },
        {
          id: "d4q12",
          type: "qcm",
          devoir: 4,
          enonce: "Quel outil de Word permet de vérifier l'orthographe ?",
          points: 1,
          options: [
            "Grammaire et orthographe",
            "Thésaurus",
            "Traduire",
            "Commentaires"
          ],
          reponse_correcte: 0
        }
      ]
    },
    {
      id: "d4_assoc",
      titre: "Association - Fonctions Word",
      consigne: "Associez correctement les éléments.",
      points_total: 4,
      devoir: 4,
      questions: [
        {
          id: "d4a1",
          type: "association",
          devoir: 4,
          enonce: "Associez chaque action à son icône dans Word :",
          points: 2,
          gauche: [
            "Gras",
            "Italique",
            "Souligné",
            "Aligné à gauche",
            "Centré",
            "Justifié"
          ],
          droite: [
            "B",
            "I",
            "S",
            "Texte aligné à gauche",
            "Texte centré",
            "Texte justifié"
          ],
          reponse_correcte: [0, 1, 2, 3, 4, 5]
        },
        {
          id: "d4a2",
          type: "association",
          devoir: 4,
          enonce: "Associez chaque raccourci à son action :",
          points: 2,
          gauche: [
            "Ctrl + C",
            "Ctrl + V",
            "Ctrl + X",
            "Ctrl + Z",
            "Ctrl + S",
            "Ctrl + P"
          ],
          droite: [
            "Copier",
            "Coller",
            "Couper",
            "Annuler",
            "Enregistrer",
            "Imprimer"
          ],
          reponse_correcte: [0, 1, 2, 3, 4, 5]
        }
      ]
    },
    {
      id: "d4_ordre",
      titre: "Ordre - Travail sur Word",
      consigne: "Remettez les étapes dans l'ordre correct.",
      points_total: 4,
      devoir: 4,
      questions: [
        {
          id: "d4o1",
          type: "ordre",
          devoir: 4,
          enonce: "Remettez dans l'ordre les étapes pour créer et enregistrer un document Word :",
          points: 2,
          elements: [
            "Ouvrir Microsoft Word",
            "Saisir le texte",
            "Mettre en forme le texte (police, taille, couleur)",
            "Cliquer sur Fichier > Enregistrer",
            "Choisir un nom et un emplacement",
            "Cliquer sur Enregistrer"
          ],
          reponse_correcte: [0, 1, 2, 3, 4, 5]
        },
        {
          id: "d4o2",
          type: "ordre",
          devoir: 4,
          enonce: "Remettez dans l'ordre les étapes pour insérer une image dans un document Word :",
          points: 2,
          elements: [
            "Placer le curseur à l'endroit souhaité",
            "Cliquer sur l'onglet Insertion",
            "Cliquer sur Images",
            "Sélectionner l'image dans le dossier",
            "Cliquer sur Insérer",
            "Redimensionner l'image si nécessaire"
          ],
          reponse_correcte: [0, 1, 2, 3, 4, 5]
        }
      ]
    }
  ]
};
