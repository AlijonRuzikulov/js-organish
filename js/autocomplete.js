// 💡 Avtomatik takliflar (autocomplete) — barcha kod muharrirlari uchun.
// Yozish boshlanganda kalit so'zlar, buyruqlar va o'zingiz yaratgan nomlar taklif qilinadi.
// ↑ ↓ — tanlash, Enter / Tab — qo'yish, Esc — yopish. "|" — qo'yilgandan keyin kursor turadigan joy.
// HTML and CSS suggestions come from js/ac-web.js (the editor's data-lang says the language).
// Under the list you see what will be inserted, and a grey "ghost" of it appears right at the cursor.
(window.JSO_PLUGINS = window.JSO_PLUGINS || []).push(function () {
  "use strict";

  const EDITORS = "#editor, #exEditor, #dfText, .ce-text, .code-block textarea";

  // [yozuv, qo'yiladigan matn, izoh, belgi]
  const K = "🔑", F = "ƒ", P = "▪", R = "⚛️";
  const GLOBALS = [
    ["const", "const ", "constant variable", K],
    ["let", "let ", "variable", K],
    ["function", "function |() {\n  \n}", "create a function", K],
    ["return", "return ", "return a value", K],
    ["if", "if (|) {\n  \n}", "condition", K],
    ["else", "else {\n  |\n}", "otherwise", K],
    ["else if", "else if (|) {\n  \n}", "another condition", K],
    ["for", "for (let i = 0; i < |; i++) {\n  \n}", "loop", K],
    ["for of", "for (const | of ) {\n  \n}", "loop over an array", K],
    ["while", "while (|) {\n  \n}", "repeat while true", K],
    ["switch", "switch (|) {\n  case :\n    break;\n  default:\n}", "multi-way choice", K],
    ["true", "true", "true", K],
    ["false", "false", "false", K],
    ["null", "null", "empty value", K],
    ["undefined", "undefined", "no value assigned", K],
    ["typeof", "typeof ", "type of a value", K],
    ["new", "new ", "new object", K],
    ["class", "class | {\n  constructor() {\n  }\n}", "class", K],
    ["async", "async ", "async function", K],
    ["await", "await ", "wait for the result", K],
    ["try", "try {\n  |\n} catch (e) {\n  console.error(e);\n}", "catch errors", K],
    ["import", 'import { | } from "react";', "import (React)", K],
    ["export default", "export default ", "export", K],
    ["console.log", "console.log(|)", "print to the console", F],
    ["console.error", "console.error(|)", "print an error", F],
    ["console.warn", "console.warn(|)", "warning", F],
    ["document.querySelector", 'document.querySelector("|")', "find an element (#id, .class)", F],
    ["document.querySelectorAll", 'document.querySelectorAll("|")', "all matching elements", F],
    ["document.getElementById", 'document.getElementById("|")', "find by id", F],
    ["document.createElement", 'document.createElement("|")', "create a new element", F],
    ["document.body", "document.body", "page body", P],
    ["document.title", "document.title", "page title", P],
    ["setTimeout", "setTimeout(() => {\n  |\n}, 1000);", "once, after a delay", F],
    ["setInterval", "setInterval(() => {\n  |\n}, 1000);", "repeat every N ms", F],
    ["clearInterval", "clearInterval(|)", "stop the interval", F],
    ["clearTimeout", "clearTimeout(|)", "cancel the timer", F],
    ["localStorage.setItem", 'localStorage.setItem("|", )', "save to storage", F],
    ["localStorage.getItem", 'localStorage.getItem("|")', "read from storage", F],
    ["localStorage.removeItem", 'localStorage.removeItem("|")', "remove from storage", F],
    ["JSON.stringify", "JSON.stringify(|)", "object → string", F],
    ["JSON.parse", "JSON.parse(|)", "string → object", F],
    ["Math.random", "Math.random()", "random number 0..1", F],
    ["Math.floor", "Math.floor(|)", "round down", F],
    ["Math.round", "Math.round(|)", "round", F],
    ["Math.max", "Math.max(|)", "largest", F],
    ["Math.min", "Math.min(|)", "smallest", F],
    ["Number", "Number(|)", "convert to number", F],
    ["String", "String(|)", "convert to string", F],
    ["Array.isArray", "Array.isArray(|)", "is it an array?", F],
    ["Object.keys", "Object.keys(|)", "object keys", F],
    ["alert", "alert(|)", "alert box", F],
    ["parseInt", "parseInt(|)", "convert to integer", F],
    // React
    ["useState", "useState(|)", "state", R],
    ["useEffect", "useEffect(() => {\n  |\n}, []);", "side effect", R],
    ["React.useState", "React.useState(|)", "state", R],
    ["React.useEffect", "React.useEffect(() => {\n  |\n}, []);", "side effect", R],
    ["ReactDOM.createRoot", 'ReactDOM.createRoot(document.getElementById("root")).render(<App />);', "mount React", R],
    ["className", 'className="|"', "JSX class", R],
    ["onClick", "onClick={() => |}", "on click", R],
    ["onChange", "onChange={(e) => |}", "on change", R],
    ["onSubmit", "onSubmit={|}", "on form submit", R]
  ];

  // Nuqtadan keyin keladiganlar: element.addEventListener, massiv.map ...
  const MEMBERS = [
    ["addEventListener", 'addEventListener("|", () => {\n  \n});', "listen for an event", F],
    ["removeEventListener", 'removeEventListener("|", )', "stop listening", F],
    ["textContent", "textContent", "element text", P],
    ["innerHTML", "innerHTML", "inner HTML", P],
    ["value", "value", "input value", P],
    ["style", "style.", "CSS styles", P],
    ["classList.add", 'classList.add("|")', "add a class", F],
    ["classList.remove", 'classList.remove("|")', "remove a class", F],
    ["classList.toggle", 'classList.toggle("|")', "toggle a class", F],
    ["classList.contains", 'classList.contains("|")', "has the class?", F],
    ["appendChild", "appendChild(|)", "add inside", F],
    ["append", "append(|)", "add inside", F],
    ["prepend", "prepend(|)", "add to the start", F],
    ["remove", "remove()", "remove the element", F],
    ["querySelector", 'querySelector("|")', "find inside", F],
    ["setAttribute", 'setAttribute("|", )', "set an attribute", F],
    ["dataset", "dataset.", "data-* attributes", P],
    ["preventDefault", "preventDefault()", "stop the default action", F],
    ["target", "target", "event element", P],
    ["key", "key", "pressed key", P],
    ["length", "length", "length", P],
    ["push", "push(|)", "add to the end", F],
    ["pop", "pop()", "remove the last", F],
    ["shift", "shift()", "remove the first", F],
    ["unshift", "unshift(|)", "add to the start", F],
    ["forEach", "forEach((|) => {\n  \n});", "for each item", F],
    ["map", "map((|) => )", "new array from each item", F],
    ["filter", "filter((|) => )", "filter", F],
    ["find", "find((|) => )", "find the first match", F],
    ["reduce", "reduce((acc, |) => acc, 0)", "reduce to one value", F],
    ["includes", "includes(|)", "contains?", F],
    ["indexOf", "indexOf(|)", "find the position", F],
    ["slice", "slice(|)", "take a part", F],
    ["splice", "splice(|)", "remove/insert", F],
    ["join", 'join("|")', "array → string", F],
    ["split", 'split("|")', "string → array", F],
    ["sort", "sort(|)", "sort", F],
    ["toUpperCase", "toUpperCase()", "UPPER CASE", F],
    ["toLowerCase", "toLowerCase()", "lower case", F],
    ["trim", "trim()", "remove surrounding spaces", F],
    ["padStart", "padStart(|, \"0\")", "pad the start", F],
    ["toFixed", "toFixed(|)", "decimal places", F],
    ["toString", "toString()", "convert to string", F],
    ["toLocaleString", 'toLocaleString("ru-RU")', "formatted number: 1,000,000", F],
    ["then", "then((|) => )", "Promise result", F],
    ["log", "log(|)", "print to the console", F],
    ["getContext", 'getContext("2d")', "canvas drawing", F]
  ];

  const KEYWORDS = new Set(GLOBALS.filter((g) => g[3] === K).map((g) => g[0]));

  // ---------- Popup ----------
  const box = document.createElement("div");
  box.className = "ac-box hidden";
  box.setAttribute("role", "listbox");
  document.body.appendChild(box);
  // the grey text at the cursor: what Enter / Tab would add
  const ghost = document.createElement("div");
  ghost.className = "ac-ghost hidden";
  ghost.setAttribute("aria-hidden", "true");
  document.body.appendChild(ghost);
  const WEB = () => window.JSO_AC_WEB;
  const sourcesOf = (t) => { try { return (t.jsoSources && t.jsoSources()) || {}; } catch (e) { return {}; } };

  let ta = null;        // faol textarea
  let items = [];       // [{ label, insert, info, icon, from, to }]
  let sel = 0;

  const hideGhost = () => ghost.classList.add("hidden");
  const close = () => { box.classList.add("hidden"); hideGhost(); items = []; };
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

  // the text that will be inserted (without the "|" cursor mark)
  const plain = (it) => it.insert.replace("|", "");
  function render() {
    const cur = items[sel];
    const prev = cur ? plain(cur) : "";
    const showPrev = prev && prev !== cur.label && (prev.includes("\n") || prev.length > cur.label.length + 2);
    box.innerHTML = `<div class="ac-list">` + items.map((it, i) =>
      `<div class="ac-item${i === sel ? " sel" : ""}" data-i="${i}" role="option">
        <span class="ac-icon">${it.icon}</span><span class="ac-label"></span><span class="ac-info"></span></div>`).join("") + `</div>` +
      (showPrev ? `<div class="ac-prev"><small>Enter adds:</small><pre></pre></div>` : "") +
      `<div class="ac-hint">↑↓ choose · Enter / Tab — insert · Esc — close</div>`;
    box.querySelectorAll(".ac-item").forEach((el, i) => {
      el.querySelector(".ac-label").textContent = items[i].label;
      el.querySelector(".ac-info").textContent = items[i].info;
    });
    if (showPrev) {
      const lines = prev.split("\n");
      box.querySelector(".ac-prev pre").textContent = lines.slice(0, 8).join("\n") + (lines.length > 8 ? "\n…" : "");
    }
    const s = box.querySelector(".ac-item.sel");
    if (s) s.scrollIntoView({ block: "nearest" });
  }

  // The rest of the selected suggestion in grey, right after the cursor ("<di" → "v></div>")
  function drawGhost() {
    const it = items[sel];
    if (!it || !ta) return hideGhost();
    const v = ta.value, pos = ta.selectionEnd;
    const lineEnd = v.indexOf("\n", pos);
    if (v.slice(pos, lineEnd === -1 ? v.length : lineEnd).trim()) return hideGhost(); // something follows on this line
    const typed = v.slice(it.from, pos);
    const line = plain(it).split("\n")[0];
    if (!line.toLowerCase().startsWith(typed.toLowerCase()) || line.length <= typed.length) return hideGhost();
    const p = caretPoint(ta, pos), cs = getComputedStyle(ta), r = ta.getBoundingClientRect();
    if (p.y - p.lh < r.top || p.y > r.bottom + 1) return hideGhost();
    ghost.textContent = line.slice(typed.length);
    Object.assign(ghost.style, {
      left: p.x + "px", top: p.y - p.lh + "px", height: p.lh + "px", lineHeight: p.lh + "px",
      fontFamily: cs.fontFamily, fontSize: cs.fontSize,
      maxWidth: Math.max(0, r.right - (parseFloat(cs.paddingRight) || 0) - p.x) + "px"
    });
    ghost.classList.remove("hidden");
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
    drawGhost();
  }

  function show(list) {
    items = list.slice(0, 12);
    if (!items.length) return close();
    sel = 0;
    render();
    place();
  }

  function suggest(t, force) {
    ta = t;
    const pos = t.selectionEnd;
    if (pos !== t.selectionStart) return close();
    // HTML, CSS, and the ids / classes / events inside JavaScript strings (js/ac-web.js)
    let r = null;
    if (WEB()) {
      r = WEB().region(t, pos);
      const list = WEB().suggest(t, pos, !!force, sourcesOf(t));
      if (list) return show(list);
    }
    // JavaScript inside an HTML file (<script>, onclick="..."): names come only from its JavaScript;
    // inside onclick="..." the inserted code uses the other quote, so the attribute is not broken
    const inHtml = t.dataset.lang === "html" && r;
    const other = r && r.quote ? (r.quote === '"' ? "'" : '"') : "";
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
      if (other) insert = insert.split(r.quote).join(other);
      out.push({ label, insert, info, icon, from: start, to: pos });
    };
    const starts = (a, b) => a.toLowerCase().startsWith(b.toLowerCase());

    // Yozilgan so'z allaqachon "tayyor" nom bo'lsa (kodda bor yoki aniq buyruq) — ro'yxat ochilmaydi,
    // shunda Enter tasodifan boshqa so'zni qo'yib yubormaydi.
    const seg = word.slice(word.lastIndexOf(".") + 1);
    const rest = inHtml ? WEB().jsText(v.slice(0, from) + v.slice(pos)) + "\n" + (sourcesOf(t).js || "") : v.slice(0, from) + v.slice(pos);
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
        if (name !== word && starts(name, word) && !KEYWORDS.has(name)) add(name, name, "from your code", "📄", from);
      });
    }
    // aniq katta-kichik harf mosligi va qisqasi oldinda (bo'sh prefiksda — asl tartib)
    if (seg || word) out.sort((a, b) => {
      const ca = a.label.startsWith(word) ? 0 : 1, cb = b.label.startsWith(word) ? 0 : 1;
      return ca - cb || a.label.length - b.label.length;
    });
    show(out.slice(0, 8));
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
    // getElementById("|") — the list goes on at once with the ids of the page
    if (it.retrigger || /\(\s*["'`]$/.test(text.slice(0, caret))) setTimeout(() => { if (document.activeElement === t) suggest(t); }, 0);
  }

  // ---------- Hodisalar ----------
  let suppress = false;
  document.addEventListener("input", (e) => {
    const t = e.target;
    if (suppress || !(t instanceof HTMLTextAreaElement) || !t.matches(EDITORS)) return;
    // HTML: ">" after <div ...> adds </div>
    if (WEB() && e.inputType === "insertText" && e.data === ">") {
      suppress = true;
      try { WEB().autoClose(t); } finally { suppress = false; }
    }
    // faqat yozish paytida (o'chirishda ham yangilaymiz, lekin yangi popup ochmaymiz)
    if (e.inputType && e.inputType.startsWith("delete") && !isOpen()) return;
    // after the editor has finished: typing " inserts "" and only then puts the cursor between them
    queueMicrotask(() => suggest(t));
  }, true);

  // capture — muharrirning o'z tugmalaridan (Enter, Tab) oldin ishlaydi
  document.addEventListener("keydown", (e) => {
    const t = e.target;
    if (e.ctrlKey && e.code === "Space" && t instanceof HTMLTextAreaElement && t.matches(EDITORS)) {
      e.preventDefault();
      suggest(t, true);
      return;
    }
    if (!isOpen() || e.target !== ta) {
      if (WEB() && t instanceof HTMLTextAreaElement && t.matches(EDITORS) && WEB().keydown(e, t)) e.stopPropagation();
      return;
    }
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault(); e.stopPropagation();
      sel = (sel + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
      render();
      drawGhost();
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
  // close a little later (a click on the list keeps the focus); not if the focus came back and new suggestions are open
  document.addEventListener("focusout", (e) => {
    if (e.target === ta) setTimeout(() => { if (document.activeElement !== ta) close(); }, 100);
  }, true);
  document.addEventListener("scroll", (e) => {
    if (!isOpen() || box.contains(e.target)) return;
    if (e.target === ta) place(); // muharrir surilsa — ro'yxat kursor ortidan ergashadi
    else close();
  }, true);
  window.addEventListener("resize", close);
  document.addEventListener("jso:ac-close", close); // e.g. after the Mentor inserts a fix
  window.addEventListener("hashchange", close);
});
