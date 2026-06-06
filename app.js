/**
 * app.js - Logique de contrôle de l'application
 * Gère les événements utilisateur, l'état de l'application, l'affichage réactif,
 * le quiz interactif et le stockage local (localStorage).
 */

// --- Variables d'état Globales ---
let currentLesson = null;
let savedLessons = [];
let activeTab = "course";
let quizState = {
  currentQuestionIndex: 0,
  score: 0,
  selectedAnswer: null,
  answersHistory: [] // pour savoir si la question a été répondue
};

// --- Sélection des Éléments DOM ---
const elements = {
  // Formulaire
  levelCategory: document.getElementById("level-category"),
  levelSub: document.getElementById("level-sub"),
  lessonSubject: document.getElementById("lesson-subject"),
  lessonTheme: document.getElementById("lesson-theme"),
  generateBtn: document.getElementById("generate-btn"),
  lessonForm: document.getElementById("lesson-form"),
  apiStatus: document.getElementById("api-status"),
  
  // Boutons d'Action Header & Lecteur
  toggleLibraryBtn: document.getElementById("toggle-library-btn"),
  openApiModalBtn: document.getElementById("open-api-modal-btn"),
  themeToggleBtn: document.getElementById("theme-toggle-btn"),
  themeIconDark: document.getElementById("theme-icon-dark"),
  themeIconLight: document.getElementById("theme-icon-light"),
  saveLessonBtn: document.getElementById("save-lesson-btn"),
  printLessonBtn: document.getElementById("print-lesson-btn"),
  clearLibraryBtn: document.getElementById("clear-library-btn"),
  
  // Vues & Panneaux
  librarySidebar: document.getElementById("library-sidebar"),
  placeholderView: document.getElementById("placeholder-view"),
  loadingView: document.getElementById("loading-view"),
  loadingStatusText: document.getElementById("loading-status-text"),
  lessonRenderContainer: document.getElementById("lesson-render-container"),
  readerScrollable: document.getElementById("reader-scrollable"),
  lessonsList: document.getElementById("lessons-list"),
  
  // Modal API
  apiModal: document.getElementById("api-modal"),
  closeApiModalBtn: document.getElementById("close-api-modal-btn"),
  saveApiKeyBtn: document.getElementById("save-api-key-btn"),
  deleteApiKeyBtn: document.getElementById("delete-api-key-btn"),
  apiKeyInput: document.getElementById("apiKey-input"), // Correction ci-dessous, lié à l'id du html
  apiKeyInputReal: document.getElementById("api-key-input"),
  apiModelSelect: document.getElementById("api-model-select")
};

// --- 1. Initialisation ---
document.addEventListener("DOMContentLoaded", () => {
  // Configurer le formulaire par défaut
  updateFormOptions();
  
  // Charger le thème enregistré
  initTheme();
  
  // Charger la clé API enregistrée
  updateApiStatus();
  
  // Charger la bibliothèque locale
  loadLibrary();
  
  // Enregistrer les écouteurs d'événements
  registerEventListeners();
});

// --- 2. Écouteurs d'Événements ---
function registerEventListeners() {
  // Changement de catégorie de niveau (Primaire / Collège / Lycée / Sup)
  elements.levelCategory.addEventListener("change", updateFormOptions);
  
  // Soumission du formulaire
  elements.lessonForm.addEventListener("submit", handleFormSubmit);
  
  // Toggles de l'interface
  elements.toggleLibraryBtn.addEventListener("click", toggleLibrary);
  elements.themeToggleBtn.addEventListener("click", toggleTheme);
  
  // Onglets du lecteur
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const tab = e.currentTarget.getAttribute("data-tab");
      switchTab(tab);
    });
  });
  
  // Modaux Clé API
  elements.openApiModalBtn.addEventListener("click", openApiModal);
  elements.closeApiModalBtn.addEventListener("click", closeApiModal);
  elements.saveApiKeyBtn.addEventListener("click", saveApiKey);
  elements.deleteApiKeyBtn.addEventListener("click", deleteApiKey);
  
  // Fermer le modal en cliquant à l'extérieur
  elements.apiModal.addEventListener("click", (e) => {
    if (e.target === elements.apiModal) closeApiModal();
  });
  
  // Enregistrement et impression
  elements.saveLessonBtn.addEventListener("click", saveCurrentLesson);
  elements.printLessonBtn.addEventListener("click", () => window.print());
  elements.clearLibraryBtn.addEventListener("click", clearLibrary);
}

