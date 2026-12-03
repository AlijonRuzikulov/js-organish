// 🌐 Web editor — write HTML, CSS and JavaScript and see the page at once (like CodePen, in VS Code style).
//  • Three files: index.html, style.css, script.js (Alt + 1 / 2 / 3). The result and the console are next to them.
//  • Suggestions while you type (js/ac-web.js + js/autocomplete.js): tags, attributes, CSS properties and values,
//    YOUR classes and ids; Emmet (div.card, ul>li*3, !); "Enter adds:" shows what will be inserted,
//    and the rest of the word appears in grey right at the cursor. ">" after <div> adds </div>.
//  • Several pages (➕ New), everything is saved. ⬇ .html downloads the page as one file.
//  • 🖥️ Separate window: the editor in its own window (index.html?win=web#/web) — for a second screen.
(window.JSO_PLUGINS = window.JSO_PLUGINS || []).push(function (api) {
  "use strict";

  const { store, toast, go, showView, makeDoc, logTo, registerFrame, loadFrame, highlight, esc, state } = api;
  const $ = (s) => document.querySelector(s);
  const view = $("#webView");
  if (!view || !api.codeEditor) return;
  const WIN = document.documentElement.classList.contains("web-win");

  const FILES = [
    { k: "html", name: "index.html", label: "HTML", color: "#e34c26",
      ph: "Type a tag name (div, p, button...) or < — a list of tags appears.\nEmmet: div.card · ul>li*3 · ! (a page skeleton) — then Enter or Tab." },
    { k: "css", name: "style.css", label: "CSS", color: "#2965f1",
      ph: "Type a selector (body, .card, #btn) — your classes and ids are in the list.\nThen a property (color, display...) — the list shows its values." },
    { k: "js", name: "script.js", label: "JavaScript", color: "#f7df1e",
      ph: "Type document.querySelector(\" — the list shows the ids and classes of your HTML.\nCtrl + Enter — run." }
  ];
  const STARTER = {
    html: `<h1>Hello! 👋</h1>
<p class="text">HTML is on the first tab, CSS on the second, JavaScript on the third.</p>
<button id="btn">Click me</button>
`,
    css: `body {
  font-family: system-ui, sans-serif;
  padding: 24px;
}

.text {
  color: #555;
}

#btn {
  padding: 10px 18px;
  border: none;
  border-radius: 8px;
  background: #7c5cff;
  color: white;
  cursor: pointer;
}
`,
    js: `const btn = document.querySelector("#btn");

btn.addEventListener("click", () => {
  btn.textContent = "Clicked! 🎉";
  console.log("The button was clicked");
});
`
  };

  // =====================================================================
  //  Colours for HTML and CSS (JavaScript uses api.highlight)
  // =====================================================================
  const span = (cls, text) => `<span class="t-${cls}">${esc(text)}</span>`;

  function hlCSS(code) {
    const re = /(\/\*[\s\S]*?(?:\*\/|$))|("(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?)|([{}:;,])|(@[\w-]+)|(#[0-9a-fA-F]{3,8}\b)|(-?(?:\d+\.?\d*|\.\d+)[a-zA-Z%]*)|([.#]?[\w-]+)/g;
    const stack = [];
    let out = "", last = 0, segStart = 0, mode = "sel", m; // sel | prop | val
    while ((m = re.exec(code))) {
      const tok = m[0];
      out += esc(code.slice(last, m.index));
      last = re.lastIndex;
      let cls = "";
      if (m[1]) cls = "c";
      else if (m[2]) cls = mode === "sel" ? "t" : "s";
      else if (m[3]) {
        if (tok === "{") {
          const pre = code.slice(segStart, m.index).trim();
          stack.push(/^@(media|supports|container|layer|(-webkit-)?keyframes)\b/.test(pre) ? "group" : "rule");
          mode = stack[stack.length - 1] === "rule" ? "prop" : "sel";
          segStart = last;
        } else if (tok === "}") {
          stack.pop();
          mode = stack[stack.length - 1] === "rule" ? "prop" : "sel";
          segStart = last;
        } else if (tok === ";") { if (mode === "val") mode = "prop"; segStart = last; }
        else if (tok === ":") { if (mode === "prop") mode = "val"; else if (mode === "sel") cls = "t"; }
      }
      else if (m[4]) cls = "k";
      else if (m[5] || m[6]) cls = mode === "val" ? "n" : "t";
      else cls = mode === "prop" ? "f" : mode === "val" ? "k" : "t";
      out += cls ? span(cls, tok) : esc(tok);
    }
    return out + esc(code.slice(last));
  }

  function hlTag(tag) {
    const m = tag.match(/^(<\/?)([A-Za-z][\w-]*)([\s\S]*?)(\/?>)?$/);
    if (!m) return esc(tag);
    let out = span("t", m[1] + m[2]), r;
    const re = /("[^"]*"?|'[^']*'?)|([^\s="']+)|([\s\S])/g;
    while ((r = re.exec(m[3]))) out += r[1] ? span("s", r[1]) : r[2] ? span("f", r[2]) : esc(r[3]);
    return out + (m[4] ? span("t", m[4]) : "");
  }

  function hlHTML(code) {
    const re = /<!--[\s\S]*?(?:-->|$)|<(script|style)\b((?:[^>"']|"[^"]*"|'[^']*')*)>([\s\S]*?)(?=<\/\1\s*>|$)|<\/?[A-Za-z][\w-]*(?:[^<>"']|"[^"]*"?|'[^']*'?)*>?|&[#\w]+;/gi;
    let out = "", last = 0, m;
    while ((m = re.exec(code))) {
      const tok = m[0];
      out += esc(code.slice(last, m.index));
      last = re.lastIndex;
      if (tok.startsWith("<!--")) out += span("c", tok);
      else if (tok[0] === "&") out += span("n", tok);
      else if (m[1]) {
        const open = tok.slice(0, tok.length - m[3].length);
        out += hlTag(open) + (m[1].toLowerCase() === "script" ? highlight(m[3]) : hlCSS(m[3]));
      } else out += hlTag(tok);
    }
    return out + esc(code.slice(last));
  }

  // =====================================================================
  //  Pages (saved)
  // =====================================================================
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const blank = (title, from) => Object.assign({ id: uid(), title, html: "", css: "", js: "", updated: Date.now() }, from || {});
  let pages = store.get("web:pages", null);
  if (!Array.isArray(pages) || !pages.length) pages = [blank("My first page", STARTER)];
  let curId = store.get("web:current", pages[0].id);
  if (!pages.some((p) => p.id === curId)) curId = pages[0].id;
  const page = () => pages.find((p) => p.id === curId) || pages[0];
  let saveTimer = null;
  function savePages() {
    clearTimeout(saveTimer);
    saveTimer = null;
    store.set("web:pages", pages);
    store.set("web:current", curId);
    if (savedEl) savedEl.textContent = "✓ saved";
  }

  // =====================================================================
  //  The page
  // =====================================================================
  view.innerHTML = `
    <div class="we-bar">
      <button class="df-btn" data-w="back" title="${WIN ? "Close this window" : "Back"}">${WIN ? "✕" : "←"}</button>
      <span class="we-logo" aria-hidden="true">🌐</span>
      <select class="we-pages" id="wePages" title="Your pages" aria-label="Your pages"></select>
      <button class="df-btn" data-w="rename" title="Rename this page">✏️</button>
      <button class="df-btn" data-w="new" title="New page">➕ <span>New</span></button>
      <button class="df-btn" data-w="delete" title="Delete this page">🗑</button>
      <span class="df-saved" id="weSaved">✓ saved</span>
      <span class="df-space"></span>
      <button class="df-btn" data-w="smaller" title="Smaller font">A−</button>
      <button class="df-btn" data-w="bigger" title="Bigger font">A+</button>
      <button class="df-btn" data-w="download" title="Download the page as one .html file — open it in a browser or in VS Code">⬇ <span>.html</span></button>
      <button class="df-btn we-sep" data-w="window" title="Open the web editor in a separate window — for a second screen or the other half of the screen">🖥️ <span>Separate window</span></button>
      <label class="we-auto" title="Run by itself while you type"><input type="checkbox" id="weAuto"> <span>Auto</span></label>
      <button class="df-btn df-run" data-w="run" title="Ctrl + Enter">▶ <span>Run</span></button>
    </div>
    <div class="we-main" id="weMain">
      <section class="we-code">
        <div class="we-tabs" role="tablist">
          ${FILES.map((f, i) => `<button class="we-tab" data-k="${f.k}" role="tab" style="--c:${f.color}" title="Alt + ${i + 1}"><i></i>${f.name}</button>`).join("")}
        </div>
        <div class="we-eds" id="weEds"></div>
      </section>
      <div class="we-split" id="weSplit" title="Drag to change the size"></div>
      <section class="we-out">
        <div class="we-out-head"><span class="dots"><i></i><i></i><i></i></span><span>Result</span><span class="df-space"></span>
          <button class="df-btn" data-w="full" title="Full screen (Esc — back)">⛶</button></div>
        <iframe id="weFrame" title="Result" sandbox="allow-scripts allow-modals allow-forms"></iframe>
        <div class="we-con-head"><span>Console</span><b class="we-errs hidden" id="weErrs"></b><span class="df-space"></span>
          <button class="df-btn" data-w="clear">Clear</button></div>
        <div class="console-body we-console" id="weConsole"></div>
      </section>
    </div>
    <div class="we-status">
      <span id="wePos">Ln 1, Col 1</span><span id="weLang">HTML</span><span class="we-hide-sm">Spaces: 2</span>
      <span class="wr-space"></span>
      <span class="we-hide-sm">💡 Suggestions appear while you type · Ctrl + Space — open the list</span>
    </div>`;

  const mainEl = $("#weMain"), edsEl = $("#weEds"), splitEl = $("#weSplit"), con = $("#weConsole"), errsEl = $("#weErrs");
  const pagesEl = $("#wePages"), posEl = $("#wePos"), langEl = $("#weLang"), autoEl = $("#weAuto");
  const savedEl = $("#weSaved");
  let frame = $("#weFrame");

  let tab = store.get("web:tab", "html");
  if (!FILES.some((f) => f.k === tab)) tab = "html";
  let size = store.get("web:size", 15);
  let auto = store.get("web:auto", true);
  let split = store.get("web:split", 55);
  let runTimer = null, ticket = 0, errs = 0;

  // ---------- the three editors ----------
  const eds = {};
  const sources = () => ({ html: eds.html.value, css: eds.css.value, js: eds.js.value });
  const HL = { html: hlHTML, css: hlCSS, js: highlight };
  FILES.forEach((f) => {
    const ed = api.codeEditor({
      id: "we" + f.k[0].toUpperCase() + f.k.slice(1),
      placeholder: f.ph,
      lang: f.k,
      highlight: HL[f.k],
      onInput: (value) => {
        const p = page();
        p[f.k] = value;
        p.updated = Date.now();
        savedEl.textContent = "";
        clearTimeout(saveTimer);
        saveTimer = setTimeout(savePages, 300);
        if (auto) { clearTimeout(runTimer); runTimer = setTimeout(run, 700); }
      },
      onRun: () => run(true),
      onCaret: (c) => { if (f.k === tab) posEl.textContent = `Ln ${c.row + 1}, Col ${c.col}`; }
    });
    ed.ta.jsoSources = sources; // suggestions know the other two files
    ed.el.dataset.k = f.k;
    edsEl.appendChild(ed.el);
    eds[f.k] = ed;
  });

  function setTab(k, focus) {
    tab = k;
    store.set("web:tab", k);
    view.querySelectorAll(".we-tab").forEach((b) => b.classList.toggle("active", b.dataset.k === k));
    FILES.forEach((f) => eds[f.k].el.classList.toggle("hidden", f.k !== k));
    langEl.textContent = FILES.find((f) => f.k === k).label;
    document.dispatchEvent(new Event("jso:ac-close"));
    eds[k].refresh();
    if (focus) eds[k].focus();
  }

  function loadPage() {
    const p = page();
    FILES.forEach((f) => eds[f.k].set(p[f.k] || ""));
    pagesEl.innerHTML = pages.map((x) => `<option value="${esc(x.id)}">${esc(x.title)}</option>`).join("");
    pagesEl.value = curId;
  }

  const applySize = () => { FILES.forEach((f) => eds[f.k].setSize(size)); store.set("web:size", size); };
  const applySplit = () => mainEl.style.setProperty("--we-split", split + "%");

  // ---------- running ----------
  // a whole page (<!DOCTYPE html><html><body>...) also works: only what is inside it is used
  const bodyOf = (h) => h.replace(/<!DOCTYPE[^>]*>|<\/?(?:html|head|body)\b[^>]*>/gi, "");
  const showErrs = () => { errsEl.textContent = errs; errsEl.classList.toggle("hidden", !errs); };
  async function run(manual) {
    clearTimeout(runTimer);
    const p = page(), t = ++ticket;
    const r = await makeDoc({ html: bodyOf(p.html), css: p.css, code: p.js, storage: store.get("web:sandbox:" + p.id, {}) });
    if (t !== ticket) return;
    con.innerHTML = `<div class="empty">Console: console.log output appears here</div>`;
    errs = 0;
    showErrs();
    frame = loadFrame(frame, r.doc);
    if (manual === true) {
      const b = view.querySelector('[data-w="run"]');
      b.classList.remove("pulse"); void b.offsetWidth; b.classList.add("pulse");
    }
  }
  registerFrame(frame, (d) => {
    if (d.type === "storage") { store.set("web:sandbox:" + page().id, d.data); return; }
    if (d.type === "esc") { setFull(false); return; }
    if (d.type === "error") { errs++; showErrs(); }
    logTo(con, d.type, (d.args || []).join(" "));
  });

  // ---------- full screen result ----------
  function setFull(on) {
    view.classList.toggle("we-full", on);
    view.querySelector('[data-w="full"]').textContent = on ? "✕" : "⛶";
    if (!on) eds[tab].refresh();
  }

  // ---------- download as one file ----------
  function download() {
    const p = page();
    const ind = (s, n) => s.trim() ? s.replace(/\s+$/, "").split("\n").map((l) => (l ? " ".repeat(n) + l : l)).join("\n") : "";
    const doc = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(p.title)}</title>
  <style>
${ind(p.css, 4)}
  </style>
</head>
<body>
${ind(bodyOf(p.html), 2)}

  <script>
${ind(p.js.replace(/<\/script/gi, "<\\/script"), 4)}
  </script>
</body>
</html>
`;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([doc], { type: "text/html" }));
    a.download = (p.title.toLowerCase().replace(/[^\w]+/g, "-").replace(/^-|-$/g, "") || "page") + ".html";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    toast("⬇ " + a.download + " — open it in a browser or in VS Code");
  }

  // ---------- where to go back ----------
  let returnTo = "#/";
  window.addEventListener("hashchange", (e) => {
    const old = e.oldURL ? new URL(e.oldURL).hash : "";
    if (/^#\/web/.test(location.hash) && !/^#\/web/.test(old)) returnTo = old || "#/";
    if (/^#\/web/.test(old) && !/^#\/web/.test(location.hash)) { if (saveTimer) savePages(); setFull(false); }
  });
  function back() {
    if (saveTimer) savePages();
    if (!WIN) { location.hash = returnTo; return; }
    window.close();
    // the window was not opened by the site — it becomes a normal page
    setTimeout(() => location.replace(location.pathname + "#/"), 300);
  }

  // ---------- a separate window ----------
  function openWindow() {
    if (!api.sideWindow) return;
    if (saveTimer) savePages();
    const w = api.sideWindow.open(location.pathname + "?win=web#/web", "jso-web-window", "webwin:rect", "web editor");
    if (!w) return;
    try { w.focus(); } catch (e) { /* ignore */ }
    // this window goes back to where you were (for example a lesson) — the editor is in the other window now
    location.hash = /^#\/web/.test(returnTo) ? "#/" : returnTo;
  }

  // ---------- buttons ----------
  view.querySelector(".we-bar").addEventListener("click", (e) => {
    const b = e.target.closest("[data-w]");
    if (!b) return;
    const p = page();
    switch (b.dataset.w) {
      case "back": back(); return;
      case "run": run(true); break;
      case "smaller": size = Math.max(11, size - 1); applySize(); break;
      case "bigger": size = Math.min(26, size + 1); applySize(); break;
      case "download": download(); break;
      case "window": openWindow(); return;
      case "new": {
        if (saveTimer) savePages();
        let n = pages.length + 1;
        while (pages.some((x) => x.title === "Page " + n)) n++;
        const np = blank("Page " + n);
        pages.push(np);
        curId = np.id;
        savePages();
        loadPage();
        setTab("html", true);
        run();
        toast("➕ A new page. ✏️ — give it a name");
        return;
      }
      case "rename": {
        const name = prompt("Page name:", p.title);
        if (name && name.trim()) { p.title = name.trim().slice(0, 40); savePages(); loadPage(); }
        break;
      }
      case "delete": {
        if (!confirm(`Delete the page "${p.title}"? This can't be undone.`)) break;
        pages = pages.filter((x) => x.id !== p.id);
        store.remove("web:sandbox:" + p.id);
        if (!pages.length) pages.push(blank("Page 1"));
        curId = pages[0].id;
        savePages();
        loadPage();
        run();
        toast("🗑 Page deleted");
        break;
      }
    }
    eds[tab].focus();
  });
  view.querySelector(".we-out").addEventListener("click", (e) => {
    const b = e.target.closest("[data-w]");
    if (!b) return;
    if (b.dataset.w === "full") setFull(!view.classList.contains("we-full"));
    else if (b.dataset.w === "clear") { con.innerHTML = ""; errs = 0; showErrs(); }
  });
  view.querySelector(".we-tabs").addEventListener("click", (e) => {
    const b = e.target.closest(".we-tab");
    if (b) setTab(b.dataset.k, true);
  });
  pagesEl.addEventListener("change", () => {
    if (saveTimer) savePages();
    curId = pagesEl.value;
    savePages();
    loadPage();
    run();
    eds[tab].focus();
  });
  autoEl.checked = auto;
  autoEl.addEventListener("change", () => { auto = autoEl.checked; store.set("web:auto", auto); if (auto) run(); });

  // Alt + 1 / 2 / 3 — the files; Esc — leave the full-screen result
  document.addEventListener("keydown", (e) => {
    if (state.view !== "web") return;
    if (e.altKey && !e.ctrlKey && !e.metaKey && /^Digit[123]$/.test(e.code)) {
      e.preventDefault();
      setTab(FILES[Number(e.code.slice(5)) - 1].k, true);
    } else if (e.key === "Escape" && view.classList.contains("we-full") && !e.defaultPrevented) setFull(false);
  });

  // ---------- the line between the code and the result: drag to resize ----------
  splitEl.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    splitEl.setPointerCapture(e.pointerId);
    mainEl.classList.add("dragging");
    const column = getComputedStyle(mainEl).flexDirection === "column";
    const move = (ev) => {
      const r = mainEl.getBoundingClientRect();
      const f = column ? (ev.clientY - r.top) / r.height : (ev.clientX - r.left) / r.width;
      split = Math.round(Math.min(85, Math.max(15, f * 100)));
      applySplit();
    };
    const up = () => {
      splitEl.removeEventListener("pointermove", move);
      splitEl.removeEventListener("pointerup", up);
      mainEl.classList.remove("dragging");
      store.set("web:split", split);
      eds[tab].refresh();
    };
    splitEl.addEventListener("pointermove", move);
    splitEl.addEventListener("pointerup", up);
  });

  // ---------- another window (the separate window) saved the pages ----------
  window.addEventListener("storage", (e) => {
    if (e.key !== "jso:web:pages") return;
    const fresh = store.get("web:pages", null);
    if (!Array.isArray(fresh) || !fresh.length) return;
    pages = fresh;
    if (!pages.some((p) => p.id === curId)) curId = pages[0].id;
    const p = page();
    FILES.forEach((f) => {
      const ed = eds[f.k];
      if (document.activeElement !== ed.ta && ed.value !== (p[f.k] || "")) ed.set(p[f.k] || "");
    });
    pagesEl.innerHTML = pages.map((x) => `<option value="${esc(x.id)}">${esc(x.title)}</option>`).join("");
    pagesEl.value = curId;
    if (state.view === "web" && auto) { clearTimeout(runTimer); runTimer = setTimeout(run, 400); }
  });
  window.addEventListener("pagehide", () => { if (saveTimer) savePages(); });

  // ---------- route, sidebar, top bar ----------
  api.addRoute(/^#\/web\/?$/, () => {
    showView("web");
    document.title = (WIN ? "🌐 " + page().title : "Web editor") + " — JS Organish";
    setTab(tab);
    run();
    setTimeout(() => eds[tab].focus(), 50);
  });
  api.onListRender(() => {
    const ul = $("#practiceNav");
    if (!ul) return;
    const li = document.createElement("li");
    li.className = "project-item" + (state.view === "web" ? " active" : "");
    li.innerHTML = `<span class="num">🌐</span><span class="name">Web editor</span><span class="side-meta">HTML · CSS · JS</span>`;
    li.addEventListener("click", () => go("web"));
    ul.appendChild(li);
  });
  const topBtn = $("#webBtn");
  if (topBtn) topBtn.addEventListener("click", () => go("web"));

  // the separate window shows only the editor
  if (WIN) {
    if (api.sideWindow) api.sideWindow.track("webwin:rect");
    if (!/^#\/web/.test(location.hash)) location.replace(location.pathname + location.search + "#/web");
  }

  savePages();
  loadPage();
  applySize();
  applySplit();
  setTab(tab);
});
