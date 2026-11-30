// Loyihalar ro'yxati (3-qism).
window.PROJECTS = window.PROJECTS || [];

window.PROJECTS.push(
  // ---------------------------------------------------------------- 8
  {
    id: "slider",
    title: "Rasm slayderi",
    emoji: "🖼️",
    level: 2,
    desc: "Slaydlar chapga-o'ngga silliq suriladi, nuqtalar orqali kerakli slaydga o'tish mumkin va har 4 soniyada avtomatik almashadi.",
    tasks: [
      "<code>index</code> o'zgaruvchisi bilan joriy slaydni saqlang.",
      "<code>track.style.transform = translateX(-index * 100%)</code> orqali suring.",
      "Oxirgi slayddan keyin birinchisiga qayting (<code>%</code> operatori).",
      "Har slayd uchun nuqta (dot) yarating va faolini belgilang.",
      "<code>setInterval</code> bilan avtomatik o'tishni qo'shing, sichqoncha ustida turganda to'xtasin."
    ],
    concepts: ["transform: translateX", "% (qoldiq)", "setInterval / clearInterval", "mouseenter"],
    starter: {
      html: `<div class="slider" id="slider">
  <div class="track" id="track">
    <div class="slide" style="--c1:#f97316;--c2:#ec4899">🌅<h2>Tong</h2></div>
    <div class="slide" style="--c1:#0ea5e9;--c2:#22d3ee">🌊<h2>Dengiz</h2></div>
    <div class="slide" style="--c1:#22c55e;--c2:#84cc16">🌲<h2>O'rmon</h2></div>
    <div class="slide" style="--c1:#6366f1;--c2:#a855f7">🌌<h2>Tun</h2></div>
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
  // TODO: index ni chegaralang (manfiy bo'lsa oxiriga o'tsin)
  index = i;
  track.style.transform = \`translateX(-\${index * 100}%)\`;
}

document.querySelector("#next").addEventListener("click", () => goTo(index + 1));
// TODO: prev tugmasi, nuqtalar va avtomatik o'tish`
    },
    solution: {
      js: `const slider = document.querySelector("#slider");
const track = document.querySelector("#track");
const dotsBox = document.querySelector("#dots");
const count = track.children.length;
let index = 0;
let timer = null;

// Nuqtalarni yaratamiz
const dots = Array.from({ length: count }, (_, i) => {
  const d = document.createElement("span");
  d.className = "dot";
  d.addEventListener("click", () => goTo(i));
  dotsBox.appendChild(d);
  return d;
});

function goTo(i) {
  index = (i + count) % count; // -1 → oxirgi, count → 0
  track.style.transform = \`translateX(-\${index * 100}%)\`;
  dots.forEach((d, n) => d.classList.toggle("active", n === index));
}

document.querySelector("#next").addEventListener("click", () => goTo(index + 1));
document.querySelector("#prev").addEventListener("click", () => goTo(index - 1));

const play = () => (timer = setInterval(() => goTo(index + 1), 4000));
const stop = () => clearInterval(timer);
slider.addEventListener("mouseenter", stop);
slider.addEventListener("mouseleave", play);

// Klaviatura strelkalari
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
    title: "Viktorina o'yini",
    emoji: "❓",
    level: 2,
    desc: "JavaScript bo'yicha savollar. To'g'ri javob yashil, noto'g'ri qizil bo'lib 'silkinadi'. Oxirida natija va qayta o'ynash.",
    tasks: [
      "Savollarni obyektlar massivi ko'rinishida saqlang.",
      "<code>showQuestion()</code> da javob tugmalarini dinamik yarating.",
      "Javob tanlanganda to'g'ri/noto'g'ri klasslarini qo'shing va ballni hisoblang.",
      "Progress chizig'ini <code>width</code> orqali yangilang.",
      "Oxirida natijani ko'rsating va qayta boshlash tugmasini qo'shing."
    ],
    concepts: ["array of objects", "forEach", "disabled", "setTimeout", "CSS shake animation"],
    starter: {
      html: `<div class="quiz">
  <div class="bar"><div class="fill" id="fill"></div></div>
  <h2 id="question">Savol</h2>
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
  { q: "typeof null nima qaytaradi?", a: ["'null'", "'object'", "'undefined'"], correct: 1 },
  { q: "Qaysi biri o'zgarmas (qayta tayinlanmaydigan) o'zgaruvchi?", a: ["var", "let", "const"], correct: 2 },
  // TODO: yana savollar qo'shing
];

let current = 0;
let score = 0;

function showQuestion() {
  const item = questions[current];
  document.querySelector("#question").textContent = item.q;
  const box = document.querySelector("#answers");
  box.innerHTML = "";
  // TODO: har bir javob uchun tugma yarating
}

showQuestion();`
    },
    solution: {
      js: `const questions = [
  { q: "typeof null nima qaytaradi?", a: ["'null'", "'object'", "'undefined'"], correct: 1 },
  { q: "Qaysi biri o'zgarmas (qayta tayinlanmaydigan) o'zgaruvchi?", a: ["var", "let", "const"], correct: 2 },
  { q: "[1, 2, 3].map(x => x * 2) natijasi?", a: ["[2, 4, 6]", "[1, 2, 3]", "6"], correct: 0 },
  { q: "'5' + 3 nimaga teng?", a: ["8", "'53'", "NaN"], correct: 1 },
  { q: "DOM elementini id orqali qaysi metod topadi?", a: ["getElementById", "findId", "querySelectorAll"], correct: 0 },
  { q: "0.1 + 0.2 === 0.3 ?", a: ["true", "false", "Xato beradi"], correct: 1 }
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
  scoreEl.textContent = \`Ball: \${score}\`;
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
  qEl.textContent = percent >= 70 ? "Zo'r! 🏆" : "Yana urinib ko'ring 💪";
  box.innerHTML = "";
  scoreEl.textContent = \`Natija: \${score} / \${questions.length} (\${percent}%)\`;
  const again = document.createElement("button");
  again.textContent = "🔁 Qayta o'ynash";
  again.addEventListener("click", () => { current = 0; score = 0; showQuestion(); });
  box.appendChild(again);
}

showQuestion();`
    }
  },

  // ---------------------------------------------------------------- 10
  {
    id: "typing",
    title: "Yozuv mashinkasi effekti",
    emoji: "⌨️",
    level: 2,
    desc: "Matn harfma-harf yoziladi, so'ng o'chiriladi va keyingi so'zga o'tadi. Kursor CSS animatsiyasi bilan miltillaydi.",
    tasks: [
      "So'zlar massivini yarating.",
      "<code>setTimeout</code> bilan har bir harfni ketma-ket qo'shing.",
      "So'z to'liq yozilgach biroz kutib, harflarni o'chiring.",
      "Keyingi so'zga o'ting va jarayonni cheksiz takrorlang.",
      "Bonus: yozish va o'chirish tezligini har xil qiling."
    ],
    concepts: ["setTimeout", "recursion", "slice", "async/await (bonus)"],
    starter: {
      html: `<h1>Men <span id="word"></span><span class="cursor">|</span></h1>
<p>JavaScript dasturchi bo'lish yo'lida 🚀</p>`,
      css: `body { margin: 0; height: 100vh; display: flex; flex-direction: column; justify-content: center; align-items: center;
  background: #0b0f19; color: #e2e8f0; font-family: system-ui; }
h1 { font-size: clamp(28px, 6vw, 52px); margin: 0; }
#word { color: #facc15; text-shadow: 0 0 18px rgba(250,204,21,.5); }
.cursor { color: #facc15; animation: blink .8s steps(1) infinite; }
@keyframes blink { 50% { opacity: 0; } }
p { color: #64748b; }`,
      js: `const wordEl = document.querySelector("#word");
const words = ["dasturchiman", "JS o'rganyapman", "loyihalar qilaman"];

let wordIndex = 0;
let charIndex = 0;

function type() {
  const word = words[wordIndex];
  if (charIndex < word.length) {
    charIndex++;
    wordEl.textContent = word.slice(0, charIndex);
    setTimeout(type, 100);
  } else {
    // TODO: 1.5 soniya kutib, erase() ni chaqiring
  }
}

function erase() {
  // TODO: harflarni birma-bir o'chiring, so'ng keyingi so'zga o'ting
}

type();`
    },
    solution: {
      js: `const wordEl = document.querySelector("#word");
const words = ["dasturchiman", "JS o'rganyapman", "loyihalar qilaman", "hech qachon taslim bo'lmayman"];

// async/await bilan yozilgan zamonaviy variant
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function run() {
  let i = 0;
  while (true) {
    const word = words[i % words.length];

    for (let c = 1; c <= word.length; c++) {
      wordEl.textContent = word.slice(0, c);
      await sleep(70 + Math.random() * 80); // odamga o'xshab yozadi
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
