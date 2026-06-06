/**
 * database.js - Base de données des référentiels scolaires et leçons types
 * Contient les structures officielles de l'Éducation Nationale française (niveaux, matières, compétences)
 * et des modèles riches de secours pour la génération hors-ligne.
 */

const ACADEMIC_LEVELS = {
  primary: {
    id: "primary",
    name: "Primaire (Cycles 2 & 3)",
    sublevels: ["CP", "CE1", "CE2", "CM1", "CM2"],
    referential: "Socle commun de connaissances, de compétences et de culture",
    skills: {
      "Mathématiques": ["Chercher", "Modéliser", "Représenter", "Calculer", "Raisonner", "Communiquer"],
      "Français": ["Langage oral", "Lecture et compréhension", "Écriture", "Grammaire et orthographe"],
      "Histoire-Géographie": ["Se repérer dans le temps", "Se repérer dans l'espace", "Comprendre un document"],
      "Sciences": ["Pratiquer des démarches scientifiques", "Concevoir des règles de sécurité", "Mobiliser des outils numériques"]
    }
  },
  college: {
    id: "college",
    name: "Collège (Cycle 4)",
    sublevels: ["6ème", "5ème", "4ème", "3ème"],
    referential: "Diplôme National du Brevet (DNB) & Socle Commun",
    skills: {
      "Mathématiques": ["Chercher", "Modéliser", "Représenter", "Calculer", "Raisonner", "Communiquer"],
      "Français": ["Lire", "Écrire", "S'exprimer à l'oral", "Exploiter les ressources de la langue"],
      "Histoire-Géographie": ["Analyser et comprendre un document", "Pratiquer différents langages", "Coopérer et mutualiser"],
      "Physique-Chimie": ["Pratiquer des démarches scientifiques", "Mesurer des grandeurs physiques", "Expliquer des phénomènes"],
      "SVT": ["Expliquer le vivant et son évolution", "Adopter un comportement éco-responsable", "Utiliser le microscope"]
    }
  },
  lycee: {
    id: "lycee",
    name: "Lycée (Voie Générale, Tech & Pro)",
    sublevels: ["Seconde", "Première", "Terminale"],
    referential: "Baccalauréat Général / Technologique / Professionnel",
    skills: {
      "Mathématiques": ["Chercher", "Modéliser", "Représenter", "Calculer", "Raisonner", "Communiquer"],
      "Français": ["Maîtrise de la langue et de l'expression", "Analyse littéraire", "Esprit critique"],
      "Histoire-Géographie": ["Maîtriser des repères chronologiques et spatiaux", "Exploiter des sources historiques et géographiques"],
      "Physique-Chimie": ["S'approprier", "Analyser", "Réaliser", "Valider", "Communiquer"],
      "Philosophie": ["Problématiser", "Conceptualiser", "Argumenter", "Analyser un texte conceptuel"]
    }
  },
  superieur: {
    id: "superieur",
    name: "Enseignement Supérieur",
    sublevels: ["BTS (1ère & 2ème année)", "Licence (L1, L2, L3)"],
    referential: "Référentiels des Diplômes d'État (BTS / RNCP) & Cadre Européen LMD",
    skills: {
      "Management / Économie": ["Analyser l'environnement économique", "Évaluer les choix stratégiques", "Gérer les ressources"],
      "Informatique": ["Algorithmique et programmation", "Conception de bases de données", "Sécurité des architectures"],
      "Mathématiques Appliquées": ["Modélisation statistique", "Calcul matriciel et optimisation", "Résolution numérique"]
    }
  }
};

