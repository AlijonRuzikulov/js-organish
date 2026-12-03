// 🧑‍🏫 Mentor — watches the runs in the Code notebook.
// If the same mistake happens 2 runs in a row (or 3 runs in a row fail), it opens by itself:
// it explains the error in simple English, shows the corrected code (changed lines are marked)
// and can apply the fix with one click. Every fix is checked first: the corrected code must
// compile. If no safe fix is found, the Mentor shows what to check instead.
// It listens to the notebook events from js/daftar.js: jso:nb-open, -run, -error, -warn, -log, -noview.
(window.JSO_PLUGINS = window.JSO_PLUGINS || []).push(function (api) {
  "use strict";

  const { store, toast, esc } = api;
  const view = document.querySelector("#daftarView");
  const ta = document.querySelector("#dfText");
  if (!view || !ta) return;

  const SAME_LIMIT = 2;   // the same mistake this many runs in a row → the Mentor opens
  const ANY_LIMIT = 3;    // this many failed runs in a row (any mistakes) → the Mentor opens
  const SILENT_LIMIT = 3; // runs in a row that print nothing → a hint

  // =====================================================================
  //  Word lists
  // =====================================================================
  const GLOBALS = ["console", "document", "window", "Math", "JSON", "Number", "String", "Array", "Object", "Boolean",
    "Date", "parseInt", "parseFloat", "setTimeout", "setInterval", "clearTimeout", "clearInterval", "alert", "prompt",
    "confirm", "localStorage", "fetch", "Promise", "Set", "Map", "isNaN", "React", "ReactDOM", "undefined", "NaN",
    "Infinity", "Symbol", "Error", "RegExp", "requestAnimationFrame", "navigator", "location", "Intl", "true", "false", "null"];
  const HOOKS = ["useState", "useEffect", "useRef", "useMemo", "useCallback", "useReducer", "useContext", "useId"];
  const KEYWORDS = ["const", "let", "var", "function", "return", "if", "else", "for", "while", "class", "async", "await",
    "new", "typeof", "switch", "case", "break", "continue", "try", "catch", "finally", "throw", "import", "export", "default"];
  const METHODS = ["log", "error", "warn", "info", "table", "getElementById", "querySelector", "querySelectorAll",
    "addEventListener", "removeEventListener", "createElement", "appendChild", "append", "prepend", "remove", "push",
    "pop", "shift", "unshift", "map", "filter", "reduce", "forEach", "find", "findIndex", "includes", "indexOf", "join",
    "split", "slice", "splice", "sort", "reverse", "some", "every", "concat", "toUpperCase", "toLowerCase", "trim",
    "replace", "replaceAll", "startsWith", "endsWith", "padStart", "padEnd", "repeat", "toFixed", "toString", "keys",
    "values", "entries", "assign", "stringify", "parse", "random", "floor", "ceil", "round", "max", "min", "abs", "sqrt",
    "pow", "getItem", "setItem", "removeItem", "now", "getFullYear", "getHours", "getMinutes", "getSeconds", "getDay",
    "getDate", "getMonth", "getTime", "toLocaleString", "toLocaleDateString", "toLocaleTimeString", "then", "catch",
    "json", "setAttribute", "getAttribute", "toggle", "contains", "add", "at", "flat", "fill", "from", "isArray", "has",
    "get", "set", "delete", "clear", "preventDefault", "stopPropagation", "focus", "closest", "matches",
    "insertAdjacentHTML", "render", "createRoot", "isInteger", "charAt", "lastIndexOf", "freeze", "fromEntries"];
  const VOID_TAGS = "input|img|br|hr|meta|link|area|source";
  const PRINTS = /\b(?:console\.\w+|alert|prompt|confirm|document\.write)\s*\(/;

  // =====================================================================
  //  Small helpers
  // =====================================================================
  const escRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const lineOfErr = (t) => { const m = /\(line (\d+)\)\s*$/.exec(t || ""); return m ? Number(m[1]) : 0; };
  const lineAt = (code, i) => code.slice(0, i).split("\n").length;
  const indentOf = (s) => /^[ \t]*/.exec(s)[0];
  const capital = (s) => s[0].toUpperCase() + s.slice(1);
  // `code` → <code>; ``code with ` inside`` too
  const fmt = (s) => esc(s).replace(/``\s?(.+?)\s?``|`([^`]+)`/g, (m, a, b) => "<code>" + (a || b) + "</code>");

  // Damerau (OSA) distance: one wrong, missing, extra or swapped letter = 1
  function dist(a, b) {
    if (Math.abs(a.length - b.length) > 2) return 9;
    const d = [];
    for (let i = 0; i <= a.length; i++) d[i] = [i];
    for (let j = 0; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) {
      for (let j = 1; j <= b.length; j++) {
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    }
    return d[a.length][b.length];
  }
  // the closest known name (a typo); upper / lower case differences count as the closest
  function closest(word, names, minLimit = 0) {
    const w = word.toLowerCase();
    const limit = Math.max(minLimit, word.length <= 3 ? 0 : word.length <= 5 ? 1 : 2);
    let best = null, bd = 99;
    for (const n of names) {
      if (!n || n === word) continue;
      const k = n.toLowerCase() === w ? 0.5 : dist(w, n.toLowerCase());
      if (k < bd && (k <= limit || k === 0.5)) { best = n; bd = k; }
    }
    return best;
  }

  // Which characters are real code (1) and which are inside strings / comments (0).
  // Also finds brackets without a pair and a string that is not closed.
  function scan(src) {
    const n = src.length, mask = new Uint8Array(n), opens = [], bad = [];
    const PAIR = { "(": ")", "[": "]", "{": "}" }, OPEN = { ")": "(", "]": "[", "}": "{" };
    let unterminated = null, prev = "", i = 0;
    const tpl = (j, start) => {
      while (j < n) {
        const c = src[j];
        if (c === "\\") { j += 2; continue; }
        if (c === "`") return j + 1;
        if (c === "$" && src[j + 1] === "{") { opens.push({ ch: "{", i: j + 1, tpl: true }); return j + 2; }
        j++;
      }
      if (!unterminated) unterminated = { q: "`", i: start };
      return n;
    };
    while (i < n) {
      const c = src[i], d = src[i + 1];
      if (c === "/" && d === "/") { while (i < n && src[i] !== "\n") i++; continue; }
      if (c === "/" && d === "*") { const e = src.indexOf("*/", i + 2); i = e < 0 ? n : e + 2; continue; }
      if (c === '"' || c === "'") {
        let j = i + 1;
        while (j < n && src[j] !== c && src[j] !== "\n") j += src[j] === "\\" ? 2 : 1;
        if (j >= n || src[j] !== c) { if (!unterminated) unterminated = { q: c, i }; i = j; prev = "a"; continue; }
        i = j + 1; prev = "a"; continue;
      }
      if (c === "`") { i = tpl(i + 1, i); prev = "a"; continue; }
      if (c === "/" && (prev === "" || "(,=:[!&|?{};+-*%~^".includes(prev))) { // a regular expression /.../
        let j = i + 1, cls = false;
        while (j < n && src[j] !== "\n") {
          if (src[j] === "\\") { j += 2; continue; }
          if (src[j] === "[") cls = true;
          else if (src[j] === "]") cls = false;
          else if (src[j] === "/" && !cls) break;
          j++;
        }
        if (j < n && src[j] === "/") { i = j + 1; while (/[a-z]/.test(src[i] || "")) i++; prev = "a"; continue; }
      }
      mask[i] = 1;
      if (PAIR[c]) opens.push({ ch: c, i });
      else if (OPEN[c]) {
        const top = opens[opens.length - 1];
        if (top && top.ch === OPEN[c]) {
          opens.pop();
          if (top.tpl) { i = tpl(i + 1, i); prev = "a"; continue; }
        } else bad.push({ ch: c, i, want: top ? PAIR[top.ch] : null });
      }
      if (!/\s/.test(c)) prev = /[\w$]/.test(c) ? "a" : c;
      i++;
    }
    return { mask, opens, bad, unterminated };
  }

  // Replace a whole word only in real code (not inside strings or comments, not after a dot)
  function replaceWord(code, word, repl) {
    const { mask } = scan(code);
    const re = new RegExp("(?<![\\w$.])" + escRe(word) + "(?![\\w$])", "g");
    let out = "", last = 0, m, count = 0;
    while ((m = re.exec(code))) {
      if (!mask[m.index]) continue;
      out += code.slice(last, m.index) + repl;
      last = m.index + word.length;
      count++;
    }
    return count ? out + code.slice(last) : null;
  }

  // Names created in the code: variables, functions, classes, parameters
  function declared(code) {
    const s = new Set();
    let m;
    const add = (list) => list.split(",").forEach((p) => {
      const w = p.replace(/[{}[\]]/g, "").split(":").pop().trim().replace(/^\.\.\./, "").match(/^[A-Za-z_$][\w$]*/);
      if (w) s.add(w[0]);
    });
    const re = /\b(?:let|const|var|function\*?|class)\s+([A-Za-z_$][\w$]*)/g;
    while ((m = re.exec(code))) s.add(m[1]);
    const des = /\b(?:let|const|var)\s*[[{]([^\]}=]*)[\]}]\s*=/g;
    while ((m = des.exec(code))) add(m[1]);
    const params = /\bfunction\s*[\w$]*\s*\(([^)]*)\)|\(([^()]*)\)\s*=>|([A-Za-z_$][\w$]*)\s*=>|\bcatch\s*\(\s*([\w$]+)/g;
    while ((m = params.exec(code))) add(m[1] ?? m[2] ?? m[3] ?? m[4] ?? "");
    return s;
  }

  // Does the code compile? (it is only read, never run)
  function compiles(code, mode) {
    try {
      const js = mode === "react" ? api.compileReact(code) : code;
      new Function(js); // eslint-disable-line no-new-func
      return true;
    } catch (e) {
      return false;
    }
  }

  // Simple JS tokens of one line: strings, words, numbers, other symbols
  function tokens(line) {
    const out = [];
    const re = /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|(\/\/.*$)|([A-Za-z_$][\w$]*)|(\d[\d.]*)|(\s+)|(.)/g;
    let m;
    while ((m = re.exec(line))) {
      if (m[2]) break; // a comment — the rest of the line doesn't matter
      const type = m[1] ? "str" : m[3] ? "word" : m[4] ? "num" : m[5] ? "space" : "sym";
      out.push({ type, text: m[0], i: m.index });
    }
    return out;
  }

  // =====================================================================
  //  Syntax errors: try small fixes, keep the first one that compiles
  // =====================================================================
  function syntaxFix(code, msg, line, mode) {
    const L = code.split("\n");
    const at = line > 0 && line <= L.length ? line - 1 : -1;
    const near = at >= 0 ? [at, at - 1, at + 1].filter((k) => k >= 0 && k < L.length) : L.map((_, k) => k);
    const names = declared(code);
    const s = scan(code);
    const tries = [];
    const add = (fixed, title, explain, ln) => { if (fixed != null && fixed !== code) tries.push({ fixed, title, explain, line: ln }); };
    const withLine = (k, text) => { const c = L.slice(); c[k] = text; return c.join("\n"); };
    let m;

    // const without a value
    if (/Missing initializer in const/.test(msg)) {
      near.forEach((k) => { if (/\bconst\s+[\w$]+\s*;?\s*$/.test(L[k])) add(withLine(k, L[k].replace(/\bconst\b/, "let")), "A const needs a value",
        "A `const` must get its value on the same line: `const x = 5;`. If you want to give the value later, create it with `let`.", k + 1); });
    }

    // the same name created twice
    if ((m = /Identifier '([\w$]+)' has already been declared/.exec(msg))) {
      const name = m[1];
      const re = new RegExp("\\b(let|const|var)\\s+" + escRe(name) + "\\b", "g");
      const hits = [];
      let h;
      while ((h = re.exec(code))) if (s.mask[h.index]) hits.push(h);
      if (hits.length) {
        const second = hits[hits.length > 1 ? 1 : 0];
        let fixed = code.slice(0, second.index) + name + code.slice(second.index + second[0].length);
        if (hits.length > 1 && hits[0][1] === "const") fixed = fixed.slice(0, hits[0].index) + "let" + fixed.slice(hits[0].index + 5);
        add(fixed, "`" + name + "` is created twice",
          "A variable is created only once (with `let` or `const`). After that, just use its name: `" + name + " = ...;`." +
          (hits.length > 1 && hits[0][1] === "const" ? " Its value changes, so it is created with `let` instead of `const`." : ""),
          lineAt(code, second.index));
      }
    }

    // a typo in a keyword: cosnt, fucntion, retrun, esle...
    near.concat(L.map((_, k) => k)).forEach((k) => {
      const re = /(^\s*|\}\s*)([A-Za-z]{2,})\b(?=\s*[\w$({])/g;
      let x;
      while ((x = re.exec(L[k]))) {
        const w = x[2];
        if (KEYWORDS.includes(w) || names.has(w) || GLOBALS.includes(w)) continue;
        const kw = closest(w, KEYWORDS, w.length >= 4 ? 1 : 0);
        if (!kw) continue;
        const pos = x.index + x[1].length;
        add(withLine(k, L[k].slice(0, pos) + kw + L[k].slice(pos + w.length)), "A typo: " + w + " → " + kw,
          "`" + w + "` is not a JavaScript word. It is a typo of `" + kw + "`. Keywords must be written exactly, in small letters.", k + 1);
      }
    });

    // an apostrophe inside 'single quotes': 'It's me'
    near.forEach((k) => {
      const fixed = L[k].replace(/'([^'"\n]*\w'\w[^'"\n]*)'/, '"$1"');
      if (fixed !== L[k]) add(withLine(k, fixed), "The apostrophe ends the string",
        "The apostrophe in a word like `It's` closes the string too early. Put text with an apostrophe in double quotes: `\"It's me\"`.", k + 1);
    });

    // a string that is not closed
    if (s.unterminated) {
      const k = lineAt(code, s.unterminated.i) - 1, q = s.unterminated.q;
      const startCol = s.unterminated.i - code.lastIndexOf("\n", s.unterminated.i - 1) - 1;
      const head = L[k].slice(0, startCol + 1), tail = L[k].slice(startCol + 1);
      const t = /^(.*?)([)\]};,\s]*)$/.exec(tail);
      const explain = "A string (text) starts with `" + q + "` on line " + (k + 1) + ", but it never ends. Text needs the same quote at both ends: `" + q + "Hello" + q + "`.";
      add(withLine(k, head + t[1] + q + t[2]), "The quote is not closed", explain, k + 1);
      add(withLine(k, L[k] + q), "The quote is not closed", explain, k + 1);
    }

    // words without quotes: console.log(Hello world)
    near.forEach((k) => {
      const x = /\b(log|alert|info|warn|error)\(\s*([A-Za-z][^()"'`+\-*/=<>{}[\]]*?)\s*\)/.exec(L[k]);
      if (!x || !/[\s!?.,]/.test(x[2])) return;
      const words = x[2].match(/[A-Za-z_$][\w$]*/g) || [];
      if (words.some((w) => names.has(w))) return;
      const q = x[2].includes('"') ? "'" : '"';
      add(withLine(k, L[k].replace(x[0], x[1] + "(" + q + x[2] + q + ")")), "Text needs quotes",
        "Text (a string) must be inside quotes: `" + q + x[2] + q + "`. Without quotes JavaScript thinks every word is a variable name.", k + 1);
    });

    // two values side by side: "Hello " name  →  "Hello " + name   (or a missing comma)
    near.forEach((k) => {
      const tk = tokens(L[k]).filter((t) => t.type !== "space");
      const gaps = [];
      for (let j = 0; j + 1 < tk.length; j++) {
        const a = tk[j], b = tk[j + 1];
        const aVal = a.type === "str" || a.type === "num" || (a.type === "word" && !KEYWORDS.includes(a.text) && !["in", "of"].includes(a.text)) || a.text === ")";
        const bVal = b.type === "str" || b.type === "num" || (b.type === "word" && !KEYWORDS.includes(b.text) && !["in", "of"].includes(b.text));
        if (aVal && bVal && (a.type === "str" || b.type === "str")) gaps.push({ from: a.i + a.text.length, to: b.i });
      }
      if (!gaps.length) return;
      const join = (sep) => { let t = L[k]; for (let g = gaps.length - 1; g >= 0; g--) t = t.slice(0, gaps[g].from) + sep + t.slice(gaps[g].to); return t; };
      const objectLike = /[{,]\s*[\w$"']+\s*:|^\s*[\w$"']+\s*:/.test(L[k]);
      const plus = [withLine(k, join(" + ")), "`+` is missing between the values",
        "Two values stand side by side with nothing between them. To join text with a variable, put `+` between them: `\"Hello \" + name` (or use a template string: `` `Hello ${name}` ``).", k + 1];
      const comma = [withLine(k, join(", ")), "A comma is missing",
        "Items in an object, an array or a function call are separated by commas: `{ name: \"Ali\", age: 25 }`.", k + 1];
      if (objectLike) { add(...comma); add(...plus); } else { add(...plus); add(...comma); }
    });

    // a comma is missing at the end of the line before (objects and arrays on several lines)
    if (at > 0) {
      let p = at - 1;
      while (p > 0 && !L[p].trim()) p--;
      if (/[\w$"'`\])}]\s*$/.test(L[p]) && /^\s*([\w$"'`[{]|\d)/.test(L[at])) {
        add(withLine(p, L[p].replace(/\s*$/, ",")), "A comma is missing",
          "Items in an object or an array are separated by commas. A comma is missing at the end of line " + (p + 1) + ".", p + 1);
      }
    }

    // a variable name with a space: let full name = ...  →  fullName
    near.forEach((k) => {
      const x = /^(\s*(?:let|const|var)\s+)([A-Za-z_$][\w$]*)\s+([A-Za-z_$][\w$]*)(?=\s*=)/.exec(L[k]);
      if (!x) return;
      const joined = x[2] + capital(x[3]);
      const re = new RegExp("\\b" + escRe(x[2]) + "\\s+" + escRe(x[3]) + "\\b", "g");
      add(code.replace(re, joined), "A name can't have spaces",
        "A variable name is one word, without spaces. Join the words like this (camelCase): `" + joined + "`.", k + 1);
    });

    // } ; else   and   =<   and   if (a = b)
    add(code.replace(/\}\s*;(\s*else\b)/, "}$1"), "Nothing can stand between } and else",
      "`else` must come right after the `}` of the `if` block. Remove the `;` between them.", line);
    near.forEach((k) => {
      if (/=</.test(L[k])) add(withLine(k, L[k].replace(/=</g, "<=")), "The operator is written <=",
        "Less than or equal is written `<=` (and greater than or equal `>=`), not `=<`.", k + 1);
      if (/Invalid left-hand side/.test(msg) && /\bif\s*\(/.test(L[k])) {
        add(withLine(k, L[k].replace(/([^=!<>])=(?!=)/, "$1===")), "Use === to compare",
          "One `=` puts a value into a variable. To compare two values, use `===`.", k + 1);
      }
    });

    // React (JSX)
    if (mode === "react") {
      const vr = new RegExp("<(" + VOID_TAGS + ")\\b((?:[^<>]|=>)*?)\\s*(?<!/)>", "g");
      if (vr.test(code)) add(code.replace(vr, "<$1$2 />"), "Close the tag with />",
        "In JSX every tag must be closed. Tags without content, like `<input>`, `<img>` and `<br>`, are closed with `/>`: `<input />`.", line);
      if ((m = /closing tag for <([\w.]+)>/.exec(msg)) && at >= 0) {
        const want = m[1];
        near.forEach((k) => {
          const fixed = L[k].replace(/<\/([\w.]+)>/, (all, name) => name === want ? all : "</" + want + ">");
          if (fixed !== L[k]) add(withLine(k, fixed), "The closing tag doesn't match",
            "A tag must close with the same name: `<" + want + ">` ... `</" + want + ">`.", k + 1);
        });
      }
      // several elements side by side → one parent <>...</>
      const frag = "A component can return only one parent element. Wrap the elements side by side in `<>...</>` (or in a `<div>`).";
      const ret = /return\s*\(\s*\n/g;
      let r;
      while ((r = ret.exec(code))) {
        const open = code.indexOf("(", r.index);
        let depth = 0, close = -1;
        for (let j = open; j < code.length; j++) {
          if (code[j] === "(") depth++;
          else if (code[j] === ")" && --depth === 0) { close = j; break; }
        }
        if (close < 0) continue;
        const inner = code.slice(open + 1, close);
        const ind = indentOf(code.slice(code.lastIndexOf("\n", r.index) + 1));
        const body = inner.replace(/^\s*\n/, "").replace(/\s*$/, "");
        const fixed = code.slice(0, open + 1) + "\n" + ind + "  <>\n" + body.replace(/^/gm, "  ") + "\n" + ind + "  </>\n" + ind + code.slice(close);
        add(fixed, "Wrap the elements in one parent", frag, lineAt(code, open) + 1);
      }
      near.forEach((k) => {
        const x = /^(\s*return\s+)(<.*>)(\s*;?\s*)$/.exec(L[k]);
        if (x) add(withLine(k, x[1] + "<>" + x[2] + "</>" + x[3]), "Wrap the elements in one parent", frag, k + 1);
      });
    }

    for (const t of tries) if (compiles(t.fixed, mode)) return t;

    // brackets: try closing / removing them in a few places
    const b = bracketProblem(s, code);
    if (b) {
      const fixed = bracketFix(code, mode);
      if (fixed) return { fixed, title: b.title, explain: b.explain, line: b.line };
    }
    return null;
  }

  function bracketProblem(s, code) {
    const NAME = { "(": "(", "[": "[", "{": "{" };
    if (s.bad.length) {
      const x = s.bad[0], ln = lineAt(code, x.i);
      return x.want
        ? { title: "The brackets don't match", line: ln,
          explain: "On line " + ln + " a bracket is closed with `" + x.ch + "`, but `" + x.want + "` was expected. Every bracket closes with its own pair: `( )`, `[ ]`, `{ }`." }
        : { title: "An extra bracket", line: ln,
          explain: "On line " + ln + " there is a `" + x.ch + "` that has no opening pair. Remove it, or add the missing opening bracket." };
    }
    if (s.opens.length) {
      const x = s.opens[s.opens.length - 1], ln = lineAt(code, x.i);
      const close = { "(": ")", "[": "]", "{": "}" }[x.ch];
      return { title: "A bracket is not closed", line: ln,
        explain: "The `" + NAME[x.ch] + "` on line " + ln + " is opened but never closed. Every `(` needs a `)`, every `{` needs a `}` and every `[` needs a `]`. Here a `" + close + "` is missing." };
    }
    return null;
  }

  // Fix the brackets with as few changes as possible: first all 1-change versions, then 2 changes...
  function bracketFix(code, mode) {
    let level = [code];
    for (let depth = 0; depth < 4 && level.length; depth++) {
      const next = [];
      for (const c of level) {
        for (const n of bracketStep(c)) {
          if (compiles(n, mode)) return n;
          next.push(n);
        }
      }
      level = next.slice(0, 120);
    }
    return null;
  }

  // the next possible changes for the first bracket problem
  function bracketStep(code) {
    const s = scan(code);
    if (s.unterminated) return [];
    const out = [];
    if (s.bad.length) {
      const x = s.bad[0];
      if (x.want) out.push(code.slice(0, x.i) + x.want + code.slice(x.i + 1));
      out.push(code.slice(0, x.i) + code.slice(x.i + 1));
    } else if (s.opens.length) {
      const top = s.opens[s.opens.length - 1];
      out.push(...(top.ch === "{" ? closeBraces(code, top) : closeAt(code, top)));
    }
    return out;
  }

  // a missing } — find the place by the indentation of the lines
  function closeBraces(code, top) {
    const L = code.split("\n"), add = [], stack = [];
    L.forEach((ln, k) => {
      if (!ln.trim()) return;
      const ind = indentOf(ln).length, startsClose = /^\s*[}\])]/.test(ln);
      while (stack.length) {
        const t = stack[stack.length - 1];
        if (ind > t.ind) break;
        stack.pop();
        if (ind === t.ind && startsClose) break;
        let p = k - 1;
        while (p > t.k && !L[p].trim()) p--;
        add.push({ after: p, ind: t.ind, text: " ".repeat(t.ind) + "}" });
      }
      if (/\{\s*(\/\/.*)?$/.test(ln)) stack.push({ ind, k });
    });
    const out = [];
    if (add.length) {
      const c = L.slice();
      // from the bottom up; on the same line the outer } goes in first, so the inner one ends up above it
      add.sort((a, b) => b.after - a.after || a.ind - b.ind).forEach((a) => c.splice(a.after + 1, 0, a.text));
      out.push(c.join("\n"));
    }
    const k = lineAt(code, top.i) - 1;
    out.push(code.replace(/\s*$/, "") + "\n" + indentOf(L[k]) + "}\n");
    return out;
  }

  // a missing ) or ] — try the end of the opener's line and the next lines
  function closeAt(code, top) {
    const ch = top.ch === "(" ? ")" : "]";
    const L = code.split("\n"), first = lineAt(code, top.i) - 1, out = [];
    let offset = 0;
    for (let k = 0; k < first; k++) offset += L[k].length + 1;
    for (let k = first; k < Math.min(L.length, first + 20); k++) {
      const ln = L[k];
      const min = k === first ? top.i - offset + 1 : 0;
      const tail = /[\s;,{]*$/.exec(ln).index;
      if (tail >= min) out.push(L.slice(0, k).concat(ln.slice(0, tail) + ch + ln.slice(tail), L.slice(k + 1)).join("\n"));
      if (ln.length > tail) out.push(L.slice(0, k).concat(ln.replace(/\s*$/, "") + ch, L.slice(k + 1)).join("\n"));
      offset += ln.length + 1;
    }
    return out;
  }

  // =====================================================================
  //  Analysis: error → { kind, title, explain, fixed?, line?, steps? }
  // =====================================================================
  function analyze(code, err, mode) {
    const line = lineOfErr(err);
    const msg = err.replace(/^Uncaught\s+/, "").replace(/\s*\(line \d+\)\s*$/, "");
    const names = declared(code);
    const ok = (fixed) => fixed != null && fixed !== code && compiles(fixed, mode);
    const res = (o) => Object.assign({ line, err }, o, { fixed: ok(o.fixed) ? o.fixed : null });
    let m;

    // ---------- React ----------
    if (/Too many re-renders/.test(msg)) {
      const re = /(on[A-Z]\w*)=\{\s*((?!\(\s*\)\s*=>)[\w$.]+\([^{}]*?\))\s*\}/g;
      const fixed = re.test(code) ? code.replace(re, "$1={() => $2}") : null;
      return res({ kind: "react-rerender", title: "The function runs right away", fixed,
        explain: "`onClick={setCount(count + 1)}` calls the function immediately, while React is drawing. The state changes, React draws again, calls it again... forever. Give React a function that it calls later, on the click: `onClick={() => setCount(count + 1)}`.",
        steps: ["Look for `onClick={something(...)}` — add `() =>` in front.", "Don't call `setX(...)` directly in the component body: only inside events or `useEffect`."] });
    }
    if (/unique "key" prop/.test(msg)) {
      const re = /\.map\(\s*\(?\s*([\w$]+)(?:\s*,\s*([\w$]+))?\s*\)?\s*=>\s*\(?\s*<([A-Za-z][\w.]*)((?:[^>]|=>)*?)(\/?>)/g;
      const fixed = code.replace(re, (all, item, idx, tag, attrs, end) => {
        if (/\bkey=/.test(attrs)) return all;
        const key = new RegExp("\\b" + escRe(item) + "\\.id\\b").test(code) || /\bid\s*:/.test(code) ? item + ".id" : idx || item;
        return all.replace("<" + tag + attrs + end, "<" + tag + " key={" + key + "}" + attrs + end);
      });
      return res({ kind: "react-key", title: "Every list item needs a key", fixed,
        explain: "When you draw a list with `.map()`, give every item a unique `key`. With it React knows which item is which when the list changes: `<li key={item.id}>`.",
        steps: ["Find the `.map(...)` that returns JSX.", "Add `key={...}` to the first tag inside it — use an id, or the text itself if the items are unique."] });
    }
    if ((m = /provided a `(value|checked)` prop to a form field without an `onChange`/.exec(msg))) {
      const prop = m[1];
      const setters = {};
      const st = /\[\s*([\w$]+)\s*,\s*([\w$]+)\s*\]\s*=\s*(?:React\.)?useState/g;
      let x;
      while ((x = st.exec(code))) setters[x[1]] = x[2];
      const re = new RegExp("<(input|textarea|select)\\b((?:[^>]|=>)*?)\\b" + prop + "=\\{\\s*([\\w$]+)\\s*\\}((?:[^>]|=>)*?)(\\/?>)", "g");
      const fixed = code.replace(re, (all, tag, a1, v, a2) => {
        if (/onChange=/.test(a1 + a2) || !setters[v]) return all;
        return all.replace(prop + "={" + v + "}", prop + "={" + v + "} onChange={(e) => " + setters[v] + "(e.target." + prop + ")}");
      });
      return res({ kind: "react-onchange", title: "The input has no onChange", fixed,
        explain: "An input with `" + prop + "={...}` shows only the state. Without `onChange` the state never changes, so you can't type in it. Add `onChange` that saves the new value into the state.",
        steps: ["Add `onChange={(e) => setText(e.target." + prop + ")}` to the input."] });
    }
    if ((m = /Invalid (?:DOM|event handler) property `([\w-]+)`\. Did you mean `([\w-]+)`/.exec(msg))) {
      const [, bad, good] = m;
      const fixed = code.replace(new RegExp("(\\s)" + escRe(bad) + "=(?=[\"'{])", "g"), "$1" + good + "=");
      return res({ kind: "react-prop", title: "In JSX it is " + good + ", not " + bad, fixed,
        explain: "JSX looks like HTML, but some names are different: `className` instead of `class`, `htmlFor` instead of `for`, and events are written in camelCase: `onClick`, `onChange`." });
    }
    if ((m = /The tag <(\w+)> is unrecognized/.exec(msg)) && /^[a-z]/.test(m[1]) && names.has(m[1])) {
      return lowercase(code, m[1], mode, res);
    }
    if ((m = /Objects are not valid as a React child \(found: object with keys \{([^}]*)\}/.exec(msg))) {
      const keys = m[1].split(",").map((k) => k.trim()).filter(Boolean);
      let fixed = null;
      const owner = new RegExp("(?:const|let)\\s+(?:\\[\\s*)?([\\w$]+)[^=\\n]*=\\s*(?:(?:React\\.)?useState\\()?\\s*\\{\\s*[\"']?" + escRe(keys[0] || "x") + "\\b").exec(code);
      if (owner) fixed = code.replace(new RegExp("\\{\\s*" + escRe(owner[1]) + "\\s*\\}(?=[^\\n]*<)|(?<=>[^\\n]*)\\{\\s*" + escRe(owner[1]) + "\\s*\\}", "g"), "{" + owner[1] + "." + keys[0] + "}");
      return res({ kind: "react-object", title: "An object can't be drawn", fixed,
        explain: "You put a whole object into JSX. React can draw text and numbers, but not objects. Draw one of its properties instead, for example `{user." + (keys[0] || "name") + "}`." });
    }
    if (/Invalid hook call|Rendered (?:more|fewer) hooks/.test(msg)) {
      return res({ kind: "react-hooks", title: "Hooks are used in the wrong place",
        explain: "Hooks (`useState`, `useEffect`...) can be called only at the top of a component: not inside `if`, loops or normal functions, and not outside the component.",
        steps: ["Move `useState(...)` to the first lines inside the component function.", "Don't put hooks inside `if (...) { }` or loops."] });
    }
    if (/The `style` prop expects a mapping/.test(msg)) {
      const fixed = code.replace(/style="([^"]*)"/g, (all, css) => {
        const parts = css.split(";").map((p) => p.trim()).filter(Boolean).map((p) => {
          const [k, ...v] = p.split(":");
          return k.trim().replace(/-([a-z])/g, (q, c) => c.toUpperCase()) + ": \"" + v.join(":").trim() + "\"";
        });
        return "style={{ " + parts.join(", ") + " }}";
      });
      return res({ kind: "react-style", title: "style is an object in JSX", fixed,
        explain: "In JSX `style` is not a string — it is an object with camelCase names: `style={{ color: \"red\", fontSize: \"20px\" }}`." });
    }

    // ---------- ReferenceError ----------
    if ((m = /([\w$]+) is not defined/.exec(msg))) {
      const name = m[1];
      if (mode === "react" && HOOKS.includes(name)) {
        return res({ kind: "not-defined", title: name + " was not taken from React", fixed: addHook(code, name),
          explain: "In React, hooks like `" + name + "` live inside the `React` object. Take it out first: `const { " + name + " } = React;` (in a real project: `import { " + name + " } from \"react\";`)." });
      }
      const best = closest(name, [...names, ...GLOBALS, ...(mode === "react" ? HOOKS : [])]);
      if (best) {
        return res({ kind: "not-defined", title: "A typo: " + name + " → " + best, fixed: replaceWord(code, name, best),
          explain: "JavaScript doesn't know the name `" + name + "`. You probably meant `" + best + "`. A name must be written exactly the same every time — even upper and lower case matter (`Name` and `name` are different names)." });
      }
      // console.log(Hello) — a word with a capital letter, used only once: most likely text
      const call = new RegExp("\\b(log|alert|info|warn|error)\\(\\s*" + escRe(name) + "\\s*\\)");
      const uses = (code.match(new RegExp("(?<![\\w$.])" + escRe(name) + "(?![\\w$])", "g")) || []).length;
      if (call.test(code) && uses === 1 && /^[A-Z]/.test(name) && !names.has(name)) {
        return res({ kind: "not-defined", title: "Text needs quotes", fixed: code.replace(call, "$1(\"" + name + "\")"),
          explain: "Text (a string) must be inside quotes: `\"" + name + "\"`. Without quotes JavaScript thinks `" + name + "` is a variable and looks for it." });
      }
      if (names.has(name)) {
        return res({ kind: "not-defined", title: "`" + name + "` is not visible here",
          explain: "`" + name + "` was created inside `{ }` (a function or a block), so it exists only inside those brackets. Create it outside (higher up), or use it only inside that block.",
          steps: ["Find where `" + name + "` is created.", "If you need it outside the function, `return` it, or create it before the function."] });
      }
      return res({ kind: "not-defined", title: "`" + name + "` was never created",
        explain: "`" + name + "` is used, but it was never created. If it is a variable, create it before you use it: `let " + name + " = ...;`. If it is text, put it in quotes: `\"" + name + "\"`.",
        steps: ["Check the spelling of the name.", "Create the variable with `let` or `const` above this line."] });
    }
    if ((m = /Cannot access '([\w$]+)' before initialization/.exec(msg))) {
      return res(beforeInit(code, m[1], line, mode));
    }

    // ---------- TypeError ----------
    if (/Assignment to constant variable/.test(msg)) {
      const L = code.split("\n");
      const consts = [];
      const re = /\bconst\s+([\w$]+)/g;
      let x;
      while ((x = re.exec(code))) consts.push({ name: x[1], i: x.index });
      const changed = (c) => {
        const r = new RegExp("(?<![\\w$.])" + escRe(c.name) + "\\s*(?:[-+*/%]?=(?![=>])|\\+\\+|--)|(?:\\+\\+|--)" + escRe(c.name) + "\\b", "g");
        let y, hit = 0;
        while ((y = r.exec(code))) if (y.index > c.i + 6 + c.name.length) { hit = lineAt(code, y.index); break; }
        return hit;
      };
      const list = consts.map((c) => ({ ...c, at: changed(c) })).filter((c) => c.at);
      const c = list.find((q) => q.at === line) || list[0];
      if (c) {
        return res({ kind: "const-change", title: "A const can't change", line: c.at || line,
          fixed: code.slice(0, c.i) + "let" + code.slice(c.i + 5),
          explain: "`" + c.name + "` was created with `const`, so its value can't change. On line " + c.at + " you change it. If a value must change, create it with `let`: `let " + c.name + " = ...`." + (/^\s*for\s*\(/.test(L[lineAt(code, c.i) - 1]) ? " In a `for` loop the counter changes (`i++`), so it is always `let i`." : "") });
      }
      return res({ kind: "const-change", title: "A const can't change",
        explain: "A variable created with `const` can't get a new value. If the value must change, create it with `let`." });
    }
    if ((m = /([\w$.\[\]()"' ]+?) is not a function/.exec(msg))) {
      m[1] = m[1].trim();
      const parts = m[1].split(".");
      const meth = parts.pop(), obj = parts.join(".");
      if (obj && /^[\w$]+$/.test(meth)) {
        if (!METHODS.includes(meth)) {
          const best = closest(meth, METHODS, 1);
          if (best) {
            const fixed = code.replace(new RegExp("\\." + escRe(meth) + "(?=\\s*\\()", "g"), "." + best);
            return res({ kind: "not-function", title: "A typo in the method name: ." + meth + "() → ." + best + "()", fixed,
              explain: "`" + obj + "` has no method called `" + meth + "`. You probably meant `." + best + "()`. Method names are written exactly, in camelCase (`getElementById`, `toUpperCase`)." });
          }
        }
        return res({ kind: "not-function", title: "`." + meth + "()` doesn't work on this value",
          explain: "`" + obj + "` has no `." + meth + "()` method — it is a different type than you think. For example `.map()` works only on arrays, and `.toUpperCase()` only on strings. Check what it holds: `console.log(" + obj + ")`.",
          steps: ["Print the value with `console.log(" + obj + ")`.", "Make sure the name is right and the value has the type you need."] });
      }
      return res({ kind: "not-function", title: "`" + m[1] + "` is not a function",
        explain: "You call `" + m[1] + "(...)`, but `" + m[1] + "` is not a function (it is a number, a string, an object...). Maybe a variable and a function have the same name.",
        steps: ["Check what `" + m[1] + "` is: `console.log(typeof " + m[1] + ")`.", "Give the variable and the function different names."] });
    }
    if ((m = /Cannot (?:read|set) properties of (undefined|null)(?: \((?:reading|setting) '([^']*)'\))?/.exec(msg))) {
      const [, what, prop] = m;
      if (what === "undefined" && /<=\s*[\w$.]+\.length/.test(code)) {
        return res({ kind: "read-undefined", title: "The loop goes one step too far",
          fixed: code.replace(/<=(\s*[\w$.]+\.length)/g, "<$1"),
          explain: "Array indexes start at 0, so the last index is `length - 1`. With `i <= arr.length` the loop reads one item that doesn't exist (`undefined`). Use `i < arr.length`." });
      }
      if (what === "undefined" && prop === "map" && mode === "react" && /useState\(\s*\)/.test(code)) {
        return res({ kind: "read-undefined", title: "The list has no starting value", fixed: code.replace(/useState\(\s*\)/, "useState([])"),
          explain: "`useState()` without a value starts with `undefined`, and `undefined.map(...)` doesn't work. Start a list with an empty array: `useState([])`." });
      }
      if (what === "null" && mode === "js") {
        return res({ kind: "read-null", title: "The element was not found (null)",
          explain: "`querySelector` / `getElementById` returned `null` — the element was not found. In the notebook there is no HTML page, so there is nothing to find. Create the element with JavaScript first (`document.createElement`), or practise the DOM in Projects, where you have HTML.",
          steps: ["Check the selector: `#id` for an id, `.name` for a class.", "Make sure the element exists before your code looks for it."] });
      }
      return res({ kind: "read-" + what, title: "You read ." + (prop || "something") + " from " + what,
        explain: "You read `." + (prop || "x") + "` from something that is `" + what + "` (empty). Usually the name before the dot is wrong, the property doesn't exist, or the index is outside the array.",
        steps: ["Print the value before the dot: `console.log(...)`.", "Check the spelling of every name in that line."] });
    }
    if (/Maximum call stack size exceeded/.test(msg)) {
      return res({ kind: "recursion", title: "A function calls itself forever",
        explain: "A function calls itself again and again and never stops. A function that calls itself needs a stop condition: `if (n <= 0) return;`.",
        steps: ["Find the function that calls itself.", "Add an `if` that stops it."] });
    }
    if ((m = /([\w$.]+) is not iterable/.exec(msg))) {
      return res({ kind: "not-iterable", title: "`" + m[1] + "` is not a list",
        explain: "`for...of` and `[a, b] = ...` work only with lists (arrays, strings). `" + m[1] + "` is something else. For an object use `Object.keys(obj)` or `Object.entries(obj)`." });
    }
    if (/^Promise:/.test(msg) || /Failed to fetch/.test(msg)) {
      return res({ kind: "promise", title: "An async action failed",
        explain: "A Promise (for example `fetch`) failed and nobody caught the error. Wrap it in `try { ... } catch (e) { ... }` or add `.catch(...)`. With `fetch` also check the address (URL).",
        steps: ["Check the URL.", "Add `.catch((e) => console.log(e))`."] });
    }

    // ---------- SyntaxError ----------
    if (/SyntaxError|Unexpected|Unterminated|missing \)|Invalid or unexpected|has already been declared|Missing initializer|Invalid left-hand|closing tag|Adjacent JSX/.test(msg)) {
      const f = syntaxFix(code, msg, line, mode);
      if (f) return res({ kind: "syntax", title: f.title, explain: f.explain, fixed: f.fixed, line: f.line || line });
      return res({ kind: "syntax", title: "JavaScript can't read this code",
        explain: "This is a syntax error: the code is written in a way JavaScript can't read" + (line ? ", on line " + line + " or just before it" : "") + ".",
        steps: ["Brackets come in pairs: `( )`, `{ }`, `[ ]`.", "Text is inside quotes: `\"Hello\"`.", "Items are separated by commas, keywords are spelled right (`const`, `function`)."] });
    }

    return res({ kind: "other", title: "Let's read the error together",
      explain: "The first word is the error type, after it comes what went wrong" + (line ? ", and line " + line + " shows where" : "") + ".",
      steps: ["Look at that line and the line before it.", "Print the values with `console.log(...)` just before the line."] });
  }

  // const { useState } = React;  — added to an existing line or at the top
  function addHook(code, name) {
    let m;
    if ((m = /^([ \t]*const\s*\{)([^}]*)(\}\s*=\s*React\b)/m.exec(code))) {
      return code.replace(m[0], m[1] + m[2].replace(/\s*$/, "") + ", " + name + " " + m[3]);
    }
    if ((m = /^([ \t]*import\s*\{)([^}]*)(\}\s*from\s*["']react["'])/m.exec(code))) {
      return code.replace(m[0], m[1] + m[2].replace(/\s*$/, "") + ", " + name + " " + m[3]);
    }
    const L = code.split("\n");
    let k = 0;
    while (k < L.length && (/^\s*(\/\/|import\b|$)/.test(L[k]))) k++;
    L.splice(k, 0, "const { " + name + " } = React;");
    return L.join("\n");
  }

  // the variable is used before its line → move its line higher
  function beforeInit(code, name, line, mode) {
    const L = code.split("\n");
    const base = { kind: "before-init", title: "`" + name + "` is used before it is created",
      explain: "You use `" + name + "` before the line where it is created. A `let` / `const` variable exists only after its line has run. Move the line that creates it higher, before the first use." };
    const d = L.findIndex((ln) => new RegExp("^\\s*(?:let|const|class)\\s+" + escRe(name) + "\\b").test(ln));
    if (d < 0) return base;
    const one = scan(L[d]);
    if (one.opens.length || one.bad.length || one.unterminated) return base; // only a one-line declaration is moved
    const { mask } = scan(code);
    let use = -1;
    const re = new RegExp("(?<![\\w$.])" + escRe(name) + "(?![\\w$])", "g");
    let x;
    while ((x = re.exec(code))) { const k = lineAt(code, x.index) - 1; if (mask[x.index] && k !== d) { use = k; break; } }
    if (use < 0 || use > d) return base;
    // used at the top level → just before that line; inside a block → at the very top
    let off = 0;
    for (let k = 0; k < use; k++) off += L[k].length + 1;
    const topLevel = scan(code.slice(0, off)).opens.length === 0;
    let to = use;
    if (!topLevel) { to = 0; while (to < L.length && /^\s*(\/\/|$)/.test(L[to])) to++; }
    // its value must not need names created later
    const later = declared(L.slice(to).join("\n"));
    const words = (L[d].split("=").slice(1).join("=").match(/[A-Za-z_$][\w$]*/g) || []).filter((w) => w !== name && later.has(w) && !new RegExp("function\\s+" + escRe(w) + "\\b").test(code));
    if (words.length) return base;
    const c = L.slice();
    const [decl] = c.splice(d, 1);
    c.splice(to, 0, indentOf(L[to] || "") + decl.trim());
    return Object.assign(base, { fixed: c.join("\n"), line: to + 1 });
  }

  // function app() → function App()
  function lowercase(code, name, mode, res) {
    const big = capital(name);
    return res({ kind: "react-lowercase", title: "A component name starts with a capital letter", fixed: replaceWord(code, name, big),
      explain: "React components must start with a capital letter: `" + big + "`, not `" + name + "`. Names in small letters are treated as HTML tags (`div`, `p`), so React doesn't see your component." });
  }

  // the text of a function body, from its { or ( to the matching bracket
  function bodyAfter(code, from) {
    const { mask } = scan(code);
    let i = from;
    while (i < code.length && !(mask[i] && (code[i] === "{" || code[i] === "("))) i++;
    const open = code[i], shut = open === "{" ? "}" : ")";
    let depth = 0;
    for (let j = i; j < code.length; j++) {
      if (!mask[j]) continue;
      if (code[j] === open) depth++;
      else if (code[j] === shut && --depth === 0) return code.slice(i, j + 1);
    }
    return code.slice(i);
  }

  // React: nothing was drawn
  function analyzeNoView(code, mode) {
    const res = (o) => Object.assign({ line: 0, err: "" }, o, { fixed: o.fixed && compiles(o.fixed, mode) ? o.fixed : null });
    const fn = /function\s+([a-z][\w$]*)\s*\([^)]*\)\s*|(?:const|let)\s+([a-z][\w$]*)\s*=\s*(?:\([^)]*\)|[\w$]+)\s*=>\s*/g;
    let f;
    while ((f = fn.exec(code))) {
      const body = bodyAfter(code, f.index + f[0].length);
      if (/^\(\s*</.test(body) || /\breturn\s*\(?\s*</.test(body)) return lowercase(code, f[1] || f[2], mode, res);
    }
    const body = code.replace(/\/\/.*$/gm, "").trim();
    if (/^<[\s\S]*>;?$/.test(body)) {
      const jsx = body.replace(/;$/, "");
      return res({ kind: "react-noview", title: "JSX must be inside a component",
        fixed: code.replace(body, "function App() {\n  return (\n" + jsx.replace(/^/gm, "    ") + "\n  );\n}"),
        explain: "React draws components, not loose JSX. Put your JSX into a function called `App` that returns it." });
    }
    return res({ kind: "react-noview", title: "No component to draw",
      explain: "React draws the component called `App` (or the one after `export default`). Write a function whose name starts with a capital letter and that returns JSX.",
      steps: ["`function App() { return <h1>Hello</h1>; }`"] });
  }

  // JS: the code ran but printed nothing
  function analyzeSilent(code) {
    const res = (o) => Object.assign({ line: 0, err: "" }, o, { fixed: o.fixed && compiles(o.fixed, "js") ? o.fixed : null });
    const body = code.replace(/\/\/.*$/gm, "").replace(/\/\*[\s\S]*?\*\//g, "");
    const fns = [...body.matchAll(/function\s+([\w$]+)\s*\(([^)]*)\)/g)]
      .filter((f) => (body.match(new RegExp("(?<![\\w$.])" + escRe(f[1]) + "(?![\\w$])", "g")) || []).length === 1);
    const end = code.replace(/\s*$/, "");
    if (fns.length) {
      const [, fname, params] = fns[0];
      const hasReturn = new RegExp("function\\s+" + escRe(fname) + "[\\s\\S]*?\\breturn\\b").test(body);
      const callText = fname + "(" + (params.trim() ? params.split(",").map(() => "...").join(", ") : "") + ")";
      return res({ kind: "silent", title: "The function " + fname + " is never called",
        fixed: params.trim() ? null : end + "\n\n" + (hasReturn ? "console.log(" + fname + "());" : fname + "();") + "\n",
        explain: "A function is like a recipe: writing it doesn't run it. To run it, call it by its name with brackets: `" + callText + ";`" + (hasReturn ? " It returns a value, so print it: `console.log(" + callText + ")`." : "") });
    }
    const L = code.split("\n");
    let k = L.length - 1;
    while (k >= 0 && /^\s*(\/\/.*)?$/.test(L[k])) k--;
    const last = k >= 0 ? L[k].trim().replace(/;$/, "") : "";
    if (last && /^[\w$"'`([]/.test(last) && !/^(let|const|var|function|class|if|for|while|return|import|export)\b/.test(last) &&
      !/(^|[^=!<>])=($|[^=>])|\+\+|--/.test(last) && !/[{}]$/.test(last)) {
      return res({ kind: "silent", title: "The result is not printed", line: k + 1,
        fixed: L.slice(0, k).concat(indentOf(L[k]) + "console.log(" + last + ");", L.slice(k + 1)).join("\n"),
        explain: "The notebook shows only what you print. `" + last + "` gives a value, but nobody prints it. Wrap it: `console.log(" + last + ");`." });
    }
    const names = [...body.matchAll(/\b(?:let|const|var)\s+([A-Za-z_$][\w$]*)/g)].map((x) => x[1]);
    const v = names[names.length - 1];
    return res({ kind: "silent", title: "Nothing is printed",
      fixed: v ? end + "\n\nconsole.log(" + v + ");\n" : null,
      explain: "Your code ran without errors 👍 but it printed nothing, so the console is empty. To see a value, print it: `console.log(" + (v || "name") + ");`." });
  }

  // =====================================================================
  //  Line diff (what changed)
  // =====================================================================
  function diff(a, b) {
    const A = a.split("\n"), B = b.split("\n");
    let p = 0;
    while (p < A.length && p < B.length && A[p] === B[p]) p++;
    let s = 0;
    while (s < A.length - p && s < B.length - p && A[A.length - 1 - s] === B[B.length - 1 - s]) s++;
    const a2 = A.slice(p, A.length - s), b2 = B.slice(p, B.length - s);
    const n = a2.length, m = b2.length, ops = [];
    if (n * m > 200000) {
      a2.forEach((t) => ops.push(["-", t])); b2.forEach((t) => ops.push(["+", t]));
    } else {
      const dp = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
      for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) dp[i][j] = a2[i] === b2[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
      let i = 0, j = 0;
      while (i < n || j < m) {
        if (i < n && j < m && a2[i] === b2[j]) { ops.push([" ", a2[i]]); i++; j++; }
        else if (i < n && (j === m || dp[i + 1][j] >= dp[i][j + 1])) { ops.push(["-", a2[i]]); i++; } // removed lines first
        else { ops.push(["+", b2[j]]); j++; }
      }
    }
    const all = A.slice(0, p).map((t) => [" ", t]).concat(ops, A.slice(A.length - s).map((t) => [" ", t]));
    let na = 0, nb = 0;
    return all.map(([t, text]) => ({ t, text, na: t !== "+" ? ++na : na, nb: t !== "-" ? ++nb : nb }));
  }

  function renderDiff(a, b) {
    const rows = diff(a, b);
    const show = new Set();
    rows.forEach((r, i) => { if (r.t !== " ") for (let k = i - 2; k <= i + 2; k++) show.add(k); });
    // pairs of − / + lines: mark the changed letters
    const mark = {};
    for (let i = 0; i < rows.length; i++) {
      if (rows[i].t !== "-") continue;
      let j = i;
      while (j < rows.length && rows[j].t === "-") j++;
      let k = j;
      while (k < rows.length && rows[k].t === "+") k++;
      const minus = j - i, plus = k - j;
      if (minus === plus) for (let q = 0; q < minus; q++) { mark[i + q] = rows[j + q].text; mark[j + q] = rows[i + q].text; }
      i = k - 1;
    }
    const line = (r, other) => {
      if (other == null) return esc(r.text) || " ";
      const x = r.text, y = other;
      let p = 0;
      while (p < x.length && p < y.length && x[p] === y[p]) p++;
      let s = 0;
      while (s < x.length - p && s < y.length - p && x[x.length - 1 - s] === y[y.length - 1 - s]) s++;
      const mid = x.slice(p, x.length - s);
      return esc(x.slice(0, p)) + (mid ? "<mark>" + esc(mid) + "</mark>" : "") + esc(x.slice(x.length - s)) || " ";
    };
    let html = "", gap = false;
    rows.forEach((r, i) => {
      if (!show.has(i)) { gap = true; return; }
      if (gap && html) html += `<div class="md-gap">⋯</div>`;
      gap = false;
      const cls = r.t === "-" ? "del" : r.t === "+" ? "ins" : "";
      const num = r.t === "-" ? r.na : r.nb;
      html += `<div class="md-row ${cls}"><span class="md-num">${num}</span><span class="md-sign">${r.t === " " ? "" : r.t === "-" ? "−" : "+"}</span><span class="md-code">${line(r, mark[i])}</span></div>`;
    });
    return html;
  }

  // =====================================================================
  //  The panel
  // =====================================================================
  const panel = document.createElement("aside");
  panel.className = "mentor hidden";
  panel.setAttribute("aria-label", "Mentor");
  view.appendChild(panel);

  const head = view.querySelector(".df-out-head");
  const askBtn = document.createElement("button");
  askBtn.className = "df-btn mentor-ask hidden";
  askBtn.innerHTML = "🧑‍🏫 <span>Explain</span>";
  askBtn.title = "The Mentor explains the error";
  if (head) head.insertBefore(askBtn, head.querySelector('[data-act="clear-out"]'));

  let current = null; // { a, count, fails }
  const stats = store.get("mentor:stats", {});

  function open(info) {
    const wasOpen = isOpen();
    current = info;
    const { a } = info;
    const bar = view.querySelector(".df-bar");
    const top = (bar ? bar.offsetHeight : 50) + 10;
    panel.style.top = top + "px";
    panel.style.maxHeight = Math.max(220, view.clientHeight - top - 12) + "px";
    const streakText = info.count >= SAME_LIMIT ? "This mistake: " + info.count + " times in a row"
      : info.fails >= 2 ? info.fails + " runs in a row with errors" : "";
    const total = stats[a.kind] || 0;
    let errText = (a.err || "").split("\n")[0].replace(/^Uncaught\s+/, "").replace(/\s*\(line \d+\)\s*$/, "");
    if (errText.length > 170) errText = errText.slice(0, 167) + "...";
    panel.innerHTML = `
      <div class="mentor-head">
        <span class="mentor-face">🧑‍🏫</span>
        <div><b>Mentor</b>${streakText ? `<small>${esc(streakText)}</small>` : ""}</div>
        <span class="df-space"></span>
        <button class="df-btn" data-m="close" title="Close (Esc)">✕</button>
      </div>
      <div class="mentor-body">
        <h3 class="mentor-title">${fmt(a.title)}</h3>
        ${errText ? `<div class="mentor-err"><code>${esc(errText)}</code>${lineOfErr(a.err) ? `<span>line ${lineOfErr(a.err)}</span>` : ""}</div>` : ""}
        <p class="mentor-explain">${fmt(a.explain)}</p>
        ${a.fixed ? `
          <div class="mentor-sub">✅ The correct version</div>
          <div class="mentor-diff">${renderDiff(info.code, a.fixed)}</div>`
        : a.steps ? `
          <div class="mentor-sub">🔍 What to check</div>
          <ul class="mentor-steps">${a.steps.map((s) => `<li>${fmt(s)}</li>`).join("")}</ul>` : ""}
        ${total >= 3 ? `<p class="mentor-note">📒 You have made this kind of mistake ${total} times. Slow down here and check it twice — that is how habits are built.</p>` : ""}
      </div>
      <div class="mentor-actions">
        ${a.fixed ? `<button class="df-btn df-run" data-m="apply">✨ Apply the fix</button>` : ""}
        ${a.line ? `<button class="df-btn" data-m="line">📍 Show line ${a.line}</button>` : ""}
        <button class="df-btn" data-m="self">I'll fix it myself</button>
      </div>`;
    panel.classList.remove("hidden");
    if (!wasOpen) { panel.classList.remove("pop"); void panel.offsetWidth; panel.classList.add("pop"); }
  }

  const isOpen = () => !panel.classList.contains("hidden");
  function close(snoozeIt) {
    if (!isOpen()) return;
    panel.classList.add("hidden");
    if (!snoozeIt) return;
    if (current && current.a.kind === "silent") state.silent = 0; // ask again only after a few more silent runs
    else snooze = state.fails + 2;                                   // don't open by itself for 2 more failed runs
  }

  function showLine(n) {
    const L = ta.value.split("\n");
    if (!n || n > L.length) return;
    let s = 0;
    for (let k = 0; k < n - 1; k++) s += L[k].length + 1;
    ta.focus();
    ta.setSelectionRange(s, s + L[n - 1].length);
    document.dispatchEvent(new CustomEvent("jso:ac-close"));
    if (api.followCaret) api.followCaret(ta);
  }

  function applyFix(fixed) {
    if (ta.value !== current.code) {
      toast("✏️ The code has changed since the run. Run it again (Ctrl + Enter) and the Mentor will look at the new version.");
      return;
    }
    const old = ta.value;
    let p = 0;
    while (p < old.length && p < fixed.length && old[p] === fixed[p]) p++;
    let s = 0;
    while (s < old.length - p && s < fixed.length - p && old[old.length - 1 - s] === fixed[fixed.length - 1 - s]) s++;
    const ins = fixed.slice(p, fixed.length - s);
    ta.focus();
    ta.setSelectionRange(p, old.length - s);
    let done = false;
    try { done = document.execCommand(ins ? "insertText" : "delete", false, ins); } catch (e) { done = false; }
    if (!done || ta.value !== fixed) { // Ctrl+Z works when execCommand is available
      ta.value = fixed;
      ta.setSelectionRange(p + ins.length, p + ins.length);
      ta.dispatchEvent(new Event("input", { bubbles: true }));
    }
    document.dispatchEvent(new CustomEvent("jso:ac-close"));
    if (api.followCaret) api.followCaret(ta);
    state.applied = true;
    const run = view.querySelector('.df-bar [data-act="run"]');
    if (run) run.click();
  }

  panel.addEventListener("click", (e) => {
    const b = e.target.closest("[data-m]");
    if (!b || !current) return;
    if (b.dataset.m === "apply" && current.a.fixed) applyFix(current.a.fixed);
    else if (b.dataset.m === "line") showLine(current.a.line);
    else if (b.dataset.m === "close" || b.dataset.m === "self") { close(true); ta.focus(); }
  });
  askBtn.addEventListener("click", () => { if (last) open(last); });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || e.defaultPrevented || !isOpen() || api.state.view !== "daftar") return;
    e.preventDefault();
    e.stopPropagation();
    close(true);
    ta.focus();
  }, true);

  // =====================================================================
  //  Watching the runs
  // =====================================================================
  const state = { kind: null, count: 0, fails: 0, silent: 0, applied: false };
  let snooze = 0, run = null, timer = 0, last = null;

  function reset() {
    state.kind = null; state.count = 0; state.fails = 0; state.silent = 0; state.applied = false;
    snooze = 0; last = null; current = null;
    askBtn.classList.add("hidden");
  }

  // the most important error of a run (your own console.error messages don't count)
  const KNOWN_WARN = /unique "key" prop|without an `onChange`|Invalid (?:DOM|event handler) property|is unrecognized in this browser|Objects are not valid/;
  const primary = (list) => list.find((t) => /^(Uncaught|SyntaxError|Promise:)/.test(t)) ||
    list.find((t) => /^Warning: /.test(t) && KNOWN_WARN.test(t)) || null;

  const silentCandidate = (r) => r.mode === "js" && !PRINTS.test(r.code) &&
    !/\b(document|setTimeout|setInterval|fetch|addEventListener)\b/.test(r.code) &&
    r.code.replace(/\/\/.*$/gm, "").replace(/\/\*[\s\S]*?\*\//g, "").trim() !== "";

  function finish() {
    clearTimeout(timer);
    if (!run) return;
    const err = primary(run.errors);
    const result = err ? "fail" : run.noview ? "noview" : !run.logs && silentCandidate(run) ? "silent" : "ok";
    if (run.result === result) return;
    if (run.result === "fail" || run.result === "noview") return; // a failed run is counted only once
    run.result = result;
    handle(result, err);
  }

  function handle(result, err) {
    if (result === "ok") {
      if (state.fails > 0 && (isOpen() || state.applied || state.fails >= SAME_LIMIT)) {
        toast(state.applied ? "🎉 Fixed! Now read the change once more and remember it." : "🎉 Well done — you fixed it yourself!");
      }
      close(false);
      reset();
      return;
    }
    if (result === "silent") {
      state.silent++;
      if (state.silent >= SILENT_LIMIT) {
        last = { a: analyzeSilent(run.code), count: 0, fails: 0, code: run.code };
        askBtn.classList.remove("hidden");
        if (!isOpen()) open(last);
      }
      return;
    }
    const a = result === "noview" ? analyzeNoView(run.code, run.mode) : analyze(run.code, err, run.mode);
    state.count = state.kind === a.kind ? state.count + 1 : 1;
    state.kind = a.kind;
    state.fails++;
    state.silent = 0;
    state.applied = false;
    stats[a.kind] = (stats[a.kind] || 0) + 1;
    store.set("mentor:stats", stats);
    last = { a, count: state.count, fails: state.fails, code: run.code };
    askBtn.classList.remove("hidden");
    if (isOpen()) open(last);
    else if ((state.count >= SAME_LIMIT || state.fails >= ANY_LIMIT) && state.fails >= snooze) open(last);
  }

  document.addEventListener("jso:nb-open", () => { close(false); reset(); run = null; clearTimeout(timer); });
  document.addEventListener("jso:nb-run", (e) => {
    clearTimeout(timer);
    run = { code: e.detail.code, mode: e.detail.mode, errors: [], logs: 0, noview: false, result: null };
    timer = setTimeout(finish, e.detail.mode === "react" ? 1600 : 900);
  });
  document.addEventListener("jso:nb-error", (e) => {
    if (!run) return;
    run.errors.push(String(e.detail.text || ""));
    if (e.detail.compile) { clearTimeout(timer); timer = setTimeout(finish, 0); }
    else if (run.result) finish(); // an error later (a click, a timer)
  });
  document.addEventListener("jso:nb-log", () => { if (run) { run.logs++; if (run.result === "silent") finish(); } });
  document.addEventListener("jso:nb-noview", () => { if (run) { run.noview = true; if (run.result) finish(); } });

  // for tests and curious learners: window.JSO_MENTOR.analyze(code, "Uncaught ReferenceError: x is not defined (line 1)")
  window.JSO_MENTOR = { analyze, analyzeSilent, analyzeNoView, diff, fmt };
});
