// 💡 Avtomatik takliflar (autocomplete) — barcha kod muharrirlari uchun.
// Yozish boshlanganda kalit so'zlar, buyruqlar va o'zingiz yaratgan nomlar taklif qilinadi.
// ↑ ↓ — tanlash, Enter / Tab — qo'yish, Esc — yopish. "|" — qo'yilgandan keyin kursor turadigan joy.
(window.JSO_PLUGINS = window.JSO_PLUGINS || []).push(function () {
  "use strict";

  const EDITORS = "#editor, #exEditor, #dfText, .code-block textarea";

  // [yozuv, qo'yiladigan matn, izoh, belgi]
  const K = "🔑", F = "ƒ", P = "▪", R = "⚛️";
  const GLOBALS = [
    ["const", "const ", "o'zgarmas o'zgaruvchi", K],
    ["let", "let ", "o'zgaruvchi", K],
    ["function", "function |() {\n  \n}", "funksiya yaratish", K],
    ["return", "return ", "natija qaytarish", K],
    ["if", "if (|) {\n  \n}", "shart", K],
    ["else", "else {\n  |\n}", "aks holda", K],
    ["else if", "else if (|) {\n  \n}", "boshqa shart", K],
    ["for", "for (let i = 0; i < |; i++) {\n  \n}", "sikl", K],
    ["for of", "for (const | of ) {\n  \n}", "massiv bo'ylab sikl", K],
    ["while", "while (|) {\n  \n}", "shart rost ekan takrorlash", K],
    ["switch", "switch (|) {\n  case :\n    break;\n  default:\n}", "ko'p variantli tanlov", K],
    ["true", "true", "rost", K],
    ["false", "false", "yolg'on", K],
    ["null", "null", "bo'sh qiymat", K],
    ["undefined", "undefined", "qiymat berilmagan", K],
    ["typeof", "typeof ", "qiymat turi", K],
    ["new", "new ", "yangi obyekt", K],
    ["class", "class | {\n  constructor() {\n  }\n}", "klass", K],
    ["async", "async ", "asinxron funksiya", K],
    ["await", "await ", "natijani kutish", K],
    ["try", "try {\n  |\n} catch (e) {\n  console.error(e);\n}", "xatoni ushlash", K],
    ["import", 'import { | } from "react";', "import (React)", K],
    ["export default", "export default ", "eksport", K],
    ["console.log", "console.log(|)", "konsolga chiqarish", F],
    ["console.error", "console.error(|)", "xatoni konsolga chiqarish", F],
    ["console.warn", "console.warn(|)", "ogohlantirish", F],
    ["document.querySelector", 'document.querySelector("|")', "elementni topish (#id, .klass)", F],
    ["document.querySelectorAll", 'document.querySelectorAll("|")', "hamma mos elementlar", F],
    ["document.getElementById", 'document.getElementById("|")', "id bo'yicha topish", F],
    ["document.createElement", 'document.createElement("|")', "yangi element yaratish", F],
    ["document.body", "document.body", "sahifa tanasi", P],
    ["document.title", "document.title", "sahifa sarlavhasi", P],
    ["setTimeout", "setTimeout(() => {\n  |\n}, 1000);", "bir marta, kechiktirib", F],
    ["setInterval", "setInterval(() => {\n  |\n}, 1000);", "har N ms da takrorlash", F],
    ["clearInterval", "clearInterval(|)", "intervalni to'xtatish", F],
    ["clearTimeout", "clearTimeout(|)", "taymerni bekor qilish", F],
    ["localStorage.setItem", 'localStorage.setItem("|", )', "xotiraga saqlash", F],
    ["localStorage.getItem", 'localStorage.getItem("|")', "xotiradan o'qish", F],
    ["localStorage.removeItem", 'localStorage.removeItem("|")', "xotiradan o'chirish", F],
    ["JSON.stringify", "JSON.stringify(|)", "obyekt → matn", F],
    ["JSON.parse", "JSON.parse(|)", "matn → obyekt", F],
    ["Math.random", "Math.random()", "0..1 tasodifiy son", F],
    ["Math.floor", "Math.floor(|)", "pastga yaxlitlash", F],
    ["Math.round", "Math.round(|)", "yaxlitlash", F],
    ["Math.max", "Math.max(|)", "eng kattasi", F],
    ["Math.min", "Math.min(|)", "eng kichigi", F],
    ["Number", "Number(|)", "songa aylantirish", F],
    ["String", "String(|)", "matnga aylantirish", F],
    ["Array.isArray", "Array.isArray(|)", "massivmi?", F],
    ["Object.keys", "Object.keys(|)", "obyekt kalitlari", F],
    ["alert", "alert(|)", "ogohlantirish oynasi", F],
    ["parseInt", "parseInt(|)", "butun songa aylantirish", F],
    // React
    ["useState", "useState(|)", "holat (state)", R],
    ["useEffect", "useEffect(() => {\n  |\n}, []);", "side effect", R],
    ["React.useState", "React.useState(|)", "holat (state)", R],
    ["React.useEffect", "React.useEffect(() => {\n  |\n}, []);", "side effect", R],
    ["ReactDOM.createRoot", 'ReactDOM.createRoot(document.getElementById("root")).render(<App />);', "React'ni ulash", R],
    ["className", 'className="|"', "JSX klass", R],
    ["onClick", "onClick={() => |}", "bosilganda", R],
    ["onChange", "onChange={(e) => |}", "o'zgarganda", R],
    ["onSubmit", "onSubmit={|}", "forma yuborilganda", R]
  ];

  // Nuqtadan keyin keladiganlar: element.addEventListener, massiv.map ...
  const MEMBERS = [
    ["addEventListener", 'addEventListener("|", () => {\n  \n});', "hodisani tinglash", F],
    ["removeEventListener", 'removeEventListener("|", )', "tinglashni to'xtatish", F],
    ["textContent", "textContent", "element matni", P],
    ["innerHTML", "innerHTML", "ichidagi HTML", P],
    ["value", "value", "input qiymati", P],
    ["style", "style.", "CSS uslubi", P],
    ["classList.add", 'classList.add("|")', "klass qo'shish", F],
    ["classList.remove", 'classList.remove("|")', "klassni olib tashlash", F],
    ["classList.toggle", 'classList.toggle("|")', "klassni almashtirish", F],
    ["classList.contains", 'classList.contains("|")', "klass bormi?", F],
    ["appendChild", "appendChild(|)", "ichiga qo'shish", F],
    ["append", "append(|)", "ichiga qo'shish", F],
    ["prepend", "prepend(|)", "boshiga qo'shish", F],
    ["remove", "remove()", "elementni o'chirish", F],
    ["querySelector", 'querySelector("|")', "ichidan topish", F],
    ["setAttribute", 'setAttribute("|", )', "atribut berish", F],
    ["dataset", "dataset.", "data-* atributlar", P],
    ["preventDefault", "preventDefault()", "standart harakatni to'xtatish", F],
    ["target", "target", "hodisa elementi", P],
    ["key", "key", "bosilgan tugma", P],
    ["length", "length", "uzunlik", P],
    ["push", "push(|)", "oxiriga qo'shish", F],
    ["pop", "pop()", "oxirgisini olish", F],
    ["shift", "shift()", "birinchisini olish", F],
    ["unshift", "unshift(|)", "boshiga qo'shish", F],
    ["forEach", "forEach((|) => {\n  \n});", "har biri uchun", F],
    ["map", "map((|) => )", "har biridan yangi massiv", F],
    ["filter", "filter((|) => )", "saralash", F],
    ["find", "find((|) => )", "birinchi moslini topish", F],
    ["reduce", "reduce((acc, |) => acc, 0)", "yig'ish", F],
    ["includes", "includes(|)", "bormi?", F],
    ["indexOf", "indexOf(|)", "o'rnini topish", F],
    ["slice", "slice(|)", "qismini olish", F],
    ["splice", "splice(|)", "o'chirish/qo'shish", F],
    ["join", 'join("|")', "massiv → matn", F],
    ["split", 'split("|")', "matn → massiv", F],
    ["sort", "sort(|)", "tartiblash", F],
    ["toUpperCase", "toUpperCase()", "KATTA harflar", F],
    ["toLowerCase", "toLowerCase()", "kichik harflar", F],
    ["trim", "trim()", "chetdagi bo'sh joylarni olib tashlash", F],
    ["padStart", "padStart(|, \"0\")", "boshini to'ldirish", F],
    ["toFixed", "toFixed(|)", "kasr xonalari", F],
    ["toString", "toString()", "matnga aylantirish", F],
    ["toLocaleString", 'toLocaleString("ru-RU")', "chiroyli son: 1 000 000", F],
    ["then", "then((|) => )", "Promise natijasi", F],
    ["log", "log(|)", "konsolga chiqarish", F],
    ["getContext", 'getContext("2d")', "canvas chizish", F]
  ];

  const KEYWORDS = new Set(GLOBALS.filter((g) => g[3] === K).map((g) => g[0]));

  // ---------- Popup ----------
  const box = document.createElement("div");
  box.className = "ac-box hidden";
  box.setAttribute("role", "listbox");
  document.body.appendChild(box);

  let ta = null;        // faol textarea
  let items = [];       // [{ label, insert, info, icon, from, to }]
  let sel = 0;

  const close = () => { box.classList.add("hidden"); items = []; };
  const isOpen = () => !box.classList.contains("hidden") && items.length > 0;

  // Monospace shrift uchun kursor koordinatasi
  const widths = new Map();
  function charW(cs) {
    const key = cs.fontSize + cs.fontFamily;
    if (!widths.has(key)) {
      const c = document.createElement("canvas").getContext("2d");
      c.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      widths.set(key, c.measureText("M").width || 8);
    }
    return widths.get(key);
  }
  function caretPoint(t, pos) {
    const v = t.value;
    const ls = v.lastIndexOf("\n", pos - 1) + 1;
    const col = v.slice(ls, pos).length;
    const row = v.slice(0, ls).split("\n").length - 1;
    const cs = getComputedStyle(t), r = t.getBoundingClientRect();
    const lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.6;
    return {
      x: r.left + (parseFloat(cs.borderLeftWidth) || 0) + (parseFloat(cs.paddingLeft) || 0) + col * charW(cs) - t.scrollLeft,
      y: r.top + (parseFloat(cs.borderTopWidth) || 0) + (parseFloat(cs.paddingTop) || 0) + (row + 1) * lh - t.scrollTop,
      lh
    };
  }

  function render() {
    box.innerHTML = items.map((it, i) =>
      `<div class="ac-item${i === sel ? " sel" : ""}" data-i="${i}" role="option">
        <span class="ac-icon">${it.icon}</span><span class="ac-label"></span><span class="ac-info"></span></div>`).join("") +
      `<div class="ac-hint">↑↓ tanlash · Enter / Tab — qo'yish · Esc — yopish</div>`;
    box.querySelectorAll(".ac-item").forEach((el, i) => {
      el.querySelector(".ac-label").textContent = items[i].label;
      el.querySelector(".ac-info").textContent = items[i].info;
    });
    const s = box.querySelector(".ac-item.sel");
    if (s) s.scrollIntoView({ block: "nearest" });
  }

  function place() {
    const p = caretPoint(ta, ta.selectionEnd);
    box.classList.remove("hidden");
    const bw = box.offsetWidth, bh = box.offsetHeight;
    let x = Math.min(p.x, window.innerWidth - bw - 8);
    let y = p.y + 4;
    if (y + bh > window.innerHeight - 8) y = p.y - p.lh - bh - 4; // pastga sig'masa — tepaga
    box.style.left = Math.max(8, x) + "px";
    box.style.top = Math.max(8, y) + "px";
  }

  function suggest(t, force) {
    ta = t;
    const pos = t.selectionEnd;
    if (pos !== t.selectionStart) return close();
    const v = t.value;
    const lineStart = v.lastIndexOf("\n", pos - 1) + 1;
    const before = v.slice(lineStart, pos);
    if (/\/\//.test(before)) return close();                 // izoh ichida emas
    const after = v[pos] || "";
    if (/[\w$]/.test(after)) return close();                 // so'z o'rtasida emas
    const m = before.match(/[A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*\.?$/);
    if (!m && !force) return close();
    const word = m ? m[0] : "";
    const from = pos - word.length;
    const out = [], seen = new Set();
    const add = (label, insert, info, icon, start) => {
      if (seen.has(label)) return;
      seen.add(label);
      out.push({ label, insert, info, icon, from: start, to: pos });
    };
    const starts = (a, b) => a.toLowerCase().startsWith(b.toLowerCase());

    // Yozilgan so'z allaqachon "tayyor" nom bo'lsa (kodda bor yoki aniq buyruq) — ro'yxat ochilmaydi,
    // shunda Enter tasodifan boshqa so'zni qo'yib yubormaydi.
    const seg = word.slice(word.lastIndexOf(".") + 1);
    const rest = v.slice(0, from) + v.slice(pos);
    const ownNames = new Set(rest.match(/[A-Za-z_$][\w$]{2,}/g) || []);
    const exact = (list, w) => list.some((x) => x[0] === w);
    if (!force && word && (ownNames.has(seg || word) || exact(GLOBALS, word) || (word.includes(".") && exact(MEMBERS, seg)))) return close();

    if (word.includes(".")) {
      GLOBALS.forEach(([l, ins, info, icon]) => { if (l.includes(".") && starts(l, word) && l !== word) add(l, ins, info, icon, from); });
      const segFrom = pos - seg.length;
      // document.querySelector topilgan bo'lsa, alohida "querySelector" ni takrorlamaymiz
      const covered = new Set(out.map((o) => o.label.slice(o.label.lastIndexOf(".") + 1)));
      if (seg !== "" || !out.length) {
        MEMBERS.forEach(([l, ins, info, icon]) => {
          if ((seg === "" || starts(l, seg)) && l !== seg && !covered.has(l)) add(l, ins, info, icon, segFrom);
        });
      }
    } else {
      if (word.length < 2 && !force) return close();
      GLOBALS.forEach(([l, ins, info, icon]) => { if (starts(l, word) && (force || l !== word)) add(l, ins, info, icon, from); });
      // kodingizdagi nomlar
      ownNames.forEach((name) => {
        if (name !== word && starts(name, word) && !KEYWORDS.has(name)) add(name, name, "kodingizdan", "📄", from);
      });
    }
    // aniq katta-kichik harf mosligi va qisqasi oldinda (bo'sh prefiksda — asl tartib)
    if (seg || word) out.sort((a, b) => {
      const ca = a.label.startsWith(word) ? 0 : 1, cb = b.label.startsWith(word) ? 0 : 1;
      return ca - cb || a.label.length - b.label.length;
    });
    items = out.slice(0, 8);
    if (!items.length) return close();
    sel = 0;
    render();
    place();
  }

  function accept(i) {
    const it = items[i];
    if (!it || !ta) return close();
    const t = ta;
    let text = it.insert;
    let caret = text.indexOf("|");
    text = text.replace("|", "");
    if (caret < 0) caret = text.length;
    // joriy qator chekinishini ko'p qatorli shablonlarga qo'llaymiz
    const ls = t.value.lastIndexOf("\n", it.from - 1) + 1;
    const indent = t.value.slice(ls).match(/^[ \t]*/)[0];
    if (indent && text.includes("\n")) {
      const head = text.slice(0, caret), tail = text.slice(caret);
      const ind = (s) => s.replace(/\n/g, "\n" + indent);
      text = ind(head) + ind(tail);
      caret = ind(head).length;
    }
    close();
    t.focus();
    t.setSelectionRange(it.from, it.to);
    suppress = true;
    if (!document.execCommand("insertText", false, text)) {
      t.setRangeText(text, it.from, it.to, "end");
      t.dispatchEvent(new Event("input", { bubbles: true }));
    }
    t.setSelectionRange(it.from + caret, it.from + caret);
    suppress = false;
  }

  // ---------- Hodisalar ----------
  let suppress = false;
  document.addEventListener("input", (e) => {
    const t = e.target;
    if (suppress || !(t instanceof HTMLTextAreaElement) || !t.matches(EDITORS)) return;
    // faqat yozish paytida (o'chirishda ham yangilaymiz, lekin yangi popup ochmaymiz)
    if (e.inputType && e.inputType.startsWith("delete") && !isOpen()) return;
    suggest(t);
  }, true);

  // capture — muharrirning o'z tugmalaridan (Enter, Tab) oldin ishlaydi
  document.addEventListener("keydown", (e) => {
    const t = e.target;
    if (e.ctrlKey && e.code === "Space" && t instanceof HTMLTextAreaElement && t.matches(EDITORS)) {
      e.preventDefault();
      suggest(t, true);
      return;
    }
    if (!isOpen() || e.target !== ta) return;
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault(); e.stopPropagation();
      sel = (sel + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
      render();
    } else if (e.key === "Enter" || e.key === "Tab") {
      if (e.ctrlKey || e.metaKey) return close();
      e.preventDefault(); e.stopPropagation();
      accept(sel);
    } else if (e.key === "Escape") {
      e.preventDefault(); e.stopPropagation();
      close();
    } else if (e.key === "ArrowLeft" || e.key === "ArrowRight" || e.key === "Home" || e.key === "End") {
      close();
    }
  }, true);

  box.addEventListener("mousedown", (e) => {
    e.preventDefault(); // fokus muharrirda qolsin
    const el = e.target.closest(".ac-item");
    if (el) accept(Number(el.dataset.i));
  });
  document.addEventListener("focusout", (e) => { if (e.target === ta) setTimeout(close, 100); }, true);
  document.addEventListener("scroll", (e) => {
    if (!isOpen() || e.target === box) return;
    if (e.target === ta) place(); // muharrir surilsa — ro'yxat kursor ortidan ergashadi
    else close();
  }, true);
  window.addEventListener("resize", close);
  window.addEventListener("hashchange", close);
});