// Modèles de leçons riches pour le moteur hors-ligne (secours)
const MOCK_LESSONS = {
  "pythagore": {
    theme: "Le théorème de Pythagore",
    subject: "Mathématiques",
    level: "3ème",
    diploma: "Diplôme National du Brevet (DNB)",
    duration: "2 heures",
    skills: ["Modéliser une situation géométrique", "Calculer des longueurs à l'aide d'une relation d'égalité", "Raisonner pour prouver qu'un triangle est rectangle ou non"],
    objectives: [
      "Comprendre et énoncer le théorème de Pythagore.",
      "Calculer la longueur de l'hypoténuse ou d'un côté de l'angle droit.",
      "Appliquer la réciproque et la contraposée pour prouver la nature d'un triangle."
    ],
    prerequisites: ["Racines carrées et carrés parfaits", "Priorités opératoires", "Définition d'un triangle rectangle (hypoténuse)"],
    intro: "Le théorème de Pythagore est l'un des piliers de la géométrie plane. Connu depuis l'Antiquité, il établit une relation fondamentale entre les trois côtés d'un triangle rectangle. Ce théorème permet non seulement de calculer des distances inaccessibles directement, mais constitue également la base de la trigonométrie et de la cartographie moderne.",
    sections: [
      {
        title: "I. Énoncé du théorème de Pythagore",
        content: "Dans un triangle rectangle, le carré de la longueur de l'hypoténuse est égal à la somme des carrés des longueurs des deux autres côtés.\n\nSoit $ABC$ un triangle rectangle en $A$. L'hypoténuse est le côté $[BC]$ (le côté le plus long, opposé à l'angle droit).\nLa relation s'écrit :\n$$BC^2 = AB^2 + AC^2$$\n\n**Visualisation géométrique :** Si on construit un carré sur chaque côté d'un triangle rectangle, l'aire du plus grand carré est exactement égale à la somme des aires des deux autres carrés."
      },
      {
        title: "II. Application 1 : Calculer la longueur de l'hypoténuse",
        content: "Soit un triangle $RST$ rectangle en $R$ tel que $RS = 3\\text{ cm}$ et $RT = 4\\text{ cm}$. Calculons la longueur de l'hypoténuse $[ST]$.\n\n1. **Rédaction type :**\n   Le triangle $RST$ est rectangle en $R$.\n   D'après le théorème de Pythagore, on a :\n   $$ST^2 = RS^2 + RT^2$$\n2. **Remplacement des valeurs :**\n   $$ST^2 = 3^2 + 4^2$$\n   $$ST^2 = 9 + 16$$\n   $$ST^2 = 25$$\n3. **Extraction de la racine carrée :**\n   $$ST = \\sqrt{25} = 5\\text{ cm}$$\n\nLa longueur du segment $[ST]$ est de $5\\text{ cm}$."
      },
      {
        title: "III. Application 2 : Calculer un côté de l'angle droit",
        content: "Soit un triangle $EFG$ rectangle en $E$ tel que l'hypoténuse $FG = 10\\text{ cm}$ et le côté $EF = 8\\text{ cm}$. Calculons la longueur $EG$.\n\n1. **Rédaction type :**\n   Le triangle $EFG$ est rectangle en $E$.\n   D'après le théorème de Pythagore :\n   $$FG^2 = EF^2 + EG^2$$\n2. **Remplacement et transformation :**\n   $$10^2 = 8^2 + EG^2$$\n   $$100 = 64 + EG^2$$\n   $$EG^2 = 100 - 64$$\n   $$EG^2 = 36$$\n3. **Résolution :**\n   $$EG = \\sqrt{36} = 6\\text{ cm}$$\n\nLa longueur du segment $[EG]$ est de $6\\text{ cm}$."
      },
      {
        title: "IV. Réciproque et contraposée du théorème",
        content: "Ces outils permettent de déterminer si un triangle est rectangle ou non lorsque l'on connaît les longueurs de ses trois côtés.\n\n*   **Réciproque :** Si dans un triangle, le carré du plus grand côté est égal à la somme des carrés des deux autres côtés, alors ce triangle est rectangle.\n*   **Contraposée (ou conséquence) :** Si le carré du plus grand côté n'est pas égal à la somme des carrés des deux autres côtés, alors le triangle n'est pas rectangle."
      }
    ],
    summary: "Le théorème de Pythagore s'applique **uniquement** dans les triangles rectangles. Il s'écrit $\\text{Hypoténuse}^2 = \\text{Côté}_1^2 + \\text{Côté}_2^2$. Pour vérifier si un triangle est rectangle, comparez le carré du plus grand côté avec la somme des carrés des deux autres.",
    exercises: [
      {
        question: "Un triangle LMN a pour côtés LM = 5 cm, MN = 12 cm, LN = 13 cm. Est-il rectangle ?",
        correction: "Le plus long côté est LN = 13 cm. Calculons séparément :\n- LN² = 13² = 169\n- LM² + MN² = 5² + 12² = 25 + 144 = 169\nPuisque LN² = LM² + MN², d'après la réciproque du théorème de Pythagore, le triangle LMN est rectangle en M.",
        points: 4
      },
      {
        question: "Un cric de voiture a la forme d'un losange de côté 25 cm. La diagonale horizontale mesure 40 cm. Quelle est la hauteur verticale du cric ?",
        correction: "Les diagonales d'un losange se coupent perpendiculairement en leur milieu. Elles forment 4 triangles rectangles.\nSoit un triangle rectangle dont l'hypoténuse est un côté du cric (25 cm) et l'un des côtés est la moitié de la diagonale horizontale (40 / 2 = 20 cm).\nD'après le théorème de Pythagore :\n25² = 20² + h²\n625 = 400 + h²\nh² = 625 - 400 = 225\nh = √225 = 15 cm.\nLa diagonale verticale complète est de 2 × 15 = 30 cm. La hauteur du cric est donc de 30 cm.",
        points: 6
      }
    ],
    quiz: [
      {
        question: "Quelle est l'hypoténuse d'un triangle rectangle ABC rectangle en B ?",
        options: ["[AB]", "[BC]", "[AC]", "L'angle droit"],
        answer: 2,
        explanation: "L'hypoténuse est le côté opposé à l'angle droit. Si le triangle est rectangle en B, l'hypoténuse est le côté reliant les deux autres sommets, c'est-à-dire [AC]."
      },
      {
        question: "Si AB = 6 cm et BC = 8 cm dans un triangle ABC rectangle en B, quelle est la longueur de AC ?",
        options: ["10 cm", "14 cm", "12 cm", "100 cm"],
        answer: 0,
        explanation: "AC² = AB² + BC² = 6² + 8² = 36 + 64 = 100. Donc AC = √100 = 10 cm."
      },
      {
        question: "La réciproque du théorème de Pythagore sert à :",
        options: ["Calculer une longueur", "Calculer un angle", "Démontrer qu'un triangle est rectangle", "Démontrer qu'une droite est parallèle à une autre"],
        answer: 2,
        explanation: "Le théorème sert à calculer des longueurs, tandis que sa réciproque sert à prouver qu'un triangle est rectangle à partir de ses trois côtés."
      }
    ],
    pedagogy: {
      duration: "120 minutes",
      differentiation: "Pour les élèves en difficulté, utiliser des représentations visuelles avec des quadrillages pour compter les carrés de l'aire. Pour les élèves avancés, introduire des démonstrations classiques (comme celle de Garfied ou d'Euclide) et des exercices d'application dans l'espace (calcul de la diagonale d'un pavé droit).",
      materials: "Règle, équerre, calculatrice avec touche racine carrée, papier quadrillé."
    }
  },
  "revolution": {
    theme: "La Révolution Française",
    subject: "Histoire-Géographie",
    level: "4ème",
    diploma: "Diplôme National du Brevet (DNB)",
    duration: "3 heures",
    skills: ["Analyser et comprendre un document historique", "Se repérer dans le temps (construire une frise)", "Pratiquer différents langages pour rédiger un récit historique"],
    objectives: [
      "Expliquer les causes de la crise de l'Ancien Régime en 1789.",
      "Identifier les moments clés de la Révolution (1789-1799).",
      "Comprendre les transformations politiques, sociales et juridiques majeures apportées par la Révolution."
    ],
    prerequisites: ["La monarchie absolue sous Louis XIV/XV", "La société d'ordres (Tiers-État, Noblesse, Clergé)", "Le mouvement des Lumières"],
    intro: "En 1789, la France traverse une crise systémique financière, agricole et politique. En moins de dix ans, la Révolution française va renverser la monarchie absolue de droit divin, abolir les privilèges féodaux et instaurer les principes d'égalité devant la loi et de souveraineté nationale, changeant à jamais l'histoire de la France et du monde.",
    sections: [
      {
        title: "I. 1789 : La fin de l'Ancien Régime",
        content: "Face à la faillite de l'État, Louis XVI convoque les États généraux le 5 mai 1789. Les députés du Tiers-État, rejoints par quelques membres du clergé et de la noblesse, se proclament **Assemblée nationale** le 17 juin, revendiquant la souveraineté au nom du peuple.\n\nTrois événements majeurs marquent l'été 1789 :\n- **Le Serment du Jeu de Paume (20 juin)** : les députés jurent de ne pas se séparer avant d'avoir rédigé une Constitution.\n- **La Prise de la Bastille (14 juillet)** : le peuple parisien s'empare de la prison royale, symbole de l'arbitraire.\n- **La Nuit du 4 août** : abolition des privilèges et des droits seigneuriaux par l'Assemblée nationale constituante.\n- **La Déclaration des droits de l'homme et du citoyen (26 août)** : pose les bases d'une société d'hommes libres et égaux en droits."
      },
      {
        title: "II. L'échec de la monarchie constitutionnelle (1789-1792)",
        content: "La Constitution de 1791 met en place une monarchie constitutionnelle où le pouvoir est partagé entre le Roi et l'Assemblée. Cependant, les tensions s'accumulent :\n- La tentative de fuite du Roi arrêtée à **Varennes** (juin 1791) rompt le lien de confiance avec le peuple.\n- La France déclare la guerre à l'Autriche en avril 1792. Les défaites militaires et le soupçon de trahison du roi provoquent l'insurrection populaire.\n- Le **10 août 1792**, le palais des Tuileries est pris d'assaut. Le roi est arrêté, marquant la chute de la monarchie."
      },
      {
        title: "III. La Première République et la Terreur (1792-1794)",
        content: "La nouvelle assemblée, la Convention, proclame la **République le 21 septembre 1792**. Louis XVI est jugé pour trahison et guillotiné le 21 janvier 1793.\n\nMenacée par les puissances européennes coalisées et par des insurrections royalistes internes (guerre de Vendée), la République adopte des mesures d'exception. Sous la direction du Comité de salut public mené par **Maximilien de Robespierre**, c'est la période de **la Terreur** (1793-1794) : suspension des libertés fondamentales, arrestations massives et exécutions d'opposants réels ou supposés. Robespierre est finalement arrêté et exécuté en juillet 1794 (9 thermidor)."
      },
      {
        title: "IV. Le Directoire et l'ascension de Bonaparte (1795-1799)",
        content: "Après la Terreur, la République modérée du Directoire tente de stabiliser le pays mais se heurte à la corruption et aux crises économiques. Le général populaire Napoléon Bonaparte met fin à ce régime par le **coup d'État du 18 brumaire (9 novembre 1799)** et instaure le Consulat, ouvrant une nouvelle page de l'histoire de France."
      }
    ],
    summary: "La Révolution française a mis fin à la société d'ordres et à la monarchie absolue de droit divin. Elle a introduit des concepts clés : démocratie, séparation des pouvoirs, souveraineté nationale, et égalité en droits (DDHC de 1789).",
    exercises: [
      {
        question: "Consigne : Rédigez un court paragraphe expliquant l'importance de la date du 14 juillet 1789 dans la chute de l'absolutisme royal.",
        correction: "Le 14 juillet 1789, le peuple de Paris, inquiet du regroupement de troupes royales autour de la capitale, prend d'assaut la prison de la Bastille pour y trouver de la poudre. La Bastille n'est pas seulement une forteresse militaire, c'est aussi le symbole de l'arbitraire du Roi, qui y enfermait des prisonniers par simple lettre de cachet. Sa prise par le peuple en armes montre que le pouvoir physique passe du côté des insurgés et force le roi à céder du pouvoir à la nouvelle Assemblée Nationale. C'est l'entrée du peuple dans le processus révolutionnaire.",
        points: 5
      },
      {
        question: "Associez chaque date à son événement :\n1. 26 août 1789\n2. 21 septembre 1792\n3. 9 novembre 1799\n\nÉvénements : a. Proclamation de la République / b. Coup d'État du 18 Brumaire / c. Déclaration des droits de l'homme et du citoyen",
        correction: "1 -> c (Déclaration des droits de l'homme et du citoyen)\n2 -> a (Proclamation de la République)\n3 -> b (Coup d'État du 18 Brumaire)",
        points: 5
      }
    ],
    quiz: [
      {
        question: "Quel serment engage les députés à ne pas se séparer avant d'avoir écrit une Constitution ?",
        options: ["Le serment de la Fayette", "Le serment du Jeu de Paume", "Le serment civique", "Le serment de la République"],
        answer: 1,
        explanation: "Le Serment du Jeu de Paume est prêté le 20 juin 1789 par les députés du Tiers-État dans une salle de sport à Versailles après avoir trouvé leurs portes verrouillées par le roi."
      },
      {
        question: "Qui dirigeait principalement le Comité de salut public pendant la Terreur ?",
        options: ["Danton", "Napoléon Bonaparte", "Maximilien de Robespierre", "Louis XVI"],
        answer: 2,
        explanation: "Robespierre fut le principal instigateur des mesures de salut public et de la Terreur en 1793-1794, cherchant à éliminer les ennemis intérieurs de la Révolution."
      },
      {
        question: "Quel système politique remplace l'Ancien Régime en septembre 1792 ?",
        options: ["La Monarchie constitutionnelle", "Le Consulat", "L'Empire", "La République"],
        answer: 3,
        explanation: "La Première République est proclamée par la Convention le 21 septembre 1792, au lendemain de la victoire militaire de Valmy contre les troupes prussiennes."
      }
    ],
    pedagogy: {
      duration: "180 minutes",
      differentiation: "S'appuyer sur des œuvres d'art de l'époque (peintures de David sur le Jeu de paume ou la mort de Marat) pour matérialiser l'histoire. Créer une frise chronologique interactive. Pour les élèves avancés, débattre sur l'idée : 'La Terreur était-elle inévitable pour sauver la République ?'.",
      materials: "Reproductions de la DDHC, extraits de cahiers de doléances, carte de l'Europe en 1792."
    }
  }
};

