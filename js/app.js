// JS Organish — asosiy ilova mantiqi
(() => {
  "use strict";

  const PROJECTS = window.PROJECTS || [];
  const LESSONS = window.LESSONS || [];
  const REACT_LESSONS = window.REACT_LESSONS || [];
  const BUGS = window.BUGS || [];
  // Yo'nalishlar: l — JavaScript darslari, r — React darslari, b — "Xatoni top" mashqlari
  const TRACKS = {
    l: { items: LESSONS, react: false },
    r: { items: REACT_LESSONS, react: true },
    b: { items: BUGS, react: false }
  };
  const LEVELS = { 1: "Easy", 2: "Medium", 3: "Hard" };
  const $ = (sel) => document.querySelector(sel);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const stripHtml = (html) => { const d = document.createElement("div"); d.innerHTML = html; return d.textContent; };
  const lessonKey = (id, track = "l") => track + ":" + id;

  // ---------- Xavfsiz localStorage ----------
  const store = {
    get(key, fallback) {
      try {
        const v = localStorage.getItem("jso:" + key);
        return v === null ? fallback : JSON.parse(v);
      } catch (e) { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem("jso:" + key, JSON.stringify(value)); } catch (e) { /* ignore */ }
    },
    remove(key) {
      try { localStorage.removeItem("jso:" + key); } catch (e) { /* ignore */ }
    }
  };

  // ---------- Holat ----------
  const state = {
    view: "home",        // home | project | lesson
    index: -1,           // ochiq loyiha
    lessonIndex: -1,     // ochiq dars
    track: "l",          // ochiq dars yo'nalishi
    tab: "html",
    code: { html: "", css: "", js: "" },
    done: new Set(store.get("done", [])),
    level: "all",
    query: ""
  };

  // ---------- Elementlar ----------
  const el = {
    homeView: $("#homeView"), workspace: $("#workspace"), lessonView: $("#lessonView"),
    cards: $("#cards"), lessonCards: $("#lessonCards"),
    list: $("#projectList"), lessonList: $("#lessonList"),
    reactList: $("#reactList"), reactCount: $("#reactCount"), reactCards: $("#reactCards"), exLang: $("#exLang"),
    bugList: $("#bugList"), bugCount: $("#bugCount"), bugCards: $("#bugCards"), exHeading: $("#exHeading"),
    lessonCount: $("#lessonCount"), projectCount: $("#projectCount"),
    search: $("#searchInput"), filters: $("#filters"),
    sidebar: $("#sidebar"), overlay: $("#overlay"), menuBtn: $("#menuBtn"),
    progressFill: $("#progressFill"), progressText: $("#progressText"),
    themeBtn: $("#themeBtn"), homeLink: $("#homeLink"),
    startBtn: $("#startBtn"), continueBtn: $("#continueBtn"),
    // loyiha
    lessonLevel: $("#lessonLevel"), lessonTitle: $("#lessonTitle"), lessonDesc: $("#lessonDesc"),
    lessonTasks: $("#lessonTasks"), lessonConcepts: $("#lessonConcepts"), doneBtn: $("#doneBtn"),
    editor: $("#editor"), lineNumbers: $("#lineNumbers"), editorWrap: document.querySelector("#workspace .editor-wrap"),
    tabs: document.querySelectorAll("#workspace .tab"), runBtn: $("#runBtn"), resetBtn: $("#resetBtn"),
    solutionBtn: $("#solutionBtn"), autoRun: $("#autoRun"),
    preview: $("#preview"), previewPanel: document.querySelector("#workspace .preview-panel"), fullBtn: $("#fullBtn"),
    consoleBody: $("#consoleBody"), clearConsole: $("#clearConsole"),
    prevBtn: $("#prevBtn"), nextBtn: $("#nextBtn"),
    // dars
    lvNum: $("#lvNum"), lvMeta: $("#lvMeta"), lvDone: $("#lvDone"), lvTitle: $("#lvTitle"), lvIntro: $("#lvIntro"),
    lvToc: $("#lvToc"), lvSections: $("#lvSections"), lvReal: $("#lvReal"), lvProject: $("#lvProject"),
    lvPrev: $("#lvPrev"), lvNext: $("#lvNext"),
    exTask: $("#exTask"), exEditor: $("#exEditor"), exLines: $("#exLines"), exPreview: $("#exPreview"),
    exOut: document.querySelector(".ex-out"), exOutTitle: $("#exOutTitle"), exConsole: $("#exConsole"),
    exHint: $("#exHint"), exResult: $("#exResult"), exHintBtn: $("#exHintBtn"), exSolution: $("#exSolution"),
    exReset: $("#exReset"), exRun: $("#exRun"), exCheck: $("#exCheck"),
    // umumiy
    toast: $("#toast"), confetti: $("#confetti")
  };

  // ---------- Mavzu (tun / kun) ----------
  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    el.themeBtn.textContent = theme === "light" ? "🌙" : "☀️";
    store.set("theme", theme);
  }
  applyTheme(store.get("theme", "dark"));
  el.themeBtn.addEventListener("click", () => {
    applyTheme(document.documentElement.dataset.theme === "light" ? "dark" : "light");
  });

  // ---------- Progress ----------
  function updateProgress() {
    const lessonsDone = LESSONS.filter((l) => state.done.has(lessonKey(l.id))).length;
    const projectsDone = PROJECTS.filter((p) => state.done.has(p.id)).length;
    const reactDone = REACT_LESSONS.filter((l) => state.done.has(lessonKey(l.id, "r"))).length;
    const bugsDone = BUGS.filter((b) => state.done.has(lessonKey(b.id, "b"))).length;
    const total = LESSONS.length + PROJECTS.length + REACT_LESSONS.length + BUGS.length;
    const done = lessonsDone + projectsDone + reactDone + bugsDone;
    el.bugCount.textContent = `${bugsDone}/${BUGS.length}`;
    el.reactCount.textContent = `${reactDone}/${REACT_LESSONS.length}`;
    el.progressFill.style.width = total ? (done / total) * 100 + "%" : "0";
    el.progressText.textContent = `${done} / ${total}`;
    el.lessonCount.textContent = `${lessonsDone}/${LESSONS.length}`;
    el.projectCount.textContent = `${projectsDone}/${PROJECTS.length}`;
  }

  // ---------- Yon panel ro'yxatlari ----------
  const matchesQuery = (...texts) => {
    const q = state.query.toLowerCase();
    return !q || texts.some((t) => String(t).toLowerCase().includes(q));
  };

  function makeItem({ num, title, emoji, done, active, delay, onClick }) {
    const li = document.createElement("li");
    li.className = "project-item";
    li.classList.toggle("active", active);
    li.classList.toggle("done", done);
    li.style.animationDelay = Math.min(delay, 400) + "ms";
    li.innerHTML = `<span class="num">${done ? "✓" : num}</span><span class="name"></span><span class="emoji">${emoji}</span>`;
    li.querySelector(".name").textContent = title;
    li.addEventListener("click", onClick);
    return li;
  }

  function renderList() {
    el.lessonList.innerHTML = "";
    LESSONS.forEach((l, i) => {
      if (!matchesQuery(l.title, stripHtml(l.intro))) return;
      el.lessonList.appendChild(makeItem({
        num: i + 1, title: l.title, emoji: l.emoji, delay: i * 25,
        done: state.done.has(lessonKey(l.id)),
        active: state.view === "lesson" && state.track === "l" && i === state.lessonIndex,
        onClick: () => go("l/" + l.id)
      }));
    });

    el.reactList.innerHTML = "";
    REACT_LESSONS.forEach((l, i) => {
      if (!matchesQuery(l.title, stripHtml(l.intro))) return;
      el.reactList.appendChild(makeItem({
        num: i + 1, title: l.title, emoji: l.emoji, delay: i * 25,
        done: state.done.has(lessonKey(l.id, "r")),
        active: state.view === "lesson" && state.track === "r" && i === state.lessonIndex,
        onClick: () => go("r/" + l.id)
      }));
    });

    el.list.innerHTML = "";
    PROJECTS.forEach((p, i) => {
      const okLevel = state.level === "all" || String(p.level) === state.level;
      if (!okLevel || !matchesQuery(p.title, ...p.concepts)) return;
      el.list.appendChild(makeItem({
        num: i + 1, title: p.title, emoji: p.emoji, delay: i * 25,
        done: state.done.has(p.id),
        active: state.view === "project" && i === state.index,
        onClick: () => go("p/" + p.id)
      }));
    });

    el.bugList.innerHTML = "";
    BUGS.forEach((b, i) => {
      if (!matchesQuery(b.title, stripHtml(b.intro))) return;
      el.bugList.appendChild(makeItem({
        num: i + 1, title: b.title, emoji: b.emoji, delay: i * 25,
        done: state.done.has(lessonKey(b.id, "b")),
        active: state.view === "lesson" && state.track === "b" && i === state.lessonIndex,
        onClick: () => go("b/" + b.id)
      }));
    });

    [el.lessonList, el.list, el.reactList, el.bugList].forEach((ul) => {
      if (!ul.children.length) ul.innerHTML = `<li class="project-item">Nothing found 🤷</li>`;
    });
    hooks.list.forEach((fn) => fn());
  }

  // ---------- Bosh sahifa kartochkalari ----------
  function renderCards() {
    const lessonCards = (items, track, box) => {
    box.innerHTML = "";
    items.forEach((l, i) => {
      const card = document.createElement("article");
      card.className = "card";
      card.classList.toggle("done", state.done.has(lessonKey(l.id, track)));
      card.style.animationDelay = i * 50 + "ms";
      card.innerHTML = `<span class="card-num">${String(i + 1).padStart(2, "0")}</span>
        <span class="card-emoji">${l.emoji}</span><h3></h3><p></p>
        <div class="card-foot">${track === "b"
          ? `<span class="badge lvl-${l.level}">${LEVELS[l.level]}</span><span>${l.react ? "⚛️ React" : "JavaScript"}</span>`
          : `<span>⏱ ${l.minutes} min</span><span>✍️ exercise</span>`}</div>`;
      card.querySelector("h3").textContent = l.title;
      const intro = stripHtml(l.intro);
      card.querySelector("p").textContent = intro.length > 110 ? intro.slice(0, 107) + "..." : intro;
      card.addEventListener("click", () => go(track + "/" + l.id));
      box.appendChild(card);
    });
    };
    lessonCards(LESSONS, "l", el.lessonCards);
    lessonCards(REACT_LESSONS, "r", el.reactCards);
    lessonCards(BUGS, "b", el.bugCards);

    el.cards.innerHTML = "";
    PROJECTS.forEach((p, i) => {
      const card = document.createElement("article");
      card.className = "card";
      card.classList.toggle("done", state.done.has(p.id));
      card.style.animationDelay = i * 50 + "ms";
      card.innerHTML = `<span class="card-emoji">${p.emoji}</span>
        <h3></h3><p></p>
        <div class="card-foot"><span class="badge lvl-${p.level}">${LEVELS[p.level]}</span>
        <span>${p.tasks.length} tasks</span></div>`;
      card.querySelector("h3").textContent = `${i + 1}. ${p.title}`;
      card.querySelector("p").textContent = p.desc;
      card.addEventListener("click", () => go("p/" + p.id));
      el.cards.appendChild(card);
    });
  }

  // Kartochkalar ustida sichqoncha ortidan yorug'lik
  document.addEventListener("mousemove", (e) => {
    const card = e.target.closest && e.target.closest(".card");
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", e.clientX - r.left + "px");
    card.style.setProperty("--my", e.clientY - r.top + "px");
  });

  el.search.addEventListener("input", () => { state.query = el.search.value.trim(); renderList(); });
  el.filters.addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    el.filters.querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c === chip));
    state.level = chip.dataset.level;
    renderList();
  });

  // ---------- Mobil menyu ----------
  const closeMenu = () => { el.sidebar.classList.remove("open"); el.overlay.classList.remove("show"); };
  el.menuBtn.addEventListener("click", () => {
    el.sidebar.classList.toggle("open");
    el.overlay.classList.toggle("show");
  });
  el.overlay.addEventListener("click", closeMenu);

  // ---------- Marshrutlash: #/l/<dars>, #/p/<loyiha> ----------
  function go(path) {
    location.hash = path ? "#/" + path : "#/";
  }

  const hooks = { home: [], list: [] };
  const extraRoutes = [];

  function route() {
    const h = location.hash;
    for (const r of extraRoutes) {
      const rm = h.match(r.re);
      if (rm) { r.fn(rm); closeMenu(); return; }
    }
    let m = h.match(/^#\/([lrb])\/([\w-]+)/);
    const track = m ? m[1] : null;
    const li = m ? TRACKS[track].items.findIndex((l) => l.id === m[2]) : -1;
    m = h.match(/^#\/p\/([\w-]+)/);
    const pi = m ? PROJECTS.findIndex((p) => p.id === m[1]) : -1;
    if (li >= 0) openLesson(track, li);
    else if (pi >= 0) openProject(pi);
    else showHome();
    closeMenu();
  }
  window.addEventListener("hashchange", route);

  function showView(name) {
    state.view = name;
    let view = null;
    document.querySelectorAll("[data-view]").forEach((v) => {
      const on = v.dataset.view === name;
      v.classList.toggle("hidden", !on);
      if (on) view = v;
    });
    if (view) { view.style.animation = "none"; void view.offsetWidth; view.style.animation = ""; }
  }

  function showHome() {
    state.index = -1;
    state.lessonIndex = -1;
    showView("home");
    renderCards();
    renderList();
    hooks.home.forEach((fn) => fn());
    document.title = "JS Organish — Learn by building real projects";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  el.homeLink.addEventListener("click", (e) => { e.preventDefault(); go(""); });
  el.startBtn.addEventListener("click", () => LESSONS[0] && go("l/" + LESSONS[0].id));
  el.continueBtn.addEventListener("click", () => {
    let last = store.get("last", null);
    if (!last) {
      document.querySelector("#lessonsTitle").scrollIntoView({ behavior: "smooth" });
      return;
    }
    if (!last.includes("/")) last = "p/" + last; // eski versiyadan qolgan qiymat
    go(last);
  });

  // =====================================================================
  //  Sandbox: kod xavfsiz iframe ichida ishlaydi (asosiy sahifaga ta'sir qilmaydi)
  // =====================================================================
  const frames = new Map(); // iframe -> xabarlarni qabul qiluvchi funksiya

  function registerFrame(frame, handler) { frames.set(frame, handler); }

  // Natija oynasiga yangi hujjat yuklash. iframe.srcdoc ni o'zgartirish brauzer tarixiga yozuv qo'shadi —
  // shunda "orqaga" tugmasi sahifadan chiqish o'rniga eski natijaga qaytib, kodni qayta ishga tushirardi.
  // Shuning uchun har safar yangi iframe yaratamiz: uning birinchi yuklanishi tarixga yozilmaydi.
  function loadFrame(frame, doc) {
    const fresh = frame.cloneNode(false);
    fresh.srcdoc = doc;
    const handler = frames.get(frame);
    frames.delete(frame);
    if (handler) frames.set(fresh, handler);
    frame.replaceWith(fresh);
    return fresh;
  }

  window.addEventListener("message", (e) => {
    if (!e.data || !e.data.__jso) return;
    for (const [frame, handler] of frames) {
      if (!frame.isConnected) { frames.delete(frame); continue; }
      if (frame.contentWindow === e.source) { handler(e.data); return; }
    }
  });

  // console.* va xatolarni ota sahifaga yuboradi; localStorage ni xotiradagi nusxa bilan almashtiradi
  function bridgeScript(storageData) {
    return `<script>
(function () {
  window.__logs = [];
  var fmt = function (a) {
    if (a instanceof Error) return a.name + ": " + a.message;
    if (typeof Element !== "undefined" && a instanceof Element) return "<" + a.tagName.toLowerCase() + (a.id ? "#" + a.id : "") + ">";
    if (typeof a === "string") return a;
    if (typeof a === "object" && a !== null) { try { return JSON.stringify(a); } catch (e) { return String(a); } }
    return String(a);
  };
  var send = function (type, args) {
    var list = [].map.call(args, fmt);
    // React ogohlantirishlaridagi %s larni to'ldiramiz
    if (list.length > 1 && /%[sdifoOc]/.test(list[0])) {
      var k = 1;
      list[0] = list[0].replace(/%[sdifoOc]/g, function () { return k < list.length ? list[k++] : ""; });
      list = [list[0]].concat(list.slice(k));
    }
    if (type === "error" || type === "warn") {
      list = list.map(function (t) { return t.replace(/\\n\\s+at [\\s\\S]*$/, "").replace(/\\n{2,}/g, "\\n").trim(); });
    }
    if (type === "log" || type === "info") window.__logs.push(list.join(" "));
    try { parent.postMessage({ __jso: true, type: type, args: list }, "*"); } catch (e) {}
  };
  ["log", "info", "warn", "error"].forEach(function (k) {
    var orig = console[k];
    console[k] = function () { send(k, arguments); orig.apply(console, arguments); };
  });
  window.addEventListener("error", function (e) {
    // qator raqamini foydalanuvchi kodiga nisbatan hisoblaymiz
    var ln = e.lineno ? e.lineno - (window.__off || 0) : 0;
    send("error", [e.message + (ln > 0 ? " (line " + ln + ")" : "")]);
  });
  window.addEventListener("unhandledrejection", function (e) { send("error", ["Promise: " + (e.reason && e.reason.message || e.reason)]); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { try { parent.postMessage({ __jso: true, type: "esc" }, "*"); } catch (err) {} }
  });

  var data = ${JSON.stringify(storageData || {}).replace(/</g, "\\u003c")};
  var sync = function () { parent.postMessage({ __jso: true, type: "storage", data: data }, "*"); };
  var mem = {
    getItem: function (k) { return Object.prototype.hasOwnProperty.call(data, k) ? data[k] : null; },
    setItem: function (k, v) { data[k] = String(v); sync(); },
    removeItem: function (k) { delete data[k]; sync(); },
    clear: function () { data = {}; sync(); },
    key: function (i) { return Object.keys(data)[i] || null; },
    get length() { return Object.keys(data).length; }
  };
  try { Object.defineProperty(window, "localStorage", { value: mem, configurable: true }); } catch (e) {}
})();
<\/script>`;
  }

  // test berilsa — foydalanuvchi kodidan keyin tekshiruv skripti qo'shiladi
  function testScript(userJs, test) {
    return `<script>
(async function () {
  var fails = [];
  function assert(c, m) { if (!c) fails.push(m); }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function q(sel) { return document.querySelector(sel); }
  function qa(sel) { return document.querySelectorAll(sel); }
  function typeInto(el, v) {
    var proto = el.tagName === "TEXTAREA" ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    Object.getOwnPropertyDescriptor(proto, "value").set.call(el, v);
    el.dispatchEvent(new Event("input", { bubbles: true }));
  }
  var logs = window.__logs, code = ${JSON.stringify(userJs).replace(/</g, "\\u003c")};
  try {
    await (async function () {
${test.replace(/<\/script/gi, "<\\/script")}
    })();
  } catch (e) {
    var m1 = /^(\\w+) is not defined/.exec(e.message);
    var m2 = /Cannot access '(\\w+)' before initialization/.exec(e.message);
    var m3 = /(\\w+) is not a function/.exec(e.message);
    fails.push(
      m1 ? '"' + m1[1] + '" was not found — check that it is declared and its name is spelled correctly' :
      m2 ? '"' + m2[1] + '" is used before it is declared, or there is an error in the code' :
      m3 ? '"' + m3[1] + '" is not a function' :
      "Error: " + e.message
    );
  }
  parent.postMessage({ __jso: true, type: "check", pass: fails.length === 0, fails: fails }, "*");
})();
<\/script>`;
  }

  // ---------- React ----------
  // JSX → JS tarjimasi Sucrase bilan (206 KB; avval Babel 3.1 MB edi — birinchi ishga tushirish juda sekin edi).
  // React fayllari ota sahifada bir marta yuklanadi va natija oynasiga to'g'ridan-to'g'ri joylanadi:
  // sandbox'li oyna ularni har safar internetdan qayta so'ramaydi.
  const VENDOR = new URL("vendor/", location.href).href;
  let kit = null, kitPromise = null;

  function loadReactKit() {
    if (kit) return Promise.resolve(kit);
    if (!kitPromise) {
      const getText = (f) => fetch(VENDOR + f).then((r) => {
        if (!r.ok) throw new Error(f + " — " + r.status);
        return r.text();
      });
      const compiler = window.Sucrase ? Promise.resolve() : new Promise((resolve, reject) => {
        const sc = document.createElement("script");
        sc.src = VENDOR + "sucrase.min.js";
        sc.onload = resolve;
        sc.onerror = () => reject(new Error("sucrase.min.js"));
        document.head.appendChild(sc);
      });
      kitPromise = Promise.all([compiler, getText("react.development.js"), getText("react-dom.development.js")])
        .then(([, react, dom]) => (kit = { react, dom }))
        .catch((e) => {
          kitPromise = null;
          throw new Error("React could not be loaded — check your internet connection and try again (" + e.message + ")");
        });
    }
    return kitPromise;
  }
  const reactReady = () => !!kit;
  // Oldindan (orqa fonda) yuklash: React darsi yoki daftar ochilganda chaqiriladi
  const preloadReact = () => { loadReactKit().catch(() => {}); };

  function reactScripts() {
    const inline = (t) => t.replace(/<\/script/gi, "<\\/script").replace(/<!--/g, "<\\!--");
    return `<script>${inline(kit.react)}<\/script>
<script>${inline(kit.dom)}<\/script>
<script>(function () { var c = ReactDOM.createRoot; ReactDOM.createRoot = function () { window.__rendered = true; return c.apply(this, arguments); }; })();<\/script>`;
  }

  // Qaysi komponentni ekranga chiqarish: export default → App → oxirgi e'lon qilingan komponent
  function pickComponent(code) {
    const m = code.match(/export\s+default\s+function\s+([A-Z][\w$]*)/) ||
      code.match(/^[ \t]*export\s+default\s+([A-Z][\w$]*)\s*;?[ \t]*$/m);
    if (m) return m[1];
    if (/(?:function\s+App\s*\(|(?:const|let|var)\s+App\s*=)/.test(code)) return "App";
    const re = /(?:function\s+([A-Z][\w$]*)\s*\(|(?:const|let|var)\s+([A-Z][\w$]*)\s*=\s*(?:function\b|\([^)]*\)\s*=>|[\w$]+\s*=>))/g;
    let last = null, x;
    while ((x = re.exec(code))) last = x[1] || x[2];
    return last || "App";
  }

  // Foydalanuvchi o'zi createRoot chaqirmasa, komponentni #root ga chizamiz
  const autoRender = (name) => `<script>(function () {
  if (window.__rendered) return;
  var root = document.getElementById("root"), app;
  try { app = ${name}; } catch (e) { app = null; }
  if (root && typeof app === "function") ReactDOM.createRoot(root).render(React.createElement(app));
  else parent.postMessage({ __jso: true, type: "noview" }, "*"); // chiziladigan komponent yo'q
})();<\/script>`;

  // Real loyihadagi import/export qatorlarini brauzerga moslash (qatorlar soni o'zgarmaydi)
  // ts — TypeScript too (types are removed; used by js/playground.js)
  function compileReact(code, ts) {
    const src = code
      .replace(/^[ \t]*import\s+React\s*,\s*\{([^}]*)\}\s*from\s*["']react["'];?/gm, "const {$1} = React;")
      .replace(/^[ \t]*import\s*\{([^}]*)\}\s*from\s*["']react["'];?/gm, "const {$1} = React;")
      .replace(/^[ \t]*import\s+React\s+from\s*["']react["'];?/gm, "")
      .replace(/^[ \t]*import\s*\{([^}]*)\}\s*from\s*["']react-dom\/client["'];?/gm, "const {$1} = ReactDOM;")
      .replace(/^[ \t]*import\s+\w+\s+from\s*["']react-dom(?:\/client)?["'];?/gm, "")
      .replace(/^[ \t]*import\s+["'][^"']+["'];?/gm, "")
      .replace(/^[ \t]*export\s+default\s+[A-Za-z_$][\w$]*\s*;?[ \t]*$/gm, "")
      .replace(/^([ \t]*)export\s+default\s+(?=\(|async\s*\()/gm, "$1const App = ")
      .replace(/^([ \t]*)export\s+default\s+(?=function|class)/gm, "$1")
      .replace(/^([ \t]*)export\s+(?=const|let|function|class)/gm, "$1");
    if (ts) return window.Sucrase.transform(src, { transforms: ["typescript", "jsx"], jsxRuntime: "classic", production: true, disableESTransforms: true }).code;
    return window.Sucrase.transform(src, { transforms: ["jsx"], jsxRuntime: "classic", production: true }).code;
  }

  function compileMessage(e) {
    const line = e.loc ? e.loc.line : null;
    const msg = String(e.message).split("\n")[0].replace(/\s*\(\d+:\d+\)\s*$/, "");
    return "SyntaxError: " + msg + (line ? " (line " + line + ")" : "");
  }

  // JS yoki React (JSX) kodidan iframe hujjatini tayyorlash
  async function makeDoc({ html = "", css = "", code = "", test = null, react = false, storage = {} }) {
    if (!react) return { doc: buildDoc({ html, css, js: code, storage, test }) };
    try { await loadReactKit(); } catch (e) { return { error: e.message }; }
    let js;
    try { js = compileReact(code); } catch (e) { return { error: compileMessage(e) }; }
    return { doc: buildDoc({ html: html || '<div id="root"></div>', css, js, raw: code, storage, test, react: pickComponent(code) }) };
  }

  function buildDoc({ html = "", css = "", js = "", raw = null, storage = {}, test = null, react = false }) {
    const safeJs = js.replace(/<\/script/gi, "<\\/script");
    const head = `<!DOCTYPE html>
<html lang="uz"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
${bridgeScript(storage)}
${react ? reactScripts() : ""}
<style>${css}</style></head>
<body>${html}
`;
    // foydalanuvchi kodining 1-qatori hujjatdagi shu qatorda boshlanadi
    const userStart = head.split("\n").length + 1;
    return head + `<script>window.__off = ${userStart - 1};<\/script>
<script>${safeJs}
<\/script>${react ? autoRender(react === true ? "App" : react) : ""}${test ? testScript(raw ?? js, test) : ""}</body></html>`;
  }

  // Names that are often mistyped: "getElementByid is not a function" → did you mean getElementById?
  const KNOWN_MEMBERS = ("getElementById getElementsByClassName getElementsByTagName querySelector querySelectorAll createElement " +
    "createTextNode addEventListener removeEventListener appendChild removeChild insertBefore replaceChild replaceWith setAttribute " +
    "getAttribute removeAttribute hasAttribute insertAdjacentHTML append prepend remove closest matches cloneNode focus blur click " +
    "preventDefault stopPropagation toggle contains add forEach map filter reduce find findIndex some every includes indexOf " +
    "lastIndexOf push pop shift unshift slice splice join split concat sort reverse fill flat flatMap toUpperCase toLowerCase trim " +
    "trimStart trimEnd replace replaceAll startsWith endsWith padStart padEnd repeat charAt charCodeAt toFixed toString parseInt " +
    "parseFloat isNaN isArray isInteger setTimeout setInterval clearTimeout clearInterval requestAnimationFrame log warn error info " +
    "table stringify parse keys values entries assign freeze getItem setItem removeItem floor ceil round random max min abs sqrt pow " +
    "now getFullYear getMonth getDate getDay getHours getMinutes getSeconds toLocaleString toLocaleDateString toLocaleTimeString " +
    "fetch then json alert prompt confirm scrollTo scrollIntoView getBoundingClientRect").split(" ");
  // (no Number, Array, Date...: "number is not defined" is more likely your own variable)
  const KNOWN_GLOBALS = ("document window console Math JSON localStorage sessionStorage alert prompt confirm setTimeout " +
    "setInterval clearInterval parseInt parseFloat fetch navigator location history").split(" ");
  function distance(a, b) {
    let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const cur = [i];
      for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[b.length];
  }
  // the known name that the written one most likely meant, or null
  function meant(name, list) {
    const low = name.toLowerCase();
    const same = list.find((x) => x !== name && x.toLowerCase() === low);
    if (same) return { name: same, caseOnly: true };
    if (name.length < 4) return null;
    let best = null, bd = name.length > 6 ? 3 : 2;
    for (const x of list) {
      if (Math.abs(x.length - name.length) > 2) continue;
      const d = distance(low, x.toLowerCase());
      if (d < bd) { bd = d; best = x; }
    }
    return best ? { name: best, caseOnly: false } : null;
  }
  const didYouMean = (written, fix) => `Did you mean "${fix.name}"? You wrote "${written}". ` +
    (fix.caseOnly ? "Upper and lower case letters matter in JavaScript." : "A letter is missing, extra or wrong.");

  // Ko'p uchraydigan xatolarni o'zbekcha tushuntirish
  const ERROR_TIPS = [
    [/Unterminated regular expression/, () => "Probably several JSX elements are returned side by side — wrap them all in <div>...</div> or <>...</>. Or a tag is not closed properly."],
    [/Cannot use import statement|import declarations may only appear|'import' and 'export'/, () => "Only imports from \"react\" work here. Importing from other files (./App) works only in a real project (Vite) — write the component right here."],
    [/Adjacent JSX elements must be wrapped/, () => "JSX must have one parent element: wrap everything in <div>...</div> or <>...</>."],
    [/Expected corresponding JSX closing tag|Unterminated JSX contents/, () => "A tag is not closed: write </tag> for every <tag>, or use a self-closing <tag />."],
    [/unique "key" prop/, () => "Give every item in a list a unique key, for example: <li key={item.id}>"],
    [/Objects are not valid as a React child/, () => "You can't put an object directly into JSX: render one of its properties instead, for example {user.name}."],
    [/Invalid hook call|Rendered (?:more|fewer) hooks/, () => "Hooks (useState, useEffect) can only be called inside a component, at the top level, and never inside conditions."],
    [/Too many re-renders/, () => "Infinite re-render loop: write onClick={() => setCount(1)} instead of onClick={setCount(1)}."],
    [/(use[A-Z]\w*) is not defined/, (m) => `"${m[1]}" was not found: add const { ${m[1]} } = React; or import { ${m[1]} } from "react"; at the top of your code.`],
    [/Invalid DOM property `class`/, () => "In JSX you write className, not class."],
    [/(\w+) is not defined/, (m) => {
      const fix = meant(m[1], KNOWN_GLOBALS);
      return fix ? didYouMean(m[1], fix) : `"${m[1]}" is not declared: create it first with let/const, or check the spelling (upper and lower case matter too).`;
    }],
    [/Assignment to constant variable/, () => "You can't reassign a const — use let if the value needs to change."],
    [/Cannot read propert(?:y|ies) of (null|undefined)/, () => "The element or value was not found: check the selector in querySelector (#id, .class) or the variable name."],
    [/(\S+) is not a function/, (m) => {
      const dot = m[1].lastIndexOf("."), last = m[1].slice(dot + 1);
      const fix = meant(last, dot === -1 ? KNOWN_GLOBALS.concat(KNOWN_MEMBERS) : KNOWN_MEMBERS);
      if (fix) return didYouMean(m[1], { name: m[1].slice(0, dot + 1) + fix.name, caseOnly: fix.caseOnly });
      return `"${m[1]}" is not a function: check that the name is spelled correctly.`;
    }],
    [/Unexpected token|Unexpected end of input|Invalid or unexpected token|missing \) after|Unexpected identifier|Unexpected string/,
      () => "Syntax error: a bracket ( ) { }, a quote or a comma may be missing."],
    [/has already been declared/, () => "A variable with this name already exists — write let/const only once, then use just the name."]
  ];

  // A simple explanation of an error message, or "" (also used by js/playground.js)
  function errorTip(text) {
    for (const [re, tip] of ERROR_TIPS) {
      const m = re.exec(text);
      if (m) return tip(m);
    }
    return "";
  }

  // Faqat console.* xabarlari konsolga chiqadi (esc, noview kabi xizmat xabarlari emas)
  const CONSOLE_TYPES = ["log", "info", "warn", "error"];

  // Konsol qatorini chiqarish
  function logTo(box, type, text) {
    if (!CONSOLE_TYPES.includes(type)) return;
    box.querySelectorAll(".empty").forEach((n) => n.remove());
    const div = document.createElement("div");
    div.className = "log " + type;
    div.textContent = (type === "error" ? "❌ " : type === "warn" ? "⚠️ " : "› ") + text;
    const tip = type === "error" ? errorTip(text) : "";
    if (tip) {
      const t = document.createElement("div");
      t.className = "log-tip";
      t.textContent = "💡 " + tip;
      div.appendChild(t);
    }
    box.appendChild(div);
    while (box.children.length > 200) box.firstChild.remove();
    box.scrollTop = box.scrollHeight;
  }

  // =====================================================================
  //  Kod muharriri (loyihalar va mashqlar uchun umumiy)
  // =====================================================================
  const PAIRS = { "(": ")", "[": "]", "{": "}", '"': '"', "'": "'", "`": "`" };

  function insertText(ta, text) {
    ta.focus();
    if (!document.execCommand("insertText", false, text)) {
      ta.setRangeText(text, ta.selectionStart, ta.selectionEnd, "end");
      ta.dispatchEvent(new Event("input"));
    }
  }

  // Bo'sh qatorda "}" yozilsa va keyingi qatorda avtomatik qo'yilgan "}" turgan bo'lsa —
  // ikkinchisini qo'shmaymiz: bo'sh qator olib tashlanadi, kursor o'sha "}" dan keyinga o'tadi.
  function typeOverCloser(ta, ch) {
    const v = ta.value, a = ta.selectionStart;
    if (a !== ta.selectionEnd) return false;
    const ls = v.lastIndexOf("\n", a - 1) + 1;
    const le = v.indexOf("\n", a);
    if (le < 0 || v.slice(ls, a).trim() !== "" || v.slice(a, le).trim() !== "") return false;
    const nle = v.indexOf("\n", le + 1);
    const next = v.slice(le + 1, nle < 0 ? v.length : nle);
    if (next.trim()[0] !== ch) return false;
    const closer = le + 1 + next.indexOf(ch);
    ta.focus();
    ta.setSelectionRange(ls, le + 1);
    if (!document.execCommand("delete")) {
      ta.setRangeText("", ls, le + 1, "end");
      ta.dispatchEvent(new Event("input", { bubbles: true }));
    }
    const pos = closer - (le + 1 - ls) + 1;
    ta.setSelectionRange(pos, pos);
    followCaret(ta);
    return true;
  }

  function handleKeys(e, ta, onRun) {
    const { selectionStart: start, selectionEnd: end, value } = ta;
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); onRun(); return; }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") { e.preventDefault(); onRun(); toast("💾 Saved"); return; }
    if (e.key === "Tab") { e.preventDefault(); insertText(ta, "  "); return; }
    // Bo'sh juftni (), "", {} birdan o'chirish
    if (e.key === "Backspace" && start === end && start > 0 && PAIRS[value[start - 1]] === value[start]) {
      e.preventDefault();
      ta.setSelectionRange(start - 1, start + 1);
      insertText(ta, "");
      return;
    }
    if (e.key === "Enter" && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      const lineStart = value.lastIndexOf("\n", start - 1) + 1;
      const indent = value.slice(lineStart).match(/^[ \t]*/)[0];
      const before = value[start - 1], after = value[start];
      if ((before === "{" && after === "}") || (before === "(" && after === ")") ||
          (before === "[" && after === "]") || (before === ">" && after === "<")) {
        insertText(ta, "\n" + indent + "  " + "\n" + indent);
        ta.selectionStart = ta.selectionEnd = start + indent.length + 3;
        followCaret(ta);
      } else {
        insertText(ta, "\n" + indent + (before === "{" ? "  " : ""));
        followCaret(ta);
      }
      return;
    }
    if (PAIRS[e.key] && start === end && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const isQuote = e.key === '"' || e.key === "'" || e.key === "`";
      if (isQuote && value[start] === e.key) { e.preventDefault(); ta.selectionStart = ta.selectionEnd = start + 1; return; }
      // so'z ichidagi apostrofni (o'zbekcha: o'q, g'isht) juftlamaymiz
      if (e.key === "'" && /\w/.test(value[start - 1] || "")) return;
      e.preventDefault();
      insertText(ta, e.key + PAIRS[e.key]);
      ta.selectionStart = ta.selectionEnd = start + 1;
      return;
    }
    if ("})]".includes(e.key) && !e.ctrlKey && !e.metaKey && typeOverCloser(ta, e.key)) { e.preventDefault(); return; }
    if (Object.values(PAIRS).includes(e.key) && value[start] === e.key && start === end) {
      e.preventDefault(); ta.selectionStart = ta.selectionEnd = start + 1;
    }
  }

  // Kursor doim ko'rinib tursin: uzun qatordan keyin Enter bosilsa, oyna chap boshiga qaytadi.
  // (Kod orqali kursor qo'yilganda brauzer oynani o'zi surmaydi — shuning uchun o'zimiz suramiz.)
  const charWidths = new Map();
  function charWidth(cs) {
    const key = cs.fontSize + "|" + cs.fontFamily;
    if (!charWidths.has(key)) {
      const ctx = document.createElement("canvas").getContext("2d");
      ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      charWidths.set(key, ctx.measureText("M").width || 8);
    }
    return charWidths.get(key);
  }
  function keepCaretVisible(ta) {
    const pos = ta.selectionEnd, v = ta.value;
    const lineStart = v.lastIndexOf("\n", pos - 1) + 1;
    const col = v.slice(lineStart, pos).replace(/\t/g, "  ").length;
    const row = v.slice(0, lineStart).split("\n").length - 1;
    const cs = getComputedStyle(ta);
    const padL = parseFloat(cs.paddingLeft) || 0, padR = parseFloat(cs.paddingRight) || 0;
    const padT = parseFloat(cs.paddingTop) || 0, padB = parseFloat(cs.paddingBottom) || 0;
    const lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.6;
    // gorizontal
    const x = col * charWidth(cs);
    const w = ta.clientWidth - padL - padR;
    if (x < w - 24) { if (ta.scrollLeft) ta.scrollLeft = 0; } // qator boshi ekranga sig'sa — doim chap boshida
    else if (x < ta.scrollLeft) ta.scrollLeft = x - 40;
    else if (x > ta.scrollLeft + w - 16) ta.scrollLeft = x - w + 48;
    // vertikal
    const y = padT + row * lh;
    if (y < ta.scrollTop) ta.scrollTop = Math.max(0, y - padT);
    else if (y + lh > ta.scrollTop + ta.clientHeight - padB) ta.scrollTop = y + lh - ta.clientHeight + padB + 4;
  }
  const followCaret = (ta) => requestAnimationFrame(() => keepCaretVisible(ta));

  function setupEditor(ta, linesEl, { onInput, onRun }) {
    const updateLines = () => {
      const n = ta.value.split("\n").length;
      let s = "";
      for (let i = 1; i <= n; i++) s += i + "\n";
      if (linesEl) { linesEl.textContent = s; linesEl.scrollTop = ta.scrollTop; }
    };
    ta.addEventListener("scroll", () => { if (linesEl) linesEl.scrollTop = ta.scrollTop; });
    ta.addEventListener("input", () => { updateLines(); followCaret(ta); onInput && onInput(ta.value); });
    ta.addEventListener("keydown", (e) => handleKeys(e, ta, onRun));
    return { set(v) { ta.value = v; ta.scrollTop = 0; ta.scrollLeft = 0; updateLines(); } };
  }

  // =====================================================================
  //  Loyiha sahifasi
  // =====================================================================
  function starterOf(p) {
    return { html: p.starter.html || "", css: p.starter.css || "", js: p.starter.js || "" };
  }
  function solutionOf(p) {
    const s = p.solution || {};
    return { html: s.html ?? p.starter.html, css: s.css ?? p.starter.css, js: s.js ?? p.starter.js };
  }

  let saveTimer = null, runTimer = null;
  const mainEditor = setupEditor(el.editor, el.lineNumbers, {
    onRun: () => run(true),
    onInput: (value) => {
      state.code[state.tab] = value;
      const p = PROJECTS[state.index];
      clearTimeout(saveTimer);
      saveTimer = setTimeout(() => p && store.set("code:" + p.id, state.code), 300);
      if (el.autoRun.checked) { clearTimeout(runTimer); runTimer = setTimeout(run, 700); }
    }
  });

  function openProject(i) {
    const p = PROJECTS[i];
    state.index = i;
    state.lessonIndex = -1;
    store.set("last", "p/" + p.id);
    showView("project");

    el.lessonLevel.textContent = LEVELS[p.level];
    el.lessonLevel.className = "badge lvl-" + p.level;
    el.lessonTitle.textContent = `${p.emoji} ${p.title}`;
    el.lessonDesc.textContent = p.desc;
    el.lessonTasks.innerHTML = p.tasks.map((t) => `<li>${t}</li>`).join("");
    el.lessonConcepts.innerHTML = "";
    p.concepts.forEach((c) => {
      const span = document.createElement("span");
      span.className = "concept";
      const code = document.createElement("code");
      code.textContent = c;
      span.appendChild(code);
      el.lessonConcepts.appendChild(span);
    });
    updateDoneBtn();

    state.code = Object.assign(starterOf(p), store.get("code:" + p.id, {}));
    setTab("html");
    el.consoleBody.innerHTML = "";
    run();

    el.prevBtn.disabled = i === 0;
    el.nextBtn.disabled = i === PROJECTS.length - 1;
    document.title = `${p.title} — JS Organish`;
    renderList();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  el.prevBtn.addEventListener("click", () => state.index > 0 && go("p/" + PROJECTS[state.index - 1].id));
  el.nextBtn.addEventListener("click", () => {
    if (state.index < PROJECTS.length - 1) go("p/" + PROJECTS[state.index + 1].id);
  });

  // suggestions (js/autocomplete.js) know the language of the tab and the other two files
  el.editor.jsoSources = () => state.code;
  function setTab(tab) {
    state.tab = tab;
    el.editor.dataset.lang = tab;
    el.tabs.forEach((t) => t.classList.toggle("active", t.dataset.tab === tab));
    mainEditor.set(state.code[tab]);
  }
  el.tabs.forEach((t) => t.addEventListener("click", () => setTab(t.dataset.tab)));

  function run(manual) {
    const p = PROJECTS[state.index];
    if (!p) return;
    el.preview = loadFrame(el.preview, buildDoc({ ...state.code, storage: store.get("sandbox:" + p.id, {}) }));
    if (manual === true) {
      el.consoleBody.innerHTML = "";
      el.runBtn.classList.remove("pulse"); void el.runBtn.offsetWidth; el.runBtn.classList.add("pulse");
    }
  }
  el.runBtn.addEventListener("click", () => run(true));

  registerFrame(el.preview, (d) => {
    if (d.type === "esc") { if (el.previewPanel.classList.contains("fullscreen")) toggleFull(false); return; }
    if (d.type === "storage") {
      const p = PROJECTS[state.index];
      if (p) store.set("sandbox:" + p.id, d.data);
      return;
    }
    if (d.type !== "check") logTo(el.consoleBody, d.type, (d.args || []).join(" "));
  });
  el.clearConsole.addEventListener("click", () => { el.consoleBody.innerHTML = ""; });

  function flash(wrap) {
    wrap.classList.remove("flash"); void wrap.offsetWidth; wrap.classList.add("flash");
  }

  el.resetBtn.addEventListener("click", () => {
    const p = PROJECTS[state.index];
    if (!p || !confirm("Your code will be reset to the starter code. Continue?")) return;
    state.code = starterOf(p);
    store.remove("code:" + p.id);
    setTab(state.tab);
    flash(el.editorWrap);
    run(true);
    toast("↺ Starter code restored");
  });

  el.solutionBtn.addEventListener("click", () => {
    const p = PROJECTS[state.index];
    if (!p) return;
    if (!confirm("Did you try it yourself first? 🙂 The solution will replace your code.")) return;
    state.code = solutionOf(p);
    store.set("code:" + p.id, state.code);
    setTab("js");
    flash(el.editorWrap);
    run(true);
    toast("🔑 Solution loaded — read the code and try to understand it");
  });

  function updateDoneBtn() {
    const p = PROJECTS[state.index];
    const done = p && state.done.has(p.id);
    el.doneBtn.classList.toggle("is-done", !!done);
    el.doneBtn.textContent = done ? "✓ Done" : "Mark as done";
  }

  function toggleDone(key, title) {
    if (state.done.has(key)) {
      state.done.delete(key);
      toast("Mark removed");
    } else {
      state.done.add(key);
      confetti();
      document.dispatchEvent(new CustomEvent("jso:activity", { detail: { id: key, points: key.includes(":") ? 1 : 2 } }));
      const all = state.done.size >= PROJECTS.length + LESSONS.length + REACT_LESSONS.length + BUGS.length;
      toast(all ? "🏆 Everything is done! You're amazing!" : `🎉 Great job! "${title}" is done`);
    }
    store.set("done", [...state.done]);
    updateProgress();
    renderList();
  }

  el.doneBtn.addEventListener("click", () => {
    const p = PROJECTS[state.index];
    if (!p) return;
    toggleDone(p.id, p.title);
    updateDoneBtn();
  });

  // To'liq ekran
  function toggleFull(force) {
    const on = el.previewPanel.classList.toggle("fullscreen", force);
    el.fullBtn.textContent = on ? "✕" : "⛶";
  }
  el.fullBtn.addEventListener("click", () => toggleFull());
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && el.previewPanel.classList.contains("fullscreen")) toggleFull(false);
  });

  // =====================================================================
  //  Darslar
  // =====================================================================
  const KEYWORDS = "const|let|var|function|return|if|else|for|of|in|while|do|new|class|this|true|false|null|undefined|typeof|instanceof|await|async|try|catch|finally|throw|break|continue|switch|case|default|delete";
  const TOKEN_RE = new RegExp(
    "(\\/\\/[^\\n]*)" +                                                   // 1 izoh
    "|(`(?:\\\\[\\s\\S]|[^`\\\\])*`|\"(?:\\\\.|[^\"\\\\\\n])*\"|'(?:\\\\.|[^'\\\\\\n])*')" + // 2 matn
    "|(\\b\\d+(?:\\.\\d+)?\\b)" +                                          // 3 son
    "|(\\b(?:" + KEYWORDS + ")\\b)" +                                      // 4 kalit so'z
    "|(<\\/?[A-Za-z][\\w.]*|\\/>)" +                                         // 5 JSX teg
    "|([A-Za-z_$][\\w$]*)(?=\\s*\\()",                                     // 6 funksiya chaqiruvi
    "g"
  );

  // Oddiy sintaksis ranglash
  function highlight(code) {
    let out = "", last = 0, m;
    TOKEN_RE.lastIndex = 0;
    while ((m = TOKEN_RE.exec(code))) {
      out += esc(code.slice(last, m.index));
      const cls = m[1] ? "c" : m[2] ? "s" : m[3] ? "n" : m[4] ? "k" : m[5] ? "t" : "f";
      out += `<span class="t-${cls}">${esc(m[0])}</span>`;
      last = TOKEN_RE.lastIndex;
    }
    return out + esc(code.slice(last));
  }

  // Ishga tushiriladigan va tahrirlanadigan kod bloki
  function codeBlock(code, demo, opts = {}) {
    const react = !!opts.react;
    const runnable = opts.run !== false;
    // "⌨️ Write it" — an editor window where you type the example yourself (js/writer.js); not for terminal commands
    const writable = !!window.JSO_WRITER && !/TERMINAL/i.test(opts.lang || "");
    const box = document.createElement("div");
    box.className = "code-block";
    box.innerHTML = `<div class="code-bar"><span class="lang"></span>
      ${runnable ? `<button class="btn btn-small btn-ghost" data-act="edit" title="Change the code and see the result">✏️ Edit</button>` : ""}
            <button class="btn btn-small btn-ghost" data-act="copy" title="Copy">📋</button>
      ${writable ? `<button class="btn btn-small btn-ghost" data-act="write" title="Open an editor and write this code yourself">⌨️ <span></span></button>` : ""}
      ${runnable ? `<button class="btn btn-small btn-primary" data-act="run">▶ Run</button>` : ""}</div><pre></pre>`;
    box.querySelector(".lang").textContent = opts.lang || (react ? "JSX" : "JAVASCRIPT");
    let runTicket = 0;
    const pre = box.querySelector("pre");
    pre.innerHTML = highlight(code);
    let ta = null, out = null, frame = null, logs = null;
    const current = () => (ta ? ta.value : code);

    const runIt = () => {
      if (!out) {
        out = document.createElement("div");
        out.className = "run-out";
        frame = document.createElement("iframe");
        frame.setAttribute("sandbox", "allow-scripts allow-modals allow-forms");
        frame.title = "Example result";
        if (!demo && !react) frame.style.display = "none";
        logs = document.createElement("div");
        logs.className = "console-body";
        out.append(frame, logs);
        box.append(out);
        registerFrame(frame, (d) => {
          if (d.type === "noview") { frame.style.display = "none"; return; }
          if (d.type === "log" || d.type === "info" || d.type === "warn" || d.type === "error") {
            logTo(logs, d.type, (d.args || []).join(" "));
          }
        });
      }
      const hint = demo || react ? "Try interacting with the result above 👆" : "(nothing has been logged yet)";
      logs.innerHTML = `<div class="empty">${react && !reactReady() ? "⏳ Loading React..." : hint}</div>`;
      const ticket = ++runTicket;
      makeDoc({ html: demo || "", code: current(), react }).then((r) => {
        if (ticket !== runTicket) return;
        logs.innerHTML = `<div class="empty">${hint}</div>`;
        if (r.error) {
          logs.innerHTML = "";
          logTo(logs, "error", r.error);
          frame = loadFrame(frame, "<!DOCTYPE html><body></body>");
          return;
        }
        if (react) frame.style.display = "";
        frame = loadFrame(frame, r.doc);
      });
    };

    if (writable) {
      const wb = box.querySelector('[data-act="write"]');
      wb.dataset.wkey = opts.key || "";
      const label = () => { wb.querySelector("span").textContent = window.JSO_WRITER.has(opts.key) ? "Continue" : "Write it"; };
      label();
      wb.addEventListener("click", () => window.JSO_WRITER.open({ code, react, key: opts.key, title: opts.title, onClose: label }));
    }
    if (runnable) box.querySelector('[data-act="run"]').addEventListener("click", runIt);
    box.querySelector('[data-act="copy"]').addEventListener("click", () => {
      try { navigator.clipboard.writeText(current()); toast("📋 Copied"); } catch (e) { /* ignore */ }
    });
    if (runnable) box.querySelector('[data-act="edit"]').addEventListener("click", (e) => {
      if (!ta) {
        ta = document.createElement("textarea");
        ta.spellcheck = false;
        ta.value = code;
        ta.rows = code.split("\n").length + 1;
        ta.addEventListener("keydown", (ev) => handleKeys(ev, ta, runIt));
        ta.addEventListener("input", () => followCaret(ta));
        pre.replaceWith(ta);
        ta.focus();
        e.currentTarget.textContent = "↺ Restore original";
        toast("✏️ Change the code and press ▶");
      } else {
        ta.value = code;
        ta.rows = code.split("\n").length + 1;
      }
    });
    return box;
  }

  function openLesson(track, i) {
    const T = TRACKS[track];
    const l = T.items[i];
    state.track = track;
    state.lessonIndex = i;
    state.index = -1;
    store.set("last", track + "/" + l.id);
    showView("lesson");

    const isBug = track === "b";
    const sections = l.sections || [];
    el.lvNum.textContent = isBug ? `🐞 Bug #${i + 1}` : (T.react ? "⚛️ React · " : "") + "Lesson " + (i + 1);
    el.lvNum.className = "badge " + (isBug ? "lvl-" + l.level : T.react ? "lvl-react" : "lvl-1");
    el.lvMeta.textContent = isBug
      ? `${LEVELS[l.level]} · ⏱ ~${l.minutes} min · ${l.react ? "⚛️ React" : "JavaScript"}`
      : `⏱ ${l.minutes} min · ${sections.length} sections · ✍️ exercise`;
    el.exHeading.textContent = isBug ? "🐞 Find the bug and fix it" : "✍️ Exercise";
    el.lvTitle.textContent = `${l.emoji} ${l.title}`;
    el.lvIntro.innerHTML = l.intro;

    // Bo'limlar va mundarija
    el.lvSections.innerHTML = "";
    el.lvToc.innerHTML = "";
    const addToc = (label, target) => {
      const a = document.createElement("a");
      a.href = "#";
      a.textContent = label;
      a.addEventListener("click", (e) => { e.preventDefault(); target.scrollIntoView({ behavior: "smooth" }); });
      el.lvToc.appendChild(a);
    };
    sections.forEach((s, n) => {
      const sec = document.createElement("section");
      sec.className = "sec";
      sec.style.animationDelay = n * 80 + "ms";
      sec.innerHTML = `<h2><span class="sec-num">${n + 1}</span><span class="sec-title"></span></h2><div class="sec-body">${s.html}</div>`;
      sec.querySelector(".sec-title").textContent = s.h;
      if (s.code) sec.appendChild(codeBlock(s.code, s.demo, { react: T.react, lang: s.lang, run: s.run, key: `${track}/${l.id}/${n}`, title: s.h }));
      el.lvSections.appendChild(sec);
      addToc(`${n + 1}. ${s.h}`, sec);
    });

    // Real loyihada
    el.lvReal.classList.toggle("hidden", !l.real);
    el.lvToc.classList.toggle("hidden", !sections.length);
    el.lvReal.innerHTML = "";
    if (l.real) {
      el.lvReal.innerHTML = `<span class="real-label">🏢 IN REAL PROJECTS</span><h3></h3><div class="real-body">${l.real.html}</div>`;
      el.lvReal.querySelector("h3").textContent = l.real.title;
      if (l.real.code) el.lvReal.appendChild(codeBlock(l.real.code, l.real.demo, { react: T.react, key: `${track}/${l.id}/real`, title: l.real.title }));
      addToc("🏢 In real projects", el.lvReal);
    }
    addToc("✍️ Exercise", document.querySelector("#lvExercise"));

    if (T.react || l.react) preloadReact();
    setupExercise(l);

    // Amalda ko'ring
    const p = l.project ? PROJECTS.find((x) => x.id === l.project) : null;
    el.lvProject.innerHTML = "";
    if (p) {
      el.lvProject.innerHTML = `<span class="pb-emoji">${p.emoji}</span>
        <div class="pb-text">${T.react
          ? "<b>Compare:</b> the plain JavaScript version of this is the <b>" + esc(p.title) + "</b> project."
          : "<b>See it in practice:</b> what you learned here is used in the <b>" + esc(p.title) + "</b> project."}<br>
        <small>${esc(p.desc)}</small></div>
        <button class="btn btn-ghost">Open the project →</button>`;
      el.lvProject.querySelector("button").addEventListener("click", () => go("p/" + p.id));
    }

    el.lvPrev.disabled = i === 0;
    el.lvNext.textContent = i === T.items.length - 1
      ? (track !== "l" ? "Back to home 🏠" : "Go to projects 🧩")
      : isBug ? "Next bug →" : "Next lesson →";
    el.lvPrev.textContent = isBug ? "← Previous bug" : "← Previous lesson";
    updateLessonDone();
    document.title = `${l.title} — JS Organish`;
    renderList();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  el.lvPrev.addEventListener("click", () => {
    const items = TRACKS[state.track].items;
    if (state.lessonIndex > 0) go(state.track + "/" + items[state.lessonIndex - 1].id);
  });
  el.lvNext.addEventListener("click", () => {
    const i = state.lessonIndex, items = TRACKS[state.track].items;
    if (i < items.length - 1) go(state.track + "/" + items[i + 1].id);
    else if (state.track !== "l") go("");
    else if (PROJECTS[0]) go("p/" + PROJECTS[0].id);
  });

  function updateLessonDone() {
    const l = currentLesson();
    const done = l && state.done.has(lessonKey(l.id, state.track));
    el.lvDone.classList.toggle("is-done", !!done);
    const isBug = state.track === "b";
    el.lvDone.textContent = done ? (isBug ? "✓ Fixed" : "✓ Learned") : (isBug ? "Mark as fixed" : "Mark as learned");
  }
  el.lvDone.addEventListener("click", () => {
    const l = currentLesson();
    if (!l) return;
    toggleDone(lessonKey(l.id, state.track), l.title);
    updateLessonDone();
  });

  // ---------- Mashq ----------
  let exSaveTimer = null, exRunTimer = null, checkTimer = null;
  const currentLesson = () => TRACKS[state.track].items[state.lessonIndex];
  const isReact = () => TRACKS[state.track].react || !!(currentLesson() && currentLesson().react);

  const exEditor = setupEditor(el.exEditor, el.exLines, {
    onRun: () => exRun(),
    onInput: (value) => {
      const l = currentLesson();
      if (!l) return;
      clearTimeout(exSaveTimer);
      exSaveTimer = setTimeout(() => { exSaveTimer = null; store.set("lcode:" + l.id, value); }, 300);
      clearTimeout(exRunTimer);
      exRunTimer = setTimeout(() => exRun(), 800);
    }
  });

  function setupExercise(l) {
    const ex = l.exercise;
    el.exTask.innerHTML = ex.task;
    el.exHint.innerHTML = "💡 <b>Hint:</b> " + ex.hint;
    el.exHint.classList.add("hidden");
    el.exResult.className = "ex-result";
    el.exResult.innerHTML = "";
    const hasView = !!ex.html || isReact();
    el.exOut.classList.toggle("no-html", !hasView);
    el.exOutTitle.textContent = hasView ? "Result and console" : "Console";
    el.exLang.textContent = isReact() ? "JSX" : "JS";
    exEditor.set(store.get("lcode:" + l.id, ex.starter));
    exRun();
  }

  function exDoc(withTest) {
    const ex = currentLesson().exercise;
    return makeDoc({
      html: ex.html || "", css: ex.css || "", code: el.exEditor.value,
      test: withTest ? ex.test : null, react: isReact()
    });
  }

  let exTicket = 0; // eskirgan (kechikkan) natijalarni e'tiborsiz qoldirish uchun
  async function exRun() {
    if (!currentLesson()) return;
    clearTimeout(checkTimer);
    const ticket = ++exTicket;
    const waitReact = isReact() && !reactReady();
    el.exConsole.innerHTML = `<div class="empty">${waitReact ? "⏳ Loading React..." : "Console: console.log output appears here"}</div>`;
    const r = await exDoc(false);
    if (ticket !== exTicket) return;
    if (r.error) {
      el.exConsole.innerHTML = "";
      logTo(el.exConsole, "error", r.error);
      el.exPreview = loadFrame(el.exPreview, "<!DOCTYPE html><body></body>");
      return;
    }
    if (waitReact) el.exConsole.innerHTML = `<div class="empty">Console: console.log output appears here</div>`;
    el.exPreview = loadFrame(el.exPreview, r.doc);
  }

  async function exCheck() {
    if (!currentLesson()) return;
    const ticket = ++exTicket;
    el.exConsole.innerHTML = "";
    el.exResult.className = "ex-result wait";
    el.exResult.textContent = "⏳ Checking...";
    el.exCheck.classList.remove("ex-check-pulse"); void el.exCheck.offsetWidth; el.exCheck.classList.add("ex-check-pulse");
    const r = await exDoc(true);
    if (ticket !== exTicket) return;
    if (r.error) {
      logTo(el.exConsole, "error", r.error);
      showCheck({ pass: false, fails: ["There is a syntax error in the code — see the hint in the console: " + r.error] });
      return;
    }
    el.exPreview = loadFrame(el.exPreview, r.doc);
    clearTimeout(checkTimer);
    checkTimer = setTimeout(() => {
      showCheck({ pass: false, fails: ["The check did not finish. There may be an error or an infinite loop — look at the console."] });
    }, 7000);
  }

  function showCheck(d) {
    clearTimeout(checkTimer);
    const l = currentLesson();
    if (!l) return;
    if (d.pass) {
      el.exResult.className = "ex-result pass";
      const last = state.lessonIndex === TRACKS[state.track].items.length - 1;
      const isBug = state.track === "b";
      el.exResult.innerHTML = `<b>🎉 Correct! Great job.</b><br>${isBug
          ? "Bug found and fixed — just like a real developer! 🕵️"
          : "Exercise completed — the lesson is marked as \"learned\"."}
        <br><button class="btn btn-primary btn-small">${last
          ? (state.track !== "l" ? "Back to home 🏠" : "Go to projects 🧩")
          : isBug ? "Go to the next bug →" : "Go to the next lesson →"}</button>`;
      document.dispatchEvent(new CustomEvent("jso:activity", { detail: { id: lessonKey(l.id, state.track), points: 1 } }));
      el.exResult.querySelector("button").addEventListener("click", () => el.lvNext.click());
      if (!state.done.has(lessonKey(l.id, state.track))) {
        state.done.add(lessonKey(l.id, state.track));
        store.set("done", [...state.done]);
        confetti();
        updateProgress();
        renderList();
        updateLessonDone();
      }
    } else {
      el.exResult.className = "ex-result fail";
      el.exResult.innerHTML = `<b>🤔 Not quite yet:</b><ul>${(d.fails || []).map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
        <small>💡 Press "Hint" or look at the errors in the console. Making mistakes is part of learning!</small>`;
    }
  }

  registerFrame(el.exPreview, (d) => {
    if (d.type === "check") return showCheck(d);
    if (d.type === "storage") return;
    logTo(el.exConsole, d.type, (d.args || []).join(" "));
  });

  el.exRun.addEventListener("click", exRun);
  el.exCheck.addEventListener("click", exCheck);
  el.exHintBtn.addEventListener("click", () => el.exHint.classList.toggle("hidden"));
  el.exReset.addEventListener("click", () => {
    const l = currentLesson();
    if (!l || !confirm("The exercise code will be reset to the starter code. Continue?")) return;
    store.remove("lcode:" + l.id);
    exEditor.set(l.exercise.starter);
    el.exResult.className = "ex-result"; el.exResult.innerHTML = "";
    exRun();
  });
  el.exSolution.addEventListener("click", () => {
    const l = currentLesson();
    if (!l) return;
    if (!confirm("Did you try it yourself first? 🙂 The solution will replace your code.")) return;
    exEditor.set(l.exercise.solution);
    store.set("lcode:" + l.id, l.exercise.solution);
    exRun();
    toast("🔑 Read the solution, then press ✓ Check");
  });

  // Loads the saved exercise code again and runs it (used when the 🖥️ code window gives the exercise back)
  function refreshExercise() {
    const l = state.view === "lesson" && currentLesson();
    if (!l) return;
    exEditor.set(store.get("lcode:" + l.id, l.exercise.starter));
    exRun();
  }

  // The window is closing: save the exercise code that has not been saved yet
  window.addEventListener("pagehide", () => {
    const l = currentLesson();
    if (exSaveTimer && l) { clearTimeout(exSaveTimer); exSaveTimer = null; store.set("lcode:" + l.id, el.exEditor.value); }
  });

  // ---------- Several windows or tabs at the same time ----------
  // Another window (for example the 🖥️ code window) saved something: show the fresh data here too,
  // so this window does not write its old copy back over it.
  window.addEventListener("storage", (e) => {
    if (!e.key || !e.key.startsWith("jso:")) return;
    const key = e.key.slice(4);
    if (key === "done") {
      state.done.clear();
      store.get("done", []).forEach((k) => state.done.add(k));
      updateProgress();
      renderList();
      if (state.view === "lesson") updateLessonDone();
      else if (state.view === "project") updateDoneBtn();
      else if (state.view === "home") renderCards();
    } else if (key === "theme") {
      const t = store.get("theme", "dark");
      if (document.documentElement.dataset.theme !== t) applyTheme(t);
    } else if (state.view === "lesson" && currentLesson() && key === "lcode:" + currentLesson().id
      && document.activeElement !== el.exEditor) {
      const l = currentLesson();
      exEditor.set(store.get(key, l.exercise.starter));
    }
  });

  // =====================================================================
  //  Umumiy effektlar
  // =====================================================================
  let toastTimer = null;
  function toast(text) {
    el.toast.textContent = text;
    el.toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove("show"), 2600);
  }

  function confetti() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cv = el.confetti;
    const ctx = cv.getContext("2d");
    cv.width = innerWidth; cv.height = innerHeight;
    const colors = ["#f7df1e", "#7c5cff", "#22d3ee", "#22c55e", "#f43f5e", "#fb923c"];
    const parts = Array.from({ length: 160 }, () => ({
      x: innerWidth / 2 + (Math.random() - 0.5) * 200, y: innerHeight / 2,
      vx: (Math.random() - 0.5) * 16, vy: -Math.random() * 16 - 4,
      size: 5 + Math.random() * 6, rot: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.3,
      color: colors[(Math.random() * colors.length) | 0]
    }));
    let frame = 0;
    (function tick() {
      ctx.clearRect(0, 0, cv.width, cv.height);
      parts.forEach((q) => {
        q.vy += 0.35; q.vx *= 0.99; q.x += q.vx; q.y += q.vy; q.rot += q.vr;
        ctx.save(); ctx.translate(q.x, q.y); ctx.rotate(q.rot);
        ctx.fillStyle = q.color; ctx.fillRect(-q.size / 2, -q.size / 4, q.size, q.size / 2);
        ctx.restore();
      });
      if (++frame < 180) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, cv.width, cv.height);
    })();
  }

  // Tugmalarda to'lqin (ripple) effekti
  document.addEventListener("pointerdown", (e) => {
    const btn = e.target.closest(".btn");
    if (!btn) return;
    const r = btn.getBoundingClientRect();
    const size = Math.max(r.width, r.height);
    const span = document.createElement("span");
    span.className = "ripple";
    span.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - r.left - size / 2}px;top:${e.clientY - r.top - size / 2}px`;
    btn.appendChild(span);
    span.addEventListener("animationend", () => span.remove());
  });

  // ---------- Plaginlar uchun API ----------
  const api = {
    store, state, esc, highlight, toast, confetti, go, showView, lessonKey, renderList,
    makeDoc, logTo, registerFrame, loadFrame, handleKeys, followCaret, typeOverCloser, reactReady, preloadReact, compileReact,
    loadReactKit, reactScripts, pickComponent, compileMessage, errorTip,
    LESSONS, REACT_LESSONS, BUGS, PROJECTS, TRACKS,
    refreshExercise,
    addRoute: (re, fn) => extraRoutes.push({ re, fn }),
    onHome: (fn) => hooks.home.push(fn),
    onListRender: (fn) => hooks.list.push(fn)
  };
  (window.JSO_PLUGINS || []).forEach((plugin) => {
    try { plugin(api); } catch (e) { console.error("Plugin error:", e); }
  });

  // ---------- Boshlash ----------
  updateProgress();
  if (!store.get("last", null)) el.continueBtn.textContent = "All lessons";
  route();
})();
