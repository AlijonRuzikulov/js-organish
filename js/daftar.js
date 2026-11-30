// 📝 Kod daftari — faqat kod ko'rinadigan, butun ekranli erkin yozish oynasi.
// Enter oddiy ishlaydi: yangi qator har doim boshidan boshlanadi (avtomatik surish yo'q).
// Juft belgilar ( [ { " ' ` avtomatik yopiladi; takliflar js/autocomplete.js da.
(window.JSO_PLUGINS = window.JSO_PLUGINS || []).push(function (api) {
  "use strict";

  const { store, toast, go, showView, makeDoc, logTo, registerFrame } = api;
  const $ = (s) => document.querySelector(s);
  const view = $("#daftarView");
  if (!view) return;

  const START = `// 📝 Kod daftari — bu yerda erkin yozing va mashq qiling.
// Ctrl + Enter — ishga tushirish. Yozganlaringiz avtomatik saqlanadi.
// Yozganda takliflar chiqadi: ↑↓ — tanlash, Enter / Tab — qo'yish, Ctrl + Space — ro'yxatni ochish.

console.log("Salom, dunyo!");
`;

  let mode = store.get("daftar:mode", "js");        // js | react
  let size = store.get("daftar:size", 16);          // shrift o'lchami (px)

  view.innerHTML = `
    <div class="df-bar">
      <button class="df-btn" data-act="back" title="Orqaga">←</button>
      <span class="df-title">📝 Kod daftari</span>
      <div class="df-mode" role="tablist">
        <button data-mode="js">JS</button>
        <button data-mode="react">⚛️ React</button>
      </div>
      <span class="df-saved" id="dfSaved">✓ saqlandi</span>
      <span class="df-space"></span>
      <button class="df-btn" data-act="smaller" title="Shriftni kichraytirish">A−</button>
      <button class="df-btn" data-act="bigger" title="Shriftni kattalashtirish">A+</button>
      <button class="df-btn" data-act="copy" title="Hammasini nusxalash">📋</button>
      <button class="df-btn" data-act="clear" title="Tozalash">🗑</button>
      <button class="df-btn df-run" data-act="run" title="Ctrl + Enter">▶ <span>Ishga tushirish</span></button>
    </div>
    <div class="df-editor">
      <pre class="df-lines" id="dfLines">1</pre>
      <textarea id="dfText" spellcheck="false" autocomplete="off" autocapitalize="off" autocorrect="off"
        placeholder="Kod yozishni boshlang..."></textarea>
    </div>
    <div class="df-out hidden" id="dfOut">
      <div class="df-out-head">
        <span id="dfOutTitle">Konsol</span>
        <span class="df-space"></span>
        <button class="df-btn" data-act="clear-out">Tozalash</button>
        <button class="df-btn" data-act="close-out" title="Yopish (Esc)">✕</button>
      </div>
      <iframe id="dfFrame" title="Natija" sandbox="allow-scripts allow-modals allow-forms"></iframe>
      <div class="console-body df-console" id="dfConsole"></div>
    </div>`;

  const ta = $("#dfText"), lines = $("#dfLines"), out = $("#dfOut");
  let frame = $("#dfFrame");
  const
    con = $("#dfConsole"), saved = $("#dfSaved");

  ta.value = store.get("daftar:code", START);

  function updateLines() {
    const n = ta.value.split("\n").length;
    let s = "";
    for (let i = 1; i <= n; i++) s += i + "\n";
    lines.textContent = s;
    lines.scrollTop = ta.scrollTop;
  }
  function applySize() {
    ta.style.fontSize = lines.style.fontSize = size + "px";
    store.set("daftar:size", size);
  }
  function applyMode() {
    view.querySelectorAll("[data-mode]").forEach((b) => b.classList.toggle("active", b.dataset.mode === mode));
    view.classList.toggle("react-mode", mode === "react");
    $("#dfOutTitle").textContent = mode === "react" ? "Natija va konsol" : "Konsol";
    store.set("daftar:mode", mode);
  }

  // Avtomatik saqlash
  let saveTimer = null;
  ta.addEventListener("input", () => {
    updateLines();
    if (api.followCaret) api.followCaret(ta);
    saved.textContent = "…";
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      store.set("daftar:code", ta.value);
      saved.textContent = "✓ saqlandi";
    }, 400);
  });
  ta.addEventListener("scroll", () => { lines.scrollTop = ta.scrollTop; });

  // Juft belgilar
  const PAIRS = { "(": ")", "[": "]", "{": "}", '"': '"', "'": "'", "`": "`" };
  const CLOSERS = new Set([")", "]", "}"]);
  function ins(text) {
    if (!document.execCommand("insertText", false, text)) {
      ta.setRangeText(text, ta.selectionStart, ta.selectionEnd, "end");
      ta.dispatchEvent(new Event("input", { bubbles: true }));
    }
  }

  // Klaviatura: Enter — oddiy (yangi qator boshidan), Tab — 2 bo'sh joy, Ctrl+Enter — ishga tushirish
  ta.addEventListener("keydown", (e) => {
    const a = ta.selectionStart, b = ta.selectionEnd, v = ta.value;
    if (!e.ctrlKey && !e.metaKey && !e.altKey) {
      if (PAIRS[e.key]) {
        const quote = PAIRS[e.key] === e.key;
        if (quote && a === b && v[a] === e.key) { e.preventDefault(); ta.setSelectionRange(a + 1, a + 1); return; }
        if (quote && a === b && /[\w$]/.test(v[a - 1] || "")) return; // o'zbekcha apostrof: o'q, g'isht
        e.preventDefault();
        if (a !== b) { // belgilangan matnni o'rash
          const sel = v.slice(a, b);
          ins(e.key + sel + PAIRS[e.key]);
          ta.setSelectionRange(a + 1, a + 1 + sel.length);
        } else {
          ins(e.key + PAIRS[e.key]);
          ta.setSelectionRange(a + 1, a + 1);
        }
        return;
      }
      if (CLOSERS.has(e.key) && a === b && v[a] === e.key) { e.preventDefault(); ta.setSelectionRange(a + 1, a + 1); return; }
      if (CLOSERS.has(e.key) && api.typeOverCloser && api.typeOverCloser(ta, e.key)) { e.preventDefault(); return; }
      if (e.key === "Backspace" && a === b && a > 0 && PAIRS[v[a - 1]] === v[a]) {
        e.preventDefault();
        ta.setSelectionRange(a - 1, a + 1);
        ins("");
        return;
      }
      // {|} ichida Enter: yopuvchi qavs pastga tushadi, kursor bo'sh qatorning boshida
      if (e.key === "Enter" && a === b && "([{".includes(v[a - 1] || "x") && v[a] === PAIRS[v[a - 1]]) {
        e.preventDefault();
        ins("\n\n");
        ta.setSelectionRange(a + 1, a + 1);
        if (api.followCaret) api.followCaret(ta);
        return;
      }
    }
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); run(); return; }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
      e.preventDefault();
      store.set("daftar:code", ta.value);
      saved.textContent = "✓ saqlandi";
      toast("💾 Saqlandi");
      return;
    }
    if (e.key === "Tab" && !e.shiftKey) {
      e.preventDefault();
      if (!document.execCommand("insertText", false, "  ")) {
        ta.setRangeText("  ", ta.selectionStart, ta.selectionEnd, "end");
        ta.dispatchEvent(new Event("input"));
      }
    }
    // Enter ataylab ushlanmaydi: brauzer yangi qatorni bo'sh joysiz, boshidan ochadi.
  });

  // Ishga tushirish
  registerFrame(frame, (d) => {
    if (d.type === "esc") { out.classList.add("hidden"); ta.focus(); return; }
    if (d.type === "noview") { frame.classList.add("empty"); return; }
    if (d.type === "log" || d.type === "info" || d.type === "warn" || d.type === "error") {
      logTo(con, d.type, (d.args || []).join(" "));
    }
  });

  let ticket = 0;
  async function run() {
    const my = ++ticket;
    out.classList.remove("hidden");
    frame.classList.remove("empty");
    con.innerHTML = `<div class="empty">${mode === "react" && !window.Babel ? "⏳ React yuklanmoqda..." : "Ishga tushirildi — console.log natijalari shu yerda chiqadi"}</div>`;
    const r = await makeDoc({ code: ta.value, react: mode === "react" });
    if (my !== ticket) return;
    if (r.error) {
      con.innerHTML = "";
      logTo(con, "error", r.error);
      frame = api.loadFrame(frame, "<!DOCTYPE html><body></body>");
      return;
    }
    if (mode === "react") con.innerHTML = `<div class="empty">Konsol</div>`;
    frame = api.loadFrame(frame, r.doc);
    const btn = view.querySelector(".df-run");
    btn.classList.remove("pulse"); void btn.offsetWidth; btn.classList.add("pulse");
  }

  // Tugmalar
  view.querySelector(".df-bar").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.mode) { mode = b.dataset.mode; applyMode(); ta.focus(); return; }
    switch (b.dataset.act) {
      case "back": location.hash = returnTo; break;
      case "smaller": size = Math.max(12, size - 2); applySize(); break;
      case "bigger": size = Math.min(28, size + 2); applySize(); break;
      case "copy":
        try { navigator.clipboard.writeText(ta.value); toast("📋 Nusxalandi"); } catch (err) { /* e'tiborsiz */ }
        break;
      case "clear":
        if (!ta.value || confirm("Daftardagi hamma kod o'chiriladi. Davom etamizmi?")) {
          ta.value = "";
          ta.dispatchEvent(new Event("input"));
          ta.focus();
        }
        break;
      case "run": run(); break;
    }
  });
  out.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.act === "clear-out") con.innerHTML = "";
    if (b.dataset.act === "close-out") { out.classList.add("hidden"); ta.focus(); }
  });
  document.addEventListener("keydown", (e) => {
    if (api.state.view === "daftar" && e.key === "Escape" && !out.classList.contains("hidden")) {
      out.classList.add("hidden");
      ta.focus();
    }
  });

  // ← tugmasi daftar qaysi sahifadan ochilgan bo'lsa, o'sha sahifaga qaytaradi
  let returnTo = /^#\/daftar/.test(location.hash) ? "#/" : (location.hash || "#/");
  window.addEventListener("hashchange", (e) => {
    const oldHash = new URL(e.oldURL).hash;
    if (/^#\/daftar/.test(location.hash) && !/^#\/daftar/.test(oldHash)) returnTo = oldHash || "#/";
  });

  api.addRoute(/^#\/daftar/, () => {
    showView("daftar");
    document.title = "Kod daftari — JS Organish";
    updateLines();
    setTimeout(() => ta.focus(), 50);
  });

  // Yon paneldagi "Bugun" bo'limiga havola
  api.onListRender(() => {
    const ul = $("#practiceNav");
    if (!ul) return;
    const li = document.createElement("li");
    li.className = "project-item";
    li.innerHTML = `<span class="num">📝</span><span class="name">Kod daftari</span><span class="side-meta">erkin yozish</span>`;
    li.addEventListener("click", () => go("daftar"));
    ul.appendChild(li);
  });

  const topBtn = $("#daftarBtn");
  if (topBtn) topBtn.addEventListener("click", () => go("daftar"));

  applySize();
  applyMode();
  updateLines();
});
