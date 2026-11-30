// Darslar (3-qism): brauzer bilan ishlash.
// "demo" — misol uchun HTML/CSS: misol ishga tushirilganda kichik natija oynasi ko'rinadi.
window.LESSONS = window.LESSONS || [];

window.LESSONS.push(
  // ---------------------------------------------------------------- 9
  {
    id: "dom",
    title: "DOM: sahifani JS bilan o'zgartirish",
    emoji: "🌳",
    minutes: 10,
    project: "modal",
    intro: "Brauzer HTML'ni o'qib, undan <b>DOM</b> (Document Object Model) — elementlar daraxtini yasaydi. JavaScript shu daraxt orqali sahifadagi istalgan elementni topadi va o'zgartiradi.",
    sections: [
      {
        h: "Elementni topish: querySelector",
        html: "<p><code>document.querySelector()</code> ga CSS selektor beriladi: <code>#id</code>, <code>.klass</code> yoki teg nomi. U birinchi mos elementni qaytaradi. Hammasini olish uchun — <code>querySelectorAll()</code>.</p>",
        demo: `<h1 id="sarlavha">Salom</h1>
<p class="matn">Birinchi paragraf</p>
<p class="matn">Ikkinchi paragraf</p>`,
        code: `const sarlavha = document.querySelector("#sarlavha");
console.log(sarlavha.textContent); // Salom

const paragraflar = document.querySelectorAll(".matn");
console.log(paragraflar.length);   // 2`
      },
      {
        h: "Matn va ko'rinishni o'zgartirish",
        html: "<ul><li><code>textContent</code> — ichidagi matn</li><li><code>style.xususiyat</code> — CSS'ni to'g'ridan-to'g'ri o'zgartirish (camelCase: <code>backgroundColor</code>)</li><li><code>classList.add / remove / toggle</code> — klass qo'shish/olish. <b>Real loyihalarda asosan shu ishlatiladi</b>: ko'rinish CSS'da, JS faqat klassni almashtiradi.</li></ul>",
        demo: `<style>
  body { font-family: system-ui; padding: 10px; }
  .yashil { color: white; background: #22c55e; padding: 8px 12px; border-radius: 10px; transition: .3s; }
</style>
<h2 id="t">Oddiy sarlavha</h2>`,
        code: `const t = document.querySelector("#t");
t.textContent = "JS meni o'zgartirdi! ✨";
t.style.letterSpacing = "1px";
t.classList.add("yashil");`
      },
      {
        h: "Yangi element yaratish",
        html: "<p><code>document.createElement()</code> bilan element yasab, <code>append()</code> bilan sahifaga qo'shamiz. Ro'yxatlar shu usulda chiziladi.</p>",
        demo: `<style>body{font-family:system-ui} li{padding:4px 0}</style>
<ul id="royxat"></ul>`,
        code: `const royxat = document.querySelector("#royxat");
const mevalar = ["🍎 Olma", "🍇 Uzum", "🍑 Shaftoli"];

mevalar.forEach((meva) => {
  const li = document.createElement("li");
  li.textContent = meva;
  royxat.append(li);
});`
      },
      {
        h: "innerHTML haqida ogohlantirish",
        html: "<p><code>innerHTML</code> HTML kodni ham qabul qiladi — qulay, lekin foydalanuvchi yozgan matnni hech qachon <code>innerHTML</code> ga qo'ymang: u yerga zararli kod yozilishi mumkin (XSS hujumi). Foydalanuvchi matni uchun doim <code>textContent</code>.</p>",
        code: `// ✅ Xavfsiz
// element.textContent = foydalanuvchiMatni;

// ⚠️ Faqat o'zingiz yozgan HTML uchun
// element.innerHTML = "<b>Qalin</b> matn";
console.log("Foydalanuvchi matni → textContent");`
      }
    ],
    real: {
      title: "Bildirishnomalar soni va mahsulotlar ro'yxati",
      html: "<p>Telegram'da o'qilmagan xabarlar soni yoki do'konda savatcha belgisidagi raqam — JS shu raqamli elementni topib, <code>textContent</code> ni yangilaydi. Mahsulotlar ro'yxati esa massivdan <code>createElement</code> bilan chiziladi.</p>",
      demo: `<style>
  body { font-family: system-ui; }
  .savat { position: relative; display: inline-block; font-size: 34px; }
  .badge { position: absolute; top: -6px; right: -12px; background: #ef4444; color: #fff; font-size: 13px;
    min-width: 22px; height: 22px; border-radius: 99px; display: grid; place-items: center; font-weight: 700; }
  .card { display: inline-block; margin: 6px 6px 0 0; padding: 8px 12px; border: 1px solid #ddd; border-radius: 10px; }
</style>
<div class="savat">🛒<span class="badge" id="badge">0</span></div>
<div id="mahsulotlar"></div>`,
      code: `const mahsulotlar = [
  { nomi: "Quloqchin", narx: 250000 },
  { nomi: "Sichqoncha", narx: 120000 },
  { nomi: "Klaviatura", narx: 380000 }
];

const box = document.querySelector("#mahsulotlar");
mahsulotlar.forEach((m) => {
  const div = document.createElement("div");
  div.className = "card";
  div.textContent = \`\${m.nomi} — \${m.narx.toLocaleString("ru-RU")} so'm\`;
  box.append(div);
});

document.querySelector("#badge").textContent = mahsulotlar.length;`
    },
    exercise: {
      task: "<ol><li><code>#sarlavha</code> elementining matnini <code>JS zo'r!</code> ga o'zgartiring.</li><li>Unga <code>faol</code> klassini qo'shing (yashil bo'lib qoladi).</li><li><code>#royxat</code> ichiga matni <code>Birinchi</code> bo'lgan yangi <code>&lt;li&gt;</code> qo'shing.</li></ol>",
      html: `<h1 id="sarlavha">Salom</h1>
<ul id="royxat"></ul>`,
      css: `body { font-family: system-ui; padding: 10px; }
.faol { color: #16a34a; }`,
      starter: `const sarlavha = document.querySelector("#sarlavha");
const royxat = document.querySelector("#royxat");

// 1. matnni o'zgartiring

// 2. "faol" klassini qo'shing

// 3. yangi li qo'shing
`,
      hint: "<code>sarlavha.textContent = \"JS zo'r!\";</code>, <code>sarlavha.classList.add(\"faol\");</code>, so'ng <code>const li = document.createElement(\"li\"); li.textContent = \"Birinchi\"; royxat.append(li);</code>",
      solution: `const sarlavha = document.querySelector("#sarlavha");
const royxat = document.querySelector("#royxat");

sarlavha.textContent = "JS zo'r!";
sarlavha.classList.add("faol");

const li = document.createElement("li");
li.textContent = "Birinchi";
royxat.append(li);`,
      test: `const h = document.querySelector("#sarlavha");
assert(h && h.textContent.trim() === "JS zo'r!", "Sarlavha matni \\"JS zo'r!\\" bo'lishi kerak, hozir: \\"" + (h && h.textContent) + "\\"");
assert(h && h.classList.contains("faol"), "Sarlavhaga \\"faol\\" klassini qo'shing");
const lis = document.querySelectorAll("#royxat li");
assert(lis.length === 1, "#royxat ichida bitta li bo'lishi kerak, hozir: " + lis.length);
assert(lis[0] && lis[0].textContent.trim() === "Birinchi", "li matni \\"Birinchi\\" bo'lishi kerak");`
    }
  },

  // ---------------------------------------------------------------- 10
  {
    id: "events",
    title: "Hodisalar: click, input, submit",
    emoji: "👆",
    minutes: 10,
    project: "counter",
    intro: "Foydalanuvchi tugmani bosadi, matn yozadi, sichqonchani suradi — bularning har biri <b>hodisa</b> (event). JS hodisani \"tinglab\" turadi va u sodir bo'lganda funksiyani ishga tushiradi.",
    sections: [
      {
        h: "addEventListener",
        html: "<p><code>element.addEventListener(\"hodisa\", funksiya)</code> — \"shu element bilan shu hodisa bo'lsa, shu funksiyani ishga tushir\". Misolni ishga tushiring va tugmani bosib ko'ring 👇</p>",
        demo: `<style>
  body { font-family: system-ui; }
  button { font-size: 18px; padding: 10px 18px; border: none; border-radius: 12px; background: #7c5cff; color: #fff; cursor: pointer; }
  button:active { transform: scale(.94); }
</style>
<button id="btn">Meni bos 👋</button>
<p id="javob"></p>`,
        code: `const btn = document.querySelector("#btn");
const javob = document.querySelector("#javob");
let marta = 0;

btn.addEventListener("click", () => {
  marta++;
  javob.textContent = \`Tugma \${marta} marta bosildi\`;
  console.log("click!", marta);
});`
      },
      {
        h: "input — har bir yozilgan harfda",
        html: "<p><code>input</code> hodisasi maydonga har bir belgi yozilganda ishlaydi. Qiymat <code>.value</code> da bo'ladi.</p>",
        demo: `<style>body{font-family:system-ui} input{font-size:16px;padding:8px;border-radius:8px;border:1px solid #ccc}</style>
<input id="ism" placeholder="Ismingizni yozing...">
<h2 id="salom">Salom!</h2>`,
        code: `const input = document.querySelector("#ism");
const salom = document.querySelector("#salom");

input.addEventListener("input", () => {
  salom.textContent = \`Salom, \${input.value || "mehmon"}!\`;
});`
      },
      {
        h: "event obyekti va submit",
        html: "<p>Funksiya hodisa haqida ma'lumotli <code>event</code> (ko'pincha <code>e</code>) obyektini oladi. Forma yuborilganda (<code>submit</code>) brauzer sahifani qayta yuklamoqchi bo'ladi — <code>e.preventDefault()</code> buni to'xtatadi.</p>",
        demo: `<style>body{font-family:system-ui} input,button{font-size:15px;padding:8px;border-radius:8px;border:1px solid #ccc}</style>
<form id="forma">
  <input id="email" placeholder="Email">
  <button>Yuborish</button>
</form>
<p id="xabar"></p>`,
        code: `const forma = document.querySelector("#forma");
const email = document.querySelector("#email");
const xabar = document.querySelector("#xabar");

forma.addEventListener("submit", (e) => {
  e.preventDefault(); // sahifa qayta yuklanmasin
  if (!email.value.includes("@")) {
    xabar.textContent = "❌ Email noto'g'ri";
    return;
  }
  xabar.textContent = "✅ Yuborildi: " + email.value;
});`
      },
      {
        h: "Klaviatura: keydown",
        html: "<p><code>e.key</code> — qaysi tugma bosilgani. O'yinlar va qisqa tugmalar (masalan <kbd>Esc</kbd> bilan oynani yopish) shunday ishlaydi.</p>",
        code: `document.addEventListener("keydown", (e) => {
  console.log("Bosildi:", e.key);
});
console.log("Natija oynasini bosib, klaviaturada yozib ko'ring");`
      }
    ],
    real: {
      title: "Like tugmasi va jonli qidiruv",
      html: "<p>Instagram'dagi ❤️ — <code>click</code> hodisasi: bosilganda klass almashadi va son oshadi. Qidiruv maydoni — <code>input</code> hodisasi: har harfda ro'yxat filtrlanadi. Sinab ko'ring:</p>",
      demo: `<style>
  body { font-family: system-ui; }
  #like { font-size: 26px; border: none; background: none; cursor: pointer; transition: transform .2s; }
  #like.liked { transform: scale(1.25); }
  input { padding: 8px; border-radius: 8px; border: 1px solid #ccc; margin-top: 10px; }
  li { padding: 2px 0; }
</style>
<button id="like">🤍</button> <b id="likes">41</b> ta like
<br><input id="q" placeholder="Shahar qidirish...">
<ul id="list"></ul>`,
      code: `// ❤️ Like
const like = document.querySelector("#like");
const likesEl = document.querySelector("#likes");
let likes = 41, liked = false;

like.addEventListener("click", () => {
  liked = !liked;
  likes += liked ? 1 : -1;
  like.textContent = liked ? "❤️" : "🤍";
  like.classList.toggle("liked", liked);
  likesEl.textContent = likes;
});

// 🔎 Jonli qidiruv
const shaharlar = ["Toshkent", "Samarqand", "Buxoro", "Xiva", "Namangan", "Termiz"];
const q = document.querySelector("#q");
const list = document.querySelector("#list");

function chiz() {
  const s = q.value.toLowerCase();
  list.innerHTML = "";
  shaharlar
    .filter((sh) => sh.toLowerCase().includes(s))
    .forEach((sh) => {
      const li = document.createElement("li");
      li.textContent = sh;
      list.append(li);
    });
}
q.addEventListener("input", chiz);
chiz();`
    },
    exercise: {
      task: "<p>Like tugmasini yasang: <code>#btn</code> bosilganda <code>likes</code> 1 ga oshsin va <code>#son</code> elementida yangi son ko'rinsin.</p>",
      html: `<button id="btn">❤️ Like</button>
<span id="son">0</span>`,
      css: `body { font-family: system-ui; padding: 10px; }
button { font-size: 18px; padding: 8px 16px; border-radius: 10px; border: 1px solid #ddd; cursor: pointer; }
#son { font-size: 22px; font-weight: 700; margin-left: 8px; }`,
      starter: `const btn = document.querySelector("#btn");
const son = document.querySelector("#son");
let likes = 0;

// btn ga "click" hodisasini qo'shing
`,
      hint: "<code>btn.addEventListener(\"click\", () =&gt; { likes++; son.textContent = likes; });</code>",
      solution: `const btn = document.querySelector("#btn");
const son = document.querySelector("#son");
let likes = 0;

btn.addEventListener("click", () => {
  likes++;
  son.textContent = likes;
});`,
      test: `const b = document.querySelector("#btn");
const s = document.querySelector("#son");
const oldin = Number(s.textContent);
b.click(); b.click(); b.click();
assert(Number(s.textContent) === oldin + 3, "3 marta bosilganda son " + (oldin + 3) + " bo'lishi kerak, hozir: " + s.textContent);
assert(/addEventListener\\(\\s*["']click["']/.test(code), "addEventListener(\\"click\\", ...) dan foydalaning");`
    }
  },

  // ---------------------------------------------------------------- 11
  {
    id: "timers",
    title: "Vaqt bilan ishlash: setTimeout, setInterval",
    emoji: "⏳",
    minutes: 8,
    project: "clock",
    intro: "Ba'zan kodni <b>keyinroq</b> yoki <b>har N soniyada</b> bajarish kerak: soat, taymer, slayder, \"3 soniyadan keyin yopiladigan xabar\". Buning uchun taymerlar bor. Vaqt millisekundlarda beriladi: <code>1000</code> ms = 1 soniya.",
    sections: [
      {
        h: "setTimeout — bir marta, kechiktirib",
        html: "<p>Kod darhol emas, ko'rsatilgan vaqtdan keyin bir marta bajariladi. E'tibor bering: JS kutib turmaydi — keyingi qatorlar darhol bajariladi.</p>",
        code: `console.log("1. Buyurtma qabul qilindi");

setTimeout(() => {
  console.log("3. 2 soniyadan keyin: Kuryer yo'lga chiqdi 🚚");
}, 2000);

console.log("2. Bu qator kutmasdan darhol chiqadi");`
      },
      {
        h: "setInterval — takror-takror",
        html: "<p>Har N millisekundda qayta-qayta bajaradi. To'xtatish uchun <code>clearInterval</code> ga uning ID sini beramiz.</p>",
        demo: `<style>body{font-family:system-ui} #t{font-size:48px;font-weight:800;color:#7c5cff}</style>
<div id="t">5</div>`,
        code: `const t = document.querySelector("#t");
let qoldi = 5;

const id = setInterval(() => {
  qoldi--;
  t.textContent = qoldi;
  if (qoldi === 0) {
    clearInterval(id);
    t.textContent = "🚀 Start!";
  }
}, 1000);`
      },
      {
        h: "Joriy vaqt: Date",
        html: "<p><code>new Date()</code> hozirgi sana va vaqtni beradi. Soat yasashda <code>setInterval</code> bilan birga ishlatiladi.</p>",
        code: `const hozir = new Date();
console.log("Soat:", hozir.getHours(), "Daqiqa:", hozir.getMinutes());
console.log(hozir.toLocaleDateString("uz-UZ"));`
      }
    ],
    real: {
      title: "Toast xabarlari va SMS kod taymeri",
      html: "<p>\"Saqlandi ✅\" degan xabar 3 soniyadan keyin o'zi yo'qolishi — <code>setTimeout</code>. Bank ilovasidagi \"Kodni qayta yuborish: 0:59\" — <code>setInterval</code>:</p>",
      demo: `<style>
  body { font-family: system-ui; }
  button { padding: 8px 14px; border-radius: 10px; border: 1px solid #ccc; font-size: 15px; }
  button:disabled { opacity: .5; }
  #toast { margin-top: 10px; padding: 8px 12px; background: #22c55e; color: #fff; border-radius: 10px; display: inline-block;
    transition: opacity .4s; }
</style>
<button id="kod">SMS kod yuborish</button>
<div><span id="toast" style="opacity:0">Kod yuborildi ✅</span></div>`,
      code: `const btn = document.querySelector("#kod");
const toast = document.querySelector("#toast");

btn.addEventListener("click", () => {
  toast.style.opacity = 1;
  setTimeout(() => (toast.style.opacity = 0), 2500); // 2.5 s dan keyin yo'qoladi

  let s = 10;
  btn.disabled = true;
  const id = setInterval(() => {
    s--;
    btn.textContent = \`Qayta yuborish: 0:\${String(s).padStart(2, "0")}\`;
    if (s === 0) {
      clearInterval(id);
      btn.disabled = false;
      btn.textContent = "SMS kod yuborish";
    }
  }, 1000);
});`
    },
    exercise: {
      task: "<p><code>setTimeout</code> yordamida <b>1 soniyadan keyin</b> <code>#xabar</code> elementining matnini <code>Tayyor!</code> ga o'zgartiring.</p><p>(Tekshiruv biroz kutadi — sabr qiling 🙂)</p>",
      html: `<h2 id="xabar">Kuting...</h2>`,
      css: `body { font-family: system-ui; padding: 10px; }`,
      starter: `const xabar = document.querySelector("#xabar");

// 1000 ms dan keyin matnni o'zgartiring
`,
      hint: "<code>setTimeout(() =&gt; { xabar.textContent = \"Tayyor!\"; }, 1000);</code>",
      solution: `const xabar = document.querySelector("#xabar");

setTimeout(() => {
  xabar.textContent = "Tayyor!";
}, 1000);`,
      test: `const x = document.querySelector("#xabar");
assert(x.textContent.trim() !== "Tayyor!", "Matn darhol emas, 1 soniyadan keyin o'zgarishi kerak (setTimeout ishlating)");
await wait(1300);
assert(x.textContent.trim() === "Tayyor!", "1 soniyadan keyin matn \\"Tayyor!\\" bo'lishi kerak, hozir: \\"" + x.textContent + "\\"");`
    }
  },

  // ---------------------------------------------------------------- 12
  {
    id: "storage",
    title: "Brauzer xotirasi: localStorage",
    emoji: "💾",
    minutes: 8,
    project: "todo",
    intro: "Sahifani yangilasangiz, o'zgaruvchilar \"unutiladi\". Ma'lumotni saqlab qolish uchun brauzerning <b>localStorage</b> xotirasi bor — u sahifa yopilsa ham saqlanadi.",
    sections: [
      {
        h: "Saqlash va o'qish",
        html: "<ul><li><code>localStorage.setItem(\"kalit\", \"qiymat\")</code> — saqlash</li><li><code>localStorage.getItem(\"kalit\")</code> — o'qish (yo'q bo'lsa <code>null</code>)</li><li><code>localStorage.removeItem(\"kalit\")</code> — o'chirish</li></ul><p>⚠️ localStorage faqat <b>matn</b> saqlaydi.</p>",
        code: `localStorage.setItem("ism", "Jasur");
console.log(localStorage.getItem("ism"));   // Jasur

localStorage.setItem("yosh", 25);
console.log(typeof localStorage.getItem("yosh")); // string (!)

console.log(localStorage.getItem("yoqKalit")); // null`
      },
      {
        h: "Massiv va obyektlarni saqlash: JSON",
        html: "<p>Murakkab ma'lumotni saqlashdan oldin <code>JSON.stringify</code> bilan matnga aylantiramiz, o'qiganda <code>JSON.parse</code> bilan qaytaramiz.</p>",
        code: `const vazifalar = ["Dars", "Sport", "Kitob"];
localStorage.setItem("vazifalar", JSON.stringify(vazifalar));

const matn = localStorage.getItem("vazifalar");
console.log(matn);              // '["Dars","Sport","Kitob"]'

const qaytdi = JSON.parse(matn);
console.log(qaytdi[1]);         // Sport`
      },
      {
        h: "Xavfsiz o'qish",
        html: "<p>Birinchi kirishda ma'lumot bo'lmaydi, shuning uchun \"standart qiymat\" beriladi: <code>|| []</code>.</p>",
        code: `const saqlangan = JSON.parse(localStorage.getItem("savat")) || [];
console.log("Savatda:", saqlangan.length, "ta mahsulot");`
      }
    ],
    real: {
      title: "Tungi rejimni eslab qolish",
      html: "<p>Saytda 🌙 tungi rejimni yoqib, ertasi kuni qaytsangiz — u hali ham tungi. Chunki tanlovingiz localStorage'da saqlangan. <b>Bu ilova ham</b> progressingiz va kodingizni aynan shu usulda saqlaydi!</p>",
      demo: `<style>
  body { font-family: system-ui; transition: background .4s, color .4s; padding: 10px; }
  body.dark { background: #0f172a; color: #e2e8f0; }
  button { padding: 8px 14px; border-radius: 10px; border: 1px solid #888; background: none; color: inherit; font-size: 15px; cursor: pointer; }
</style>
<button id="toggle">🌙 Tungi rejim</button>
<p>Real saytda sahifani yangilasangiz ham tanlov saqlanib qoladi.</p>`,
      code: `const btn = document.querySelector("#toggle");

// 1. Sahifa ochilganda — saqlangan tanlovni qo'llaymiz
if (localStorage.getItem("mavzu") === "dark") {
  document.body.classList.add("dark");
}

// 2. Bosilganda — almashtiramiz va saqlaymiz
btn.addEventListener("click", () => {
  const dark = document.body.classList.toggle("dark");
  localStorage.setItem("mavzu", dark ? "dark" : "light");
  console.log("Saqlandi:", localStorage.getItem("mavzu"));
});`
    },
    exercise: {
      task: "<ol><li>localStorage'ga <code>\"mavzu\"</code> kaliti bilan <code>\"dark\"</code> qiymatini saqlang.</li><li><code>sevimlilar</code> massivini (<code>[\"JS\", \"CSS\"]</code>) <code>\"sevimlilar\"</code> kaliti bilan JSON ko'rinishida saqlang.</li><li><code>saqlangan</code> o'zgaruvchisiga <code>\"mavzu\"</code> qiymatini localStorage'dan o'qib yozing.</li></ol>",
      starter: `const sevimlilar = ["JS", "CSS"];

// 1. "mavzu" ni saqlang

// 2. sevimlilar ni JSON qilib saqlang

// 3. saqlangan ni o'qing

// Tayyor bo'lgach, keyingi qatordagi // ni olib tashlang:
// console.log(saqlangan);`,
      hint: "<code>localStorage.setItem(\"mavzu\", \"dark\");</code>, <code>localStorage.setItem(\"sevimlilar\", JSON.stringify(sevimlilar));</code>, <code>const saqlangan = localStorage.getItem(\"mavzu\");</code>",
      solution: `const sevimlilar = ["JS", "CSS"];

localStorage.setItem("mavzu", "dark");
localStorage.setItem("sevimlilar", JSON.stringify(sevimlilar));
const saqlangan = localStorage.getItem("mavzu");

console.log(saqlangan);`,
      test: `assert(localStorage.getItem("mavzu") === "dark", "localStorage'da \\"mavzu\\" = \\"dark\\" topilmadi");
let arr = null;
try { arr = JSON.parse(localStorage.getItem("sevimlilar")); } catch (e) {}
assert(Array.isArray(arr) && arr.join() === "JS,CSS", "\\"sevimlilar\\" JSON.stringify bilan massiv ko'rinishida saqlanishi kerak");
assert(saqlangan === "dark", "saqlangan o'zgaruvchisi localStorage.getItem(\\"mavzu\\") dan olinishi kerak");
assert(/getItem\\(\\s*["']mavzu["']\\s*\\)/.test(code), "saqlangan ni getItem bilan o'qing");`
    }
  }
);
