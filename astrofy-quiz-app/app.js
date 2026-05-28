// Access global data and tools attached to window
const { quizData, audioManager } = window;

// ==========================================
// User Visual Styling & Rank Formatting Helpers
// ==========================================
const USER_COLORS = [
  'bg-blue-600 border-blue-400 text-white',
  'bg-pink-600 border-pink-400 text-white',
  'bg-yellow-500 border-yellow-400 text-black',
  'bg-purple-600 border-purple-400 text-white',
  'bg-orange-500 border-orange-400 text-white',
  'bg-cyan-600 border-cyan-400 text-white',
  'bg-emerald-600 border-emerald-400 text-white'
];

function getUserVisuals(username) {
  const name = username || 'Commander';
  const initial = name.charAt(0).toUpperCase();
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const colorIndex = Math.abs(hash) % USER_COLORS.length;
  return {
    initial: initial,
    colorClass: USER_COLORS[colorIndex]
  };
}

function getOrdinal(n) {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

// ==========================================
// 1. Application State & Storage Controllers
// ==========================================
const AppState = {
  users: JSON.parse(localStorage.getItem('astrofy_users')) || [],
  sessionEmail: localStorage.getItem('astrofy_session') || null,
  currentUser: null,
  
  // Active quiz gameplay state
  activeQuiz: {
    categoryKey: '',
    questions: [],
    currentIndex: 0,
    score: 0,
    correctCount: 0,
    streak: 0,
    maxStreak: 0,
    lifelines: {
      fiftyFifty: false, // true = used
      freeze: false,
      skip: false
    }
  },
  
  // Timer references
  timer: {
    intervalId: null,
    remaining: 5,
    max: 5,
    isFrozen: false
  },

  // Save current users database to storage
  saveUsers() {
    localStorage.setItem('astrofy_users', JSON.stringify(this.users));
  },

  // Save current active user session
  saveSession(email) {
    this.sessionEmail = email;
    if (email) {
      localStorage.setItem('astrofy_session', email);
    } else {
      localStorage.removeItem('astrofy_session');
    }
  },

  // Retrieve current user details
  loadCurrentUser() {
    if (!this.sessionEmail) return null;
    this.currentUser = this.users.find(u => u.email === this.sessionEmail) || null;
    return this.currentUser;
  }
};

// ==========================================
// 2. Navigation & UI View Router
// ==========================================
function showScreen(screenId) {
  const screens = ['screen-auth', 'screen-dashboard', 'screen-quiz', 'screen-summary', 'screen-leaderboard', 'screen-about'];
  screens.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      if (id === screenId) {
        el.classList.remove('hidden');
      } else {
        el.classList.add('hidden');
      }
    }
  });

  // Screen specific entry loadouts
  if (screenId === 'screen-dashboard') {
    renderDashboard();
  } else if (screenId === 'screen-leaderboard') {
    renderLeaderboard();
  }
}

// Initialize user interaction for audio context activation
function initAudioOnFirstTouch() {
  const startAudioContext = () => {
    audioManager.init();
    updateAudioWidgetUI();
    document.removeEventListener('click', startAudioContext);
    document.removeEventListener('submit', startAudioContext);
  };
  document.addEventListener('click', startAudioContext);
  document.addEventListener('submit', startAudioContext);
}

// Update floating mute/unmute buttons
function updateAudioWidgetUI() {
  const musicBtn = document.getElementById('toggle-music-btn');
  const sfxBtn = document.getElementById('toggle-sfx-btn');

  if (audioManager.musicEnabled) {
    musicBtn.innerHTML = '<i class="fa-solid fa-music text-purple-400"></i>';
    musicBtn.classList.remove('bg-red-500/10');
  } else {
    musicBtn.innerHTML = '<i class="fa-solid fa-music-slash text-gray-500"></i>';
    musicBtn.classList.add('bg-red-500/10');
  }

  if (audioManager.sfxEnabled) {
    sfxBtn.innerHTML = '<i class="fa-solid fa-volume-high text-cyan-400"></i>';
    sfxBtn.classList.remove('bg-red-500/10');
  } else {
    sfxBtn.innerHTML = '<i class="fa-solid fa-volume-xmark text-gray-500"></i>';
    sfxBtn.classList.add('bg-red-500/10');
  }
}

