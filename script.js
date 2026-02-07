const TOTAL_STEPS = 12;
const selectedRoses = new Set();
let currentStep = 1;
let introTypedOnce = false;
let loveRunning = false;

const roseTypes = [
  { id: "red", name: "Red", note: "passionate and loyal", icon: "🌹" },
  { id: "pink", name: "Pink", note: "sweet and affectionate", icon: "🌷" },
  { id: "white", name: "White", note: "pure and sincere", icon: "💮" },
  { id: "yellow", name: "Yellow", note: "joyful and bright", icon: "🌻" },
  { id: "orange", name: "Orange", note: "bold and energetic", icon: "🏵️" },
  { id: "purple", name: "Purple", note: "unique and rare", icon: "🪻" },
  { id: "blue", name: "Blue", note: "calm and deep", icon: "❄️" },
  { id: "black", name: "Black", note: "mysterious and strong", icon: "🖤" },
  { id: "rainbow", name: "Rainbow", note: "colorful and fun", icon: "💐" },
  { id: "peach", name: "Peach", note: "warm and tender", icon: "🍑" },
  { id: "burgundy", name: "Burgundy", note: "deep and expressive", icon: "🍷" },
  { id: "green", name: "Green", note: "healing and caring", icon: "🍀" },
  { id: "cream", name: "Cream", note: "soft and elegant", icon: "🍦" },
  { id: "lavender", name: "Lavender", note: "magical and dreamy", icon: "🪷" }
];

const personalityLines = {
  red: "Red rose energy means you love deeply and protect the people you care about.",
  pink: "Pink rose energy reflects your sweet side that makes everything feel lighter.",
  white: "White rose choice shows your honesty, care, and loyal heart.",
  yellow: "Yellow rose says your fun extrovert vibe makes every space brighter.",
  orange: "Orange rose confirms your bold confidence and natural leadership.",
  purple: "Purple rose points to your rare personality and one-of-a-kind style.",
  blue: "Blue rose reflects your calm emotional support when it matters most.",
  black: "Black rose highlights your fearless side and strong inner power.",
  rainbow: "Rainbow rose captures your playful, unpredictable, and joyful energy.",
  peach: "Peach rose reveals your warm and affectionate way of showing love.",
  burgundy: "Burgundy rose shows emotional depth and intense devotion.",
  green: "Green rose points to your caring nature and healing presence.",
  cream: "Cream rose reflects your graceful softness and thoughtful nature.",
  lavender: "Lavender rose captures your dreamy charm and magical aura."
};

const lock = document.getElementById("lock");
const lockTitle = document.getElementById("lockTitle");
const lockMsg = document.getElementById("lockMsg");
const unlockBtn = document.getElementById("unlockBtn");
const codeInput = document.getElementById("code");
const introTyped = document.getElementById("introTyped");
const roseGrid = document.getElementById("roseGrid");
const roseWarn = document.getElementById("roseWarn");
const personalityBox = document.getElementById("personality");
const analyzeBtn = document.getElementById("analyzeBtn");
const progress = document.getElementById("progress");
const loveValue = document.getElementById("loveValue");
const loveMsg = document.getElementById("loveMsg");
const blossomLayer = document.getElementById("blossomLayer");
const bonusText = document.getElementById("bonusText");
const restartBtn = document.getElementById("restartBtn");

function typeWriter(el, text, speed = 70) {
  let i = 0;
  el.textContent = "";

  const timer = setInterval(() => {
    el.textContent += text[i] || "";
    i += 1;
    if (i >= text.length) {
      clearInterval(timer);
    }
  }, speed);
}

function unlock() {
  const code = codeInput.value.trim().toLowerCase();
  if (code === "awwwdhieee") {
    lock.classList.add("hidden");
    setTimeout(() => {
      lock.style.display = "none";
    }, 350);

    if (!introTypedOnce) {
      typeWriter(
        introTyped,
        "To my bold, extrovert, fun, caring, lovely, and cute-bossy girl, this entire surprise garden is only for you.",
        48
      );
      introTypedOnce = true;
    }
    return;
  }

  lockMsg.textContent = "Oops. Try again, my love.";
}

