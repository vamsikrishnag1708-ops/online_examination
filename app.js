const TIME_PER_QUESTION = 30;
const HIGHSCORE_KEY = "quizpulse_highscores_v1";
const THEME_KEY = "quizpulse_theme_v1";

const screens = {
  setup: document.getElementById("setup-screen"),
  quiz: document.getElementById("quiz-screen"),
  results: document.getElementById("results-screen"),
};

const els = {
  themeToggle: document.getElementById("theme-toggle"),
  quizForm: document.getElementById("quiz-form"),
  categorySelect: document.getElementById("category-select"),
  difficultySelect: document.getElementById("difficulty-select"),
  countSelect: document.getElementById("count-select"),
  timerToggle: document.getElementById("timer-toggle"),
  highscorePanel: document.getElementById("highscore-panel"),
  highscoreList: document.getElementById("highscore-list"),
  clearScoresBtn: document.getElementById("clear-scores-btn"),

  questionCounter: document.getElementById("question-counter"),
  categoryBadge: document.getElementById("category-badge"),
  difficultyBadge: document.getElementById("difficulty-badge"),
  scoreDisplay: document.getElementById("score-display"),
  streakDisplay: document.getElementById("streak-display"),
  progressBar: document.getElementById("progress-bar"),
  timerRow: document.getElementById("timer-row"),
  timerBar: document.getElementById("timer-bar"),
  timerText: document.getElementById("timer-text"),
  questionText: document.getElementById("question-text"),
  optionsContainer: document.getElementById("options-container"),
  feedbackBox: document.getElementById("feedback-box"),
  feedbackTitle: document.getElementById("feedback-title"),
  feedbackExplanation: document.getElementById("feedback-explanation"),
  quitBtn: document.getElementById("quit-btn"),
  nextBtn: document.getElementById("next-btn"),

  scoreRing: document.getElementById("score-ring"),
  finalPercent: document.getElementById("final-percent"),
  resultsMessage: document.getElementById("results-message"),
  finalScore: document.getElementById("final-score"),
  finalStreak: document.getElementById("final-streak"),
  finalTime: document.getElementById("final-time"),
  playAgainBtn: document.getElementById("play-again-btn"),
  changeSettingsBtn: document.getElementById("change-settings-btn"),
  reviewList: document.getElementById("review-list"),
};

let state = {
  questions: [],
  currentIndex: 0,
  score: 0,
  streak: 0,
  bestStreak: 0,
  timed: true,
  timeLeft: TIME_PER_QUESTION,
  timerId: null,
  startTime: 0,
  answered: false,
  history: [],
};

// Theme handling
function initTheme() {
  const saved = localStorage.getItem(THEME_KEY) || "light";
  document.documentElement.setAttribute("data-theme", saved);
  els.themeToggle.textContent = saved === "dark" ? "☀️" : "🌙";
}

els.themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem(THEME_KEY, next);
  els.themeToggle.textContent = next === "dark" ? "☀️" : "🌙";
});

