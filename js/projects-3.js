// Projects (part 3).
window.PROJECTS = window.PROJECTS || [];

window.PROJECTS.push(
  // ---------------------------------------------------------------- 8
  {
    id: "slider",
    title: "Image slider",
    emoji: "🖼️",
    level: 2,
    desc: "Slides move smoothly left and right, the dots take you to any slide, and they change automatically every 4 seconds.",
    tasks: [
      "Keep the current slide in the <code>index</code> variable.",
      "Move the track with <code>track.style.transform = translateX(-index * 100%)</code>.",
      "After the last slide go back to the first one (the <code>%</code> operator).",
      "Create a dot for every slide and mark the active one.",
      "Add automatic sliding with <code>setInterval</code>, and pause it while the mouse is over the slider."
    ],
    concepts: ["transform: translateX", "% (remainder)", "setInterval / clearInterval", "mouseenter"],
    starter: {
      html: `<div class="slider" id="slider">
  <div class="track" id="track">
    <div class="slide" style="--c1:#f97316;--c2:#ec4899">🌅<h2>Morning</h2></div>
    <div class="slide" style="--c1:#0ea5e9;--c2:#22d3ee">🌊<h2>Sea</h2></div>
    <div class="slide" style="--c1:#22c55e;--c2:#84cc16">🌲<h2>Forest</h2></div>
    <div class="slide" style="--c1:#6366f1;--c2:#a855f7">🌌<h2>Night</h2></div>
  </div>
  <button class="arrow prev" id="prev">‹</button>
  <button class="arrow next" id="next">›</button>
  <div class="dots" id="dots"></div>
</div>`,
      css: `body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #0f172a; font-family: system-ui; }
.slider { position: relative; width: min(92vw, 520px); aspect-ratio: 16/10; overflow: hidden; border-radius: 22px;
  box-shadow: 0 25px 60px rgba(0,0,0,.5); }
.track { display: flex; height: 100%; transition: transform .6s cubic-bezier(.65,0,.35,1); }
.slide { flex: 0 0 100%; display: grid; place-content: center; text-align: center; font-size: 80px; color: #fff;
  background: linear-gradient(135deg, var(--c1), var(--c2)); }
.slide h2 { margin: 0; font-size: 32px; }
.arrow { position: absolute; top: 50%; transform: translateY(-50%); width: 44px; height: 44px; border-radius: 50%;
  border: none; font-size: 28px; color: #fff; background: rgba(0,0,0,.3); cursor: pointer; transition: background .2s; }
.arrow:hover { background: rgba(0,0,0,.55); }
.prev { left: 12px; } .next { right: 12px; }
.dots { position: absolute; bottom: 14px; left: 0; right: 0; display: flex; justify-content: center; gap: 8px; }
.dot { width: 10px; height: 10px; border-radius: 99px; background: rgba(255,255,255,.5); cursor: pointer;
  transition: width .3s, background .3s; }
.dot.active { width: 28px; background: #fff; }`,
      js: `const track = document.querySelector("#track");
const slides = track.children;
let index = 0;

function goTo(i) {
  // TODO: keep index in range (if it is negative, go to the last slide)
  index = i;
  track.style.transform = \`translateX(-\${index * 100}%)\`;
}

document.querySelector("#next").addEventListener("click", () => goTo(index + 1));
// TODO: the prev button, the dots and automatic sliding`
    },
    solution: {
      js: `const slider = document.querySelector("#slider");
const track = document.querySelector("#track");
const dotsBox = document.querySelector("#dots");
const count = track.children.length;
let index = 0;
let timer = null;

// Create the dots
const dots = Array.from({ length: count }, (_, i) => {
  const d = document.createElement("span");
  d.className = "dot";
  d.addEventListener("click", () => goTo(i));
  dotsBox.appendChild(d);
  return d;
});

function goTo(i) {
  index = (i + count) % count; // -1 → the last one, count → 0
  track.style.transform = \`translateX(-\${index * 100}%)\`;
  dots.forEach((d, n) => d.classList.toggle("active", n === index));
}

document.querySelector("#next").addEventListener("click", () => goTo(index + 1));
document.querySelector("#prev").addEventListener("click", () => goTo(index - 1));

const play = () => (timer = setInterval(() => goTo(index + 1), 4000));
const stop = () => clearInterval(timer);
slider.addEventListener("mouseenter", stop);
slider.addEventListener("mouseleave", play);

// Keyboard arrows
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") goTo(index + 1);
  if (e.key === "ArrowLeft") goTo(index - 1);
});

goTo(0);
play();`
    }
  },

  // ---------------------------------------------------------------- 9
  {
    id: "quiz",
    title: "Quiz game",
    emoji: "❓",
    level: 2,
    desc: "Questions about JavaScript. A correct answer turns green, a wrong one turns red and \"shakes\". At the end you see your result and can play again.",
    tasks: [
      "Store the questions as an array of objects.",
      "Create the answer buttons dynamically in <code>showQuestion()</code>.",
      "When an answer is chosen, add the correct/wrong classes and count the score.",
      "Update the progress bar through its <code>width</code>.",
      "At the end show the result and add a button to play again."
    ],
    concepts: ["array of objects", "forEach", "disabled", "setTimeout", "CSS shake animation"],
    starter: {
      html: `<div class="quiz">
  <div class="bar"><div class="fill" id="fill"></div></div>
  <h2 id="question">Question</h2>
  <div class="answers" id="answers"></div>
  <p class="score" id="score"></p>
</div>`,
      css: `body { margin: 0; min-height: 100vh; display: grid; place-items: center; font-family: system-ui;
  background: linear-gradient(135deg, #fde68a, #fca5a5); }
.quiz { width: min(92%, 440px); padding: 26px; border-radius: 22px; background: #fff; box-shadow: 0 20px 50px rgba(0,0,0,.15); }
.bar { height: 8px; border-radius: 99px; background: #f1f5f9; overflow: hidden; }
.fill { height: 100%; width: 0; background: linear-gradient(90deg, #f97316, #ec4899); transition: width .5s; }
h2 { font-size: 20px; min-height: 52px; animation: fade .4s; }
.answers { display: grid; gap: 10px; }
.answers button { padding: 14px; text-align: left; font-size: 15px; border: 2px solid #e2e8f0; border-radius: 12px;
  background: #fff; cursor: pointer; transition: all .2s; animation: fade .4s backwards; }
.answers button:hover:not(:disabled) { border-color: #f97316; transform: translateX(6px); }
.correct { background: #dcfce7 !important; border-color: #22c55e !important; }
.wrong { background: #fee2e2 !important; border-color: #ef4444 !important; animation: shake .4s !important; }
.score { text-align: center; font-weight: 700; }
@keyframes fade { from { opacity: 0; transform: translateY(10px); } }
@keyframes shake { 25% { transform: translateX(-8px); } 75% { transform: translateX(8px); } }`,
      js: `const questions = [
  { q: "What does typeof null return?", a: ["'null'", "'object'", "'undefined'"], correct: 1 },
  { q: "Which one is a constant (can't be reassigned) variable?", a: ["var", "let", "const"], correct: 2 },
  // TODO: add more questions
];

let current = 0;
let score = 0;

function showQuestion() {
  const item = questions[current];
  document.querySelector("#question").textContent = item.q;
  const box = document.querySelector("#answers");
  box.innerHTML = "";
  // TODO: create a button for every answer
}

showQuestion();`
    },
    solution: {
      js: `const questions = [
  { q: "What does typeof null return?", a: ["'null'", "'object'", "'undefined'"], correct: 1 },
  { q: "Which one is a constant (can't be reassigned) variable?", a: ["var", "let", "const"], correct: 2 },
  { q: "What is the result of [1, 2, 3].map(x => x * 2)?", a: ["[2, 4, 6]", "[1, 2, 3]", "6"], correct: 0 },
  { q: "What is '5' + 3 equal to?", a: ["8", "'53'", "NaN"], correct: 1 },
  { q: "Which method finds a DOM element by its id?", a: ["getElementById", "findId", "querySelectorAll"], correct: 0 },
  { q: "0.1 + 0.2 === 0.3 ?", a: ["true", "false", "It throws an error"], correct: 1 }
];

const qEl = document.querySelector("#question");
const box = document.querySelector("#answers");
const fill = document.querySelector("#fill");
const scoreEl = document.querySelector("#score");
let current = 0, score = 0;

function showQuestion() {
  const item = questions[current];
  qEl.textContent = \`\${current + 1}. \${item.q}\`;
  qEl.style.animation = "none"; void qEl.offsetWidth; qEl.style.animation = "";
  box.innerHTML = "";
  scoreEl.textContent = \`Score: \${score}\`;
  fill.style.width = (current / questions.length) * 100 + "%";

  item.a.forEach((text, i) => {
    const btn = document.createElement("button");
    btn.textContent = text;
    btn.style.animationDelay = i * 80 + "ms";
    btn.addEventListener("click", () => choose(i, btn));
    box.appendChild(btn);
  });
}

function choose(i, btn) {
  const item = questions[current];
  const buttons = box.querySelectorAll("button");
  buttons.forEach((b) => (b.disabled = true));
  buttons[item.correct].classList.add("correct");
  if (i === item.correct) score++;
  else btn.classList.add("wrong");

  setTimeout(() => {
    current++;
    current < questions.length ? showQuestion() : finish();
  }, 1100);
}

function finish() {
  fill.style.width = "100%";
  const percent = Math.round((score / questions.length) * 100);
  qEl.textContent = percent >= 70 ? "Great! 🏆" : "Try again 💪";
  box.innerHTML = "";
  scoreEl.textContent = \`Result: \${score} / \${questions.length} (\${percent}%)\`;
  const again = document.createElement("button");
  again.textContent = "🔁 Play again";
  again.addEventListener("click", () => { current = 0; score = 0; showQuestion(); });
  box.appendChild(again);
}

showQuestion();`
    }
  },

  // ---------------------------------------------------------------- 10
  {
    id: "typing",
    title: "Typewriter effect",
    emoji: "⌨️",
    level: 2,
    desc: "The text is typed letter by letter, then erased, and the next phrase starts. The cursor blinks with a CSS animation.",
    tasks: [
      "Create an array of phrases.",
      "Add the letters one after another with <code>setTimeout</code>.",
      "When a phrase is fully typed, wait a little and erase the letters.",
      "Move on to the next phrase and repeat the process forever.",
      "Bonus: make the typing and erasing speeds different."
    ],
    concepts: ["setTimeout", "recursion", "slice", "async/await (bonus)"],
    starter: {
      html: `<h1>I <span id="word"></span><span class="cursor">|</span></h1>
<p>On my way to becoming a JavaScript developer 🚀</p>`,
      css: `body { margin: 0; height: 100vh; display: flex; flex-direction: column; justify-content: center; align-items: center;
  background: #0b0f19; color: #e2e8f0; font-family: system-ui; }
h1 { font-size: clamp(28px, 6vw, 52px); margin: 0; }
#word { color: #facc15; text-shadow: 0 0 18px rgba(250,204,21,.5); }
.cursor { color: #facc15; animation: blink .8s steps(1) infinite; }
@keyframes blink { 50% { opacity: 0; } }
p { color: #64748b; }`,
      js: `const wordEl = document.querySelector("#word");
const words = ["am a developer", "am learning JS", "build projects"];

let wordIndex = 0;
let charIndex = 0;

function type() {
  const word = words[wordIndex];
  if (charIndex < word.length) {
    charIndex++;
    wordEl.textContent = word.slice(0, charIndex);
    setTimeout(type, 100);
  } else {
    // TODO: wait 1.5 seconds, then call erase()
  }
}

function erase() {
  // TODO: erase the letters one by one, then move to the next phrase
}

type();`
    },
    solution: {
      js: `const wordEl = document.querySelector("#word");
const words = ["am a developer", "am learning JS", "build projects", "never give up"];

// a modern version written with async/await
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function run() {
  let i = 0;
  while (true) {
    const word = words[i % words.length];

    for (let c = 1; c <= word.length; c++) {
      wordEl.textContent = word.slice(0, c);
      await sleep(70 + Math.random() * 80); // types like a human
    }
    await sleep(1500);

    for (let c = word.length; c >= 0; c--) {
      wordEl.textContent = word.slice(0, c);
      await sleep(35);
    }
    await sleep(300);
    i++;
  }
}

run();`
    }
  }
);
