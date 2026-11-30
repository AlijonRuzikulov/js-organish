// Loyihalar ro'yxati (1-qism).
// Har bir loyiha: starter — o'quvchi to'ldiradigan kod, solution — tayyor yechim.
window.PROJECTS = window.PROJECTS || [];

window.PROJECTS.push(
  // ---------------------------------------------------------------- 1
  {
    id: "counter",
    title: "Hisoblagich",
    emoji: "🔢",
    level: 1,
    desc: "Tugmalar bosilganda son oshadi yoki kamayadi. Son o'zgarganda u 'sakraydi' — bu CSS animatsiyasi JS orqali ishga tushadi.",
    tasks: [
      "<code>document.querySelector</code> bilan son va tugmalarni toping.",
      "<code>+</code> tugmasi bosilganda <code>count</code> ni 1 ga oshiring.",
      "<code>−</code> va <code>Reset</code> tugmalarini ham ishlating.",
      "Son manfiy bo'lsa qizil, musbat bo'lsa yashil rangda bo'lsin.",
      "Har o'zgarishda <code>bump</code> klassini qo'shib, animatsiyani ishga tushiring."
    ],
    concepts: ["querySelector", "addEventListener", "textContent", "classList", "let"],
    starter: {
      html: `<div class="box">
  <h1 id="count">0</h1>
  <div class="buttons">
    <button id="minus">−</button>
    <button id="reset">Reset</button>
    <button id="plus">+</button>
  </div>
</div>`,
      css: `body {
  margin: 0; height: 100vh; display: grid; place-items: center;
  font-family: system-ui; background: linear-gradient(135deg, #667eea, #764ba2);
}
.box { text-align: center; color: #fff; }
#count { font-size: 120px; margin: 0; transition: color .3s; }
#count.bump { animation: bump .3s; }
@keyframes bump { 50% { transform: scale(1.3); } }
.buttons { display: flex; gap: 12px; justify-content: center; }
button {
  font-size: 22px; padding: 12px 24px; border: none; border-radius: 12px;
  background: rgba(255,255,255,.2); color: #fff; cursor: pointer; transition: transform .15s;
}
button:hover { background: rgba(255,255,255,.35); }
button:active { transform: scale(.9); }`,
      js: `// 1. Elementlarni toping
const countEl = document.querySelector("#count");
let count = 0;

// 2. + tugmasi
document.querySelector("#plus").addEventListener("click", () => {
  count++;
  update();
});

// 3. TODO: − va Reset tugmalarini o'zingiz yozing


function update() {
  countEl.textContent = count;
  // TODO: rangni o'zgartiring va "bump" animatsiyasini qo'shing
}`
    },
    solution: {
      js: `const countEl = document.querySelector("#count");
let count = 0;

document.querySelector("#plus").addEventListener("click", () => { count++; update(); });
document.querySelector("#minus").addEventListener("click", () => { count--; update(); });
document.querySelector("#reset").addEventListener("click", () => { count = 0; update(); });

function update() {
  countEl.textContent = count;
  countEl.style.color = count > 0 ? "#4ade80" : count < 0 ? "#f87171" : "#fff";

  // Animatsiyani qayta ishga tushirish hiylasi:
  countEl.classList.remove("bump");
  void countEl.offsetWidth; // brauzerni "qayta chizishga" majburlaymiz
  countEl.classList.add("bump");
  console.log("count =", count);
}`
    }
  },

  // ---------------------------------------------------------------- 2
  {
    id: "color-flipper",
    title: "Rang o'zgartiruvchi",
    emoji: "🎨",
    level: 1,
    desc: "Tugmani bossangiz fon tasodifiy rangga silliq o'tadi, rang kodi esa ekranda ko'rinadi. Kodni bosib nusxalash ham mumkin.",
    tasks: [
      "<code>Math.random()</code> yordamida tasodifiy HEX rang yasang (masalan <code>#a3f2c1</code>).",
      "Tugma bosilganda <code>document.body.style.background</code> ni o'zgartiring.",
      "Rang kodini <code>#code</code> elementiga yozing.",
      "Bonus: <code>Space</code> tugmasi bosilganda ham rang o'zgarsin."
    ],
    concepts: ["Math.random", "Math.floor", "toString(16)", "style", "keydown"],
    starter: {
      html: `<main>
  <h1>Fon rangi: <span id="code">#ffffff</span></h1>
  <button id="btn">Rangni almashtir 🎲</button>
  <p>yoki <kbd>Space</kbd> ni bosing</p>
</main>`,
      css: `body {
  margin: 0; height: 100vh; display: grid; place-items: center; font-family: system-ui;
  background: #ffffff; transition: background .6s ease;
}
main { text-align: center; background: rgba(255,255,255,.85); padding: 32px 40px; border-radius: 20px;
  box-shadow: 0 20px 50px rgba(0,0,0,.15); }
#code { font-family: monospace; cursor: pointer; }
button { font-size: 18px; padding: 12px 22px; border: none; border-radius: 12px; background: #111; color: #fff;
  cursor: pointer; transition: transform .2s; }
button:hover { transform: translateY(-3px) rotate(-2deg); }
p { color: #666; }`,
      js: `const btn = document.querySelector("#btn");
const code = document.querySelector("#code");

function randomColor() {
  // TODO: 0..255 oralig'ida 3 ta son yasab, HEX ga aylantiring
  // Maslahat: n.toString(16).padStart(2, "0")
  return "#ffffff";
}

btn.addEventListener("click", () => {
  // TODO: rangni body fonga va #code ga yozing
});`
    },
    solution: {
      js: `const btn = document.querySelector("#btn");
const code = document.querySelector("#code");

function randomColor() {
  let hex = "#";
  for (let i = 0; i < 3; i++) {
    const n = Math.floor(Math.random() * 256);
    hex += n.toString(16).padStart(2, "0");
  }
  return hex;
}

function change() {
  const color = randomColor();
  document.body.style.background = color;
  code.textContent = color;
  code.style.color = color;
  console.log("Yangi rang:", color);
}

btn.addEventListener("click", change);
document.addEventListener("keydown", (e) => {
  if (e.code === "Space") { e.preventDefault(); change(); }
});
code.addEventListener("click", () => {
  navigator.clipboard?.writeText(code.textContent);
  console.log("Nusxalandi!");
});`
    }
  },

  // ---------------------------------------------------------------- 3
  {
    id: "clock",
    title: "Raqamli va analog soat",
    emoji: "⏰",
    level: 1,
    desc: "Har soniyada yangilanadigan soat. Analog soat millari CSS transform: rotate() yordamida aylanadi.",
    tasks: [
      "<code>new Date()</code> dan soat, daqiqa va soniyani oling.",
      "Raqamli soatni <code>HH:MM:SS</code> formatida chiqaring (<code>padStart</code>).",
      "Har bir mil uchun burchakni hisoblang: soniya = <code>s * 6</code> daraja.",
      "<code>setInterval</code> bilan har 1000 ms da yangilang."
    ],
    concepts: ["Date", "setInterval", "padStart", "transform: rotate", "template literal"],
    starter: {
      html: `<div class="clock">
  <div class="hand hour" id="hour"></div>
  <div class="hand min" id="min"></div>
  <div class="hand sec" id="sec"></div>
  <div class="center"></div>
</div>
<div class="digital" id="digital">00:00:00</div>`,
      css: `body { margin: 0; height: 100vh; display: flex; flex-direction: column; align-items: center;
  justify-content: center; gap: 24px; background: #0f172a; font-family: system-ui; }
.clock { position: relative; width: 220px; height: 220px; border-radius: 50%;
  border: 8px solid #334155; background: radial-gradient(#1e293b, #0f172a);
  box-shadow: 0 0 40px rgba(56,189,248,.3); }
.hand { position: absolute; left: 50%; bottom: 50%; transform-origin: bottom center;
  border-radius: 4px; transform: translateX(-50%) rotate(0deg); }
.hour { width: 6px; height: 55px; background: #f8fafc; }
.min { width: 4px; height: 80px; background: #94a3b8; }
.sec { width: 2px; height: 90px; background: #f43f5e; transition: transform .2s cubic-bezier(.4,2.3,.6,1); }
.center { position: absolute; inset: 50%; width: 14px; height: 14px; margin: -7px; border-radius: 50%; background: #f43f5e; }
.digital { color: #38bdf8; font: 700 44px monospace; letter-spacing: 4px; text-shadow: 0 0 20px #38bdf8; }`,
      js: `const hourEl = document.querySelector("#hour");
const minEl = document.querySelector("#min");
const secEl = document.querySelector("#sec");
const digital = document.querySelector("#digital");

function tick() {
  const now = new Date();
  const h = now.getHours();
  // TODO: daqiqa va soniyani oling

  // TODO: digital.textContent = ...

  // Milni aylantirish namunasi:
  // secEl.style.transform = \`translateX(-50%) rotate(\${s * 6}deg)\`;
}

tick();
// TODO: setInterval(...)`
    },
    solution: {
      js: `const hourEl = document.querySelector("#hour");
const minEl = document.querySelector("#min");
const secEl = document.querySelector("#sec");
const digital = document.querySelector("#digital");

const pad = (n) => String(n).padStart(2, "0");

function tick() {
  const now = new Date();
  const h = now.getHours();
  const m = now.getMinutes();
  const s = now.getSeconds();

  digital.textContent = \`\${pad(h)}:\${pad(m)}:\${pad(s)}\`;

  const rotate = (el, deg) => (el.style.transform = \`translateX(-50%) rotate(\${deg}deg)\`);
  rotate(secEl, s * 6);
  rotate(minEl, m * 6 + s * 0.1);
  rotate(hourEl, (h % 12) * 30 + m * 0.5);
}

tick();
setInterval(tick, 1000);`
    }
  },

  // ---------------------------------------------------------------- 4
  {
    id: "modal",
    title: "Modal oyna",
    emoji: "🪟",
    level: 1,
    desc: "Tugma bosilganda chiroyli animatsiya bilan modal oyna ochiladi. Fonni bosish, × tugmasi yoki Esc bilan yopiladi.",
    tasks: [
      "Ochish tugmasiga <code>click</code> hodisasini qo'shing va <code>open</code> klassini bering.",
      "× tugmasi bosilganda <code>open</code> klassini olib tashlang.",
      "Qora fon (overlay) bosilganda ham yopilsin, lekin oynaning o'zi bosilganda emas.",
      "<code>Escape</code> tugmasi bilan yopishni qo'shing."
    ],
    concepts: ["classList.add/remove", "event.target", "keydown", "CSS transition", "opacity"],
    starter: {
      html: `<button id="openBtn">Modalni ochish ✨</button>

<div class="overlay" id="overlay">
  <div class="modal">
    <button class="close" id="closeBtn">×</button>
    <h2>Salom! 👋</h2>
    <p>Bu modal oyna. Uni CSS transition va JS classList bilan yasadik.</p>
  </div>
</div>`,
      css: `body { margin: 0; height: 100vh; display: grid; place-items: center; font-family: system-ui; background: #f1f5f9; }
#openBtn { padding: 14px 26px; font-size: 18px; border: none; border-radius: 14px; color: #fff; cursor: pointer;
  background: linear-gradient(135deg, #ec4899, #8b5cf6); box-shadow: 0 10px 25px rgba(139,92,246,.4); }
.overlay { position: fixed; inset: 0; display: grid; place-items: center; background: rgba(15,23,42,.6);
  backdrop-filter: blur(4px); opacity: 0; pointer-events: none; transition: opacity .3s; }
.overlay.open { opacity: 1; pointer-events: auto; }
.modal { position: relative; width: min(90%, 380px); padding: 28px; border-radius: 20px; background: #fff;
  transform: translateY(40px) scale(.9); transition: transform .4s cubic-bezier(.34,1.56,.64,1); }
.overlay.open .modal { transform: none; }
.close { position: absolute; top: 10px; right: 14px; border: none; background: none; font-size: 28px; cursor: pointer;
  transition: transform .3s; }
.close:hover { transform: rotate(90deg); }`,
      js: `const overlay = document.querySelector("#overlay");
const openBtn = document.querySelector("#openBtn");
const closeBtn = document.querySelector("#closeBtn");

openBtn.addEventListener("click", () => {
  // TODO: overlay ga "open" klassini qo'shing
});

// TODO: closeBtn, overlay va Escape uchun yopishni yozing`
    },
    solution: {
      js: `const overlay = document.querySelector("#overlay");
const openBtn = document.querySelector("#openBtn");
const closeBtn = document.querySelector("#closeBtn");

const open = () => overlay.classList.add("open");
const close = () => overlay.classList.remove("open");

openBtn.addEventListener("click", open);
closeBtn.addEventListener("click", close);

overlay.addEventListener("click", (e) => {
  // faqat qora fonning o'zi bosilganda yopamiz
  if (e.target === overlay) close();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") close();
});`
    }
  }
);