function showScreen(name) {
  Object.values(screens).forEach((s) => s.classList.remove("active"));
  screens[name].classList.add("active");
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildQuestions() {
  const cat = els.categorySelect.value;
  const diff = els.difficultySelect.value;
  const count = parseInt(els.countSelect.value, 10);

  let pool = QUESTION_BANK.filter((q) => {
    const matchCat = cat === "all" || q.category === cat;
    const matchDiff = diff === "all" || q.difficulty === diff;
    return matchCat && matchDiff;
  });

  if (pool.length === 0) {
    pool = [...QUESTION_BANK];
  }

  return shuffle(pool).slice(0, Math.min(count, pool.length));
}

function startQuiz() {
  clearInterval(state.timerId);
  state = {
    questions: buildQuestions(),
    currentIndex: 0,
    score: 0,
    streak: 0,
    bestStreak: 0,
    timed: els.timerToggle.checked,
    timeLeft: TIME_PER_QUESTION,
    timerId: null,
    startTime: Date.now(),
    answered: false,
    history: [],
  };

  els.timerRow.classList.toggle("hidden", !state.timed);
  showScreen("quiz");
  renderQuestion();
}

function renderQuestion() {
  const q = state.questions[state.currentIndex];
  const total = state.questions.length;
  state.answered = false;

  els.questionCounter.textContent = `Question ${state.currentIndex + 1} / ${total}`;
  els.categoryBadge.textContent = q.category;
  els.difficultyBadge.textContent = q.difficulty;
  els.scoreDisplay.textContent = state.score;
  els.streakDisplay.textContent = state.streak;
  els.progressBar.style.width = `${(state.currentIndex / total) * 100}%`;

  els.questionText.textContent = q.question;
  els.feedbackBox.classList.add("hidden");
  els.feedbackBox.classList.remove("correct", "wrong");
  els.nextBtn.classList.add("hidden");
  els.nextBtn.textContent =
    state.currentIndex === total - 1 ? "See Results →" : "Next Question →";

  els.optionsContainer.innerHTML = "";
  const keys = ["A", "B", "C", "D"];
  q.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.innerHTML = `<span class="option-key">${keys[idx]}</span><span>${escapeHtml(opt)}</span>`;
    btn.addEventListener("click", () => selectOption(idx));
    els.optionsContainer.appendChild(btn);
  });

  if (state.timed) {
    startTimer();
  }
}

function startTimer() {
  clearInterval(state.timerId);
  state.timeLeft = TIME_PER_QUESTION;
  updateTimerUI();

  state.timerId = setInterval(() => {
    state.timeLeft -= 1;
    updateTimerUI();
    if (state.timeLeft <= 0) {
      clearInterval(state.timerId);
      handleTimeout();
    }
  }, 1000);
}

function updateTimerUI() {
  const pct = Math.max(0, (state.timeLeft / TIME_PER_QUESTION) * 100);
  els.timerBar.style.width = `${pct}%`;
  els.timerText.textContent = `${state.timeLeft}s`;
  els.timerBar.classList.remove("warning", "danger");
  if (state.timeLeft <= 8) {
    els.timerBar.classList.add("danger");
  } else if (state.timeLeft <= 15) {
    els.timerBar.classList.add("warning");
  }
}

function selectOption(selectedIndex) {
  if (state.answered) return;
  state.answered = true;
  clearInterval(state.timerId);

  const q = state.questions[state.currentIndex];
  const isCorrect = selectedIndex === q.answer;
  const buttons = els.optionsContainer.querySelectorAll(".option-btn");

  buttons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === q.answer) btn.classList.add("correct");
    if (idx === selectedIndex && !isCorrect) btn.classList.add("wrong");
  });

  if (isCorrect) {
    state.score += 1;
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    els.feedbackTitle.textContent = "Correct!";
    els.feedbackBox.classList.add("correct");
  } else {
    state.streak = 0;
    els.feedbackTitle.textContent = "Incorrect";
    els.feedbackBox.classList.add("wrong");
  }

  state.history.push({
    question: q.question,
    selected: q.options[selectedIndex],
    correct: q.options[q.answer],
    isCorrect,
  });

  els.scoreDisplay.textContent = state.score;
  els.streakDisplay.textContent = state.streak;
  els.feedbackExplanation.textContent = q.explanation;
  els.feedbackBox.classList.remove("hidden");
  els.nextBtn.classList.remove("hidden");
}

function handleTimeout() {
  if (state.answered) return;
  state.answered = true;
  state.streak = 0;

  const q = state.questions[state.currentIndex];
  const buttons = els.optionsContainer.querySelectorAll(".option-btn");
  buttons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === q.answer) btn.classList.add("correct");
  });

  state.history.push({
    question: q.question,
    selected: "Time expired",
    correct: q.options[q.answer],
    isCorrect: false,
  });

  els.streakDisplay.textContent = 0;
  els.feedbackTitle.textContent = "Time's up!";
  els.feedbackExplanation.textContent = q.explanation;
  els.feedbackBox.classList.add("wrong");
  els.feedbackBox.classList.remove("hidden");
  els.nextBtn.classList.remove("hidden");
}