// ==========================================
// 3. User Authentication Flow
// ==========================================
function setupAuthFormHandlers() {
  const loginForm = document.getElementById('login-form');
  const signupForm = document.getElementById('signup-form');
  const loginError = document.getElementById('login-error');
  const signupError = document.getElementById('signup-error');

  // Toggle boxes
  document.getElementById('go-to-signup').addEventListener('click', () => {
    document.getElementById('auth-login-box').classList.add('hidden');
    document.getElementById('auth-signup-box').classList.remove('hidden');
    signupError.classList.add('hidden');
    signupForm.reset();
  });

  document.getElementById('go-to-login').addEventListener('click', () => {
    document.getElementById('auth-signup-box').classList.add('hidden');
    document.getElementById('auth-login-box').classList.remove('hidden');
    loginError.classList.add('hidden');
    loginForm.reset();
  });

  // Login handler
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    loginError.classList.add('hidden');
    
    const email = document.getElementById('login-email').value.trim().toLowerCase();
    const password = document.getElementById('login-password').value;

    const user = AppState.users.find(u => u.email === email && u.password === password);
    if (!user) {
      loginError.textContent = "Invalid cosmic credentials. Please check email/password.";
      loginError.classList.remove('hidden');
      audioManager.playIncorrect();
      return;
    }

    // Success login
    AppState.saveSession(email);
    AppState.loadCurrentUser();
    audioManager.playCorrect();
    showScreen('screen-dashboard');
  });

  // Signup handler
  signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    signupError.classList.add('hidden');

    const username = document.getElementById('signup-username').value.trim();
    const email = document.getElementById('signup-email').value.trim().toLowerCase();
    const password = document.getElementById('signup-password').value;

    // Strict validation
    if (password.length < 6) {
      signupError.textContent = "Security breach: Password must be at least 6 characters.";
      signupError.classList.remove('hidden');
      audioManager.playIncorrect();
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      signupError.textContent = "Coordinates error: Please provide a valid email address.";
      signupError.classList.remove('hidden');
      audioManager.playIncorrect();
      return;
    }

    const duplicateUser = AppState.users.some(u => u.email === email);
    if (duplicateUser) {
      signupError.textContent = "Frequencies busy: Email address already registered in this galaxy.";
      signupError.classList.remove('hidden');
      audioManager.playIncorrect();
      return;
    }

    // Create user profile
    const newUser = {
      username: username || "Commander",
      email: email,
      password: password,
      highscore: 0,
      level: 1,
      xp: 0
    };

    AppState.users.push(newUser);
    AppState.saveUsers();
    AppState.saveSession(email);
    AppState.loadCurrentUser();
    
    audioManager.playCorrect();
    showScreen('screen-dashboard');
  });
}

