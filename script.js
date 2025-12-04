// ----------------------------
// Demo & formula database
// ----------------------------
const demoData = {
  btech: { subjects: "Maths-1, Physics, C++", examDate: "2025-12-15", dailyHours: 3 },
  backlog: { subjects: "Mechanics", examDate: "2025-12-10", dailyHours: 2 },
  final: { subjects: "DSA, OS, Networks", examDate: "2025-12-20", dailyHours: 4 }
};

const formulaDatabase = {
  'integration': {
    name: "📈 Integration Formulas",
    video: "https://youtu.be/rfG8ce4nNh0?si=gFZxXmVImstFtFbc",
    plan: ['Day 1: Basic Formulas', 'Day 2: Definite Integration', 'Day 3: Applications'],
    formulas: ['∫xⁿ dx = xⁿ⁺¹/(n+1) + C', '∫eˣ dx = eˣ + C', '∫sin(x) dx = -cos(x) + C', '∫cos(x) dx = sin(x) + C', '∫1/x dx = ln|x| + C'],
    explanation: ["Reverse of differentiation", "Area under curve", "Practice substitution", "Integration by parts: ∫uv=uv-∫vdu", "Physics applications"]
  },
  'differentiation': {
    name: "📉 Differentiation",
    video: "https://youtu.be/IvLpN1G1Ncg?si=mNvhwN9b683_uM9Z",
    plan: ['Day 1: Basics & Rules', 'Day 2: Trigonometric', 'Day 3: Applications'],
    formulas: ['d/dx(xⁿ) = nxⁿ⁻¹', 'd/dx(sin x) = cos x', 'd/dx(cos x) = -sin x', 'd/dx(eˣ) = eˣ', 'd/dx(ln x) = 1/x', 'Chain Rule: dy/dx = dy/du × du/dx'],
    explanation: ['Rate of change', 'Slope of tangent', 'Velocity & acceleration', 'Optimization', 'Applications in Physics']
  },
  'force system': {
    name: "⚖️ Force System",
    video: "https://youtu.be/yrJBouQkPhY?si=Q3ep4KSqHzqpMFcT",
    plan: ['Day 1: Basic Forces', 'Day 2: Equilibrium', 'Day 3: Resultant'],
    formulas: ['F = ma', 'Fₙₑₜ = ΣF', 'ΣFˣ=0, ΣFʸ=0 (Equilibrium)', 'M = F×d', 'Lami: F₁/sinα = F₂/sinβ'],
    explanation: ["Resolve into components", "Free Body Diagram", "Lami's Theorem", "Vector sum", "3D components"]
  },
  'chemistry mole': {
    name: "🧪 Mole Concept",
    video: "https://youtu.be/4q2elWPfB6A?si=r63q5agQkZnAFasR",
    plan: ['Day 1: Basic Mole', 'Day 2: Calculations', 'Day 3: Stoichiometry'],
    formulas: ['n = Mass/Molar Mass', 'Molecules = n×6.022×10²³', 'M = Moles/L', 'm = Moles/kg', 'PPM = (mass/mass)×10⁶'],
    explanation: ["1 mole = 6.022×10²³", "Atomic→Molar mass", "Gas: V=nRT/P", "Stoichiometry ratios", "Concentration units"]
  },
  'newton laws': {
    name: "🍎 Newton’s Laws",
    video: "",
    plan: ['Day 1: 1st & 2nd', 'Day 2: 3rd Law', 'Day 3: Applications'],
    formulas: ['1st: Inertia', '2nd: F=ma', '3rd: F=-F', 'J=FΔt=mΔv', 'p=mv'],
    explanation: ["Resistance to motion change", "Net force=acceleration", "Action-Reaction", "Collisions", "Rockets"]
  },
  'binary search': {
    name: "🔍 Binary Search",
    video: "https://youtu.be/eVuPCG5eIr4?si=ac1lJReMoKQlWREy",
    plan: ['Day 1: Algorithm', 'Day 2: Code', 'Day 3: Problems'],
    formulas: ['O(log n)', 'O(1) space', 'mid=low+(high-low)/2', 'log₂(n)+1 comparisons', 'Sorted array'],
    explanation: ["Divide & Conquer", "Halves search space", "3 cases", "Edge cases", "Databases"]
  }
};

