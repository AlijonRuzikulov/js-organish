// "Xatoni top" mashqlari: kodda bitta (ba'zan ikkita) xato bor — uni topib tuzatish kerak.
// Tuzilishi darslarga o'xshaydi (exercise + test), faqat o'qish qismi yo'q.
window.BUGS = window.BUGS || [];

window.BUGS.push(
  {
    id: "typo", title: "Salomlashish chiqmayapti", emoji: "🔤", level: 1, minutes: 2,
    intro: "Kod konsolga <code>Salom, Ali</code> deb yozishi kerak edi, lekin uning o'rniga <b>qizil xato</b> chiqyapti. Xato xabarini diqqat bilan o'qing — u ko'pincha javobni o'zi aytadi!",
    exercise: {
      task: "<p>Kutilgan natija: konsolda <code>Salom, Ali</code>.</p>",
      starter: `const ism = "Ali";
consol.log("Salom, " + ism);`,
      hint: "Xato xabarida qaysi so'z \"not defined\" deyilyapti? Uni to'g'ri yozing: <code>console</code>.",
      solution: `const ism = "Ali";
console.log("Salom, " + ism);`,
      test: `assert(logs.includes("Salom, Ali"), "Konsolda \\"Salom, Ali\\" chiqmadi");`
    }
  },
  {
    id: "assign", title: "Har doim \"18 yosh\" deyapti", emoji: "🟰", level: 1, minutes: 3,
    intro: "<code>tekshir</code> funksiyasi yosh aynan 18 bo'lsagina <code>\"Aynan 18 yosh\"</code> deyishi kerak. Lekin u <b>har qanday</b> yoshga shunday javob beryapti. Shartda nima noto'g'ri?",
    exercise: {
      task: "<p><code>tekshir(25)</code> → <code>\"18 emas\"</code>, <code>tekshir(18)</code> → <code>\"Aynan 18 yosh\"</code> bo'lishi kerak.</p>",
      starter: `function tekshir(yosh) {
  if (yosh = 18) {
    return "Aynan 18 yosh";
  }
  return "18 emas";
}

console.log(tekshir(25)); // "18 emas" chiqishi kerak`,
      hint: "Bitta <code>=</code> — qiymat <b>tayinlash</b>, uchta <code>===</code> — <b>taqqoslash</b>.",
      solution: `function tekshir(yosh) {
  if (yosh === 18) {
    return "Aynan 18 yosh";
  }
  return "18 emas";
}

console.log(tekshir(25));`,
      test: `assert(tekshir(25) === "18 emas", "tekshir(25) \\"18 emas\\" qaytarishi kerak, hozir: " + JSON.stringify(tekshir(25)));
assert(tekshir(18) === "Aynan 18 yosh", "tekshir(18) \\"Aynan 18 yosh\\" qaytarishi kerak");
assert(tekshir(7) === "18 emas", "tekshir(7) \\"18 emas\\" qaytarishi kerak");`
    }
  },
  {
    id: "concat", title: "Jami summa juda katta chiqdi", emoji: "💸", level: 1, minutes: 3,
    intro: "Savatcha jami summasi <code>65000</code> bo'lishi kerak edi, lekin ekranda <code>5000015000</code> chiqyapti! 😱 Formadan kelgan qiymatlar doim <b>matn</b> bo'lishini eslang.",
    exercise: {
      task: "<p><code>jami</code> son bo'lsin va <code>65000</code> ga teng bo'lsin.</p>",
      starter: `// Formadan kelgan qiymatlar doim matn bo'ladi
const narx = "25000";
const soni = "2";
const yetkazish = "15000";

const jami = narx * soni + yetkazish;
console.log("Jami:", jami); // 65000 bo'lishi kerak`,
      hint: "<code>*</code> matnni avtomatik songa aylantiradi, <code>+</code> esa yo'q — matnlarni yopishtiradi. <code>Number(yetkazish)</code> ishlating.",
      solution: `const narx = "25000";
const soni = "2";
const yetkazish = "15000";

const jami = Number(narx) * Number(soni) + Number(yetkazish);
console.log("Jami:", jami);`,
      test: `assert(jami === 65000, "jami 65000 (son) bo'lishi kerak, hozir: " + JSON.stringify(jami));`
    }
  },
  {
    id: "no-return", title: "Funksiya undefined qaytaryapti", emoji: "🕳️", level: 1, minutes: 2,
    intro: "<code>kvadrat(4)</code> <code>16</code> qaytarishi kerak, lekin konsolda <code>undefined</code> chiqyapti. Funksiya hisoblayapti-ku... yoki yo'qmi?",
    exercise: {
      task: "<p><code>kvadrat(4)</code> → <code>16</code>, <code>kvadrat(5)</code> → <code>25</code>.</p>",
      starter: `function kvadrat(son) {
  son * son;
}

console.log(kvadrat(4)); // 16 bo'lishi kerak`,
      hint: "Hisoblangan natijani funksiyadan <b>qaytarish</b> kerak: <code>return</code>.",
      solution: `function kvadrat(son) {
  return son * son;
}

console.log(kvadrat(4));`,
      test: `assert(kvadrat(4) === 16, "kvadrat(4) 16 qaytarishi kerak, hozir: " + kvadrat(4));
assert(kvadrat(5) === 25, "kvadrat(5) 25 qaytarishi kerak");`
    }
  },
  {
    id: "const", title: "Like bosib bo'lmayapti", emoji: "🔒", level: 1, minutes: 2,
    intro: "Like soni 1 ga oshishi kerak, lekin kod <b>TypeError</b> beryapti. Xato xabarida \"constant\" so'ziga e'tibor bering.",
    exercise: {
      task: "<p><code>likes</code> oxirida <code>11</code> bo'lsin.</p>",
      starter: `const likes = 10;
likes = likes + 1;
console.log(likes); // 11`,
      hint: "Qiymati o'zgaradigan o'zgaruvchi <code>const</code> emas, <code>let</code> bilan yaratiladi.",
      solution: `let likes = 10;
likes = likes + 1;
console.log(likes);`,
      test: `assert(likes === 11, "likes 11 bo'lishi kerak, hozir: " + likes);`
    }
  },
  {
    id: "off-by-one", title: "O'rtacha ball NaN chiqyapti", emoji: "📏", level: 2, minutes: 4,
    intro: "Uchta ballning o'rtachasi chiqishi kerak, lekin natija <code>NaN</code> (\"son emas\"). Sikl massiv chegarasidan chiqib ketmayaptimi? <code>ballar[3]</code> nimaga teng?",
    exercise: {
      task: "<p><code>jami</code> <code>245</code> bo'lsin, o'rtacha esa <code>81.66...</code></p>",
      starter: `const ballar = [80, 95, 70];
let jami = 0;

for (let i = 0; i <= ballar.length; i++) {
  jami += ballar[i];
}

console.log("Jami:", jami);
console.log("O'rtacha:", jami / ballar.length);`,
      hint: "Indekslar 0, 1, 2. <code>ballar.length</code> esa 3. Shart <code>i &lt;= 3</code> bo'lsa, oxirida <code>ballar[3]</code> — <code>undefined</code> qo'shiladi. <code>&lt;=</code> ni <code>&lt;</code> ga almashtiring.",
      solution: `const ballar = [80, 95, 70];
let jami = 0;

for (let i = 0; i < ballar.length; i++) {
  jami += ballar[i];
}

console.log("Jami:", jami);
console.log("O'rtacha:", jami / ballar.length);`,
      test: `assert(jami === 245, "jami 245 bo'lishi kerak, hozir: " + jami);`
    }
  },
  {
    id: "selector", title: "Tugma ishlamayapti (null)", emoji: "🎯", level: 2, minutes: 3,
    intro: "Tugma bosilganda \"Bosildi! ✅\" yozuvi chiqishi kerak. Lekin sahifa ochilishi bilan konsolda <code>Cannot read properties of null</code> xatosi chiqyapti — ya'ni element <b>topilmagan</b>.",
    exercise: {
      task: "<p>Tugma bosilganda <code>#javob</code> ichida <code>Bosildi! ✅</code> yozilsin.</p>",
      html: `<button id="btn">Bos meni</button>
<p id="javob"></p>`,
      css: `body { font-family: system-ui; padding: 10px; }
button { padding: 8px 14px; border-radius: 10px; border: 1px solid #ccc; font-size: 15px; }`,
      starter: `const btn = document.querySelector("btn");
const javob = document.querySelector("#javob");

btn.addEventListener("click", () => {
  javob.textContent = "Bosildi! ✅";
});`,
      hint: "id bo'yicha qidirishda selektor oldiga <code>#</code> qo'yiladi: <code>\"#btn\"</code>.",
      solution: `const btn = document.querySelector("#btn");
const javob = document.querySelector("#javob");

btn.addEventListener("click", () => {
  javob.textContent = "Bosildi! ✅";
});`,
      test: `q("#btn").click(); await wait(30);
assert(q("#javob").textContent === "Bosildi! ✅", "Tugma bosilganda #javob da \\"Bosildi! ✅\\" chiqishi kerak");`
    }
  },
  {
    id: "call-now", title: "Yozuv bosilmasdan chiqib qolyapti", emoji: "⚡", level: 2, minutes: 3,
    intro: "\"Salom! 👋\" yozuvi tugma <b>bosilgandan keyin</b> chiqishi kerak. Lekin u sahifa ochilishi bilanoq chiqib turibdi, tugma esa hech narsa qilmayapti. Qavslarga e'tibor bering!",
    exercise: {
      task: "<p>Boshida <code>#javob</code> bo'sh bo'lsin, tugma bosilgandagina <code>Salom! 👋</code> chiqsin.</p>",
      html: `<button id="btn">Salom de</button>
<p id="javob"></p>`,
      css: `body { font-family: system-ui; padding: 10px; }
button { padding: 8px 14px; border-radius: 10px; border: 1px solid #ccc; font-size: 15px; }`,
      starter: `const btn = document.querySelector("#btn");
const javob = document.querySelector("#javob");

function salomDe() {
  javob.textContent = "Salom! 👋";
}

btn.addEventListener("click", salomDe());`,
      hint: "<code>salomDe()</code> — funksiyani <b>hozir</b> chaqiradi. addEventListener'ga funksiyaning o'zi kerak: <code>salomDe</code> (qavssiz).",
      solution: `const btn = document.querySelector("#btn");
const javob = document.querySelector("#javob");

function salomDe() {
  javob.textContent = "Salom! 👋";
}

btn.addEventListener("click", salomDe);`,
      test: `assert(q("#javob").textContent === "", "Boshida #javob bo'sh bo'lishi kerak — funksiya darhol chaqirilyapti");
q("#btn").click(); await wait(30);
assert(q("#javob").textContent === "Salom! 👋", "Tugma bosilganda \\"Salom! 👋\\" chiqishi kerak");`
    }
  },
  {
    id: "foreach-map", title: "Chegirmali narxlar undefined", emoji: "🔁", level: 2, minutes: 3,
    intro: "Har bir narxdan 10% chegirma qilingan <b>yangi massiv</b> kerak edi, lekin konsolda <code>undefined</code> chiqyapti. Ishlatilgan metod natija qaytaradimi?",
    exercise: {
      task: "<p><code>chegirmali</code> → <code>[900, 1800, 2700]</code></p>",
      starter: `const narxlar = [1000, 2000, 3000];

const chegirmali = narxlar.forEach((n) => n * 0.9);

console.log(chegirmali); // [900, 1800, 2700] bo'lishi kerak`,
      hint: "<code>forEach</code> hech narsa qaytarmaydi. Har bir elementdan yangi massiv yasash uchun — <code>map</code>.",
      solution: `const narxlar = [1000, 2000, 3000];

const chegirmali = narxlar.map((n) => n * 0.9);

console.log(chegirmali);`,
      test: `assert(Array.isArray(chegirmali), "chegirmali massiv bo'lishi kerak, hozir: " + chegirmali);
assert(JSON.stringify(chegirmali) === "[900,1800,2700]", "chegirmali [900, 1800, 2700] bo'lishi kerak, hozir: " + JSON.stringify(chegirmali));`
    }
  },
  {
    id: "timer", title: "Sekundomer 1 da to'xtab qoldi", emoji: "⏲️", level: 2, minutes: 3,
    intro: "Raqam har soniyada 1 ga oshib borishi kerak. Lekin u faqat bir marta — 1 gacha oshdi va to'xtadi. Qaysi taymer <b>takrorlanadi</b>?",
    exercise: {
      task: "<p><code>#vaqt</code> har soniyada oshib borsin (Tekshiruv 2 soniya kutadi).</p>",
      html: `<h2 id="vaqt">0</h2>`,
      css: `body { font-family: system-ui; padding: 10px; }
#vaqt { font-size: 44px; color: #7c5cff; }`,
      starter: `const vaqt = document.querySelector("#vaqt");
let soniya = 0;

// Har soniyada 1 ga oshishi kerak
setTimeout(() => {
  soniya++;
  vaqt.textContent = soniya;
}, 1000);`,
      hint: "<code>setTimeout</code> — bir marta, <code>setInterval</code> — takror-takror.",
      solution: `const vaqt = document.querySelector("#vaqt");
let soniya = 0;

setInterval(() => {
  soniya++;
  vaqt.textContent = soniya;
}, 1000);`,
      test: `await wait(2300);
const n = Number(q("#vaqt").textContent);
assert(n >= 2, "2 soniyadan keyin kamida 2 bo'lishi kerak, hozir: " + n);`
    }
  },
  {
    id: "react-onclick", title: "React: \"Too many re-renders\"", emoji: "🌀", level: 3, minutes: 3, react: true,
    intro: "Hisoblagich ochilishi bilan React <b>\"Too many re-renders\"</b> xatosini beryapti va hech narsa ko'rinmayapti. <code>onClick</code> ga nima berilganiga qarang.",
    exercise: {
      task: "<p>Boshida <code>0</code>, tugma bosilganda <code>1</code> bo'lsin.</p>",
      css: `body { font-family: system-ui; padding: 10px; }
button { font-size: 16px; padding: 6px 14px; border-radius: 8px; border: 1px solid #ccc; }`,
      starter: `const { useState } = React;

function App() {
  const [son, setSon] = useState(0);

  return (
    <div>
      <h2>{son}</h2>
      <button id="btn" onClick={setSon(son + 1)}>+1</button>
    </div>
  );
}`,
      hint: "<code>onClick={setSon(son + 1)}</code> — har chizishda state'ni darhol o'zgartiradi, bu yana chizishga olib keladi... Funksiya bering: <code>onClick={() =&gt; setSon(son + 1)}</code>.",
      solution: `const { useState } = React;

function App() {
  const [son, setSon] = useState(0);

  return (
    <div>
      <h2>{son}</h2>
      <button id="btn" onClick={() => setSon(son + 1)}>+1</button>
    </div>
  );
}`,
      test: `await wait(100);
const h = q("#root h2");
assert(h && h.textContent === "0", "Boshida h2 da 0 ko'rinishi kerak");
q("#btn").click(); await wait(60);
assert(q("#root h2").textContent === "1", "Bosilgandan keyin 1 bo'lishi kerak");`
    }
  },
  {
    id: "react-mutate", title: "React: ro'yxat yangilanmayapti", emoji: "🧊", level: 3, minutes: 4, react: true,
    intro: "Tugma bosilganda ro'yxatga \"Uzum\" qo'shilishi kerak. Konsolda tekshirsangiz, massivga qo'shilyapti — lekin <b>ekran o'zgarmayapti</b>. React state'ni qanday yangilashni kutadi?",
    exercise: {
      task: "<p>Har bosishda ro'yxatga yangi <code>li</code> qo'shilsin.</p>",
      css: `body { font-family: system-ui; padding: 10px; }
button { font-size: 15px; padding: 6px 12px; border-radius: 8px; border: 1px solid #ccc; }`,
      starter: `const { useState } = React;

function App() {
  const [mevalar, setMevalar] = useState(["Olma"]);

  function qosh() {
    mevalar.push("Uzum");
    setMevalar(mevalar);
  }

  return (
    <div>
      <button id="btn" onClick={qosh}>Uzum qo'shish</button>
      <ul>
        {mevalar.map((m, i) => <li key={i}>{m}</li>)}
      </ul>
    </div>
  );
}`,
      hint: "<code>push</code> eski massivni o'zgartiradi — React uni \"o'sha massiv\" deb o'ylaydi va qayta chizmaydi. Yangi massiv bering: <code>setMevalar([...mevalar, \"Uzum\"])</code>.",
      solution: `const { useState } = React;

function App() {
  const [mevalar, setMevalar] = useState(["Olma"]);

  function qosh() {
    setMevalar([...mevalar, "Uzum"]);
  }

  return (
    <div>
      <button id="btn" onClick={qosh}>Uzum qo'shish</button>
      <ul>
        {mevalar.map((m, i) => <li key={i}>{m}</li>)}
      </ul>
    </div>
  );
}`,
      test: `await wait(100);
assert(qa("#root li").length === 1, "Boshida 1 ta li bo'lishi kerak");
q("#btn").click(); await wait(60);
assert(qa("#root li").length === 2, "Bir bosishdan keyin 2 ta li bo'lishi kerak, hozir: " + qa("#root li").length);
q("#btn").click(); await wait(60);
assert(qa("#root li").length === 3, "Ikki bosishdan keyin 3 ta li bo'lishi kerak");`
    }
  },
  {
    id: "react-input", title: "React: input'ga yozib bo'lmayapti", emoji: "⌨️", level: 3, minutes: 3, react: true,
    intro: "Input'ga harf yozsangiz — hech narsa paydo bo'lmayapti! Konsolda React ham ogohlantirish beryapti. Controlled input uchun nimalar kerak edi?",
    exercise: {
      task: "<p>Input'ga yozilgan ism <code>&lt;h2&gt;</code> da ko'rinsin: <code>Salom, Ali!</code></p>",
      css: `body { font-family: system-ui; padding: 10px; }
input { font-size: 16px; padding: 8px; border-radius: 8px; border: 1px solid #ccc; }`,
      starter: `const { useState } = React;

function App() {
  const [ism, setIsm] = useState("");

  return (
    <div>
      <input id="ism" value={ism} placeholder="Ismingiz..." />
      <h2>Salom, {ism}!</h2>
    </div>
  );
}`,
      hint: "<code>value</code> bor, lekin state'ni yangilaydigan <code>onChange</code> yo'q: <code>onChange={(e) =&gt; setIsm(e.target.value)}</code>.",
      solution: `const { useState } = React;

function App() {
  const [ism, setIsm] = useState("");

  return (
    <div>
      <input id="ism" value={ism} onChange={(e) => setIsm(e.target.value)} placeholder="Ismingiz..." />
      <h2>Salom, {ism}!</h2>
    </div>
  );
}`,
      test: `await wait(100);
typeInto(q("#ism"), "Ali"); await wait(60);
assert(q("#root h2").textContent === "Salom, Ali!", "\\"Ali\\" yozilganda h2: \\"Salom, Ali!\\" bo'lishi kerak, hozir: \\"" + q("#root h2").textContent + "\\"");`
    }
  }
);
