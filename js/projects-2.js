// Loyihalar ro'yxati (2-qism).
window.PROJECTS = window.PROJECTS || [];

window.PROJECTS.push(
  // ---------------------------------------------------------------- 5
  {
    id: "todo",
    title: "Todo ro'yxat",
    emoji: "✅",
    level: 2,
    desc: "Vazifa qo'shish, bajarildi deb belgilash va o'chirish. Elementlar animatsiya bilan paydo bo'ladi va yo'qoladi, ma'lumotlar localStorage da saqlanadi.",
    tasks: [
      "Forma yuborilganda (<code>submit</code>) yangi vazifani massivga qo'shing.",
      "<code>render()</code> funksiyasida massivdan <code>&lt;li&gt;</code> elementlarini yarating.",
      "Vazifa ustiga bosilganda <code>done</code> holatini almashtiring.",
      "🗑 tugmasi bosilganda <code>removing</code> klassini qo'shib, animatsiya tugagach o'chiring.",
      "Massivni <code>localStorage</code> ga <code>JSON.stringify</code> bilan saqlang."
    ],
    concepts: ["array", "createElement", "submit", "localStorage", "JSON", "filter"],
    starter: {
      html: `<div class="app">
  <h1>📝 Vazifalarim</h1>
  <form id="form">
    <input id="input" placeholder="Yangi vazifa..." autocomplete="off">
    <button>Qo'shish</button>
  </form>
  <ul id="list"></ul>
  <p class="stats" id="stats"></p>
</div>`,
      css: `body { margin: 0; min-height: 100vh; display: grid; place-items: start center; padding-top: 40px;
  font-family: system-ui; background: linear-gradient(160deg, #0ea5e9, #6366f1); }
.app { width: min(92%, 420px); background: #fff; border-radius: 20px; padding: 24px; box-shadow: 0 20px 50px rgba(0,0,0,.2); }
h1 { margin: 0 0 16px; font-size: 24px; }
form { display: flex; gap: 8px; }
input { flex: 1; padding: 12px; border: 2px solid #e2e8f0; border-radius: 10px; font-size: 15px; outline: none; }
input:focus { border-color: #6366f1; }
form button { padding: 0 16px; border: none; border-radius: 10px; background: #6366f1; color: #fff; cursor: pointer; }
ul { list-style: none; padding: 0; margin: 16px 0 0; }
li { display: flex; align-items: center; gap: 10px; padding: 12px; margin-bottom: 8px; border-radius: 10px;
  background: #f1f5f9; cursor: pointer; animation: slideIn .35s cubic-bezier(.34,1.56,.64,1); transition: background .2s; }
li:hover { background: #e2e8f0; }
li.done span { text-decoration: line-through; color: #94a3b8; }
li.removing { animation: slideOut .3s forwards; }
li button { margin-left: auto; border: none; background: none; cursor: pointer; font-size: 16px; }
.stats { color: #64748b; font-size: 13px; text-align: center; }
@keyframes slideIn { from { opacity: 0; transform: translateX(-30px) scale(.9); } }
@keyframes slideOut { to { opacity: 0; transform: translateX(60px); height: 0; padding: 0; margin: 0; } }`,
      js: `const form = document.querySelector("#form");
const input = document.querySelector("#input");
const list = document.querySelector("#list");

let todos = []; // [{ id, text, done }]

form.addEventListener("submit", (e) => {
  e.preventDefault(); // sahifa qayta yuklanmasin
  const text = input.value.trim();
  if (!text) return;
  // TODO: todos massiviga yangi obyekt qo'shing va render() ni chaqiring
  input.value = "";
});

function render() {
  list.innerHTML = "";
  todos.forEach((todo) => {
    const li = document.createElement("li");
    li.innerHTML = \`<span>\${todo.text}</span><button>🗑</button>\`;
    // TODO: done klassi, bosish va o'chirish hodisalari
    list.appendChild(li);
  });
}

render();`
    },
    solution: {
      js: `const form = document.querySelector("#form");
const input = document.querySelector("#input");
const list = document.querySelector("#list");
const stats = document.querySelector("#stats");

let todos = [];
try { todos = JSON.parse(localStorage.getItem("todos")) || []; } catch (e) {}

const save = () => {
  try { localStorage.setItem("todos", JSON.stringify(todos)); } catch (e) {}
};

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  todos.push({ id: Date.now(), text, done: false });
  input.value = "";
  save();
  render();
});

function render() {
  list.innerHTML = "";
  todos.forEach((todo) => {
    const li = document.createElement("li");
    li.innerHTML = \`<span></span><button title="O'chirish">🗑</button>\`;
    li.querySelector("span").textContent = todo.text; // XSS dan himoya
    li.classList.toggle("done", todo.done);

    li.addEventListener("click", () => {
      todo.done = !todo.done;
      save();
      render();
    });

    li.querySelector("button").addEventListener("click", (e) => {
      e.stopPropagation(); // li ning click hodisasi ishlamasin
      li.classList.add("removing");
      li.addEventListener("animationend", () => {
        todos = todos.filter((t) => t.id !== todo.id);
        save();
        render();
      });
    });

    list.appendChild(li);
  });
  const left = todos.filter((t) => !t.done).length;
  stats.textContent = todos.length ? \`\${left} ta vazifa qoldi\` : "Hali vazifa yo'q 🎉";
}

render();`
    }
  },

  // ---------------------------------------------------------------- 6
  {
    id: "stopwatch",
    title: "Sekundomer",
    emoji: "⏱️",
    level: 2,
    desc: "Start, Pauza, Davra (lap) va Reset tugmalari bilan sekundomer. Atrofdagi aylana SVG orqali soniyalar o'tishini ko'rsatadi.",
    tasks: [
      "<code>Date.now()</code> bilan boshlanish vaqtini saqlang.",
      "<code>requestAnimationFrame</code> bilan har kadrda o'tgan vaqtni hisoblang.",
      "Vaqtni <code>MM:SS.cs</code> ko'rinishida formatlang.",
      "Pauza qilib davom ettirganda vaqt yo'qolmasin.",
      "Davra tugmasi joriy vaqtni ro'yxatga qo'shsin."
    ],
    concepts: ["Date.now", "requestAnimationFrame", "cancelAnimationFrame", "SVG stroke-dashoffset"],
    starter: {
      html: `<div class="watch">
  <svg viewBox="0 0 200 200">
    <circle cx="100" cy="100" r="90" class="track"/>
    <circle cx="100" cy="100" r="90" class="ring" id="ring"/>
  </svg>
  <div class="time" id="time">00:00.00</div>
</div>
<div class="controls">
  <button id="start">Start</button>
  <button id="lap">Davra</button>
  <button id="reset">Reset</button>
</div>
<ol id="laps"></ol>`,
      css: `body { margin: 0; min-height: 100vh; display: flex; flex-direction: column; align-items: center; padding-top: 30px;
  font-family: system-ui; background: #111827; color: #f9fafb; }
.watch { position: relative; width: 220px; height: 220px; }
svg { transform: rotate(-90deg); }
circle { fill: none; stroke-width: 8; }
.track { stroke: #374151; }
.ring { stroke: #22d3ee; stroke-linecap: round; stroke-dasharray: 565.5; stroke-dashoffset: 565.5;
  filter: drop-shadow(0 0 6px #22d3ee); }
.time { position: absolute; inset: 0; display: grid; place-items: center; font: 700 32px monospace; }
.controls { display: flex; gap: 10px; margin: 24px 0; }
button { padding: 10px 20px; border: none; border-radius: 99px; font-size: 16px; cursor: pointer; color: #fff;
  background: #374151; transition: transform .15s, background .2s; }
button:active { transform: scale(.92); }
#start { background: #16a34a; }
#start.running { background: #dc2626; }
ol { width: 220px; padding-left: 24px; }
li { padding: 4px 0; font-family: monospace; animation: pop .3s; }
@keyframes pop { from { opacity: 0; transform: scale(.6); } }`,
      js: `const timeEl = document.querySelector("#time");
const ring = document.querySelector("#ring");
const startBtn = document.querySelector("#start");

let startTime = 0;   // qachon boshlangan
let elapsed = 0;     // oldin yig'ilgan vaqt (ms)
let running = false;
let frameId = null;

function format(ms) {
  // TODO: daqiqa, soniya va santisoniyani hisoblang
  return "00:00.00";
}

function loop() {
  const now = elapsed + (Date.now() - startTime);
  timeEl.textContent = format(now);
  frameId = requestAnimationFrame(loop);
}

startBtn.addEventListener("click", () => {
  // TODO: running holatiga qarab start yoki pauza qiling
});`
    },
    solution: {
      js: `const timeEl = document.querySelector("#time");
const ring = document.querySelector("#ring");
const startBtn = document.querySelector("#start");
const lapBtn = document.querySelector("#lap");
const resetBtn = document.querySelector("#reset");
const laps = document.querySelector("#laps");

const CIRC = 2 * Math.PI * 90; // aylana uzunligi
let startTime = 0, elapsed = 0, running = false, frameId = null;

const pad = (n) => String(n).padStart(2, "0");
function format(ms) {
  const m = Math.floor(ms / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  const cs = Math.floor((ms % 1000) / 10);
  return \`\${pad(m)}:\${pad(s)}.\${pad(cs)}\`;
}

const current = () => elapsed + (running ? Date.now() - startTime : 0);

function draw(ms) {
  timeEl.textContent = format(ms);
  const progress = (ms % 60000) / 60000; // 1 daqiqada to'liq aylana
  ring.style.strokeDashoffset = CIRC * (1 - progress);
}

function loop() {
  draw(current());
  frameId = requestAnimationFrame(loop);
}

startBtn.addEventListener("click", () => {
  if (running) {
    elapsed = current();
    running = false;
    cancelAnimationFrame(frameId);
    startBtn.textContent = "Davom";
  } else {
    startTime = Date.now();
    running = true;
    loop();
    startBtn.textContent = "Pauza";
  }
  startBtn.classList.toggle("running", running);
});

lapBtn.addEventListener("click", () => {
  if (!running) return;
  const li = document.createElement("li");
  li.textContent = format(current());
  laps.prepend(li);
});

resetBtn.addEventListener("click", () => {
  cancelAnimationFrame(frameId);
  running = false; elapsed = 0;
  startBtn.textContent = "Start";
  startBtn.classList.remove("running");
  laps.innerHTML = "";
  draw(0);
});`
    }
  },

  // ---------------------------------------------------------------- 7
  {
    id: "calculator",
    title: "Kalkulyator",
    emoji: "🧮",
    level: 2,
    desc: "Chiroyli kalkulyator: tugmalar va klaviatura bilan ishlaydi. Event delegation (bitta listener ko'p tugma uchun) usulini o'rganasiz.",
    tasks: [
      "Barcha tugmalar uchun bitta <code>click</code> listener qo'shing (<code>.keys</code> ga).",
      "<code>data-value</code> atributini <code>dataset</code> orqali o'qing.",
      "<code>=</code> bosilganda ifodani hisoblang (<code>eval</code> siz!).",
      "Klaviaturadagi raqam va amallarni ham qo'llab-quvvatlang."
    ],
    concepts: ["event delegation", "dataset", "closest", "switch", "try/catch"],
    starter: {
      html: `<div class="calc">
  <div class="screen">
    <div class="expr" id="expr"></div>
    <div class="result" id="result">0</div>
  </div>
  <div class="keys" id="keys">
    <button data-value="C" class="fn">C</button>
    <button data-value="back" class="fn">⌫</button>
    <button data-value="%" class="fn">%</button>
    <button data-value="/" class="op">÷</button>
    <button data-value="7">7</button><button data-value="8">8</button><button data-value="9">9</button>
    <button data-value="*" class="op">×</button>
    <button data-value="4">4</button><button data-value="5">5</button><button data-value="6">6</button>
    <button data-value="-" class="op">−</button>
    <button data-value="1">1</button><button data-value="2">2</button><button data-value="3">3</button>
    <button data-value="+" class="op">+</button>
    <button data-value="0" class="zero">0</button><button data-value=".">.</button>
    <button data-value="=" class="eq">=</button>
  </div>
</div>`,
      css: `body { margin: 0; min-height: 100vh; display: grid; place-items: center; font-family: system-ui;
  background: radial-gradient(circle at top, #312e81, #0f0c29); }
.calc { width: 300px; padding: 20px; border-radius: 28px; background: rgba(255,255,255,.08);
  backdrop-filter: blur(20px); border: 1px solid rgba(255,255,255,.15); box-shadow: 0 30px 60px rgba(0,0,0,.5); }
.screen { text-align: right; color: #fff; padding: 6px 8px 12px; min-height: 80px; }
.expr { color: #a5b4fc; min-height: 22px; font-size: 16px; word-break: break-all; }
.result { font-size: 36px; font-weight: 300; word-break: break-all; }
.result.pop { animation: pop .25s; }
@keyframes pop { 50% { transform: scale(1.08); } }
.keys { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
button { height: 48px; border: none; border-radius: 14px; font-size: 19px; color: #fff; cursor: pointer;
  background: rgba(255,255,255,.1); transition: transform .1s, background .2s; }
button:hover { background: rgba(255,255,255,.2); }
button:active, button.pressed { transform: scale(.9); }
.fn { color: #a5b4fc; }
.op { background: #6366f1; }
.eq { background: #ec4899; grid-column: span 2; }
.zero { grid-column: span 1; }`,
      js: `const keys = document.querySelector("#keys");
const exprEl = document.querySelector("#expr");
const resultEl = document.querySelector("#result");

let expr = "";

keys.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  press(btn.dataset.value);
});

function press(value) {
  // TODO: switch(value) bilan C, back, = va boshqalarni ishlang
  expr += value;
  exprEl.textContent = expr;
}`
    },
    solution: {
      js: `const keys = document.querySelector("#keys");
const exprEl = document.querySelector("#expr");
const resultEl = document.querySelector("#result");
let expr = "";

keys.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (btn) press(btn.dataset.value);
});

// Oddiy va xavfsiz hisoblagich: avval * / %, keyin + -
function calculate(str) {
  const tokens = str.match(/\\d*\\.?\\d+|[-+*/%]/g);
  if (!tokens) return 0;
  // unary minus: boshida yoki amaldan keyin kelgan "-"
  const t = [];
  for (let i = 0; i < tokens.length; i++) {
    const prevIsOp = i === 0 || "+-*/%".includes(tokens[i - 1]);
    if (tokens[i] === "-" && prevIsOp && tokens[i + 1]) { t.push(-parseFloat(tokens[++i])); continue; }
    t.push("+-*/%".includes(tokens[i]) ? tokens[i] : parseFloat(tokens[i]));
  }
  const stack = [t[0]];
  for (let i = 1; i < t.length; i += 2) {
    const op = t[i], n = t[i + 1];
    if (n === undefined) break;
    if (op === "*") stack.push(stack.pop() * n);
    else if (op === "/") stack.push(stack.pop() / n);
    else if (op === "%") stack.push(stack.pop() % n);
    else stack.push(op, n);
  }
  let res = stack[0];
  for (let i = 1; i < stack.length; i += 2) res = stack[i] === "+" ? res + stack[i + 1] : res - stack[i + 1];
  return Math.round(res * 1e10) / 1e10;
}

function press(value) {
  switch (value) {
    case "C": expr = ""; resultEl.textContent = "0"; break;
    case "back": expr = expr.slice(0, -1); break;
    case "=":
      try {
        const r = calculate(expr);
        resultEl.textContent = Number.isFinite(r) ? r : "Xato";
        console.log(expr, "=", r);
        expr = Number.isFinite(r) ? String(r) : "";
      } catch (err) { resultEl.textContent = "Xato"; }
      resultEl.classList.remove("pop"); void resultEl.offsetWidth; resultEl.classList.add("pop");
      break;
    default: expr += value;
  }
  exprEl.textContent = expr;
}

document.addEventListener("keydown", (e) => {
  const map = { Enter: "=", Backspace: "back", Escape: "C" };
  const value = map[e.key] || e.key;
  const btn = keys.querySelector(\`[data-value="\${CSS.escape(value)}"]\`);
  if (!btn) return;
  e.preventDefault();
  btn.classList.add("pressed");
  setTimeout(() => btn.classList.remove("pressed"), 120);
  press(value);
});`
    }
  }
);
