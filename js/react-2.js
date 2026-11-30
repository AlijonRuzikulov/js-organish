// React darslari (2-qism)
window.REACT_LESSONS = window.REACT_LESSONS || [];

window.REACT_LESSONS.push(
  // ---------------------------------------------------------------- R4
  {
    id: "lists",
    title: "Ro'yxatlar va key",
    emoji: "📋",
    minutes: 9,
    project: "todo",
    intro: "Chatdagi xabarlar, do'kondagi mahsulotlar, izohlar — bular massivdan chiziladi. React'da buning uchun JS darslaridagi tanish <code>map</code> metodi ishlatiladi.",
    sections: [
      {
        h: "map bilan ro'yxat chizish",
        html: "<p><code>map</code> massivning har bir elementidan JSX yasaydi. Har bir elementga noyob <b><code>key</code></b> berish shart — React u orqali qaysi element o'zgarganini biladi.</p>",
        code: `const mevalar = ["🍎 Olma", "🍇 Uzum", "🍑 Shaftoli"];

function App() {
  return (
    <ul>
      {mevalar.map((meva) => (
        <li key={meva}>{meva}</li>
      ))}
    </ul>
  );
}`
      },
      {
        h: "key unutilsa nima bo'ladi?",
        html: "<p>Ishga tushiring va konsolga qarang: React ogohlantirish beradi. Kalit sifatida odatda ma'lumotning <code>id</code> si ishlatiladi. Massiv indeksini (<code>index</code>) faqat ro'yxat hech qachon o'zgarmasa ishlating.</p>",
        code: `const sonlar = [10, 20, 30];

function App() {
  return (
    <ul>
      {sonlar.map((s) => <li>{s}</li>)}
    </ul>
  );
}`
      },
      {
        h: "Obyektlar massivi + filter",
        html: "<p>Real ma'lumot — obyektlar. Avval <code>filter</code> bilan saralab, keyin <code>map</code> bilan chizish — juda ko'p uchraydigan usul.</p>",
        code: `const talabalar = [
  { id: 1, ism: "Ali", ball: 92 },
  { id: 2, ism: "Zarina", ball: 74 },
  { id: 3, ism: "Bobur", ball: 88 },
  { id: 4, ism: "Laylo", ball: 55 }
];

function App() {
  const alochilar = talabalar.filter((t) => t.ball >= 85);
  return (
    <div>
      <h3>🏆 A'lochilar ({alochilar.length} ta)</h3>
      <ol>
        {alochilar.map((t) => (
          <li key={t.id}>{t.ism} — {t.ball} ball</li>
        ))}
      </ol>
    </div>
  );
}`
      }
    ],
    real: {
      title: "Telegram'dagi chat xabarlari",
      html: "<p>Chat oynasi — xabarlar massivi. Har bir xabar obyekt: kim yozgan, matni, vaqti. <code>id</code> esa <code>key</code> bo'ladi. Yangi xabar kelganda React faqat <b>yangi</b> elementni qo'shadi, qolganlarini qayta chizmaydi:</p>",
      code: `const xabarlar = [
  { id: 101, men: false, matn: "Salom! Dars qachon?", vaqt: "09:12" },
  { id: 102, men: true, matn: "Soat 10 da 🙂", vaqt: "09:13" },
  { id: 103, men: false, matn: "Rahmat! 👍", vaqt: "09:13" }
];

function App() {
  return (
    <div style={{ fontFamily: "system-ui", display: "flex", flexDirection: "column", gap: 6, maxWidth: 280 }}>
      {xabarlar.map((x) => (
        <div key={x.id} style={{
          alignSelf: x.men ? "flex-end" : "flex-start",
          background: x.men ? "#dcf8c6" : "#f1f5f9",
          padding: "6px 10px", borderRadius: 12
        }}>
          {x.matn} <small style={{ color: "gray" }}>{x.vaqt}</small>
        </div>
      ))}
    </div>
  );
}`
    },
    exercise: {
      task: "<p>Berilgan <code>mevalar</code> massivini <code>&lt;ul&gt;</code> ichida <code>&lt;li&gt;</code> elementlari ko'rinishida chizing. Har bir <code>li</code> ga <code>key</code> bering.</p>",
      css: `body { font-family: system-ui; padding: 10px; }
li { padding: 4px 0; }`,
      starter: `const mevalar = ["Olma", "Anor", "Uzum"];

function App() {
  return (
    <ul>
      {/* mevalar.map(...) */}
    </ul>
  );
}`,
      hint: "<code>{mevalar.map((meva) =&gt; &lt;li key={meva}&gt;{meva}&lt;/li&gt;)}</code>",
      solution: `const mevalar = ["Olma", "Anor", "Uzum"];

function App() {
  return (
    <ul>
      {mevalar.map((meva) => (
        <li key={meva}>{meva}</li>
      ))}
    </ul>
  );
}`,
      test: `await wait(80);
const li = qa("#root li");
assert(li.length === 3, "3 ta li bo'lishi kerak, hozir: " + li.length);
assert([...li].map((x) => x.textContent.trim()).join() === "Olma,Anor,Uzum", "li matnlari: Olma, Anor, Uzum bo'lishi kerak");
assert(/\\.map\\(/.test(code), "Ro'yxatni .map() bilan chizing (qo'lda yozmang)");
assert(/key=/.test(code), "Har bir li ga key bering: <li key={meva}>");`
    }
  },

  // ---------------------------------------------------------------- R5
  {
    id: "conditional",
    title: "Shartli ko'rsatish",
    emoji: "🔀",
    minutes: 8,
    project: "modal",
    intro: "\"Yuklanmoqda...\", \"Savatcha bo'sh\", \"Kirish / Chiqish\" tugmasi — ekranda nima ko'rinishi shartga bog'liq bo'ladi. React'da buning uchun oddiy JS shartlari ishlatiladi.",
    sections: [
      {
        h: "Ternary: ? :",
        html: "<p>Ikki variantdan birini ko'rsatish: <code>shart ? A : B</code>. JSX ichida <code>if</code> yozib bo'lmaydi, shuning uchun ternary eng ko'p ishlatiladi.</p>",
        code: `const { useState } = React;

function App() {
  const [kirgan, setKirgan] = useState(false);

  return (
    <div>
      <h3>{kirgan ? "Xush kelibsiz, Ali! 👋" : "Iltimos, tizimga kiring"}</h3>
      <button onClick={() => setKirgan(!kirgan)}>
        {kirgan ? "Chiqish" : "Kirish"}
      </button>
    </div>
  );
}`
      },
      {
        h: "&& — faqat shart rost bo'lsa",
        html: "<p>Agar \"yo'q\" holatida hech narsa ko'rsatish kerak bo'lmasa: <code>shart &amp;&amp; &lt;Element /&gt;</code>.</p><p>⚠️ Diqqat: <code>{0 &amp;&amp; ...}</code> ekranda <b>0</b> chiqaradi. Sonlar bilan <code>{soni &gt; 0 &amp;&amp; ...}</code> deb yozing.</p>",
        code: `const { useState } = React;

function App() {
  const [xabarlar, setXabarlar] = useState(3);

  return (
    <div>
      <span style={{ fontSize: 28 }}>🔔</span>
      {xabarlar > 0 && <b style={{ color: "crimson" }}> {xabarlar} ta yangi</b>}
      <br />
      <button onClick={() => setXabarlar(0)}>Hammasini o'qidim</button>
    </div>
  );
}`
      },
      {
        h: "if bilan erta qaytish",
        html: "<p>Murakkab holatlarda <code>return</code> dan oldin oddiy <code>if</code> ishlatiladi.</p>",
        code: `function Savatcha({ mahsulotlar }) {
  if (mahsulotlar.length === 0) {
    return <p>🛒 Savatcha bo'sh</p>;
  }
  return <p>🛒 Savatchada {mahsulotlar.length} ta mahsulot</p>;
}

function App() {
  return (
    <div>
      <Savatcha mahsulotlar={[]} />
      <Savatcha mahsulotlar={["Non", "Sut"]} />
    </div>
  );
}`
      }
    ],
    real: {
      title: "Ma'lumot yuklanayotganda \"Loading\"",
      html: "<p>Deyarli har bir ilovada ma'lumot serverdan kelguncha \"Yuklanmoqda...\" ko'rsatiladi, keyin esa ma'lumot. Bu — shartli ko'rsatish (keyingi darslardagi <code>useEffect</code> bilan birga):</p>",
      code: `const { useState } = React;

function App() {
  const [holat, setHolat] = useState("bosh"); // bosh | yuklanmoqda | tayyor

  function yukla() {
    setHolat("yuklanmoqda");
    setTimeout(() => setHolat("tayyor"), 1500); // server javobini taqlid qilamiz
  }

  return (
    <div style={{ fontFamily: "system-ui" }}>
      {holat === "bosh" && <button onClick={yukla}>Mahsulotlarni yuklash</button>}
      {holat === "yuklanmoqda" && <p>⏳ Yuklanmoqda...</p>}
      {holat === "tayyor" && <p>✅ 24 ta mahsulot topildi</p>}
    </div>
  );
}`
    },
    exercise: {
      task: "<ol><li><code>ochiq</code> state'i yarating (boshida <code>false</code>).</li><li><code>id=\"btn\"</code> tugmasi bosilganda <code>ochiq</code> qiymati teskarisiga almashsin.</li><li><code>ochiq</code> rost bo'lsagina <code>&lt;p id=\"matn\"&gt;Salom! 👋&lt;/p&gt;</code> ko'rinsin.</li><li>Tugma matni: yopiq bo'lsa <code>Ko'rsatish</code>, ochiq bo'lsa <code>Yashirish</code>.</li></ol>",
      css: `body { font-family: system-ui; padding: 10px; }
button { padding: 8px 14px; border-radius: 10px; border: 1px solid #ccc; font-size: 15px; cursor: pointer; }`,
      starter: `const { useState } = React;

function App() {
  // ochiq state'i

  return (
    <div>
      <button id="btn">Ko'rsatish</button>
      {/* shart bilan p */}
    </div>
  );
}`,
      hint: "<code>const [ochiq, setOchiq] = useState(false);</code>, <code>onClick={() =&gt; setOchiq(!ochiq)}</code>, <code>{ochiq &amp;&amp; &lt;p id=\"matn\"&gt;Salom! 👋&lt;/p&gt;}</code>, tugma matni: <code>{ochiq ? \"Yashirish\" : \"Ko'rsatish\"}</code>",
      solution: `const { useState } = React;

function App() {
  const [ochiq, setOchiq] = useState(false);

  return (
    <div>
      <button id="btn" onClick={() => setOchiq(!ochiq)}>
        {ochiq ? "Yashirish" : "Ko'rsatish"}
      </button>
      {ochiq && <p id="matn">Salom! 👋</p>}
    </div>
  );
}`,
      test: `await wait(80);
const btn = q("#btn");
assert(btn, "#btn tugmasi topilmadi");
assert(!q("#matn"), "Boshida #matn ko'rinmasligi kerak");
assert(btn.textContent.trim() === "Ko'rsatish", "Boshida tugma matni \\"Ko'rsatish\\" bo'lishi kerak");
btn.click(); await wait(60);
assert(q("#matn") && q("#matn").textContent.includes("Salom!"), "Bosilgandan keyin #matn (Salom! 👋) ko'rinishi kerak");
assert(btn.textContent.trim() === "Yashirish", "Ochiq holatda tugma matni \\"Yashirish\\" bo'lishi kerak");
btn.click(); await wait(60);
assert(!q("#matn"), "Yana bosilganda #matn yashirinishi kerak");`
    }
  },

  // ---------------------------------------------------------------- R6
  {
    id: "forms",
    title: "Formalar va input",
    emoji: "📝",
    minutes: 10,
    project: null,
    intro: "Qidiruv maydoni, ro'yxatdan o'tish formasi, izoh yozish — foydalanuvchi kiritgan ma'lumot React'da <b>state</b>'da saqlanadi. Bunday input <b>\"boshqariladigan\"</b> (controlled) deyiladi.",
    sections: [
      {
        h: "Controlled input: value + onChange",
        html: "<p>Input qiymati state'dan olinadi (<code>value</code>), har bir harf yozilganda esa state yangilanadi (<code>onChange</code>). Yozilgan matn <code>e.target.value</code> da bo'ladi.</p>",
        code: `const { useState } = React;

function App() {
  const [ism, setIsm] = useState("");

  return (
    <div>
      <input
        value={ism}
        onChange={(e) => setIsm(e.target.value)}
        placeholder="Ismingiz..."
      />
      <h2>Salom, {ism || "mehmon"}!</h2>
      <p>{ism.length} ta harf</p>
    </div>
  );
}`
      },
      {
        h: "onSubmit va tekshiruv (validatsiya)",
        html: "<p>Forma yuborilganda <code>e.preventDefault()</code> — sahifa qayta yuklanmasin. Xato xabari ham state'da turadi.</p>",
        code: `const { useState } = React;

function App() {
  const [email, setEmail] = useState("");
  const [xato, setXato] = useState("");
  const [yuborildi, setYuborildi] = useState(false);

  function yubor(e) {
    e.preventDefault();
    if (!email.includes("@")) {
      setXato("Email noto'g'ri ❌");
      return;
    }
    setXato("");
    setYuborildi(true);
  }

  if (yuborildi) return <h3>✅ Rahmat! {email} ga xat yubordik.</h3>;

  return (
    <form onSubmit={yubor}>
      <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
      <button>Obuna bo'lish</button>
      {xato && <p style={{ color: "crimson" }}>{xato}</p>}
    </form>
  );
}`
      },
      {
        h: "Checkbox va select",
        html: "<p>Checkbox uchun <code>checked</code> va <code>e.target.checked</code>, select uchun xuddi input kabi <code>value</code>.</p>",
        code: `const { useState } = React;

function App() {
  const [shahar, setShahar] = useState("Toshkent");
  const [rozi, setRozi] = useState(false);

  return (
    <div>
      <select value={shahar} onChange={(e) => setShahar(e.target.value)}>
        <option>Toshkent</option>
        <option>Samarqand</option>
        <option>Buxoro</option>
      </select>
      <label>
        <input type="checkbox" checked={rozi} onChange={(e) => setRozi(e.target.checked)} />
        Shartlarga roziman
      </label>
      <p>{shahar} · {rozi ? "✅ rozi" : "❌ rozi emas"}</p>
    </div>
  );
}`
      }
    ],
    real: {
      title: "Jonli qidiruv (har bir harfda filtr)",
      html: "<p>Do'kon yoki kontaktlar ro'yxatidagi qidiruv: input — state, ro'yxat esa shu state bo'yicha <code>filter</code> qilinib chiziladi. Hammasi bor-yo'g'i bir necha qator:</p>",
      code: `const { useState } = React;

const kontaktlar = ["Aziz", "Akmal", "Bekzod", "Dilnoza", "Madina", "Sardor", "Zarina"];

function App() {
  const [q, setQ] = useState("");
  const natija = kontaktlar.filter((k) => k.toLowerCase().includes(q.toLowerCase()));

  return (
    <div style={{ fontFamily: "system-ui" }}>
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="🔎 Qidirish..." />
      <p>{natija.length} ta topildi</p>
      <ul>
        {natija.map((k) => <li key={k}>{k}</li>)}
      </ul>
    </div>
  );
}`
    },
    exercise: {
      task: "<ol><li><code>ism</code> state'i yarating (boshida <code>\"\"</code>).</li><li><code>&lt;input id=\"ism\"&gt;</code> ni shu state bilan bog'lang (<code>value</code> va <code>onChange</code>).</li><li><code>&lt;h2&gt;</code> da <code>Salom, {ism}!</code> ko'rinsin.</li></ol>",
      css: `body { font-family: system-ui; padding: 10px; }
input { font-size: 16px; padding: 8px; border-radius: 8px; border: 1px solid #ccc; }`,
      starter: `const { useState } = React;

function App() {
  // ism state'i

  return (
    <div>
      <input id="ism" placeholder="Ismingiz..." />
      <h2>Salom, !</h2>
    </div>
  );
}`,
      hint: "<code>const [ism, setIsm] = useState(\"\");</code>, <code>&lt;input id=\"ism\" value={ism} onChange={(e) =&gt; setIsm(e.target.value)} /&gt;</code>, <code>&lt;h2&gt;Salom, {ism}!&lt;/h2&gt;</code>",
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
      test: `await wait(80);
const inp = q("#ism"), h = q("#root h2");
assert(inp && h, "input#ism va h2 topilmadi");
typeInto(inp, "Ali"); await wait(60);
assert(h.textContent.trim() === "Salom, Ali!", "\\"Ali\\" yozilganda h2: \\"Salom, Ali!\\" bo'lishi kerak, hozir: \\"" + h.textContent + "\\"");
typeInto(inp, "Madina"); await wait(60);
assert(h.textContent.trim() === "Salom, Madina!", "h2 yozilgan ismga qarab yangilanishi kerak");
assert(/onChange/.test(code) && /value=/.test(code), "Input value va onChange bilan boshqarilishi kerak");`
    }
  }
);
