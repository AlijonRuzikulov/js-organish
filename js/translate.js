// Hover translation: rest the mouse on any English word (no click needed)
// and a small tooltip shows its Uzbek translation.
// Dictionary: window.DICT (js/dict-*.js). Word forms are recognised:
// variables → variable, returns → return, created → create, running → run, bigger → big ...
// camelCase identifiers are split: getElementById → get + element + by + id.
(function () {
  "use strict";

  const DELAY = 280; // ms the pointer must rest on a word
  const DICT = () => window.DICT || {};

  const tip = document.createElement("div");
  tip.className = "tr-tip hidden";
  tip.setAttribute("role", "tooltip");
  document.body.appendChild(tip);

  // ---------- Word forms → dictionary form ----------
  function candidates(w) {
    const out = [w];
    const add = (x) => { if (x && x.length > 1 && !out.includes(x)) out.push(x); };
    if (w.endsWith("'s")) add(w.slice(0, -2));
    if (w.endsWith("s'")) add(w.slice(0, -1));
    if (w.endsWith("ies")) add(w.slice(0, -3) + "y");
    if (w.endsWith("ves")) { add(w.slice(0, -3) + "f"); add(w.slice(0, -3) + "fe"); }
    if (w.endsWith("es")) add(w.slice(0, -2));
    if (w.endsWith("s") && !w.endsWith("ss")) add(w.slice(0, -1));
    if (w.endsWith("ied")) add(w.slice(0, -3) + "y");
    if (w.endsWith("ed")) {
      const b = w.slice(0, -2);
      add(b); add(w.slice(0, -1));
      if (b.length > 2 && b[b.length - 1] === b[b.length - 2]) add(b.slice(0, -1)); // stopped → stop
    }
    if (w.endsWith("ing")) {
      const b = w.slice(0, -3);
      add(b); add(b + "e");
      if (b.length > 2 && b[b.length - 1] === b[b.length - 2]) add(b.slice(0, -1)); // running → run
      if (b.endsWith("y")) add(b.slice(0, -1) + "ie");                             // tying → tie
    }
    if (w.endsWith("ier")) add(w.slice(0, -3) + "y");
    if (w.endsWith("iest")) add(w.slice(0, -4) + "y");
    if (w.endsWith("er")) { const b = w.slice(0, -2); add(b); add(b + "e"); if (b.length > 2 && b[b.length - 1] === b[b.length - 2]) add(b.slice(0, -1)); }
    if (w.endsWith("est")) { const b = w.slice(0, -3); add(b); add(b + "e"); if (b.length > 2 && b[b.length - 1] === b[b.length - 2]) add(b.slice(0, -1)); }
    if (w.endsWith("ily")) add(w.slice(0, -3) + "y");
    if (w.endsWith("ly")) add(w.slice(0, -2));
    if (w.endsWith("ment")) add(w.slice(0, -4));
    if (w.endsWith("ness")) add(w.slice(0, -4));
    return out;
  }

  function lookup(raw) {
    const d = DICT();
    const w = raw.toLowerCase().replace(/’/g, "'").replace(/^'+|'+$/g, "");
    for (const c of candidates(w)) {
      if (d[c]) return { word: raw, base: c, uz: d[c] };
    }
    // camelCase / PascalCase: getElementById → get + element + by + id
    const parts = raw.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2").split(/[\s_]+/);
    if (parts.length > 1) {
      const tr = parts.map((p) => {
        const r = lookup(p);
        return { p, uz: r ? r.uz.split(/[;,]/)[0].trim() : null };
      });
      if (tr.some((t) => t.uz)) return { word: raw, parts: tr };
    }
    return null;
  }

  // ---------- Word under the mouse ----------
  function caretAt(x, y) {
    if (document.caretPositionFromPoint) {
      const p = document.caretPositionFromPoint(x, y);
      return p ? { node: p.offsetNode, offset: p.offset } : null;
    }
    if (document.caretRangeFromPoint) {
      const r = document.caretRangeFromPoint(x, y);
      return r ? { node: r.startContainer, offset: r.startOffset } : null;
    }
    return null;
  }

  const WORD_CH = /[A-Za-z'’]/;
  function wordAt(x, y) {
    const c = caretAt(x, y);
    if (!c || !c.node || c.node.nodeType !== 3) return null;
    const el = c.node.parentElement;
    if (!el || el.closest("textarea, input, .tr-tip, [data-no-tr]")) return null;
    const text = c.node.textContent;
    let s = c.offset, e = c.offset;
    while (s > 0 && WORD_CH.test(text[s - 1])) s--;
    while (e < text.length && WORD_CH.test(text[e])) e++;
    // trim surrounding apostrophes
    while (s < e && /['’]/.test(text[s])) s++;
    while (e > s && /['’]/.test(text[e - 1])) e--;
    if (e - s < 2) return null;
    const range = document.createRange();
    range.setStart(c.node, s);
    range.setEnd(c.node, e);
    // is the pointer really over the word (not over empty space)?
    const rect = [...range.getClientRects()].find((r) => x >= r.left - 1 && x <= r.right + 1 && y >= r.top - 1 && y <= r.bottom + 1);
    if (!rect) return null;
    return { word: text.slice(s, e), rect };
  }

  // ---------- Tooltip ----------
  const esc = (s) => String(s).replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]));
  let shownFor = null;

  function show(found, rect) {
    const r = lookup(found.word);
    if (!r) return hide();
    const key = found.word + "@" + Math.round(rect.left) + "," + Math.round(rect.top);
    if (shownFor === key) return;
    shownFor = key;
    if (r.parts) {
      tip.innerHTML = `<b>${esc(r.word)}</b><span class="tr-parts">${r.parts.map((t) =>
        `<span><i>${esc(t.p)}</i> ${t.uz ? esc(t.uz) : "—"}</span>`).join("")}</span>`;
    } else {
      const base = r.base !== r.word.toLowerCase() ? ` <small>(${esc(r.base)})</small>` : "";
      tip.innerHTML = `<b>${esc(r.word)}</b>${base}<span class="tr-uz">${esc(r.uz)}</span>`;
    }
    tip.classList.remove("hidden");
    const tw = tip.offsetWidth, th = tip.offsetHeight;
    let left = rect.left + rect.width / 2 - tw / 2;
    left = Math.max(8, Math.min(left, window.innerWidth - tw - 8));
    let top = rect.top - th - 8;
    tip.classList.toggle("below", top < 8);
    if (top < 8) top = rect.bottom + 8;
    tip.style.left = left + "px";
    tip.style.top = top + "px";
  }

  function hide() {
    shownFor = null;
    tip.classList.add("hidden");
  }

  let timer = null, lastX = 0, lastY = 0;
  document.addEventListener("mousemove", (e) => {
    lastX = e.clientX;
    lastY = e.clientY;
    clearTimeout(timer);
    if (!tip.classList.contains("hidden")) {
      // while a tooltip is visible, quickly check whether the pointer moved to another word
      const f = wordAt(lastX, lastY);
      if (!f) return hide();
      const key = f.word + "@" + Math.round(f.rect.left) + "," + Math.round(f.rect.top);
      if (key !== shownFor) hide(); else return;
    }
    timer = setTimeout(() => {
      const f = wordAt(lastX, lastY);
      if (f) show(f, f.rect); else hide();
    }, DELAY);
  }, { passive: true });

  ["scroll", "keydown", "mousedown", "wheel"].forEach((ev) => document.addEventListener(ev, () => { clearTimeout(timer); hide(); }, { passive: true, capture: true }));
  document.addEventListener("mouseleave", hide);
  window.addEventListener("blur", hide);

  // for tests and other modules
  window.JSO_TRANSLATE = { lookup };
})();