// ==========================================
// 4. Dashboard View & Category Renderer
// ==========================================
function renderDashboard() {
  const user = AppState.currentUser;
  if (!user) {
    showScreen('screen-auth');
    return;
  }

  // Update profile details
  document.getElementById('user-username').textContent = user.username;
  document.getElementById('user-highscore').textContent = user.highscore || 0;
  
  // Set profile avatar visuals
  const avatarEl = document.getElementById('user-avatar');
  const visuals = getUserVisuals(user.username);
  avatarEl.className = `w-12 h-12 rounded-full border-2 flex items-center justify-center text-lg font-bold font-display uppercase ${visuals.colorClass}`;
  avatarEl.textContent = visuals.initial;
  
  // Calculate level boundary
  const xpNeeded = user.level * 100;
  const xpPercentage = Math.min((user.xp / xpNeeded) * 100, 100);
  
  document.getElementById('user-level-badge').textContent = `Lvl ${user.level}`;
  document.getElementById('user-xp-text').textContent = `${user.xp}/${xpNeeded} XP`;
  document.getElementById('user-xp-bar').style.width = `${xpPercentage}%`;

  // Get categories and high scores for render
  const grid = document.getElementById('categories-grid');
  grid.innerHTML = '';

  // Get completed / record states for categories
  const savedScores = JSON.parse(localStorage.getItem(`astrofy_scores_${user.email}`)) || {};

  Object.keys(quizData).forEach(key => {
    const cat = quizData[key];
    const high = savedScores[key] || 0;
    
    const card = document.createElement('button');
    card.className = "glass-panel p-4 flex flex-col text-left border border-white/5 hover:border-cyan-500/30 transition-all active:scale-95 duration-200 group";
    card.innerHTML = `
      <div class="flex items-center justify-between w-full mb-1">
        <span class="text-3xl filter drop-shadow group-hover:scale-110 transition duration-300">${cat.emoji}</span>
        ${high > 0 ? `<span class="text-[10px] bg-cyan-950/80 text-cyan-400 font-display font-bold px-2 py-0.5 rounded-full border border-cyan-500/20">Best: ${high}</span>` : `<span class="text-[10px] text-gray-500 font-semibold font-display">Locked 0%</span>`}
      </div>
      <h4 class="font-display font-bold text-sm text-gray-200 group-hover:text-cyan-300 transition mt-1">${cat.title}</h4>
      <p class="text-[11px] text-gray-400 leading-tight mt-1 line-clamp-2">${cat.description}</p>
    `;

    card.addEventListener('click', () => {
      startQuiz(key);
    });

    grid.appendChild(card);
  });
}

// ==========================================
// 5. Quiz Arena Gameplay Loop
// ==========================================
function startQuiz(categoryKey) {
  const cat = quizData[categoryKey];
  if (!cat) return;

  // Initialize fresh gameplay state
  AppState.activeQuiz = {
    categoryKey: categoryKey,
    questions: shuffleArray([...cat.questions]),
    currentIndex: 0,
    score: 0,
    correctCount: 0,
    streak: 0,
    maxStreak: 0,
    lifelines: {
      fiftyFifty: false,
      freeze: false,
      skip: false
    }
  };

  // Reset lifeline visual states
  resetLifelineUI();

  // Load screen
  showScreen('screen-quiz');
  document.getElementById('quiz-category-title').textContent = cat.title.toUpperCase();
  document.getElementById('quiz-live-score').textContent = '0';
  document.getElementById('quiz-live-streak').textContent = '0';

  renderQuestion();
}

// Shuffles options and questions for premium dynamic experience
function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function renderQuestion() {
  const quiz = AppState.activeQuiz;
  const questionData = quiz.questions[quiz.currentIndex];

  // Update progress text
  document.getElementById('quiz-progress-text').textContent = `Question ${quiz.currentIndex + 1} of ${quiz.questions.length}`;
  
  // Render question text with animation trigger
  const qText = document.getElementById('quiz-question-text');
  qText.classList.remove('question-slide-in');
  void qText.offsetWidth; // Trigger reflow
  qText.classList.add('question-slide-in');
  qText.textContent = questionData.question;

  // Update streak badge overlay
  const streakBadge = document.getElementById('quiz-streak-badge');
  const streakMultiplier = document.getElementById('quiz-streak-multiplier');
  if (quiz.streak >= 3) {
    const multiplier = quiz.streak >= 5 ? 3 : 2;
    streakMultiplier.textContent = multiplier;
    streakBadge.classList.remove('hidden');
    streakBadge.classList.add('active');
  } else {
    streakBadge.classList.add('hidden');
    streakBadge.classList.remove('active');
  }

  // Shuffle option values, keeping record of the correct one
  const shuffledOptions = shuffleArray([...questionData.options]);
  const optionsList = document.getElementById('quiz-options-list');
  optionsList.innerHTML = '';

  shuffledOptions.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = "option-btn w-full p-4 text-left text-sm font-semibold flex items-center justify-between";
    btn.innerHTML = `
      <span>${opt}</span>
      <i class="fa-regular fa-circle text-xs text-gray-500"></i>
    `;

    btn.addEventListener('click', () => {
      handleOptionClick(btn, opt, questionData.answer);
    });

    optionsList.appendChild(btn);
  });

  // Restart 5-Second Timer
  startCountdown(5);
}