function nextQuestion() {
  if (state.currentIndex < state.questions.length - 1) {
    state.currentIndex += 1;
    renderQuestion();
  } else {
    finishQuiz();
  }
}

function finishQuiz() {
  clearInterval(state.timerId);
  const total = state.questions.length;
  const pct = Math.round((state.score / total) * 100);
  const elapsedSec = Math.round((Date.now() - state.startTime) / 1000);

  els.finalPercent.textContent = `${pct}%`;
  els.scoreRing.style.background = `conic-gradient(var(--primary) ${pct * 3.6}deg, var(--surface-alt) 0deg)`;
  els.finalScore.textContent = `${state.score} / ${total}`;
  els.finalStreak.textContent = state.bestStreak;
  els.finalTime.textContent = `${elapsedSec}s`;

  if (pct >= 80) {
    els.resultsMessage.textContent = "Outstanding performance! You really know your stuff.";
  } else if (pct >= 50) {
    els.resultsMessage.textContent = "Solid effort! A little more practice and you'll ace it.";
  } else {
    els.resultsMessage.textContent = "Keep learning! Review the answers below and try again.";
  }

  saveHighScore({
    category: els.categorySelect.value === "all" ? "Mixed" : els.categorySelect.value,
    score: `${state.score}/${total}`,
    pct,
    date: new Date().toLocaleDateString(),
  });

  renderReview();
  showScreen("results");
}

function renderReview() {
  els.reviewList.innerHTML = "";
  state.history.forEach((item, idx) => {
    const div = document.createElement("div");
    div.className = `review-item ${item.isCorrect ? "correct" : "wrong"}`;
    div.innerHTML = `
      <p class="review-q">${idx + 1}. ${escapeHtml(item.question)}</p>
      <p class="review-meta">Your answer: <strong>${escapeHtml(item.selected)}</strong>${
        item.isCorrect ? "" : ` · Correct: <strong>${escapeHtml(item.correct)}</strong>`
      }</p>
    `;
    els.reviewList.appendChild(div);
  });
}

function loadHighScores() {
  try {
    return JSON.parse(localStorage.getItem(HIGHSCORE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveHighScore(entry) {
  const scores = loadHighScores();
  scores.unshift(entry);
  localStorage.setItem(HIGHSCORE_KEY, JSON.stringify(scores.slice(0, 5)));
  renderHighScores();
}

function renderHighScores() {
  const scores = loadHighScores();
  els.highscorePanel.classList.toggle("hidden", scores.length === 0);
  els.highscoreList.innerHTML = "";
  scores.forEach((s) => {
    const li = document.createElement("li");
    li.className = "highscore-item";
    li.innerHTML = `<span>${escapeHtml(s.category)} · ${s.date}</span><strong>${s.score} (${s.pct}%)</strong>`;
    els.highscoreList.appendChild(li);
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Event listeners
els.quizForm.addEventListener("submit", (e) => {
  e.preventDefault();
  startQuiz();
});

els.nextBtn.addEventListener("click", nextQuestion);

els.quitBtn.addEventListener("click", () => {
  clearInterval(state.timerId);
  showScreen("setup");
});

els.playAgainBtn.addEventListener("click", startQuiz);
els.changeSettingsBtn.addEventListener("click", () => showScreen("setup"));

els.clearScoresBtn.addEventListener("click", () => {
  localStorage.removeItem(HIGHSCORE_KEY);
  renderHighScores();
});

// Keyboard shortcuts: 1-4 to answer, Enter for next
document.addEventListener("keydown", (e) => {
  if (!screens.quiz.classList.contains("active")) return;
  if (!state.answered && ["1", "2", "3", "4"].includes(e.key)) {
    const idx = parseInt(e.key, 10) - 1;
    if (idx < state.questions[state.currentIndex].options.length) {
      selectOption(idx);
    }
  } else if (state.answered && e.key === "Enter") {
    nextQuestion();
  }
});

initTheme();
renderHighScores();
