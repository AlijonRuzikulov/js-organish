// Lessons (part 3): working with the browser.
// "demo" — HTML/CSS for an example: when the example runs, a small result window appears.
window.LESSONS = window.LESSONS || [];

window.LESSONS.push(
  // ---------------------------------------------------------------- 9
  {
    id: "dom",
    title: "The DOM: changing the page with JS",
    emoji: "🌳",
    minutes: 10,
    project: "modal",
    intro: "The browser reads the HTML and builds the <b>DOM</b> (Document Object Model) from it — a tree of elements. Through this tree JavaScript can find any element on the page and change it.",
    sections: [
      {
        h: "Finding an element: querySelector",
        html: "<p>You give <code>document.querySelector()</code> a CSS selector: <code>#id</code>, <code>.class</code> or a tag name. It returns the first matching element. To get all of them — <code>querySelectorAll()</code>.</p>",
        demo: `<h1 id="title">Hello</h1>
<p class="text">The first paragraph</p>
<p class="text">The second paragraph</p>`,
        code: `const title = document.querySelector("#title");
console.log(title.textContent); // Hello

const paragraphs = document.querySelectorAll(".text");
console.log(paragraphs.length);  // 2`
      },
      {
        h: "Changing text and appearance",
        html: "<ul><li><code>textContent</code> — the text inside</li><li><code>style.property</code> — change CSS directly (in camelCase: <code>backgroundColor</code>)</li><li><code>classList.add / remove / toggle</code> — add/remove a class. <b>This is what real projects mostly use</b>: the look lives in CSS, JS only switches the class.</li></ul>",
        demo: `<style>
  body { font-family: system-ui; padding: 10px; }
  .green { color: white; background: #22c55e; padding: 8px 12px; border-radius: 10px; transition: .3s; }
</style>
<h2 id="t">A plain heading</h2>`,
        code: `const t = document.querySelector("#t");
t.textContent = "JS changed me! ✨";
t.style.letterSpacing = "1px";
t.classList.add("green");`
      },
      {
        h: "Creating a new element",
        html: "<p>We create an element with <code>document.createElement()</code> and add it to the page with <code>append()</code>. Lists are drawn this way.</p>",
        demo: `<style>body{font-family:system-ui} li{padding:4px 0}</style>
<ul id="list"></ul>`,
        code: `const list = document.querySelector("#list");
const fruits = ["🍎 Apple", "🍇 Grape", "🍑 Peach"];

fruits.forEach((fruit) => {
  const li = document.createElement("li");
  li.textContent = fruit;
  list.append(li);
});`
      },
      {
        h: "A warning about innerHTML",
        html: "<p><code>innerHTML</code> also accepts HTML code — it is handy, but never put text typed by a user into <code>innerHTML</code>: someone could inject harmful code there (an XSS attack). For user text always use <code>textContent</code>.</p>",
        code: `// ✅ Safe
// element.textContent = userText;

// ⚠️ Only for HTML that you wrote yourself
// element.innerHTML = "<b>Bold</b> text";
console.log("User text → textContent");`
      }
    ],
    real: {
      title: "A notification counter and a product list",
      html: "<p>The number of unread messages in Telegram, or the number on a shopping cart icon — JS finds that element and updates its <code>textContent</code>. The product list is drawn from an array with <code>createElement</code>.</p>",
      demo: `<style>
  body { font-family: system-ui; }
  .cart { position: relative; display: inline-block; font-size: 34px; }
  .badge { position: absolute; top: -6px; right: -12px; background: #ef4444; color: #fff; font-size: 13px;
    min-width: 22px; height: 22px; border-radius: 99px; display: grid; place-items: center; font-weight: 700; }
  .card { display: inline-block; margin: 6px 6px 0 0; padding: 8px 12px; border: 1px solid #ddd; border-radius: 10px; }
</style>
<div class="cart">🛒<span class="badge" id="badge">0</span></div>
<div id="products"></div>`,
      code: `const products = [
  { name: "Headphones", price: 25 },
  { name: "Mouse", price: 12 },
  { name: "Keyboard", price: 38 }
];

const box = document.querySelector("#products");
products.forEach((p) => {
  const div = document.createElement("div");
  div.className = "card";
  div.textContent = \`\${p.name} — $\${p.price}\`;
  box.append(div);
});

document.querySelector("#badge").textContent = products.length;`
    },
    exercise: {
      task: "<ol><li>Change the text of the <code>#title</code> element to <code>JS rocks!</code></li><li>Add the class <code>active</code> to it (it turns green).</li><li>Add a new <code>&lt;li&gt;</code> with the text <code>First</code> into <code>#list</code>.</li></ol>",
      html: `<h1 id="title">Hello</h1>
<ul id="list"></ul>`,
      css: `body { font-family: system-ui; padding: 10px; }
.active { color: #16a34a; }`,
      starter: `const title = document.querySelector("#title");
const list = document.querySelector("#list");

// 1. change the text

// 2. add the "active" class

// 3. add a new li
`,
      hint: "<code>title.textContent = \"JS rocks!\";</code>, <code>title.classList.add(\"active\");</code>, then <code>const li = document.createElement(\"li\"); li.textContent = \"First\"; list.append(li);</code>",
      solution: `const title = document.querySelector("#title");
const list = document.querySelector("#list");

title.textContent = "JS rocks!";
title.classList.add("active");

const li = document.createElement("li");
li.textContent = "First";
list.append(li);`,
      test: `const h = document.querySelector("#title");
assert(h && h.textContent.trim() === "JS rocks!", "The heading text should be \\"JS rocks!\\", but it is: \\"" + (h && h.textContent) + "\\"");
assert(h && h.classList.contains("active"), "Add the \\"active\\" class to the heading");
const lis = document.querySelectorAll("#list li");
assert(lis.length === 1, "There should be one li inside #list, but there are: " + lis.length);
assert(lis[0] && lis[0].textContent.trim() === "First", "The li text should be \\"First\\"");`
    }
  },

  // ---------------------------------------------------------------- 10
  {
    id: "events",
    title: "Events: click, input, submit",
    emoji: "👆",
    minutes: 10,
    project: "counter",
    intro: "The user clicks a button, types text, moves the mouse — each of these is an <b>event</b>. JS \"listens\" for an event and runs a function when it happens.",
    sections: [
      {
        h: "addEventListener",
        html: "<p><code>element.addEventListener(\"event\", function)</code> means \"when this event happens on this element, run this function\". Run the example and click the button 👇</p>",
        demo: `<style>
  body { font-family: system-ui; }
  button { font-size: 18px; padding: 10px 18px; border: none; border-radius: 12px; background: #7c5cff; color: #fff; cursor: pointer; }
  button:active { transform: scale(.94); }
</style>
<button id="btn">Click me 👋</button>
<p id="answer"></p>`,
        code: `const btn = document.querySelector("#btn");
const answer = document.querySelector("#answer");
let clicks = 0;

btn.addEventListener("click", () => {
  clicks++;
  answer.textContent = \`The button was clicked \${clicks} times\`;
  console.log("click!", clicks);
});`
      },
      {
        h: "input — on every typed character",
        html: "<p>The <code>input</code> event fires every time a character is typed into a field. The value is in <code>.value</code>.</p>",
        demo: `<style>body{font-family:system-ui} input{font-size:16px;padding:8px;border-radius:8px;border:1px solid #ccc}</style>
<input id="name" placeholder="Type your name...">
<h2 id="greeting">Hello!</h2>`,
        code: `const input = document.querySelector("#name");
const greeting = document.querySelector("#greeting");

input.addEventListener("input", () => {
  greeting.textContent = \`Hello, \${input.value || "guest"}!\`;
});`
      },
      {
        h: "The event object and submit",
        html: "<p>The function receives an <code>event</code> object (often called <code>e</code>) with information about the event. When a form is submitted (<code>submit</code>), the browser wants to reload the page — <code>e.preventDefault()</code> stops that.</p>",
        demo: `<style>body{font-family:system-ui} input,button{font-size:15px;padding:8px;border-radius:8px;border:1px solid #ccc}</style>
<form id="form">
  <input id="email" placeholder="Email">
  <button>Send</button>
</form>
<p id="message"></p>`,
        code: `const form = document.querySelector("#form");
const email = document.querySelector("#email");
const message = document.querySelector("#message");

form.addEventListener("submit", (e) => {
  e.preventDefault(); // don't reload the page
  if (!email.value.includes("@")) {
    message.textContent = "❌ Invalid email";
    return;
  }
  message.textContent = "✅ Sent: " + email.value;
});`
      },
      {
        h: "The keyboard: keydown",
        html: "<p><code>e.key</code> tells you which key was pressed. Games and shortcuts (for example closing a window with <kbd>Esc</kbd>) work this way.</p>",
        code: `document.addEventListener("keydown", (e) => {
  console.log("Pressed:", e.key);
});
console.log("Click inside the result window and type on the keyboard");`
      }
    ],
    real: {
      title: "A like button and live search",
      html: "<p>The ❤️ on Instagram is a <code>click</code> event: when it is clicked, a class switches and the number grows. A search box is an <code>input</code> event: the list is filtered on every letter. Try it:</p>",
      demo: `<style>
  body { font-family: system-ui; }
  #like { font-size: 26px; border: none; background: none; cursor: pointer; transition: transform .2s; }
  #like.liked { transform: scale(1.25); }
  input { padding: 8px; border-radius: 8px; border: 1px solid #ccc; margin-top: 10px; }
  li { padding: 2px 0; }
</style>
<button id="like">🤍</button> <b id="likes">41</b> likes
<br><input id="q" placeholder="Search cities...">
<ul id="list"></ul>`,
      code: `// ❤️ Like
const like = document.querySelector("#like");
const likesEl = document.querySelector("#likes");
let likes = 41, liked = false;

like.addEventListener("click", () => {
  liked = !liked;
  likes += liked ? 1 : -1;
  like.textContent = liked ? "❤️" : "🤍";
  like.classList.toggle("liked", liked);
  likesEl.textContent = likes;
});

// 🔎 Live search
const cities = ["Tashkent", "Samarkand", "Bukhara", "Khiva", "Namangan", "Termez"];
const q = document.querySelector("#q");
const list = document.querySelector("#list");

function draw() {
  const s = q.value.toLowerCase();
  list.innerHTML = "";
  cities
    .filter((city) => city.toLowerCase().includes(s))
    .forEach((city) => {
      const li = document.createElement("li");
      li.textContent = city;
      list.append(li);
    });
}
q.addEventListener("input", draw);
draw();`
    },
    exercise: {
      task: "<p>Build a like button: when <code>#btn</code> is clicked, <code>likes</code> should grow by 1 and the new number should appear in the <code>#count</code> element.</p>",
      html: `<button id="btn">❤️ Like</button>
<span id="count">0</span>`,
      css: `body { font-family: system-ui; padding: 10px; }
button { font-size: 18px; padding: 8px 16px; border-radius: 10px; border: 1px solid #ddd; cursor: pointer; }
#count { font-size: 22px; font-weight: 700; margin-left: 8px; }`,
      starter: `const btn = document.querySelector("#btn");
const count = document.querySelector("#count");
let likes = 0;

// add a "click" event listener to btn
`,
      hint: "<code>btn.addEventListener(\"click\", () =&gt; { likes++; count.textContent = likes; });</code>",
      solution: `const btn = document.querySelector("#btn");
const count = document.querySelector("#count");
let likes = 0;

btn.addEventListener("click", () => {
  likes++;
  count.textContent = likes;
});`,
      test: `const b = document.querySelector("#btn");
const c = document.querySelector("#count");
const before = Number(c.textContent);
b.click(); b.click(); b.click();
assert(Number(c.textContent) === before + 3, "After 3 clicks the number should be " + (before + 3) + ", but it is: " + c.textContent);
assert(/addEventListener\\(\\s*["']click["']/.test(code), "Use addEventListener(\\"click\\", ...)");`
    }
  },

  // ---------------------------------------------------------------- 11
  {
    id: "timers",
    title: "Working with time: setTimeout, setInterval",
    emoji: "⏳",
    minutes: 8,
    project: "clock",
    intro: "Sometimes code has to run <b>later</b> or <b>every N seconds</b>: a clock, a timer, a slider, \"a message that closes after 3 seconds\". That's what timers are for. Time is given in milliseconds: <code>1000</code> ms = 1 second.",
    sections: [
      {
        h: "setTimeout — once, after a delay",
        html: "<p>The code runs once after the given time, not immediately. Notice: JS does not wait — the following lines run right away.</p>",
        code: `console.log("1. Order received");

setTimeout(() => {
  console.log("3. Two seconds later: the courier is on the way 🚚");
}, 2000);

console.log("2. This line is printed right away, without waiting");`
      },
      {
        h: "setInterval — again and again",
        html: "<p>It runs again and again every N milliseconds. To stop it we pass its ID to <code>clearInterval</code>.</p>",
        demo: `<style>body{font-family:system-ui} #t{font-size:48px;font-weight:800;color:#7c5cff}</style>
<div id="t">5</div>`,
        code: `const t = document.querySelector("#t");
let left = 5;

const id = setInterval(() => {
  left--;
  t.textContent = left;
  if (left === 0) {
    clearInterval(id);
    t.textContent = "🚀 Start!";
  }
}, 1000);`
      },
      {
        h: "The current time: Date",
        html: "<p><code>new Date()</code> gives you the current date and time. It is used together with <code>setInterval</code> to build a clock.</p>",
        code: `const now = new Date();
console.log("Hours:", now.getHours(), "Minutes:", now.getMinutes());
console.log(now.toLocaleDateString("en-GB"));`
      }
    ],
    real: {
      title: "Toast messages and an SMS code timer",
      html: "<p>A \"Saved ✅\" message that disappears by itself after 3 seconds is <code>setTimeout</code>. \"Resend code in 0:59\" in a banking app is <code>setInterval</code>:</p>",
      demo: `<style>
  body { font-family: system-ui; }
  button { padding: 8px 14px; border-radius: 10px; border: 1px solid #ccc; font-size: 15px; }
  button:disabled { opacity: .5; }
  #toast { margin-top: 10px; padding: 8px 12px; background: #22c55e; color: #fff; border-radius: 10px; display: inline-block;
    transition: opacity .4s; }
</style>
<button id="code">Send SMS code</button>
<div><span id="toast" style="opacity:0">Code sent ✅</span></div>`,
      code: `const btn = document.querySelector("#code");
const toast = document.querySelector("#toast");

btn.addEventListener("click", () => {
  toast.style.opacity = 1;
  setTimeout(() => (toast.style.opacity = 0), 2500); // disappears after 2.5 s

  let s = 10;
  btn.disabled = true;
  const id = setInterval(() => {
    s--;
    btn.textContent = \`Resend in 0:\${String(s).padStart(2, "0")}\`;
    if (s === 0) {
      clearInterval(id);
      btn.disabled = false;
      btn.textContent = "Send SMS code";
    }
  }, 1000);
});`
    },
    exercise: {
      task: "<p>Using <code>setTimeout</code>, change the text of the <code>#message</code> element to <code>Ready!</code> <b>after 1 second</b>.</p><p>(The check waits a little — be patient 🙂)</p>",
      html: `<h2 id="message">Wait...</h2>`,
      css: `body { font-family: system-ui; padding: 10px; }`,
      starter: `const message = document.querySelector("#message");

// change the text after 1000 ms
`,
      hint: "<code>setTimeout(() =&gt; { message.textContent = \"Ready!\"; }, 1000);</code>",
      solution: `const message = document.querySelector("#message");

setTimeout(() => {
  message.textContent = "Ready!";
}, 1000);`,
      test: `const x = document.querySelector("#message");
assert(x.textContent.trim() !== "Ready!", "The text must change after 1 second, not immediately (use setTimeout)");
await wait(1300);
assert(x.textContent.trim() === "Ready!", "After 1 second the text should be \\"Ready!\\", but it is: \\"" + x.textContent + "\\"");`
    }
  },

  // ---------------------------------------------------------------- 12
  {
    id: "storage",
    title: "Browser storage: localStorage",
    emoji: "💾",
    minutes: 8,
    project: "todo",
    intro: "When you refresh the page, variables are \"forgotten\". To keep data, the browser has <b>localStorage</b> — it is kept even after the page is closed.",
    sections: [
      {
        h: "Saving and reading",
        html: "<ul><li><code>localStorage.setItem(\"key\", \"value\")</code> — save</li><li><code>localStorage.getItem(\"key\")</code> — read (<code>null</code> if it doesn't exist)</li><li><code>localStorage.removeItem(\"key\")</code> — delete</li></ul><p>⚠️ localStorage stores <b>only strings</b>.</p>",
        code: `localStorage.setItem("name", "Jasur");
console.log(localStorage.getItem("name"));   // Jasur

localStorage.setItem("age", 25);
console.log(typeof localStorage.getItem("age")); // string (!)

console.log(localStorage.getItem("missingKey")); // null`
      },
      {
        h: "Saving arrays and objects: JSON",
        html: "<p>Before saving complex data we turn it into a string with <code>JSON.stringify</code>, and when reading we turn it back with <code>JSON.parse</code>.</p>",
        code: `const tasks = ["Study", "Workout", "Book"];
localStorage.setItem("tasks", JSON.stringify(tasks));

const text = localStorage.getItem("tasks");
console.log(text);              // '["Study","Workout","Book"]'

const back = JSON.parse(text);
console.log(back[1]);           // Workout`
      },
      {
        h: "Reading safely",
        html: "<p>On the first visit there is no data yet, so we give a \"default value\": <code>|| []</code>.</p>",
        code: `const saved = JSON.parse(localStorage.getItem("cart")) || [];
console.log("In the cart:", saved.length, "products");`
      }
    ],
    real: {
      title: "Remembering dark mode",
      html: "<p>You turn on 🌙 dark mode on a site, come back the next day — and it is still dark. That's because your choice was saved in localStorage. <b>This app</b> saves your progress and your code exactly this way!</p>",
      demo: `<style>
  body { font-family: system-ui; transition: background .4s, color .4s; padding: 10px; }
  body.dark { background: #0f172a; color: #e2e8f0; }
  button { padding: 8px 14px; border-radius: 10px; border: 1px solid #888; background: none; color: inherit; font-size: 15px; cursor: pointer; }
</style>
<button id="toggle">🌙 Dark mode</button>
<p>On a real website the choice is kept even after you refresh the page.</p>`,
      code: `const btn = document.querySelector("#toggle");

// 1. When the page opens — apply the saved choice
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}

// 2. On click — switch it and save it
btn.addEventListener("click", () => {
  const dark = document.body.classList.toggle("dark");
  localStorage.setItem("theme", dark ? "dark" : "light");
  console.log("Saved:", localStorage.getItem("theme"));
});`
    },
    exercise: {
      task: "<ol><li>Save the value <code>\"dark\"</code> in localStorage under the key <code>\"theme\"</code>.</li><li>Save the <code>favorites</code> array (<code>[\"JS\", \"CSS\"]</code>) as JSON under the key <code>\"favorites\"</code>.</li><li>Read the value of <code>\"theme\"</code> from localStorage into a variable <code>saved</code>.</li></ol>",
      starter: `const favorites = ["JS", "CSS"];

// 1. save "theme"

// 2. save favorites as JSON

// 3. read saved

// When you are done, remove the // on the next line:
// console.log(saved);`,
      hint: "<code>localStorage.setItem(\"theme\", \"dark\");</code>, <code>localStorage.setItem(\"favorites\", JSON.stringify(favorites));</code>, <code>const saved = localStorage.getItem(\"theme\");</code>",
      solution: `const favorites = ["JS", "CSS"];

localStorage.setItem("theme", "dark");
localStorage.setItem("favorites", JSON.stringify(favorites));
const saved = localStorage.getItem("theme");

console.log(saved);`,
      test: `assert(localStorage.getItem("theme") === "dark", "\\"theme\\" = \\"dark\\" was not found in localStorage");
let arr = null;
try { arr = JSON.parse(localStorage.getItem("favorites")); } catch (e) {}
assert(Array.isArray(arr) && arr.join() === "JS,CSS", "\\"favorites\\" must be saved as an array with JSON.stringify");
assert(saved === "dark", "The variable saved must come from localStorage.getItem(\\"theme\\")");
assert(/getItem\\(\\s*["']theme["']\\s*\\)/.test(code), "Read saved with getItem");`
    }
  }
);