// Timer Controller
function startCountdown(seconds) {
  // Clear any existing active timer
  if (AppState.timer.intervalId) {
    clearInterval(AppState.timer.intervalId);
  }

  AppState.timer.remaining = seconds;
  AppState.timer.max = seconds;
  AppState.timer.isFrozen = false;

  updateTimerUI();

  AppState.timer.intervalId = setInterval(() => {
    if (AppState.timer.isFrozen) return;

    AppState.timer.remaining -= 0.1;
    
    // Play tick sound every second mark
    if (Math.ceil(AppState.timer.remaining) !== Math.ceil(AppState.timer.remaining + 0.1) && AppState.timer.remaining > 0) {
      audioManager.playTick();
    }

    if (AppState.timer.remaining <= 0) {
      // Time Out -> Treat as wrong answer
      clearInterval(AppState.timer.intervalId);
      AppState.timer.remaining = 0;
      updateTimerUI();
      handleTimeOut();
    } else {
      updateTimerUI();
    }
  }, 100);
}

function updateTimerUI() {
  const textEl = document.getElementById('timer-countdown-text');
  const ring = document.getElementById('timer-progress-ring');
  
  const displayVal = Math.max(0, Math.ceil(AppState.timer.remaining));
  textEl.textContent = displayVal;

  // Circle stroke offset math: length = 2 * PI * r = 2 * 3.14159 * 23 = ~144.5
  const fullDash = 144.5;
  const ratio = AppState.timer.remaining / AppState.timer.max;
  const offset = fullDash * (1 - ratio);
  ring.style.strokeDashoffset = offset;

  // Change color Cyan -> Orange -> Red
  if (ratio > 0.5) {
    ring.setAttribute('stroke', '#06b6d4'); // Cyan
    textEl.style.color = '#06b6d4';
  } else if (ratio > 0.25) {
    ring.setAttribute('stroke', '#f97316'); // Orange
    textEl.style.color = '#f97316';
  } else {
    ring.setAttribute('stroke', '#ef4444'); // Red
    textEl.style.color = '#ef4444';
  }
}

// Option selection handler
function handleOptionClick(clickedBtn, selectedVal, correctVal) {
  // Clear active timer
  clearInterval(AppState.timer.intervalId);

  // Lock interactive inputs
  const allBtns = document.querySelectorAll('#quiz-options-list .option-btn');
  allBtns.forEach(btn => btn.disabled = true);

  const isCorrect = (selectedVal === correctVal);
  const quiz = AppState.activeQuiz;

  if (isCorrect) {
    // Correct Answer Logic
    clickedBtn.classList.add('correct');
    clickedBtn.querySelector('i').className = "fa-solid fa-circle-check text-xs text-emerald-400";
    audioManager.playCorrect();

    quiz.correctCount++;
    quiz.streak++;
    if (quiz.streak > quiz.maxStreak) {
      quiz.maxStreak = quiz.streak;
    }

    // Points Scoring Math
    let multiplier = 1;
    if (quiz.streak >= 5) {
      multiplier = 3;
    } else if (quiz.streak >= 3) {
      multiplier = 2;
    }

    const basePoints = 100;
    const speedBonus = Math.round(AppState.timer.remaining * 20);
    const earnedPoints = (basePoints + speedBonus) * multiplier;
    quiz.score += earnedPoints;

    document.getElementById('quiz-live-score').textContent = quiz.score;
    document.getElementById('quiz-live-streak').textContent = quiz.streak;

    // Award XP points to profile
    awardXP(10);

  } else {
    // Incorrect Answer Logic
    clickedBtn.classList.add('incorrect');
    clickedBtn.querySelector('i').className = "fa-solid fa-circle-xmark text-xs text-red-400";
    audioManager.playIncorrect();

    // Reveal correct answer in green
    allBtns.forEach(btn => {
      if (btn.querySelector('span').textContent === correctVal) {
        btn.classList.add('correct');
        btn.querySelector('i').className = "fa-solid fa-circle-check text-xs text-emerald-400";
      }
    });

    // Reset streak combo
    quiz.streak = 0;
    document.getElementById('quiz-live-streak').textContent = '0';
  }

  // Delay 1.2s then auto advance (DO NOT use a Next button)
  setTimeout(() => {
    autoAdvance();
  }, 1200);
}

