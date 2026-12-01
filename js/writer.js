// ⌨️ "Write it yourself" — an optional editor window in VS Code style.
// Every code example in the lessons has a "⌨️ Write it" button. It opens this window:
// the example on the left (read-only) and an empty file on the right, where you type the code yourself.
// Colours, line numbers, suggestions and auto-closing brackets work like in a real editor.
// A green ✓ appears next to every example line you have already written. Your code is saved.
(window.JSO_PLUGINS = window.JSO_PLUGINS || []).push(function (api) {
  "use strict";

  const { store, toast, confetti, highlight, handleKeys, followCaret } = api;

  const root = document.createElement("div");
  root.className = "wr hidden";
  root.setAttribute("role", "dialog");
  root.setAttribute("aria-modal", "true");
  root.setAttribute("aria-label", "Code editor");
  root.innerHTML = `
    <div class="wr-win">
      <div class="wr-title">
        <span class="wr-dots" aria-hidden="true"><i></i><i></i><i></i></span>
        <span class="wr-name" id="wrName"></span>
        <button class="wr-btn" data-w="example" title="Show or hide the example">📖 <span>Example</span></button>
        <button class="wr-btn" data-w="smaller" title="Smaller font">A−</button>
        <button class="wr-btn" data-w="bigger" title="Bigger font">A+</button>
        <button class="wr-btn" data-w="clear" title="Delete what you wrote">🧹</button>
        <button class="wr-btn wr-close" data-w="close" title="Close (Esc)">✕</button>
      </div>
      <div class="wr-main">
        <section class="wr-pane wr-ex">
          <div class="wr-tabs"><span class="wr-tab"><b id="wrExFile">example.js</b> <small>read-only</small></span></div>
          <div class="wr-ex-body">
            <pre class="wr-gutter" id="wrExLines"></pre>
            <pre class="wr-ex-code" id="wrExCode"></pre>
          </div>
        </section>
        <section class="wr-pane wr-me">
          <div class="wr-tabs"><span class="wr-tab active"><b id="wrFile">my-code.js</b></span></div>
          <div class="wr-body">
            <pre class="wr-gutter" id="wrLines">1</pre>
            <div class="wr-stack">
              <div class="wr-curline" id="wrCur"></div>
              <pre class="wr-hl" id="wrHl" aria-hidden="true"></pre>
              <textarea id="wrText" wrap="off" spellcheck="false" autocomplete="off" autocapitalize="off" autocorrect="off"
                placeholder="Write the example here yourself..."></textarea>
            </div>
          </div>
        </section>
      </div>
      <div class="wr-status">
        <span id="wrProgress"></span>
        <span class="wr-space"></span>
        <span id="wrPos">Ln 1, Col 1</span>
        <span class="wr-hide-sm">Spaces: 2</span>
        <span id="wrLang">JavaScript</span>
        <span id="wrSaved" class="wr-hide-sm"></span>
      </div>
    </div>`;
  document.body.appendChild(root);

  const $ = (s) => root.querySelector(s);
  const ta = $("#wrText"), hl = $("#wrHl"), lines = $("#wrLines"), cur = $("#wrCur");
  const exLines = $("#wrExLines"), exCode = $("#wrExCode"), exBody = root.querySelector(".wr-ex-body");
  const progress = $("#wrProgress"), pos = $("#wrPos"), savedEl = $("#wrSaved");

  let size = store.get("write:size", 15);
  let showEx = store.get("write:example", true);
  let now = null;          // { code, react, key, title, onClose }
  let exReq = [];          // example lines that must be written: [{ i, norm }]
  let wasDone = false;
  let saveTimer = null;

  // ---------- Comparing with the example ----------
  // Removes a // comment that is not inside a string
  function stripComment(line) {
    let q = null;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (q) {
        if (ch === "\\") i++;
        else if (ch === q) q = null;
      } else if (ch === '"' || ch === "'" || ch === "`") q = ch;
      else if (ch === "/" && line[i + 1] === "/") return line.slice(0, i);
    }
    return line;
  }
  // The same line written a bit differently still counts: spaces, ' or ", a ; at the end, comments
  const norm = (line) => stripComment(line)
    .replace(/'/g, '"')
    .replace(/\s+/g, " ")
    .replace(/\s*([(){}[\],;:=+\-*/<>!&|?.])\s*/g, "$1")
    .replace(/;+$/, "")
    .trim();

  // Which example lines are already in my code (in the same order): longest common subsequence
  function matched(mine) {
    const a = exReq.map((x) => x.norm);
    const b = mine.split("\n").map(norm).filter(Boolean);
    const n = a.length, m = b.length;
    const L = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
    for (let i = n - 1; i >= 0; i--)
      for (let j = m - 1; j >= 0; j--)
        L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    const done = new Set();
    for (let i = 0, j = 0; i < n && j < m;) {
      if (a[i] === b[j]) { done.add(exReq[i].i); i++; j++; }
      else if (L[i + 1][j] >= L[i][j + 1]) i++;
      else j++;
    }
    return done;
  }

  // ---------- Drawing ----------
  const esc = (s) => String(s).replace(/[&<>]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[ch]));

  function lineHeight() {
    return parseFloat(getComputedStyle(ta).lineHeight) || size * 1.6;
  }
  function caretRow() {
    const before = ta.value.slice(0, ta.selectionStart);
    const row = before.split("\n").length - 1;
    const col = before.length - before.lastIndexOf("\n");
    return { row, col };
  }

  function drawExample() {
    const done = matched(ta.value);
    const all = now.code.split("\n");
    exLines.innerHTML = all.map((_, i) => done.has(i) ? `<span class="ok">✓ ${i + 1}</span>` : String(i + 1)).join("\n") + "\n";
    const total = exReq.length, got = done.size;
    const isDone = total > 0 && got === total;
    progress.className = isDone ? "done" : "";
    progress.textContent = isDone ? "🎉 Same as the example" : `✓ ${got} / ${total} lines`;
    progress.title = "Example lines you have already written";
    if (isDone && !wasDone && ta.value.trim()) {
      toast("🎉 Well done — you wrote the whole example yourself!");
      confetti();
    }
    wasDone = isDone;
  }

  function drawCaret() {
    const { row, col } = caretRow();
    pos.textContent = `Ln ${row + 1}, Col ${col}`;
    const top = parseFloat(getComputedStyle(ta).paddingTop) + row * lineHeight() - ta.scrollTop;
    cur.style.transform = `translateY(${top}px)`;
    cur.style.height = lineHeight() + "px";
    const marked = lines.querySelector(".cur");
    if (marked) marked.classList.remove("cur");
    const span = lines.children[row];
    if (span) span.classList.add("cur");
  }

  function drawCode() {
    const n = ta.value.split("\n").length;
    let s = "";
    for (let i = 1; i <= n; i++) s += `<span>${i}</span>\n`;
    lines.innerHTML = s;
    hl.innerHTML = highlight(ta.value) + "\n";
    syncScroll();
    drawCaret();
  }

  function syncScroll() {
    hl.scrollTop = lines.scrollTop = ta.scrollTop;
    hl.scrollLeft = ta.scrollLeft;
  }

  function applySize() {
    root.style.setProperty("--wr-size", size + "px");
    store.set("write:size", size);
    requestAnimationFrame(() => { syncScroll(); drawCaret(); });
  }
  function applyExample() {
    root.classList.toggle("no-ex", !showEx);
    $('[data-w="example"]').classList.toggle("on", showEx);
    store.set("write:example", showEx);
  }

  // ---------- Saving ----------
  const keyOf = (k) => "write:" + k;
  function save() {
    clearTimeout(saveTimer);
    saveTimer = null;
    if (!now || !now.key) return;
    store.set(keyOf(now.key), ta.value);
    savedEl.textContent = "✓ saved";
  }

  // ---------- Opening and closing ----------
  function open(opts) {
    if (now) close(true);
    now = opts;
    const ext = opts.react ? "jsx" : "js";
    $("#wrFile").textContent = (opts.react ? "App." : "my-code.") + ext;
    $("#wrExFile").textContent = "example." + ext;
    $("#wrName").textContent = ($("#wrFile").textContent) + (opts.title ? " — " + opts.title : "");
    $("#wrLang").textContent = opts.react ? "JavaScript JSX" : "JavaScript";

    exCode.innerHTML = highlight(opts.code) + "\n";
    exReq = opts.code.split("\n").map((l, i) => ({ i, norm: norm(l) })).filter((x) => x.norm);
    exBody.scrollTop = exBody.scrollLeft = 0;

    ta.value = (opts.key && store.get(keyOf(opts.key), "")) || "";
    savedEl.textContent = ta.value ? "✓ saved" : "";
    wasDone = true; // no celebration for work that was already finished before
    drawExample();

    root.classList.remove("hidden");
    document.documentElement.classList.add("wr-lock");
    applySize();
    applyExample();
    drawCode();
    try { history.pushState({ jsoWriter: 1 }, ""); } catch (e) { /* ignore */ }
    requestAnimationFrame(() => {
      ta.focus();
      ta.selectionStart = ta.selectionEnd = ta.value.length;
      followCaret(ta);
      drawCaret();
    });
  }

  function close(fromHistory) {
    if (!now) return;
    save();
    document.dispatchEvent(new Event("jso:ac-close"));
    root.classList.add("hidden");
    document.documentElement.classList.remove("wr-lock");
    const done = now.onClose;
    now = null;
    if (!fromHistory && history.state && history.state.jsoWriter) history.back();
    if (done) done();
  }

  // ---------- Events ----------
  ta.addEventListener("input", () => {
    drawCode();
    drawExample();
    followCaret(ta);
    requestAnimationFrame(() => { syncScroll(); drawCaret(); }); // after followCaret has scrolled
    savedEl.textContent = "";
    clearTimeout(saveTimer);
    saveTimer = setTimeout(save, 400);
  });
  ta.addEventListener("keydown", (e) => {
    handleKeys(e, ta, () => { save(); });
    requestAnimationFrame(() => { syncScroll(); drawCaret(); });
  });
  ta.addEventListener("scroll", () => { syncScroll(); drawCaret(); });
  ["click", "keyup", "focus", "select"].forEach((ev) => ta.addEventListener(ev, drawCaret));

  root.querySelector(".wr-title").addEventListener("click", (e) => {
    const b = e.target.closest("[data-w]");
    if (!b) return;
    switch (b.dataset.w) {
      case "close": close(); return;
      case "example": showEx = !showEx; applyExample(); break;
      case "smaller": size = Math.max(11, size - 1); applySize(); break;
      case "bigger": size = Math.min(26, size + 1); applySize(); break;
      case "clear":
        if (ta.value && !confirm("Delete everything you wrote in this file?")) break;
        ta.focus();
        ta.select();
        if (!document.execCommand("insertText", false, "")) { ta.value = ""; }
        ta.dispatchEvent(new Event("input"));
        break;
    }
    ta.focus();
  });

  // Esc closes the window (when the suggestion list is open, Esc closes the list first)
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && now && !e.defaultPrevented) { e.preventDefault(); close(); }
  });
  // The browser's / phone's back button closes the window instead of leaving the lesson
  window.addEventListener("popstate", () => { if (now) close(true); });
  window.addEventListener("hashchange", () => { if (now) close(true); });
  window.addEventListener("resize", () => { if (now) drawCaret(); });

  // ---------- For the lesson code blocks (js/app.js) ----------
  window.JSO_WRITER = {
    open,
    close,
    has: (key) => !!(key && String(store.get(keyOf(key), "")).trim())
  };
});
