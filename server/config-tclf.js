module.exports = {
  devoir: {
    titre: "Devoir TCLF - Réseaux & Internet",
    matiere: "Informatique",
    duree_minutes: 15,
    note_totale: 20,
    annee_scolaire: "2025/2026",
    etablissement: "Lycée Hassi Berkane",
    professeur: "Pr. Malsah Moumen"
  },

  classes: {
    "TCLF": [
      "لمطالسي ليلى",
      "البوزكاوي سناء",
      "البركاني حسن",
      "حلافي نهيلة",
      "زريوح دعاء",
      "كرزازي الهام",
      "معروفي محمد عبد الرحمان",
      "المختاري أسامة",
      "مازهر نسرين",
      "أيوب عبد الغفور",
      "عونا وليد",
      "بنعمري سمير",
      "دالي سهام",
      "اليعقوبي طارق",
      "العمراوي مريم",
      "الفشاتي حفصة",
      "الحمدي حنان",
      "لغزاوي شيماء",
      "صالحي أسماء",
      "صلحي الياس",
      "دالي سهام عبد الرحمان",
      "الهصاك بلال",
      "معروفي سفيان",
      "معروفي محمد العربي",
      "لكبيش وليد"
    ]
  },

  mot_de_passe_prof: "prof2026",

  exercices: [
    {
      id: "ex1",
      titre: "QCM - Réseaux & Internet",
      consigne: "Choisissez la bonne réponse pour chaque question.",
      points_total: 10,
      questions: [
        {
          id: "q1", type: "qcm",
          enonce: "Quelle est la définition d'un réseau informatique ?",
          points: 1,
          options: [
            "Un ensemble d'ordinateurs et d'équipements connectés pour partager des ressources",
            "Un ordinateur puissant utilisé uniquement par le professeur",
            "Un logiciel permettant de naviguer sur les sites internet",
            "Une ligne de transmission rapide en fils de verre"
          ],
          reponse_correcte: 0
        },
        {
          id: "q2", type: "qcm",
          enonce: "Quel type de réseau est limité à une zone géographique restreinte (salle, établissement) ?",
          points: 1,
          options: ["WAN", "MAN", "LAN", "PAN"],
          reponse_correcte: 2
        },
        {
          id: "q3", type: "qcm",
          enonce: "Quel est l'inconvénient d'une topologie en Bus ?",
          points: 1,
          options: [
            "Elle est très coûteuse",
            "Si le câble principal est défectueux, tout le réseau tombe en panne",
            "La défaillance d'un ordinateur perturbe tous les autres",
            "Elle dépend entièrement d'un commutateur central"
          ],
          reponse_correcte: 1
        },
        {
          id: "q4", type: "qcm",
          enonce: "Le SWITCH envoie les données :",
          points: 1,
          options: [
            "À tous les appareils connectés",
            "Uniquement à l'appareil destinataire",
            "À aucun appareil",
            "Au serveur central uniquement"
          ],
          reponse_correcte: 1
        },
        {
          id: "q5", type: "qcm",
          enonce: "Quel support utilise des signaux lumineux dans des fils de verre ?",
          points: 1,
          options: ["Câble coaxial", "Fibre optique", "Paire torsadée", "Ligne téléphonique"],
          reponse_correcte: 1
        },
        {
          id: "q6", type: "qcm",
          enonce: "Le mot Internet vient de la contraction de :",
          points: 1,
          options: ["Internal & Network", "Interconnexion & Networks", "Interactive & Network", "International & Net"],
          reponse_correcte: 1
        },
        {
          id: "q7", type: "qcm",
          enonce: "Les ordinateurs puissants qui hébergent les sites web sont appelés :",
          points: 1,
          options: ["Navigateurs", "Modems", "Serveurs", "Terminaux"],
          reponse_correcte: 2
        },
        {
          id: "q8", type: "qcm",
          enonce: "Que signifie FAI ?",
          points: 1,
          options: ["Fibre d'Accès Internet", "Fournisseur d'Accès à Internet", "Fichier d'Application Internet", "Format d'Adresse Internet"],
          reponse_correcte: 1
        },
        {
          id: "q9", type: "qcm",
          enonce: "Un navigateur Internet est un logiciel pour :",
          points: 1,
          options: ["Discuter en direct", "Afficher des sites et faire des recherches", "Transmettre des fichiers", "Se connecter au réseau"],
          reponse_correcte: 1
        },
        {
          id: "q10", type: "qcm",
          enonce: "Lequel est un inconvénient d'Internet ?",
          points: 1,
          options: ["Gain de temps", "Accès à des services en ligne", "Manque de confidentialité", "Communication par e-mail"],
          reponse_correcte: 2
        }
      ]
    },
    {
      id: "ex2",
      titre: "Vrai ou Faux - Réseaux",
      consigne: "Indiquez si chaque affirmation est vraie ou fausse.",
      points_total: 2,
      questions: [
        {
          id: "vf1", type: "vrai_faux",
          enonce: "Le réseau WAN couvre de grandes distances géographiques.",
          points: 0.5, reponse_correcte: true
        },
        {
          id: "vf2", type: "vrai_faux",
          enonce: "Dans une topologie en Étoile, si le point central tombe en panne, tout le réseau fonctionne encore.",
          points: 0.5, reponse_correcte: false
        },
        {
          id: "vf3", type: "vrai_faux",
          enonce: "Le câble coaxial est plus flexible que les autres câbles de transmission.",
          points: 0.5, reponse_correcte: false
        },
        {
          id: "vf4", type: "vrai_faux",
          enonce: "La carte réseau permet la connexion d'un ordinateur au réseau.",
          points: 0.5, reponse_correcte: true
        }
      ]
    },
    {
      id: "ex3",
      titre: "Compléter - Réseaux",
      consigne: "Complétez les phrases par le mot qui convient.",
      points_total: 4,
      questions: [
        {
          id: "rv1", type: "remplir_vide",
          enonce: "Un ___ informatique est un ensemble d'ordinateurs et d'équipements connectés.",
          points: 1,
          reponses_correctes: ["réseau", "reseau"]
        },
        {
          id: "rv2", type: "remplir_vide",
          enonce: "Le ___ (SWITCH) envoie les données uniquement aux appareils destinataires.",
          points: 1,
          reponses_correctes: ["commutateur", "switch"]
        },
        {
          id: "rv3", type: "remplir_vide",
          enonce: "Dans une topologie en ___, tous les nœuds sont connectés à un câble principal.",
          points: 1,
          reponses_correctes: ["bus"]
        },
        {
          id: "rv4", type: "remplir_vide",
          enonce: "Le ___ (ROUTER) est le dispositif qui relie différents réseaux entre eux.",
          points: 1,
          reponses_correctes: ["routeur", "router"]
        }
      ]
    },
    {
      id: "ex4",
      titre: "Association - Réseaux",
      consigne: "Associez chaque type de réseau à sa définition.",
      points_total: 2,
      questions: [
        {
          id: "a1", type: "association",
          enonce: "Associez chaque type de réseau à sa définition :",
          points: 2,
          gauche: ["LAN", "MAN", "WAN", "Bus", "Étoile", "Anneau"],
          droite: [
            "Réseau local limité à une zone restreinte",
            "Réseau métropolitain couvrant une ville",
            "Réseau étendu couvrant de grandes distances",
            "Tous les nœuds connectés à un câble principal",
            "Chaque nœud connecté à un point central",
            "Chaque nœud connecté au suivant en cercle"
          ],
          reponse_correcte: [0, 1, 2, 3, 4, 5]
        }
      ]
    },
    {
      id: "ex5",
      titre: "Ordre - Navigation web",
      consigne: "Remettez les étapes dans l'ordre correct.",
      points_total: 2,
      questions: [
        {
          id: "o1", type: "ordre",
          enonce: "Remettez dans l'ordre les étapes pour accéder à un site web :",
          points: 2,
          elements: [
            "Allumer l'ordinateur",
            "Ouvrir un navigateur web",
            "Saisir l'URL du site dans la barre d'adresse",
            "Appuyer sur Entrée",
            "Attendre le chargement de la page",
            "Consulter le contenu du site"
          ],
          reponse_correcte: [0, 1, 2, 3, 4, 5]
        }
      ]
    }
  ]
};