// Timeout handler
function handleTimeOut() {
  const quiz = AppState.activeQuiz;
  const questionData = quiz.questions[quiz.currentIndex];

  const allBtns = document.querySelectorAll('#quiz-options-list .option-btn');
  allBtns.forEach(btn => btn.disabled = true);

  audioManager.playIncorrect();

  // Reveal correct option
  allBtns.forEach(btn => {
    if (btn.querySelector('span').textContent === questionData.answer) {
      btn.classList.add('correct');
      btn.querySelector('i').className = "fa-solid fa-circle-check text-xs text-emerald-400";
    }
  });

  // Break streak
  quiz.streak = 0;
  document.getElementById('quiz-live-streak').textContent = '0';

  setTimeout(() => {
    autoAdvance();
  }, 1200);
}

function autoAdvance() {
  const quiz = AppState.activeQuiz;
  quiz.currentIndex++;

  if (quiz.currentIndex < quiz.questions.length) {
    renderQuestion();
  } else {
    // Quiz finished
    completeQuiz();
  }
}

// ==========================================
// 6. Lifelines Controller
// ==========================================
function resetLifelineUI() {
  const fFifty = document.getElementById('lifeline-5050');
  const freeze = document.getElementById('lifeline-freeze');
  const skip = document.getElementById('lifeline-skip');

  fFifty.classList.remove('used');
  fFifty.disabled = false;
  fFifty.innerHTML = '<i class="fa-solid fa-star-half text-pink-400 text-sm"></i><span>50/50</span>';

  freeze.classList.remove('used');
  freeze.disabled = false;
  freeze.innerHTML = '<i class="fa-solid fa-snowflake text-blue-400 text-sm animate-pulse"></i><span>Time Freeze</span>';

  skip.classList.remove('used');
  skip.disabled = false;
  skip.innerHTML = '<i class="fa-solid fa-angles-right text-yellow-400 text-sm"></i><span>Skip</span>';
}

function setupLifelineHandlers() {
  const fFifty = document.getElementById('lifeline-5050');
  const freeze = document.getElementById('lifeline-freeze');
  const skip = document.getElementById('lifeline-skip');

  // Lifeline 1: 50/50
  fFifty.addEventListener('click', () => {
    const quiz = AppState.activeQuiz;
    if (quiz.lifelines.fiftyFifty) return;

    quiz.lifelines.fiftyFifty = true;
    fFifty.classList.add('used');
    fFifty.disabled = true;
    fFifty.innerHTML = '<i class="fa-solid fa-ban text-gray-500 text-sm"></i><span>50/50</span>';

    audioManager.playTick();

    // Remove 2 incorrect answers
    const questionData = quiz.questions[quiz.currentIndex];
    const correctVal = questionData.answer;
    const allBtns = Array.from(document.querySelectorAll('#quiz-options-list .option-btn'));

    let eliminated = 0;
    // Shuffle the buttons before elimination to ensure randomness
    shuffleArray(allBtns);

    allBtns.forEach(btn => {
      const text = btn.querySelector('span').textContent;
      if (text !== correctVal && eliminated < 2) {
        btn.classList.add('fade-out');
        btn.disabled = true;
        eliminated++;
      }
    });
  });

  // Lifeline 2: Time Freeze
  freeze.addEventListener('click', () => {
    const quiz = AppState.activeQuiz;
    if (quiz.lifelines.freeze) return;

    quiz.lifelines.freeze = true;
    freeze.classList.add('used');
    freeze.disabled = true;
    freeze.innerHTML = '<i class="fa-solid fa-ban text-gray-500 text-sm"></i><span>Frozen</span>';

    audioManager.playTick();

    // Freeze clock and add 5 seconds
    AppState.timer.isFrozen = true;
    AppState.timer.remaining += 5;
    AppState.timer.max += 5;
    updateTimerUI();

    // Small delay to visual freeze and resume
    setTimeout(() => {
      AppState.timer.isFrozen = false;
    }, 100);
  });

  // Lifeline 3: Skip Question
  skip.addEventListener('click', () => {
    const quiz = AppState.activeQuiz;
    if (quiz.lifelines.skip) return;

    quiz.lifelines.skip = true;
    skip.classList.add('used');
    skip.disabled = true;
    skip.innerHTML = '<i class="fa-solid fa-ban text-gray-500 text-sm"></i><span>Skipped</span>';

    audioManager.playTick();
    clearInterval(AppState.timer.intervalId);

    // Fade current question details
    const optionsList = document.getElementById('quiz-options-list');
    optionsList.innerHTML = '<p class="text-center text-xs text-gray-400 py-6 animate-pulse">Navigating to next coordinates...</p>';

    // Go to next question without penalty
    setTimeout(() => {
      autoAdvance();
    }, 1000);
  });
}