// ----------------------------
// Quiz DB (per subject)
// ----------------------------
const quizDatabase = {
  integration: [
    { question: "What is ∫x² dx ?", options: ["x³/3 + C", "x²", "2x"], answer: 0 },
    { question: "What is ∫sin x dx ?", options: ["sin x", "-cos x", "cos x"], answer: 1 }
  ],
  differentiation: [
    { question: "d/dx (x²) = ?", options: ["2x", "x", "x²"], answer: 0 },
    { question: "d/dx (sin x) = ?", options: ["cos x", "-sin x", "tan x"], answer: 0 }
  ],
  "force system": [
    { question: "Newton's 2nd law formula?", options: ["F = mv", "F = ma", "p = mv"], answer: 1 }
  ],
  "chemistry mole": [
    { question: "1 mole is equal to?", options: ["6.022×10²³", "100", "1"], answer: 0 }
  ],
  "binary search": [
    { question: "Time complexity of binary search?", options: ["O(n)", "O(log n)", "O(1)"], answer: 1 }
  ]
};

// ----------------------------
// Helpers & UI functions
// ----------------------------
function showPage(pageId) {
  document.querySelectorAll('.page').forEach(p => p.style.display = 'none');
  const page = document.getElementById(pageId);
  if (page) page.style.display = 'block';

  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
  const active = document.querySelector(`.nav-links a[data-page="${pageId}"]`);
  if (active) active.classList.add('active');

  if (pageId === 'progress') updateProgress();
}

// Plan generator
function generatePlan() {
  const subjectsInput = document.getElementById('subjects').value.trim();
  const examDateVal = document.getElementById('examDate').value;
  const dailyHours = parseInt(document.getElementById('dailyHours').value, 10);

  if (!subjectsInput || !examDateVal) { alert('Please fill subjects and exam date.'); return; }

  const subjects = subjectsInput.split(',').map(s => s.trim()).filter(Boolean);
  const today = new Date();
  const examDate = new Date(examDateVal + 'T00:00:00');
  let rawDays = Math.ceil((examDate - today) / (1000*60*60*24));
  const days = Math.max(0, rawDays);

  const maxRows = Math.min(Math.max(days, 7), 30);
  let planHtml = `<table><thead><tr><th>Day</th><th>Subjects (${dailyHours}hrs)</th><th>Hours</th></tr></thead><tbody>`;

  for (let day = 1; day <= Math.min(days || 7, maxRows); day++) {
    const slice = [];
    for (let h = 0; h < dailyHours; h++) {
      slice.push(subjects[(day + h - 1) % subjects.length]);
    }
    planHtml += `<tr><td><strong>Day ${day}</strong></td><td>${slice.join(', ')}</td><td>${dailyHours}h</td></tr>`;
  }
  planHtml += `</tbody></table>`;

  document.getElementById('planTable').innerHTML = planHtml;
  document.getElementById('planResult').style.display = 'block';
  document.getElementById('planResult').scrollIntoView({ behavior: 'smooth' });
}

// Load demo
function loadDemo(demoKey) {
  const data = demoData[demoKey];
  if (!data) return;
  document.getElementById('subjects').value = data.subjects;
  document.getElementById('examDate').value = data.examDate;
  document.getElementById('dailyHours').value = data.dailyHours;
  generatePlan();
}

// YouTube embed helper
function youtubeEmbedSrc(url) {
  try {
    const u = new URL(url);
    let id = '';
    if (u.hostname.includes('youtu.be')) {
      id = u.pathname.slice(1);
    } else {
      id = u.searchParams.get('v') || '';
      const pathParts = u.pathname.split('/');
      const shortsIndex = pathParts.indexOf('shorts');
      if (!id && shortsIndex >= 0 && pathParts[shortsIndex+1]) id = pathParts[shortsIndex+1];
    }
    id = id.split('?')[0];
    if (!id) return null;
    return `https://www.youtube.com/embed/${id}`;
  } catch (e) {
    return null;
  }
}