// --- 3. Gestion Réactive du Formulaire ---
function updateFormOptions() {
  const category = elements.levelCategory.value;
  const data = ACADEMIC_LEVELS[category];
  
  if (!data) return;
  
  // Vider les sous-niveaux et matières
  elements.levelSub.innerHTML = "";
  elements.lessonSubject.innerHTML = "";
  
  // Remplir les sous-niveaux (ex: CP, CE1...)
  data.sublevels.forEach(sub => {
    const opt = document.createElement("option");
    opt.value = sub;
    opt.textContent = sub;
    elements.levelSub.appendChild(opt);
  });
  
  // Remplir les matières correspondantes
  Object.keys(data.skills).forEach(subject => {
    const opt = document.createElement("option");
    opt.value = subject;
    opt.textContent = subject;
    elements.lessonSubject.appendChild(opt);
  });
}

// --- 4. Gestion des Thèmes (Sombre/Clair) ---
function initTheme() {
  const storedTheme = localStorage.getItem("eduforge-theme") || "dark";
  document.documentElement.setAttribute("data-theme", storedTheme);
  updateThemeIcons(storedTheme);
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute("data-theme");
  const newTheme = currentTheme === "light" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", newTheme);
  localStorage.setItem("eduforge-theme", newTheme);
  updateThemeIcons(newTheme);
}

function updateThemeIcons(theme) {
  if (theme === "dark") {
    elements.themeIconDark.style.display = "none";
    elements.themeIconLight.style.display = "block";
  } else {
    elements.themeIconDark.style.display = "block";
    elements.themeIconLight.style.display = "none";
  }
}

// --- 5. Gestion de la Clé API ---
function openApiModal() {
  const storedKey = localStorage.getItem("gemini-api-key") || "";
  const storedModel = localStorage.getItem("gemini-api-model") || "gemini-1.5-flash";
  elements.apiKeyInputReal.value = storedKey;
  elements.apiModelSelect.value = storedModel;
  elements.apiModal.classList.add("active");
}

function closeApiModal() {
  elements.apiModal.classList.remove("active");
}

function saveApiKey() {
  const key = elements.apiKeyInputReal.value.trim();
  const model = elements.apiModelSelect.value;
  if (key) {
    localStorage.setItem("gemini-api-key", key);
    localStorage.setItem("gemini-api-model", model);
    alert("Paramètres API enregistrés avec succès !");
  } else {
    localStorage.removeItem("gemini-api-key");
    localStorage.removeItem("gemini-api-model");
  }
  closeApiModal();
  updateApiStatus();
}

function deleteApiKey() {
  localStorage.removeItem("gemini-api-key");
  localStorage.removeItem("gemini-api-model");
  elements.apiKeyInputReal.value = "";
  elements.apiModelSelect.value = "gemini-1.5-flash";
  alert("Paramètres API supprimés.");
  closeApiModal();
  updateApiStatus();
}

function updateApiStatus() {
  const key = localStorage.getItem("gemini-api-key");
  if (key && key.trim() !== "") {
    elements.apiStatus.className = "api-status-badge gemini";
    elements.apiStatus.innerHTML = `
      <span style="width: 8px; height: 8px; border-radius: 50%; background: currentColor;"></span>
      Mode Gemini API (Connecté)
    `;
  } else {
    elements.apiStatus.className = "api-status-badge local";
    elements.apiStatus.innerHTML = `
      <span style="width: 8px; height: 8px; border-radius: 50%; background: currentColor;"></span>
      Mode Local (Secours)
    `;
  }
}