// ==========================================
// 7. Profile XP & Leveling Logic
// ==========================================
function awardXP(amount) {
  const user = AppState.currentUser;
  if (!user) return;

  user.xp += amount;
  let xpNeeded = user.level * 100;

  // Level Up Check
  while (user.xp >= xpNeeded) {
    user.xp -= xpNeeded;
    user.level++;
    xpNeeded = user.level * 100;
    
    // Play celebratory chime
    setTimeout(() => {
      audioManager.playCorrect();
    }, 400);
  }

  AppState.saveUsers();
}

// ==========================================
// 8. End Game & Scoreboard Logic
// ==========================================
function completeQuiz() {
  clearInterval(AppState.timer.intervalId);
  const quiz = AppState.activeQuiz;
  const user = AppState.currentUser;

  const totalQuestions = quiz.questions.length;
  const accuracy = Math.round((quiz.correctCount / totalQuestions) * 100);

  // Update Headline based on scores
  const headline = document.getElementById('summary-headline');
  const subline = document.getElementById('summary-subline');
  if (accuracy >= 80) {
    headline.textContent = "STELLAR PERFORMANCE!";
    subline.textContent = "Outstanding navigator. The stars align in your honor.";
  } else if (accuracy >= 50) {
    headline.textContent = "COSMIC VOYAGER!";
    subline.textContent = "Decent navigation coordinates logged. Keep climbing!";
  } else {
    headline.textContent = "METEOR CRASH!";
    subline.textContent = "System malfunction. Return to training base coordinates.";
  }

  // Populate stats
  document.getElementById('summary-score').textContent = quiz.score;
  document.getElementById('summary-accuracy').textContent = `${accuracy}%`;
  document.getElementById('summary-streak').textContent = quiz.maxStreak;

  // Save score to local records
  if (user) {
    const savedScores = JSON.parse(localStorage.getItem(`astrofy_scores_${user.email}`)) || {};
    if (!savedScores[quiz.categoryKey] || quiz.score > savedScores[quiz.categoryKey]) {
      savedScores[quiz.categoryKey] = quiz.score;
      localStorage.setItem(`astrofy_scores_${user.email}`, JSON.stringify(savedScores));
    }

    // Update main highscore
    const totalHigh = Object.values(savedScores).reduce((acc, curr) => acc + curr, 0);
    if (totalHigh > user.highscore) {
      user.highscore = totalHigh;
    }

    // Award bonus XP for finishing
    const finishXP = Math.round(quiz.score * 0.05) + 10;
    awardXP(finishXP);
    AppState.saveUsers();
  }

  showScreen('screen-summary');
}