// Generate AI plan + show formulas + quiz
function generateAIPlan() {
  const topicRaw = document.getElementById('topicName').value.toLowerCase().trim();
  const days = document.getElementById('aiDays').value;
  const key = topicRaw || 'integration';
  const formulaData = formulaDatabase[key] || formulaDatabase['integration'];

  const watchBtn = formulaData.video ? `<a class="watch-btn" href="${formulaData.video}" target="_blank" rel="noopener noreferrer">▶ Watch Video</a>` : '';
  const embedToggle = formulaData.video ? `<button id="embedToggle" class="btn" style="width:auto;margin-left:10px;padding:8px 12px;font-size:0.95rem;">Embed Video</button>` : '';

  let aiHtml = `
    <div style="background: linear-gradient(135deg, #f0f9ff, #e0f2fe); padding: 1rem; border-radius: 12px; border-left: 4px solid var(--primary); margin-top: .5rem;">
      <h3 style="color: var(--primary)">${formulaData.name}</h3>
      <div style="margin:8px 0;">${watchBtn} ${embedToggle}</div>
      <h4>📅 ${days} Day Plan</h4>
      <ul>${formulaData.plan.map(p => `<li>${p}</li>`).join('')}</ul>
      <h4 style="color:#ef4444;margin-top:8px">🔥 FORMULAS</h4>
      ${formulaData.formulas.map(f => `<pre style="background:#fff;padding:8px;border-radius:8px;font-family:monospace;">${f}</pre>`).join('')}
      <h4>💡 Key Concepts</h4>
      <ul>${formulaData.explanation.map(p => `<li>${p}</li>`).join('')}</ul>
    </div>
  `;

  document.getElementById('aiContent').innerHTML = aiHtml;
  document.getElementById('aiResult').style.display = 'block';
  document.getElementById('aiResult').scrollIntoView({ behavior: 'smooth' });

  // embed toggle wiring
  const embedContainer = document.getElementById('videoEmbedContainer');
  const embedWrapper = document.getElementById('embedWrapper');
  embedContainer.style.display = 'none';
  embedWrapper.innerHTML = '';

  if (formulaData.video) {
    const embedBtn = document.getElementById('embedToggle');
    let embedded = false;
    embedBtn.addEventListener('click', () => {
      const src = youtubeEmbedSrc(formulaData.video);
      if (!src) { alert('Cannot embed this video — invalid link.'); return; }
      if (!embedded) {
        embedWrapper.innerHTML = `<iframe src="${src}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
        embedContainer.style.display = 'block';
        embedBtn.textContent = 'Hide Embed';
        embedded = true;
        embedContainer.scrollIntoView({ behavior: 'smooth' });
      } else {
        embedWrapper.innerHTML = '';
        embedContainer.style.display = 'none';
        embedBtn.textContent = 'Embed Video';
        embedded = false;
      }
    });
  }

  // After showing content, render quiz for this topic (if available)
  generateQuiz(key);
}

// Quick formula button
function quickFormula(topic) {
  document.getElementById('topicName').value = topic;
  generateAIPlan();
}

// Quiz generator + scoring
function generateQuiz(topic) {
  const quizData = quizDatabase[topic];
  if (!quizData) return; // no quiz for this topic

  // Build quiz HTML appended to aiContent
  const container = document.getElementById('aiContent');
  const quizDiv = document.createElement('div');
  quizDiv.id = 'quizArea';
  quizDiv.innerHTML = `<h3 style="margin-top:12px">📝 Quick Quiz - ${topic}</h3>`;

  const form = document.createElement('form');
  form.id = 'quizForm';

  quizData.forEach((q, idx) => {
    const qBox = document.createElement('div');
    qBox.className = 'quiz-question';
    qBox.innerHTML = `<p><strong>Q${idx+1}. ${q.question}</strong></p>`;
    q.options.forEach((opt, oi) => {
      const id = `q${idx}_opt${oi}`;
      qBox.innerHTML += `<label for="${id}"><input id="${id}" type="radio" name="q${idx}" value="${oi}"> ${opt}</label>`;
    });
    form.appendChild(qBox);
  });

  form.innerHTML += `<button type="submit" class="btn" style="margin-top:8px">Submit Quiz</button>`;
  quizDiv.appendChild(form);
  quizDiv.innerHTML += `<div id="quizResult"></div>`;
  container.appendChild(quizDiv);

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    let correct = 0;
    quizData.forEach((q, i) => {
      const sel = document.querySelector(`input[name="q${i}"]:checked`);
      if (sel && Number(sel.value) === q.answer) correct++;
    });
    const obtainedMarks = correct * 5;
    const totalMarks = quizData.length * 5;
    const resultBox = document.getElementById('quizResult');
    resultBox.innerHTML = `✅ Score: <strong>${obtainedMarks} / ${totalMarks}</strong><br>Correct: ${correct} / ${quizData.length}`;
    // save marks
    localStorage.setItem(`marks_${topic}`, String(obtainedMarks));
    // update marks area in progress page
    renderMarks();
  });
}

// Render saved marks in progress tab
function renderMarks() {
  const container = document.getElementById('marksContainer');
  container.innerHTML = '';
  Object.keys(quizDatabase).forEach(topic => {
    const stored = localStorage.getItem(`marks_${topic}`);
    const marks = stored ? stored : 'Not attempted';
    const el = document.createElement('div');
    el.className = 'mark-item';
    el.innerHTML = `<div class="mark-item"><strong>${topic}</strong>: ${marks}</div>`;
    container.appendChild(el);
  });
}

// Progress tracking (checklist)
function updateProgress() {
  const checkboxes = document.querySelectorAll('#checklist input[type="checkbox"]');
  let completed = 0;
  checkboxes.forEach(cb => {
    const taskKey = `task_${cb.dataset.task}`;
    // restore saved state
    const saved = localStorage.getItem(taskKey);
    if (saved === 'true') {
      cb.checked = true;
    }
    if (cb.checked) {
      completed++;
      cb.parentElement.classList.add('completed');
    } else {
      cb.parentElement.classList.remove('completed');
    }
    // wire change to save state
    cb.onchange = () => {
      localStorage.setItem(taskKey, cb.checked ? 'true' : 'false');
      updateProgress(); // recompute UI
    };
  });

  const total = checkboxes.length || 1;
  const percent = Math.round((completed / total) * 100);
  document.getElementById('completedTasks').textContent = completed;
  document.getElementById('totalTasks').textContent = total;
  document.getElementById('progressPercent').textContent = percent + '%';
  document.getElementById('progressFill').style.width = percent + '%';
  // simple streak logic (if completed at least one)
  document.getElementById('streak').textContent = completed > 0 ? 3 : 0;
}

// Logout
function logout() {
  if (confirm('Log out?')) {
    localStorage.clear();
    alert('Logged out and local data cleared.');
    window.location.reload();
  }
}

// Theme toggle + persistence
function applyTheme(dark) {
  document.body.classList.toggle('dark-mode', dark);
  const btn = document.getElementById('themeToggle');
  btn.textContent = dark ? '☀' : '🌙';
  localStorage.setItem('studyBuddyTheme', dark ? 'dark' : 'light');
}

// ----------------------------
// DOM Ready - wire everything
// ----------------------------
document.addEventListener('DOMContentLoaded', () => {
  // Nav links
  document.querySelectorAll('.nav-links a[data-page]').forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      const page = this.getAttribute('data-page');
      showPage(page);
    });
  });

  // Generate plan
  const generatePlanBtn = document.getElementById('generatePlanBtn');
  if (generatePlanBtn) generatePlanBtn.addEventListener('click', generatePlan);

  // Demo cards
  document.querySelectorAll('.demo-card').forEach(card => {
    card.addEventListener('click', () => loadDemo(card.getAttribute('data-demo')));
  });

  // Quick buttons
  document.querySelectorAll('.quick-btn').forEach(btn => {
    btn.addEventListener('click', () => quickFormula(btn.getAttribute('data-topic')));
  });

  // Generate AI
  const genAIBtn = document.getElementById('generateAIBtn');
  if (genAIBtn) genAIBtn.addEventListener('click', generateAIPlan);

  // Quiz marks rendering
  renderMarks();

  // Checklist
  updateProgress();

  // Default exam date = +10 days
  const examDate = new Date();
  examDate.setDate(examDate.getDate() + 10);
  document.getElementById('examDate').value = examDate.toISOString().split('T')[0];

  // Theme load
  const savedTheme = localStorage.getItem('studyBuddyTheme');
  applyTheme(savedTheme === 'dark');

  // Theme toggle click
  document.getElementById('themeToggle').addEventListener('click', () => {
    const dark = !document.body.classList.contains('dark-mode');
    applyTheme(dark);
  });

  // Logout button wiring
  document.getElementById('logoutBtn').addEventListener('click', (e) => { e.preventDefault(); logout(); });

  // When user navigates to progress, ensure marks rendered
  document.querySelectorAll('.nav-links a[data-page]').forEach(link => {
    link.addEventListener('click', () => { if (link.getAttribute('data-page') === 'progress') renderMarks(); });
  });
});