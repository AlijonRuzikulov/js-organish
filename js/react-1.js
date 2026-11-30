// React darslari (1-qism).
// Kod JSX da yoziladi; ilova uni Sucrase bilan oddiy JS ga aylantiradi.
// Agar kodda App komponenti bo'lsa, u #root ichiga avtomatik chiziladi.
window.REACT_LESSONS = window.REACT_LESSONS || [];

window.REACT_LESSONS.push(
  // ---------------------------------------------------------------- R1
  {
    id: "intro",
    title: "React nima? Komponent va JSX",
    emoji: "⚛️",
    minutes: 10,
    project: null,
    intro: "<b>React</b> — Meta (Facebook) yaratgan kutubxona. U sahifani <b>LEGO bo'laklari</b> kabi kichik qismlardan — <b>komponentlardan</b> yig'adi. Facebook, Instagram, Netflix, Airbnb kabi saytlar React'da yozilgan. Siz o'rgangan JavaScript bilimlari shu yerda to'liq kerak bo'ladi!",
    sections: [
      {
        h: "Komponent — bu funksiya",
        html: "<p>React komponenti — <b>katta harf</b> bilan boshlanadigan oddiy funksiya. U ekranda nima ko'rinishini qaytaradi (<code>return</code>).</p><p>HTML'ga o'xshagan bu yozuv <b>JSX</b> deyiladi — JavaScript ichida HTML yozish usuli.</p><p>ℹ️ Bu ilovada <code>App</code> komponenti ekranga avtomatik chiqariladi. Haqiqiy loyihada buni <code>main.jsx</code> fayli qiladi — 9-darsda ko'ramiz.</p>",
        code: `function App() {
  return <h1>Salom, React! ⚛️</h1>;
}`
      },
      {
        h: "JSX qoidalari",
        html: "<ul><li>Faqat <b>bitta ota element</b> qaytariladi. Bir nechta bo'lsa — <code>&lt;div&gt;</code> yoki bo'sh teg <code>&lt;&gt;...&lt;/&gt;</code> (Fragment) ichiga o'raladi.</li><li><code>class</code> o'rniga <b><code>className</code></b> yoziladi.</li><li>Har bir teg yopilishi shart: <code>&lt;br /&gt;</code>, <code>&lt;img /&gt;</code>, <code>&lt;input /&gt;</code>.</li><li><code>style</code> — matn emas, <b>obyekt</b>: <code>style={{ color: \"red\" }}</code></li></ul>",
        code: `function App() {
  return (
    <>
      <h1 className="sarlavha">Mening sahifam</h1>
      <p style={{ color: "tomato", fontSize: 20 }}>Style — obyekt ko'rinishida</p>
      <input placeholder="Teg yopilishi shart: />" />
      <br />
      <button>Tugma</button>
    </>
  );
}`
      },
      {
        h: "{ } ichida JavaScript",
        html: "<p>JSX ichida jingalak qavs <code>{ }</code> ochsangiz — u yerga istalgan JavaScript <b>ifodasini</b> yozish mumkin: o'zgaruvchi, hisob-kitob, funksiya chaqiruvi.</p>",
        code: `function App() {
  const ism = "Dilnoza";
  const yosh = 20;

  return (
    <div>
      <h2>Salom, {ism}! 👋</h2>
      <p>Keyingi yil {yosh + 1} yoshga kirasiz</p>
      <p>Ismingizda {ism.length} ta harf bor</p>
      <p>Bugun: {new Date().toLocaleDateString("uz-UZ")}</p>
    </div>
  );
}`
      },
      {
        h: "Komponentlarni birlashtirish",
        html: "<p>Komponent ichida boshqa komponentni xuddi HTML teg kabi ishlatamiz: <code>&lt;Header /&gt;</code>. Katta sayt shunday kichik bo'laklardan quriladi.</p>",
        code: `function Header() {
  return <header style={{ background: "#7c5cff", color: "white", padding: 10 }}>🏠 Logo · Menyu</header>;
}

function Footer() {
  return <footer style={{ color: "gray", padding: 10 }}>© 2026 Mening saytim</footer>;
}

function App() {
  return (
    <div>
      <Header />
      <main style={{ padding: 10 }}>Asosiy kontent shu yerda</main>
      <Footer />
    </div>
  );
}`
      }
    ],
    real: {
      title: "Instagram sahifasi — komponentlar daraxti",
      html: "<p>Instagram lentasini tasavvur qiling: <code>&lt;App&gt;</code> ichida <code>&lt;Header /&gt;</code>, <code>&lt;Stories /&gt;</code> va <code>&lt;Feed /&gt;</code>. Feed ichida yuzlab <code>&lt;Post /&gt;</code>, har bir Post ichida <code>&lt;LikeButton /&gt;</code> va <code>&lt;Comments /&gt;</code>. Bitta Post komponenti bir marta yoziladi va yuzlab marta ishlatiladi:</p>",
      code: `function Post() {
  return (
    <div style={{ width: 260, border: "1px solid #ddd", borderRadius: 12, fontFamily: "system-ui", overflow: "hidden" }}>
      <div style={{ padding: 10, fontWeight: "bold" }}>👤 dasturchi_uz</div>
      <div style={{ height: 120, display: "grid", placeItems: "center", fontSize: 60, background: "#f1f5f9" }}>🏔️</div>
      <div style={{ padding: 10 }}>❤️ 128 ta like · 💬 12</div>
    </div>
  );
}

function App() {
  return <Post />;
}`
    },
    exercise: {
      task: "<p><code>App</code> komponenti bitta <code>&lt;div&gt;</code> qaytarsin, uning ichida:</p><ol><li><code>&lt;h1&gt;</code> — matni <code>Salom, React!</code></li><li><code>&lt;p&gt;</code> — <code>className=\"matn\"</code> bilan, matni <code>Men komponent yozdim</code></li></ol>",
      css: `body { font-family: system-ui; padding: 10px; }
.matn { color: #7c5cff; font-weight: bold; }`,
      starter: `function App() {
  return (
    <div>
      {/* shu yerga h1 va p yozing */}
    </div>
  );
}`,
      hint: "<code>&lt;h1&gt;Salom, React!&lt;/h1&gt;</code> va <code>&lt;p className=\"matn\"&gt;Men komponent yozdim&lt;/p&gt;</code>",
      solution: `function App() {
  return (
    <div>
      <h1>Salom, React!</h1>
      <p className="matn">Men komponent yozdim</p>
    </div>
  );
}`,
      test: `await wait(80);
const h1 = q("#root h1");
assert(h1 && h1.textContent.trim() === "Salom, React!", "#root ichida matni \\"Salom, React!\\" bo'lgan h1 topilmadi");
const p = q("#root p.matn");
assert(p, "className=\\"matn\\" bo'lgan p topilmadi (class emas, className yozing!)");
assert(p && p.textContent.trim() === "Men komponent yozdim", "p matni \\"Men komponent yozdim\\" bo'lishi kerak");`
    }
  },

  // ---------------------------------------------------------------- R2
  {
    id: "props",
    title: "Props: komponentga ma'lumot uzatish",
    emoji: "🎁",
    minutes: 9,
    project: null,
    intro: "Bitta <code>ProductCard</code> komponentini 100 ta mahsulot uchun qanday ishlatamiz? Har biriga o'z ma'lumotini <b>props</b> orqali beramiz. Props — komponentning \"parametrlari\".",
    sections: [
      {
        h: "Props uzatish va o'qish",
        html: "<p>Props HTML atributlari kabi uzatiladi. Matn — qo'shtirnoqda, qolgan hammasi (son, massiv, funksiya) — <code>{ }</code> ichida. Komponent ularni bitta obyekt — <code>props</code> sifatida oladi.</p>",
        code: `function Salom(props) {
  return <h2>Salom, {props.ism}! Yoshingiz: {props.yosh}</h2>;
}

function App() {
  return (
    <div>
      <Salom ism="Aziz" yosh={21} />
      <Salom ism="Malika" yosh={19} />
    </div>
  );
}`
      },
      {
        h: "Destructuring — qisqa yozuv",
        html: "<p>Real loyihalarda props deyarli doim shunday yoziladi: <code>function Card({ nomi, narx })</code>. Standart qiymat ham berish mumkin: <code>{ rang = \"blue\" }</code>.</p>",
        code: `function Tugma({ matn, rang = "#7c5cff" }) {
  return (
    <button style={{ background: rang, color: "white", border: "none", padding: "8px 14px", borderRadius: 8, margin: 4 }}>
      {matn}
    </button>
  );
}

function App() {
  return (
    <div>
      <Tugma matn="Saqlash" />
      <Tugma matn="O'chirish" rang="crimson" />
      <Tugma matn="Bekor qilish" rang="gray" />
    </div>
  );
}`
      },
      {
        h: "children — ichidagi kontent",
        html: "<p>Komponent teglari orasiga yozilgan narsa <code>children</code> prop'iga tushadi. Shunday qilib \"o'rovchi\" komponentlar (Card, Modal, Layout) yasaladi.</p>",
        code: `function Karta({ sarlavha, children }) {
  return (
    <div style={{ border: "2px solid #7c5cff", borderRadius: 12, padding: 12, margin: 6 }}>
      <b>{sarlavha}</b>
      <div>{children}</div>
    </div>
  );
}

function App() {
  return (
    <Karta sarlavha="📢 E'lon">
      <p>Ertaga dars soat 10:00 da boshlanadi.</p>
    </Karta>
  );
}`
      }
    ],
    real: {
      title: "Onlayn do'kondagi mahsulot kartochkalari",
      html: "<p>Do'kondagi har bir kartochka — bitta <code>ProductCard</code> komponenti, faqat props'lari har xil. Dizaynni o'zgartirsangiz — hamma kartochka birdan yangilanadi:</p>",
      code: `function ProductCard({ nomi, narx, emoji, chegirma }) {
  return (
    <div style={{ display: "inline-block", width: 140, margin: 6, padding: 10, borderRadius: 12,
      border: "1px solid #e2e8f0", fontFamily: "system-ui", textAlign: "center" }}>
      <div style={{ fontSize: 44 }}>{emoji}</div>
      <div>{nomi}</div>
      <b>{narx.toLocaleString("ru-RU")} so'm</b>
      {chegirma && <div style={{ color: "crimson" }}>-{chegirma}% 🔥</div>}
    </div>
  );
}

function App() {
  return (
    <div>
      <ProductCard nomi="Quloqchin" narx={250000} emoji="🎧" chegirma={15} />
      <ProductCard nomi="Soat" narx={480000} emoji="⌚" />
      <ProductCard nomi="Telefon" narx={3200000} emoji="📱" chegirma={5} />
    </div>
  );
}`
    },
    exercise: {
      task: "<ol><li><code>Salom</code> komponentini yozing: u <code>ism</code> prop'ini olib, <code>&lt;h2&gt;Salom, {ism}!&lt;/h2&gt;</code> qaytarsin.</li><li><code>App</code> ichida uni ikki marta ishlating: <code>ism=\"Ali\"</code> va <code>ism=\"Vali\"</code>.</li></ol>",
      css: `body { font-family: system-ui; padding: 10px; }`,
      starter: `function Salom({ ism }) {
  // h2 qaytaring
}

function App() {
  return (
    <div>
      {/* Salom ni ikki marta ishlating */}
    </div>
  );
}`,
      hint: "<code>return &lt;h2&gt;Salom, {ism}!&lt;/h2&gt;;</code> va App ichida <code>&lt;Salom ism=\"Ali\" /&gt;</code>, <code>&lt;Salom ism=\"Vali\" /&gt;</code>",
      solution: `function Salom({ ism }) {
  return <h2>Salom, {ism}!</h2>;
}

function App() {
  return (
    <div>
      <Salom ism="Ali" />
      <Salom ism="Vali" />
    </div>
  );
}`,
      test: `await wait(80);
const h = qa("#root h2");
assert(h.length === 2, "2 ta h2 bo'lishi kerak, hozir: " + h.length);
assert(h[0] && h[0].textContent.trim() === "Salom, Ali!", "Birinchi h2: \\"Salom, Ali!\\" bo'lishi kerak");
assert(h[1] && h[1].textContent.trim() === "Salom, Vali!", "Ikkinchi h2: \\"Salom, Vali!\\" bo'lishi kerak");
assert(/<Salom\\s/.test(code), "App ichida <Salom ism=... /> komponentini ishlating");`
    }
  },

  // ---------------------------------------------------------------- R3
  {
    id: "state",
    title: "useState: o'zgaradigan ma'lumot",
    emoji: "🔄",
    minutes: 11,
    project: "counter",
    intro: "Like soni, savatchadagi mahsulotlar, ochiq/yopiq menyu — vaqt o'tishi bilan o'zgaradigan ma'lumot <b>state</b> (holat) deyiladi. State o'zgarsa, React ekranni <b>o'zi yangilaydi</b>.",
    sections: [
      {
        h: "Nega oddiy o'zgaruvchi ishlamaydi?",
        html: "<p>Tugmani bosib ko'ring: konsolda son oshyapti, lekin ekranda — yo'q! Chunki React oddiy o'zgaruvchi o'zgarganini bilmaydi va qayta chizmaydi.</p>",
        code: `function App() {
  let son = 0; // ❌ oddiy o'zgaruvchi

  return (
    <button onClick={() => { son++; console.log("son =", son); }}>
      Bosildi: {son}
    </button>
  );
}`
      },
      {
        h: "useState bilan to'g'ri usul",
        html: "<p><code>useState(boshlangichQiymat)</code> ikkita narsa qaytaradi: <b>joriy qiymat</b> va uni <b>o'zgartiruvchi funksiya</b>. Funksiya chaqirilganda React komponentni qayta chizadi.</p><p>Hodisalar JSX'da camelCase yoziladi: <code>onClick</code>, <code>onChange</code>, <code>onSubmit</code>.</p>",
        code: `const { useState } = React; // real loyihada: import { useState } from "react";

function App() {
  const [son, setSon] = useState(0); // ✅

  return (
    <div>
      <h2>{son}</h2>
      <button onClick={() => setSon(son + 1)}>+1</button>
      <button onClick={() => setSon(0)}>Reset</button>
    </div>
  );
}`
      },
      {
        h: "Oldingi qiymatdan yangilash",
        html: "<p>Yangi qiymat eskisiga bog'liq bo'lsa, funksiya ko'rinishini ishlating: <code>setSon(oldingi =&gt; oldingi + 1)</code>. Bu har doim eng so'nggi qiymat bilan ishlaydi.</p>",
        code: `const { useState } = React;

function App() {
  const [son, setSon] = useState(0);

  function uchtaQosh() {
    setSon((s) => s + 1);
    setSon((s) => s + 1);
    setSon((s) => s + 1);
  }

  return <button onClick={uchtaQosh}>+3 · Hozir: {son}</button>;
}`
      },
      {
        h: "Bir nechta state",
        html: "<p>Komponentda nechta state bo'lishi mumkin — har biri alohida <code>useState</code>.</p>",
        code: `const { useState } = React;

function App() {
  const [likes, setLikes] = useState(41);
  const [liked, setLiked] = useState(false);

  function bos() {
    setLiked(!liked);
    setLikes(liked ? likes - 1 : likes + 1);
  }

  return (
    <button onClick={bos} style={{ fontSize: 20, border: "none", background: "none", cursor: "pointer" }}>
      {liked ? "❤️" : "🤍"} {likes}
    </button>
  );
}`
      }
    ],
    real: {
      title: "Savatchadagi mahsulot soni",
      html: "<p>Har qanday do'konda \"−  1  +\" tanlagichini ko'rgansiz. Bu — bitta state va ikkita tugma. Jami narx esa state'dan <b>hisoblanadi</b> (alohida state kerak emas):</p>",
      code: `const { useState } = React;

function SavatQatori({ nomi, narx }) {
  const [soni, setSoni] = useState(1);
  const btn = { width: 32, height: 32, borderRadius: 8, border: "1px solid #ccc", background: "white", fontSize: 18 };

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: "system-ui" }}>
      <span style={{ width: 90 }}>{nomi}</span>
      <button style={btn} onClick={() => setSoni(Math.max(1, soni - 1))}>−</button>
      <b>{soni}</b>
      <button style={btn} onClick={() => setSoni(soni + 1)}>+</button>
      <span>= {(narx * soni).toLocaleString("ru-RU")} so'm</span>
    </div>
  );
}

function App() {
  return <SavatQatori nomi="🎧 Quloqchin" narx={250000} />;
}`
    },
    exercise: {
      task: "<p>Hisoblagich yasang:</p><ol><li><code>son</code> state'i (boshlang'ich qiymat <code>0</code>).</li><li><code>&lt;h2&gt;</code> ichida <code>son</code> ko'rinsin.</li><li><code>id=\"plus\"</code> tugmasi 1 ga oshirsin, <code>id=\"minus\"</code> tugmasi 1 ga kamaytirsin.</li></ol>",
      css: `body { font-family: system-ui; padding: 10px; }
button { font-size: 18px; width: 44px; height: 40px; margin: 4px; border-radius: 10px; border: 1px solid #ccc; cursor: pointer; }
h2 { font-size: 40px; margin: 6px 4px; }`,
      starter: `const { useState } = React;

function App() {
  // son state'ini yarating

  return (
    <div>
      <h2>0</h2>
      <button id="minus">−</button>
      <button id="plus">+</button>
    </div>
  );
}`,
      hint: "<code>const [son, setSon] = useState(0);</code>, <code>&lt;h2&gt;{son}&lt;/h2&gt;</code>, <code>onClick={() =&gt; setSon(son + 1)}</code>",
      solution: `const { useState } = React;

function App() {
  const [son, setSon] = useState(0);

  return (
    <div>
      <h2>{son}</h2>
      <button id="minus" onClick={() => setSon(son - 1)}>−</button>
      <button id="plus" onClick={() => setSon(son + 1)}>+</button>
    </div>
  );
}`,
      test: `await wait(80);
const h = q("#root h2"), plus = q("#plus"), minus = q("#minus");
assert(h && plus && minus, "h2, #plus va #minus elementlari topilmadi");
assert(h.textContent.trim() === "0", "Boshida 0 ko'rinishi kerak");
plus.click(); await wait(30); plus.click(); await wait(30); plus.click(); await wait(50);
assert(h.textContent.trim() === "3", "+ 3 marta bosilganda 3 bo'lishi kerak, hozir: " + h.textContent);
minus.click(); await wait(50);
assert(h.textContent.trim() === "2", "− bosilganda 2 bo'lishi kerak, hozir: " + h.textContent);
assert(/useState/.test(code), "useState dan foydalaning");`
    }
  }
);