// ==========================================
// 9. Leaderboard Standings Renderer
// ==========================================
function renderLeaderboard() {
  const rowsList = document.getElementById('leaderboard-rows-list');
  rowsList.innerHTML = '';

  // Sort users by highscore descending
  const sorted = [...AppState.users].sort((a, b) => (b.highscore || 0) - (a.highscore || 0));

  // Default avatars list
  const avatars = ['👨‍🚀', '👩‍🚀', '👽', '🤖', '👾', '🚀', '⭐'];

  // Podium slots
  const p1Name = document.getElementById('podium-name-1');
  const p1Score = document.getElementById('podium-score-1');
  const p1Avatar = document.getElementById('podium-avatar-1');

  const p2Name = document.getElementById('podium-name-2');
  const p2Score = document.getElementById('podium-score-2');
  const p2Avatar = document.getElementById('podium-avatar-2');

  const p3Name = document.getElementById('podium-name-3');
  const p3Score = document.getElementById('podium-score-3');
  const p3Avatar = document.getElementById('podium-avatar-3');

  // Reset Podium displays
  p1Name.textContent = "Empty"; p1Score.textContent = "0"; 
  p1Avatar.textContent = "-";
  p1Avatar.className = "w-16 h-16 rounded-full border-2 border-dashed border-gray-600 bg-white/5 flex items-center justify-center text-xl font-bold font-display uppercase";
  
  p2Name.textContent = "Empty"; p2Score.textContent = "0"; 
  p2Avatar.textContent = "-";
  p2Avatar.className = "w-12 h-12 rounded-full border-2 border-dashed border-gray-600 bg-white/5 flex items-center justify-center text-lg font-bold font-display uppercase";
  
  p3Name.textContent = "Empty"; p3Score.textContent = "0"; 
  p3Avatar.textContent = "-";
  p3Avatar.className = "w-12 h-12 rounded-full border-2 border-dashed border-gray-600 bg-white/5 flex items-center justify-center text-lg font-bold font-display uppercase";

  if (sorted[0]) {
    const v = getUserVisuals(sorted[0].username);
    p1Name.textContent = sorted[0].username;
    p1Score.textContent = sorted[0].highscore;
    p1Avatar.textContent = v.initial;
    p1Avatar.className = `w-16 h-16 rounded-full border-2 flex items-center justify-center text-xl font-bold font-display uppercase shadow-lg shadow-yellow-500/20 ${v.colorClass}`;
  }
  if (sorted[1]) {
    const v = getUserVisuals(sorted[1].username);
    p2Name.textContent = sorted[1].username;
    p2Score.textContent = sorted[1].highscore;
    p2Avatar.textContent = v.initial;
    p2Avatar.className = `w-12 h-12 rounded-full border-2 flex items-center justify-center text-lg font-bold font-display uppercase ${v.colorClass}`;
  }
  if (sorted[2]) {
    const v = getUserVisuals(sorted[2].username);
    p3Name.textContent = sorted[2].username;
    p3Score.textContent = sorted[2].highscore;
    p3Avatar.textContent = v.initial;
    p3Avatar.className = `w-12 h-12 rounded-full border-2 flex items-center justify-center text-lg font-bold font-display uppercase ${v.colorClass}`;
  }

  // Render rest of scrollable standings rows
  if (sorted.length === 0) {
    rowsList.innerHTML = `
      <tr>
        <td colspan="3" class="py-6 text-center text-gray-500 text-xs">No coordinates mapped in this system yet.</td>
      </tr>
    `;
    return;
  }

  sorted.forEach((usr, idx) => {
    const row = document.createElement('tr');
    row.className = "hover:bg-white/5 transition-colors";
    
    // Highlight logged user row
    const isMe = (usr.email === AppState.sessionEmail);
    if (isMe) {
      row.className += " bg-cyan-950/20 text-cyan-300 font-semibold";
    }

    const v = getUserVisuals(usr.username);

    row.innerHTML = `
      <td class="py-3 font-display font-bold text-center w-10 text-gray-400 ${idx === 0 ? 'text-yellow-400' : idx === 1 ? 'text-slate-300' : idx === 2 ? 'text-amber-600' : ''}">
        ${getOrdinal(idx + 1)}
      </td>
      <td class="py-3 flex items-center gap-2">
        <div class="w-7 h-7 rounded-full border flex items-center justify-center text-[11px] font-bold uppercase ${v.colorClass}">
          ${v.initial}
        </div>
        <span class="truncate max-w-[120px]">${usr.username} ${isMe ? '<span class="text-[9px] px-1 bg-cyan-950 border border-cyan-500/20 text-cyan-400 rounded">You</span>' : ''}</span>
      </td>
      <td class="py-3 text-right font-display font-bold">
        ${usr.highscore} <span class="text-[9px] text-gray-500">Pts</span>
      </td>
    `;
    rowsList.appendChild(row);
  });
}