// --- 6. Interface de Bibliothèque / Historique ---
function toggleLibrary() {
  elements.librarySidebar.classList.toggle("collapsed");
}

function loadLibrary() {
  const raw = localStorage.getItem("eduforge-saved-lessons");
  if (raw) {
    try {
      savedLessons = JSON.parse(raw);
    } catch (e) {
      savedLessons = [];
    }
  } else {
    savedLessons = [];
  }
  renderLibraryList();
}

function renderLibraryList() {
  elements.lessonsList.innerHTML = "";
  
  if (savedLessons.length === 0) {
    elements.lessonsList.innerHTML = `<div class="empty-library">Aucune leçon enregistrée en local.</div>`;
    return;
  }
  
  savedLessons.forEach(lesson => {
    const card = document.createElement("div");
    card.className = "lesson-card";
    if (currentLesson && currentLesson.id === lesson.id) {
      card.classList.add("active");
    }
    
    card.innerHTML = `
      <div class="lesson-card-subject">${lesson.subject} • ${lesson.level}</div>
      <div class="lesson-card-title">${lesson.theme}</div>
      <div class="lesson-card-meta">
        <span>${lesson.duration || "1h30"}</span>
        <span>${lesson.savedAt ? new Date(lesson.savedAt).toLocaleDateString() : ""}</span>
      </div>
      <button class="lesson-card-delete" title="Supprimer la leçon">
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
      </button>
    `;
    
    // Cliquer sur la carte pour charger la leçon
    card.addEventListener("click", () => loadLesson(lesson.id));
    
    // Bouton de suppression
    const delBtn = card.querySelector(".lesson-card-delete");
    delBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      deleteLesson(lesson.id);
    });
    
    elements.lessonsList.appendChild(card);
  });
}

function saveCurrentLesson() {
  if (!currentLesson) return;
  
  // Vérifier si elle est déjà enregistrée
  const existsIndex = savedLessons.findIndex(l => l.id === currentLesson.id);
  
  if (existsIndex > -1) {
    // Mettre à jour la leçon existante
    savedLessons[existsIndex] = {
      ...currentLesson,
      savedAt: new Date().toISOString()
    };
    alert("Leçon mise à jour dans la bibliothèque !");
  } else {
    // Ajouter une nouvelle leçon
    const lessonToSave = {
      ...currentLesson,
      savedAt: new Date().toISOString()
    };
    savedLessons.unshift(lessonToSave); // Ajouter en haut
    alert("Leçon enregistrée dans la bibliothèque !");
  }
  
  localStorage.setItem("eduforge-saved-lessons", JSON.stringify(savedLessons));
  renderLibraryList();
}

function loadLesson(id) {
  const lesson = savedLessons.find(l => l.id === id);
  if (!lesson) return;
  
  currentLesson = lesson;
  
  // Synchroniser le formulaire avec la leçon chargée
  const matchedCategory = Object.keys(ACADEMIC_LEVELS).find(cat => 
    ACADEMIC_LEVELS[cat].sublevels.includes(lesson.level)
  );
  
  if (matchedCategory) {
    elements.levelCategory.value = matchedCategory;
    updateFormOptions();
    elements.levelSub.value = lesson.level;
    elements.lessonSubject.value = lesson.subject;
  }
  elements.lessonTheme.value = lesson.theme;
  
  // Mettre à jour l'affichage
  elements.placeholderView.style.display = "none";
  elements.loadingView.style.display = "none";
  elements.lessonRenderContainer.style.display = "block";
  
  elements.saveLessonBtn.disabled = false;
  elements.printLessonBtn.disabled = false;
  
  switchTab("course");
  renderLibraryList(); // Met à jour la classe "active"
}

