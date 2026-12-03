// 🖊️ Shared code editor with colours, in VS Code style.
// Used by js/writer.js ("⌨️ Write it") and js/problems.js (🧠 Problems).
// A transparent textarea lies on top of a coloured copy of the same text (the same font and padding),
// so you type into a normal textarea but see coloured code. Line numbers, the current line,
// an error line mark, suggestions (js/autocomplete.js) and auto-closing brackets work as usual.
(window.JSO_PLUGINS = window.JSO_PLUGINS || []).push(function (api) {
  "use strict";

  const { highlight, handleKeys, followCaret } = api;

  // opts: { id, placeholder, onInput(value), onRun(), onCaret({ row, col }),
  //         lang: "js" | "html" | "css" (for suggestions), highlight(code) → coloured HTML (JavaScript by default) }
  api.codeEditor = function (opts = {}) {
    const el = document.createElement("div");
    el.className = "ce";
    el.innerHTML = `
      <pre class="ce-gutter" aria-hidden="true"></pre>
      <div class="ce-stack">
        <div class="ce-cur"></div>
        <div class="ce-err hidden"></div>
        <pre class="ce-hl" aria-hidden="true"></pre>
        <textarea class="ce-text" wrap="off" spellcheck="false" autocomplete="off" autocapitalize="off" autocorrect="off"></textarea>
      </div>`;
    const gutter = el.querySelector(".ce-gutter"), hl = el.querySelector(".ce-hl");
    const cur = el.querySelector(".ce-cur"), err = el.querySelector(".ce-err"), ta = el.querySelector(".ce-text");
    if (opts.id) ta.id = opts.id;
    if (opts.placeholder) ta.placeholder = opts.placeholder;
    if (opts.lang) ta.dataset.lang = opts.lang;
    const paint = opts.highlight || highlight;
    let errLine = 0; // 1-based line with an error mark, 0 — none

    const lineHeight = () => parseFloat(getComputedStyle(ta).lineHeight) || 24;
    const padTop = () => parseFloat(getComputedStyle(ta).paddingTop) || 0;
    function caret() {
      const before = ta.value.slice(0, ta.selectionStart);
      const row = before.split("\n").length - 1;
      return { row, col: before.length - before.lastIndexOf("\n") };
    }
    function sync() {
      hl.scrollTop = gutter.scrollTop = ta.scrollTop;
      hl.scrollLeft = ta.scrollLeft;
    }
    function drawCaret() {
      const c = caret(), lh = lineHeight();
      cur.style.height = err.style.height = lh + "px";
      cur.style.transform = `translateY(${padTop() + c.row * lh - ta.scrollTop}px)`;
      if (errLine) err.style.transform = `translateY(${padTop() + (errLine - 1) * lh - ta.scrollTop}px)`;
      const old = gutter.querySelector(".cur");
      if (old) old.classList.remove("cur");
      const span = gutter.children[c.row];
      if (span) span.classList.add("cur");
      if (opts.onCaret) opts.onCaret(c);
    }
    function draw() {
      const n = ta.value.split("\n").length;
      let s = "";
      for (let i = 1; i <= n; i++) s += `<span${i === errLine ? ' class="err"' : ""}>${i}</span>\n`;
      gutter.innerHTML = s;
      hl.innerHTML = paint(ta.value) + "\n";
      err.classList.toggle("hidden", !errLine);
      sync();
      drawCaret();
    }
    const later = () => requestAnimationFrame(() => { sync(); drawCaret(); }); // after followCaret has scrolled

    ta.addEventListener("input", () => {
      errLine = 0; // the code changed — the old error mark is no longer true
      draw();
      followCaret(ta);
      later();
      if (opts.onInput) opts.onInput(ta.value);
    });
    ta.addEventListener("keydown", (e) => {
      handleKeys(e, ta, () => { if (opts.onRun) opts.onRun(); });
      later();
    });
    ta.addEventListener("scroll", () => { sync(); drawCaret(); });
    ["click", "keyup", "focus", "select"].forEach((ev) => ta.addEventListener(ev, drawCaret));

    return {
      el,
      ta,
      get value() { return ta.value; },
      set(value) { ta.value = value; errLine = 0; ta.scrollTop = ta.scrollLeft = 0; draw(); },
      refresh() { requestAnimationFrame(draw); },
      setSize(px) { el.style.setProperty("--ce-size", px + "px"); requestAnimationFrame(draw); },
      focus(atEnd) {
        ta.focus();
        if (atEnd) ta.selectionStart = ta.selectionEnd = ta.value.length;
        followCaret(ta);
        later();
      },
      // Marks a line with an error (red number and background); 0 removes the mark
      markError(line) { errLine = line > 0 ? line : 0; draw(); },
      // Selects a whole line and scrolls to it
      selectLine(line) {
        const rows = ta.value.split("\n");
        if (line < 1 || line > rows.length) return;
        const start = rows.slice(0, line - 1).join("\n").length + (line > 1 ? 1 : 0);
        ta.focus();
        ta.setSelectionRange(start, start + rows[line - 1].length);
        followCaret(ta);
        later();
      }
    };
  };
});