// ==========================================
// 10. Floating Audio Panel Controller
// ==========================================
function setupAudioPanel() {
  const musicBtn = document.getElementById('toggle-music-btn');
  const sfxBtn = document.getElementById('toggle-sfx-btn');

  musicBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    audioManager.toggleMusic();
    updateAudioWidgetUI();
  });

  sfxBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    audioManager.toggleSfx();
    updateAudioWidgetUI();
  });
}

// ==========================================
// 11. Initializer & PWA Service Worker Hook
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  // Initialize dynamic Web Audio on click listener trigger
  initAudioOnFirstTouch();

  // Setup form submission listeners
  setupAuthFormHandlers();

  // Setup game lifelines events
  setupLifelineHandlers();

  // Setup audio panel widgets
  setupAudioPanel();

  // Handle Quit Quiz
  document.getElementById('quit-quiz-btn').addEventListener('click', () => {
    clearInterval(AppState.timer.intervalId);
    audioManager.playIncorrect();
    showScreen('screen-dashboard');
  });

  // Handle Play Again (Summary page CTA)
  document.getElementById('summary-play-again-btn').addEventListener('click', () => {
    audioManager.playCorrect();
    startQuiz(AppState.activeQuiz.categoryKey);
  });

  // Handle Back to Dashboard (Summary page CTA)
  document.getElementById('summary-home-btn').addEventListener('click', () => {
    audioManager.playTick();
    showScreen('screen-dashboard');
  });

  // Main navigation connectors
  document.getElementById('dashboard-leaderboard-btn').addEventListener('click', () => {
    audioManager.playTick();
    showScreen('screen-leaderboard');
  });

  document.getElementById('dashboard-about-btn').addEventListener('click', () => {
    audioManager.playTick();
    showScreen('screen-about');
  });

  document.getElementById('leaderboard-back-btn').addEventListener('click', () => {
    audioManager.playTick();
    showScreen('screen-dashboard');
  });

  document.getElementById('leaderboard-home-btn').addEventListener('click', () => {
    audioManager.playTick();
    showScreen('screen-dashboard');
  });

  document.getElementById('about-back-btn').addEventListener('click', () => {
    audioManager.playTick();
    showScreen('screen-dashboard');
  });

  document.getElementById('about-home-btn').addEventListener('click', () => {
    audioManager.playTick();
    showScreen('screen-dashboard');
  });

  document.getElementById('logout-btn').addEventListener('click', () => {
    audioManager.playIncorrect();
    AppState.saveSession(null);
    showScreen('screen-auth');
  });

  // Check login states on load
  const session = AppState.loadCurrentUser();
  if (session) {
    showScreen('screen-dashboard');
  } else {
    showScreen('screen-auth');
  }
  
  updateAudioWidgetUI();
  setupPWAInstaller();
});

// PWA installation prompt controls
let deferredPrompt;
function setupPWAInstaller() {
  const banner = document.getElementById('pwa-install-banner');
  const installBtn = document.getElementById('pwa-install-btn');
  const closeBtn = document.getElementById('pwa-close-btn');

  window.addEventListener('beforeinstallprompt', (e) => {
    // Prevent default browser prompt
    e.preventDefault();
    deferredPrompt = e;
    // Show custom prompt banner
    banner.classList.remove('hidden');
  });

  installBtn.addEventListener('click', () => {
    if (!deferredPrompt) return;
    banner.classList.add('hidden');
    deferredPrompt.prompt();
    deferredPrompt.userChoice.then((choiceResult) => {
      if (choiceResult.outcome === 'accepted') {
        console.log('User installed Astrofy Quiz App.');
      }
      deferredPrompt = null;
    });
  });

  closeBtn.addEventListener('click', () => {
    banner.classList.add('hidden');
  });
}

// Register service worker for full offline support
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js')
      .then((reg) => console.log('Service Worker registered successfully:', reg.scope))
      .catch((err) => console.error('Service Worker registration failed:', err));
  });
}
