// React lessons (part 3)
window.REACT_LESSONS = window.REACT_LESSONS || [];

window.REACT_LESSONS.push(
  // ---------------------------------------------------------------- R7
  {
    id: "effect",
    title: "useEffect: timers, titles, servers",
    emoji: "⏱️",
    minutes: 11,
    project: "clock",
    intro: "The main job of a component is to draw the screen. But sometimes \"outside\" work is needed too: starting a timer, loading data from a server, changing the page title. These are called <b>side effects</b>, and they go inside <code>useEffect</code>.",
    sections: [
      {
        h: "How useEffect works",
        html: "<p><code>useEffect(function, [dependencies])</code>. The second part says <b>when</b> it runs:</p><ul><li><code>[]</code> — only once, when the component appears</li><li><code>[count]</code> — every time <code>count</code> changes</li><li>not written at all — on every render (rarely needed)</li></ul>",
        code: `const { useState, useEffect } = React;

function App() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("The component appeared (only once)");
  }, []);

  useEffect(() => {
    console.log("count changed:", count);
  }, [count]);

  return <button onClick={() => setCount(count + 1)}>Clicked: {count}</button>;
}`
      },
      {
        h: "Cleanup",
        html: "<p>If an effect starts a timer or a subscription, it must be <b>stopped</b> — otherwise it keeps running after the component is gone and wastes memory. To do this, the effect <b>returns a function</b>.</p>",
        code: `const { useState, useEffect } = React;

function Clock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(id); // 🧹 cleanup
  }, []);

  return <h1>🕐 {time.toLocaleTimeString("en-GB")}</h1>;
}

function App() {
  const [visible, setVisible] = useState(true);
  return (
    <div>
      <button onClick={() => setVisible(!visible)}>{visible ? "Hide" : "Show"} the clock</button>
      {visible && <Clock />}
    </div>
  );
}`
      },
      {
        h: "Changing the page title",
        html: "<p>In Telegram Web the number of unread messages appears in the browser tab: <code>(3) Telegram</code>. This is done by changing <code>document.title</code> inside an effect.</p>",
        code: `const { useState, useEffect } = React;

function App() {
  const [messages, setMessages] = useState(0);

  useEffect(() => {
    document.title = messages > 0 ? "(" + messages + ") Chat" : "Chat";
    console.log("Title:", document.title);
  }, [messages]);

  return <button onClick={() => setMessages(messages + 1)}>A new message arrived 📩</button>;
}`
      }
    ],
    real: {
      title: "Loading products from a server",
      html: "<p>In real apps the data is loaded from a server with <code>fetch</code> when the page opens. That is the most classic <code>useEffect</code>. Here we pretend to be the server with <code>setTimeout</code>; in real code <code>loadFromServer</code> would be <code>fetch(\"/api/products\").then(r =&gt; r.json())</code>:</p>",
      code: `const { useState, useEffect } = React;

// Instead of a server: returns data after 1 second
function loadFromServer() {
  return new Promise((resolve) =>
    setTimeout(() => resolve([
      { id: 1, name: "Laptop", price: 850 },
      { id: 2, name: "Tablet", price: 390 },
      { id: 3, name: "Smart watch", price: 120 }
    ]), 1000)
  );
}

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFromServer().then((data) => {
      setProducts(data);
      setLoading(false);
    });
  }, []);

  if (loading) return <p style={{ fontFamily: "system-ui" }}>⏳ Loading...</p>;

  return (
    <ul style={{ fontFamily: "system-ui" }}>
      {products.map((p) => (
        <li key={p.id}>{p.name} — \${p.price}</li>
      ))}
    </ul>
  );
}`
    },
    exercise: {
      task: "<p>Build a stopwatch:</p><ol><li>A <code>seconds</code> state (<code>0</code> at the start).</li><li>Inside <code>useEffect</code>, use <code>setInterval</code> to add 1 to <code>seconds</code> every 1000 ms.</li><li>Call <code>clearInterval</code> in the cleanup function.</li><li>Show <code>seconds</code> inside <code>&lt;h2 id=\"time\"&gt;</code>.</li></ol><p>(The check waits 2 seconds)</p>",
      css: `body { font-family: system-ui; padding: 10px; }
#time { font-size: 48px; color: #7c5cff; }`,
      starter: `const { useState, useEffect } = React;

function App() {
  const [seconds, setSeconds] = useState(0);

  // a timer with useEffect

  return <h2 id="time">{seconds}</h2>;
}`,
      hint: "<code>useEffect(() =&gt; { const id = setInterval(() =&gt; setSeconds((s) =&gt; s + 1), 1000); return () =&gt; clearInterval(id); }, []);</code>",
      solution: `const { useState, useEffect } = React;

function App() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return <h2 id="time">{seconds}</h2>;
}`,
      test: `await wait(80);
const v = q("#time");
assert(v, "h2#time was not found");
assert(v.textContent.trim() === "0", "It should be 0 at the start");
await wait(2200);
const n = Number(v.textContent);
assert(n >= 2 && n <= 3, "After 2 seconds it should be 2, but it is: " + v.textContent + " (did you pass [] to useEffect?)");
assert(/useEffect/.test(code), "Use useEffect");
assert(/clearInterval/.test(code), "Call clearInterval in the cleanup function");`
    }
  },

  // ---------------------------------------------------------------- R8
  {
    id: "todo-app",
    title: "Mini project: a Todo app in React",
    emoji: "✅",
    minutes: 14,
    project: "todo",
    intro: "Now we combine everything: state, forms, lists and conditional rendering. You will see how much shorter the <b>Todo</b> project from plain JS becomes in React.",
    sections: [
      {
        h: "An important rule: don't change state directly",
        html: "<p>React does not <b>change</b> an array or object in state — it always creates a <b>new</b> one. Otherwise React won't notice the change.</p><ul><li>Add: <code>[...old, item]</code> (spread) — not <code>push</code></li><li>Remove: <code>old.filter(...)</code></li><li>Change: <code>old.map(...)</code></li></ul>",
        code: `const old = ["Study", "Workout"];

const added = [...old, "Book"];                         // add
const removed = old.filter((t) => t !== "Workout");     // remove
const changed = old.map((t) => (t === "Study" ? "Study ✅" : t)); // change

console.log(old);      // the old array did not change!
console.log(added);
console.log(removed);
console.log(changed);`
      },
      {
        h: "The full Todo app",
        html: "<p>Read it and run it: adding, marking as done, deleting and a counter. Every part is something you learned in the previous lessons.</p>",
        code: `const { useState } = React;

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Learn React", done: false }
  ]);
  const [text, setText] = useState("");

  function add(e) {
    e.preventDefault();
    if (!text.trim()) return;
    setTodos([...todos, { id: Date.now(), text: text.trim(), done: false }]);
    setText("");
  }

  function toggle(id) {
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function remove(id) {
    setTodos(todos.filter((t) => t.id !== id));
  }

  const left = todos.filter((t) => !t.done).length;

  return (
    <div style={{ fontFamily: "system-ui", maxWidth: 320 }}>
      <form onSubmit={add}>
        <input value={text} onChange={(e) => setText(e.target.value)} placeholder="A new task..." />
        <button>Add</button>
      </form>
      <ul style={{ paddingLeft: 18 }}>
        {todos.map((t) => (
          <li key={t.id}>
            <span onClick={() => toggle(t.id)}
              style={{ cursor: "pointer", textDecoration: t.done ? "line-through" : "none" }}>
              {t.text}
            </span>{" "}
            <button onClick={() => remove(t.id)}>🗑</button>
          </li>
        ))}
      </ul>
      <p>{todos.length === 0 ? "No tasks 🎉" : left + " tasks left"}</p>
    </div>
  );
}`
      }
    ],
    real: {
      title: "Splitting into components",
      html: "<p>In a real project not everything lives in one <code>App</code>. The app is split into small components: <code>TodoForm</code>, <code>TodoItem</code>. The state lives in their common \"parent\", and functions are passed down through <b>props</b> — one of React's most important ideas:</p>",
      code: `const { useState } = React;

function TodoItem({ todo, onToggle }) {
  return (
    <li onClick={() => onToggle(todo.id)} style={{ cursor: "pointer" }}>
      {todo.done ? "✅" : "⬜"} {todo.text}
    </li>
  );
}

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: "Split into components", done: true },
    { id: 2, text: "Pass a function through props", done: false }
  ]);

  const toggle = (id) =>
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));

  return (
    <ul style={{ fontFamily: "system-ui", listStyle: "none", padding: 0 }}>
      {todos.map((t) => <TodoItem key={t.id} todo={t} onToggle={toggle} />)}
    </ul>
  );
}`
    },
    exercise: {
      task: "<p>Write the \"add a task\" part:</p><ol><li>The <code>todos</code> (an array, <code>[]</code> at the start) and <code>text</code> (<code>\"\"</code> at the start) states.</li><li><code>&lt;input id=\"input\"&gt;</code> — connected to <code>text</code>.</li><li>When <code>&lt;form id=\"form\"&gt;</code> is submitted, add <code>text</code> to the list (<code>[...todos, text]</code>) and clear the input.</li><li>Inside <code>&lt;ul id=\"list\"&gt;</code> every task is an <code>&lt;li&gt;</code>.</li></ol>",
      css: `body { font-family: system-ui; padding: 10px; }
input, button { font-size: 15px; padding: 6px 10px; border-radius: 8px; border: 1px solid #ccc; }`,
      starter: `const { useState } = React;

function App() {
  // the todos and text states

  function add(e) {
    e.preventDefault();
    // add the new task and clear the input
  }

  return (
    <div>
      <form id="form" onSubmit={add}>
        <input id="input" placeholder="Task..." />
        <button>Add</button>
      </form>
      <ul id="list">
        {/* todos.map(...) */}
      </ul>
    </div>
  );
}`,
      hint: "<code>const [todos, setTodos] = useState([]);</code> and <code>const [text, setText] = useState(\"\");</code>. When adding: <code>setTodos([...todos, text]); setText(\"\");</code>. The list: <code>{todos.map((t, i) =&gt; &lt;li key={i}&gt;{t}&lt;/li&gt;)}</code>",
      solution: `const { useState } = React;

function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");

  function add(e) {
    e.preventDefault();
    if (!text.trim()) return;
    setTodos([...todos, text.trim()]);
    setText("");
  }

  return (
    <div>
      <form id="form" onSubmit={add}>
        <input id="input" value={text} onChange={(e) => setText(e.target.value)} placeholder="Task..." />
        <button>Add</button>
      </form>
      <ul id="list">
        {todos.map((t, i) => (
          <li key={i}>{t}</li>
        ))}
      </ul>
    </div>
  );
}`,
      test: `await wait(80);
const inp = q("#input"), form = q("#form");
assert(inp && form, "#input and #form were not found");
typeInto(inp, "Study"); await wait(40);
form.requestSubmit(); await wait(80);
let li = qa("#list li");
assert(li.length === 1, "After adding the first task there should be 1 li, but there are: " + li.length);
assert(li[0] && li[0].textContent.includes("Study"), "The li text should be the typed task");
assert(q("#input").value === "", "The input should be cleared after adding (setText(\\"\\"))");
typeInto(q("#input"), "Workout"); await wait(40);
form.requestSubmit(); await wait(80);
li = qa("#list li");
assert(li.length === 2, "After the second task there should be 2 li elements, but there are: " + li.length);`
    }
  },

  // ---------------------------------------------------------------- R9
  {
    id: "vite",
    title: "A real React project: Vite",
    emoji: "🚀",
    minutes: 12,
    project: null,
    intro: "Until now you wrote React inside this app. A real project lives on your computer in separate files and is run with a tool called <b>Vite</b>. This lesson is a guide for your first real React project.",
    sections: [
      {
        h: "Step 1: Node.js and creating the project",
        html: "<p>First install <b>Node.js</b> (the <i>LTS</i> version from nodejs.org). Then type these commands one after another in a terminal (on Windows — <i>PowerShell</i>):</p>",
        lang: "TERMINAL",
        run: false,
        code: `npm create vite@latest my-app -- --template react
cd my-app
npm install
npm run dev`
      },
      {
        h: "Step 2: The file structure",
        html: "<p>After <code>npm run dev</code>, open <code>http://localhost:5173</code> in your browser. The project folder looks like this:</p><ul><li><code>index.html</code> — the only HTML page, with a <code>&lt;div id=\"root\"&gt;</code> inside</li><li><code>src/main.jsx</code> — connects React to <code>#root</code></li><li><code>src/App.jsx</code> — the main component (you start here)</li><li><code>src/components/</code> — a folder for your own components (you create it)</li><li><code>package.json</code> — the project settings and the list of libraries</li></ul><p>This is exactly the code inside <code>src/main.jsx</code> (in this app we did it for you):</p>",
        lang: "MAIN.JSX",
        run: false,
        code: `import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);`
      },
      {
        h: "Step 3: import and export",
        html: "<p>Each component usually lives in its own file. <code>export default</code> \"exports\" something from a file, and <code>import</code> uses it in another file. Hooks are also imported: <code>import { useState } from \"react\"</code> (in this app, writing <code>React.useState</code> or <code>const { useState } = React</code> did the same job).</p>",
        lang: "SRC/COMPONENTS/HEADER.JSX  →  SRC/APP.JSX",
        run: false,
        code: `// src/components/Header.jsx
export default function Header({ title }) {
  return <header className="header">{title}</header>;
}

// src/App.jsx
import { useState } from "react";
import Header from "./components/Header.jsx";

export default function App() {
  const [count, setCount] = useState(0);
  return (
    <>
      <Header title="My app" />
      <button onClick={() => setCount(count + 1)}>{count}</button>
    </>
  );
}`
      },
      {
        h: "Step 4: Publishing on the internet",
        html: "<p>To build the finished project run <code>npm run build</code> — the result goes into the <code>dist/</code> folder. You host it on Cloudflare, Vercel or Netlify. The easiest way is to push the code to <b>GitHub</b> and use <i>Connect to Git</i> in Cloudflare (this app was published exactly like that!). Settings: build command <code>npm run build</code>, output folder <code>dist</code>.</p>",
        lang: "TERMINAL",
        run: false,
        code: `npm run build
git init
git add .
git commit -m "My first React project"`
      }
    ],
    real: {
      title: "The real syntax works here too",
      html: "<p>This app also understands <code>import ... from \"react\"</code> and <code>export default</code>. The code below is the same as an <code>App.jsx</code> in a real project. Run it and switch the dark mode:</p>",
      code: `import { useState } from "react";

export default function App() {
  const [dark, setDark] = useState(false);

  const style = {
    fontFamily: "system-ui", padding: 16, borderRadius: 12, transition: "all .3s",
    background: dark ? "#0f172a" : "#f8fafc",
    color: dark ? "#e2e8f0" : "#0f172a"
  };

  return (
    <div style={style}>
      <h2>{dark ? "🌙 Dark mode" : "☀️ Light mode"}</h2>
      <button onClick={() => setDark(!dark)}>Switch</button>
    </div>
  );
}`
    },
    exercise: {
      task: "<p>Write it in the style of a real project:</p><ol><li>On the first line: <code>import { useState } from \"react\";</code></li><li>An <code>export default function App()</code> component.</li><li>A <code>dark</code> state (<code>false</code> at the start).</li><li>The <code>className</code> of <code>&lt;div id=\"box\"&gt;</code> should be <code>\"dark\"</code> when dark is true, otherwise <code>\"light\"</code>.</li><li>A <code>&lt;button id=\"btn\"&gt;</code> inside it switches <code>dark</code>.</li></ol>",
      css: `body { font-family: system-ui; padding: 10px; }
#box { padding: 16px; border-radius: 12px; transition: all .3s; }
.light { background: #f1f5f9; color: #0f172a; }
.dark { background: #0f172a; color: #e2e8f0; }`,
      starter: `// 1. import

// 2-5. the App component
`,
      hint: "<code>&lt;div id=\"box\" className={dark ? \"dark\" : \"light\"}&gt;</code> and <code>&lt;button id=\"btn\" onClick={() =&gt; setDark(!dark)}&gt;Switch&lt;/button&gt;</code>",
      solution: `import { useState } from "react";

export default function App() {
  const [dark, setDark] = useState(false);

  return (
    <div id="box" className={dark ? "dark" : "light"}>
      <h2>{dark ? "🌙 Night" : "☀️ Day"}</h2>
      <button id="btn" onClick={() => setDark(!dark)}>Switch</button>
    </div>
  );
}`,
      test: `await wait(80);
assert(/import\\s*\\{\\s*useState\\s*\\}\\s*from\\s*["']react["']/.test(code), "On the first line: import { useState } from \\"react\\";");
assert(/export\\s+default\\s+function\\s+App/.test(code), "Write export default function App()");
const box = q("#box"), btn = q("#btn");
assert(box && btn, "#box and #btn were not found");
assert(box.className === "light", "At the start className should be \\"light\\", but it is: \\"" + box.className + "\\"");
btn.click(); await wait(60);
assert(q("#box").className === "dark", "After the click className should be \\"dark\\"");
btn.click(); await wait(60);
assert(q("#box").className === "light", "After another click it should go back to \\"light\\"");`
    }
  }
);
