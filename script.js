// ==================
// STARE
// ==================
let currentIndex = 0;
let score = 0;
let quizQuestions = [];
let shuffleAnswers = true;

// ==================
// ELEMENTE
// ==================
const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const endScreen = document.getElementById("endScreen");

const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");
const shuffleToggle = document.getElementById("shuffleToggle");

const counterEl = document.getElementById("counter");
const scoreBadge = document.getElementById("scoreBadge");
const questionText = document.getElementById("questionText");
const questionHint = document.getElementById("questionHint");
const answerArea = document.getElementById("answerArea");
const feedback = document.getElementById("feedback");
const checkBtn = document.getElementById("checkBtn");
const nextBtn = document.getElementById("nextBtn");

// ==================
// HELPERS
// ==================
function shuffleArray(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function normalize(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, "")
    .trim();
}

function resetUI() {
  feedback.className = "feedback hidden";
  feedback.innerHTML = "";
  nextBtn.classList.add("hidden");
}

// ==================
// START
// ==================
startBtn.onclick = () => {
  shuffleAnswers = shuffleToggle.checked;
  quizQuestions = QUESTIONS.slice();

  currentIndex = 0;
  score = 0;

  startScreen.classList.add("hidden");
  endScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");

  loadQuestion();
};

// ==================
// LOAD QUESTION
// ==================
function loadQuestion() {
  resetUI();
  answerArea.innerHTML = "";

  const q = quizQuestions[currentIndex];

  counterEl.textContent = `Întrebarea ${currentIndex + 1} / ${quizQuestions.length}`;
  scoreBadge.textContent = `Scor: ${score}`;
  questionText.textContent = q.question;

  questionHint.classList.toggle("hidden", !q.hint);
  questionHint.textContent = q.hint || "";

  if (q.type === "single" || q.type === "multi") renderChoices(q);
  if (q.type === "definition") renderText();
  if (q.type === "enumTokens") renderText();
}

// ==================
// RENDER
// ==================
function renderChoices(q) {
  let opts = q.options.slice();
  if (shuffleAnswers) opts = shuffleArray(opts);

  opts.forEach(o => {
    const label = document.createElement("label");
    label.className = "option";

    const input = document.createElement("input");
    input.type = q.type === "single" ? "radio" : "checkbox";
    input.name = "answer";
    input.value = o.id;

    const span = document.createElement("span");
    span.textContent = `${o.id}. ${o.text}`;

    label.append(input, span);
    answerArea.appendChild(label);
  });
}

function renderText() {
  const ta = document.createElement("textarea");
  ta.placeholder = "Scrie răspunsul aici...";
  answerArea.appendChild(ta);
}

// ==================
// CHECK
// ==================
checkBtn.onclick = () => {
  const q = quizQuestions[currentIndex];
  resetUI();

  if (q.type === "single" || q.type === "multi") checkChoice(q);
  else if (q.type === "definition") showDefinition(q);
  else if (q.type === "enumTokens") checkEnum(q);

  nextBtn.classList.remove("hidden");
};

function checkChoice(q) {
  const selected = [...answerArea.querySelectorAll("input:checked")]
    .map(i => i.value);

  const correctSorted = q.correct.slice().sort().join(",");
  const selectedSorted = selected.slice().sort().join(",");

  if (selectedSorted === correctSorted) {
    score++;
    feedback.className = "feedback ok";
    feedback.textContent = "Răspuns corect.";
  } else {
    feedback.className = "feedback bad";

    const correctTexts = q.options
      .filter(o => q.correct.includes(o.id))
      .map(o => `<b>${o.id}</b>. ${o.text}`)
      .join("<br>");

    feedback.innerHTML = `
      Răspuns greșit.<br>
      <b>Răspuns corect:</b><br>
      ${correctTexts}
    `;
  }
}


function showDefinition(q) {
  feedback.className = "feedback info";
  feedback.innerHTML = `
    <b>Definiția corectă:</b><br>
    ${q.correctText}
  `;
}


function checkEnum(q) {
  const text = answerArea.querySelector("textarea").value;
  const tokens = normalize(text).split(/[,;\n]/).filter(Boolean);

  let found = 0;
  const foundLabels = [];

  q.expectedAnyOf.forEach(group => {
    const ok = group.some(g =>
      tokens.includes(normalize(g))
    );
    if (ok) {
      found++;
      foundLabels.push(group[0]);
    }
  });

  const needed = q.requiredCount || q.expectedAnyOf.length;

  if (found >= needed) {
    score++;
    feedback.className = "feedback ok";
    feedback.textContent =
      `Corect. Ai identificat ${found} / ${needed} elemente.`;
  } else {
    const allCorrect = q.expectedAnyOf
      .map(g => g[0])
      .join(", ");

    feedback.className = "feedback bad";
    feedback.innerHTML = `
      Răspuns incomplet.<br>
      Ai identificat ${found} / ${needed}.<br><br>
      <b>Răspuns corect:</b><br>
      ${allCorrect}
    `;
  }
}


// ==================
// NEXT
// ==================
nextBtn.onclick = () => {
  currentIndex++;
  if (currentIndex >= quizQuestions.length) {
    quizScreen.classList.add("hidden");
    endScreen.classList.remove("hidden");
    document.getElementById("finalText").textContent =
      `Scor final: ${score} / ${quizQuestions.length}`;
  } else {
    loadQuestion();
  }
};
