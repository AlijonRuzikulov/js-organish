// Darslar (2-qism)
window.LESSONS = window.LESSONS || [];

window.LESSONS.push(
  // ---------------------------------------------------------------- 5
  {
    id: "conditions",
    title: "Shartlar: if / else",
    emoji: "🔀",
    minutes: 9,
    project: "quiz",
    intro: "Dastur ham odamga o'xshab qaror qabul qiladi: <i>\"Agar yomg'ir yog'sa — soyabon olaman, aks holda — yo'q\"</i>. Buning uchun <code>if / else</code> ishlatiladi.",
    sections: [
      {
        h: "Taqqoslash",
        html: "<p>Taqqoslash natijasi doim <code>true</code> yoki <code>false</code> bo'ladi.</p><ul><li><code>===</code> teng, <code>!==</code> teng emas</li><li><code>&gt;</code> katta, <code>&lt;</code> kichik, <code>&gt;=</code>, <code>&lt;=</code></li></ul><p>⚠️ Tenglikni doim <b>uchta</b> <code>===</code> bilan tekshiring (ikkita <code>==</code> turlarni aralashtirib yuboradi).</p>",
        code: `console.log(5 > 3);       // true
console.log(10 === 10);   // true
console.log("5" === 5);   // false (turi har xil)
console.log("5" == 5);    // true 😬 — shuning uchun === ishlating`
      },
      {
        h: "if, else if, else",
        html: "<p>Shartlar yuqoridan pastga tekshiriladi. Birinchi <code>true</code> bo'lgan blok bajariladi, qolganlari o'tkazib yuboriladi.</p>",
        code: `const ball = 78;

if (ball >= 86) {
  console.log("A'lo 🏆");
} else if (ball >= 71) {
  console.log("Yaxshi 👍");
} else if (ball >= 56) {
  console.log("Qoniqarli");
} else {
  console.log("Qayta topshirish kerak");
}`
      },
      {
        h: "Va (&&), Yoki (||), Inkor (!)",
        html: "<ul><li><code>a &amp;&amp; b</code> — ikkalasi ham rost bo'lsa</li><li><code>a || b</code> — kamida bittasi rost bo'lsa</li><li><code>!a</code> — teskarisi</li></ul>",
        code: `const yosh = 19;
const guvohnomaBor = true;

if (yosh >= 18 && guvohnomaBor) {
  console.log("Mashina hayday olasiz 🚗");
}

const damOlish = !false;
console.log(damOlish); // true`
      },
      {
        h: "Qisqa shart: ternary",
        html: "<p><code>shart ? agar_rost : agar_yolgon</code> — kichik qarorlar uchun bir qatorli <code>if</code>.</p>",
        code: `const onlayn = true;
const holat = onlayn ? "🟢 Onlayn" : "⚪ Oflayn";
console.log(holat);`
      }
    ],
    real: {
      title: "Bepul yetkazib berish va login tekshiruvi",
      html: "<p>Onlayn do'konlarda \"200 000 so'mdan ortiq xarid qilsangiz — yetkazib berish bepul\" degan yozuvni ko'rgansiz. Bu oddiy <code>if</code>. Login sahifasi ham shart bilan ishlaydi:</p>",
      code: `function yetkazishNarxi(summa) {
  if (summa >= 200000) return 0;
  return 15000;
}
console.log(yetkazishNarxi(250000)); // 0
console.log(yetkazishNarxi(90000));  // 15000

const parol = "12345";
if (parol.length < 8) {
  console.warn("Parol kamida 8 ta belgidan iborat bo'lishi kerak");
}`
    },
    exercise: {
      task: "<p><code>baho</code> funksiyasini yozing. U <code>ball</code> qabul qilib quyidagini qaytarsin:</p><ul><li>86 va undan yuqori → <code>\"A'lo\"</code></li><li>71–85 → <code>\"Yaxshi\"</code></li><li>56–70 → <code>\"Qoniqarli\"</code></li><li>55 va past → <code>\"Qoniqarsiz\"</code></li></ul>",
      starter: `function baho(ball) {
  // if / else if / else bilan yozing

}

console.log(baho(90)); // A'lo
console.log(baho(60)); // Qoniqarli`,
      hint: "Kattasidan boshlang: <code>if (ball >= 86) return \"A'lo\";</code> keyin <code>if (ball >= 71) return \"Yaxshi\";</code> va hokazo. Oxirida <code>return \"Qoniqarsiz\";</code>",
      solution: `function baho(ball) {
  if (ball >= 86) {
    return "A'lo";
  } else if (ball >= 71) {
    return "Yaxshi";
  } else if (ball >= 56) {
    return "Qoniqarli";
  } else {
    return "Qoniqarsiz";
  }
}

console.log(baho(90)); // A'lo
console.log(baho(60)); // Qoniqarli`,
      test: `assert(typeof baho === "function", "baho funksiyasi topilmadi");
const cases = [[100, "A'lo"], [86, "A'lo"], [85, "Yaxshi"], [71, "Yaxshi"], [70, "Qoniqarli"], [56, "Qoniqarli"], [55, "Qoniqarsiz"], [0, "Qoniqarsiz"]];
for (const [b, kutilgan] of cases) {
  const r = baho(b);
  assert(r === kutilgan, "baho(" + b + ") \\"" + kutilgan + "\\" qaytarishi kerak, hozir: " + JSON.stringify(r));
}`
    }
  },

  // ---------------------------------------------------------------- 6
  {
    id: "arrays",
    title: "Massivlar (ro'yxatlar)",
    emoji: "📚",
    minutes: 8,
    project: "todo",
    intro: "Bitta qutiga bitta narsa sig'adi. 100 ta mahsulotni saqlash uchun 100 ta o'zgaruvchi ochmaymiz — <b>massiv</b> (ro'yxat) ishlatamiz.",
    sections: [
      {
        h: "Massiv yaratish va indeks",
        html: "<p>Massiv <code>[ ]</code> ichida, vergul bilan yoziladi. Har bir elementning <b>indeksi</b> (tartib raqami) bor va u <b>0 dan</b> boshlanadi!</p>",
        code: `const mevalar = ["olma", "anor", "uzum"];

console.log(mevalar[0]);      // olma  (birinchisi — 0!)
console.log(mevalar[2]);      // uzum
console.log(mevalar.length);  // 3 ta element
console.log(mevalar[mevalar.length - 1]); // oxirgisi`
      },
      {
        h: "Qo'shish va olib tashlash",
        html: "<ul><li><code>push()</code> — oxiriga qo'shadi</li><li><code>pop()</code> — oxirgisini olib tashlaydi</li><li><code>unshift()</code> — boshiga qo'shadi</li><li><code>shift()</code> — birinchisini olib tashlaydi</li></ul><p><code>const</code> massivning <b>ichini</b> o'zgartirishga ruxsat beradi — faqat butunlay boshqa massiv tayinlab bo'lmaydi.</p>",
        code: `const savat = ["non", "sut"];
savat.push("tuxum");
console.log(savat);    // ["non","sut","tuxum"]

savat.pop();
console.log(savat);    // ["non","sut"]

savat.unshift("choy");
console.log(savat);    // ["choy","non","sut"]`
      },
      {
        h: "Qidirish",
        html: "<p><code>includes()</code> — bormi yo'qmi (<code>true/false</code>), <code>indexOf()</code> — qaysi o'rinda (<code>-1</code> = topilmadi).</p>",
        code: `const shaharlar = ["Toshkent", "Samarqand", "Buxoro"];
console.log(shaharlar.includes("Buxoro"));   // true
console.log(shaharlar.indexOf("Samarqand")); // 1
console.log(shaharlar.indexOf("Xiva"));      // -1`
      }
    ],
    real: {
      title: "Todo ro'yxat, savatcha, pleylist",
      html: "<p>Atrofingizdagi deyarli hamma ro'yxat — massiv: Telegram'dagi chatlar, Spotify'dagi qo'shiqlar, do'kondagi mahsulotlar. Masalan, \"Vazifa qo'shish\" tugmasi bosilganda aslida shu sodir bo'ladi:</p>",
      code: `const vazifalar = ["Dars qilish", "Sport"];

function vazifaQosh(matn) {
  vazifalar.push(matn);
  console.log(\`"\${matn}" qo'shildi. Jami: \${vazifalar.length} ta\`);
}

vazifaQosh("Kitob o'qish");
vazifaQosh("Loyiha yozish");
console.log(vazifalar);`
    },
    exercise: {
      task: "<ol><li><code>mevalar</code> massivining oxiriga <code>\"uzum\"</code> qo'shing.</li><li><code>soni</code> o'zgaruvchisiga massiv uzunligini yozing (<code>length</code> orqali, qo'lda 3 deb emas!).</li><li><code>birinchi</code> o'zgaruvchisiga massivning birinchi elementini yozing.</li></ol>",
      starter: `const mevalar = ["olma", "anor"];

// 1. "uzum" qo'shing

// 2. soni

// 3. birinchi

// Tayyor bo'lgach, keyingi qatordagi // ni olib tashlang:
// console.log(mevalar, soni, birinchi);`,
      hint: "<code>mevalar.push(\"uzum\");</code>, <code>const soni = mevalar.length;</code>, <code>const birinchi = mevalar[0];</code>",
      solution: `const mevalar = ["olma", "anor"];

mevalar.push("uzum");
const soni = mevalar.length;
const birinchi = mevalar[0];

console.log(mevalar, soni, birinchi);`,
      test: `assert(Array.isArray(mevalar), "mevalar massivi topilmadi");
assert(mevalar[mevalar.length - 1] === "uzum", "Massivning oxirgi elementi \\"uzum\\" bo'lishi kerak");
assert(mevalar.length === 3, "Massivda 3 ta element bo'lishi kerak, hozir: " + mevalar.length);
assert(soni === mevalar.length, "soni massiv uzunligiga teng bo'lishi kerak");
assert(/mevalar\\.length/.test(code), "soni ni mevalar.length orqali hisoblang");
assert(birinchi === "olma", "birinchi = mevalar[0] bo'lishi kerak");`
    }
  },

  // ---------------------------------------------------------------- 7
  {
    id: "loops",
    title: "Sikllar va massiv metodlari",
    emoji: "🔁",
    minutes: 10,
    project: "todo",
    intro: "Ro'yxatdagi har bir element bilan bir xil ish qilish kerakmi? Qo'lda 100 marta yozmaymiz — <b>sikl</b> buni o'zi takrorlaydi.",
    sections: [
      {
        h: "for sikli",
        html: "<p>Klassik <code>for</code> uch qismdan iborat: <code>boshlanish; shart; qadam</code>. Shart <code>true</code> ekan, sikl aylanadi.</p>",
        code: `for (let i = 1; i <= 5; i++) {
  console.log(\`\${i}-qadam\`);
}`
      },
      {
        h: "for...of va forEach",
        html: "<p>Massiv elementlarini birma-bir aylanib chiqishning qulay usullari:</p>",
        code: `const ismlar = ["Ali", "Vali", "Gani"];

for (const ism of ismlar) {
  console.log("Salom,", ism);
}

ismlar.forEach((ism, index) => {
  console.log(index + 1, ism);
});`
      },
      {
        h: "map — har birini o'zgartirish",
        html: "<p><code>map</code> har bir elementdan <b>yangi</b> qiymat yasab, yangi massiv qaytaradi.</p>",
        code: `const narxlar = [10000, 25000, 40000];
const chegirmali = narxlar.map((narx) => narx * 0.9);
console.log(chegirmali); // [9000, 22500, 36000]`
      },
      {
        h: "filter — saralab olish",
        html: "<p><code>filter</code> faqat shartga mos elementlarni qoldiradi.</p>",
        code: `const yoshlar = [12, 25, 17, 30, 8];
const kattalar = yoshlar.filter((y) => y >= 18);
console.log(kattalar); // [25, 30]`
      },
      {
        h: "Yig'indini hisoblash",
        html: "<p>Eng ko'p uchraydigan vazifa: hammasini qo'shib chiqish. Buni sikl bilan ham, <code>reduce</code> bilan ham qilsa bo'ladi.</p>",
        code: `const sonlar = [5, 10, 15];

let jami = 0;
for (const son of sonlar) {
  jami += son;
}
console.log(jami); // 30

const jami2 = sonlar.reduce((acc, son) => acc + son, 0);
console.log(jami2); // 30`
      }
    ],
    real: {
      title: "Do'kondagi qidiruv va filtr",
      html: "<p>Uzum yoki OLX'da \"Narxi 1 mln dan arzon\" filtrini bosganingizda yoki qidiruvga so'z yozganingizda — orqada aynan <code>filter</code> ishlaydi:</p>",
      code: `const mahsulotlar = ["iPhone 15", "Samsung S24", "Xiaomi 14", "iPhone 13"];
const qidiruv = "iphone";

const natija = mahsulotlar.filter((m) =>
  m.toLowerCase().includes(qidiruv)
);
console.log(\`\${natija.length} ta topildi:\`, natija);`
    },
    exercise: {
      task: "<p>Berilgan <code>narxlar</code> massivi bilan:</p><ol><li><code>jami</code> — barcha narxlar yig'indisi (sikl yoki <code>reduce</code> bilan).</li><li><code>qimmatlar</code> — faqat <code>10000</code> dan katta narxlar (<code>filter</code> bilan).</li></ol>",
      starter: `const narxlar = [12000, 5000, 30000, 8000];

// 1. jami
let jami = 0;


// 2. qimmatlar


// Tayyor bo'lgach, keyingi qatordagi // ni olib tashlang:
// console.log(jami, qimmatlar);`,
      hint: "<code>for (const n of narxlar) { jami += n; }</code> va <code>const qimmatlar = narxlar.filter((n) =&gt; n &gt; 10000);</code>",
      solution: `const narxlar = [12000, 5000, 30000, 8000];

let jami = 0;
for (const narx of narxlar) {
  jami += narx;
}

const qimmatlar = narxlar.filter((narx) => narx > 10000);

console.log(jami, qimmatlar);`,
      test: `assert(jami === 55000, "jami 55000 bo'lishi kerak, hozir: " + jami);
assert(Array.isArray(qimmatlar), "qimmatlar massiv bo'lishi kerak");
assert(JSON.stringify(qimmatlar) === "[12000,30000]", "qimmatlar [12000, 30000] bo'lishi kerak, hozir: " + JSON.stringify(qimmatlar));
assert(/filter/.test(code), "qimmatlar uchun filter metodini ishlating");`
    }
  },

  // ---------------------------------------------------------------- 8
  {
    id: "objects",
    title: "Obyektlar",
    emoji: "🧱",
    minutes: 9,
    project: "quiz",
    intro: "Massiv — tartiblangan ro'yxat. <b>Obyekt</b> esa bitta narsaning <b>xususiyatlari</b>: foydalanuvchining ismi, yoshi, shahri. Har bir qiymatning nomi (kaliti) bo'ladi.",
    sections: [
      {
        h: "Obyekt yaratish",
        html: "<p>Obyekt <code>{ }</code> ichida <code>kalit: qiymat</code> juftliklari bilan yoziladi. Qiymatga nuqta orqali murojaat qilinadi.</p>",
        code: `const user = {
  ism: "Sardor",
  yosh: 22,
  shahar: "Namangan",
  talaba: true
};

console.log(user.ism);       // Sardor
console.log(user["shahar"]); // Namangan (ikkinchi usul)`
      },
      {
        h: "O'zgartirish va qo'shish",
        html: "<p>Mavjud kalitni o'zgartirish yoki yangisini qo'shish uchun shunchaki qiymat tayinlaysiz.</p>",
        code: `const user = { ism: "Sardor", yosh: 22 };
user.yosh = 23;              // o'zgartirish
user.email = "s@mail.uz";    // yangi kalit qo'shish
delete user.email;           // o'chirish
console.log(user);`
      },
      {
        h: "Obyektlar massivi",
        html: "<p>Real ma'lumotlar ko'pincha shunday ko'rinishda bo'ladi: har bir element — obyekt.</p>",
        code: `const talabalar = [
  { ism: "Ali", ball: 90 },
  { ism: "Zarina", ball: 75 },
  { ism: "Bobur", ball: 60 }
];

talabalar.forEach((t) => console.log(\`\${t.ism}: \${t.ball}\`));

const alochilar = talabalar.filter((t) => t.ball >= 86);
console.log("A'lochilar:", alochilar.map((t) => t.ism));`
      },
      {
        h: "Metod — obyekt ichidagi funksiya",
        html: "<p>Obyekt ichida funksiya ham bo'lishi mumkin. <code>this</code> — \"shu obyekt\" degani.</p>",
        code: `const hisob = {
  egasi: "Laylo",
  balans: 50000,
  toldirish(summa) {
    this.balans += summa;
    console.log(\`\${this.egasi} balansi: \${this.balans} so'm\`);
  }
};
hisob.toldirish(20000);`
      }
    ],
    real: {
      title: "Serverdan keladigan ma'lumot (JSON)",
      html: "<p>Sayt serverdan mahsulotlarni so'raganda, javob aynan obyektlar ko'rinishida keladi (bu format <b>JSON</b> deyiladi). Mahsulot kartochkasidagi nom, narx, rasm — hammasi obyektning kalitlari:</p>",
      code: `const javob = '{"id":7,"nomi":"Noutbuk","narx":8500000,"omborda":3}';
const mahsulot = JSON.parse(javob); // matn -> obyekt

console.log(mahsulot.nomi, "-", mahsulot.narx.toLocaleString("ru-RU"), "so'm");
console.log(mahsulot.omborda > 0 ? "✅ Sotuvda bor" : "❌ Tugagan");`
    },
    exercise: {
      task: "<ol><li><code>mahsulot</code> obyektini yarating: <code>nomi</code> — <code>\"Telefon\"</code>, <code>narx</code> — <code>3000000</code>, <code>mavjud</code> — <code>true</code>.</li><li>Chegirma bo'ldi: keyingi qatorda <code>narx</code> ni <code>2500000</code> ga o'zgartiring.</li><li>Konsolga <code>mahsulot.nomi</code> va <code>mahsulot.narx</code> ni chiqaring.</li></ol>",
      starter: `// 1. mahsulot obyekti


// 2. narxni o'zgartiring


// 3. konsolga chiqaring
`,
      hint: "<code>const mahsulot = { nomi: \"Telefon\", narx: 3000000, mavjud: true };</code> keyin <code>mahsulot.narx = 2500000;</code>",
      solution: `const mahsulot = {
  nomi: "Telefon",
  narx: 3000000,
  mavjud: true
};

mahsulot.narx = 2500000;

console.log(mahsulot.nomi, mahsulot.narx);`,
      test: `assert(typeof mahsulot === "object" && mahsulot !== null, "mahsulot obyekti topilmadi");
assert(mahsulot.nomi === "Telefon", "mahsulot.nomi \\"Telefon\\" bo'lishi kerak");
assert(mahsulot.mavjud === true, "mahsulot.mavjud true bo'lishi kerak");
assert(mahsulot.narx === 2500000, "narx 2500000 ga o'zgartirilishi kerak, hozir: " + mahsulot.narx);
assert(/3000000/.test(code), "Avval narxni 3000000 qilib yozing, keyin o'zgartiring");
assert(logs.length > 0, "Natijani konsolga chiqaring");`
    }
  }
);
