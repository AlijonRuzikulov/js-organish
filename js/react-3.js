// React darslari (3-qism)
window.REACT_LESSONS = window.REACT_LESSONS || [];

window.REACT_LESSONS.push(
  // ---------------------------------------------------------------- R7
  {
    id: "effect",
    title: "useEffect: taymer, sarlavha, server",
    emoji: "⏱️",
    minutes: 11,
    project: "clock",
    intro: "Komponentning asosiy vazifasi — ekranni chizish. Lekin ba'zan \"tashqi\" ishlar ham kerak: taymer ishga tushirish, serverdan ma'lumot olish, sahifa sarlavhasini o'zgartirish. Bular <b>side effect</b> deyiladi va <code>useEffect</code> ichida yoziladi.",
    sections: [
      {
        h: "useEffect tuzilishi",
        html: "<p><code>useEffect(funksiya, [bog'liqliklar])</code>. Ikkinchi qism — <b>qachon</b> ishlashini aytadi:</p><ul><li><code>[]</code> — faqat bir marta, komponent paydo bo'lganda</li><li><code>[son]</code> — har safar <code>son</code> o'zgarganda</li><li>umuman yozilmasa — har bir chizishda (kamdan-kam kerak)</li></ul>",
        code: `const { useState, useEffect } = React;

function App() {
  const [son, setSon] = useState(0);

  useEffect(() => {
    console.log("Komponent paydo bo'ldi (faqat 1 marta)");
  }, []);

  useEffect(() => {
    console.log("son o'zgardi:", son);
  }, [son]);

  return <button onClick={() => setSon(son + 1)}>Bosildi: {son}</button>;
}`
      },
      {
        h: "Tozalash (cleanup)",
        html: "<p>Agar effekt taymer yoki obuna ochsa, uni <b>yopish</b> kerak — aks holda komponent yo'qolgandan keyin ham ishlab, xotirani band qiladi. Buning uchun effektdan <b>funksiya qaytariladi</b>.</p>",
        code: `const { useState, useEffect } = React;

function Soat() {
  const [vaqt, setVaqt] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setVaqt(new Date()), 1000);
    return () => clearInterval(id); // 🧹 tozalash
  }, []);

  return <h1>🕐 {vaqt.toLocaleTimeString("uz-UZ")}</h1>;
}

function App() {
  const [korinadi, setKorinadi] = useState(true);
  return (
    <div>
      <button onClick={() => setKorinadi(!korinadi)}>Soatni {korinadi ? "yashirish" : "ko'rsatish"}</button>
      {korinadi && <Soat />}
    </div>
  );
}`
      },
      {
        h: "Sahifa sarlavhasini o'zgartirish",
        html: "<p>Telegram veb-versiyasida o'qilmagan xabarlar soni brauzer tab'ida ko'rinadi: <code>(3) Telegram</code>. Bu <code>document.title</code> ni effekt ichida o'zgartirish orqali qilinadi.</p>",
        code: `const { useState, useEffect } = React;

function App() {
  const [xabarlar, setXabarlar] = useState(0);

  useEffect(() => {
    document.title = xabarlar > 0 ? "(" + xabarlar + ") Chat" : "Chat";
    console.log("Sarlavha:", document.title);
  }, [xabarlar]);

  return <button onClick={() => setXabarlar(xabarlar + 1)}>Yangi xabar keldi 📩</button>;
}`
      }
    ],
    real: {
      title: "Serverdan mahsulotlarni yuklash",
      html: "<p>Real ilovalarda sahifa ochilganda ma'lumot serverdan <code>fetch</code> bilan olinadi. Bu — eng klassik <code>useEffect</code>. Bu yerda server javobini <code>setTimeout</code> bilan taqlid qilamiz; real kodda <code>serverdanOl</code> o'rnida <code>fetch(\"/api/products\").then(r =&gt; r.json())</code> bo'ladi:</p>",
      code: `const { useState, useEffect } = React;

// Server o'rniga: 1 soniyadan keyin ma'lumot qaytaradi
function serverdanOl() {
  return new Promise((resolve) =>
    setTimeout(() => resolve([
      { id: 1, nomi: "Noutbuk", narx: 8500000 },
      { id: 2, nomi: "Planshet", narx: 3900000 },
      { id: 3, nomi: "Smart soat", narx: 1200000 }
    ]), 1000)
  );
}

function App() {
  const [mahsulotlar, setMahsulotlar] = useState([]);
  const [yuklanmoqda, setYuklanmoqda] = useState(true);

  useEffect(() => {
    serverdanOl().then((data) => {
      setMahsulotlar(data);
      setYuklanmoqda(false);
    });
  }, []);

  if (yuklanmoqda) return <p style={{ fontFamily: "system-ui" }}>⏳ Yuklanmoqda...</p>;

  return (
    <ul style={{ fontFamily: "system-ui" }}>
      {mahsulotlar.map((m) => (
        <li key={m.id}>{m.nomi} — {m.narx.toLocaleString("ru-RU")} so'm</li>
      ))}
    </ul>
  );
}`
    },
    exercise: {
      task: "<p>Sekundomer yasang:</p><ol><li><code>soniya</code> state'i (boshida <code>0</code>).</li><li><code>useEffect</code> ichida <code>setInterval</code> bilan har 1000 ms da <code>soniya</code> 1 ga oshsin.</li><li>Tozalash funksiyasida <code>clearInterval</code> qiling.</li><li><code>&lt;h2 id=\"vaqt\"&gt;</code> ichida <code>soniya</code> ko'rinsin.</li></ol><p>(Tekshiruv 2 soniya kutadi)</p>",
      css: `body { font-family: system-ui; padding: 10px; }
#vaqt { font-size: 48px; color: #7c5cff; }`,
      starter: `const { useState, useEffect } = React;

function App() {
  const [soniya, setSoniya] = useState(0);

  // useEffect bilan taymer

  return <h2 id="vaqt">{soniya}</h2>;
}`,
      hint: "<code>useEffect(() =&gt; { const id = setInterval(() =&gt; setSoniya((s) =&gt; s + 1), 1000); return () =&gt; clearInterval(id); }, []);</code>",
      solution: `const { useState, useEffect } = React;

function App() {
  const [soniya, setSoniya] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setSoniya((s) => s + 1);
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return <h2 id="vaqt">{soniya}</h2>;
}`,
      test: `await wait(80);
const v = q("#vaqt");
assert(v, "h2#vaqt topilmadi");
assert(v.textContent.trim() === "0", "Boshida 0 bo'lishi kerak");
await wait(2200);
const n = Number(v.textContent);
assert(n >= 2 && n <= 3, "2 soniyadan keyin 2 bo'lishi kerak, hozir: " + v.textContent + " (useEffect ga [] berdingizmi?)");
assert(/useEffect/.test(code), "useEffect dan foydalaning");
assert(/clearInterval/.test(code), "Tozalash funksiyasida clearInterval qiling");`
    }
  },

  // ---------------------------------------------------------------- R8
  {
    id: "todo-app",
    title: "Mini loyiha: React'da Todo",
    emoji: "✅",
    minutes: 14,
    project: "todo",
    intro: "Endi hamma bilimlarni birlashtiramiz: state, forma, ro'yxat, shartli ko'rsatish. Oddiy JS'dagi <b>Todo</b> loyihasini React'da qanchalik qisqa yozish mumkinligini ko'rasiz.",
    sections: [
      {
        h: "Muhim qoida: state'ni to'g'ridan-to'g'ri o'zgartirmang",
        html: "<p>React state'dagi massiv yoki obyektni <b>o'zgartirmaydi</b> — har doim <b>yangisini</b> yaratadi. Aks holda React o'zgarishni sezmaydi.</p><ul><li>Qo'shish: <code>[...eski, yangi]</code> (spread) — <code>push</code> emas</li><li>O'chirish: <code>eski.filter(...)</code></li><li>O'zgartirish: <code>eski.map(...)</code></li></ul>",
        code: `const eski = ["Dars", "Sport"];

const qoshildi = [...eski, "Kitob"];           // qo'shish
const ochirildi = eski.filter((t) => t !== "Sport"); // o'chirish
const ozgardi = eski.map((t) => (t === "Dars" ? "Dars ✅" : t)); // o'zgartirish

console.log(eski);      // eski massiv o'zgarmadi!
console.log(qoshildi);
console.log(ochirildi);
console.log(ozgardi);`
      },
      {
        h: "To'liq Todo ilova",
        html: "<p>O'qing va ishga tushiring: qo'shish, bajarildi deb belgilash, o'chirish va statistika. Har bir qism avvalgi darslarda o'rgangan narsangiz.</p>",
        code: `const { useState } = React;

function App() {
  const [todos, setTodos] = useState([
    { id: 1, matn: "React o'rganish", bajarildi: false }
  ]);
  const [matn, setMatn] = useState("");

  function qosh(e) {
    e.preventDefault();
    if (!matn.trim()) return;
    setTodos([...todos, { id: Date.now(), matn: matn.trim(), bajarildi: false }]);
    setMatn("");
  }

  function almashtir(id) {
    setTodos(todos.map((t) => (t.id === id ? { ...t, bajarildi: !t.bajarildi } : t)));
  }

  function ochir(id) {
    setTodos(todos.filter((t) => t.id !== id));
  }

  const qoldi = todos.filter((t) => !t.bajarildi).length;

  return (
    <div style={{ fontFamily: "system-ui", maxWidth: 320 }}>
      <form onSubmit={qosh}>
        <input value={matn} onChange={(e) => setMatn(e.target.value)} placeholder="Yangi vazifa..." />
        <button>Qo'shish</button>
      </form>
      <ul style={{ paddingLeft: 18 }}>
        {todos.map((t) => (
          <li key={t.id}>
            <span onClick={() => almashtir(t.id)}
              style={{ cursor: "pointer", textDecoration: t.bajarildi ? "line-through" : "none" }}>
              {t.matn}
            </span>{" "}
            <button onClick={() => ochir(t.id)}>🗑</button>
          </li>
        ))}
      </ul>
      <p>{todos.length === 0 ? "Vazifa yo'q 🎉" : qoldi + " ta vazifa qoldi"}</p>
    </div>
  );
}`
      }
    ],
    real: {
      title: "Komponentlarga bo'lish",
      html: "<p>Real loyihada hammasi bitta <code>App</code> da turmaydi. Ilova kichik komponentlarga bo'linadi: <code>TodoForm</code>, <code>TodoItem</code>. State esa ularning umumiy \"otasi\"da turadi va funksiyalar <b>props</b> orqali uzatiladi — bu React'ning eng muhim g'oyalaridan biri:</p>",
      code: `const { useState } = React;

function TodoItem({ todo, onToggle }) {
  return (
    <li onClick={() => onToggle(todo.id)} style={{ cursor: "pointer" }}>
      {todo.bajarildi ? "✅" : "⬜"} {todo.matn}
    </li>
  );
}

function App() {
  const [todos, setTodos] = useState([
    { id: 1, matn: "Komponentlarga bo'lish", bajarildi: true },
    { id: 2, matn: "Props orqali funksiya uzatish", bajarildi: false }
  ]);

  const toggle = (id) =>
    setTodos(todos.map((t) => (t.id === id ? { ...t, bajarildi: !t.bajarildi } : t)));

  return (
    <ul style={{ fontFamily: "system-ui", listStyle: "none", padding: 0 }}>
      {todos.map((t) => <TodoItem key={t.id} todo={t} onToggle={toggle} />)}
    </ul>
  );
}`
    },
    exercise: {
      task: "<p>Vazifa qo'shishni yozing:</p><ol><li><code>todos</code> (massiv, boshida <code>[]</code>) va <code>matn</code> (boshida <code>\"\"</code>) state'lari.</li><li><code>&lt;input id=\"input\"&gt;</code> — <code>matn</code> bilan bog'langan.</li><li><code>&lt;form id=\"forma\"&gt;</code> yuborilganda <code>matn</code> ro'yxatga qo'shilsin (<code>[...todos, matn]</code>) va input tozalansin.</li><li><code>&lt;ul id=\"royxat\"&gt;</code> ichida har bir vazifa <code>&lt;li&gt;</code> bo'lsin.</li></ol>",
      css: `body { font-family: system-ui; padding: 10px; }
input, button { font-size: 15px; padding: 6px 10px; border-radius: 8px; border: 1px solid #ccc; }`,
      starter: `const { useState } = React;

function App() {
  // todos va matn state'lari

  function qosh(e) {
    e.preventDefault();
    // yangi vazifani qo'shing va inputni tozalang
  }

  return (
    <div>
      <form id="forma" onSubmit={qosh}>
        <input id="input" placeholder="Vazifa..." />
        <button>Qo'shish</button>
      </form>
      <ul id="royxat">
        {/* todos.map(...) */}
      </ul>
    </div>
  );
}`,
      hint: "<code>const [todos, setTodos] = useState([]);</code> va <code>const [matn, setMatn] = useState(\"\");</code>. Qo'shishda: <code>setTodos([...todos, matn]); setMatn(\"\");</code>. Ro'yxat: <code>{todos.map((t, i) =&gt; &lt;li key={i}&gt;{t}&lt;/li&gt;)}</code>",
      solution: `const { useState } = React;

function App() {
  const [todos, setTodos] = useState([]);
  const [matn, setMatn] = useState("");

  function qosh(e) {
    e.preventDefault();
    if (!matn.trim()) return;
    setTodos([...todos, matn.trim()]);
    setMatn("");
  }

  return (
    <div>
      <form id="forma" onSubmit={qosh}>
        <input id="input" value={matn} onChange={(e) => setMatn(e.target.value)} placeholder="Vazifa..." />
        <button>Qo'shish</button>
      </form>
      <ul id="royxat">
        {todos.map((t, i) => (
          <li key={i}>{t}</li>
        ))}
      </ul>
    </div>
  );
}`,
      test: `await wait(80);
const inp = q("#input"), forma = q("#forma");
assert(inp && forma, "#input va #forma topilmadi");
typeInto(inp, "Dars qilish"); await wait(40);
forma.requestSubmit(); await wait(80);
let li = qa("#royxat li");
assert(li.length === 1, "Birinchi vazifa qo'shilgandan keyin 1 ta li bo'lishi kerak, hozir: " + li.length);
assert(li[0] && li[0].textContent.includes("Dars qilish"), "li matni yozilgan vazifa bo'lishi kerak");
assert(q("#input").value === "", "Qo'shilgandan keyin input tozalanishi kerak (setMatn(\\"\\"))");
typeInto(q("#input"), "Sport"); await wait(40);
forma.requestSubmit(); await wait(80);
li = qa("#royxat li");
assert(li.length === 2, "Ikkinchi vazifadan keyin 2 ta li bo'lishi kerak, hozir: " + li.length);`
    }
  },

  // ---------------------------------------------------------------- R9
  {
    id: "vite",
    title: "Haqiqiy React loyiha: Vite",
    emoji: "🚀",
    minutes: 12,
    project: null,
    intro: "Shu paytgacha React'ni shu ilova ichida yozdingiz. Haqiqiy loyiha esa kompyuteringizda, alohida fayllarda yoziladi va <b>Vite</b> degan asbob bilan ishga tushiriladi. Bu dars — sizning birinchi haqiqiy React loyihangiz uchun yo'riqnoma.",
    sections: [
      {
        h: "1-qadam: Node.js va loyiha yaratish",
        html: "<p>Avval <b>Node.js</b> ni o'rnating (nodejs.org dan <i>LTS</i> versiyasi). Keyin terminalda (Windows'da — <i>PowerShell</i>) quyidagilarni ketma-ket yozing:</p>",
        lang: "TERMINAL",
        run: false,
        code: `npm create vite@latest mening-ilovam -- --template react
cd mening-ilovam
npm install
npm run dev`
      },
      {
        h: "2-qadam: Fayllar tuzilishi",
        html: "<p><code>npm run dev</code> dan keyin brauzerda <code>http://localhost:5173</code> ni oching. Loyiha papkasi shunday ko'rinadi:</p><ul><li><code>index.html</code> — yagona HTML sahifa, ichida <code>&lt;div id=\"root\"&gt;</code></li><li><code>src/main.jsx</code> — React'ni <code>#root</code> ga ulaydi</li><li><code>src/App.jsx</code> — asosiy komponent (shu yerdan boshlaysiz)</li><li><code>src/components/</code> — o'z komponentlaringiz uchun papka (o'zingiz yaratasiz)</li><li><code>package.json</code> — loyiha sozlamalari va kutubxonalar ro'yxati</li></ul><p><code>src/main.jsx</code> ichida aynan shu kod bo'ladi (bu ilovada buni o'zimiz qilib berardik):</p>",
        lang: "MAIN.JSX",
        run: false,
        code: `import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);`
      },
      {
        h: "3-qadam: import va export",
        html: "<p>Har bir komponent odatda alohida faylda bo'ladi. <code>export default</code> — faylni tashqariga \"chiqaradi\", <code>import</code> — boshqa faylda ishlatadi. Hook'lar ham <code>import { useState } from \"react\"</code> deb olinadi (bu ilovada <code>React.useState</code> yoki <code>const { useState } = React</code> yozganimiz shuning o'rnida edi).</p>",
        lang: "SRC/COMPONENTS/HEADER.JSX  →  SRC/APP.JSX",
        run: false,
        code: `// src/components/Header.jsx
export default function Header({ sarlavha }) {
  return <header className="header">{sarlavha}</header>;
}

// src/App.jsx
import { useState } from "react";
import Header from "./components/Header.jsx";

export default function App() {
  const [son, setSon] = useState(0);
  return (
    <>
      <Header sarlavha="Mening ilovam" />
      <button onClick={() => setSon(son + 1)}>{son}</button>
    </>
  );
}`
      },
      {
        h: "4-qadam: Internetga chiqarish",
        html: "<p>Tayyor loyihani yig'ish: <code>npm run build</code> — natija <code>dist/</code> papkasiga tushadi. Uni Cloudflare, Vercel yoki Netlify'ga joylaysiz. Eng oson yo'l — kodni <b>GitHub</b> ga yuklab, Cloudflare'da <i>Connect to Git</i> qilish (bu ilovani ham aynan shunday joyladik!). Sozlamalar: build buyrug'i <code>npm run build</code>, natija papkasi <code>dist</code>.</p>",
        lang: "TERMINAL",
        run: false,
        code: `npm run build
git init
git add .
git commit -m "Birinchi React loyiham"`
      }
    ],
    real: {
      title: "Real sintaksis shu yerda ham ishlaydi",
      html: "<p>Bu ilova <code>import ... from \"react\"</code> va <code>export default</code> qatorlarini ham tushunadi. Quyidagi kod — haqiqiy loyihadagi <code>App.jsx</code> bilan bir xil. Ishga tushiring va tungi rejimni almashtiring:</p>",
      code: `import { useState } from "react";

export default function App() {
  const [dark, setDark] = useState(false);

  const stil = {
    fontFamily: "system-ui", padding: 16, borderRadius: 12, transition: "all .3s",
    background: dark ? "#0f172a" : "#f8fafc",
    color: dark ? "#e2e8f0" : "#0f172a"
  };

  return (
    <div style={stil}>
      <h2>{dark ? "🌙 Tungi rejim" : "☀️ Kunduzgi rejim"}</h2>
      <button onClick={() => setDark(!dark)}>Almashtirish</button>
    </div>
  );
}`
    },
    exercise: {
      task: "<p>Haqiqiy loyiha uslubida yozing:</p><ol><li>Birinchi qatorda <code>import { useState } from \"react\";</code></li><li><code>export default function App()</code> komponenti.</li><li><code>dark</code> state'i (boshida <code>false</code>).</li><li><code>&lt;div id=\"box\"&gt;</code> ning <code>className</code> i <code>dark</code> bo'lsa <code>\"dark\"</code>, aks holda <code>\"light\"</code> bo'lsin.</li><li>Ichidagi <code>&lt;button id=\"btn\"&gt;</code> <code>dark</code> ni almashtirsin.</li></ol>",
      css: `body { font-family: system-ui; padding: 10px; }
#box { padding: 16px; border-radius: 12px; transition: all .3s; }
.light { background: #f1f5f9; color: #0f172a; }
.dark { background: #0f172a; color: #e2e8f0; }`,
      starter: `// 1. import

// 2-5. App komponenti
`,
      hint: "<code>&lt;div id=\"box\" className={dark ? \"dark\" : \"light\"}&gt;</code> va <code>&lt;button id=\"btn\" onClick={() =&gt; setDark(!dark)}&gt;Almashtirish&lt;/button&gt;</code>",
      solution: `import { useState } from "react";

export default function App() {
  const [dark, setDark] = useState(false);

  return (
    <div id="box" className={dark ? "dark" : "light"}>
      <h2>{dark ? "🌙 Tun" : "☀️ Kun"}</h2>
      <button id="btn" onClick={() => setDark(!dark)}>Almashtirish</button>
    </div>
  );
}`,
      test: `await wait(80);
assert(/import\\s*\\{\\s*useState\\s*\\}\\s*from\\s*["']react["']/.test(code), "Birinchi qatorda: import { useState } from \\"react\\";");
assert(/export\\s+default\\s+function\\s+App/.test(code), "export default function App() deb yozing");
const box = q("#box"), btn = q("#btn");
assert(box && btn, "#box va #btn topilmadi");
assert(box.className === "light", "Boshida className \\"light\\" bo'lishi kerak, hozir: \\"" + box.className + "\\"");
btn.click(); await wait(60);
assert(q("#box").className === "dark", "Bosilgandan keyin className \\"dark\\" bo'lishi kerak");
btn.click(); await wait(60);
assert(q("#box").className === "light", "Yana bosilganda \\"light\\" ga qaytishi kerak");`
    }
  }
);