function deleteLesson(id) {
  if (!confirm("Voulez-vous vraiment supprimer cette leçon de votre bibliothèque ?")) return;
  
  savedLessons = savedLessons.filter(l => l.id !== id);
  localStorage.setItem("eduforge-saved-lessons", JSON.stringify(savedLessons));
  
  if (currentLesson && currentLesson.id === id) {
    currentLesson = null;
    elements.lessonRenderContainer.style.display = "none";
    elements.placeholderView.style.display = "flex";
    elements.saveLessonBtn.disabled = true;
    elements.printLessonBtn.disabled = true;
  }
  
  renderLibraryList();
}

function clearLibrary() {
  if (savedLessons.length === 0) return;
  if (!confirm("Voulez-vous vraiment supprimer toutes les leçons enregistrées ? Cette opération est irréversible.")) return;
  
  savedLessons = [];
  localStorage.removeItem("eduforge-saved-lessons");
  
  if (currentLesson) {
    currentLesson = null;
    elements.lessonRenderContainer.style.display = "none";
    elements.placeholderView.style.display = "flex";
    elements.saveLessonBtn.disabled = true;
    elements.printLessonBtn.disabled = true;
  }
  
  renderLibraryList();
}

// --- 7. Logique de Génération de Leçon ---
async function handleFormSubmit(e) {
  e.preventDefault();
  
  const level = elements.levelSub.value;
  const subject = elements.lessonSubject.value;
  const theme = elements.lessonTheme.value.trim();
  const apiKey = localStorage.getItem("gemini-api-key") || "";
  const model = localStorage.getItem("gemini-api-model") || "gemini-1.5-flash";
  
  if (!theme) return;
  
  // Basculer l'affichage vers l'écran de chargement
  elements.placeholderView.style.display = "none";
  elements.lessonRenderContainer.style.display = "none";
  elements.loadingView.style.display = "flex";
  
  elements.saveLessonBtn.disabled = true;
  elements.printLessonBtn.disabled = true;
  
  // Lancer des messages de statut de chargement pour rassurer l'utilisateur
  const statusMessages = [
    { time: 0, txt: "Analyse du niveau et interrogation des référentiels officiels..." },
    { time: 2000, txt: "Structuration du plan d'apprentissage & Définition des compétences cibles..." },
    { time: 5000, txt: "Rédaction détaillée des chapitres de cours et des cas pratiques..." },
    { time: 8000, txt: "Conception des activités d'évaluation et du quiz interactif..." },
    { time: 11000, txt: "Finalisation et mise en forme pédagogique de la fiche Enseignant..." }
  ];
  
  const statusTimers = [];
  statusMessages.forEach(msg => {
    const timer = setTimeout(() => {
      elements.loadingStatusText.textContent = msg.txt;
    }, msg.time);
    statusTimers.push(timer);
  });
  
  try {
    const lesson = await generateLesson(theme, level, subject, apiKey, model);
    
    // Annuler les minuteurs de statut
    statusTimers.forEach(clearTimeout);
    
    // Assigner un identifiant unique à la leçon
    lesson.id = 'lesson_' + Date.now();
    currentLesson = lesson;
    
    // Mettre à jour l'interface
    elements.loadingView.style.display = "none";
    elements.lessonRenderContainer.style.display = "block";
    elements.saveLessonBtn.disabled = false;
    elements.printLessonBtn.disabled = false;
    
    // Afficher par défaut l'onglet Cours
    switchTab("course");
    
  } catch (err) {
    statusTimers.forEach(clearTimeout);
    elements.loadingView.style.display = "none";
    elements.placeholderView.style.display = "flex";
    
    alert(`Échec de la génération : ${err.message}\n\nSi vous avez utilisé une clé API, vérifiez sa validité ou videz-la dans les "Paramètres API" pour utiliser le mode local hors-ligne.`);
  }
}

