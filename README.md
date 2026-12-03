# JS Organish 🚀

An interactive app for learning JavaScript by building **real projects**.
In every project you write the HTML, CSS and JS yourself and see the result instantly.

**🇺🇿 Hover translation:** the whole app is in English. Rest your mouse on any word you don't know
(no click needed) and a small tooltip shows its Uzbek translation — great practice for English job interviews.
Word forms are recognised (`variables` → variable, `returns` → return, `running` → run), and code
identifiers are split into words (`getElementById` → get + element + by + id).

## Features

- 📚 **12 lessons for beginners**: simple explanations, examples you can run and edit,
  an "🏢 In real projects" part (how it is used on Instagram, Telegram, in online shops) and
  an exercise that is checked automatically (**✓ Check**)
- ⚛️ **9 React lessons**: components, props, useState, lists, forms, useEffect, a Todo app in React
  and setting up a real project with Vite. JSX runs in the browser through Sucrase; `import`/`export` lines are understood too
- 🧩 **13 real projects**: from easy to hard
- 🐞 **Find the bug**: 13 snippets (JS and React) with the mistakes beginners make most often
- 🔁 **Review**: 63 questions from the lessons you finished come back with spaced repetition (1, 3, 7, 14, 30 days)
- 🔥 **Daily streak and goal**: practise every day and your streak grows; daily goal (1/3/5 ⭐), weekly calendar
- 📝 **Code notebook**: a full-screen, code-only editor for free practice. Enter starts a new line at the beginning,
  code is saved automatically, `Ctrl + Enter` runs it (JS or React). **➕ New** — as many notebooks as you like,
  **📚** — the list of notebooks (a separate panel: search, rename, delete)
- 🧑‍🏫 **Mentor in the notebook**: it watches your runs. If you make the same mistake 2 runs in a row (or 3 runs fail in a row),
  it opens by itself: it explains the error in simple English, shows **the correct version** (changed lines and letters are marked)
  and fixes it with one click — **✨ Apply the fix** (`Ctrl + Z` undoes it). Every fix is checked before it is shown: the corrected
  code must compile, otherwise the Mentor only tells you what to check. JS: typos (`consol` → `console`), `const` that changes,
  brackets and quotes that are not closed, a missing `+` or comma, `i <= arr.length`... React: `onClick={setX(...)}`,
  a missing `key`, `class` → `className`, an input without `onChange`, side-by-side JSX elements... The **🧑‍🏫 Explain**
  button opens it right after the first error
