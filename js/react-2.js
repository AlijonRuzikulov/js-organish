// React lessons (part 2)
window.REACT_LESSONS = window.REACT_LESSONS || [];

window.REACT_LESSONS.push(
  // ---------------------------------------------------------------- R4
  {
    id: "lists",
    title: "Lists and keys",
    emoji: "📋",
    minutes: 9,
    project: "todo",
    intro: "Chat messages, products in a shop, comments — all of these are drawn from an array. In React we use the familiar <code>map</code> method from the JS lessons.",
    sections: [
      {
        h: "Drawing a list with map",
        html: "<p><code>map</code> turns every element of the array into JSX. Every element must get a unique <b><code>key</code></b> — React uses it to know which element changed.</p>",
        code: `const fruits = ["🍎 Apple", "🍇 Grape", "🍑 Peach"];

function App() {
  return (
    <ul>
      {fruits.map((fruit) => (
        <li key={fruit}>{fruit}</li>
      ))}
    </ul>
  );
}`
      },
      {
        h: "What happens if you forget the key?",
        html: "<p>Run it and look at the console: React gives a warning. Usually the <code>id</code> of the data is used as the key. Use the array <code>index</code> only if the list never changes.</p>",
        code: `const numbers = [10, 20, 30];

function App() {
  return (
    <ul>
      {numbers.map((n) => <li>{n}</li>)}
    </ul>
  );
}`
      },
      {
        h: "An array of objects + filter",
        html: "<p>Real data is made of objects. First sort it out with <code>filter</code>, then draw it with <code>map</code> — a very common pattern.</p>",
        code: `const students = [
  { id: 1, name: "Ali", score: 92 },
  { id: 2, name: "Zarina", score: 74 },
  { id: 3, name: "Bobur", score: 88 },
  { id: 4, name: "Laylo", score: 55 }
];

function App() {
  const topStudents = students.filter((s) => s.score >= 85);
  return (
    <div>
      <h3>🏆 Top students ({topStudents.length})</h3>
      <ol>
        {topStudents.map((s) => (
          <li key={s.id}>{s.name} — {s.score} points</li>
        ))}
      </ol>
    </div>
  );
}`
      }
    ],
    real: {
      title: "Chat messages in Telegram",
      html: "<p>A chat window is an array of messages. Every message is an object: who wrote it, the text, the time. The <code>id</code> becomes the <code>key</code>. When a new message arrives, React adds only the <b>new</b> element and doesn't redraw the others:</p>",
      code: `const messages = [
  { id: 101, mine: false, text: "Hi! When is the lesson?", time: "09:12" },
  { id: 102, mine: true, text: "At 10 🙂", time: "09:13" },
  { id: 103, mine: false, text: "Thanks! 👍", time: "09:13" }
];

function App() {
  return (
    <div style={{ fontFamily: "system-ui", display: "flex", flexDirection: "column", gap: 6, maxWidth: 280 }}>
      {messages.map((m) => (
        <div key={m.id} style={{
          alignSelf: m.mine ? "flex-end" : "flex-start",
          background: m.mine ? "#dcf8c6" : "#f1f5f9",
          padding: "6px 10px", borderRadius: 12
        }}>
          {m.text} <small style={{ color: "gray" }}>{m.time}</small>
        </div>
      ))}
    </div>
  );
}`
    },
    exercise: {
      task: "<p>Draw the given <code>fruits</code> array inside a <code>&lt;ul&gt;</code> as <code>&lt;li&gt;</code> elements. Give every <code>li</code> a <code>key</code>.</p>",
      css: `body { font-family: system-ui; padding: 10px; }
li { padding: 4px 0; }`,
      starter: `const fruits = ["Apple", "Pomegranate", "Grape"];

function App() {
  return (
    <ul>
      {/* fruits.map(...) */}
    </ul>
  );
}`,
      hint: "<code>{fruits.map((fruit) =&gt; &lt;li key={fruit}&gt;{fruit}&lt;/li&gt;)}</code>",
      solution: `const fruits = ["Apple", "Pomegranate", "Grape"];

function App() {
  return (
    <ul>
      {fruits.map((fruit) => (
        <li key={fruit}>{fruit}</li>
      ))}
    </ul>
  );
}`,
      test: `await wait(80);
const li = qa("#root li");
assert(li.length === 3, "There should be 3 li elements, but there are: " + li.length);
assert([...li].map((x) => x.textContent.trim()).join() === "Apple,Pomegranate,Grape", "The li texts should be: Apple, Pomegranate, Grape");
assert(/\\.map\\(/.test(code), "Draw the list with .map() (don't type it by hand)");
assert(/key=/.test(code), "Give every li a key: <li key={fruit}>");`
    }
  },

  // ---------------------------------------------------------------- R5
  {
    id: "conditional",
    title: "Conditional rendering",
    emoji: "🔀",
    minutes: 8,
    project: "modal",
    intro: "\"Loading...\", \"Your cart is empty\", a \"Log in / Log out\" button — what appears on the screen depends on a condition. In React we use ordinary JS conditions for this.",
    sections: [
      {
        h: "The ternary: ? :",
        html: "<p>To show one of two options: <code>condition ? A : B</code>. You can't write <code>if</code> inside JSX, so the ternary is used the most.</p>",
        code: `const { useState } = React;

function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  return (
    <div>
      <h3>{loggedIn ? "Welcome back, Ali! 👋" : "Please log in"}</h3>
      <button onClick={() => setLoggedIn(!loggedIn)}>
        {loggedIn ? "Log out" : "Log in"}
      </button>
    </div>
  );
}`
      },
      {
        h: "&& — only when the condition is true",
        html: "<p>If nothing should appear in the \"no\" case: <code>condition &amp;&amp; &lt;Element /&gt;</code>.</p><p>⚠️ Careful: <code>{0 &amp;&amp; ...}</code> shows <b>0</b> on the screen. With numbers write <code>{count &gt; 0 &amp;&amp; ...}</code>.</p>",
        code: `const { useState } = React;

function App() {
  const [messages, setMessages] = useState(3);

  return (
    <div>
      <span style={{ fontSize: 28 }}>🔔</span>
      {messages > 0 && <b style={{ color: "crimson" }}> {messages} new</b>}
      <br />
      <button onClick={() => setMessages(0)}>Mark all as read</button>
    </div>
  );
}`
      },
      {
        h: "Returning early with if",
        html: "<p>In more complex cases a regular <code>if</code> is used before <code>return</code>.</p>",
        code: `function Cart({ products }) {
  if (products.length === 0) {
    return <p>🛒 Your cart is empty</p>;
  }
  return <p>🛒 Your cart has {products.length} products</p>;
}

function App() {
  return (
    <div>
      <Cart products={[]} />
      <Cart products={["Bread", "Milk"]} />
    </div>
  );
}`
      }
    ],
    real: {
      title: "\"Loading\" while the data arrives",
      html: "<p>Almost every app shows \"Loading...\" until the data comes from the server, and then the data. That is conditional rendering (together with <code>useEffect</code> from a later lesson):</p>",
      code: `const { useState } = React;

function App() {
  const [status, setStatus] = useState("idle"); // idle | loading | ready

  function load() {
    setStatus("loading");
    setTimeout(() => setStatus("ready"), 1500); // pretend to wait for the server
  }

  return (
    <div style={{ fontFamily: "system-ui" }}>
      {status === "idle" && <button onClick={load}>Load products</button>}
      {status === "loading" && <p>⏳ Loading...</p>}
      {status === "ready" && <p>✅ 24 products found</p>}
    </div>
  );
}`
    },
    exercise: {
      task: "<ol><li>Create an <code>open</code> state (<code>false</code> at the start).</li><li>When the <code>id=\"btn\"</code> button is clicked, flip the value of <code>open</code>.</li><li>Show <code>&lt;p id=\"text\"&gt;Hello! 👋&lt;/p&gt;</code> only when <code>open</code> is true.</li><li>Button text: <code>Show</code> when closed, <code>Hide</code> when open.</li></ol>",
      css: `body { font-family: system-ui; padding: 10px; }
button { padding: 8px 14px; border-radius: 10px; border: 1px solid #ccc; font-size: 15px; cursor: pointer; }`,
      starter: `const { useState } = React;

function App() {
  // the open state

  return (
    <div>
      <button id="btn">Show</button>
      {/* the p with a condition */}
    </div>
  );
}`,
      hint: "<code>const [open, setOpen] = useState(false);</code>, <code>onClick={() =&gt; setOpen(!open)}</code>, <code>{open &amp;&amp; &lt;p id=\"text\"&gt;Hello! 👋&lt;/p&gt;}</code>, button text: <code>{open ? \"Hide\" : \"Show\"}</code>",
      solution: `const { useState } = React;

function App() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button id="btn" onClick={() => setOpen(!open)}>
        {open ? "Hide" : "Show"}
      </button>
      {open && <p id="text">Hello! 👋</p>}
    </div>
  );
}`,
      test: `await wait(80);
const btn = q("#btn");
assert(btn, "The #btn button was not found");
assert(!q("#text"), "#text must not be visible at the start");
assert(btn.textContent.trim() === "Show", "At the start the button text should be \\"Show\\"");
btn.click(); await wait(60);
assert(q("#text") && q("#text").textContent.includes("Hello!"), "After the click #text (Hello! 👋) should be visible");
assert(btn.textContent.trim() === "Hide", "When open, the button text should be \\"Hide\\"");
btn.click(); await wait(60);
assert(!q("#text"), "After another click #text should be hidden");`
    }
  },

  // ---------------------------------------------------------------- R6
  {
    id: "forms",
    title: "Forms and inputs",
    emoji: "📝",
    minutes: 10,
    project: null,
    intro: "A search box, a sign-up form, writing a comment — in React the data the user types is stored in <b>state</b>. Such an input is called <b>\"controlled\"</b>.",
    sections: [
      {
        h: "A controlled input: value + onChange",
        html: "<p>The input's value comes from state (<code>value</code>), and every typed character updates the state (<code>onChange</code>). The typed text is in <code>e.target.value</code>.</p>",
        code: `const { useState } = React;

function App() {
  const [name, setName] = useState("");

  return (
    <div>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Your name..."
      />
      <h2>Hello, {name || "guest"}!</h2>
      <p>{name.length} letters</p>
    </div>
  );
}`
      },
      {
        h: "onSubmit and validation",
        html: "<p>When the form is submitted, call <code>e.preventDefault()</code> so the page doesn't reload. The error message lives in state too.</p>",
        code: `const { useState } = React;

function App() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function submit(e) {
    e.preventDefault();
    if (!email.includes("@")) {
      setError("Invalid email ❌");
      return;
    }
    setError("");
    setSent(true);
  }

  if (sent) return <h3>✅ Thank you! We sent a letter to {email}.</h3>;

  return (
    <form onSubmit={submit}>
      <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
      <button>Subscribe</button>
      {error && <p style={{ color: "crimson" }}>{error}</p>}
    </form>
  );
}`
      },
      {
        h: "Checkbox and select",
        html: "<p>For a checkbox use <code>checked</code> and <code>e.target.checked</code>; a select works just like an input, with <code>value</code>.</p>",
        code: `const { useState } = React;

function App() {
  const [city, setCity] = useState("Tashkent");
  const [agree, setAgree] = useState(false);

  return (
    <div>
      <select value={city} onChange={(e) => setCity(e.target.value)}>
        <option>Tashkent</option>
        <option>Samarkand</option>
        <option>Bukhara</option>
      </select>
      <label>
        <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
        I agree to the terms
      </label>
      <p>{city} · {agree ? "✅ agreed" : "❌ not agreed"}</p>
    </div>
  );
}`
      }
    ],
    real: {
      title: "Live search (filtering on every letter)",
      html: "<p>Search in a shop or a contact list: the input is state, and the list is filtered by that state and drawn. All of it in just a few lines:</p>",
      code: `const { useState } = React;

const contacts = ["Aziz", "Akmal", "Bekzod", "Dilnoza", "Madina", "Sardor", "Zarina"];

function App() {
  const [q, setQ] = useState("");
  const found = contacts.filter((c) => c.toLowerCase().includes(q.toLowerCase()));

  return (
    <div style={{ fontFamily: "system-ui" }}>
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="🔎 Search..." />
      <p>{found.length} found</p>
      <ul>
        {found.map((c) => <li key={c}>{c}</li>)}
      </ul>
    </div>
  );
}`
    },
    exercise: {
      task: "<ol><li>Create a <code>name</code> state (<code>\"\"</code> at the start).</li><li>Connect <code>&lt;input id=\"name\"&gt;</code> to that state (<code>value</code> and <code>onChange</code>).</li><li>Show <code>Hello, {name}!</code> in the <code>&lt;h2&gt;</code>.</li></ol>",
      css: `body { font-family: system-ui; padding: 10px; }
input { font-size: 16px; padding: 8px; border-radius: 8px; border: 1px solid #ccc; }`,
      starter: `const { useState } = React;

function App() {
  // the name state

  return (
    <div>
      <input id="name" placeholder="Your name..." />
      <h2>Hello, !</h2>
    </div>
  );
}`,
      hint: "<code>const [name, setName] = useState(\"\");</code>, <code>&lt;input id=\"name\" value={name} onChange={(e) =&gt; setName(e.target.value)} /&gt;</code>, <code>&lt;h2&gt;Hello, {name}!&lt;/h2&gt;</code>",
      solution: `const { useState } = React;

function App() {
  const [name, setName] = useState("");

  return (
    <div>
      <input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name..." />
      <h2>Hello, {name}!</h2>
    </div>
  );
}`,
      test: `await wait(80);
const inp = q("#name"), h = q("#root h2");
assert(inp && h, "input#name and h2 were not found");
typeInto(inp, "Ali"); await wait(60);
assert(h.textContent.trim() === "Hello, Ali!", "After typing \\"Ali\\" the h2 should be \\"Hello, Ali!\\", but it is: \\"" + h.textContent + "\\"");
typeInto(inp, "Madina"); await wait(60);
assert(h.textContent.trim() === "Hello, Madina!", "The h2 should update with the typed name");
assert(/onChange/.test(code) && /value=/.test(code), "The input must be controlled with value and onChange");`
    }
  }
);
