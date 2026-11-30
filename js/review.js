// Takrorlash savollari: har bir dars uchun 3 ta.
// Kalit — dars kaliti ("l:..." — JS darslari, "r:..." — React darslari).
// o — variantlar, a — to'g'ri javob indeksi, why — tushuntirish.
window.REVIEW = {
  // ===================== JavaScript =====================
  "l:intro": [
    { q: "Konsolga nima chiqadi?", code: `console.log(2 + 3);`, o: ["2 + 3", "5", "23"], a: 1,
      why: "Qo'shtirnoqsiz yozilgan sonlar hisoblanadi: 2 + 3 = 5. \"2 + 3\" deb yozilsa, matn chiqardi." },
    { q: "Qaysi qator bajarilmaydi?", o: ['console.log("A");', '// console.log("B");', "console.log(1);"], a: 1,
      why: "// bilan boshlangan qator — izoh. Kompyuter uni o'qimaydi." },
    { q: "console.log nima uchun kerak?", o: ["Sahifaga katta sarlavha yozish uchun", "Kod nima qilayotganini konsolda ko'rish uchun", "Saytni internetga chiqarish uchun"], a: 1,
      why: "Konsol — dasturchining daftari. Oddiy foydalanuvchi uni ko'rmaydi." }
  ],
  "l:variables": [
    { q: "Konsolga nima chiqadi?", code: `let ball = 5;
ball = ball + 10;
console.log(ball);`, o: ["5", "10", "15"], a: 2, why: "Avval 5, keyin unga 10 qo'shildi: 15." },
    { q: "Bu kod bajarilganda nima bo'ladi?", code: `const ism = "Ali";
ism = "Vali";`, o: ["ism \"Vali\" bo'ladi", "Xato: const ni qayta tayinlab bo'lmaydi", "Hech narsa o'zgarmaydi, xato ham yo'q"], a: 1,
      why: "const — o'zgarmas quti. Qiymati o'zgarishi kerak bo'lsa let ishlatiladi." },
    { q: "Qaysi o'zgaruvchi nomi to'g'ri?", o: ["2narx", "jami narx", "jamiNarx"], a: 2,
      why: "Nom raqam bilan boshlanmaydi va bo'sh joy bo'lmaydi. Bir necha so'z camelCase bilan yoziladi." }
  ],
  "l:types": [
    { q: "Konsolga nima chiqadi?", code: `console.log("5" + 3);`, o: ["8", "53", "Xato"], a: 1,
      why: "Biri matn bo'lsa, + qo'shmaydi — yopishtiradi. Songa aylantirish uchun Number(\"5\")." },
    { q: "Konsolga nima chiqadi?", code: `const ism = "Ali";
console.log(\`Salom, \${ism}!\`);`, o: ["Salom, ${ism}!", "Salom, Ali!", "Salom, ism!"], a: 1,
      why: "Template literal (`...`) ichida ${...} o'rniga o'zgaruvchi qiymati qo'yiladi." },
    { q: "Konsolga nima chiqadi?", code: `console.log(typeof true);`, o: ["true", "boolean", "string"], a: 1,
      why: "true va false — boolean (rost/yolg'on) turi." }
  ],
  "l:functions": [
    { q: "Konsolga nima chiqadi?", code: `function f(a, b) {
  return a * b;
}
console.log(f(3, 4));`, o: ["7", "12", "34"], a: 1, why: "f(3, 4) → 3 * 4 = 12." },
    { q: "Konsolga nima chiqadi?", code: `function salom() {
  "Salom";
}
console.log(salom());`, o: ["Salom", "undefined", "Xato"], a: 1,
      why: "return yozilmagan! Funksiya hech narsa qaytarmasa, natija undefined bo'ladi." },
    { q: "Qaysi biri arrow (o'q) funksiya?", o: ["function f() {}", "const f = () => 1;", "let f = 1;"], a: 1,
      why: "Arrow funksiya => belgisi bilan yoziladi." }
  ],
  "l:conditions": [
    { q: "Konsolga nima chiqadi?", code: `const yosh = 16;
if (yosh >= 18) {
  console.log("Katta");
} else {
  console.log("Kichik");
}`, o: ["Katta", "Kichik", "Hech narsa"], a: 1, why: "16 >= 18 — false, shuning uchun else bloki bajariladi." },
    { q: "Konsolga nima chiqadi?", code: `console.log("5" === 5);`, o: ["true", "false", "Xato"], a: 1,
      why: "=== qiymat bilan birga turini ham tekshiradi: matn va son har xil." },
    { q: "Konsolga nima chiqadi?", code: `const a = true, b = false;
console.log(a && b, a || b);`, o: ["true true", "false true", "false false"], a: 1,
      why: "&& — ikkalasi ham rost bo'lishi kerak (false). || — bittasi yetarli (true)." }
  ],
  "l:arrays": [
    { q: "Konsolga nima chiqadi?", code: `const m = ["olma", "anor", "uzum"];
console.log(m[1]);`, o: ["olma", "anor", "uzum"], a: 1, why: "Indeks 0 dan boshlanadi: m[0] — olma, m[1] — anor." },
    { q: "Konsolga nima chiqadi?", code: `const a = [1, 2];
a.push(3);
console.log(a.length);`, o: ["2", "3", "4"], a: 1, why: "push oxiriga qo'shadi: [1, 2, 3] — 3 ta element." },
    { q: "Konsolga nima chiqadi?", code: `console.log(["a", "b"].indexOf("z"));`, o: ["0", "-1", "undefined"], a: 1,
      why: "indexOf topa olmasa -1 qaytaradi." }
  ],
  "l:loops": [
    { q: "Konsolga nima chiqadi?", code: `const r = [1, 2, 3].map((x) => x * 10);
console.log(r);`, o: ["[10, 20, 30]", "60", "[1, 2, 3]"], a: 0, why: "map har bir elementdan yangi qiymat yasaydi." },
    { q: "Konsolga nima chiqadi?", code: `const r = [5, 12, 8, 20].filter((x) => x > 10);
console.log(r);`, o: ["[5, 8]", "[12, 20]", "2"], a: 1, why: "filter shartga mos (10 dan katta) elementlarni qoldiradi." },
    { q: "Konsolga nima chiqadi?", code: `let s = 0;
for (let i = 1; i <= 3; i++) {
  s += i;
}
console.log(s);`, o: ["3", "6", "123"], a: 1, why: "1 + 2 + 3 = 6." }
  ],
  "l:objects": [
    { q: "Konsolga nima chiqadi?", code: `const u = { ism: "Laylo", yosh: 20 };
console.log(u.ism);`, o: ["ism", "Laylo", "20"], a: 1, why: "u.ism — ism kalitining qiymati." },
    { q: "Konsolga nima chiqadi?", code: `const u = { ism: "Ali" };
u.yosh = 30;
console.log(u);`, o: ['{ ism: "Ali" }', '{ ism: "Ali", yosh: 30 }', "Xato: const"], a: 1,
      why: "const obyektning ichini o'zgartirishga ruxsat beradi — faqat boshqa obyekt tayinlab bo'lmaydi." },
    { q: "Serverdan kelgan JSON matnni obyektga aylantirish:", o: ["JSON.stringify()", "JSON.parse()", "Object()"], a: 1,
      why: "parse — matn → obyekt, stringify — obyekt → matn." }
  ],
  "l:dom": [
    { q: "document.querySelector(\"#title\") nimani topadi?", o: ['class="title" bo\'lgan elementni', 'id="title" bo\'lgan elementni', "Barcha <title> teglarini"], a: 1,
      why: "# — id, . — klass. querySelector birinchi mos elementni qaytaradi." },
    { q: "Foydalanuvchi yozgan matnni sahifaga xavfsiz chiqarish:", o: ["innerHTML", "textContent", "outerHTML"], a: 1,
      why: "innerHTML HTML kodni ham bajaradi — zararli kod kiritilishi mumkin (XSS)." },
    { q: "Elementga \"faol\" klassini qo'shish:", o: ['el.class = "faol"', 'el.classList.add("faol")', 'el.addClass("faol")'], a: 1,
      why: "classList.add / remove / toggle — klasslar bilan ishlash." }
  ],
  "l:events": [
    { q: "Tugma bosilishini tinglash:", o: ['btn.addEventListener("click", fn)', "btn.click = fn()", 'btn.on("press", fn)'], a: 0,
      why: "addEventListener(\"hodisa\", funksiya)." },
    { q: "Forma yuborilganda sahifa qayta yuklanmasligi uchun:", o: ["e.stopPropagation()", "e.preventDefault()", "e.cancel()"], a: 1,
      why: "preventDefault brauzerning standart harakatini to'xtatadi." },
    { q: "Bu kodda nima xato?", code: `btn.addEventListener("click", salom());`, o: ["Xato yo'q", "salom() darhol chaqiriladi — qavssiz salom yozish kerak", "click emas, onclick yozish kerak"], a: 1,
      why: "Qavslar funksiyani darhol chaqiradi. addEventListener'ga funksiyaning o'zi beriladi: salom." }
  ],
  "l:timers": [
    { q: "Konsolga qaysi tartibda chiqadi?", code: `console.log("A");
setTimeout(() => console.log("B"), 0);
console.log("C");`, o: ["A B C", "A C B", "B A C"], a: 1,
      why: "setTimeout kodi, hatto 0 ms bo'lsa ham, joriy kod tugagandan keyin bajariladi." },
    { q: "Har 2 soniyada takrorlash:", o: ["setTimeout(fn, 2)", "setInterval(fn, 2000)", "setInterval(fn, 2)"], a: 1,
      why: "Vaqt millisekundda: 2 soniya = 2000 ms. Takror-takror — setInterval." },
    { q: "setInterval ni to'xtatish:", o: ["stopInterval(id)", "clearInterval(id)", "setInterval(null)"], a: 1,
      why: "setInterval qaytargan id ni clearInterval ga beramiz." }
  ],
  "l:storage": [
    { q: "Konsolga nima chiqadi?", code: `localStorage.setItem("son", 5);
console.log(typeof localStorage.getItem("son"));`, o: ["number", "string", "undefined"], a: 1,
      why: "localStorage faqat matn saqlaydi — son ham matnga aylanadi." },
    { q: "Massivni localStorage'ga saqlashdan oldin:", o: ["JSON.parse() qilinadi", "JSON.stringify() qilinadi", "Hech narsa qilish shart emas"], a: 1,
      why: "stringify massivni matnga aylantiradi, o'qiganda parse bilan qaytariladi." },
    { q: "localStorage.getItem(\"yoqKalit\") nima qaytaradi?", o: ["undefined", "null", '"" (bo\'sh matn)'], a: 1,
      why: "Kalit topilmasa null qaytadi." }
  ],

  // ===================== React =====================
  "r:intro": [
    { q: "JSX'da CSS klass qanday yoziladi?", o: ['class="btn"', 'className="btn"', 'css="btn"'], a: 1,
      why: "class — JavaScript'da band so'z, shuning uchun JSX'da className." },
    { q: "Bu komponentda qanday muammo bor?", code: `function App() {
  return (
    <h1>A</h1>
    <p>B</p>
  );
}`, o: ["Muammo yo'q", "Ikkita ota element — <>...</> bilan o'rash kerak", "h1 ishlatib bo'lmaydi"], a: 1,
      why: "Komponent faqat bitta ota element qaytaradi." },
    { q: "Komponent nomi qanday boshlanadi?", o: ["Kichik harf bilan: header", "Katta harf bilan: Header", "Farqi yo'q"], a: 1,
      why: "Kichik harfli teglarni React oddiy HTML teg deb o'ylaydi." }
  ],
  "r:props": [
    { q: "<Salom ism=\"Ali\" /> ekranda nima chiqaradi?", code: `function Salom({ ism }) {
  return <p>Salom, {ism}</p>;
}`, o: ["Salom, {ism}", "Salom, Ali", "Salom, ism"], a: 1, why: "{ism} o'rniga props'dan kelgan qiymat qo'yiladi." },
    { q: "Son props sifatida qanday uzatiladi?", o: ['narx="5000"', "narx={5000}", "narx=5000"], a: 1,
      why: "Qo'shtirnoqda yozilsa — matn. Son, massiv, funksiya — { } ichida." },
    { q: "children prop'ida nima bo'ladi?", o: ["Barcha props", "Teglar orasiga yozilgan kontent", "Komponentning ota komponenti"], a: 1,
      why: "<Karta>shu yer</Karta> — \"shu yer\" children'ga tushadi." }
  ],
  "r:state": [
    { q: "Nega oddiy let o'zgarsa, ekran yangilanmaydi?", o: ["React uni kuzatmaydi — qayta chizish uchun useState kerak", "let React'da umuman ishlamaydi", "Brauzer xatosi"], a: 0,
      why: "Faqat state o'zgarganda React komponentni qayta chizadi." },
    { q: "son va setSon nima?", code: `const [son, setSon] = useState(5);`, o: ["Ikkalasi ham son", "Joriy qiymat va uni o'zgartiruvchi funksiya", "Ikki xil state"], a: 1,
      why: "useState [qiymat, o'zgartiruvchi] juftligini qaytaradi." },
    { q: "Oldingi qiymatga 1 qo'shishning eng ishonchli usuli:", o: ["son++", "setSon((s) => s + 1)", "setSon = son + 1"], a: 1,
      why: "Funksiya ko'rinishi har doim eng so'nggi qiymat bilan ishlaydi." }
  ],
  "r:lists": [
    { q: "Massivdan JSX ro'yxat yasash uchun:", o: ["forEach", "map", "push"], a: 1,
      why: "forEach hech narsa qaytarmaydi, map esa yangi massiv (JSX elementlar) qaytaradi." },
    { q: "key nima uchun kerak?", o: ["Elementni chiroyli qilish uchun", "React qaysi element o'zgarganini bilishi uchun", "Faqat CSS uchun"], a: 1,
      why: "key orqali React ro'yxatda nima qo'shilgan/o'chganini aniqlaydi." },
    { q: "Eng yaxshi key qiymati:", o: ["Math.random()", "Ma'lumotning noyob id si", "Har doim 1"], a: 1,
      why: "key noyob va doimiy bo'lishi kerak. Math.random() har chizishda o'zgaradi." }
  ],
  "r:conditional": [
    { q: "xabarlar = 0 bo'lsa, ekranda nima chiqadi?", code: `{xabarlar > 0 && <b>{xabarlar} ta yangi</b>}`, o: ["0", "Hech narsa", "0 ta yangi"], a: 1,
      why: "0 > 0 — false, && dan keyingi qism ko'rsatilmaydi." },
    { q: "Ekranda nima chiqadi?", code: `{0 && <b>Yangi</b>}`, o: ["Hech narsa", "0", "Yangi"], a: 1,
      why: "Diqqat! 0 — \"yolg'on\" qiymat, lekin React uni ekranga chiqaradi. Shuning uchun soni > 0 deb yozing." },
    { q: "JSX ichida ikki variantdan birini ko'rsatish:", o: ["if / else", "shart ? A : B", "switch"], a: 1,
      why: "JSX ichida if yozib bo'lmaydi — ternary ishlatiladi." }
  ],
  "r:forms": [
    { q: "Controlled input uchun nima kerak?", o: ["Faqat value", "value va onChange", "Faqat id"], a: 1,
      why: "value — state'dan, onChange — state'ni yangilash uchun." },
    { q: "Input'ga yozilgan matn qayerda?", o: ["e.value", "e.target.value", "e.text"], a: 1,
      why: "e.target — hodisa sodir bo'lgan element (input), .value — uning qiymati." },
    { q: "value bor, lekin onChange yo'q bo'lsa:", o: ["Hammasi ishlaydi", "Input'ga yozib bo'lmaydi", "Sahifa qayta yuklanadi"], a: 1,
      why: "Qiymat state'ga bog'langan, lekin state hech qachon o'zgarmaydi." }
  ],
  "r:effect": [
    { q: "useEffect(fn, []) qachon ishlaydi?", o: ["Har chizishda", "Bir marta, komponent paydo bo'lganda", "Hech qachon"], a: 1,
      why: "Bo'sh massiv — bog'liqlik yo'q, demak faqat birinchi chizishdan keyin." },
    { q: "useEffect'dan qaytarilgan funksiya nima?", o: ["Xato", "Tozalash (cleanup) funksiyasi", "Yangi state"], a: 1,
      why: "Komponent yo'qolganda taymer va obunalarni yopish uchun." },
    { q: "Serverdan ma'lumot olish qayerda yoziladi?", o: ["return ichida", "useEffect ichida", "useState ichida"], a: 1,
      why: "Server so'rovi — side effect, u useEffect ichida bo'ladi." }
  ],
  "r:todo-app": [
    { q: "State'dagi massivga element qo'shishning to'g'ri usuli:", o: ["todos.push(x); setTodos(todos)", "setTodos([...todos, x])", "todos[todos.length] = x"], a: 1,
      why: "React yangi massivni kutadi. push eski massivni o'zgartiradi — React o'zgarishni sezmaydi." },
    { q: "Massivdan element o'chirish:", o: ["todos.filter((t) => t.id !== id)", "delete todos[id]", "todos.pop(id)"], a: 0,
      why: "filter o'chirilganidan tashqari hammasidan iborat yangi massiv qaytaradi." },
    { q: "Bu kod nima qiladi?", code: `setTodos(todos.map((t) =>
  t.id === id ? { ...t, bajarildi: true } : t
));`, o: ["Hamma vazifani o'chiradi", "Faqat bitta vazifani bajarildi deb belgilaydi", "Yangi vazifa qo'shadi"], a: 1,
      why: "map hammasini aylanadi, faqat id mos kelganini yangi obyekt bilan almashtiradi." }
  ],
  "r:vite": [
    { q: "Yangi React loyiha yaratish:", o: ["npm create vite@latest", "react new app", "git create react"], a: 0,
      why: "Vite — tez va zamonaviy loyiha asbobi." },
    { q: "React qaysi faylda #root ga ulanadi?", o: ["App.jsx", "main.jsx", "package.json"], a: 1,
      why: "main.jsx — createRoot(...).render(<App />)." },
    { q: "Tayyor loyihani internetga chiqarishdan oldin:", o: ["npm run dev", "npm run build", "npm install"], a: 1,
      why: "build — optimallashtirilgan fayllarni dist/ papkasiga yig'adi." }
  ]
};