- ⌨️ **Write it yourself**: every code example in the lessons has a **⌨️ Write it** button. It opens an editor window in
  VS Code style: the example on the left (read-only), your own file on the right. Colours, line numbers, suggestions and
  auto-closing brackets work like in a real editor. A green ✓ appears next to every example line you have written
  (spaces, `'` or `"`, a `;` at the end and comments don't matter). **📖 Example** hides the example, so you can write it
  from memory. Your code is saved; `Esc` or the back button closes the window
- 🖥️ **Code window** (for two screens, or one big monitor split in half): **🖥️ Separate window** next to the
  ✍️ Exercise heading opens the exercise in its own browser window — the task, the editor, ▶ Run, ✓ Check and the
  console. Read the lesson on one screen and write the code on the other. The two windows follow each other: open
  another lesson in one of them and the other one goes there too. **⌨️ Write it** then opens in the code window as well
  (the "Write it" window also has a 🖥️ button). With two screens, Chrome and Edge put the window on the other screen
  (the browser asks once for permission); with one screen it opens on the right half. Code, ⭐ points and progress are
  shared, because both windows use the same saved data. **↩ Back to the lesson page** closes it
- ⚡ **JavaScript playground** (⚡ in the top bar, or *JavaScript playground* in the sidebar): one window where any
  JavaScript works — functions, classes, `async / await` (also at the top level), `fetch`, timers, Map / Set, generators,
  the DOM, **TypeScript** (the types are removed), **React with JSX** (the component is drawn by itself) and **npm packages**
  (`import _ from "lodash"` is loaded from esm.sh). The console shows values like the browser does (objects, arrays, Map,
  Set, classes, elements) and knows `console.table`, `group`, `time`, `count`, `assert`, `clear`; the same message
  repeated gets a counter. Errors show their line (click it — the editor goes there) and a simple explanation. The line
  at the bottom of the console runs JavaScript inside the running code (`user.name`, `await fetch(...)`, ↑ ↓ — history).
  The **Page** panel opens when the code puts something on the page. An endless loop is stopped after 2.5 seconds instead
  of freezing the tab, ⏹ Stop stops timers. Several files, 📚 13 examples, ⬇ download (.js / .ts / .jsx) and
  🖥️ a separate window
- 🌐 **Web editor** (🌐 in the top bar, or *Web editor* in the sidebar): your own page in three files —
  `index.html`, `style.css`, `script.js` (tabs, or `Alt + 1 / 2 / 3`) with the result and a console next to them.
  The result updates while you type (turn off **Auto** to run only with ▶ Run). Several pages are saved in the browser
  (➕ New, ✏️ rename, 🗑 delete), **⬇ .html** downloads the page as one file, ⛶ shows the result full screen, and the
  line between the code and the result can be dragged. **🖥️ Separate window** moves the editor to its own window
  (to the other screen if you have two)
- 🧠 **Problem solving** (like LeetCode): 42 interview-style JavaScript problems — 17 easy, 16 medium, 9 hard
  (Two Sum, Valid Parentheses, LRU Cache, Trapping Rain Water, Edit Distance, N-Queens...). The statement and examples
  on the left, the editor on the right. **▶ Run** (`Ctrl + Enter`) checks your test cases — you can change them or add
  your own, the expected answer is calculated by the reference solution. **☁️ Submit** (`Ctrl + Shift + Enter`) checks
  all the hidden tests, including big ones (up to 100 000 items) that reject slow solutions. The code runs in a Web Worker,
  so an endless loop only gives *Time Limit Exceeded*. Verdicts: Accepted, Wrong Answer (with Input / Output / Expected
  and `console.log` output), Runtime Error and Compile Error (with the line and a Mentor hint). Hints open one at a
  time, the solution with its explanation and O(n) complexity opens after you solve it, and every submission is saved.
  A solved problem gives ⭐ for the daily goal: easy 1, medium 2, hard 3
- ⌨️ **Smart editor**: suggestions while you type (keywords, commands, your own variables) — ↑↓ choose,
  Enter / Tab insert, `Ctrl + Space` open; brackets and quotes are closed automatically. The list shows what
  **Enter adds** before you write it, and the rest of the first suggestion is shown in grey after the cursor.
  The suggestions know the language: in HTML — tags, attributes and their values, `</` closes the open tag, `>` adds
  the closing tag, Emmet (`div.card`, `ul>li*3`, `!` for a whole page); in CSS — properties, their values,
  `@media`, `:hover`, and the `.classes` and `#ids` of your own HTML; in JavaScript — your ids and classes inside
  `querySelector("…")`, `getElementById`, `classList` and the event names in `addEventListener("…")`. Inside
  `onclick="…"` you get the JavaScript suggestions too (written with the other quote, so the attribute is not broken)
- 💡 **Friendly error explanations**: errors like `x is not defined` are explained in simple words; a mistyped name
  gets *Did you mean…?* — `document.getElementByid` → `document.getElementById`, `consol` → `console`
- 👀 **Live result** and a built-in **console** for `console.log`, warnings and errors
- 💾 **Saved in the browser**: your code and progress are kept in localStorage
- ✨ Animations, 🌗 dark / light mode, 📱 works on phones

## Lessons

| # | Lesson | In real projects |
|---|--------|------------------|
| 1 | 👋 What is JavaScript? console.log | Finding bugs (debugging) |
| 2 | 📦 Variables: let and const | Like counts, a shopping cart |
| 3 | 🔤 Data types and strings | A Telegram bot message, price formatting |
| 4 | ⚙️ Functions | Calculating the cart total |
| 5 | 🔀 Conditions: if / else | Free delivery, a login check |
| 6 | 📚 Arrays | A todo list, a playlist |
| 7 | 🔁 Loops and array methods | Search and filters in a shop |
| 8 | 🧱 Objects | JSON from a server |
| 9 | 🌳 The DOM | A notification counter, a product list |
| 10 | 👆 Events | A like button, live search |
| 11 | ⏳ setTimeout, setInterval | Toast messages, an SMS code timer |
| 12 | 💾 localStorage | Remembering dark mode |

## React lessons

| # | Lesson | In real projects |
|---|--------|------------------|
| 1 | ⚛️ What is React? Components and JSX | Instagram — a tree of components |
| 2 | 🎁 Props | Product cards in a shop |
| 3 | 🔄 useState | The quantity of a product in the cart |
| 4 | 📋 Lists and keys | Telegram chat messages |
| 5 | 🔀 Conditional rendering | The "Loading..." state |
| 6 | 📝 Forms and inputs | Live search |
| 7 | ⏱️ useEffect | Loading data from a server |
| 8 | ✅ Mini project: a Todo app in React | Splitting into components |
| 9 | 🚀 A real project: Vite | `npm create vite`, the file structure, deploying |

## Projects

| # | Project | Level | What you learn |
|---|---------|-------|----------------|
| 1 | 🔢 Counter | Easy | `querySelector`, `addEventListener`, `classList` |
| 2 | 🎨 Color flipper | Easy | `Math.random`, `style`, `keydown` |
| 3 | ⏰ Digital and analog clock | Easy | `Date`, `setInterval`, `transform: rotate` |
| 4 | 🖥️ Modal window | Easy | `classList`, `event.target`, CSS transitions |
| 5 | ✅ Todo list | Medium | arrays, `createElement`, `localStorage` |
| 6 | ⏱️ Stopwatch | Medium | `requestAnimationFrame`, SVG animation |
| 7 | 🧮 Calculator | Medium | event delegation, `dataset`, `switch` |
| 8 | 🖼️ Image slider | Medium | `translateX`, the `%` operator, autoplay |
| 9 | ❓ Quiz game | Medium | arrays of objects, `setTimeout` |
| 10 | ⌨️ Typewriter effect | Medium | `setTimeout`, `async/await` |
| 11 | 🗂️ Kanban (Drag & Drop) | Hard | the HTML5 Drag & Drop API |
| 12 | 🐍 Snake game | Hard | `canvas`, the game loop |
| 13 | ✨ Particle animation | Hard | `class`, `requestAnimationFrame`, `Math.hypot` |

## Running it

Nothing to install — just open `index.html` in a browser.

Or with a local server:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

### Cloudflare Workers

The project is connected to Cloudflare through GitHub: every push to this branch redeploys the site automatically.
The settings are in `wrangler.jsonc`, and the files that are not uploaded are listed in `.assetsignore`.

To deploy by hand:

```bash
npx wrangler deploy
```

## File structure

```
index.html          — the page structure
css/style.css       — design and animations
js/app.js           — app logic (editor, results, console, progress, plugin API)
js/projects-1..4.js — projects: tasks, starter code and solutions
js/lessons-1..3.js  — lessons: explanations, examples, exercises and checks
js/react-1..3.js    — React lessons
js/bugs.js          — "Find the bug" exercises
js/review.js        — review questions
js/practice.js      — daily streak, goal and spaced repetition (plugin)
js/daftar.js        — the code notebook (plugin)
js/autocomplete.js  — editor suggestions: the list, "Enter adds" preview and grey ghost text (plugin)
js/ac-web.js        — HTML / CSS suggestions, Emmet and the ids / classes / events inside JavaScript strings
js/mentor.js        — the notebook Mentor: explains repeated mistakes and suggests a checked fix (plugin)
js/code-editor.js   — the shared code editor with colours and line numbers (plugin, used by writer, problems and the web editor)
js/writer.js        — the "⌨️ Write it" editor window for the lesson examples (plugin)
js/problems-1..3.js — 🧠 problems: easy, medium, hard (statement, examples, hints, solution, hidden tests)
js/problems.js      — the problem list, the problem page and the checker in a Web Worker (plugin)
js/code-window.js   — 🖥️ the exercise in a separate window for a second screen (plugin; index.html?win=code)
js/web.js           — 🌐 the HTML / CSS / JS web editor with saved pages (plugin; route #/web, index.html?win=web)
js/playground.js    — ⚡ the JavaScript playground: any JS, TypeScript, React, npm imports (plugin; route #/js, index.html?win=js)
js/translate.js     — hover translation English → Uzbek
js/dict-1..4.js     — the English → Uzbek dictionary
vendor/             — React 18.3.1 (MIT) and the Sucrase 3.35 JSX compiler (MIT; licenses in LICENSE-*.txt)
```

## Adding a new project

Call `window.PROJECTS.push({...})` in `js/projects-4.js` (or a new file):

```js
{
  id: "my-project",            // a unique name for the URL
  title: "My project",
  emoji: "🎯",
  level: 1,                    // 1 — easy, 2 — medium, 3 — hard
  desc: "A short description",
  tasks: ["Task 1", "Task 2"],
  concepts: ["addEventListener"],
  starter:  { html: "...", css: "...", js: "..." },
  solution: { js: "..." }      // if html/css are missing, the starter's are used
}
```

If you create a new file, include it in `index.html` **before** `app.js`.
New English words can be added to `js/dict-*.js` so they get a hover translation.
