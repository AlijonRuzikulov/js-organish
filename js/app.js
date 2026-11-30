// JS Organish — asosiy ilova mantiqi
(() => {
  "use strict";

  const PROJECTS = window.PROJECTS || [];
  const LEVELS = { 1: "Oson", 2: "O'rta", 3: "Qiyin" };
  const $ = (sel) => document.querySelector(sel);

  // ---------- Xavfsiz localStorage ----------
  const store = {
    get(key, fallback) {
      try {
        const v = localStorage.getItem("jso:" + key);
        return v === null ? fallback : JSON.parse(v);
      } catch (e) { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem("jso:" + key, JSON.stringify(value)); } catch (e) { /* e'tiborsiz */ }
    },
    remove(key) {
      try { localStorage.removeItem("jso:" + key); } catch (e) { /* e'tiborsiz */ }
    }
  };

  // ---------- Holat ----------
  const state = {
    index: -1,
    tab: "html",
    code: { html: "", css: "", js: "" },
    done: new Set(store.get("done", [])),
    level: "all",
    query: ""
  };

  // ---------- Elementlar ----------
  const el = {
    homeView: $("#homeView"), workspace: $("#workspace"), cards: $("#cards"),
    list: $("#projectList"), search: $("#searchInput"), filters: $("#filters"),
    sidebar: $("#sidebar"), overlay: $("#overlay"), menuBtn: $("#menuBtn"),
    progressFill: $("#progressFill"), progressText: $("#progressText"),
    themeBtn: $("#themeBtn"), homeLink: $("#homeLink"),
    startBtn: $("#startBtn"), continueBtn: $("#continueBtn"),
    lessonLevel: $("#lessonLevel"), lessonTitle: $("#lessonTitle"), lessonDesc: $("#lessonDesc"),
    lessonTasks: $("#lessonTasks"), lessonConcepts: $("#lessonConcepts"), doneBtn: $("#doneBtn"),
    editor: $("#editor"), lineNumbers: $("#lineNumbers"), editorWrap: document.querySelector(".editor-wrap"),
    tabs: document.querySelectorAll(".tab"), runBtn: $("#runBtn"), resetBtn: $("#resetBtn"),
    solutionBtn: $("#solutionBtn"), autoRun: $("#autoRun"),
    preview: $("#preview"), previewPanel: document.querySelector(".preview-panel"), fullBtn: $("#fullBtn"),
    consoleBody: $("#consoleBody"), clearConsole: $("#clearConsole"),
    prevBtn: $("#prevBtn"), nextBtn: $("#nextBtn"),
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
    const total = PROJECTS.length;
    const done = PROJECTS.filter((p) => state.done.has(p.id)).length;
    el.progressFill.style.width = total ? (done / total) * 100 + "%" : "0";
    el.progressText.textContent = `${done} / ${total}`;
  }

  // ---------- Ro'yxat va kartochkalar ----------
  function matches(p) {
    const q = state.query.toLowerCase();
    const okLevel = state.level === "all" || String(p.level) === state.level;
    const okQuery = !q || p.title.toLowerCase().includes(q) ||
      p.concepts.some((c) => c.toLowerCase().includes(q));
    return okLevel && okQuery;
  }

  function renderList() {
    el.list.innerHTML = "";
    PROJECTS.forEach((p, i) => {
      if (!matches(p)) return;
      const li = document.createElement("li");
      li.className = "project-item";
      li.classList.toggle("active", i === state.index);
      li.classList.toggle("done", state.done.has(p.id));
      li.style.animationDelay = Math.min(i * 30, 400) + "ms";
      li.innerHTML = `<span class="num">${state.done.has(p.id) ? "✓" : i + 1}</span>
        <span class="name"></span><span class="emoji">${p.emoji}</span>`;
      li.querySelector(".name").textContent = p.title;
      li.addEventListener("click", () => go(p.id));
      el.list.appendChild(li);
    });
    if (!el.list.children.length) {
      el.list.innerHTML = `<li class="project-item">Hech narsa topilmadi 🤷</li>`;
    }
  }

  function renderCards() {
    el.cards.innerHTML = "";
    PROJECTS.forEach((p, i) => {
      const card = document.createElement("article");
      card.className = "card";
      card.classList.toggle("done", state.done.has(p.id));
      card.style.animationDelay = i * 60 + "ms";
      card.innerHTML = `<span class="card-emoji">${p.emoji}</span>
        <h3></h3><p></p>
        <div class="card-foot"><span class="badge lvl-${p.level}">${LEVELS[p.level]}</span>
        <span>${p.tasks.length} ta vazifa</span></div>`;
      card.querySelector("h3").textContent = `${i + 1}. ${p.title}`;
      card.querySelector("p").textContent = p.desc;
      card.addEventListener("click", () => go(p.id));
      // Sichqoncha ortidan yorug'lik
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", e.clientX - r.left + "px");
        card.style.setProperty("--my", e.clientY - r.top + "px");
      });
      el.cards.appendChild(card);
    });
  }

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

  // ---------- Marshrutlash (#/p/id) ----------
  function go(id) {
    location.hash = id ? "#/p/" + id : "#/";
  }

  function route() {
    const m = location.hash.match(/^#\/p\/([\w-]+)/);
    const i = m ? PROJECTS.findIndex((p) => p.id === m[1]) : -1;
    if (i >= 0) openProject(i);
    else showHome();
    closeMenu();
  }
  window.addEventListener("hashchange", route);

  function showHome() {
    state.index = -1;
    el.workspace.classList.add("hidden");
    el.homeView.classList.remove("hidden");
    renderCards();
    renderList();
    document.title = "JS Organish — Real loyihalar";
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  el.homeLink.addEventListener("click", (e) => { e.preventDefault(); go(""); });
  el.startBtn.addEventListener("click", () => PROJECTS[0] && go(PROJECTS[0].id));
  el.continueBtn.addEventListener("click", () => {
    const last = store.get("last", null);
    if (!last) {
      document.querySelector(".section-title").scrollIntoView({ behavior: "smooth" });
      return;
    }
    go(last);
  });

  // ---------- Loyihani ochish ----------
  function starterOf(p) {
    return { html: p.starter.html || "", css: p.starter.css || "", js: p.starter.js || "" };
  }
  function solutionOf(p) {
    const s = p.solution || {};
    return { html: s.html ?? p.starter.html, css: s.css ?? p.starter.css, js: s.js ?? p.starter.js };
  }

  function openProject(i) {
    const p = PROJECTS[i];
    state.index = i;
    store.set("last", p.id);

    el.homeView.classList.add("hidden");
    el.workspace.classList.remove("hidden");
    // kirish animatsiyasini qayta ishga tushirish
    el.workspace.style.animation = "none"; void el.workspace.offsetWidth; el.workspace.style.animation = "";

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
    clearConsole();
    run();

    el.prevBtn.disabled = i === 0;
    el.nextBtn.disabled = i === PROJECTS.length - 1;
    document.title = `${p.title} — JS Organish`;
    renderList();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  el.prevBtn.addEventListener("click", () => state.index > 0 && go(PROJECTS[state.index - 1].id));
  el.nextBtn.addEventListener("click", () => {
    if (state.index < PROJECTS.length - 1) go(PROJECTS[state.index + 1].id);
  });

  // ---------- Bajarildi ----------
  function updateDoneBtn() {
    const p = PROJECTS[state.index];
    const done = p && state.done.has(p.id);
    el.doneBtn.classList.toggle("is-done", !!done);
    el.doneBtn.textContent = done ? "✓ Bajarilgan" : "Bajarildi deb belgilash";
  }

  el.doneBtn.addEventListener("click", () => {
    const p = PROJECTS[state.index];
    if (!p) return;
    if (state.done.has(p.id)) {
      state.done.delete(p.id);
      toast("Belgi olib tashlandi");
    } else {
      state.done.add(p.id);
      confetti();
      const all = state.done.size === PROJECTS.length;
      toast(all ? "🏆 Barcha loyihalar bajarildi! Siz zo'rsiz!" : `🎉 Ajoyib! "${p.title}" bajarildi`);
    }
    store.set("done", [...state.done]);
    updateDoneBtn();
    updateProgress();
    renderList();
  });

  // ---------- Muharrir ----------
  function setTab(tab) {
    state.tab = tab;
    el.tabs.forEach((t) => t.classList.toggle("active", t.dataset.tab === tab));
    el.editor.value = state.code[tab];
    el.editor.scrollTop = 0;
    updateLines();
  }
  el.tabs.forEach((t) => t.addEventListener("click", () => setTab(t.dataset.tab)));

  function updateLines() {
    const n = el.editor.value.split("\n").length;
    let s = "";
    for (let i = 1; i <= n; i++) s += i + "\n";
    el.lineNumbers.textContent = s;
    el.lineNumbers.scrollTop = el.editor.scrollTop;
  }
  el.editor.addEventListener("scroll", () => { el.lineNumbers.scrollTop = el.editor.scrollTop; });

  let saveTimer = null;
  let runTimer = null;
  el.editor.addEventListener("input", () => {
    state.code[state.tab] = el.editor.value;
    updateLines();
    const p = PROJECTS[state.index];
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => p && store.set("code:" + p.id, state.code), 300);
    if (el.autoRun.checked) {
      clearTimeout(runTimer);
      runTimer = setTimeout(run, 700);
    }
  });

  // Matn kiritish (bekor qilish — Ctrl+Z ishlashi uchun execCommand dan foydalanamiz)
  function insertText(text) {
    el.editor.focus();
    if (!document.execCommand("insertText", false, text)) {
      el.editor.setRangeText(text, el.editor.selectionStart, el.editor.selectionEnd, "end");
      el.editor.dispatchEvent(new Event("input"));
    }
  }

  const PAIRS = { "(": ")", "[": "]", "{": "}", '"': '"', "'": "'", "`": "`" };

  el.editor.addEventListener("keydown", (e) => {
    const ta = el.editor;
    const { selectionStart: start, selectionEnd: end, value } = ta;

    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault(); run(true); return;
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
      e.preventDefault(); run(true); toast("💾 Saqlandi"); return;
    }
    if (e.key === "Tab") {
      e.preventDefault();
      insertText("  ");
      return;
    }
    if (e.key === "Enter" && !e.ctrlKey && !e.metaKey) {
      // Avvalgi qatordagi bo'sh joylarni saqlaymiz
      e.preventDefault();
      const lineStart = value.lastIndexOf("\n", start - 1) + 1;
      const indent = value.slice(lineStart).match(/^\s*/)[0];
      const before = value[start - 1], after = value[start];
      if ((before === "{" && after === "}") || (before === "(" && after === ")") || (before === "[" && after === "]") ||
          (before === ">" && after === "<")) {
        insertText("\n" + indent + "  " + "\n" + indent);
        ta.selectionStart = ta.selectionEnd = start + indent.length + 3;
      } else {
        insertText("\n" + indent + (before === "{" ? "  " : ""));
      }
      return;
    }
    // Qavslarni avtomatik yopish
    if (PAIRS[e.key] && start === end && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const next = value[start];
      if ((e.key === '"' || e.key === "'" || e.key === "`") && next === e.key) {
        e.preventDefault(); ta.selectionStart = ta.selectionEnd = start + 1; return;
      }
      e.preventDefault();
      insertText(e.key + PAIRS[e.key]);
      ta.selectionStart = ta.selectionEnd = start + 1;
      return;
    }
    if (Object.values(PAIRS).includes(e.key) && value[start] === e.key && start === end) {
      e.preventDefault(); ta.selectionStart = ta.selectionEnd = start + 1;
    }
  });

  el.resetBtn.addEventListener("click", () => {
    const p = PROJECTS[state.index];
    if (!p || !confirm("Kodingiz boshlang'ich holatga qaytadi. Davom etamizmi?")) return;
    state.code = starterOf(p);
    store.remove("code:" + p.id);
    setTab(state.tab);
    flash();
    run(true);
    toast("↺ Boshlang'ich kod tiklandi");
  });

  el.solutionBtn.addEventListener("click", () => {
    const p = PROJECTS[state.index];
    if (!p) return;
    if (!confirm("Avval o'zingiz urinib ko'rdingizmi? 🙂 Yechim kodingiz o'rniga yoziladi.")) return;
    state.code = solutionOf(p);
    store.set("code:" + p.id, state.code);
    setTab("js");
    flash();
    run(true);
    toast("🔑 Yechim yuklandi — kodni o'qib, tushunishga harakat qiling");
  });

  function flash() {
    el.editorWrap.classList.remove("flash"); void el.editorWrap.offsetWidth; el.editorWrap.classList.add("flash");
  }

  // ---------- Natijani ishga tushirish ----------
  // iframe "sandbox" ichida ishlaydi (asosiy sahifaga ta'sir qilmaydi).
  // console.* va xatolar postMessage orqali bizning konsolga keladi.
  // localStorage sandbox ichida yo'q, shuning uchun uni xotiradagi nusxa bilan almashtiramiz.
  function bridgeScript(storageData) {
    return `<script>
(function () {
  var send = function (type, args) {
    try {
      parent.postMessage({ __jso: true, type: type, args: [].map.call(args, function (a) {
        if (a instanceof Error) return a.name + ": " + a.message;
        if (a instanceof Element) return "<" + a.tagName.toLowerCase() + (a.id ? "#" + a.id : "") + ">";
        if (typeof a === "object" && a !== null) { try { return JSON.stringify(a); } catch (e) { return String(a); } }
        return String(a);
      }) }, "*");
    } catch (e) {}
  };
  ["log", "info", "warn", "error"].forEach(function (k) {
    var orig = console[k];
    console[k] = function () { send(k, arguments); orig.apply(console, arguments); };
  });
  window.addEventListener("error", function (e) { send("error", [e.message + (e.lineno ? " (qator " + e.lineno + ")" : "")]); });
  window.addEventListener("unhandledrejection", function (e) { send("error", ["Promise: " + (e.reason && e.reason.message || e.reason)]); });

  var data = ${JSON.stringify(storageData).replace(/</g, "\\u003c")};
  var mem = {
    getItem: function (k) { return Object.prototype.hasOwnProperty.call(data, k) ? data[k] : null; },
    setItem: function (k, v) { data[k] = String(v); parent.postMessage({ __jso: true, type: "storage", data: data }, "*"); },
    removeItem: function (k) { delete data[k]; parent.postMessage({ __jso: true, type: "storage", data: data }, "*"); },
    clear: function () { data = {}; parent.postMessage({ __jso: true, type: "storage", data: data }, "*"); },
    key: function (i) { return Object.keys(data)[i] || null; },
    get length() { return Object.keys(data).length; }
  };
  try { Object.defineProperty(window, "localStorage", { value: mem, configurable: true }); } catch (e) {}
})();
<\/script>`;
  }

  function run(manual) {
    const p = PROJECTS[state.index];
    if (!p) return;
    const { html, css, js } = state.code;
    const safeJs = js.replace(/<\/script/gi, "<\\/script");
    el.preview.srcdoc = `<!DOCTYPE html>
<html lang="uz"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
${bridgeScript(store.get("sandbox:" + p.id, {}))}
<style>${css}</style></head>
<body>${html}
<script>${safeJs}
<\/script></body></html>`;
    if (manual === true) {
      clearConsole();
      el.runBtn.classList.remove("pulse"); void el.runBtn.offsetWidth; el.runBtn.classList.add("pulse");
    }
  }
  el.runBtn.addEventListener("click", () => run(true));

  // ---------- Konsol ----------
  function clearConsole() { el.consoleBody.innerHTML = ""; }
  el.clearConsole.addEventListener("click", clearConsole);

  function log(type, text) {
    const div = document.createElement("div");
    div.className = "log " + type;
    div.textContent = (type === "error" ? "❌ " : type === "warn" ? "⚠️ " : "› ") + text;
    el.consoleBody.appendChild(div);
    while (el.consoleBody.children.length > 200) el.consoleBody.firstChild.remove();
    el.consoleBody.scrollTop = el.consoleBody.scrollHeight;
  }

  window.addEventListener("message", (e) => {
    if (e.source !== el.preview.contentWindow || !e.data || !e.data.__jso) return;
    const p = PROJECTS[state.index];
    if (e.data.type === "storage") {
      if (p) store.set("sandbox:" + p.id, e.data.data);
      return;
    }
    log(e.data.type, (e.data.args || []).join(" "));
  });

  // ---------- To'liq ekran ----------
  function toggleFull(force) {
    const on = el.previewPanel.classList.toggle("fullscreen", force);
    el.fullBtn.textContent = on ? "✕" : "⛶";
  }
  el.fullBtn.addEventListener("click", () => toggleFull());
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && el.previewPanel.classList.contains("fullscreen")) toggleFull(false);
  });

  // ---------- Toast ----------
  let toastTimer = null;
  function toast(text) {
    el.toast.textContent = text;
    el.toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove("show"), 2600);
  }

  // ---------- Konfetti ----------
  function confetti() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cv = el.confetti;
    const ctx = cv.getContext("2d");
    cv.width = innerWidth; cv.height = innerHeight;
    const colors = ["#f7df1e", "#7c5cff", "#22d3ee", "#22c55e", "#f43f5e", "#fb923c"];
    const parts = Array.from({ length: 160 }, () => ({
      x: innerWidth / 2 + (Math.random() - 0.5) * 200,
      y: innerHeight / 2,
      vx: (Math.random() - 0.5) * 16,
      vy: -Math.random() * 16 - 4,
      size: 5 + Math.random() * 6,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.3,
      color: colors[(Math.random() * colors.length) | 0]
    }));
    let frame = 0;
    (function tick() {
      ctx.clearRect(0, 0, cv.width, cv.height);
      parts.forEach((q) => {
        q.vy += 0.35; q.vx *= 0.99;
        q.x += q.vx; q.y += q.vy; q.rot += q.vr;
        ctx.save();
        ctx.translate(q.x, q.y);
        ctx.rotate(q.rot);
        ctx.fillStyle = q.color;
        ctx.fillRect(-q.size / 2, -q.size / 4, q.size, q.size / 2);
        ctx.restore();
      });
      if (++frame < 180) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, cv.width, cv.height);
    })();
  }

  // ---------- Tugmalarda to'lqin (ripple) effekti ----------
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

  // ---------- Boshlash ----------
  updateProgress();
  if (!store.get("last", null)) el.continueBtn.textContent = "Loyihalarni ko'rish";
  route();
})();
