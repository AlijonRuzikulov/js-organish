// Projects (part 1).
// Every project: starter — the code the learner completes, solution — the finished solution.
window.PROJECTS = window.PROJECTS || [];

window.PROJECTS.push(
  // ---------------------------------------------------------------- 1
  {
    id: "counter",
    title: "Counter",
    emoji: "🔢",
    level: 1,
    desc: "Clicking the buttons makes the number go up or down. When the number changes it \"bumps\" — a CSS animation triggered from JS.",
    tasks: [
      "Find the number and the buttons with <code>document.querySelector</code>.",
      "When <code>+</code> is clicked, increase <code>count</code> by 1.",
      "Make the <code>−</code> and <code>Reset</code> buttons work too.",
      "Make the number red when it is negative and green when it is positive.",
      "On every change add the <code>bump</code> class to start the animation."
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
      js: `// 1. Find the elements
const countEl = document.querySelector("#count");
let count = 0;

// 2. The + button
document.querySelector("#plus").addEventListener("click", () => {
  count++;
  update();
});

// 3. TODO: write the − and Reset buttons yourself


function update() {
  countEl.textContent = count;
  // TODO: change the color and add the "bump" animation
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

  // A trick to restart the animation:
  countEl.classList.remove("bump");
  void countEl.offsetWidth; // force the browser to "redraw"
  countEl.classList.add("bump");
  console.log("count =", count);
}`
    }
  },

  // ---------------------------------------------------------------- 2
  {
    id: "color-flipper",
    title: "Color flipper",
    emoji: "🎨",
    level: 1,
    desc: "Click the button and the background smoothly changes to a random color, and the color code appears on the screen. You can also click the code to copy it.",
    tasks: [
      "Make a random HEX color with <code>Math.random()</code> (for example <code>#a3f2c1</code>).",
      "When the button is clicked, change <code>document.body.style.background</code>.",
      "Write the color code into the <code>#code</code> element.",
      "Bonus: change the color when <code>Space</code> is pressed too."
    ],
    concepts: ["Math.random", "Math.floor", "toString(16)", "style", "keydown"],
    starter: {
      html: `<main>
  <h1>Background color: <span id="code">#ffffff</span></h1>
  <button id="btn">Change the color 🎲</button>
  <p>or press <kbd>Space</kbd></p>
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
  // TODO: make 3 numbers from 0..255 and convert them to HEX
  // Hint: n.toString(16).padStart(2, "0")
  return "#ffffff";
}

btn.addEventListener("click", () => {
  // TODO: put the color on the body background and into #code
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
  console.log("New color:", color);
}

btn.addEventListener("click", change);
document.addEventListener("keydown", (e) => {
  if (e.code === "Space") { e.preventDefault(); change(); }
});
code.addEventListener("click", () => {
  navigator.clipboard?.writeText(code.textContent);
  console.log("Copied!");
});`
    }
  },

  // ---------------------------------------------------------------- 3
  {
    id: "clock",
    title: "Digital and analog clock",
    emoji: "⏰",
    level: 1,
    desc: "A clock that updates every second. The hands of the analog clock rotate with CSS transform: rotate().",
    tasks: [
      "Get the hours, minutes and seconds from <code>new Date()</code>.",
      "Show the digital clock in the <code>HH:MM:SS</code> format (<code>padStart</code>).",
      "Calculate the angle for every hand: seconds = <code>s * 6</code> degrees.",
      "Update it every 1000 ms with <code>setInterval</code>."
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
  // TODO: get the minutes and seconds

  // TODO: digital.textContent = ...

  // An example of rotating a hand:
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
    title: "Modal window",
    emoji: "🪟",
    level: 1,
    desc: "Clicking the button opens a modal window with a nice animation. It closes when you click the background, the × button or press Esc.",
    tasks: [
      "Add a <code>click</code> event to the open button and give it the <code>open</code> class.",
      "When × is clicked, remove the <code>open</code> class.",
      "Close it when the dark background (overlay) is clicked too — but not when the window itself is clicked.",
      "Add closing with the <code>Escape</code> key."
    ],
    concepts: ["classList.add/remove", "event.target", "keydown", "CSS transition", "opacity"],
    starter: {
      html: `<button id="openBtn">Open the modal ✨</button>

<div class="overlay" id="overlay">
  <div class="modal">
    <button class="close" id="closeBtn">×</button>
    <h2>Hello! 👋</h2>
    <p>This is a modal window. We built it with a CSS transition and JS classList.</p>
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
  // TODO: add the "open" class to overlay
});

// TODO: write closing for closeBtn, the overlay and Escape`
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
  // close only when the dark background itself is clicked
  if (e.target === overlay) close();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") close();
});`
    }
  }
);