// Moteur d'assemblage dynamique de leçon locale en cas de thème non pré-enregistré
function generateFallbackLesson(theme, level, subject) {
  const selectedLevelObj = Object.values(ACADEMIC_LEVELS).find(lvl => 
    lvl.sublevels.includes(level)
  ) || ACADEMIC_LEVELS.college;

  const levelSkills = selectedLevelObj.skills[subject] || 
    selectedLevelObj.skills[Object.keys(selectedLevelObj.skills)[0]];

  const matchedSkills = [
    levelSkills[0] || "S'approprier le sujet",
    levelSkills[1] || "Raisonner avec rigueur",
    levelSkills[2] || "Communiquer des résultats"
  ];

  const capitalizedTheme = theme.charAt(0).toUpperCase() + theme.slice(1);

  return {
    theme: capitalizedTheme,
    subject: subject,
    level: level,
    diploma: selectedLevelObj.referential,
    duration: "1h30",
    skills: matchedSkills,
    objectives: [
      `Identifier les notions fondamentales associées au thème : ${theme}.`,
      `Maîtriser les méthodes de résolution ou d'analyse liées au sujet.`,
      `Appliquer les connaissances acquises pour résoudre des cas pratiques ou analyser des problématiques.`
    ],
    prerequisites: [
      "Notions de base du programme de l'année précédente dans cette matière",
      "Vocabulaire technique élémentaire",
      "Capacités d'analyse et de lecture critique"
    ],
    intro: `Ce cours porte sur **${theme}**, un sujet clé du programme de **${level}** en **${subject}**. L'acquisition de ces connaissances s'inscrit pleinement dans le cadre du référentiel officiel *${selectedLevelObj.referential}*. Cette leçon permettra à l'apprenant d'appréhender les concepts théoriques sous-jacents, d'observer des exemples d'application et de tester ses compétences.`,
    sections: [
      {
        title: "I. Introduction aux concepts fondamentaux",
        content: `Pour aborder le sujet **${theme}**, il convient d'abord de définir les termes essentiels et de comprendre les enjeux. \n\nL'analyse de cette notion repose sur des principes logiques stricts. En ${level}, les élèves doivent comprendre la structure logique et les bases historiques ou scientifiques de cette thématique.\n\n*   **Définition clé :** Ce thème fait référence à des concepts fondamentaux récurrents.\n*   **Contexte d'apprentissage :** L'objectif est de structurer la pensée de l'apprenant pour lui permettre de manipuler ces principes de manière autonome.`
      },
      {
        title: "II. Principes théoriques et démonstrations",
        content: `Dans cette section, nous détaillons les théories ou modèles applicables à **${theme}**.\n\nEn étudiant cette partie, nous pouvons dégager plusieurs règles d'application :\n1.  **Règle n°1 :** Analyser systématiquement les conditions initiales du problème.\n2.  **Règle n°2 :** Segmenter la démarche d'analyse en sous-parties.\n3.  **Règle n°3 :** Vérifier la cohérence logique et valider les résultats ou conclusions.\n\n*Exemple illustratif :* Si nous prenons un exemple concret lié à ${theme}, nous constatons que l'application de ces règles permet de simplifier grandement la compréhension et de formuler une réponse rigoureuse.`
      },
      {
        title: "III. Cas d'étude et applications pratiques",
        content: `Rien ne remplace la pratique pour assimiler durablement un cours de **${subject}**. \n\nVoici la méthode pas-à-pas recommandée :\n-   **Étape 1 :** Identifier le but recherché et lister les informations disponibles.\n-   **Étape 2 :** Choisir l'outil théorique approprié (loi physique, formule mathématique, règle grammaticale, axe d'analyse historique).\n-   **Étape 3 :** Rédiger la solution de manière claire et concise en justifiant chaque étape.`
      }
    ],
    summary: `En résumé, la leçon sur **${theme}** au niveau **${level}** permet de valider les compétences fondamentales de *${matchedSkills.join(', ')}*. Pour réussir ses évaluations sur ce thème, l'élève doit retenir les définitions principales du chapitre et s'entraîner régulièrement sur les cas pratiques présentés.`,
    exercises: [
      {
        question: `Expliquez brièvement les enjeux principaux liés à : ${theme}. Quels en sont les points de vigilance ?`,
        correction: `Les enjeux principaux résident dans la compréhension des mécanismes sous-jacents. Le point de vigilance principal est de ne pas confondre les notions voisines et de respecter la méthodologie présentée dans le cours.`,
        points: 5
      },
      {
        question: `Exercice d'application directe : Proposez un exemple concret dans lequel la notion de ${theme} est mise en oeuvre, puis analysez-la.`,
        correction: `L'exemple dépend du domaine spécifique. L'analyse doit faire ressortir la définition du chapitre I, le modèle théorique décrit dans le chapitre II et déboucher sur une conclusion logique.`,
        points: 5
      }
    ],
    quiz: [
      {
        question: `Quel est l'objectif premier de l'étude de ${theme} ?`,
        options: [
          "Comprendre les principes théoriques de base",
          "Mémoriser uniquement les dates ou les formules par cœur",
          "Ignorer la méthodologie pratique",
          "Passer à la leçon suivante sans s'évaluer"
        ],
        answer: 0,
        explanation: "L'apprentissage cherche avant tout à ancrer les concepts fondamentaux pour pouvoir les manipuler de façon autonome."
      },
      {
        question: `Quelle étape est cruciale pour résoudre un problème lié à ce sujet ?`,
        options: [
          "Commencer à écrire sans lire les consignes",
          "Analyser attentivement les informations et énoncés fournis",
          "Deviner la réponse finale au hasard",
          "Attendre que le professeur donne le corrigé directement"
        ],
        answer: 1,
        explanation: "Une bonne lecture et l'analyse des données de départ guident le choix de la méthode de résolution."
      }
    ],
    pedagogy: {
      duration: "90 minutes",
      differentiation: "Proposer des fiches d'aide avec un glossaire simplifié pour les apprenants ayant des difficultés de lecture. Donner des études de cas complémentaires complexes ou des liens vers des ressources multimédias de haut niveau pour les élèves les plus avancés.",
      materials: "Cahier de notes, fiches de synthèse, dictionnaire des termes techniques."
    }
  };
}

// Recherche de leçons locales
function getLocalLesson(theme, level, subject) {
  // Nettoyage de la recherche
  const cleanTheme = theme.toLowerCase().trim();
  
  if (cleanTheme.includes("pythagore")) {
    return MOCK_LESSONS["pythagore"];
  } else if (cleanTheme.includes("révolution") || cleanTheme.includes("revolution") || cleanTheme.includes("1789")) {
    return MOCK_LESSONS["revolution"];
  }
  
  // Génération dynamique si non trouvé
  return generateFallbackLesson(theme, level, subject);
}