// --- 8. Gestion des Onglets du Lecteur ---
function switchTab(tabId) {
  activeTab = tabId;
  
  // Mettre à jour le bouton actif de l'onglet
  document.querySelectorAll(".tab-btn").forEach(btn => {
    if (btn.getAttribute("data-tab") === tabId) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
  
  // Rendre le contenu
  renderLessonTabContent();
  
  // Remonter en haut de la page de lecture
  elements.readerScrollable.scrollTop = 0;
}

// --- 9. Rendu Dynamique du Contenu de Leçon ---
function renderLessonTabContent() {
  if (!currentLesson) return;
  
  const container = elements.lessonRenderContainer;
  container.innerHTML = "";
  
  if (activeTab === "course") {
    // --- RENDU ONGLET : COURS ---
    
    // Métadonnées d'en-tête
    const headerMeta = document.createElement("div");
    headerMeta.className = "lesson-header-meta";
    headerMeta.innerHTML = `
      <span class="badge badge-level">${currentLesson.level}</span>
      <span class="badge badge-subject">${currentLesson.subject}</span>
      <span class="badge badge-duration">⏱️ ${currentLesson.duration || "1h30"}</span>
    `;
    container.appendChild(headerMeta);
    
    // Titre Principal
    const title = document.createElement("h2");
    title.className = "lesson-title-main";
    title.textContent = currentLesson.theme;
    container.appendChild(title);
    
    // Bar d'information sur le diplôme / référentiel
    const diplomaBar = document.createElement("div");
    diplomaBar.className = "diploma-info-bar";
    diplomaBar.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 2 2.5 3 6 3s6-1 6-3v-5"/></svg>
      <div>
        <div class="diploma-text-title">Référentiel de compétences</div>
        <div class="diploma-text-name">${currentLesson.diploma || "Programme officiel Éducation Nationale"}</div>
      </div>
    `;
    container.appendChild(diplomaBar);
    
    // Bloc Objectifs et Compétences
    const objBlock = document.createElement("div");
    objBlock.className = "lesson-card-block";
    objBlock.innerHTML = `
      <h3>Objectifs & Compétences visés</h3>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-top: 1rem;">
        <div>
          <h4 style="color: var(--primary); font-size: 0.95rem; text-transform: uppercase; margin-bottom: 0.5rem;">Objectifs d'apprentissage</h4>
          <ul style="padding-left: 1.25rem;">
            ${(currentLesson.objectives || []).map(obj => `<li>${obj}</li>`).join("")}
          </ul>
        </div>
        <div>
          <h4 style="color: var(--primary); font-size: 0.95rem; text-transform: uppercase; margin-bottom: 0.5rem;">Compétences du Référentiel</h4>
          <ul style="padding-left: 1.25rem;">
            ${(currentLesson.skills || []).map(skill => `<li>${skill}</li>`).join("")}
          </ul>
        </div>
      </div>
    `;
    container.appendChild(objBlock);
    
    // Prérequis (si existants)
    if (currentLesson.prerequisites && currentLesson.prerequisites.length > 0) {
      const prereq = document.createElement("div");
      prereq.className = "note-box";
      prereq.innerHTML = `
        <div class="note-box-title">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
          Prérequis recommandés
        </div>
        <ul style="padding-left: 1.25rem; font-size: 0.9rem; color: var(--text-main);">
          ${currentLesson.prerequisites.map(p => `<li>${p}</li>`).join("")}
        </ul>
      `;
      container.appendChild(prereq);
    }
    
    // Introduction
    if (currentLesson.intro) {
      const introBlock = document.createElement("div");
      introBlock.className = "lesson-card-block";
      introBlock.innerHTML = `
        <h3>Introduction</h3>
        <p style="font-size: 1.05rem; font-style: italic; line-height: 1.7; color: var(--text-main);">${parseMarkdown(currentLesson.intro)}</p>
      `;
      container.appendChild(introBlock);
    }
    
    // Sections du cours
    if (currentLesson.sections && currentLesson.sections.length > 0) {
      currentLesson.sections.forEach(section => {
        const secBlock = document.createElement("div");
        secBlock.className = "lesson-card-block";
        secBlock.innerHTML = `
          <h3>${section.title}</h3>
          <div>${parseMarkdown(section.content)}</div>
        `;
        container.appendChild(secBlock);
      });
    }
    
    // Synthèse "À retenir"
    if (currentLesson.summary) {
      const summaryBox = document.createElement("div");
      summaryBox.className = "summary-box";
      summaryBox.innerHTML = `
        <div class="summary-box-title">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
          L'essentiel à retenir !
        </div>
        <div style="line-height: 1.6; font-weight: 500;">${parseMarkdown(currentLesson.summary)}</div>
      `;
      container.appendChild(summaryBox);
    }
    
  } else if (activeTab === "exercises") {
    // --- RENDU ONGLET : EXERCICES & QUIZ ---
    
    // Section Exercices écrits
    const exBlock = document.createElement("div");
    exBlock.className = "lesson-card-block";
    exBlock.innerHTML = `<h3>Exercices d'application</h3>`;
    
    if (currentLesson.exercises && currentLesson.exercises.length > 0) {
      currentLesson.exercises.forEach((ex, idx) => {
        const item = document.createElement("div");
        item.className = "exercise-block";
        item.innerHTML = `
          <div class="exercise-header">
            <span class="exercise-title">Exercice ${idx + 1}</span>
            <span class="exercise-points">🎯 /${ex.points || 5} points</span>
          </div>
          <p style="font-size: 1rem; margin-bottom: 0.75rem;">${parseMarkdown(ex.question)}</p>
          <button class="btn exercise-correction-btn" style="padding: 0.4rem 0.8rem; font-size: 0.8rem;">
            👁️ Afficher la correction
          </button>
          <div class="exercise-correction">
            <strong style="color: var(--success); display: block; margin-bottom: 0.5rem;">Corrigé rédigé :</strong>
            <p style="font-size: 0.95rem; font-style: italic; white-space: pre-line;">${ex.correction}</p>
          </div>
        `;
        
        // Gérer le toggle de correction
        const btn = item.querySelector(".exercise-correction-btn");
        const corr = item.querySelector(".exercise-correction");
        btn.addEventListener("click", () => {
          const visible = corr.classList.toggle("visible");
          btn.textContent = visible ? "🙈 Masquer la correction" : "👁️ Afficher la correction";
        });
        
        exBlock.appendChild(item);
      });
    } else {
      exBlock.innerHTML += `<p style="color: var(--text-muted);">Aucun exercice écrit disponible pour cette leçon.</p>`;
    }
    container.appendChild(exBlock);
    
    // Section Quiz interactif (QCM)
    initQuizState();
    const quizWidget = document.createElement("div");
    quizWidget.id = "quiz-widget-container";
    quizWidget.className = "quiz-widget";
    container.appendChild(quizWidget);
    renderQuizStep();
    
  } else if (activeTab === "pedagogy") {
    // --- RENDU ONGLET : FICHE ENSEIGNANT ---
    
    const pedBlock = document.createElement("div");
    pedBlock.className = "lesson-card-block";
    pedBlock.innerHTML = `
      <h3>Fiche de préparation (Didactique)</h3>
      <p style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 1.5rem;">
        Cette fiche aide l'enseignant ou le tuteur à préparer et animer la séance de cours en classe ou en soutien personnalisé.
      </p>
      
      <div style="display: flex; flex-direction: column; gap: 1.5rem;">
        <div>
          <h4 style="color: var(--primary); margin-bottom: 0.5rem; display: flex; align-items: center; gap: 0.4rem;">
            ⏱️ Durée conseillée de la séance
          </h4>
          <p>${currentLesson.duration || "90 minutes"}</p>
        </div>
        
        <div>
          <h4 style="color: var(--primary); margin-bottom: 0.5rem; display: flex; align-items: center; gap: 0.4rem;">
            🛠️ Matériel requis & Ressources
          </h4>
          <p>${currentLesson.pedagogy?.materials || "Cahiers, calculatrice, règle."}</p>
        </div>
        
        <div>
          <h4 style="color: var(--primary); margin-bottom: 0.5rem; display: flex; align-items: center; gap: 0.4rem;">
            🎓 Différenciation pédagogique
          </h4>
          <p style="white-space: pre-line; line-height: 1.6;">${currentLesson.pedagogy?.differentiation || "Adapter le rythme."}</p>
        </div>
      </div>
    `;
    container.appendChild(pedBlock);
  }
}

// --- 10. Moteur du Quiz Interactif ---
function initQuizState() {
  quizState.currentQuestionIndex = 0;
  quizState.score = 0;
  quizState.selectedAnswer = null;
  quizState.answersHistory = [];
}

function renderQuizStep() {
  const container = document.getElementById("quiz-widget-container");
  if (!container || !currentLesson.quiz || currentLesson.quiz.length === 0) {
    if (container) {
      container.innerHTML = `<p style="color: var(--text-muted);">Aucun quiz interactif disponible.</p>`;
    }
    return;
  }
  
  const quizList = currentLesson.quiz;
  const isFinished = quizState.currentQuestionIndex >= quizList.length;
  
  container.innerHTML = "";
  
  if (isFinished) {
    // Écran final du score
    const percentage = Math.round((quizState.score / quizList.length) * 100);
    let message = "Excellent travail ! Vous maîtrisez parfaitement le sujet.";
    if (percentage < 50) message = "Continuez d'étudier la leçon et réessayez pour vous améliorer !";
    else if (percentage < 80) message = "Bon résultat ! Révisez les points d'ombre pour atteindre un sans-faute.";
    
    container.innerHTML = `
      <div class="quiz-score-screen fade-in">
        <h3>Évaluation Complétée !</h3>
        <div class="quiz-score-circle">${quizState.score} / ${quizList.length}</div>
        <h4 style="margin-bottom: 0.5rem;">Score de réussite : ${percentage}%</h4>
        <p style="color: var(--text-muted); margin-bottom: 1.5rem;">${message}</p>
        <button id="quiz-restart-btn" class="btn btn-primary">Recommencer le quiz</button>
      </div>
    `;
    
    document.getElementById("quiz-restart-btn").addEventListener("click", () => {
      initQuizState();
      renderQuizStep();
    });
    return;
  }
  
  // Rendu de la question courante
  const q = quizList[quizState.currentQuestionIndex];
  const answered = quizState.answersHistory[quizState.currentQuestionIndex] !== undefined;
  
  const widgetHtml = `
    <div class="quiz-header">
      <h3>
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
        Vérification des acquis (QCM)
      </h3>
      <span class="quiz-progress">Question ${quizState.currentQuestionIndex + 1} sur ${quizList.length}</span>
    </div>
    
    <div class="quiz-question-container">
      <div class="quiz-question-title">${q.question}</div>
      <div class="quiz-options" id="quiz-options-list">
        <!-- Rempli par les options de réponse -->
      </div>
      
      <div class="quiz-explanation" id="quiz-explanation-box">
        <div class="quiz-explanation-title">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
          Explication pédagogique
        </div>
        <p id="quiz-explanation-text" style="font-size: 0.9rem; line-height: 1.5; font-style: italic;"></p>
      </div>
    </div>
    
    <div class="quiz-footer">
      <button id="quiz-next-btn" class="btn btn-primary" style="display: ${answered ? 'inline-flex' : 'none'};">
        ${quizState.currentQuestionIndex === quizList.length - 1 ? 'Terminer' : 'Question Suivante'}
      </button>
    </div>
  `;
  
  container.innerHTML = widgetHtml;
  
  const optionsList = document.getElementById("quiz-options-list");
  const explanationBox = document.getElementById("quiz-explanation-box");
  const explanationText = document.getElementById("quiz-explanation-text");
  const nextBtn = document.getElementById("quiz-next-btn");
  
  q.options.forEach((optText, idx) => {
    const btnOpt = document.createElement("button");
    btnOpt.className = "quiz-option";
    
    // Lettres A, B, C, D
    const letter = String.fromCharCode(65 + idx);
    btnOpt.innerHTML = `
      <span class="quiz-option-index">${letter}</span>
      <span>${optText}</span>
    `;
    
    // Si la question a déjà été répondue
    if (answered) {
      btnOpt.disabled = true;
      const userAns = quizState.answersHistory[quizState.currentQuestionIndex];
      
      if (idx === q.answer) {
        btnOpt.classList.add("correct");
      } else if (idx === userAns) {
        btnOpt.classList.add("incorrect");
      }
    } else {
      // Écouteur de clic pour soumettre la réponse
      btnOpt.addEventListener("click", () => {
        handleQuizAnswer(idx);
      });
    }
    
    optionsList.appendChild(btnOpt);
  });
  
  // Afficher l'explication si répondue
  if (answered) {
    explanationText.textContent = q.explanation || "Bonne réponse !";
    explanationBox.classList.add("visible");
  }
  
  // Écouteur pour la question suivante
  nextBtn.addEventListener("click", () => {
    quizState.currentQuestionIndex++;
    renderQuizStep();
  });
}

function handleQuizAnswer(selectedIndex) {
  const q = currentLesson.quiz[quizState.currentQuestionIndex];
  
  // Enregistrer le choix de l'utilisateur
  quizState.answersHistory[quizState.currentQuestionIndex] = selectedIndex;
  
  const isCorrect = selectedIndex === q.answer;
  if (isCorrect) {
    quizState.score++;
  }
  
  // Mettre à jour l'affichage immédiatement
  renderQuizStep();
}

// --- 11. Mini-parseur Markdown (Utilitaires) ---
function parseMarkdown(text) {
  if (!text) return "";
  
  let html = text;
  
  // Échappement anti-XSS rudimentaire sur les balises directes (optionnel si fait proprement)
  html = html
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  
  // Remplacer les gras **texte** par <strong>
  html = html.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
  
  // Remplacer les italiques *texte* par <em>
  html = html.replace(/\*(.*?)\*/g, "<em>$1</em>");
  
  // Remplacer les codes en ligne `code` par <code>
  html = html.replace(/`(.*?)`/g, "<code>$1</code>");
  
  // Formules mathématiques mathématiques simples en latex ($x^2$ ou $$x^2$$)
  html = html.replace(/\$\$(.*?)\$\$/g, '<div style="text-align:center; margin:1rem 0; font-family: monospace; font-size:1.1rem;">$1</div>');
  html = html.replace(/\$(.*?)\$/g, '<code style="font-family:monospace; background: transparent; padding: 0;">$1</code>');
  
  // Détection des listes à puces
  const lines = html.split("\n");
  let inList = false;
  let result = [];
  
  for (let line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
      if (!inList) {
        result.push('<ul style="padding-left:1.5rem; margin-bottom:1rem;">');
        inList = true;
      }
      result.push(`<li style="margin-bottom:0.35rem;">${trimmed.substring(2)}</li>`);
    } else {
      if (inList) {
        result.push("</ul>");
        inList = false;
      }
      result.push(line);
    }
  }
  if (inList) {
    result.push("</ul>");
  }
  
  // Re-assemblage et passage en paragraphes/retours à la ligne
  let finalHtml = result.join("\n");
  
  // Convertir les doubles retours à la ligne en paragraphes
  finalHtml = finalHtml.split("\n\n").map(p => {
    if (p.trim().startsWith("<ul") || p.trim().startsWith("<div") || p.trim().startsWith("<li")) {
      return p;
    }
    return `<p style="margin-bottom: 1rem;">${p.replace(/\n/g, "<br>")}</p>`;
  }).join("");
  
  return finalHtml;
}
