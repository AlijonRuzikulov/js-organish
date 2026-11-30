// Loyihalar ro'yxati (4-qism) — qiyinroq loyihalar.
window.PROJECTS = window.PROJECTS || [];

window.PROJECTS.push(
  // ---------------------------------------------------------------- 11
  {
    id: "kanban",
    title: "Kanban (Drag & Drop)",
    emoji: "🗂️",
    level: 3,
    desc: "Kartochkalarni sichqoncha bilan bir ustundan boshqasiga sudrab o'tkazing. HTML5 Drag & Drop API va animatsiyalar.",
    tasks: [
      "Kartochkalarga <code>draggable=\"true\"</code> atributini bering.",
      "<code>dragstart</code> da sudralayotgan kartochkani eslab qoling va <code>dragging</code> klassini bering.",
      "Ustunlarda <code>dragover</code> hodisasida <code>e.preventDefault()</code> chaqiring.",
      "<code>drop</code> da kartochkani yangi ustunga <code>appendChild</code> qiling.",
      "Bonus: kartochkani sichqoncha turgan joyga (boshqa kartochkalar orasiga) qo'ying."
    ],
    concepts: ["draggable", "dragstart / dragover / drop", "appendChild", "insertBefore", "getBoundingClientRect"],
    starter: {
      html: `<div class="board">
  <div class="col" data-title="📌 Qilish kerak">
    <div class="card" draggable="true">HTML o'rganish</div>
    <div class="card" draggable="true">CSS Flexbox</div>
    <div class="card" draggable="true">DOM bilan ishlash</div>
  </div>
  <div class="col" data-title="⚙️ Jarayonda">
    <div class="card" draggable="true">JS massivlar</div>
  </div>
  <div class="col" data-title="✅ Tayyor">
    <div class="card" draggable="true">O'zgaruvchilar</div>
  </div>
</div>`,
      css: `body { margin: 0; min-height: 100vh; padding: 20px; box-sizing: border-box; font-family: system-ui;
  background: linear-gradient(135deg, #1e3a8a, #312e81); }
.board { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
.col { min-height: 300px; padding: 12px; border-radius: 16px; background: rgba(255,255,255,.1);
  transition: background .2s, transform .2s; }
.col::before { content: attr(data-title); display: block; margin-bottom: 10px; color: #fff; font-weight: 700; }
.col.over { background: rgba(255,255,255,.22); transform: scale(1.02); }
.card { padding: 12px; margin-bottom: 8px; border-radius: 10px; background: #fff; cursor: grab;
  box-shadow: 0 4px 10px rgba(0,0,0,.15); transition: transform .2s, opacity .2s, box-shadow .2s; }
.card:hover { transform: translateY(-2px); box-shadow: 0 8px 18px rgba(0,0,0,.2); }
.card.dragging { opacity: .4; transform: rotate(3deg) scale(.97); }
@media (max-width: 500px) { .board { grid-template-columns: 1fr; } }`,
      js: `const cards = document.querySelectorAll(".card");
const cols = document.querySelectorAll(".col");
let dragged = null;

cards.forEach((card) => {
  card.addEventListener("dragstart", () => {
    dragged = card;
    card.classList.add("dragging");
  });
  // TODO: dragend da "dragging" klassini olib tashlang
});

cols.forEach((col) => {
  col.addEventListener("dragover", (e) => {
    e.preventDefault(); // bu bo'lmasa drop ishlamaydi!
  });
  // TODO: drop hodisasida dragged ni col ga qo'shing
});`
    },
    solution: {
      js: `const cols = document.querySelectorAll(".col");
let dragged = null;

document.querySelectorAll(".card").forEach((card) => {
  card.addEventListener("dragstart", () => {
    dragged = card;
    // kichik kechikish — aks holda "sharpa" rasm ham shaffof bo'lib qoladi
    requestAnimationFrame(() => card.classList.add("dragging"));
  });
  card.addEventListener("dragend", () => {
    card.classList.remove("dragging");
    cols.forEach((c) => c.classList.remove("over"));
    console.log(\`"\${card.textContent}" ko'chirildi\`);
  });
});

// Sichqoncha turgan joydan keyingi kartochkani topamiz
function getAfter(col, y) {
  const others = [...col.querySelectorAll(".card:not(.dragging)")];
  let closest = { offset: -Infinity, el: null };
  for (const el of others) {
    const box = el.getBoundingClientRect();
    const offset = y - box.top - box.height / 2;
    if (offset < 0 && offset > closest.offset) closest = { offset, el };
  }
  return closest.el;
}

cols.forEach((col) => {
  col.addEventListener("dragover", (e) => {
    e.preventDefault();
    col.classList.add("over");
    const after = getAfter(col, e.clientY);
    if (after) col.insertBefore(dragged, after);
    else col.appendChild(dragged);
  });
  col.addEventListener("dragleave", (e) => {
    if (!col.contains(e.relatedTarget)) col.classList.remove("over");
  });
  col.addEventListener("drop", () => col.classList.remove("over"));
});`
    }
  },

  // ---------------------------------------------------------------- 12
  {
    id: "snake",
    title: "Ilon o'yini (Canvas)",
    emoji: "🐍",
    level: 3,
    desc: "Klassik ilon o'yini: strelkalar bilan boshqaring, olma yeng va o'sing. Canvas, o'yin sikli va massivlar bilan ishlashni o'rganasiz.",
    tasks: [
      "Ilonni koordinatalar massivi ko'rinishida saqlang: <code>[{x, y}, ...]</code>.",
      "Har qadamda boshiga yangi katak qo'shing (<code>unshift</code>), dumini olib tashlang (<code>pop</code>).",
      "Olmani yesa — dumni olib tashlamang (ilon o'sadi) va yangi olma qo'ying.",
      "Devorga yoki o'ziga tegsa — o'yin tugaydi.",
      "Ballni va eng yaxshi natijani (<code>localStorage</code>) ko'rsating."
    ],
    concepts: ["canvas", "getContext('2d')", "fillRect", "unshift / pop", "game loop", "some()"],
    starter: {
      html: `<div class="game">
  <div class="hud"><span id="score">Ball: 0</span><span id="best">Rekord: 0</span></div>
  <canvas id="c" width="320" height="320"></canvas>
  <p id="msg">Boshlash uchun istalgan strelkani bosing ⬆️⬇️⬅️➡️</p>
</div>`,
      css: `body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #052e16; font-family: system-ui; color: #dcfce7; }
.game { text-align: center; }
.hud { display: flex; justify-content: space-between; font-weight: 700; margin-bottom: 8px; }
canvas { background: #022c22; border-radius: 12px; border: 3px solid #16a34a; box-shadow: 0 0 40px rgba(34,197,94,.3);
  max-width: 92vw; }
canvas.shake { animation: shake .4s; }
@keyframes shake { 20%, 60% { transform: translateX(-8px); } 40%, 80% { transform: translateX(8px); } }
#msg { min-height: 22px; }`,
      js: `const canvas = document.querySelector("#c");
const ctx = canvas.getContext("2d");
const SIZE = 16;                  // bitta katak o'lchami
const CELLS = canvas.width / SIZE; // 20 x 20

let snake = [{ x: 10, y: 10 }];
let dir = { x: 0, y: 0 };
let food = { x: 5, y: 5 };

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#ef4444";
  ctx.fillRect(food.x * SIZE, food.y * SIZE, SIZE - 2, SIZE - 2);
  ctx.fillStyle = "#4ade80";
  snake.forEach((p) => ctx.fillRect(p.x * SIZE, p.y * SIZE, SIZE - 2, SIZE - 2));
}

function step() {
  // TODO: yangi bosh = snake[0] + dir
  // TODO: devor/o'ziga tegishni tekshiring
  // TODO: olmani yeganini tekshiring
  draw();
}

document.addEventListener("keydown", (e) => {
  // TODO: strelkalarga qarab dir ni o'zgartiring
});

setInterval(step, 120);`
    },
    solution: {
      js: `const canvas = document.querySelector("#c");
const ctx = canvas.getContext("2d");
const scoreEl = document.querySelector("#score");
const bestEl = document.querySelector("#best");
const msg = document.querySelector("#msg");
const SIZE = 16, CELLS = canvas.width / SIZE;

let snake, dir, nextDir, food, score, timer;
let best = 0;
try { best = +localStorage.getItem("snake-best") || 0; } catch (e) {}
bestEl.textContent = "Rekord: " + best;

function reset() {
  snake = [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }];
  dir = { x: 0, y: 0 }; nextDir = dir;
  score = 0; scoreEl.textContent = "Ball: 0";
  placeFood();
  draw();
}

function placeFood() {
  do {
    food = { x: Math.floor(Math.random() * CELLS), y: Math.floor(Math.random() * CELLS) };
  } while (snake.some((p) => p.x === food.x && p.y === food.y));
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  // olma — pulsatsiya qiladi
  const pulse = 2 + Math.sin(Date.now() / 120) * 2;
  ctx.fillStyle = "#ef4444";
  ctx.beginPath();
  ctx.arc(food.x * SIZE + SIZE / 2, food.y * SIZE + SIZE / 2, SIZE / 2 - 3 + pulse / 2, 0, Math.PI * 2);
  ctx.fill();
  // ilon — boshidan dumiga qarab rangi o'zgaradi
  snake.forEach((p, i) => {
    ctx.fillStyle = \`hsl(\${140 - i * 3}, 80%, \${60 - i}%)\`;
    ctx.beginPath();
    ctx.roundRect(p.x * SIZE + 1, p.y * SIZE + 1, SIZE - 2, SIZE - 2, 4);
    ctx.fill();
  });
}

function gameOver() {
  clearInterval(timer); timer = null;
  canvas.classList.remove("shake"); void canvas.offsetWidth; canvas.classList.add("shake");
  if (score > best) {
    best = score;
    try { localStorage.setItem("snake-best", best); } catch (e) {}
    bestEl.textContent = "Rekord: " + best;
  }
  msg.textContent = \`O'yin tugadi! Ball: \${score}. Qayta boshlash uchun strelkani bosing.\`;
  console.log("Game over, ball:", score);
  setTimeout(reset, 600);
}

function step() {
  dir = nextDir;
  const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };
  const hitWall = head.x < 0 || head.y < 0 || head.x >= CELLS || head.y >= CELLS;
  const hitSelf = snake.some((p) => p.x === head.x && p.y === head.y);
  if (hitWall || hitSelf) return gameOver();

  snake.unshift(head);
  if (head.x === food.x && head.y === food.y) {
    score++;
    scoreEl.textContent = "Ball: " + score;
    placeFood();
  } else {
    snake.pop();
  }
  draw();
}

const DIRS = {
  ArrowUp: { x: 0, y: -1 }, ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 }, ArrowRight: { x: 1, y: 0 }
};

document.addEventListener("keydown", (e) => {
  const d = DIRS[e.key];
  if (!d) return;
  e.preventDefault();
  if (d.x === -dir.x && d.y === -dir.y && (dir.x || dir.y)) return; // orqaga burilmaydi
  nextDir = d;
  if (!timer) { msg.textContent = ""; timer = setInterval(step, 110); }
});

reset();
// olma pulsatsiyasi to'xtab qolmasligi uchun
(function idle() { if (!timer) draw(); requestAnimationFrame(idle); })();`
    }
  },

  // ---------------------------------------------------------------- 13
  {
    id: "particles",
    title: "Zarralar animatsiyasi",
    emoji: "✨",
    level: 3,
    desc: "Canvas'da yuzlab zarralar harakatlanadi, bir-biriga yaqinlarini chiziqlar bog'laydi va sichqonchadan qochadi. Klasslar (class) va animatsiya sikli.",
    tasks: [
      "<code>class Particle</code> yarating: <code>x, y, vx, vy</code> xususiyatlari bilan.",
      "<code>update()</code> metodida zarrani suring va devordan qaytaring.",
      "<code>requestAnimationFrame</code> bilan har kadrda hammasini chizing.",
      "Yaqin zarralar orasiga masofaga qarab shaffof chiziq torting.",
      "Sichqonchaga yaqin zarralarni itaring; bosilganda yangi zarralar qo'shing."
    ],
    concepts: ["class", "constructor", "requestAnimationFrame", "Math.hypot", "resize"],
    starter: {
      html: `<canvas id="c"></canvas>
<p class="hint">Sichqonchani harakatlantiring va bosing 🖱️</p>`,
      css: `body { margin: 0; overflow: hidden; background: radial-gradient(circle at center, #1e1b4b, #020617); }
canvas { display: block; }
.hint { position: fixed; bottom: 12px; width: 100%; text-align: center; color: #a5b4fc; font-family: system-ui;
  pointer-events: none; }`,
      js: `const canvas = document.querySelector("#c");
const ctx = canvas.getContext("2d");
canvas.width = innerWidth;
canvas.height = innerHeight;

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.vx = (Math.random() - 0.5) * 1.5;
    this.vy = (Math.random() - 0.5) * 1.5;
  }
  update() {
    // TODO: x va y ni o'zgartiring, chetga yetsa yo'nalishni teskari qiling
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
    ctx.fillStyle = "#a5b4fc";
    ctx.fill();
  }
}

const particles = Array.from({ length: 80 }, () => new Particle());

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p) => { p.update(); p.draw(); });
  requestAnimationFrame(animate);
}
animate();`
    },
    solution: {
      js: `const canvas = document.querySelector("#c");
const ctx = canvas.getContext("2d");
const mouse = { x: -999, y: -999 };

function resize() { canvas.width = innerWidth; canvas.height = innerHeight; }
resize();
addEventListener("resize", resize);

class Particle {
  constructor(x, y) {
    this.x = x ?? Math.random() * canvas.width;
    this.y = y ?? Math.random() * canvas.height;
    this.vx = (Math.random() - 0.5) * 1.5;
    this.vy = (Math.random() - 0.5) * 1.5;
    this.r = 1.5 + Math.random() * 2;
    this.hue = 220 + Math.random() * 80;
  }
  update() {
    // sichqonchadan qochish
    const dx = this.x - mouse.x, dy = this.y - mouse.y;
    const dist = Math.hypot(dx, dy);
    if (dist < 100) {
      this.x += (dx / dist) * 3;
      this.y += (dy / dist) * 3;
    }
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
    if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = \`hsl(\${this.hue}, 90%, 70%)\`;
    ctx.shadowBlur = 10;
    ctx.shadowColor = ctx.fillStyle;
    ctx.fill();
    ctx.shadowBlur = 0;
  }
}

let particles = Array.from({ length: 90 }, () => new Particle());

function connect() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const a = particles[i], b = particles[j];
      const d = Math.hypot(a.x - b.x, a.y - b.y);
      if (d < 120) {
        ctx.strokeStyle = \`rgba(165, 180, 252, \${1 - d / 120})\`;
        ctx.lineWidth = 0.6;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    }
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p) => { p.update(); p.draw(); });
  connect();
  requestAnimationFrame(animate);
}
animate();

addEventListener("mousemove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });
addEventListener("mouseleave", () => { mouse.x = mouse.y = -999; });
addEventListener("click", (e) => {
  for (let i = 0; i < 6; i++) particles.push(new Particle(e.clientX, e.clientY));
  if (particles.length > 200) particles = particles.slice(-200);
  console.log("Zarralar soni:", particles.length);
});`
    }
  }
);
