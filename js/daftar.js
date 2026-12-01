// 📝 Kod daftari — faqat kod ko'rinadigan, butun ekranli erkin yozish oynasi.
// Bir nechta daftar: ➕ Yangi — yangi daftar, 📚 — daftarlar ro'yxati (alohida panel, odatda yopiq).
// Enter oddiy ishlaydi: yangi qator har doim boshidan boshlanadi (avtomatik surish yo'q).
// Juft belgilar ( [ { " ' ` avtomatik yopiladi; takliflar js/autocomplete.js da.
(window.JSO_PLUGINS = window.JSO_PLUGINS || []).push(function (api) {
  "use strict";

  const { store, toast, go, showView, makeDoc, logTo, registerFrame } = api;
  const $ = (s) => document.querySelector(s);
  const view = $("#daftarView");
  if (!view) return;

  // Other plugins (the Mentor in js/mentor.js) listen to these events: open, run, error, warn, log, noview
  const emit = (type, detail = {}) =>
    document.dispatchEvent(new CustomEvent("jso:nb-" + type, { detail }));
  const START = `// 📝 Code notebook — write freely and practice here.
// Ctrl + Enter — run. Everything you type is saved automatically.
// Suggestions appear while you type: ↑↓ — choose, Enter / Tab — insert, Ctrl + Space — open the list.
// ➕ New — create a new notebook, 📚 — all your notebooks.

console.log("Hello, world!");
`;

  // =====================================================================
  //  Daftarlar (saqlash)
  // =====================================================================
  // notes: [{ id, title, code, mode: "js" | "react", updated }]
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  let notes = store.get("daftar:notes", null);
  if (!Array.isArray(notes) || !notes.length) {
    // eski (bitta daftarli) versiyadan ko'chirish
    notes = [{ id: uid(), title: "Notebook 1", code: store.get("daftar:code", START), mode: store.get("daftar:mode", "js"), updated: Date.now() }];
  }
  let currentId = store.get("daftar:current", notes[0].id);
  if (!notes.some((n) => n.id === currentId)) currentId = notes[0].id;
  const cur = () => notes.find((n) => n.id === currentId);
  const saveNotes = () => { store.set("daftar:notes", notes); store.set("daftar:current", currentId); };
  saveNotes();

  let mode = cur().mode || "js";                    // js | react
  let size = store.get("daftar:size", 16);          // shrift o'lchami (px)

  view.innerHTML = `
    <div class="df-bar">
      <button class="df-btn" data-act="back" title="Back">←</button>
      <button class="df-btn df-list-btn" data-act="list" title="My notebooks">📚 <span id="dfCount">1</span></button>
      <input class="df-name" id="dfName" maxlength="40" spellcheck="false" autocomplete="off" title="Click to rename the notebook">
      <div class="df-mode" role="tablist">
        <button data-mode="js">JS</button>
        <button data-mode="react">⚛️ React</button>
      </div>
      <span class="df-saved" id="dfSaved">✓ saved</span>
      <span class="df-space"></span>
      <button class="df-btn df-new" data-act="new" title="New notebook">➕ <span>New</span></button>
      <button class="df-btn" data-act="smaller" title="Smaller font">A−</button>
      <button class="df-btn" data-act="bigger" title="Bigger font">A+</button>
      <button class="df-btn" data-act="copy" title="Copy everything">📋</button>
      <button class="df-btn" data-act="clear" title="Clear the code in this notebook">🧹</button>
      <button class="df-btn df-run" data-act="run" title="Ctrl + Enter">▶ <span>Run</span></button>
    </div>
    <div class="df-editor">
      <pre class="df-lines" id="dfLines">1</pre>
      <textarea id="dfText" spellcheck="false" autocomplete="off" autocapitalize="off" autocorrect="off"
        placeholder="Start writing code..."></textarea>
    </div>
    <div class="df-out hidden" id="dfOut">
      <div class="df-out-head">
        <span id="dfOutTitle">Console</span>
        <span class="df-space"></span>
        <button class="df-btn" data-act="clear-out">Clear</button>
        <button class="df-btn" data-act="close-out" title="Close (Esc)">✕</button>
      </div>
      <iframe id="dfFrame" title="Result" sandbox="allow-scripts allow-modals allow-forms"></iframe>
      <div class="console-body df-console" id="dfConsole"></div>
    </div>
    <div class="df-dim hidden" id="dfDim"></div>
    <aside class="df-drawer hidden" id="dfDrawer" aria-label="My notebooks">
      <div class="df-drawer-head">
        <b>📚 My notebooks</b>
        <span class="df-space"></span>
        <button class="df-btn" data-act="close-list" title="Close (Esc)">✕</button>
      </div>
      <button class="df-btn df-run df-new-big" data-act="new">➕ New notebook</button>
      <input class="df-search" id="dfSearch" placeholder="🔎 Search..." spellcheck="false" autocomplete="off">
      <ul class="df-list" id="dfList"></ul>
    </aside>`;

  const ta = $("#dfText"), lines = $("#dfLines"), out = $("#dfOut");
  let frame = $("#dfFrame");
  const con = $("#dfConsole"), saved = $("#dfSaved"), nameInput = $("#dfName"),
    drawer = $("#dfDrawer"), dim = $("#dfDim"), list = $("#dfList"), search = $("#dfSearch");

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
    $("#dfOutTitle").textContent = mode === "react" ? "Result and console" : "Console";
    const n = cur();
    if (n && n.mode !== mode) { n.mode = mode; saveNotes(); renderList(); }
  }

  // ---------- Daftarni ochish / yaratish / o'chirish ----------
  function openNote(id) {
    const n = notes.find((x) => x.id === id);
    if (!n) return;
    flushSave();
    currentId = id;
    ta.value = n.code || "";
    ta.scrollTop = ta.scrollLeft = 0;
    nameInput.value = n.title;
    mode = n.mode || "js";
    applyMode();
    updateLines();
    out.classList.add("hidden");
    con.innerHTML = "";
    saved.textContent = "✓ saved";
    saveNotes();
    renderList();
    if (mode === "react") api.preloadReact();
    emit("open", { id });
  }

  function nextTitle() {
    let max = 0;
    notes.forEach((n) => { const m = /^(?:Notebook|Daftar) (\d+)$/.exec(n.title); if (m) max = Math.max(max, Number(m[1])); });
    return "Notebook " + (max + 1);
  }

  function createNote() {
    flushSave();
    const n = { id: uid(), title: nextTitle(), code: "", mode, updated: Date.now() };
    notes.unshift(n);
    openNote(n.id);
    closeDrawer();
    toast(`➕ "${n.title}" created`);
    setTimeout(() => ta.focus(), 30);
  }

  function deleteNote(id) {
    const n = notes.find((x) => x.id === id);
    if (!n) return;
    if (n.code.trim() && !confirm(`Delete "${n.title}"? The code inside will be lost forever.`)) return;
    notes = notes.filter((x) => x.id !== id);
    if (!notes.length) notes.push({ id: uid(), title: "Notebook 1", code: "", mode: "js", updated: Date.now() });
    if (id === currentId) openNote(sorted()[0].id);
    else { saveNotes(); renderList(); }
    toast("🗑 Notebook deleted");
  }

  // ---------- Ro'yxat (alohida panel) ----------
  const sorted = () => notes.slice().sort((a, b) => b.updated - a.updated);
  const pad = (x) => String(x).padStart(2, "0");
  function when(ts) {
    const d = new Date(ts), now = new Date();
    const dayStart = (x) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
    const diff = Math.round((dayStart(now) - dayStart(d)) / 86400000);
    const hm = pad(d.getHours()) + ":" + pad(d.getMinutes());
    if (diff === 0) return "today " + hm;
    if (diff === 1) return "yesterday " + hm;
    return pad(d.getDate()) + "." + pad(d.getMonth() + 1) + "." + d.getFullYear();
  }
  function preview(code) {
    const line = (code || "").split("\n").map((l) => l.trim()).find((l) => l && !l.startsWith("//"));
    return line ? (line.length > 52 ? line.slice(0, 50) + "…" : line) : "(empty)";
  }

  function renderList() {
    $("#dfCount").textContent = notes.length;
    const q = search.value.trim().toLowerCase();
    const items = sorted().filter((n) => !q || n.title.toLowerCase().includes(q) || (n.code || "").toLowerCase().includes(q));
    list.innerHTML = "";
    items.forEach((n) => {
      const li = document.createElement("li");
      li.className = "df-item" + (n.id === currentId ? " active" : "");
      li.innerHTML = `<div class="df-item-main">
          <div class="df-item-top"><b class="df-item-title"></b><span class="df-badge ${n.mode === "react" ? "react" : ""}">${n.mode === "react" ? "⚛️ React" : "JS"}</span></div>
          <code class="df-item-prev"></code>
          <small>${when(n.updated)}</small>
        </div>
        <button class="df-btn df-del" title="Delete">🗑</button>`;
      li.querySelector(".df-item-title").textContent = n.title;
      li.querySelector(".df-item-prev").textContent = preview(n.code);
      li.addEventListener("click", (e) => {
        if (e.target.closest(".df-del")) { deleteNote(n.id); return; }
        openNote(n.id);
        closeDrawer();
        ta.focus();
      });
      list.appendChild(li);
    });
    if (!items.length) list.innerHTML = `<li class="df-empty">Nothing found 🤷</li>`;
  }

  function openDrawer() {
    renderList();
    drawer.classList.remove("hidden");
    dim.classList.remove("hidden");
    setTimeout(() => search.focus(), 50);
  }
  function closeDrawer() {
    drawer.classList.add("hidden");
    dim.classList.add("hidden");
    search.value = "";
  }
  dim.addEventListener("click", closeDrawer);
  search.addEventListener("input", renderList);
  search.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault(); // aks holda shu Enter ochilgan daftarga bo'sh qator qo'shib qo'yadi
      const first = list.querySelector(".df-item");
      if (first) first.click();
    }
  });
  drawer.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-act]");
    if (!b) return;
    if (b.dataset.act === "new") createNote();
    if (b.dataset.act === "close-list") { closeDrawer(); ta.focus(); }
  });

  // ---------- Nom o'zgartirish ----------
  nameInput.addEventListener("input", () => {
    const n = cur();
    n.title = nameInput.value.slice(0, 40);
    saveNotes();
  });
  nameInput.addEventListener("blur", () => {
    const n = cur();
    if (!n.title.trim()) { n.title = "Untitled notebook"; nameInput.value = n.title; }
    saveNotes();
    renderList();
  });
  nameInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === "Escape") { e.preventDefault(); ta.focus(); }
  });

  // ---------- Avtomatik saqlash ----------
  let saveTimer = null, dirty = false;
  // Yozilgan, lekin hali saqlanmagan kodni joriy daftarga yozib qo'yish
  function flushSave() {
    clearTimeout(saveTimer);
    saveTimer = null;
    if (!dirty) return;
    dirty = false;
    const n = cur();
    if (n) { n.code = ta.value; n.updated = Date.now(); saveNotes(); }
  }
  ta.addEventListener("input", () => {
    updateLines();
    if (api.followCaret) api.followCaret(ta);
    dirty = true;
    saved.textContent = "…";
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      flushSave();
      saved.textContent = "✓ saved";
    }, 400);
  });
  ta.addEventListener("scroll", () => { lines.scrollTop = ta.scrollTop; });
  window.addEventListener("beforeunload", flushSave);

  // ---------- Juft belgilar ----------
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
      flushSave();
      saved.textContent = "✓ saved";
      toast("💾 Saved");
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

  // ---------- Ishga tushirish ----------
  registerFrame(frame, (d) => {
    if (d.type === "esc") { out.classList.add("hidden"); ta.focus(); return; }
    if (d.type === "noview") {
      frame.classList.add("empty");
      emit("noview");
      logTo(con, "info", "ℹ️ No component was found to render. For example: function App() { return <h1>Hello</h1>; }");
      return;
    }
    if (d.type === "log" || d.type === "info" || d.type === "warn" || d.type === "error") {
      const text = (d.args || []).join(" ");
      logTo(con, d.type, text);
      emit(d.type === "error" ? "error" : d.type === "warn" ? "warn" : "log", { text });
    }
  });

  // Kod React (JSX) ga o'xshaydimi?
  const looksReact = (c) =>
    /from\s+["']react["']|\bReact\.|\buse(?:State|Effect)\s*\(/.test(c) ||
    /(?:return|=>|=|\()\s*\(?\s*<(?:[A-Za-z][\w.]*|>)/.test(c);

  let ticket = 0;
  async function run() {
    if (mode === "js" && looksReact(ta.value)) {
      mode = "react";
      applyMode();
      toast("⚛️ The code contains JSX — switched to React mode");
    }
    const my = ++ticket;
    const code = ta.value;
    out.classList.remove("hidden");
    frame.classList.remove("empty");
    con.innerHTML = `<div class="empty">${mode === "react" && !api.reactReady() ? "⏳ Loading React..." : "Running — console.log output appears here"}</div>`;
    const r = await makeDoc({ code, react: mode === "react" });
    if (my !== ticket) return;
    emit("run", { code, mode }); // after React is loaded, so the Mentor's timer measures only the run itself
    if (r.error) {
      con.innerHTML = "";
      logTo(con, "error", r.error);
      emit("error", { text: r.error, compile: true });
      frame = api.loadFrame(frame, "<!DOCTYPE html><body></body>");
      return;
    }
    if (mode === "react") con.innerHTML = `<div class="empty">Console</div>`;
    frame = api.loadFrame(frame, r.doc);
    const btn = view.querySelector(".df-run");
    btn.classList.remove("pulse"); void btn.offsetWidth; btn.classList.add("pulse");
  }

  // ---------- Tugmalar ----------
  view.querySelector(".df-bar").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.mode) { mode = b.dataset.mode; applyMode(); if (mode === "react") api.preloadReact(); ta.focus(); return; }
    switch (b.dataset.act) {
      case "back": flushSave(); location.hash = returnTo; break;
      case "list": drawer.classList.contains("hidden") ? openDrawer() : closeDrawer(); break;
      case "new": createNote(); break;
      case "smaller": size = Math.max(12, size - 2); applySize(); break;
      case "bigger": size = Math.min(28, size + 2); applySize(); break;
      case "copy":
        try { navigator.clipboard.writeText(ta.value); toast("📋 Copied"); } catch (err) { /* ignore */ }
        break;
      case "clear":
        if (!ta.value || confirm("All the code in this notebook will be deleted. Continue?")) {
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
    if (api.state.view !== "daftar" || e.key !== "Escape") return;
    if (!drawer.classList.contains("hidden")) { closeDrawer(); ta.focus(); return; }
    if (!out.classList.contains("hidden")) { out.classList.add("hidden"); ta.focus(); }
  });

  // ← tugmasi daftar qaysi sahifadan ochilgan bo'lsa, o'sha sahifaga qaytaradi
  let returnTo = /^#\/daftar/.test(location.hash) ? "#/" : (location.hash || "#/");
  window.addEventListener("hashchange", (e) => {
    const oldHash = new URL(e.oldURL).hash;
    if (/^#\/daftar/.test(location.hash) && !/^#\/daftar/.test(oldHash)) returnTo = oldHash || "#/";
    if (/^#\/daftar/.test(oldHash) && !/^#\/daftar/.test(location.hash)) { flushSave(); closeDrawer(); }
  });

  api.addRoute(/^#\/daftar/, () => {
    showView("daftar");
    // React'ni orqa fonda oldindan yuklaymiz (JS rejimida biroz kechiktirib)
    setTimeout(api.preloadReact, mode === "react" || looksReact(ta.value) ? 0 : 1500);
    document.title = "Code notebook — JS Organish";
    updateLines();
    setTimeout(() => ta.focus(), 50);
  });

  // Yon paneldagi "Bugun" bo'limiga havola
  api.onListRender(() => {
    const ul = $("#practiceNav");
    if (!ul) return;
    const li = document.createElement("li");
    li.className = "project-item";
    li.innerHTML = `<span class="num">📝</span><span class="name">Code notebook</span><span class="side-meta">${notes.length} ${notes.length === 1 ? "notebook" : "notebooks"}</span>`;
    li.addEventListener("click", () => go("daftar"));
    ul.appendChild(li);
  });

  const topBtn = $("#daftarBtn");
  if (topBtn) topBtn.addEventListener("click", () => go("daftar"));

  // Boshlang'ich holat
  const first = cur();
  ta.value = first.code || "";
  nameInput.value = first.title;
  applySize();
  applyMode();
  updateLines();
  renderList();
});
