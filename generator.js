/**
 * generator.js - Moteur de génération des leçons
 * Gère la génération de contenu pédagogique en interrogeant l'API Gemini (si clé fournie)
 * ou en utilisant les modèles de secours en local (via database.js).
 */

async function generateLesson(theme, level, subject, apiKey = "", model = "gemini-1.5-flash") {
  // 1. Si aucune clé API n'est fournie, on utilise le moteur local de secours
  if (!apiKey || apiKey.trim() === "") {
    console.log("Génération en mode local de secours...");
    // Simuler un court temps de chargement pour l'expérience utilisateur (UX)
    await new Promise(resolve => setTimeout(resolve, 1500));
    return getLocalLesson(theme, level, subject);
  }

  // 2. Si une clé API est fournie, on interroge l'API Gemini
  console.log(`Génération via l'API Gemini (${model}) pour le sujet: ${theme}...`);
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

  // Récupération des informations sur le référentiel pour aider l'IA
  const levelCategory = Object.values(ACADEMIC_LEVELS).find(lvl => lvl.sublevels.includes(level)) || { name: "Inconnu", referential: "Programme officiel" };
  const systemPrompt = `Tu es un inspecteur de l'Éducation Nationale française et un concepteur de cours expert.
Ton objectif est de rédiger une leçon extrêmement complète, rigoureuse et pédagogique sur le thème "${theme}".
Cette leçon s'adresse à des élèves de niveau "${level}". Elle doit s'aligner sur le référentiel suivant : "${levelCategory.referential}".
La leçon doit être rédigée intégralement en français.
Tous les champs textuels comme "content" dans les sections de leçon peuvent contenir du formatage Markdown propre (puces, gras, italique, etc.) pour aérer le texte et faciliter la lecture. Ne mets pas de titres H1 ou H2 dans le "content" des sections car ils seront gérés par l'interface.

Règles de qualité pour la leçon :
1. Précise 2 à 4 compétences spécifiques évaluées dans le programme.
2. Formule des objectifs clairs et mesurables.
3. Rédige une introduction captivante qui montre l'utilité du sujet dans le monde réel.
4. Rédige 3 à 5 sections de cours détaillées et exhaustives (ne te contente pas de résumés, écris le vrai contenu du cours avec des exemples et des explications pas-à-pas).
5. Rédige un résumé "À retenir" clair et synthétique.
6. Crée 2 exercices d'application pratiques avec leurs corrigés détaillés et rédigés.
7. Crée un quiz de type QCM de 3 questions avec 4 options de réponse possibles par question, en identifiant l'index de la bonne réponse (0-indexed) et en expliquant pourquoi c'est la bonne réponse.
8. Dans la section "pedagogy", donne de vrais conseils de différenciation pédagogique pour les élèves en difficulté et ceux en avance, ainsi que la liste du matériel nécessaire.`;

  const requestBody = {
    contents: [
      {
        parts: [
          {
            text: `Génère une leçon structurée sur le thème suivant : "${theme}" pour la matière "${subject}" au niveau "${level}".`
          }
        ]
      }
    ],
    systemInstruction: {
      parts: [
        {
          text: systemPrompt
        }
      ]
    },
    generationConfig: {
      responseMimeType: "application/json",
      responseSchema: {
        type: "OBJECT",
        properties: {
          theme: { type: "STRING" },
          subject: { type: "STRING" },
          level: { type: "STRING" },
          diploma: { type: "STRING" },
          duration: { type: "STRING" },
          skills: { type: "ARRAY", items: { type: "STRING" } },
          objectives: { type: "ARRAY", items: { type: "STRING" } },
          prerequisites: { type: "ARRAY", items: { type: "STRING" } },
          intro: { type: "STRING" },
          sections: {
            type: "ARRAY",
            items: {
              type: "OBJECT",
              properties: {
                title: { type: "STRING" },
                content: { type: "STRING" }
              },
              required: ["title", "content"]
            }
          },
          summary: { type: "STRING" },
          exercises: {
            type: "ARRAY",
            items: {
              type: "OBJECT",
              properties: {
                question: { type: "STRING" },
                correction: { type: "STRING" },
                points: { type: "INTEGER" }
              },
              required: ["question", "correction", "points"]
            }
          },
          quiz: {
            type: "ARRAY",
            items: {
              type: "OBJECT",
              properties: {
                question: { type: "STRING" },
                options: { type: "ARRAY", items: { type: "STRING" } },
                answer: { type: "INTEGER" },
                explanation: { type: "STRING" }
              },
              required: ["question", "options", "answer", "explanation"]
            }
          },
          pedagogy: {
            type: "OBJECT",
            properties: {
              differentiation: { type: "STRING" },
              materials: { type: "STRING" }
            },
            required: ["differentiation", "materials"]
          }
        },
        required: [
          "theme", "subject", "level", "diploma", "duration", "skills", 
          "objectives", "prerequisites", "intro", "sections", "summary", 
          "exercises", "quiz", "pedagogy"
        ]
      }
    }
  };

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(requestBody)
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.error?.message || `Erreur API (${response.status})`);
    }

    const data = await response.json();
    const textResult = data.candidates[0].content.parts[0].text;
    
    // Le résultat étant forcé au format JSON par l'API, nous pouvons le parser directement
    const lessonResult = JSON.parse(textResult);
    return lessonResult;
    
  } catch (error) {
    console.error("Erreur lors de la génération avec l'API Gemini:", error);
    // Lever l'erreur pour que l'interface puisse en informer l'utilisateur et lui proposer le repli
    throw error;
  }
}
