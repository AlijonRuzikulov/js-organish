// Darslar (1-qism): boshlovchilar uchun asoslar.
// Har bir dars: sections — o'qish uchun qismlar, real — real loyihadagi misol,
// exercise — mashq (test — "✓ Tekshirish" bosilganda bajariladigan tekshiruv).
window.LESSONS = window.LESSONS || [];

window.LESSONS.push(
  // ---------------------------------------------------------------- 1
  {
    id: "intro",
    title: "JavaScript nima? console.log",
    emoji: "👋",
    minutes: 5,
    project: "counter",
    intro: "Saytni odamga o'xshatsak: <b>HTML</b> — skelet, <b>CSS</b> — kiyim va tashqi ko'rinish, <b>JavaScript</b> esa — miya. Tugma bosilganda nimadir sodir bo'lishi, raqam o'zgarishi, oyna ochilishi — bularning hammasi JavaScript.",
    sections: [
      {
        h: "Birinchi buyruq: console.log",
        html: "<p><code>console.log()</code> — qavs ichidagi narsani <b>konsolga</b> chiqaradi. Konsol — dasturchining \"daftari\": u yerda kod nima qilayotganini ko'rasiz. Oddiy foydalanuvchi uni ko'rmaydi.</p><p>Matnlar doim qo'shtirnoq ichida yoziladi: <code>\"salom\"</code> yoki <code>'salom'</code>.</p>",
        code: `console.log("Salom, dunyo!");
console.log("Men JavaScript o'rganyapman");
console.log(2 + 3);`
      },
      {
        h: "Izohlar (komentariya)",
        html: "<p><code>//</code> dan keyin yozilgan narsa <b>izoh</b> — kompyuter uni o'qimaydi. Izohlar odamlar uchun: kod nima qilishini tushuntirish uchun yoziladi.</p>",
        code: `// Bu qator bajarilmaydi
console.log("Bu esa bajariladi"); // qator oxirida ham izoh yozish mumkin`
      },
      {
        h: "Har bir buyruq — yangi qatorda",
        html: "<p>Kompyuter kodni <b>yuqoridan pastga</b>, qatorma-qator bajaradi. Buyruq oxiriga <code>;</code> qo'yish odat tusiga kirgan.</p>",
        code: `console.log("1-qadam: uyg'ondim");
console.log("2-qadam: nonushta qildim");
console.log("3-qadam: JS o'rganishga o'tirdim 💻");`
      }
    ],
    real: {
      title: "Dasturchilar xatoni qanday topadi?",
      html: "<p>Real loyihalarda <code>console.log</code> eng ko'p ishlatiladigan \"tergovchi\" asbob. Masalan, onlayn do'konda savatcha summasi noto'g'ri chiqsa, dasturchi har bir qadamni konsolga chiqarib, xato qayerda ekanini topadi. Brauzerda <kbd>F12</kbd> bosib, istalgan saytning konsolini ko'rishingiz mumkin.</p>",
      code: `console.log("Savatchaga qo'shildi: Telefon");
console.log("Narxi:", 2500000);
console.warn("Omborda faqat 1 ta qoldi!");
console.error("To'lov amalga oshmadi");`
    },
    exercise: {
      task: "<ol><li>Konsolga aynan <code>Salom, dunyo!</code> matnini chiqaring.</li><li>Keyingi qatorda o'z ismingizni chiqaring.</li></ol>",
      starter: `// Shu yerga yozing 👇
`,
      hint: "Matnni qo'shtirnoq ichiga yozing: <code>console.log(\"Salom, dunyo!\");</code>",
      solution: `console.log("Salom, dunyo!");
console.log("Alijon");`,
      test: `assert(logs.includes("Salom, dunyo!"), "Konsolda aynan \\"Salom, dunyo!\\" matni topilmadi (katta-kichik harf va belgilarni tekshiring)");
assert(logs.length >= 2, "Ikkinchi console.log da ismingizni ham chiqaring");`
    }
  },

  // ---------------------------------------------------------------- 2
  {
    id: "variables",
    title: "O'zgaruvchilar: let va const",
    emoji: "📦",
    minutes: 7,
    project: "counter",
    intro: "O'zgaruvchi — bu <b>nomi yozilgan quti</b>. Qutiga ma'lumot solib qo'yasiz va keyin uni nomi orqali ishlatasiz.",
    sections: [
      {
        h: "let — qiymati o'zgaradigan quti",
        html: "<p><code>let</code> bilan yaratilgan o'zgaruvchining qiymatini keyin o'zgartirish mumkin.</p>",
        code: `let ball = 0;
console.log(ball); // 0

ball = 10;         // yangi qiymat
console.log(ball); // 10

ball = ball + 5;   // eski qiymatga 5 qo'shamiz
console.log(ball); // 15`
      },
      {
        h: "const — o'zgarmas quti",
        html: "<p><code>const</code> bilan yaratilgan qiymatni qayta tayinlab bo'lmaydi. <b>Qoida:</b> avval doim <code>const</code> yozing, qiymat o'zgarishi kerak bo'lsagina <code>let</code> ishlating.</p>",
        code: `const ism = "Dilnoza";
const tugilganYil = 2004;
console.log(ism, tugilganYil);

// ism = "Aziz"; // ❌ Xato beradi: const ni o'zgartirib bo'lmaydi`
      },
      {
        h: "Nom berish qoidalari",
        html: "<ul><li>Nom harf, <code>_</code> yoki <code>$</code> bilan boshlanadi (raqam bilan emas).</li><li>Bo'sh joy bo'lmaydi. Bir necha so'z <b>camelCase</b> bilan yoziladi: <code>foydalanuvchiIsmi</code>, <code>jamiNarx</code>.</li><li>Nom ma'noli bo'lsin: <code>x</code> emas, <code>narx</code>.</li></ul>",
        code: `let jamiNarx = 0;      // ✅ yaxshi
let savatdagiSoni = 3; // ✅ yaxshi
// let 2narx = 5;      // ❌ raqam bilan boshlanmaydi
// let jami narx = 5;  // ❌ bo'sh joy bo'lmaydi
console.log(jamiNarx, savatdagiSoni);`
      },
      {
        h: "Qisqa yozuvlar",
        html: "<p>Real kodda bularni juda ko'p uchratasiz: <code>+=</code>, <code>-=</code>, <code>++</code>, <code>--</code>.</p>",
        code: `let likes = 120;
likes += 1;  // likes = likes + 1
likes++;     // yana 1 ga oshirish
likes -= 2;  // 2 ga kamaytirish
console.log(likes); // 120`
      }
    ],
    real: {
      title: "Instagram'dagi \"like\" va do'kondagi savatcha",
      html: "<p>Har bir saytda ma'lumotlar o'zgaruvchilarda saqlanadi. Postga like bosganingizda <code>likes</code> o'zgaruvchisi 1 ga oshadi, onlayn do'konda esa narx va soni o'zgaruvchilarda turadi:</p>",
      code: `const mahsulot = "Simsiz quloqchin";
const narx = 250000;
let soni = 1;

soni++; // foydalanuvchi "+" tugmasini bosdi
const jami = narx * soni;

console.log(mahsulot, "x", soni, "=", jami, "so'm");`
    },
    exercise: {
      task: "<ol><li><code>const</code> bilan <code>ism</code> o'zgaruvchisini yarating va unga ismingizni yozing.</li><li><code>let</code> bilan <code>ball</code> yarating, qiymati <code>10</code> bo'lsin.</li><li>Keyingi qatorda <code>ball</code> ga <code>5</code> qo'shing (<code>+=</code> bilan).</li><li><code>ism</code> va <code>ball</code> ni konsolga chiqaring.</li></ol>",
      starter: `// 1. ism

// 2. ball

// 3. ball ga 5 qo'shing

// 4. konsolga chiqaring
`,
      hint: "<code>const ism = \"Ali\";</code> → <code>let ball = 10;</code> → <code>ball += 5;</code> → <code>console.log(ism, ball);</code>",
      solution: `const ism = "Alijon";
let ball = 10;
ball += 5;
console.log(ism, ball);`,
      test: `assert(typeof ism === "string" && ism.trim().length > 0, "ism — bo'sh bo'lmagan matn bo'lishi kerak (qo'shtirnoq ichida)");
assert(/const\\s+ism\\b/.test(code), "ism ni const bilan yarating");
assert(/let\\s+ball\\b/.test(code), "ball ni let bilan yarating");
assert(ball === 15, "ball 15 bo'lishi kerak edi, hozir: " + ball);
assert(logs.length > 0, "Natijani console.log bilan chiqaring");`
    }
  },

  // ---------------------------------------------------------------- 3
  {
    id: "types",
    title: "Ma'lumot turlari va matnlar",
    emoji: "🔤",
    minutes: 8,
    project: "color-flipper",
    intro: "Qutilarga turli narsalar solinadi: son, matn, ha/yo'q javobi. JavaScript bularni <b>turlar</b> deb ataydi.",
    sections: [
      {
        h: "Asosiy turlar",
        html: "<ul><li><b>number</b> — son: <code>25</code>, <code>3.14</code>, <code>-7</code></li><li><b>string</b> — matn: <code>\"salom\"</code></li><li><b>boolean</b> — rost/yolg'on: <code>true</code> yoki <code>false</code></li><li><b>undefined</b> — qiymat hali berilmagan</li><li><b>null</b> — ataylab \"bo'sh\" qilingan</li></ul><p><code>typeof</code> qiymat turini aytib beradi.</p>",
        code: `console.log(typeof 25);         // number
console.log(typeof "salom");    // string
console.log(typeof true);       // boolean
let bosh;
console.log(typeof bosh);       // undefined`
      },
      {
        h: "Matnlarni birlashtirish va template literal",
        html: "<p>Matnlarni <code>+</code> bilan qo'shish mumkin. Lekin zamonaviy usul — <b>template literal</b>: matn <code>`</code> (backtick, <kbd>Esc</kbd> tagidagi tugma) ichida yoziladi, o'zgaruvchi esa <code>${...}</code> ichiga qo'yiladi.</p>",
        code: `const ism = "Madina";
const yosh = 20;

// eski usul
console.log("Salom, " + ism + "! Siz " + yosh + " yoshdasiz.");

// zamonaviy usul ✨
console.log(\`Salom, \${ism}! Siz \${yosh} yoshdasiz.\`);
console.log(\`Keyingi yil \${yosh + 1} yoshga kirasiz\`);`
      },
      {
        h: "Diqqat: \"5\" + 3",
        html: "<p>Agar biri matn bo'lsa, <code>+</code> sonlarni qo'shmaydi — <b>yopishtiradi</b>. Formadan kelgan qiymatlar doim matn bo'ladi, shuning uchun ularni <code>Number()</code> bilan songa aylantiring.</p>",
        code: `console.log("5" + 3);         // "53" 😮
console.log(Number("5") + 3); // 8 ✅
console.log("5" * 3);         // 15 (bu yerda avtomatik songa aylanadi)`
      },
      {
        h: "Matn bilan foydali amallar",
        html: "<p>Matnlarning o'z \"metodlari\" bor — nuqtadan keyin yoziladi.</p>",
        code: `const xabar = "  JavaScript Zo'r  ";
console.log(xabar.length);        // uzunligi
console.log(xabar.trim());        // chetdagi bo'sh joylarni olib tashlaydi
console.log(xabar.toUpperCase()); // KATTA HARFLAR
console.log(xabar.includes("Zo'r")); // true`
      }
    ],
    real: {
      title: "Telegram bot xabari va narxni chiroyli yozish",
      html: "<p>Bot sizga \"Salom, Ali! Sizda 3 ta yangi buyurtma bor\" deb yozsa — bu template literal. Narxlarni <code>2 500 000 so'm</code> ko'rinishida chiqarish uchun esa <code>toLocaleString</code> ishlatiladi:</p>",
      code: `const mijoz = "Ali";
const buyurtmalar = 3;
const narx = 2500000;

console.log(\`Salom, \${mijoz}! Sizda \${buyurtmalar} ta yangi buyurtma bor.\`);
console.log(\`Jami: \${narx.toLocaleString("ru-RU")} so'm\`);`
    },
    exercise: {
      task: "<p>Berilgan <code>ism</code> va <code>xabarlar</code> o'zgaruvchilaridan foydalanib, template literal bilan <code>matn</code> o'zgaruvchisini yarating:</p><p><code>Salom, Ali! Sizda 3 ta yangi xabar bor.</code></p><p>Ism va son o'zgaruvchilardan olinsin (qo'lda yozmang!). So'ng <code>matn</code> ni konsolga chiqaring.</p>",
      starter: `const ism = "Ali";
const xabarlar = 3;

// matn ni shu yerda yarating 👇
`,
      hint: "<code>const matn = `Salom, ${ism}! Sizda ${xabarlar} ta yangi xabar bor.`;</code>",
      solution: `const ism = "Ali";
const xabarlar = 3;

const matn = \`Salom, \${ism}! Sizda \${xabarlar} ta yangi xabar bor.\`;
console.log(matn);`,
      test: `assert(typeof matn === "string", "matn o'zgaruvchisi topilmadi");
assert(matn === "Salom, " + ism + "! Sizda " + xabarlar + " ta yangi xabar bor.", "matn kutilganidan farq qiladi. Hozir: \\"" + matn + "\\"");
assert(code.includes("\${ism}") && code.includes("\${xabarlar}"), "Ism va sonni \${ism} va \${xabarlar} orqali qo'ying");`
    }
  },

  // ---------------------------------------------------------------- 4
  {
    id: "functions",
    title: "Funksiyalar",
    emoji: "⚙️",
    minutes: 9,
    project: "calculator",
    intro: "Funksiya — bu <b>retsept</b>. Bir marta yozib qo'yasiz, keyin xohlagancha marta ishlatasiz. Unga \"masalliq\" (parametr) berasiz, u sizga \"taom\" (natija) qaytaradi.",
    sections: [
      {
        h: "Funksiya yaratish va chaqirish",
        html: "<p><code>function</code> so'zi, nomi, qavs ichida parametrlar va <code>{ }</code> ichida bajariladigan kod. Funksiya <b>chaqirilgandagina</b> ishlaydi.</p>",
        code: `function salomlash(ism) {
  console.log(\`Salom, \${ism}!\`);
}

salomlash("Aziz");   // chaqiramiz
salomlash("Malika"); // yana chaqiramiz`
      },
      {
        h: "return — natija qaytarish",
        html: "<p><code>return</code> funksiyadan qiymat qaytaradi. Uni o'zgaruvchiga saqlash yoki boshqa joyda ishlatish mumkin. <code>return</code> dan keyingi kod bajarilmaydi.</p>",
        code: `function kvadrat(son) {
  return son * son;
}

const natija = kvadrat(7);
console.log(natija);            // 49
console.log(kvadrat(3) + 1);    // 10`
      },
      {
        h: "Bir nechta parametr",
        html: "<p>Parametrlar vergul bilan ajratiladi. Ularning tartibi muhim.</p>",
        code: `function toliqIsm(ism, familiya) {
  return ism + " " + familiya;
}
console.log(toliqIsm("Alisher", "Navoiy"));`
      },
      {
        h: "Arrow (o'q) funksiya",
        html: "<p>Zamonaviy kodda funksiyalar ko'pincha qisqa <b>arrow</b> ko'rinishda yoziladi: <code>=&gt;</code>. Agar tanasi bitta ifoda bo'lsa, <code>return</code> va <code>{ }</code> shart emas.</p>",
        code: `const ikkiBaravar = (son) => son * 2;
const qoshish = (a, b) => a + b;

console.log(ikkiBaravar(21)); // 42
console.log(qoshish(2, 3));   // 5`
      }
    ],
    real: {
      title: "Savatcha summasini hisoblash",
      html: "<p>Real loyihada bir xil hisob-kitob ko'p joyda kerak bo'ladi: savatchada, buyurtma sahifasida, chekda. Uni funksiyaga chiqarib qo'yiladi va hamma joyda shu bitta funksiya ishlatiladi. Xato bo'lsa — faqat bir joyda tuzatiladi.</p>",
      code: `function jamiNarx(narx, soni, chegirmaFoiz = 0) {
  const summa = narx * soni;
  const chegirma = summa * chegirmaFoiz / 100;
  return summa - chegirma;
}

console.log(jamiNarx(120000, 2));      // 240000
console.log(jamiNarx(120000, 2, 10));  // 216000 (10% chegirma)`
    },
    exercise: {
      task: "<p><code>jami</code> nomli funksiya yozing: u <code>narx</code> va <code>soni</code> parametrlarini olib, ularning ko'paytmasini <b>qaytarsin</b> (<code>return</code>).</p><p>Masalan: <code>jami(1000, 3)</code> → <code>3000</code></p>",
      starter: `function jami(narx, soni) {
  // shu yerda natijani qaytaring
}

console.log(jami(1000, 3));`,
      hint: "Funksiya ichida <code>return narx * soni;</code> deb yozing.",
      solution: `function jami(narx, soni) {
  return narx * soni;
}

console.log(jami(1000, 3));`,
      test: `assert(typeof jami === "function", "jami nomli funksiya topilmadi");
assert(jami(1000, 3) === 3000, "jami(1000, 3) 3000 qaytarishi kerak, hozir: " + jami(1000, 3));
assert(jami(25000, 2) === 50000, "jami(25000, 2) 50000 qaytarishi kerak");
assert(jami(5, 0) === 0, "jami(5, 0) 0 qaytarishi kerak");`
    }
  }
);
