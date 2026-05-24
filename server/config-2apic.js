module.exports = {
  devoir: {
    titre: "Devoir Nº 3 - Second Semestre 2APIC",
    matiere: "Informatique",
    duree_minutes: 15,
    note_totale: 20,
    annee_scolaire: "2025/2026",
    etablissement: "Lycée Hassi Berkane",
    professeur: "Pr. Malsah Moumen"
  },

  classes: {
    "2APIC-1": [
      "فراد يحيى", "دالي شيماء", "القضاوي ياسين", "الميري يسرى",
      "بونجوع ايوب", "زريوح آية", "العطلاتي المعتصم بالله", "الخطراوي وسيمة",
      "حدو فاطمة", "سلوم وسيمة", "ختراوي حمزة", "معروف زكرياء",
      "معروفي رضوان", "العادل مريم", "شاعري لؤي", "الحمداوي حميد",
      "بوكطيب أنس", "صغير رميساء", "البوشاوني آسية", "الميري محمدبن عبد الرحمان",
      "فكروني ملاك", "المشتيوي محمد", "معروف عثمان", "لمقامي عمر",
      "المزياني محمد", "رشاك أنور", "الخطراوي هاجر", "القاوسي دعاء",
      "يعلاوي ابتسام"
    ],
    "2APIC-2": [
      "الحدوشي ادم", "الطيبي ابراهيم", "شطر محمد", "السايح يوسف",
      "يعلاوي عادل", "الميري ادم", "بلغنو آسية", "بلغنو هاجر",
      "القضاوي ردينة", "فكروني نبيلة", "فكروني اية", "ابو زهرة فاطمة",
      "لكبيش بلال", "مخلوف علي", "وعلي ندى", "كرزازي محمد",
      "الامين معاد", "حلافي محمد أمين", "اليوسفي محمد أمين", "قلوشي وسيم",
      "الشيكري ملاك", "معروف ياسين", "الميري دعاء", "بوشاوني يسمينة",
      "العمراوي بلال", "المريني بلال", "خديري عبد الله", "بوشاوني هدى",
      "صديق آدم"
    ],
    "2APIC-3": [
      "فكروني جلال", "لمسيح أسامة", "معروفي العربي", "معروفي فرح",
      "القضاوي عبد الوهاب", "العلاوي حمزة", "بطحاوي إلياس", "دالي محمد",
      "الحمدي دنيا", "دالي ياسمينة", "فاتحي حسام", "لكريدي لبنى",
      "البونجوعي زينب", "الصغير هبة", "العياشي مروان", "مخلوفي سلمى",
      "حماش أنس", "دالي محمد امين", "دالي سفيان", "معروفي حمزة بن محمد",
      "زهراوي دعاء", "حلافي عثمان", "دريدر محمد أمين", "صلحي يونس",
      "الخروبي لبنى", "شكريوي محمد", "الطيبي شرف الدين", "بطحاوي وصال"
    ],
    "2APIC-4": [
      "الهرواط زكرياء", "اجنيفي فيصل", "صلحي مروان", "العلالي عمر",
      "كرزازي محمد", "الحدوشي ياسين", "الزروقي نوال", "العبادي عبيد",
      "لحشيري حسناء", "المصباحي عبدالحق", "معروفي عبدالعزيز", "دالي فاطمة الزهراء",
      "السالمي محمد", "الزهراوي محمد أمين", "الرميلي دعاء", "الفكروني سعاد",
      "يعلاوي اسامة", "دالي سليمة", "العساوي يوسف", "لميري يوسف",
      "الزروالي عبد الاله", "محمودي محمد", "الميري محمدبن قدور", "الزياني محمد",
      "مخلوفي بلال", "مسعودي محسن", "الزروالي فاطمة", "لحشيري صفاء"
    ]
  },

  mot_de_passe_prof: "prof2026",

  exercices: [
    {
      id: "ex1",
      titre: "QCM - XLOGO & Excel",
      consigne: "Choisissez la bonne réponse.",
      points_total: 10,
      questions: [
        {
          id: "q1", type: "qcm",
          enonce: "Que signifie l'instruction « AV 100 » en XLOGO ?",
          points: 1,
          options: ["Avancer la tortue de 100 pas", "Tourner à droite de 100 degrés", "Afficher la valeur 100", "Reculer de 100 pas"],
          reponse_correcte: 0
        },
        {
          id: "q2", type: "qcm",
          enonce: "Quelle instruction permet de répéter une séquence en XLOGO ?",
          points: 1,
          options: ["SI", "REPETE", "AV", "TANTQUE"],
          reponse_correcte: 1
        },
        {
          id: "q3", type: "qcm",
          enonce: "Que fait l'instruction « TD 90 » en XLOGO ?",
          points: 1,
          options: ["Tourner à gauche de 90°", "Tourner à droite de 90°", "Avancer de 90 pas", "Tracer un cercle"],
          reponse_correcte: 1
        },
        {
          id: "q4", type: "qcm",
          enonce: "À quoi sert l'instruction « LC » en XLOGO ?",
          points: 1,
          options: ["Lancer un calcul", "Lève le Crayon", "Lire un caractère", "Effacer l'écran"],
          reponse_correcte: 1
        },
        {
          id: "q5", type: "qcm",
          enonce: "En XLOGO, quelle instruction permet de tracer un cercle ?",
          points: 1,
          options: ["REPETE 360 [AV 1 TD 1]", "AV 50", "CERCLE 50", "LC"],
          reponse_correcte: 0
        },
        {
          id: "q6", type: "qcm",
          enonce: "Dans Excel, une formule commence toujours par quel symbole ?",
          points: 1,
          options: ["=", "+", "$", "@"],
          reponse_correcte: 0
        },
        {
          id: "q7", type: "qcm",
          enonce: "Quelle fonction Excel permet de calculer la somme d'une plage ?",
          points: 1,
          options: ["=MOYENNE()", "=SOMME()", "=NB()", "=MAX()"],
          reponse_correcte: 1
        },
        {
          id: "q8", type: "qcm",
          enonce: "Dans Excel, que représente la cellule « B3 » ?",
          points: 1,
          options: ["Colonne B et ligne 3", "Ligne B et colonne 3", "Feuille B et ligne 3", "Position B:3"],
          reponse_correcte: 0
        },
        {
          id: "q9", type: "qcm",
          enonce: "Que fait la fonction « =MAX(A1:A10) » dans Excel ?",
          points: 1,
          options: ["Calcule la moyenne", "Affiche la plus grande valeur", "Additionne les cellules", "Compte le nombre de cellules"],
          reponse_correcte: 1
        },
        {
          id: "q10", type: "qcm",
          enonce: "Que fait l'instruction « VE 100 » en XLOGO ?",
          points: 1,
          options: ["Avancer de 100 pas", "Tourner à droite de 100°", "Montrer la tortue", "Effacer l'écran"],
          reponse_correcte: 2
        }
      ]
    },
    {
      id: "ex2",
      titre: "Vrai ou Faux",
      consigne: "Indiquez si chaque affirmation est vraie ou fausse.",
      points_total: 2,
      questions: [
        {
          id: "vf1", type: "vrai_faux",
          enonce: "En XLOGO, « TG 90 » fait tourner la tortue de 90° vers la droite.",
          points: 0.5, reponse_correcte: false
        },
        {
          id: "vf2", type: "vrai_faux",
          enonce: "« REPETE 4 [AV 100 TD 90] » permet de tracer un carré en XLOGO.",
          points: 0.5, reponse_correcte: true
        },
        {
          id: "vf3", type: "vrai_faux",
          enonce: "Dans Excel, on peut sélectionner plusieurs cellules à la fois.",
          points: 0.5, reponse_correcte: true
        },
        {
          id: "vf4", type: "vrai_faux",
          enonce: "La fonction « MOYENNE » dans Excel sert à additionner des valeurs.",
          points: 0.5, reponse_correcte: false
        }
      ]
    },
    {
      id: "ex3",
      titre: "Compléter",
      consigne: "Complétez les phrases suivantes.",
      points_total: 4,
      questions: [
        {
          id: "rv1", type: "remplir_vide",
          enonce: "En XLOGO, l'instruction ___ permet de faire avancer la tortue.",
          points: 1,
          reponses_correctes: ["av", "avance"]
        },
        {
          id: "rv2", type: "remplir_vide",
          enonce: "Dans Excel, la fonction ___ permet de calculer la somme des valeurs.",
          points: 1,
          reponses_correctes: ["somme"]
        },
        {
          id: "rv3", type: "remplir_vide",
          enonce: "En XLOGO, le ___ est le personnage que l'on contrôle à l'écran.",
          points: 1,
          reponses_correctes: ["tortue", "curseur"]
        },
        {
          id: "rv4", type: "remplir_vide",
          enonce: "L'instruction ___ en XLOGO permet de reculer la tortue.",
          points: 1,
          reponses_correctes: ["re", "recule", "reculer"]
        }
      ]
    },
    {
      id: "ex4",
      titre: "Association XLOGO",
      consigne: "Associez chaque instruction à son rôle.",
      points_total: 2,
      questions: [
        {
          id: "a1", type: "association",
          enonce: "Associez chaque instruction XLOGO à sa signification :",
          points: 2,
          gauche: [ "AV", "TD", "REPETE", "RE" ],
          droite: [ "Avancer la tortue", "Tourner à Droite", "Répéter une séquence", "Reculer la tortue" ],
          reponse_correcte: [0, 1, 2, 3]
        }
      ]
    },
    {
      id: "ex5",
      titre: "Ordre",
      consigne: "Remettez dans l'ordre.",
      points_total: 2,
      questions: [
        {
          id: "o1", type: "ordre",
          enonce: "Remettez dans l'ordre les étapes pour tracer un carré en XLOGO :",
          points: 2,
          elements: [
            "Ouvrir le logiciel XLOGO",
            "Taper REPETE 4 [AV 100 TD 90]",
            "Appuyer sur Entrée",
            "Observer le carré tracé"
          ],
          reponse_correcte: [0, 1, 2, 3]
        }
      ]
    }
  ]
};
