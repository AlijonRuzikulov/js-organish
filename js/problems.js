// 🧠 Problems — problem solving in the LeetCode style.
// The list of problems (#/problems) and a problem page (#/problem/<id>): the statement on the left,
// the code editor and the test cases on the right. ▶ Run checks the test cases (you can change them),
// ☁️ Submit checks all the hidden tests, including big ones that check speed.
// The code runs in a Web Worker: an endless loop can't freeze the page — the worker is stopped
// after the time limit ("Time Limit Exceeded"). The expected answers are calculated by the solution
// of the problem (problem.solution.code), so your own test cases get an expected answer too.
// The problems themselves are in js/problems-1.js (easy), -2 (medium) and -3 (hard).
(window.JSO_PLUGINS = window.JSO_PLUGINS || []).push(function (api) {
  "use strict";

  const { store, state, highlight, toast, confetti, go, showView } = api;
  const LEVELS = ["easy", "medium", "hard"];
  const LEVEL_NAME = { easy: "Easy", medium: "Medium", hard: "Hard" };
  const POINTS = { easy: 1, medium: 2, hard: 3 };
  const LIST = LEVELS.flatMap((lv) => (window.PROBLEMS || []).filter((p) => p.level === lv));
  if (!LIST.length) return;
  const byId = (id) => LIST.find((p) => p.id === id);
  const numOf = (p) => LIST.indexOf(p) + 1;
  const escHtml = (s) => String(s).replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]));
  const fmt = (s) => escHtml(s).replace(/`([^`]+)`/g, "<code>$1</code>");

  // =====================================================================
  //  Helpers used both in the page and in the checker (Web Worker)
  // =====================================================================
  // A value as short text: [1,2,3], {"a":1}, "text"
  function show(value, budget) {
    budget = budget || 400;
    let out = "";
    const seen = [];
    function walk(x) {
      if (out.length > budget) return;
      if (x === undefined) out += "undefined";
      else if (x === null) out += "null";
      else if (typeof x === "string") out += JSON.stringify(x);
      else if (typeof x === "number") out += Object.is(x, -0) ? "0" : String(x);
      else if (typeof x === "boolean" || typeof x === "bigint") out += String(x);
      else if (typeof x === "function") out += "function" + (x.name ? " " + x.name : "");
      else if (typeof x === "symbol") out += String(x);
      else if (seen.indexOf(x) >= 0) out += "[Circular]";
      else if (Array.isArray(x)) {
        seen.push(x);
        out += "[";
        for (let i = 0; i < x.length && out.length <= budget; i++) { if (i) out += ","; walk(x[i]); }
        out += "]";
        seen.pop();
      } else if (x instanceof Map) out += "Map(" + x.size + ")";
      else if (x instanceof Set) out += "Set(" + x.size + ")";
      else if (x instanceof Error) out += x.name + ": " + x.message;
      else if (typeof x.then === "function") out += "Promise";
      else {
        seen.push(x);
        out += "{";
        const keys = Object.keys(x);
        for (let i = 0; i < keys.length && out.length <= budget; i++) {
          if (i) out += ",";
          out += JSON.stringify(keys[i]) + ":";
          walk(x[keys[i]]);
        }
        out += "}";
        seen.pop();
      }
    }
    walk(value);
    return out.length > budget ? out.slice(0, budget) + "…" : out;
  }

  // Deep equality: numbers, strings, arrays, plain objects (the key order doesn't matter)
  function eq(a, b, approx) {
    if (typeof a === "number" && typeof b === "number") {
      if (a !== a && b !== b) return true; // NaN
      return approx ? Math.abs(a - b) <= 1e-5 * Math.max(1, Math.abs(a)) : a === b;
    }
    if (a === b) return true;
    if (!a || !b || typeof a !== "object" || typeof b !== "object") return false;
    if (Array.isArray(a) !== Array.isArray(b)) return false;
    if (Array.isArray(a)) {
      if (a.length !== b.length) return false;
      for (let i = 0; i < a.length; i++) if (!eq(a[i], b[i], approx)) return false;
      return true;
    }
    if (a instanceof Map || b instanceof Map || a instanceof Set || b instanceof Set) return false;
    const ka = Object.keys(a), kb = Object.keys(b);
    if (ka.length !== kb.length) return false;
    for (const k of ka) if (!Object.prototype.hasOwnProperty.call(b, k) || !eq(a[k], b[k], approx)) return false;
    return true;
  }

  // compare: "exact" | "unordered" (any order) | "groups" (any order of groups and inside them) | "approx"
  function same(expected, got, mode) {
    const key = (x) => { try { return typeof x + ":" + JSON.stringify(x); } catch (e) { return typeof x + ":" + String(x); } };
    const sorted = (arr) => arr.map((x) => [key(x), x]).sort((p, q) => (p[0] < q[0] ? -1 : p[0] > q[0] ? 1 : 0)).map((p) => p[1]);
    if (mode === "unordered" && Array.isArray(expected) && Array.isArray(got)) return eq(sorted(expected), sorted(got));
    if (mode === "groups" && Array.isArray(expected) && Array.isArray(got)) {
      const norm = (arr) => sorted(arr.map((g) => (Array.isArray(g) ? sorted(g) : g)));
      return eq(norm(expected), norm(got));
    }
    return eq(expected, got, mode === "approx");
  }

  // Seeded random numbers for the big tests (the same numbers every time)
  function makeR() {
    let s = 1;
    const next = () => {
      s = (s + 0x6D2B79F5) | 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const R = {
      seed(x) { s = x | 0; },
      int(lo, hi) { return lo + Math.floor(next() * (hi - lo + 1)); },
      ints(n, lo, hi) { const a = new Array(n); for (let i = 0; i < n; i++) a[i] = R.int(lo, hi); return a; },
      str(n, abc) {
        abc = abc || "abcdefghijklmnopqrstuvwxyz";
        let t = "";
        for (let i = 0; i < n; i++) t += abc[Math.floor(next() * abc.length)];
        return t;
      },
      shuffle(a) {
        for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(next() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; }
        return a;
      }
    };
    return R;
  }

  // Class problems (Min Stack, LRU Cache): operations[0] creates the object, the rest are method calls
  function designWrap(Cls, ops, vals) {
    const out = [];
    let obj = null;
    for (let i = 0; i < ops.length; i++) {
      const args = vals[i] || [];
      if (i === 0) { obj = new Cls(...args); out.push(null); continue; }
      if (typeof obj[ops[i]] !== "function") throw new Error("Your class has no method \"" + ops[i] + "\"");
      const r = obj[ops[i]](...args);
      out.push(r === undefined ? null : r);
    }
    return out;
  }

  function showResult(v) {
    return v && typeof v === "object" && "__rejected" in v ? "Rejected: " + show(v.__rejected, 300) : show(v, 1500);
  }

  // A short explanation of a wrong answer for beginners
  function noteFor(expected, got) {
    const kind = (x) => (x === null ? "null" : Array.isArray(x) ? "array" : typeof x);
    const name = { number: "a number", string: "a string", boolean: "a boolean", array: "an array", object: "an object", "null": "null", "undefined": "undefined", "function": "a function" };
    if (got === undefined && expected !== undefined) return "Your function returned `undefined`. Did you forget `return`?";
    if (kind(expected) !== kind(got)) return "Expected " + (name[kind(expected)] || kind(expected)) + ", but your function returned " + (name[kind(got)] || kind(got)) + ".";
    if (Array.isArray(expected) && expected.length !== got.length) return "Expected " + expected.length + (expected.length === 1 ? " item" : " items") + ", but your array has " + got.length + ".";
    return "";
  }

  // ---------- The checker: runs only inside the Web Worker ----------
  function workerMain() {
    const R = makeR();
    let LOGS = [];
    let userUrl = "";
    const asText = (a) => (typeof a === "string" ? a : show(a, 300));
    ["log", "info", "warn", "error", "debug"].forEach((k) => {
      console[k] = (...args) => { if (LOGS.length < 60) LOGS.push(args.map(asText).join(" ").slice(0, 800)); };
    });
    const evalSrc = (src) => new Function("R", "return (" + src + "\n);")(R);
    const errText = (e) => (e && typeof e === "object" && "message" in e ? (e.name || "Error") + ": " + e.message : "Uncaught " + show(e, 200));
    const lineOf = (e) => {
      const stack = String((e && e.stack) || "");
      const i = userUrl ? stack.indexOf(userUrl + ":") : -1;
      if (i < 0) return 0;
      const m = /^:(\d+):\d+/.exec(stack.slice(i + userUrl.length));
      return m ? Number(m[1]) : 0;
    };
    const hash = (s) => { let h = 7; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return h; };
    async function settle(v) {
      if (v && typeof v.then === "function") {
        try { return await v; } catch (r) { return { __rejected: r instanceof Error ? r.message : r }; }
      }
      return v;
    }

    self.onmessage = async (e) => {
      const P = e.data;
      const codeIdx = P.codeIdx || [];
      let refFn, userFn, wrapFn = null;
      try {
        refFn = new Function(P.ref + "\n;return " + P.fn + ";")();
        if (P.wrap) wrapFn = evalSrc(P.wrap);
        else if (P.design) wrapFn = designWrap;
      } catch (err) { postMessage({ type: "fatal", text: errText(err) }); return; }
      const run = async (f, args) => {
        const v = await settle(wrapFn ? wrapFn(f, ...args) : f(...args));
        return P.result === "arg0" ? args[0] : v;
      };

      // The user's code is loaded as its own file, so the line numbers of errors are exact
      userUrl = URL.createObjectURL(new Blob([P.code], { type: "text/javascript" }));
      LOGS = [];
      try {
        importScripts(userUrl);
      } catch (err) {
        if (err && err.name === "SyntaxError" && !lineOf(err)) {
          postMessage({ type: "compile", text: String(err.message).replace(/^Failed to execute 'importScripts'[^:]*:\s*/, "") });
        } else {
          postMessage({ type: "toplevel", text: errText(err), line: lineOf(err), logs: LOGS });
        }
        return;
      }
      try {
        userFn = new Function("return typeof " + P.fn + " !== \"undefined\" ? " + P.fn + " : undefined;")();
      } catch (err) { userFn = undefined; }
      if (typeof userFn !== "function") { postMessage({ type: "missing", logs: LOGS }); return; }

      const topLogs = LOGS;
      for (let i = 0; i < P.cases.length; i++) {
        const c = P.cases[i];
        postMessage({ type: "start", i });
        const res = { type: "case", i };
        // the arguments as written in the problem (a parameter listed in P.codeIdx is JS source text)
        const rawArgs = () => {
          if (c.gen) { R.seed(hash(c.gen)); return evalSrc(c.gen); }
          return structuredClone(c.args);
        };
        // a fresh copy for every call: the user's function may change its arguments
        const build = () => {
          if (c.src) return c.src.map((s) => evalSrc(s));
          const a = rawArgs();
          codeIdx.forEach((k) => { if (typeof a[k] === "string") a[k] = evalSrc(a[k]); });
          return a;
        };
        let args;
        try {
          args = build();
          res.input = c.src ? c.src.slice()
            : rawArgs().map((v, k) => (codeIdx.indexOf(k) >= 0 && typeof v === "string" ? v : show(v, 300)));
        } catch (err) {
          res.input = c.src ? c.src.slice() : [];
          res.bad = "This input is not valid JavaScript: " + errText(err);
          postMessage(res);
          continue;
        }
        let expected;
        try { expected = await run(refFn, build()); } catch (err) {
          res.bad = "This input doesn't fit the problem: " + errText(err);
          postMessage(res);
          continue;
        }
        LOGS = i === 0 ? topLogs.slice() : [];
        const t0 = performance.now();
        let got;
        try {
          got = await run(userFn, args);
        } catch (err) {
          res.ms = Math.round(performance.now() - t0);
          res.error = { text: errText(err), line: lineOf(err) };
          res.logs = LOGS;
          postMessage(res);
          if (P.stop) break;
          continue;
        }
        res.ms = Math.round((performance.now() - t0) * 10) / 10;
        res.logs = LOGS;
        res.ok = same(expected, got, P.compare);
        res.got = showResult(got);
        res.exp = showResult(expected);
        if (!res.ok) res.note = noteFor(expected, got);
        postMessage(res);
        if (!res.ok && P.stop) break;
      }
      postMessage({ type: "end" });
    };
  }

  const WORKER_SRC = [show, eq, same, makeR, designWrap, showResult, noteFor].map(String).join("\n") +
    "\n(" + String(workerMain) + ")();";
  let workerUrl = null;
  let activeRun = null; // { stop() } of the running check
  function stopWorker() {
    if (activeRun) activeRun.stop();
  }

  // Runs the cases; resolves with { results, total, timeout?, compile?, toplevel?, missing?, fatal? }
  function runTests(p, code, cases, stop) {
    stopWorker();
    if (!workerUrl) workerUrl = URL.createObjectURL(new Blob([WORKER_SRC], { type: "text/javascript" }));
    return new Promise((resolve) => {
      const w = new Worker(workerUrl);
      const results = [];
      let timer = null, current = -1, finished = false;
      const me = { stop: () => finish({ cancelled: true }) };
      activeRun = me;
      const finish = (extra) => {
        if (finished) return;
        finished = true;
        clearTimeout(timer);
        w.terminate();
        if (activeRun === me) activeRun = null;
        resolve(Object.assign({ results, total: cases.length }, extra));
      };
      const arm = (ms) => { clearTimeout(timer); timer = setTimeout(() => finish({ timeout: current }), ms); };
      arm(3000); // loading the code (an endless loop outside the function is caught here)
      w.onmessage = (e) => {
        const d = e.data;
        if (d.type === "start") { current = d.i; arm(cases[d.i].limit || p.limit || 2000); }
        else if (d.type === "case") { results[d.i] = d; clearTimeout(timer); }
        else if (d.type === "end") finish({});
        else finish({ [d.type]: d });
      };
      w.onerror = (e) => { e.preventDefault(); finish({ fatal: { text: e.message || "The checker stopped." } }); };
      w.postMessage({
        code, ref: p.solution.code, fn: p.fn, wrap: p.wrap || null, design: !!p.design,
        compare: p.compare || "exact", result: p.result || null, codeIdx: p.code || [], cases, stop
      });
    });
  }

  // A syntax error has no line number in a worker — find it in a hidden sandboxed page
  function syntaxLine(code) {
    return new Promise((resolve) => {
      const f = document.createElement("iframe");
      f.setAttribute("sandbox", "allow-scripts");
      f.style.display = "none";
      let done = false;
      const finish = (line) => {
        if (done) return;
        done = true;
        window.removeEventListener("message", onMsg);
        f.remove();
        resolve(line > 0 ? line : 0);
      };
      const onMsg = (e) => { if (e.source === f.contentWindow && e.data && e.data.__pbSyntax) finish(e.data.line); };
      window.addEventListener("message", onMsg);
      // everything before the code is on line 1, so the code starts on line 2
      f.srcdoc = '<script>window.onerror=function(m,s,l){parent.postMessage({__pbSyntax:1,line:l-1},"*");return true}<\/script><script>function __check__(){\n' +
        code.replace(/<\/script/gi, "<\\/script") + '\n}<\/script><script>parent.postMessage({__pbSyntax:1,line:0},"*")<\/script>';
      document.body.appendChild(f);
      setTimeout(() => finish(0), 1500);
    });
  }

  // Code without comments — for the "not allowed" check
  const stripComments = (code) => code.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:])\/\/[^\n]*/g, "$1");
  function forbidden(p, code) {
    const clean = stripComments(code);
    return (p.forbid || []).find((f) => new RegExp(f.re).test(clean)) || null;
  }

  // =====================================================================
  //  Saved progress
  // =====================================================================
  const solved = store.get("prob:solved", {});   // id → time of the first Accepted
  const tried = store.get("prob:tried", {});     // id → true
  const codeKey = (p) => "prob:code:" + p.id;
  const subsKey = (p) => "prob:subs:" + p.id;
  const isSolved = (p) => !!solved[p.id];
  const solvedIn = (lv) => LIST.filter((p) => (!lv || p.level === lv) && isSolved(p)).length;
  const countIn = (lv) => LIST.filter((p) => !lv || p.level === lv).length;
  const nextUnsolved = (after) => {
    const start = after ? LIST.indexOf(after) + 1 : 0;
    return LIST.slice(start).find((p) => !isSolved(p)) || LIST.find((p) => !isSolved(p)) || null;
  };

  // =====================================================================
  //  Views
  // =====================================================================
  const main = document.querySelector("#main");
  const listView = document.createElement("section");
  listView.className = "pl-view hidden";
  listView.dataset.view = "problems";
  const pageView = document.createElement("section");
  pageView.className = "pv-view hidden";
  pageView.dataset.view = "problem";
  main.append(listView, pageView);

  // ---------- The list ----------
  const filter = { level: "all", status: "all", topic: "", q: "" };
  const TOPICS = [...new Set(LIST.flatMap((p) => p.topics))];

  function ring(done, total) {
    const R = 34, C = 2 * Math.PI * R, pct = total ? done / total : 0;
    return `<div class="pl-ring"><svg viewBox="0 0 80 80" aria-hidden="true">
      <circle class="ring-bg" cx="40" cy="40" r="${R}"></circle>
      <circle class="ring-fg" cx="40" cy="40" r="${R}" style="stroke-dasharray:${C};stroke-dashoffset:${C * (1 - pct)}"></circle>
    </svg><div class="pl-ring-text"><b>${done}</b><small>/ ${total} solved</small></div></div>`;
  }
  function bars() {
    return LEVELS.map((lv) => {
      const d = solvedIn(lv), t = countIn(lv);
      return `<div class="pl-lvbar ${lv}"><span>${LEVEL_NAME[lv]}</span><b>${d}/${t}</b><i><u style="width:${t ? (100 * d) / t : 0}%"></u></i></div>`;
    }).join("");
  }

  function renderListPage() {
    const next = nextUnsolved();
    listView.innerHTML = `
      <div class="pl-head">
        <div class="pl-intro">
          <h1>🧠 Problem solving</h1>
          <p>Real interview problems, like on LeetCode, from easy to hard. Write a function, press <b>▶ Run</b> to try it
            on the test cases and <b>☁️ Submit</b> to check it with all the hidden tests — including big ones that check
            how fast your code is.</p>
          ${next ? `<button class="btn btn-primary" data-pl="next">▶ ${LIST.some(isSolved) ? "Continue" : "Start"}: ${numOf(next)}. ${escHtml(next.title)}</button>`
            : `<p class="pl-all">🏆 You have solved every problem!</p>`}
        </div>
        <div class="pl-stats">${ring(solvedIn(), LIST.length)}<div class="pl-bars">${bars()}</div></div>
      </div>
      <div class="pl-tools">
        <div class="pl-chips">${["all", ...LEVELS].map((lv) =>
          `<button class="chip${filter.level === lv ? " active" : ""}" data-level="${lv}">${lv === "all" ? "All" : LEVEL_NAME[lv]}</button>`).join("")}</div>
        <select class="pl-select" aria-label="Status">
          <option value="all">All problems</option>
          <option value="todo">Not solved</option>
          <option value="solved">Solved</option>
        </select>
        <input class="pl-search" type="search" placeholder="🔎 Search problems..." spellcheck="false" autocomplete="off">
      </div>
      <div class="pl-topics">${TOPICS.map((t) =>
        `<button class="pl-topic${filter.topic === t ? " active" : ""}" data-topic="${escHtml(t)}">${escHtml(t)}</button>`).join("")}</div>
      <div class="pl-table" role="list"></div>
      <p class="pl-empty hidden">No problems match your filters.</p>`;
    listView.querySelector(".pl-select").value = filter.status;
    listView.querySelector(".pl-search").value = filter.q;
    renderRows();
  }

  function renderRows() {
    const q = filter.q.trim().toLowerCase();
    const rows = LIST.filter((p) =>
      (filter.level === "all" || p.level === filter.level) &&
      (filter.status === "all" || (filter.status === "solved") === isSolved(p)) &&
      (!filter.topic || p.topics.includes(filter.topic)) &&
      (!q || (numOf(p) + ". " + p.title + " " + p.topics.join(" ")).toLowerCase().includes(q)));
    const table = listView.querySelector(".pl-table");
    table.innerHTML = rows.map((p, n) => `
      <a class="pl-row" role="listitem" href="#/problem/${p.id}" style="animation-delay:${Math.min(n, 20) * 18}ms">
        <span class="pl-st ${isSolved(p) ? "ok" : tried[p.id] ? "tried" : ""}" title="${isSolved(p) ? "Solved" : tried[p.id] ? "Attempted" : "Not started"}">${isSolved(p) ? "✓" : tried[p.id] ? "◐" : ""}</span>
        <span class="pl-title">${numOf(p)}. ${escHtml(p.title)}</span>
        <span class="pl-tags">${p.topics.slice(0, 3).map((t) => `<i>${escHtml(t)}</i>`).join("")}</span>
        <span class="pl-lv ${p.level}">${LEVEL_NAME[p.level]}</span>
      </a>`).join("");
    listView.querySelector(".pl-empty").classList.toggle("hidden", rows.length > 0);
  }

  listView.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.level) {
      filter.level = b.dataset.level;
      listView.querySelectorAll("[data-level]").forEach((x) => x.classList.toggle("active", x === b));
      renderRows();
    } else if (b.dataset.topic !== undefined) {
      filter.topic = filter.topic === b.dataset.topic ? "" : b.dataset.topic;
      listView.querySelectorAll("[data-topic]").forEach((x) => x.classList.toggle("active", x.dataset.topic === filter.topic));
      renderRows();
    } else if (b.dataset.pl === "next") {
      const n = nextUnsolved();
      if (n) go("problem/" + n.id);
    }
  });
  listView.addEventListener("input", (e) => {
    if (e.target.matches(".pl-search")) { filter.q = e.target.value; renderRows(); }
  });
  listView.addEventListener("change", (e) => {
    if (e.target.matches(".pl-select")) { filter.status = e.target.value; renderRows(); }
  });

  // ---------- The problem page ----------
  pageView.innerHTML = `
    <section class="pv-left">
      <div class="pv-top">
        <button class="pv-btn" data-pv="list" title="All problems">☰ <span>Problems</span></button>
        <button class="pv-btn" data-pv="prev" title="Previous problem" aria-label="Previous problem">‹</button>
        <button class="pv-btn" data-pv="next" title="Next problem" aria-label="Next problem">›</button>
        <span class="pv-space"></span>
        <span class="pv-pos" id="pvPos"></span>
      </div>
      <div class="pv-tabs" role="tablist">
        <button data-tab="desc">📄 <span>Description</span></button>
        <button data-tab="hints">💡 <span>Hints</span></button>
        <button data-tab="solution">🔑 <span>Solution</span></button>
        <button data-tab="subs">🕘 <span>Submissions</span></button>
      </div>
      <div class="pv-pane" id="pvPane"></div>
    </section>
    <section class="pv-right">
      <div class="pv-bar">
        <span class="pv-lang">JavaScript</span>
        <span class="pv-saved" id="pvSaved"></span>
        <span class="pv-space"></span>
        <button class="pv-btn" data-pv="reset" title="Back to the starter code">↺</button>
        <button class="pv-btn pv-run" data-pv="run" title="Run the test cases (Ctrl + Enter)">▶ <span>Run</span></button>
        <button class="pv-btn pv-submit" data-pv="submit" title="Check with all the tests (Ctrl + Shift + Enter)">☁️ <span>Submit</span></button>
      </div>
      <div class="pv-editor" id="pvEditor"></div>
      <div class="pv-tests">
        <div class="pv-ttabs" role="tablist">
          <button data-t="cases">✅ Testcase</button>
          <button data-t="result">📋 Test result</button>
        </div>
        <div class="pv-tbody" id="pvTBody"></div>
      </div>
    </section>`;

  const pane = pageView.querySelector("#pvPane"), tbody = pageView.querySelector("#pvTBody");
  const savedEl = pageView.querySelector("#pvSaved");
  let cur = null;                // the open problem
  let tab = "desc", ttab = "cases";
  let cases = [];                // [{ src: [...] }] — the editable test cases
  let caseSel = 0, resSel = 0;
  let lastRun = null;            // { kind: "run" | "submit", r, verdict, code }
  let running = false, saveTimer = null;
  const casesMemo = {};          // id → edited cases (while the page is open)

  const editor = api.codeEditor({
    id: "pvText",
    placeholder: "Write your solution here...",
    onInput: () => {
      savedEl.textContent = "";
      clearTimeout(saveTimer);
      saveTimer = setTimeout(saveCode, 400);
    },
    onRun: () => run(false)
  });
  pageView.querySelector("#pvEditor").appendChild(editor.el);
  // Ctrl + Shift + Enter — Submit (before the editor's own keys)
  editor.el.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === "Enter") {
      e.preventDefault();
      e.stopImmediatePropagation();
      run(true);
    }
  }, true);

  function saveCode() {
    clearTimeout(saveTimer);
    saveTimer = null;
    if (!cur) return;
    store.set(codeKey(cur), editor.value);
    savedEl.textContent = "✓ saved";
  }

  // A value as JS source for the test case fields
  const toSrc = (p, k, v) => ((p.code || []).includes(k) ? v : show(v, 1e7));
  const exampleCases = (p) => p.examples.map((ex) => ({ src: ex.args.map((v, k) => toSrc(p, k, v)) }));

  function openProblem(p) {
    if (cur && cur !== p) { saveCode(); casesMemo[cur.id] = cases; }
    stopWorker();
    running = false;
    cur = p;
    tab = "desc";
    ttab = "cases";
    caseSel = resSel = 0;
    lastRun = null;
    cases = casesMemo[p.id] || exampleCases(p);
    editor.set(store.get(codeKey(p), p.starter));
    savedEl.textContent = "";
    pageView.querySelector("#pvPos").textContent = `${numOf(p)} / ${LIST.length}`;
    renderTabs();
    renderPane();
    renderTests();
    setBusy(false);
    document.title = `${p.title} — Problems — JS Organish`;
  }

  function renderTabs() {
    pageView.querySelectorAll(".pv-tabs [data-tab]").forEach((b) => b.classList.toggle("active", b.dataset.tab === tab));
    pageView.querySelectorAll(".pv-ttabs [data-t]").forEach((b) => b.classList.toggle("active", b.dataset.t === ttab));
  }

  const lvBadge = (p) => `<span class="pv-lv ${p.level}">${LEVEL_NAME[p.level]}</span>`;
  const codeBox = (code, copy) => `<div class="pv-code">
      <div class="pv-code-bar"><span>JavaScript</span>${copy ? `<button class="pv-btn" data-pv="${copy}">📋 Copy</button>` : ""}</div>
      <pre>${highlight(code)}</pre></div>`;

  function exampleText(p, ex) {
    const input = ex.args.map((v, k) => `${p.params[k]} = ${(p.code || []).includes(k) ? v : show(v, 2000)}`).join(p.design ? "\n" : ", ");
    const outLabel = p.result === "arg0" ? `Output (${p.params[0]} after the call)` : "Output";
    const out = ex.out && typeof ex.out === "object" && "__rejected" in ex.out ? "Rejected: " + show(ex.out.__rejected) : show(ex.out, 2000);
    return `<b>Input:</b> ${escHtml(input)}\n<b>${outLabel}:</b> ${escHtml(out)}${ex.why ? `\n<b>Explanation:</b> ${escHtml(ex.why)}` : ""}`;
  }

  function renderPane() {
    const p = cur;
    renderTabs();
    pane.scrollTop = 0;
    if (tab === "desc") {
      pane.innerHTML = `
        <h1 class="pv-title">${numOf(p)}. ${escHtml(p.title)}</h1>
        <div class="pv-meta">${lvBadge(p)}${p.topics.map((t) => `<span class="pv-topic">${escHtml(t)}</span>`).join("")}
          ${isSolved(p) ? `<span class="pv-solved">✓ Solved</span>` : ""}<span class="pv-pts" title="Points for your daily goal">+${POINTS[p.level]} ⭐</span></div>
        <div class="pv-desc">${p.desc}</div>
        ${p.examples.map((ex, i) => `<h3>Example ${i + 1}</h3><pre class="pv-ex">${exampleText(p, ex)}</pre>`).join("")}
        <h3>Constraints</h3>
        <ul class="pv-cons">${p.constraints.map((c) => `<li><code>${escHtml(c)}</code></li>`).join("")}</ul>
        ${(p.forbid || []).map((f) => `<p class="pv-forbid">🚫 ${f.msg}</p>`).join("")}
        ${p.wrap ? `<details class="pv-how"><summary>How your code is called</summary>${codeBox(p.wrap)}</details>` : ""}`;
    } else if (tab === "hints") {
      const opened = store.get("prob:hints:" + p.id, 0);
      pane.innerHTML = `
        <h2 class="pv-h2">💡 Hints</h2>
        <p class="pv-note">Try it on your own first. Open the hints one at a time — each one tells you a bit more.</p>
        ${p.hints.slice(0, opened).map((h, i) => `<div class="pv-hint"><b>Hint ${i + 1}</b><p>${h}</p></div>`).join("")}
        ${opened < p.hints.length ? `<button class="btn btn-ghost" data-pv="hint">💡 Show hint ${opened + 1} of ${p.hints.length}</button>` :
          `<p class="pv-note">That's all the hints. Still stuck? Look at the <a href="#" data-pv="tab-solution">solution</a>.</p>`}`;
    } else if (tab === "solution") {
      const open = isSolved(p) || store.get("prob:sol:" + p.id, false);
      pane.innerHTML = open ? `
        <h2 class="pv-h2">🔑 Solution</h2>
        <div class="pv-explain">${p.solution.explain}</div>
        <div class="pv-cx"><span>⏱ Time: <b>${escHtml(p.solution.time)}</b></span><span>💾 Space: <b>${escHtml(p.solution.space)}</b></span></div>
        ${codeBox(p.solution.code, "copy-sol")}` : `
        <div class="pv-lock">
          <div class="pv-lock-icon">🔒</div>
          <h2>Try it yourself first</h2>
          <p>You learn the most when you struggle a little. Use the hints, and look at the solution only when you are
            really stuck — or after you solve it, to compare your way with another one.</p>
          <button class="btn btn-ghost" data-pv="reveal">Show the solution anyway</button>
        </div>`;
    } else {
      const subs = store.get(subsKey(p), []);
      pane.innerHTML = `<h2 class="pv-h2">🕘 Submissions</h2>` + (subs.length ? `<div class="pv-subs">${subs.map((s, i) => `
        <div class="pv-sub">
          <b class="${s.kind === "ok" ? "ok" : "bad"}">${escHtml(s.title)}</b>
          <span>${s.passed} / ${s.total} tests</span>
          <span>${s.kind === "ok" ? s.ms + " ms" : ""}</span>
          <span class="pv-when">${ago(s.t)}</span>
          <button class="pv-btn" data-load="${i}" title="Put this code into the editor">↺ Load</button>
        </div>`).join("")}</div>` : `<p class="pv-note">No submissions yet. Press <b>☁️ Submit</b> when your code passes the test cases.</p>`);
    }
  }

  function ago(t) {
    const s = Math.round((Date.now() - t) / 1000);
    if (s < 60) return "just now";
    const m = Math.round(s / 60);
    if (m < 60) return m + (m === 1 ? " minute ago" : " minutes ago");
    const h = Math.round(m / 60);
    if (h < 24) return h + (h === 1 ? " hour ago" : " hours ago");
    const d = Math.round(h / 24);
    return d + (d === 1 ? " day ago" : " days ago");
  }

  // ---------- Test cases / results ----------
  function fieldRows(text) { return Math.min(6, String(text).split("\n").length); }

  function renderTests() {
    renderTabs();
    if (ttab === "cases" || !lastRun) {
      ttab = "cases";
      renderTabs();
      if (caseSel >= cases.length) caseSel = cases.length - 1;
      const c = cases[caseSel];
      tbody.innerHTML = `
        <div class="pv-cases">${cases.map((_, i) => `<button class="pv-case${i === caseSel ? " active" : ""}" data-case="${i}">Case ${i + 1}</button>`).join("")}
          ${cases.length < 8 ? `<button class="pv-case pv-add" data-pv="add-case" title="Add a test case (a copy of this one)">＋</button>` : ""}</div>
        <div class="pv-fields">${cur.params.map((name, k) => `
          <label class="pv-field"><span>${escHtml(name)} =</span>
            <textarea data-k="${k}" rows="${fieldRows(c.src[k])}" spellcheck="false" autocomplete="off" autocapitalize="off">${escHtml(c.src[k])}</textarea></label>`).join("")}
        </div>
        <div class="pv-case-tools">
          ${cases.length > 1 ? `<button class="pv-link" data-pv="del-case">🗑 Remove this case</button>` : ""}
          <button class="pv-link" data-pv="reset-cases">↺ Back to the examples</button>
          <span class="pv-tip">Change the input and press ▶ Run — the expected output is calculated for you.</span>
        </div>`;
      return;
    }
    renderResult();
  }

  function ioBlock(x, p) {
    if (!x) return "";
    const input = (x.input || []).map((v, k) => `<div class="pv-io-line"><span>${escHtml(p.params[k] || "arg" + k)} =</span> ${escHtml(v)}</div>`).join("");
    const logs = x.logs && x.logs.length ? `<div class="pv-io-label">Stdout</div><pre class="pv-io-box">${escHtml(x.logs.join("\n"))}</pre>` : "";
    if (x.bad) return `<div class="pv-io-label">Input</div><div class="pv-io-box">${input}</div><div class="pv-note bad">⚠️ ${escHtml(x.bad)}</div>`;
    return `
      <div class="pv-io-label">Input</div><div class="pv-io-box">${input}</div>
      ${logs}
      ${x.error ? "" : `
      <div class="pv-io-label">Output</div><div class="pv-io-box ${x.ok ? "" : "diff"}">${escHtml(x.got)}</div>
      <div class="pv-io-label">Expected</div><div class="pv-io-box">${escHtml(x.exp)}</div>
      ${x.note ? `<div class="pv-note">💡 ${fmt(x.note)}</div>` : ""}`}`;
  }

  // The Mentor (js/mentor.js) explains errors and can suggest a fix
  function mentorBox(code, text, line) {
    const M = window.JSO_MENTOR;
    if (!M) return "";
    let a = null;
    try { a = M.analyze(code, text + (line ? " (line " + line + ")" : ""), "js"); } catch (e) { a = null; }
    if (!a || !a.title || (a.kind === "other" && !a.fixed)) return "";
    lastRun.fix = a.fixed || null;
    return `<div class="pv-mentor"><b>🧑‍🏫 ${M.fmt(a.title)}</b><p>${M.fmt(a.explain || "")}</p>
      ${!a.fixed && a.steps ? `<ul>${a.steps.map((x) => `<li>${M.fmt(x)}</li>`).join("")}</ul>` : ""}
      ${a.fixed ? `<button class="pv-btn" data-pv="fix">✨ Apply the fix</button>` : ""}</div>`;
  }

  function errorBlock(text, line, code) {
    return `<pre class="pv-err">${escHtml(text)}</pre>
      ${line ? `<button class="pv-link" data-pv="line" data-line="${line}">📍 Line ${line}</button>` : ""}
      ${mentorBox(code, text.startsWith("SyntaxError") ? text : "Uncaught " + text, line)}`;
  }

  function renderResult() {
    const { r, verdict: v, kind, code } = lastRun;
    const p = cur;
    const head = (title, small, ok) => `<div class="pv-verdict ${ok ? "ok" : "bad"}"><b>${title}</b>${small ? `<small>${small}</small>` : ""}</div>`;
    let html = "";
    if (v.kind === "forbid") html = head("🚫 Not allowed", "") + `<p class="pv-note">${v.msg}</p>`;
    else if (v.kind === "compile") html = head("⚠️ Compile Error", "Your code has a syntax error, so it can't run.") + errorBlock("SyntaxError: " + r.compile.text, v.line, code);
    else if (v.kind === "missing") html = head("❓ Function not found", "") + `<p class="pv-note">Your code must create a ${p.design ? "class" : "function"} named <code>${escHtml(p.fn)}</code>. Check the spelling — upper and lower case matter.</p>`;
    else if (v.kind === "toplevel") html = head("💥 Runtime Error", "outside your function") + errorBlock(r.toplevel.text, r.toplevel.line, code);
    else if (v.kind === "fatal") html = head("⚠️ Checker error", "") + `<pre class="pv-err">${escHtml(r.fatal.text)}</pre>`;
    else if (v.kind === "tle" && v.at < 0) html = head("⏱ Time Limit Exceeded", "outside your function") +
      `<p class="pv-note">Your code didn't even finish loading. Is there an endless loop (or a call that never ends) outside your function?</p>`;
    else if (kind === "submit") {
      const passed = r.results.filter((x) => x && x.ok).length;
      const small = `${passed} / ${r.total} tests passed`;
      if (v.kind === "ok") {
        const ms = r.results.reduce((s, x) => s + (x.ms || 0), 0);
        const nxt = nextUnsolved(p);
        html = head("✅ Accepted", `${small} · ${Math.round(ms)} ms`, true) + `
          <div class="pv-accepted">
            <p>🎉 Well done! ${lastRun.first ? `+${POINTS[p.level]} ⭐ for your daily goal.` : ""} Now look at the solution and compare — is there a faster or shorter way?</p>
            <button class="pv-btn" data-pv="tab-solution">🔑 Compare with the solution</button>
            ${nxt ? `<button class="pv-btn pv-run" data-pv="go-next">Next: ${escHtml(nxt.title)} →</button>` : ""}
          </div>`;
      } else {
        const x = r.results[v.at];
        const title = v.kind === "tle" ? "⏱ Time Limit Exceeded" : v.kind === "runtime" ? "💥 Runtime Error" : v.kind === "badinput" ? "⚠️ Invalid test case" : "❌ Wrong Answer";
        html = head(title, small) +
          (v.kind === "tle" ? `<p class="pv-note">Your code didn't finish in time on test ${v.at + 1}. Maybe there is an endless loop, or the solution is too slow for big inputs — look for a faster way (see the hints).</p>` : "") +
          (x && x.error ? errorBlock(x.error.text, x.error.line, code) : "") +
          (x ? `<div class="pv-sub-label">${v.kind === "tle" || v.kind === "runtime" ? "Last executed input" : "Failed test " + (v.at + 1)}</div>` + ioBlock(x, p) : "");
      }
    } else {
      // Run: every case with its own tab
      const list = r.results;
      const anyBad = v.kind !== "ok";
      const title = v.kind === "ok" ? "✅ All test cases passed" : v.kind === "tle" ? "⏱ Time Limit Exceeded" : v.kind === "runtime" ? "💥 Runtime Error" : v.kind === "badinput" ? "⚠️ Invalid test case" : "❌ Wrong Answer";
      const ms = list.reduce((s, x) => s + ((x && x.ms) || 0), 0);
      if (resSel >= r.total) resSel = 0;
      const x = list[resSel];
      html = head(title, v.kind === "ok" ? `Runtime: ${Math.round(ms)} ms · now press ☁️ Submit` : "", !anyBad) + `
        <div class="pv-cases">${Array.from({ length: r.total }, (_, i) => {
          const y = list[i];
          const st = !y ? (r.timeout === i ? "bad" : "skip") : y.ok ? "ok" : "bad";
          return `<button class="pv-case ${st}${i === resSel ? " active" : ""}" data-res="${i}">${st === "ok" ? "✓" : st === "bad" ? "✗" : "·"} Case ${i + 1}</button>`;
        }).join("")}</div>` +
        (x ? (x.error ? errorBlock(x.error.text, x.error.line, code) : "") + ioBlock(x, p)
          : r.timeout === resSel ? `<p class="pv-note">This case didn't finish in time — maybe an endless loop?</p>` : `<p class="pv-note">This case didn't run.</p>`);
    }
    tbody.innerHTML = html;
  }

  function verdictOf(r) {
    if (r.forbidden) return { kind: "forbid", msg: r.forbidden.msg };
    if (r.compile) return { kind: "compile" };
    if (r.missing) return { kind: "missing" };
    if (r.toplevel) return { kind: "toplevel" };
    if (r.fatal) return { kind: "fatal" };
    if (r.timeout === -1) return { kind: "tle", at: -1 }; // stuck while loading the code
    const firstBad = r.results.findIndex((x) => x && !x.ok);
    const t = "timeout" in r ? r.timeout : -1;
    if (t >= 0 && (firstBad < 0 || firstBad > t)) return { kind: "tle", at: t };
    if (firstBad >= 0) {
      const x = r.results[firstBad];
      return { kind: x.bad ? "badinput" : x.error ? "runtime" : "wrong", at: firstBad };
    }
    return { kind: "ok" };
  }

  function setBusy(on, which) {
    running = on;
    pageView.querySelectorAll('[data-pv="run"], [data-pv="submit"]').forEach((b) => {
      b.disabled = on;
      b.classList.toggle("busy", on && b.dataset.pv === which);
    });
  }

  async function run(submit) {
    if (!cur || running) return;
    const p = cur;
    const code = editor.value;
    saveCode();
    if (!tried[p.id]) { tried[p.id] = true; store.set("prob:tried", tried); }
    setBusy(true, submit ? "submit" : "run");
    ttab = "result";
    renderTabs();
    tbody.innerHTML = `<div class="pv-running">⏳ ${submit ? "Checking with all the tests" : "Running the test cases"}...</div>`;
    const caseList = submit
      ? [...p.examples.map((ex) => ({ args: ex.args })), ...p.tests.map((t) => (Array.isArray(t) ? { args: t } : t))]
      : cases.map((c) => ({ src: c.src.slice() }));
    const bad = forbidden(p, code);
    const r = bad ? { results: [], total: caseList.length, forbidden: bad } : await runTests(p, code, caseList, submit);
    if (cur !== p) return; // the user went to another problem meanwhile
    if (r.cancelled) { // stopped (the user left the page)
      setBusy(false);
      if (!lastRun) ttab = "cases";
      renderTests();
      return;
    }
    const v = verdictOf(r);
    if (v.kind === "compile") v.line = await syntaxLine(code);
    if (cur !== p) return;
    lastRun = { kind: submit ? "submit" : "run", r, verdict: v, code };
    resSel = submit ? 0 : Math.max(0, r.results.findIndex((x) => x && !x.ok));
    if (!submit && v.kind === "tle") resSel = Math.max(0, v.at);
    // a red line in the editor where the error happened
    const errLine = v.kind === "compile" ? v.line : v.kind === "toplevel" ? r.toplevel.line : (v.kind === "runtime" && r.results[v.at].error.line) || 0;
    if (errLine && editor.value === code) editor.markError(errLine);
    if (submit) afterSubmit(p, r, v, code);
    setBusy(false);
    renderResult();
  }

  function afterSubmit(p, r, v, code) {
    const passed = r.results.filter((x) => x && x.ok).length;
    const titles = { ok: "Accepted", wrong: "Wrong Answer", tle: "Time Limit Exceeded", runtime: "Runtime Error", toplevel: "Runtime Error",
      compile: "Compile Error", missing: "Function not found", forbid: "Not allowed", badinput: "Invalid test case", fatal: "Checker error" };
    const ms = Math.round(r.results.reduce((s, x) => s + ((x && x.ms) || 0), 0));
    const subs = store.get(subsKey(p), []);
    subs.unshift({ t: Date.now(), kind: v.kind, title: titles[v.kind], passed, total: r.total, ms, code });
    store.set(subsKey(p), subs.slice(0, 20));
    if (v.kind === "ok") {
      const first = !solved[p.id];
      lastRun.first = first;
      if (first) { solved[p.id] = Date.now(); store.set("prob:solved", solved); }
      document.dispatchEvent(new CustomEvent("jso:activity", { detail: { id: "pr:" + p.id, points: POINTS[p.level] } }));
      confetti();
      toast(first ? `🎉 Accepted! ${p.title} is solved.` : "🎉 Accepted again!");
      api.renderList();
      if (tab === "desc" || tab === "subs") renderPane();
    } else if (tab === "subs") renderPane();
  }

  // Replaces the whole code so that Ctrl + Z can undo it
  function replaceCode(text) {
    const ta = editor.ta;
    ta.focus();
    ta.select();
    if (!document.execCommand("insertText", false, text)) {
      editor.set(text);
      saveCode();
    }
    document.dispatchEvent(new Event("jso:ac-close"));
  }

  // ---------- Events of the problem page ----------
  pageView.addEventListener("click", (e) => {
    const b = e.target.closest("button, a[data-pv]");
    if (!b || !cur) return;
    if (b.dataset.tab) { tab = b.dataset.tab; renderPane(); return; }
    if (b.dataset.t) {
      if (b.dataset.t === "result" && !lastRun) { toast("Press ▶ Run first"); return; }
      ttab = b.dataset.t;
      renderTests();
      return;
    }
    if (b.dataset.case !== undefined) { caseSel = Number(b.dataset.case); renderTests(); return; }
    if (b.dataset.res !== undefined) { resSel = Number(b.dataset.res); renderResult(); return; }
    if (b.dataset.load !== undefined) {
      const s = store.get(subsKey(cur), [])[Number(b.dataset.load)];
      if (s && confirm("Put the code of this submission into the editor? (Ctrl + Z brings your code back)")) replaceCode(s.code);
      return;
    }
    const i = LIST.indexOf(cur);
    switch (b.dataset.pv) {
      case "list": go("problems"); break;
      case "prev": if (i > 0) go("problem/" + LIST[i - 1].id); break;
      case "next": if (i < LIST.length - 1) go("problem/" + LIST[i + 1].id); break;
      case "go-next": { const n = nextUnsolved(cur); if (n) go("problem/" + n.id); break; }
      case "run": run(false); break;
      case "submit": run(true); break;
      case "reset":
        if (editor.value !== cur.starter && confirm("Go back to the starter code? (Ctrl + Z brings your code back)")) replaceCode(cur.starter);
        break;
      case "hint": {
        const n = store.get("prob:hints:" + cur.id, 0);
        store.set("prob:hints:" + cur.id, Math.min(cur.hints.length, n + 1));
        renderPane();
        break;
      }
      case "tab-solution": e.preventDefault(); tab = "solution"; renderPane(); break;
      case "reveal": store.set("prob:sol:" + cur.id, true); renderPane(); break;
      case "copy-sol":
        try { navigator.clipboard.writeText(cur.solution.code); toast("📋 Copied"); } catch (err) { /* ignore */ }
        break;
      case "add-case":
        cases.push({ src: cases[caseSel].src.slice() });
        caseSel = cases.length - 1;
        renderTests();
        break;
      case "del-case":
        if (cases.length > 1) { cases.splice(caseSel, 1); caseSel = Math.max(0, caseSel - 1); renderTests(); }
        break;
      case "reset-cases": cases = exampleCases(cur); caseSel = 0; renderTests(); break;
      case "line": editor.selectLine(Number(b.dataset.line)); break;
      case "fix":
        if (lastRun && lastRun.fix && editor.value === lastRun.code) { replaceCode(lastRun.fix); toast("✨ Fixed — press ▶ Run again"); }
        else toast("The code has changed since the run — press ▶ Run again");
        break;
    }
  });
  // editing a test case
  tbody.addEventListener("input", (e) => {
    const t = e.target;
    if (!t.matches("textarea[data-k]")) return;
    cases[caseSel].src[Number(t.dataset.k)] = t.value;
    t.rows = fieldRows(t.value);
  });
  tbody.addEventListener("keydown", (e) => {
    if (e.target.matches("textarea[data-k]") && (e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      run(e.shiftKey);
    }
  });

  // =====================================================================
  //  Routes, the sidebar and the home page
  // =====================================================================
  api.addRoute(/^#\/problems(?:\/(easy|medium|hard))?\/?$/, (m) => {
    if (m[1]) filter.level = m[1];
    showView("problems");
    renderListPage();
    document.title = "Problems — JS Organish";
    api.renderList();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  api.addRoute(/^#\/problem\/([\w-]+)/, (m) => {
    const p = byId(m[1]);
    if (!p) { go("problems"); return; }
    showView("problem");
    if (cur !== p) openProblem(p);
    else document.title = `${p.title} — Problems — JS Organish`;
    api.renderList();
    window.scrollTo({ top: 0 });
    setTimeout(() => editor.refresh(), 30);
  });
  // leaving a problem: save the code and stop a running check
  window.addEventListener("hashchange", () => {
    if (!/^#\/problem\//.test(location.hash)) {
      if (cur) saveCode();
      if (running) { stopWorker(); setBusy(false); }
    }
  });

  api.onListRender(() => {
    const ul = document.querySelector("#practiceNav");
    if (!ul) return;
    const li = document.createElement("li");
    li.className = "project-item" + (state.view === "problems" || state.view === "problem" ? " active" : "");
    li.innerHTML = `<span class="num">🧠</span><span class="name">Problems</span><span class="side-meta">${solvedIn()}/${LIST.length}</span>`;
    li.addEventListener("click", () => go("problems"));
    ul.appendChild(li);
  });

  api.onHome(() => {
    const box = document.querySelector("#problemsHome");
    if (!box) return;
    box.innerHTML = LEVELS.map((lv) => {
      const d = solvedIn(lv), t = countIn(lv);
      const first = LIST.find((p) => p.level === lv && !isSolved(p));
      const sample = LIST.filter((p) => p.level === lv).slice(0, 3).map((p) => escHtml(p.title)).join(" · ");
      return `<button class="ph-card ${lv}" data-lv="${lv}">
        <span class="ph-top"><span class="pv-lv ${lv}">${LEVEL_NAME[lv]}</span><b>${d} / ${t}</b></span>
        <span class="ph-bar"><i style="width:${t ? (100 * d) / t : 0}%"></i></span>
        <span class="ph-sample">${sample}...</span>
        <span class="ph-go">${first ? (d ? "Continue →" : "Start →") : "✓ All solved"}</span>
      </button>`;
    }).join("");
    box.querySelectorAll("[data-lv]").forEach((b) => b.addEventListener("click", () => go("problems/" + b.dataset.lv)));
  });

  // for tests
  window.JSO_PROBLEMS = { list: LIST, runTests, verdictOf, show, same };
});
