// ⚡ JavaScript playground — one window where any JavaScript works.
//  • Plain JavaScript, async / await (also at the top level), fetch, timers, classes, Map / Set, generators...
//  • TypeScript (the types are removed) and React with JSX (React 18 from vendor/) — found by themselves.
//  • npm packages: import _ from "lodash" → loaded from esm.sh.
//  • The DOM: document.body, createElement... — the "Page" panel opens when the code puts something on the page.
//  • A console like the browser's: objects, arrays, Map, Set, classes, console.table / group / time / count / assert,
//    and a line at the bottom to type JavaScript into the running code (like the DevTools console).
//  • An endless loop is stopped after a few seconds instead of freezing the tab.
//  • Several files, 📚 examples, 🖥️ a separate window (index.html?win=js#/js).
(window.JSO_PLUGINS = window.JSO_PLUGINS || []).push(function (api) {
  "use strict";

  const { store, toast, go, showView, registerFrame, loadFrame, highlight, esc, state } = api;
  const $ = (s) => document.querySelector(s);
  const view = $("#jsView");
  if (!view || !api.codeEditor) return;
  const WIN = document.documentElement.classList.contains("js-win");
  const LOOP_MS = 2500; // a loop that runs longer than this without a break is stopped

  const STARTER = `// ⚡ JavaScript playground — any JavaScript works here.
// Ctrl + Enter (or ▶ Run) — run. 📚 Examples — ready code to try.
// The line at the bottom of the console runs JavaScript in your code: try user.name

const user = { name: "Ali", age: 20, skills: ["HTML", "CSS", "JavaScript"] };
console.log("Hello,", user.name + "!");
console.log(user);

const squares = [1, 2, 3, 4, 5].map((n) => n * n);
console.log(squares);
console.table([
  { name: "Ali", score: 90 },
  { name: "Malika", score: 95 }
]);
`;

  // =====================================================================
  //  Examples (📚)
  // =====================================================================
  const EXAMPLES = [
    { icon: "🧱", title: "Values and the console", info: "objects, arrays, Map, Set, console.table, group, time, count", code: `// Every kind of value is shown the way the browser console shows it
console.log("text", 42, true, null, undefined, 10n);
console.log({ name: "Ali", age: 20, address: { city: "Tashkent" } });
console.log([1, "two", [3, 4], { five: 5 }]);
console.log(new Map([["apple", 3], ["pear", 5]]));
console.log(new Set([1, 2, 2, 3]));
console.log(new Date(2024, 0, 15), /ab+c/gi, Symbol("id"));
console.log(function greet(name) { return "Hi " + name; });

console.table({ ali: { age: 20, city: "Tashkent" }, vali: { age: 25, city: "Bukhara" } });

console.group("A group");
console.log("inside the group");
console.warn("a warning");
console.groupEnd();

console.time("loop");
let sum = 0;
for (let i = 0; i < 1000000; i++) sum += i;
console.timeEnd("loop");

console.count("clicks");
console.count("clicks");
console.assert(1 + 1 === 3, "1 + 1 is not 3");
console.error("This is how an error looks");
` },
    { icon: "🧮", title: "Array methods", info: "map, filter, reduce, sort, find, some, flat", code: `const products = [
  { name: "Laptop", price: 900, category: "tech" },
  { name: "Phone", price: 500, category: "tech" },
  { name: "Book", price: 15, category: "books" },
  { name: "Pen", price: 2, category: "office" }
];

const names = products.map((p) => p.name);
const cheap = products.filter((p) => p.price < 100);
const total = products.reduce((sum, p) => sum + p.price, 0);
const sorted = [...products].sort((a, b) => a.price - b.price);
const phone = products.find((p) => p.name === "Phone");

console.log(names);
console.log(cheap);
console.log("Total:", total);
console.table(sorted);
console.log(phone);
console.log(products.some((p) => p.price > 800), products.every((p) => p.price > 1));
console.log([[1, 2], [3, [4, 5]]].flat(2));
console.log(Object.groupBy ? Object.groupBy(products, (p) => p.category) : "Object.groupBy is not in this browser yet");
` },
    { icon: "🏗️", title: "Classes", info: "class, extends, get, static, #private", code: `class Animal {
  #sound;                       // a private field
  static count = 0;

  constructor(name, sound) {
    this.name = name;
    this.#sound = sound;
    Animal.count++;
  }

  speak() {
    return \`\${this.name} says \${this.#sound}\`;
  }

  get description() {
    return "An animal called " + this.name;
  }
}

class Dog extends Animal {
  constructor(name) {
    super(name, "woof");
  }
  fetch() {
    return this.name + " brings the ball 🎾";
  }
}

const rex = new Dog("Rex");
console.log(rex);
console.log(rex.speak());
console.log(rex.fetch());
console.log(rex.description);
console.log(Animal.count, rex instanceof Animal);
console.log(Dog);
` },
    { icon: "⏳", title: "async / await and fetch", info: "top-level await, a real API, try / catch", code: `// await works right at the top level here
const res = await fetch("https://jsonplaceholder.typicode.com/users");
const users = await res.json();

console.log("Users:", users.length);
console.table(users.slice(0, 5).map((u) => ({ name: u.name, email: u.email, city: u.address.city })));

// a few requests at the same time
const [post, todo] = await Promise.all([
  fetch("https://jsonplaceholder.typicode.com/posts/1").then((r) => r.json()),
  fetch("https://jsonplaceholder.typicode.com/todos/1").then((r) => r.json())
]);
console.log(post.title);
console.log(todo);

// an error is caught with try / catch
try {
  const bad = await fetch("https://this-site-does-not-exist.example/");
} catch (e) {
  console.warn("Caught:", e.message);
}
` },
    { icon: "⏰", title: "Timers and promises", info: "setTimeout, setInterval, a sleep function", code: `const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

console.log("Start");
setTimeout(() => console.log("1 second later"), 1000);

let n = 0;
const id = setInterval(() => {
  n++;
  console.log("tick", n);
  if (n === 5) {
    clearInterval(id);
    console.log("The interval is stopped");
  }
}, 500);

await sleep(3000);
console.log("3 seconds passed (await sleep)");
` },
    { icon: "🖼️", title: "DOM: build a page", info: "createElement, events, styles — the Page panel opens", code: `// Everything you put into document.body appears in the "Page" panel
document.body.style.fontFamily = "system-ui, sans-serif";

const title = document.createElement("h1");
title.textContent = "Counter";

const count = document.createElement("p");
count.textContent = "0";
count.style.fontSize = "40px";

const button = document.createElement("button");
button.textContent = "Add 1";
button.style.cssText = "padding: 10px 18px; border: none; border-radius: 8px; background: #7c5cff; color: white; cursor: pointer";

let value = 0;
button.addEventListener("click", () => {
  value++;
  count.textContent = value;
  console.log("value:", value);
});

document.body.append(title, count, button);
console.log(document.querySelector("h1"));
` },
    { icon: "⚛️", title: "React (JSX)", info: "a component with useState — drawn by itself", code: `import { useState } from "react";

function App() {
  const [items, setItems] = useState(["Learn JavaScript"]);
  const [text, setText] = useState("");

  function add() {
    if (!text.trim()) return;
    setItems([...items, text]);
    setText("");
  }

  return (
    <div style={{ fontFamily: "system-ui", padding: 16 }}>
      <h2>My list ({items.length})</h2>
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="New item" />
      <button onClick={add}>Add</button>
      <ul>
        {items.map((item, i) => <li key={i}>{item}</li>)}
      </ul>
    </div>
  );
}
` },
    { icon: "🔷", title: "TypeScript", info: "types, interface, generics — the types are removed", code: `interface User {
  id: number;
  name: string;
  email?: string;
}

type Status = "active" | "blocked";

function greet(user: User, status: Status = "active"): string {
  return \`Hello, \${user.name} (\${status})\`;
}

function first<T>(items: T[]): T | undefined {
  return items[0];
}

const users: User[] = [
  { id: 1, name: "Ali" },
  { id: 2, name: "Malika", email: "malika@example.com" }
];

console.log(greet(users[0]));
console.log(first(users));
console.log(first<number>([10, 20, 30]));
` },
    { icon: "📦", title: "npm packages (import)", info: "lodash, dayjs — loaded from esm.sh", code: `// A package name in import is loaded from npm by itself (internet is needed)
import _ from "lodash";
import dayjs from "dayjs";

console.log(_.chunk([1, 2, 3, 4, 5, 6, 7], 3));
console.log(_.uniq([1, 1, 2, 3, 3, 3]));
console.log(_.groupBy(["one", "two", "three"], "length"));

console.log("Today:", dayjs().format("DD.MM.YYYY HH:mm"));
console.log("In 10 days:", dayjs().add(10, "day").format("dddd, D MMMM"));
` },
    { icon: "🔁", title: "Generators and iterators", info: "function*, yield, for...of, spread", code: `function* range(start, end, step = 1) {
  for (let i = start; i < end; i += step) yield i;
}

console.log([...range(0, 10, 2)]);

function* ids() {
  let id = 1;
  while (true) yield id++;   // endless, but yield pauses it
}
const next = ids();
console.log(next.next().value, next.next().value, next.next().value);

const word = "hello";
for (const ch of word) console.log(ch);

const obj = { a: 1, b: 2 };
for (const [key, value] of Object.entries(obj)) console.log(key, "=", value);
` },
    { icon: "🧯", title: "Errors", info: "throw, try / catch / finally, your own Error class", code: `class ValidationError extends Error {
  constructor(field, message) {
    super(message);
    this.name = "ValidationError";
    this.field = field;
  }
}

function checkAge(age) {
  if (typeof age !== "number") throw new ValidationError("age", "The age must be a number");
  if (age < 0) throw new RangeError("The age can't be negative");
  return true;
}

for (const value of [20, "20", -5]) {
  try {
    checkAge(value);
    console.log(value, "✓ ok");
  } catch (e) {
    console.warn(value, "→", e.name + ":", e.message);
  } finally {
    console.log("checked", value);
  }
}

// an error nobody catches is shown in red with its line
const user = null;
console.log(user.name);
` },
    { icon: "💾", title: "localStorage and JSON", info: "save data — it stays after a new run", code: `// The data stays after ▶ Run again (it is kept for this playground)
const visits = Number(localStorage.getItem("visits") || 0) + 1;
localStorage.setItem("visits", visits);
console.log("You ran this code", visits, "times");

const settings = { theme: "dark", fontSize: 16, langs: ["uz", "en"] };
localStorage.setItem("settings", JSON.stringify(settings));

const back = JSON.parse(localStorage.getItem("settings"));
console.log(back);
console.log(JSON.stringify(back, null, 2));
` },
    { icon: "🔤", title: "Strings and RegExp", info: "template strings, split, replace, match", code: `const text = "JavaScript is fun. JavaScript is everywhere!";

console.log(text.length, text.toUpperCase());
console.log(text.split(" "));
console.log(text.replaceAll("JavaScript", "JS"));
console.log(text.includes("fun"), text.indexOf("is"));
console.log(text.match(/Java\\w+/g));

const email = "ali@example.com";
console.log(/^[\\w.-]+@[\\w-]+\\.\\w+$/.test(email) ? "a valid email" : "not an email");

const name = "Malika", age = 21;
console.log(\`\${name} is \${age} years old. Next year: \${age + 1}\`);
console.log("5".padStart(3, "0"), "  trim me  ".trim(), "ha".repeat(3));
` },
    { icon: "♾️", title: "An endless loop is stopped", info: "forgot i++? The tab does not freeze", code: `// i++ is missing — the loop never ends.
// Here it is stopped after a few seconds and you see the line of the loop.
let i = 0;
while (i < 10) {
  console.log(i);
}
` }
  ];

  // =====================================================================
  //  Preparing the code: TypeScript, JSX, npm packages, endless loops
  // =====================================================================
  // the code without strings and comments — for the checks below
  const bare = (src) => src.replace(/\/\*[\s\S]*?(?:\*\/|$)|\/\/[^\n]*|`(?:\\[\s\S]|[^`\\])*`?|"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?/g,
    (m) => (m[0] === "/" ? " " : '""'));
  const TS_RE = new RegExp([
    String.raw`\b(?:interface|type)\s+[A-Z][\w$]*(?:\s*<[^>]*>)?\s*[={]`,
    String.raw`\benum\s+[A-Z][\w$]*\s*\{`,
    String.raw`\b(?:let|const|var)\s+[\w$]+\s*:\s*[\w$[\]<>|{}. ]+\s*[=;]`,
    String.raw`[(,]\s*[\w$]+\??\s*:\s*(?:string|number|boolean|any|unknown|void|never|object|[A-Z][\w$]*(?:<[^>]*>)?)(?:\[\])?\s*[,)=|]`,
    String.raw`\)\s*:\s*(?:string|number|boolean|void|any|unknown|never|Promise<[^>]*>|[A-Z][\w$]*(?:\[\])?)\s*(?:=>|\{)`,
    String.raw`[\w$)\]]\s+as\s+(?:const|string|number|boolean|any|unknown)\b`,
    String.raw`\b(?:public|private|protected|readonly)\s+[\w$]+\s*[:;=(?]`,
    String.raw`\b[\w$]+<(?:string|number|boolean|any|[A-Z][\w$]*)(?:\[\])?>\s*\(`
  ].join("|"));
  const JSX_RE = /<\/?[A-Za-z][\w.:-]*(?:\s[^<>]*)?\/?>|<>/;
  const NODE_ONLY = new Set(["fs", "path", "os", "http", "https", "child_process", "readline", "net", "cluster", "worker_threads", "zlib", "stream"]);

  // import x from "lodash" → from "https://esm.sh/lodash"
  function rewriteImports(js, notes) {
    const map = (all, head, q, spec) => {
      if (/^(?:https?:|data:|blob:)/.test(spec)) return all;
      if (/^[./]/.test(spec)) {
        notes.push(["error", `import "${spec}": there are no other files here — write everything in this one file (npm packages work: import _ from "lodash").`]);
        return all;
      }
      const name = spec.replace(/^node:/, "").split("/")[0];
      if (spec.startsWith("node:") || NODE_ONLY.has(name)) {
        notes.push(["warn", `"${spec}" is a Node.js module — it works only in Node.js, not in the browser.`]);
        return all;
      }
      return head + q + "https://esm.sh/" + spec + q;
    };
    return js
      .replace(/^(\s*(?:import|export)\b[^;'"]*?\bfrom\s*)(["'])([^"'\n]+)\2/gm, map)
      .replace(/^(\s*import\s*)(["'])([^"'\n]+)\2/gm, map)
      .replace(/(\bimport\s*\(\s*)(["'])([^"'\n]+)\2/g, map);
  }

  // ---------- a small tokenizer (strings, templates, comments and regular expressions are skipped) ----------
  const REGEX_AFTER = new Set(["return", "typeof", "instanceof", "in", "of", "new", "delete", "void", "throw", "case", "do", "else", "yield", "await"]);
  function skipString(src, i) {
    const q = src[i++];
    while (i < src.length && src[i] !== q && src[i] !== "\n") i += src[i] === "\\" ? 2 : 1;
    return i + 1;
  }
  function skipTemplate(src, i) {
    i++;
    while (i < src.length) {
      const ch = src[i];
      if (ch === "\\") i += 2;
      else if (ch === "`") return i + 1;
      else if (ch === "$" && src[i + 1] === "{") i = skipBraces(src, i + 2);
      else i++;
    }
    return i;
  }
  function skipBraces(src, i) {
    let depth = 1;
    while (i < src.length) {
      const ch = src[i];
      if (ch === '"' || ch === "'") { i = skipString(src, i); continue; }
      if (ch === "`") { i = skipTemplate(src, i); continue; }
      if (ch === "/" && src[i + 1] === "/") { const e = src.indexOf("\n", i); i = e < 0 ? src.length : e; continue; }
      if (ch === "/" && src[i + 1] === "*") { const e = src.indexOf("*/", i + 2); i = e < 0 ? src.length : e + 2; continue; }
      if (ch === "{") depth++;
      else if (ch === "}" && !--depth) return i + 1;
      i++;
    }
    return i;
  }
  function tokenize(src) {
    const toks = [], n = src.length;
    let i = 0;
    const regexOK = () => {
      const p = toks[toks.length - 1];
      if (!p) return true;
      if (p.t === "p") return p.v !== ")" && p.v !== "]";
      return p.t === "w" && REGEX_AFTER.has(p.v);
    };
    while (i < n) {
      const c = src[i];
      if (/\s/.test(c)) { i++; continue; }
      if (c === "/" && src[i + 1] === "/") { const e = src.indexOf("\n", i); i = e < 0 ? n : e; continue; }
      if (c === "/" && src[i + 1] === "*") { const e = src.indexOf("*/", i + 2); i = e < 0 ? n : e + 2; continue; }
      const s = i;
      if (c === '"' || c === "'") { i = skipString(src, i); toks.push({ t: "s", s, e: i }); continue; }
      if (c === "`") { i = skipTemplate(src, i); toks.push({ t: "s", s, e: i }); continue; }
      if (c === "/" && regexOK()) {
        i++;
        let cls = false;
        while (i < n && src[i] !== "\n") {
          const ch = src[i];
          if (ch === "\\") { i += 2; continue; }
          if (ch === "[") cls = true;
          else if (ch === "]") cls = false;
          else if (ch === "/" && !cls) break;
          i++;
        }
        i++;
        while (i < n && /[a-z]/i.test(src[i])) i++;
        toks.push({ t: "r", s, e: i });
        continue;
      }
      if (/[A-Za-z_$\u0080-￿]/.test(c)) {
        while (i < n && /[\w$\u0080-￿]/.test(src[i])) i++;
        toks.push({ t: "w", v: src.slice(s, i), s, e: i });
        continue;
      }
      if (/\d/.test(c) || (c === "." && /\d/.test(src[i + 1]))) {
        while (i < n && /[\w.]/.test(src[i])) i++;
        toks.push({ t: "n", s, e: i });
        continue;
      }
      toks.push({ t: "p", v: c, s, e: i + 1 });
      i++;
    }
    return toks;
  }

  // while (x) → while (__lp(3)&&(x)), for (a; b; c) → for (a; __lp(3)&&(b); c). __lp stops a loop that
  // runs too long. The number of lines does not change, so the line numbers of errors stay right.
  function guardLoops(src) {
    let toks;
    try { toks = tokenize(src); } catch (e) { return src; }
    const lineStarts = [0];
    for (let i = 0; i < src.length; i++) if (src[i] === "\n") lineStarts.push(i + 1);
    const lineAt = (pos) => {
      let lo = 0, hi = lineStarts.length - 1;
      while (lo < hi) { const mid = (lo + hi + 1) >> 1; if (lineStarts[mid] <= pos) lo = mid; else hi = mid - 1; }
      return lo + 1;
    };
    const edits = [];
    for (let k = 0; k < toks.length; k++) {
      const tk = toks[k];
      if (tk.t !== "w" || (tk.v !== "for" && tk.v !== "while")) continue;
      const prev = toks[k - 1];
      if (prev && prev.t === "p" && prev.v === ".") continue;
      const open = toks[k + 1];
      if (!open || open.t !== "p" || open.v !== "(") continue; // also skips "for await"
      let depth = 0, inner = 0, close = -1;
      const semis = [];
      for (let m = k + 1; m < toks.length; m++) {
        const x = toks[m];
        if (x.t !== "p") continue;
        if (x.v === "(") depth++;
        else if (x.v === ")") { if (!--depth) { close = m; break; } }
        else if (x.v === "{" || x.v === "[") inner++;
        else if (x.v === "}" || x.v === "]") inner--;
        else if (x.v === ";" && depth === 1 && inner === 0) semis.push(m);
      }
      if (close < 0) continue;
      const g = "__lp(" + lineAt(tk.s) + ")";
      if (tk.v === "while") edits.push([open.e, g + "&&("], [toks[close].s, ")"]);
      else if (semis.length === 2) { // for (...; ...; ...) — not for...of / for...in
        const a = toks[semis[0]].e, b = toks[semis[1]].s;
        if (src.slice(a, b).trim()) edits.push([a, g + "&&("], [b, ")"]);
        else edits.push([a, g]);
      }
    }
    edits.sort((x, y) => y[0] - x[0]);
    let out = src;
    for (const [pos, text] of edits) out = out.slice(0, pos) + text + out.slice(pos);
    return out;
  }

  // → { js, info: { ts, jsx, react, module }, notes: [[level, text]], error, line }
  async function prepare(code) {
    const info = { ts: false, jsx: false, react: false, module: false };
    const notes = [];
    const b = bare(code);
    info.ts = TS_RE.test(b);
    info.jsx = JSX_RE.test(b);
    let js = code;
    if (info.ts || info.jsx) {
      try { await api.loadReactKit(); } catch (e) { return { info, notes, error: e.message }; }
      try {
        js = info.jsx ? api.compileReact(code, info.ts)
          : window.Sucrase.transform(code, { transforms: ["typescript"], disableESTransforms: true }).code;
      } catch (e) {
        return { info, notes, error: api.compileMessage(e), line: e.loc ? e.loc.line : 0 };
      }
      if (info.jsx && !/React\.createElement|React\.Fragment/.test(js)) info.jsx = false; // it was not JSX after all
    }
    info.react = info.jsx || (/\bReact(?:DOM)?\./.test(b) && !/from\s*["']react/.test(code));
    if (info.react) {
      try { await api.loadReactKit(); } catch (e) { return { info, notes, error: e.message }; }
    }
    if (/\brequire\s*\(/.test(b)) notes.push(["warn", 'require() is from Node.js. In the browser write: import name from "package" — npm packages are loaded by themselves.']);
    js = rewriteImports(js, notes);
    const fatal = notes.find((n) => n[0] === "error"); // import "./file.js" can't work — don't run
    if (fatal) return { info, notes: notes.filter((n) => n !== fatal), error: fatal[1] };
    const jb = bare(js);
    info.module = /^\s*(?:import\s*[\w$*{]|import\s*""|export\b)/m.test(jb) || /\bimport\.meta\b/.test(jb);
    // await at the top level works only in a module (new Function only reads the code, it does not run it)
    if (!info.module && /\bawait\b/.test(jb)) {
      try { new Function(js); } catch (e) { info.module = true; }
    }
    // React: draw the component by itself, if the code does not call createRoot
    if (info.react && !/createRoot|ReactDOM\.render/.test(b)) {
      const name = api.pickComponent(code);
      js += `\n;window.__jsoRender(function () { try { return ${name}; } catch (e) { return null; } });`;
    }
    return { js: guardLoops(js), info, notes };
  }

  // =====================================================================
  //  What runs inside the result frame (serialized with toString — no outside variables here)
  // =====================================================================
  function bridge(cfg) {
    var post = function (m) { m.__jso = true; try { parent.postMessage(m, "*"); } catch (e) { /* ignore */ } };
    var logged = 0;

    // ---------- a value → text, like the browser console ----------
    var ID = /^[A-Za-z_$][\w$]*$/;
    var q = function (s) { return JSON.stringify(s); };
    var keyName = function (k) { return typeof k === "symbol" ? "[" + k.toString() + "]" : ID.test(k) ? k : q(k); };
    var ctorName = function (v) { try { var c = v.constructor; return c && c.name ? c.name : "Object"; } catch (e) { return "Object"; } };
    function fnText(f) {
      var src = "";
      try { src = Function.prototype.toString.call(f); } catch (e) { /* ignore */ }
      if (/^class\b/.test(src)) {
        var p = Object.getPrototypeOf(f);
        return "class " + (f.name || "(anonymous)") + (p && p.name ? " extends " + p.name : "");
      }
      var m = /^\s*(async\s+)?([\w$]+)\s*=>/.exec(src) || /\(([^)]*)\)/.exec(src);
      var params = m ? (m[2] !== undefined ? m[2] : m[1]) : "";
      return "ƒ " + (/^\s*async\b/.test(src) ? "async " : "") + (f.name || "anonymous") + "(" + (params || "").replace(/\s+/g, " ").trim() + ")";
    }
    function nodeText(n) {
      if (n.nodeType === 3) return "#text " + q(n.textContent);
      if (n.nodeType === 9) return "#document";
      if (n.nodeType !== 1) return n.nodeName;
      var html = n.outerHTML;
      if (html.length <= 120) return html;
      var open = html.slice(0, html.indexOf(">") + 1);
      return (open.length > 100 ? open.slice(0, 100) + "…>" : open) + "…</" + n.tagName.toLowerCase() + ">";
    }
    function wrap(open, items, close) {
      if (!items.length) return open + close;
      var pad = open === "[" ? "" : " ";
      var one = open + pad + items.join(", ") + pad + close;
      if (one.length <= 72 && one.indexOf("\n") < 0) return one;
      return open + "\n" + items.map(function (s) { return "  " + s.replace(/\n/g, "\n  "); }).join(",\n") + "\n" + close;
    }
    function inspect(v, depth, seen) {
      var t = typeof v;
      if (v === null) return "null";
      if (t === "undefined") return "undefined";
      if (t === "string") return q(v);
      if (t === "number") return Object.is(v, -0) ? "-0" : String(v);
      if (t === "bigint") return String(v) + "n";
      if (t === "boolean") return String(v);
      if (t === "symbol") return v.toString();
      if (t === "function") return fnText(v);
      if (seen.indexOf(v) >= 0) return "[Circular]";
      try {
        if (v instanceof Error) return (v.name || "Error") + ": " + v.message;
        if (v instanceof Date) return isNaN(v) ? "Invalid Date" : String(v).replace(/ \([^)]*\)$/, "");
        if (v instanceof RegExp) return String(v);
        if (v instanceof Promise) return "Promise {…}";
        if (v === window) return "Window";
        if (typeof Node !== "undefined" && v instanceof Node) return nodeText(v);
        if (typeof Event !== "undefined" && v instanceof Event) {
          return ctorName(v) + " { type: " + q(v.type) + ", target: " + (v.target && v.target.nodeType ? nodeText(v.target) : String(v.target)) + " }";
        }
        if (v instanceof WeakMap || v instanceof WeakSet) return ctorName(v) + " {…}";
        var list = Array.isArray(v) || (ArrayBuffer.isView(v) && !(v instanceof DataView)) ||
          (typeof NodeList !== "undefined" && (v instanceof NodeList || v instanceof HTMLCollection));
        if (depth > 3) return list ? "[…]" : "{…}";
        seen.push(v);
        var out, items = [], i, n;
        if (list) {
          n = Math.min(v.length, 100);
          for (i = 0; i < n; i++) items.push(i in v ? inspect(v[i], depth + 1, seen) : "empty");
          if (v.length > 100) items.push("… " + (v.length - 100) + " more");
          out = (Array.isArray(v) ? (v.length > 6 ? "(" + v.length + ") " : "") : ctorName(v) + "(" + v.length + ") ") + wrap("[", items, "]");
        } else if (v instanceof Map) {
          v.forEach(function (val, key) { if (items.length < 100) items.push(inspect(key, depth + 1, seen) + " => " + inspect(val, depth + 1, seen)); });
          out = "Map(" + v.size + ") " + wrap("{", items, "}");
        } else if (v instanceof Set) {
          v.forEach(function (val) { if (items.length < 100) items.push(inspect(val, depth + 1, seen)); });
          out = "Set(" + v.size + ") " + wrap("{", items, "}");
        } else {
          var proto = Object.getPrototypeOf(v);
          var name = proto === null ? "[Object: null prototype]" : proto === Object.prototype ? "" : ctorName(v);
          var keys = Object.keys(v).concat(Object.getOwnPropertySymbols(v).filter(function (s) { return Object.prototype.propertyIsEnumerable.call(v, s); }));
          keys.slice(0, 100).forEach(function (k) {
            var d = Object.getOwnPropertyDescriptor(v, k);
            var val = d && (d.get || d.set) ? (d.get && d.set ? "[Getter/Setter]" : d.get ? "[Getter]" : "[Setter]") : inspect(v[k], depth + 1, seen);
            items.push(keyName(k) + ": " + val);
          });
          if (keys.length > 100) items.push("… " + (keys.length - 100) + " more");
          out = (name ? name + " " : "") + wrap("{", items, "}");
        }
        seen.pop();
        return out;
      } catch (e) {
        seen.length = 0;
        return Object.prototype.toString.call(v);
      }
    }
    function parts(args) {
      args = Array.prototype.slice.call(args);
      if (typeof args[0] === "string" && args.length > 1 && /%[sdifoOjc]/.test(args[0])) {
        var rest = args.slice(1);
        var first = args[0].replace(/%([sdifoOjc%])/g, function (m, f) {
          if (f === "%") return "%";
          if (!rest.length) return m;
          var a = rest.shift();
          if (f === "c") return "";
          if (f === "s") return typeof a === "string" ? a : inspect(a, 1, []);
          if (f === "d" || f === "i") return String(parseInt(a, 10));
          if (f === "f") return String(parseFloat(a));
          return inspect(a, 0, []);
        });
        args = [first].concat(rest);
      }
      var out = [];
      args.forEach(function (a) {
        out.push(typeof a === "string" ? { k: "s", t: a } : { k: "v", t: inspect(a, 0, []) });
        if (a instanceof Promise) out.push({ k: "n", t: "← a Promise: use await (or .then) to get its value" });
      });
      return out;
    }
    var off = function () { return window.__off || 0; };
    function lineOf(err) {
      if (err && err.__jsoLine) return err.__jsoLine;
      var m = err && err.stack && /about:srcdoc:(\d+):\d+/.exec(err.stack);
      var ln = m ? Number(m[1]) - off() : 0;
      return ln > 0 ? ln : 0;
    }

    // ---------- the console ----------
    var con = window.console;
    // more than 5000 messages (for example console.log in an endless loop) would slow the page down
    var LIMIT = 5000;
    var send = function (level, args, line) {
      logged++;
      if (logged > LIMIT && level !== "error") {
        if (logged === LIMIT + 1) post({ type: "log", level: "warn", parts: [{ k: "s", t: "More than " + LIMIT + " messages — the rest are not shown" }], line: 0 });
        return;
      }
      post({ type: "log", level: level, parts: parts(args), line: line || 0 });
    };
    ["log", "info", "warn", "error", "debug"].forEach(function (k) {
      con[k] = function () { send(k === "debug" ? "log" : k, arguments); };
    });
    con.dir = function (o) { send("log", [o]); };
    con.trace = function () { send("log", ["console.trace"].concat(Array.prototype.slice.call(arguments))); };
    var cell = function (v) { return typeof v === "string" ? v : inspect(v, 2, []); };
    con.table = function (data, cols) {
      if (data === null || typeof data !== "object") { send("log", arguments); return; }
      var entries = data instanceof Map ? Array.from(data.entries())
        : data instanceof Set ? Array.from(data).map(function (v, i) { return [i, v]; })
        : Object.keys(data).map(function (k) { return [k, data[k]]; });
      var keys = [], hasValue = false, rows = [];
      entries.slice(0, 300).forEach(function (e) {
        var row = { i: typeof e[0] === "string" ? e[0] : inspect(e[0], 1, []), cells: {} }, v = e[1];
        if (v !== null && typeof v === "object" && !(v instanceof Date)) {
          Object.keys(v).forEach(function (k) { if (keys.indexOf(k) < 0) keys.push(k); row.cells[k] = cell(v[k]); });
        } else { hasValue = true; row.value = cell(v); }
        rows.push(row);
      });
      if (cols) keys = [].concat(cols).map(String);
      var head = ["(index)"].concat(keys, hasValue ? ["Value"] : []);
      post({ type: "table", head: head, rows: rows.map(function (r) {
        return [r.i].concat(keys.map(function (k) { return Object.prototype.hasOwnProperty.call(r.cells, k) ? r.cells[k] : ""; }),
          hasValue ? [r.value === undefined ? "" : r.value] : []);
      }) });
      logged++;
    };
    var groups = 0;
    con.group = con.groupCollapsed = function () {
      post({ type: "group", parts: arguments.length ? parts(arguments) : [{ k: "s", t: "console.group" }] });
      groups++;
      logged++;
    };
    con.groupEnd = function () { if (groups) { groups--; post({ type: "groupEnd" }); } };
    var timers = {}, counts = {};
    var label = function (l) { return l === undefined ? "default" : String(l); };
    con.time = function (l) { timers[label(l)] = performance.now(); };
    var timeShow = function (l, end) {
      l = label(l);
      if (!(l in timers)) { send("warn", ['Timer "' + l + '" does not exist — call console.time("' + l + '") first']); return; }
      send("log", [l + ": " + (performance.now() - timers[l]).toFixed(2) + " ms"]);
      if (end) delete timers[l];
    };
    con.timeEnd = function (l) { timeShow(l, true); };
    con.timeLog = function (l) { timeShow(l, false); };
    con.count = function (l) { l = label(l); counts[l] = (counts[l] || 0) + 1; send("log", [l + ": " + counts[l]]); };
    con.countReset = function (l) { counts[label(l)] = 0; };
    con.assert = function (ok) {
      if (ok) return;
      var rest = Array.prototype.slice.call(arguments, 1);
      send("error", ["Assertion failed" + (rest.length ? ":" : "")].concat(rest));
    };
    con.clear = function () { post({ type: "clear" }); };

    // ---------- errors ----------
    window.addEventListener("error", function (e) {
      var err = e.error;
      var line = err && err.__jsoLine ? err.__jsoLine : e.lineno ? e.lineno - off() : lineOf(err);
      send("error", [e.message || String(err)], line > 0 ? line : 0);
    });
    window.addEventListener("unhandledrejection", function (e) {
      var r = e.reason;
      send("error", ["Uncaught (in promise) " + (r instanceof Error ? (r.name || "Error") + ": " + r.message : inspect(r, 0, []))], lineOf(r));
    });
    window.__jsoLoadFail = function () {
      send("error", ["A package could not be loaded — check its name in import and your internet connection (npm packages come from esm.sh)"]);
    };

    // ---------- an endless loop is stopped ----------
    var lpN = 0, lpT = 0;
    window.__lp = function (line) {
      if (++lpN % 2000 === 0) {
        var now = Date.now();
        if (!lpT) { lpT = now; setTimeout(function () { lpT = 0; }, 0); }
        else if (now - lpT > cfg.loopMs) {
          lpT = 0;
          var err = new RangeError("Infinite loop? The loop on line " + line + " ran for more than " + cfg.loopMs / 1000 + " seconds, so it was stopped");
          err.__jsoLine = line;
          throw err;
        }
      }
      return true;
    };

    // ---------- localStorage (kept by the parent page) ----------
    function memStorage(data, sync) {
      var api = {
        getItem: function (k) { return Object.prototype.hasOwnProperty.call(data, k) ? data[k] : null; },
        setItem: function (k, v) { data[String(k)] = String(v); sync(data); },
        removeItem: function (k) { delete data[k]; sync(data); },
        clear: function () { Object.keys(data).forEach(function (k) { delete data[k]; }); sync(data); },
        key: function (i) { return Object.keys(data)[i] || null; }
      };
      return new Proxy(api, {
        get: function (t, k) {
          if (k === "length") return Object.keys(data).length;
          if (typeof k === "symbol" || Object.prototype.hasOwnProperty.call(api, k)) return t[k];
          return Object.prototype.hasOwnProperty.call(data, k) ? data[k] : undefined;
        },
        set: function (t, k, v) { data[String(k)] = String(v); sync(data); return true; },
        deleteProperty: function (t, k) { delete data[k]; sync(data); return true; },
        ownKeys: function () { return Object.keys(data); },
        getOwnPropertyDescriptor: function (t, k) {
          return Object.prototype.hasOwnProperty.call(data, k) ? { value: data[k], enumerable: true, configurable: true, writable: true } : undefined;
        }
      });
    }
    try {
      Object.defineProperty(window, "localStorage", { value: memStorage(cfg.storage || {}, function (d) { post({ type: "storage", data: d }); }), configurable: true });
      Object.defineProperty(window, "sessionStorage", { value: memStorage({}, function () {}), configurable: true });
    } catch (e) { /* ignore */ }

    // ---------- React: draw the component if the code did not do it ----------
    window.__jsoRender = function (get) {
      if (window.__rendered || typeof ReactDOM === "undefined") return;
      var C = get();
      if (typeof C !== "function") return;
      var root = document.getElementById("root");
      if (!root) { root = document.createElement("div"); root.id = "root"; document.body.appendChild(root); }
      ReactDOM.createRoot(root).render(React.createElement(C));
    };

    // ---------- is there something on the page? ----------
    var hasPage = function () {
      for (var n = document.body && document.body.firstChild; n; n = n.nextSibling) {
        if (n.nodeType === 1 && !/^(SCRIPT|STYLE|TEMPLATE)$/.test(n.tagName)) return true;
        if (n.nodeType === 3 && n.textContent.trim()) return true;
      }
      return false;
    };
    var pageSent = false;
    var checkPage = function () { if (!pageSent && hasPage()) { pageSent = true; post({ type: "page" }); } };
    document.addEventListener("DOMContentLoaded", function () {
      checkPage();
      new MutationObserver(checkPage).observe(document.body, { childList: true, subtree: true, characterData: true });
    });
    window.__jsoDone = function () { checkPage(); post({ type: "done", logged: logged, page: hasPage() }); };

    // ---------- the console line: run JavaScript inside the running code ----------
    window.addEventListener("message", function (e) {
      var d = e.data;
      if (e.source !== parent || !d || d.__pg !== "eval") return;
      var ok = function (v) { post({ type: "result", parts: [{ k: "v", t: inspect(v, 0, []) }] }); };
      var bad = function (err) { post({ type: "result", error: err instanceof Error ? (err.name || "Error") + ": " + err.message : "Uncaught " + inspect(err, 0, []) }); };
      try {
        var r = (0, eval)(d.code);
        if (d.wait && r instanceof Promise) r.then(ok, bad); else ok(r);
      } catch (err) { bad(err); }
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") post({ type: "esc" }); });
  }

  function buildDoc(p, storage) {
    const cfg = JSON.stringify({ loopMs: LOOP_MS, storage }).replace(/</g, "\\u003c");
    const user = p.js.replace(/<\/script/gi, "<\\/script");
    const type = p.info.module ? ' type="module" onerror="__jsoLoadFail()"' : "";
    const pre = `<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>body { font-family: system-ui, -apple-system, "Segoe UI", sans-serif; line-height: 1.5; margin: 16px; color: #1f2330; background: #fff; }</style>
<script>(${bridge.toString()})(${cfg});<\/script>
${p.info.react ? api.reactScripts() : ""}
</head><body>
<script>window.__off = 0;<\/script>
<script${type}>
`;
    const off = pre.split("\n").length - 1; // the user's line 1 is the next line of the document
    return pre.replace("window.__off = 0;", "window.__off = " + off + ";") + user +
      `\n<\/script>\n<script${p.info.module ? ' type="module"' : ""}>window.__jsoDone();<\/script>\n</body></html>`;
  }

  // =====================================================================
  //  Files (saved)
  // =====================================================================
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const blank = (title, code) => ({ id: uid(), title, code: code || "", updated: Date.now() });
  let files = store.get("pg:files", null);
  if (!Array.isArray(files) || !files.length) files = [blank("Playground", STARTER)];
  let curId = store.get("pg:current", files[0].id);
  if (!files.some((f) => f.id === curId)) curId = files[0].id;
  const file = () => files.find((f) => f.id === curId) || files[0];
  let saveTimer = null, savedEl = null;
  function saveFiles() {
    clearTimeout(saveTimer);
    saveTimer = null;
    store.set("pg:files", files);
    store.set("pg:current", curId);
    if (savedEl) savedEl.textContent = "✓ saved";
  }

  // =====================================================================
  //  The page
  // =====================================================================
  view.innerHTML = `
    <div class="we-bar">
      <button class="df-btn" data-p="back" title="${WIN ? "Close this window" : "Back"}">${WIN ? "✕" : "←"}</button>
      <span class="we-logo" aria-hidden="true">⚡</span>
      <select class="we-pages" id="pgFiles" title="Your files" aria-label="Your files"></select>
      <button class="df-btn" data-p="rename" title="Rename this file">✏️</button>
      <button class="df-btn" data-p="new" title="New file">➕ <span>New</span></button>
      <button class="df-btn" data-p="delete" title="Delete this file">🗑</button>
      <span class="df-saved" id="pgSaved">✓ saved</span>
      <span class="df-space"></span>
      <button class="df-btn" data-p="examples" title="Ready code to try: classes, async / await, DOM, React, TypeScript, npm..." aria-expanded="false">📚 <span>Examples</span></button>
      <button class="df-btn" data-p="smaller" title="Smaller font">A−</button>
      <button class="df-btn" data-p="bigger" title="Bigger font">A+</button>
      <button class="df-btn" data-p="download" title="Download the code as a file">⬇ <span>Download</span></button>
      <button class="df-btn we-sep pg-sep" data-p="window" title="Open the playground in a separate window — for a second screen or the other half of the screen">🖥️ <span>Separate window</span></button>
      <button class="df-btn" data-p="stop" title="Stop timers, requests and the page">⏹ <span>Stop</span></button>
      <button class="df-btn df-run" data-p="run" title="Ctrl + Enter">▶ <span>Run</span></button>
      <div class="pg-ex hidden" id="pgEx" role="menu"></div>
    </div>
    <div class="we-main" id="pgMain">
      <section class="we-code"><div class="we-eds" id="pgEd"></div></section>
      <div class="we-split" id="pgSplit" title="Drag to change the size"></div>
      <section class="we-out pg-out">
        <div class="pg-page hidden" id="pgPage">
          <div class="we-out-head"><span class="dots"><i></i><i></i><i></i></span><span>Page</span><span class="df-space"></span>
            <button class="df-btn" data-p="hide-page" title="Hide the page">✕</button></div>
          <iframe id="pgFrame" title="Page" sandbox="allow-scripts allow-modals allow-forms allow-popups"></iframe>
        </div>
        <div class="we-con-head"><span>Console</span><b class="we-errs hidden" id="pgErrs"></b><b class="pg-warns hidden" id="pgWarns"></b>
          <span class="pg-state" id="pgState"></span><span class="df-space"></span>
          <button class="df-btn" data-p="show-page" title="Show the page (DOM)">🖼 <span>Page</span></button>
          <button class="df-btn" data-p="clear" title="Clear the console">Clear</button></div>
        <div class="console-body pg-console" id="pgConsole"></div>
        <form class="pg-repl" id="pgRepl" autocomplete="off">
          <span aria-hidden="true">›</span>
          <input id="pgInput" spellcheck="false" autocapitalize="off" aria-label="Run JavaScript in the running code"
            placeholder="Type JavaScript and press Enter — e.g. 2 + 2 or the name of a variable">
        </form>
      </section>
    </div>
    <div class="we-status">
      <span id="pgPos">Ln 1, Col 1</span><span id="pgMode">JavaScript</span><span class="we-hide-sm">Spaces: 2</span>
      <span class="wr-space"></span>
      <span class="we-hide-sm">⚡ Any JavaScript works: TypeScript, React (JSX), import from npm, await · Ctrl + Enter — run</span>
    </div>`;

  const mainEl = $("#pgMain"), splitEl = $("#pgSplit"), con = $("#pgConsole"), errsEl = $("#pgErrs"), warnsEl = $("#pgWarns");
  const filesEl = $("#pgFiles"), posEl = $("#pgPos"), modeEl = $("#pgMode"), stateEl = $("#pgState");
  const pageEl = $("#pgPage"), exEl = $("#pgEx"), inputEl = $("#pgInput");
  savedEl = $("#pgSaved");
  let frame = $("#pgFrame");

  let size = store.get("pg:size", 15);
  let split = store.get("pg:split", 55);
  let ticket = 0, running = false, module = false, pending = [];
  let errs = 0, warns = 0, group = 0, last = null, pageOn = false, pageHidden = false;
  let history = store.get("pg:history", []), hIndex = -1;

  const ed = api.codeEditor({
    id: "pgText",
    placeholder: "Write any JavaScript: functions, classes, async / await, fetch, DOM, React (JSX), TypeScript, import from npm...\nCtrl + Enter — run.",
    lang: "js",
    onInput: (value) => {
      const f = file();
      f.code = value;
      f.updated = Date.now();
      savedEl.textContent = "";
      clearTimeout(saveTimer);
      saveTimer = setTimeout(saveFiles, 300);
    },
    onRun: () => run(),
    onCaret: (c) => { posEl.textContent = `Ln ${c.row + 1}, Col ${c.col}`; }
  });
  $("#pgEd").appendChild(ed.el);

  function loadFile() {
    ed.set(file().code || "");
    filesEl.innerHTML = files.map((x) => `<option value="${esc(x.id)}">${esc(x.title)}</option>`).join("");
    filesEl.value = curId;
    showMode(null);
  }
  const applySize = () => { ed.setSize(size); store.set("pg:size", size); };
  const applySplit = () => mainEl.style.setProperty("--we-split", split + "%");

  // ---------- the console ----------
  const ICON = { log: "›", info: "ℹ️", warn: "⚠️", error: "❌", input: "›", result: "←", note: "💡" };
  const PG_TIPS = [
    [/require is not defined/, 'require() is from Node.js. In the browser write: import name from "package" (for example import _ from "lodash").'],
    [/process is not defined|__dirname is not defined|Buffer is not defined/, "This exists only in Node.js — not in the browser."],
    [/Failed to fetch|NetworkError|Load failed/, "The request did not go through: check the address and the internet. Some sites do not allow requests from other sites (CORS) — try another API, for example jsonplaceholder.typicode.com."],
    [/Infinite loop\?/, "Check the loop condition: it must become false at some point (for example, i++ is missing)."],
    [/is not valid JSON|JSON\.parse|Unexpected token .* in JSON/, "JSON.parse got text that is not JSON — print the text with console.log first."],
    [/A package could not be loaded/, 'Check the name on npmjs.com. Example: import dayjs from "dayjs"'],
    [/Cannot use import statement|import declarations may only appear/, "import must be at the top level of the code, not inside a function or a block."]
  ];
  const tipOf = (text) => {
    for (const [re, tip] of PG_TIPS) if (re.test(text)) return tip;
    return api.errorTip ? api.errorTip(text) : "";
  };
  const partsHtml = (parts) => parts.map((p) =>
    p.k === "s" ? `<span class="pg-s">${esc(p.t)}</span>` : p.k === "n" ? `<span class="pg-note">${esc(p.t)}</span>` : `<span class="pg-v">${highlight(p.t)}</span>`
  ).join(" ");
  const nearBottom = () => con.scrollHeight - con.scrollTop - con.clientHeight < 40;
  function append(div) {
    const stick = nearBottom();
    con.querySelectorAll(":scope > .empty").forEach((n) => n.remove());
    div.style.setProperty("--g", group);
    con.appendChild(div);
    while (con.children.length > 1000) con.firstChild.remove();
    if (stick) con.scrollTop = con.scrollHeight;
  }
  function showCounts() {
    errsEl.textContent = errs;
    errsEl.classList.toggle("hidden", !errs);
    warnsEl.textContent = warns;
    warnsEl.classList.toggle("hidden", !warns);
  }
  function row(level, parts, line) {
    const key = level + "|" + group + "|" + JSON.stringify(parts) + "|" + (line || 0);
    if (last && last.key === key && last.div.isConnected) { // the same message again → a counter like in the browser
      last.n++;
      let b = last.div.querySelector(".pg-repeat");
      if (!b) { b = document.createElement("b"); b.className = "pg-repeat"; last.div.prepend(b); }
      b.textContent = last.n;
      return;
    }
    const div = document.createElement("div");
    div.className = "log pg-log " + level;
    div.innerHTML = `<span class="pg-ico" aria-hidden="true">${ICON[level] || "›"}</span><span class="pg-msg">${partsHtml(parts)}</span>` +
      (line ? `<button class="pg-line" data-line="${line}" title="Go to this line">line ${line}</button>` : "");
    if (level === "error") {
      const tip = tipOf(parts.map((p) => p.t).join(" "));
      if (tip) {
        const t = document.createElement("div");
        t.className = "log-tip";
        t.textContent = "💡 " + tip;
        div.appendChild(t);
      }
      errs++;
      if (line && errs === 1) ed.markError(line);
    } else if (level === "warn") warns++;
    showCounts();
    append(div);
    last = { key, div, n: 1 };
  }
  function table(head, rows) {
    const div = document.createElement("div");
    div.className = "log pg-log pg-table-row";
    div.innerHTML = `<div class="pg-table-wrap"><table class="pg-table"><thead><tr>${head.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${
      rows.map((r) => `<tr>${r.map((c, i) => (i ? `<td>${esc(c)}</td>` : `<th>${esc(c)}</th>`)).join("")}</tr>`).join("")}</tbody></table></div>`;
    append(div);
    last = null;
  }
  function clearConsole(note) {
    con.innerHTML = note ? `<div class="empty">${note}</div>` : "";
    errs = warns = group = 0;
    last = null;
    showCounts();
  }

  // ---------- the "Page" panel ----------
  function setPage(on) {
    pageOn = on;
    pageEl.classList.toggle("hidden", !on);
    view.classList.toggle("pg-has-page", on);
  }

  // ---------- running ----------
  const MODE_NAMES = (info) => [info.ts ? "TypeScript" : "JavaScript", info.jsx ? "React (JSX)" : info.react ? "React" : "",
    info.module ? "module: import / await" : ""].filter(Boolean).join(" · ");
  function showMode(info) { modeEl.textContent = info ? MODE_NAMES(info) : "JavaScript"; }
  function setState(text, cls) {
    stateEl.textContent = text;
    stateEl.className = "pg-state" + (cls ? " " + cls : "");
  }

  async function run() {
    if (saveTimer) saveFiles();
    const t = ++ticket;
    const code = ed.value;
    setState("⏳ running…");
    ed.markError(0);
    const p = await prepare(code);
    if (t !== ticket) return;
    clearConsole();
    pending = [];
    running = true;
    module = p.info.module;
    showMode(p.info);
    setPage(false);
    pageHidden = false;
    p.notes.forEach(([level, text]) => row(level, [{ k: "s", t: text }]));
    if (p.error) {
      row("error", [{ k: "s", t: p.error }], p.line || 0);
      frame = loadFrame(frame, "<!DOCTYPE html><title></title>");
      running = false;
      setState("");
      return;
    }
    frame = loadFrame(frame, buildDoc(p, store.get("pg:storage", {})));
    const b = view.querySelector('[data-p="run"]');
    b.classList.remove("pulse"); void b.offsetWidth; b.classList.add("pulse");
  }
  registerFrame(frame, (d) => {
    switch (d.type) {
      case "log": row(d.level, d.parts || [], d.line); break;
      case "table": table(d.head || [], d.rows || []); break;
      case "group": last = null; row("log", d.parts || []); con.lastElementChild.classList.add("pg-group"); group++; last = null; break;
      case "groupEnd": group = Math.max(0, group - 1); last = null; break;
      case "clear": clearConsole(); row("info", [{ k: "s", t: "Console was cleared (console.clear)" }]); last = null; break;
      case "storage": store.set("pg:storage", d.data); break;
      case "page": if (!pageHidden) setPage(true); break;
      case "result":
        if (d.error) {
          const tip = /ReferenceError/.test(d.error) && module
            ? "Code with import / top-level await is a module: its variables are not visible here. Write window.name = name in the code to see it here."
            : tipOf(d.error);
          const div = document.createElement("div");
          div.className = "log pg-log error";
          div.innerHTML = `<span class="pg-ico" aria-hidden="true">❌</span><span class="pg-msg">${esc(d.error)}</span>`;
          if (tip) div.insertAdjacentHTML("beforeend", `<div class="log-tip">💡 ${esc(tip)}</div>`);
          append(div);
          last = null;
        } else { row("result", d.parts || []); last = null; }
        break;
      case "done":
        running = false;
        setState("✓ done", "ok");
        pending.splice(0).forEach(sendEval);
        if (!d.logged && !d.page) {
          setTimeout(() => {
            if (!con.querySelector(".pg-log") && !pageOn) {
              con.innerHTML = `<div class="empty">✓ The code ran, but it printed nothing. Write <code>console.log(value)</code> to see a value.</div>`;
            }
          }, 600);
        }
        break;
    }
  });

  function stop() {
    ticket++;
    frame = loadFrame(frame, "<!DOCTYPE html><title></title>");
    running = false;
    setPage(false);
    setState("⏹ stopped");
    row("info", [{ k: "s", t: "⏹ Stopped: timers, requests and the page are cleared. ▶ Run — start again." }]);
  }

  // ---------- the console line ----------
  function sendEval(code) {
    let src = code.trim();
    const wait = /\bawait\b/.test(src);
    if (/^\{/.test(src) && !/;\s*$/.test(src)) src = "(" + src + ")"; // { a: 1 } is an object, not a block
    // let / const typed here must stay for the next lines (like in the browser console) — inside eval only var does
    else if (!wait) src = src.replace(/^(\s*)(?:let|const)(\s+[\w$[{])/gm, "$1var$2").replace(/^(\s*)class\s+([\w$]+)/gm, "$1var $2 = class $2");
    if (wait) src = "(async () => (" + src + "\n))()";
    try { frame.contentWindow.postMessage({ __pg: "eval", code: guardLoops(src), wait }, "*"); } catch (e) { /* ignore */ }
  }
  function evalLine(code) {
    if (!code.trim()) return;
    history = history.filter((h) => h !== code).concat(code).slice(-50);
    store.set("pg:history", history);
    hIndex = -1;
    const div = document.createElement("div");
    div.className = "log pg-log input";
    div.innerHTML = `<span class="pg-ico" aria-hidden="true">›</span><span class="pg-msg"><span class="pg-v">${highlight(code)}</span></span>`;
    append(div);
    last = null;
    if (!frame.srcdoc || frame.srcdoc.length < 40) { pending.push(code); run(); return; } // nothing is running yet — run the code first
    if (running) pending.push(code); else sendEval(code);
  }
  $("#pgRepl").addEventListener("submit", (e) => {
    e.preventDefault();
    const code = inputEl.value;
    inputEl.value = "";
    evalLine(code);
  });
  inputEl.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
    if (!history.length) return;
    e.preventDefault();
    if (hIndex < 0) hIndex = history.length;
    hIndex = Math.max(0, Math.min(history.length, hIndex + (e.key === "ArrowUp" ? -1 : 1)));
    inputEl.value = history[hIndex] || "";
  });

  // ---------- examples ----------
  exEl.innerHTML = `<div class="pg-ex-head">📚 Examples — each one opens as a new file</div>` + EXAMPLES.map((x, i) =>
    `<button class="pg-ex-item" data-ex="${i}" role="menuitem"><span class="pg-ex-ico">${x.icon}</span><span><b>${esc(x.title)}</b><small>${esc(x.info)}</small></span></button>`).join("");
  function toggleExamples(on) {
    exEl.classList.toggle("hidden", !on);
    view.querySelector('[data-p="examples"]').setAttribute("aria-expanded", String(on));
  }
  exEl.addEventListener("click", (e) => {
    const b = e.target.closest("[data-ex]");
    if (!b) return;
    const x = EXAMPLES[Number(b.dataset.ex)];
    toggleExamples(false);
    if (saveTimer) saveFiles();
    const f = blank(x.title, x.code);
    files.push(f);
    curId = f.id;
    saveFiles();
    loadFile();
    run();
    ed.focus();
    toast(x.icon + " " + x.title + " — opened as a new file");
  });
  document.addEventListener("click", (e) => {
    if (!exEl.classList.contains("hidden") && !e.target.closest("#pgEx, [data-p='examples']")) toggleExamples(false);
  });

  // ---------- download ----------
  function download() {
    const f = file(), b = bare(f.code);
    const ext = TS_RE.test(b) ? (JSX_RE.test(b) ? "tsx" : "ts") : JSX_RE.test(b) ? "jsx" : "js";
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([f.code], { type: "text/javascript" }));
    a.download = (f.title.toLowerCase().replace(/[^\w]+/g, "-").replace(/^-|-$/g, "") || "code") + "." + ext;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    toast("⬇ " + a.download);
  }

  // ---------- where to go back ----------
  let returnTo = "#/";
  window.addEventListener("hashchange", (e) => {
    const old = e.oldURL ? new URL(e.oldURL).hash : "";
    if (/^#\/js/.test(location.hash) && !/^#\/js/.test(old)) returnTo = old || "#/";
    if (/^#\/js/.test(old) && !/^#\/js/.test(location.hash)) { if (saveTimer) saveFiles(); toggleExamples(false); }
  });
  function back() {
    if (saveTimer) saveFiles();
    if (!WIN) { location.hash = returnTo; return; }
    window.close();
    setTimeout(() => location.replace(location.pathname + "#/"), 300);
  }
  function openWindow() {
    if (!api.sideWindow) return;
    if (saveTimer) saveFiles();
    const w = api.sideWindow.open(location.pathname + "?win=js#/js", "jso-js-window", "jswin:rect", "JavaScript window");
    if (!w) return;
    try { w.focus(); } catch (e) { /* ignore */ }
    stop();
    location.hash = /^#\/js/.test(returnTo) ? "#/" : returnTo;
  }

  // ---------- buttons ----------
  view.addEventListener("click", (e) => {
    const b = e.target.closest("[data-p]");
    if (b && b.dataset.p !== "examples") toggleExamples(false);
    const line = e.target.closest(".pg-line");
    if (line) { ed.selectLine(Number(line.dataset.line)); return; }
    if (!b) return;
    const f = file();
    switch (b.dataset.p) {
      case "back": back(); return;
      case "run": run(); break;
      case "stop": stop(); break;
      case "examples": toggleExamples(exEl.classList.contains("hidden")); return;
      case "smaller": size = Math.max(11, size - 1); applySize(); break;
      case "bigger": size = Math.min(26, size + 1); applySize(); break;
      case "download": download(); break;
      case "window": openWindow(); return;
      case "clear": clearConsole(); inputEl.focus(); return;
      case "hide-page": pageHidden = true; setPage(false); return;
      case "show-page": pageHidden = false; setPage(!pageOn); return;
      case "new": {
        if (saveTimer) saveFiles();
        let n = files.length + 1;
        while (files.some((x) => x.title === "File " + n)) n++;
        const nf = blank("File " + n);
        files.push(nf);
        curId = nf.id;
        saveFiles();
        loadFile();
        clearConsole("Console: press ▶ Run (Ctrl + Enter) — the output appears here");
        toast("➕ A new file. ✏️ — give it a name");
        break;
      }
      case "rename": {
        const name = prompt("File name:", f.title);
        if (name && name.trim()) { f.title = name.trim().slice(0, 40); saveFiles(); loadFile(); }
        break;
      }
      case "delete": {
        if (!confirm(`Delete the file "${f.title}"? This can't be undone.`)) break;
        files = files.filter((x) => x.id !== f.id);
        if (!files.length) files.push(blank("Playground", STARTER));
        curId = files[0].id;
        saveFiles();
        loadFile();
        clearConsole("Console: press ▶ Run (Ctrl + Enter) — the output appears here");
        toast("🗑 File deleted");
        break;
      }
    }
    ed.focus();
  });
  filesEl.addEventListener("change", () => {
    if (saveTimer) saveFiles();
    curId = filesEl.value;
    saveFiles();
    loadFile();
    clearConsole("Console: press ▶ Run (Ctrl + Enter) — the output appears here");
    ed.focus();
  });
  document.addEventListener("keydown", (e) => {
    if (state.view !== "js") return;
    if (e.key === "Escape" && !exEl.classList.contains("hidden")) toggleExamples(false);
  });

  // ---------- drag the line between the code and the output ----------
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
      store.set("pg:split", split);
      ed.refresh();
    };
    splitEl.addEventListener("pointermove", move);
    splitEl.addEventListener("pointerup", up);
  });

  // ---------- another window saved the files ----------
  window.addEventListener("storage", (e) => {
    if (e.key !== "jso:pg:files") return;
    const fresh = store.get("pg:files", null);
    if (!Array.isArray(fresh) || !fresh.length) return;
    files = fresh;
    if (!files.some((f) => f.id === curId)) curId = files[0].id;
    if (document.activeElement !== ed.ta && ed.value !== file().code) ed.set(file().code || "");
    filesEl.innerHTML = files.map((x) => `<option value="${esc(x.id)}">${esc(x.title)}</option>`).join("");
    filesEl.value = curId;
  });
  window.addEventListener("pagehide", () => { if (saveTimer) saveFiles(); });

  // ---------- route, sidebar, top bar ----------
  api.addRoute(/^#\/js\/?$/, () => {
    showView("js");
    document.title = (WIN ? "⚡ " + file().title : "JavaScript playground") + " — JS Organish";
    ed.refresh();
    if (!con.children.length) clearConsole("Console: press ▶ Run (Ctrl + Enter) — the output appears here");
    setTimeout(() => ed.focus(), 50);
  });
  api.onListRender(() => {
    const ul = $("#practiceNav");
    if (!ul) return;
    const li = document.createElement("li");
    li.className = "project-item" + (state.view === "js" ? " active" : "");
    li.innerHTML = `<span class="num">⚡</span><span class="name">JavaScript playground</span><span class="side-meta">any JS</span>`;
    li.addEventListener("click", () => go("js"));
    ul.appendChild(li);
  });
  const topBtn = $("#jsBtn");
  if (topBtn) topBtn.addEventListener("click", () => go("js"));

  if (WIN) {
    if (api.sideWindow) api.sideWindow.track("jswin:rect");
    if (!/^#\/js/.test(location.hash)) location.replace(location.pathname + location.search + "#/js");
  }

  // for the tests
  api.playground = { prepare, guardLoops };

  saveFiles();
  loadFile();
  applySize();
  applySplit();
});