function showStep(stepNumber) {
  currentStep = stepNumber;
  document.querySelectorAll(".step").forEach((section) => {
    section.classList.remove("active");
  });

  const step = document.getElementById(`step${stepNumber}`);
  if (step) {
    step.classList.add("active");
  }

  progress.style.width = `${(stepNumber / TOTAL_STEPS) * 100}%`;

  if (stepNumber === 3 || stepNumber === 5 || stepNumber === 7) {
    burstHearts(window.innerWidth * 0.5, window.innerHeight * 0.45, 12);
  }

  if (stepNumber === 10) {
    runLoveMeter();
  }

  if (stepNumber === 12) {
    startBlossoms();
  }
}

function setupNavigation() {
  document.querySelectorAll("[data-next]").forEach((button) => {
    button.addEventListener("click", () => {
      const next = Number(button.getAttribute("data-next"));
      showStep(next);
    });
  });
}

function setupQuizzes() {
  const nextIds = { q1: "q1Next", q2: "q2Next", q3: "q3Next" };
  const hintIds = { q1: "q1Hint", q2: "q2Hint", q3: "q3Hint" };

  document.querySelectorAll(".choice").forEach((button) => {
    button.addEventListener("click", () => {
      const group = button.getAttribute("data-quiz");
      document.querySelectorAll(`.choice[data-quiz='${group}']`).forEach((btn) => {
        btn.classList.remove("active");
      });

      button.classList.add("active");
      const nextBtn = document.getElementById(nextIds[group]);
      nextBtn.disabled = false;
      document.getElementById(hintIds[group]).textContent = "Interesting choice. Continue for the real answer.";
      burstHearts(window.innerWidth * 0.5, window.innerHeight * 0.6, 7);
    });
  });
}

function renderRoses() {
  roseGrid.innerHTML = roseTypes
    .map(
      (rose) => `
      <button type="button" class="rose" data-rose="${rose.id}">
        <img class="rose-photo" src="assets/${rose.id}.jpeg" alt="${rose.name} rose" loading="lazy">
        <span class="rose-icon">${rose.icon}</span>
        <span class="rose-name">${rose.name}</span>
        <span class="rose-note">${rose.note}</span>
      </button>
    `
    )
    .join("");

  roseGrid.addEventListener("click", (event) => {
    const card = event.target.closest(".rose");
    if (!card) return;

    const id = card.getAttribute("data-rose");
    if (selectedRoses.has(id)) {
      selectedRoses.delete(id);
      card.classList.remove("selected");
    } else {
      selectedRoses.add(id);
      card.classList.add("selected");
    }

    roseWarn.textContent = "";
    burstHearts(event.clientX || window.innerWidth * 0.5, event.clientY || window.innerHeight * 0.5, 4);
  });
}

function buildPersonality() {
  if (selectedRoses.size < 3) {
    roseWarn.textContent = "Choose at least 3 roses for a better personality read.";
    return;
  }

  const details = [...selectedRoses].map((id) => `<p>${personalityLines[id]}</p>`).join("");

  personalityBox.innerHTML = `
    <p>Awwwdhieee, your vibe is bold, extrovert, fun, deeply caring, lovely, and attractively bossy.</p>
    ${details}
    <p>Real experience message: you lead with confidence, protect people you love, and still keep everything playful. That balance is rare.</p>
  `;

  showStep(9);
}

function runLoveMeter() {
  if (loveRunning) return;
  loveRunning = true;
  loveValue.textContent = "0%";
  loveMsg.textContent = "";

  let value = 0;
  const timer = setInterval(() => {
    value += 1;
    loveValue.textContent = `${value}%`;

    if (value >= 100) {
      clearInterval(timer);
      loveValue.textContent = "Infinity%";
      loveMsg.textContent = "No number can measure how much you mean to me and how much I love you my babygurll.❤️✨";
      loveRunning = false;
    }
  }, 22);
}

function createFloatingRoses() {
  const layer = document.getElementById("floatingRoses");
  layer.innerHTML = "";

  for (let i = 0; i < 36; i += 1) {
    const rose = document.createElement("div");
    rose.className = "rose-float";
    rose.innerHTML = "&#127801;";
    rose.style.setProperty("--left", `${Math.random() * 100}vw`);
    rose.style.setProperty("--size", `${16 + Math.random() * 15}px`);
    rose.style.setProperty("--duration", `${8 + Math.random() * 10}s`);
    rose.style.setProperty("--delay", `${Math.random() * -11}s`);
    rose.style.setProperty("--opacity", `${0.35 + Math.random() * 0.45}`);
    layer.appendChild(rose);
  }
}

function startBlossoms() {
  blossomLayer.innerHTML = "";
  for (let i = 0; i < 64; i += 1) {
    const blossom = document.createElement("div");
    blossom.className = "blossom";
    blossom.innerHTML = "&#127800;";
    blossom.style.setProperty("--left", `${Math.random() * 100}vw`);
    blossom.style.setProperty("--size", `${12 + Math.random() * 16}px`);
    blossom.style.setProperty("--duration", `${6 + Math.random() * 8}s`);
    blossom.style.setProperty("--delay", `${Math.random() * -10}s`);
    blossom.style.setProperty("--opacity", `${0.58 + Math.random() * 0.4}`);
    blossomLayer.appendChild(blossom);
  }
}

function stopBlossoms() {
  blossomLayer.innerHTML = "";
}

function burstHearts(x, y, count = 8) {
  for (let i = 0; i < count; i += 1) {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerHTML = "&#10084;";
    heart.style.left = `${x + (Math.random() - 0.5) * 80}px`;
    heart.style.top = `${y + (Math.random() - 0.5) * 40}px`;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 900);
  }
}

function setupBonusPetals() {
  document.querySelectorAll(".petal-btn").forEach((button) => {
    button.addEventListener("click", (event) => {
      bonusText.textContent = button.getAttribute("data-text");
      burstHearts(event.clientX || window.innerWidth * 0.5, event.clientY || window.innerHeight * 0.5, 6);
    });
  });
}

function resetExperience() {
  selectedRoses.clear();
  document.querySelectorAll(".rose").forEach((card) => {
    card.classList.remove("selected");
  });

  document.querySelectorAll(".choice").forEach((btn) => {
    btn.classList.remove("active");
  });

  ["q1Next", "q2Next", "q3Next"].forEach((id) => {
    document.getElementById(id).disabled = true;
  });

  ["q1Hint", "q2Hint", "q3Hint"].forEach((id) => {
    document.getElementById(id).textContent = "";
  });

  roseWarn.textContent = "";
  personalityBox.innerHTML = "";
  bonusText.textContent = "Pick any petal.";
  introTyped.textContent = "";
  codeInput.value = "";
  lockMsg.textContent = "";

  stopBlossoms();
  showStep(1);
  lock.style.display = "flex";
  lock.classList.remove("hidden");
  typeWriter(lockTitle, "Only for Awwwdhieee ❤️", 90);
  introTypedOnce = false;
}

function init() {
  typeWriter(lockTitle, "Only for Awwwdhieee ❤️", 90);
  setupNavigation();
  setupQuizzes();
  renderRoses();
  setupBonusPetals();
  createFloatingRoses();

  unlockBtn.addEventListener("click", unlock);
  codeInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      unlock();
    }
  });

  analyzeBtn.addEventListener("click", buildPersonality);
  restartBtn.addEventListener("click", resetExperience);
}

init();
