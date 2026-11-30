// React lessons (part 1).
// Code is written in JSX; the app turns it into plain JS with Sucrase.
// If the code defines a component (App, the export default, or the last component), it is rendered into #root.
window.REACT_LESSONS = window.REACT_LESSONS || [];

window.REACT_LESSONS.push(
  // ---------------------------------------------------------------- R1
  {
    id: "intro",
    title: "What is React? Components and JSX",
    emoji: "⚛️",
    minutes: 10,
    project: null,
    intro: "<b>React</b> is a library created by Meta (Facebook). It builds a page from small pieces — <b>components</b> — like <b>LEGO bricks</b>. Sites such as Facebook, Instagram, Netflix and Airbnb are built with React. Everything you learned about JavaScript is fully used here!",
    sections: [
      {
        h: "A component is a function",
        html: "<p>A React component is a regular function whose name starts with a <b>capital letter</b>. It returns (<code>return</code>) what should appear on the screen.</p><p>This HTML-like syntax is called <b>JSX</b> — a way of writing HTML inside JavaScript.</p><p>ℹ️ In this app the <code>App</code> component is rendered automatically. In a real project the <code>main.jsx</code> file does it — you will see it in lesson 9.</p>",
        code: `function App() {
  return <h1>Hello, React! ⚛️</h1>;
}`
      },
      {
        h: "JSX rules",
        html: "<ul><li>Return <b>only one parent element</b>. If you have several, wrap them in a <code>&lt;div&gt;</code> or an empty tag <code>&lt;&gt;...&lt;/&gt;</code> (a Fragment).</li><li>Write <b><code>className</code></b> instead of <code>class</code>.</li><li>Every tag must be closed: <code>&lt;br /&gt;</code>, <code>&lt;img /&gt;</code>, <code>&lt;input /&gt;</code>.</li><li><code>style</code> is not a string but an <b>object</b>: <code>style={{ color: \"red\" }}</code></li></ul>",
        code: `function App() {
  return (
    <>
      <h1 className="title">My page</h1>
      <p style={{ color: "tomato", fontSize: 20 }}>Style is written as an object</p>
      <input placeholder="Tags must be closed: />" />
      <br />
      <button>Button</button>
    </>
  );
}`
      },
      {
        h: "JavaScript inside { }",
        html: "<p>When you open curly braces <code>{ }</code> inside JSX, you can put any JavaScript <b>expression</b> there: a variable, a calculation, a function call.</p>",
        code: `function App() {
  const name = "Dilnoza";
  const age = 20;

  return (
    <div>
      <h2>Hi, {name}! 👋</h2>
      <p>Next year you will be {age + 1}</p>
      <p>Your name has {name.length} letters</p>
      <p>Today: {new Date().toLocaleDateString("en-GB")}</p>
    </div>
  );
}`
      },
      {
        h: "Combining components",
        html: "<p>Inside a component we use another component just like an HTML tag: <code>&lt;Header /&gt;</code>. A big website is built from such small pieces.</p>",
        code: `function Header() {
  return <header style={{ background: "#7c5cff", color: "white", padding: 10 }}>🏠 Logo · Menu</header>;
}

function Footer() {
  return <footer style={{ color: "gray", padding: 10 }}>© 2026 My website</footer>;
}

function App() {
  return (
    <div>
      <Header />
      <main style={{ padding: 10 }}>The main content goes here</main>
      <Footer />
    </div>
  );
}`
      }
    ],
    real: {
      title: "An Instagram page is a tree of components",
      html: "<p>Imagine the Instagram feed: inside <code>&lt;App&gt;</code> there are <code>&lt;Header /&gt;</code>, <code>&lt;Stories /&gt;</code> and <code>&lt;Feed /&gt;</code>. Inside the Feed there are hundreds of <code>&lt;Post /&gt;</code>s, and every Post contains a <code>&lt;LikeButton /&gt;</code> and <code>&lt;Comments /&gt;</code>. The Post component is written once and used hundreds of times:</p>",
      code: `function Post() {
  return (
    <div style={{ width: 260, border: "1px solid #ddd", borderRadius: 12, fontFamily: "system-ui", overflow: "hidden" }}>
      <div style={{ padding: 10, fontWeight: "bold" }}>👤 developer_uz</div>
      <div style={{ height: 120, display: "grid", placeItems: "center", fontSize: 60, background: "#f1f5f9" }}>🏔️</div>
      <div style={{ padding: 10 }}>❤️ 128 likes · 💬 12</div>
    </div>
  );
}

function App() {
  return <Post />;
}`
    },
    exercise: {
      task: "<p>The <code>App</code> component should return one <code>&lt;div&gt;</code> containing:</p><ol><li>an <code>&lt;h1&gt;</code> with the text <code>Hello, React!</code></li><li>a <code>&lt;p&gt;</code> with <code>className=\"text\"</code> and the text <code>I wrote a component</code></li></ol>",
      css: `body { font-family: system-ui; padding: 10px; }
.text { color: #7c5cff; font-weight: bold; }`,
      starter: `function App() {
  return (
    <div>
      {/* write the h1 and the p here */}
    </div>
  );
}`,
      hint: "<code>&lt;h1&gt;Hello, React!&lt;/h1&gt;</code> and <code>&lt;p className=\"text\"&gt;I wrote a component&lt;/p&gt;</code>",
      solution: `function App() {
  return (
    <div>
      <h1>Hello, React!</h1>
      <p className="text">I wrote a component</p>
    </div>
  );
}`,
      test: `await wait(80);
const h1 = q("#root h1");
assert(h1 && h1.textContent.trim() === "Hello, React!", "No h1 with the text \\"Hello, React!\\" was found inside #root");
const p = q("#root p.text");
assert(p, "No p with className=\\"text\\" was found (write className, not class!)");
assert(p && p.textContent.trim() === "I wrote a component", "The p text should be \\"I wrote a component\\"");`
    }
  },

  // ---------------------------------------------------------------- R2
  {
    id: "props",
    title: "Props: passing data to a component",
    emoji: "🎁",
    minutes: 9,
    project: null,
    intro: "How do we use one <code>ProductCard</code> component for 100 products? We give each one its own data through <b>props</b>. Props are the \"parameters\" of a component.",
    sections: [
      {
        h: "Passing and reading props",
        html: "<p>Props are passed like HTML attributes. Text goes in quotes; everything else (numbers, arrays, functions) goes inside <code>{ }</code>. The component receives them as one object — <code>props</code>.</p>",
        code: `function Greeting(props) {
  return <h2>Hello, {props.name}! Your age: {props.age}</h2>;
}

function App() {
  return (
    <div>
      <Greeting name="Aziz" age={21} />
      <Greeting name="Malika" age={19} />
    </div>
  );
}`
      },
      {
        h: "Destructuring — the short way",
        html: "<p>In real projects props are almost always written like this: <code>function Card({ name, price })</code>. You can also give a default value: <code>{ color = \"blue\" }</code>.</p>",
        code: `function Button({ text, color = "#7c5cff" }) {
  return (
    <button style={{ background: color, color: "white", border: "none", padding: "8px 14px", borderRadius: 8, margin: 4 }}>
      {text}
    </button>
  );
}

function App() {
  return (
    <div>
      <Button text="Save" />
      <Button text="Delete" color="crimson" />
      <Button text="Cancel" color="gray" />
    </div>
  );
}`
      },
      {
        h: "children — the content inside",
        html: "<p>Whatever you write between a component's tags goes into the <code>children</code> prop. This is how \"wrapper\" components (Card, Modal, Layout) are made.</p>",
        code: `function Card({ title, children }) {
  return (
    <div style={{ border: "2px solid #7c5cff", borderRadius: 12, padding: 12, margin: 6 }}>
      <b>{title}</b>
      <div>{children}</div>
    </div>
  );
}

function App() {
  return (
    <Card title="📢 Announcement">
      <p>Tomorrow the lesson starts at 10:00.</p>
    </Card>
  );
}`
      }
    ],
    real: {
      title: "Product cards in an online shop",
      html: "<p>Every card in a shop is one <code>ProductCard</code> component; only the props are different. Change the design — and every card updates at once:</p>",
      code: `function ProductCard({ name, price, emoji, discount }) {
  return (
    <div style={{ display: "inline-block", width: 140, margin: 6, padding: 10, borderRadius: 12,
      border: "1px solid #e2e8f0", fontFamily: "system-ui", textAlign: "center" }}>
      <div style={{ fontSize: 44 }}>{emoji}</div>
      <div>{name}</div>
      <b>\${price}</b>
      {discount && <div style={{ color: "crimson" }}>-{discount}% 🔥</div>}
    </div>
  );
}

function App() {
  return (
    <div>
      <ProductCard name="Headphones" price={25} emoji="🎧" discount={15} />
      <ProductCard name="Watch" price={48} emoji="⌚" />
      <ProductCard name="Phone" price={320} emoji="📱" discount={5} />
    </div>
  );
}`
    },
    exercise: {
      task: "<ol><li>Write a <code>Greeting</code> component: it takes a <code>name</code> prop and returns <code>&lt;h2&gt;Hello, {name}!&lt;/h2&gt;</code>.</li><li>Use it twice inside <code>App</code>: <code>name=\"Ali\"</code> and <code>name=\"Vali\"</code>.</li></ol>",
      css: `body { font-family: system-ui; padding: 10px; }`,
      starter: `function Greeting({ name }) {
  // return an h2
}

function App() {
  return (
    <div>
      {/* use Greeting twice */}
    </div>
  );
}`,
      hint: "<code>return &lt;h2&gt;Hello, {name}!&lt;/h2&gt;;</code> and inside App: <code>&lt;Greeting name=\"Ali\" /&gt;</code>, <code>&lt;Greeting name=\"Vali\" /&gt;</code>",
      solution: `function Greeting({ name }) {
  return <h2>Hello, {name}!</h2>;
}

function App() {
  return (
    <div>
      <Greeting name="Ali" />
      <Greeting name="Vali" />
    </div>
  );
}`,
      test: `await wait(80);
const h = qa("#root h2");
assert(h.length === 2, "There should be 2 h2 elements, but there are: " + h.length);
assert(h[0] && h[0].textContent.trim() === "Hello, Ali!", "The first h2 should be \\"Hello, Ali!\\"");
assert(h[1] && h[1].textContent.trim() === "Hello, Vali!", "The second h2 should be \\"Hello, Vali!\\"");
assert(/<Greeting\\s/.test(code), "Use the <Greeting name=... /> component inside App");`
    }
  },

  // ---------------------------------------------------------------- R3
  {
    id: "state",
    title: "useState: data that changes",
    emoji: "🔄",
    minutes: 11,
    project: "counter",
    intro: "Likes, items in a cart, an open/closed menu — data that changes over time is called <b>state</b>. When state changes, React <b>updates the screen by itself</b>.",
    sections: [
      {
        h: "Why doesn't a regular variable work?",
        html: "<p>Click the button: the number grows in the console, but not on the screen! React doesn't know that a regular variable changed, so it doesn't re-render.</p>",
        code: `function App() {
  let count = 0; // ❌ a regular variable

  return (
    <button onClick={() => { count++; console.log("count =", count); }}>
      Clicked: {count}
    </button>
  );
}`
      },
      {
        h: "The right way: useState",
        html: "<p><code>useState(initialValue)</code> returns two things: the <b>current value</b> and a <b>function that changes it</b>. When that function is called, React re-renders the component.</p><p>Events in JSX are written in camelCase: <code>onClick</code>, <code>onChange</code>, <code>onSubmit</code>.</p>",
        code: `const { useState } = React; // in a real project: import { useState } from "react";

function App() {
  const [count, setCount] = useState(0); // ✅

  return (
    <div>
      <h2>{count}</h2>
      <button onClick={() => setCount(count + 1)}>+1</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}`
      },
      {
        h: "Updating from the previous value",
        html: "<p>If the new value depends on the old one, use the function form: <code>setCount(prev =&gt; prev + 1)</code>. It always works with the latest value.</p>",
        code: `const { useState } = React;

function App() {
  const [count, setCount] = useState(0);

  function addThree() {
    setCount((c) => c + 1);
    setCount((c) => c + 1);
    setCount((c) => c + 1);
  }

  return <button onClick={addThree}>+3 · Now: {count}</button>;
}`
      },
      {
        h: "Several pieces of state",
        html: "<p>A component can have as many states as it needs — each one is its own <code>useState</code>.</p>",
        code: `const { useState } = React;

function App() {
  const [likes, setLikes] = useState(41);
  const [liked, setLiked] = useState(false);

  function toggle() {
    setLiked(!liked);
    setLikes(liked ? likes - 1 : likes + 1);
  }

  return (
    <button onClick={toggle} style={{ fontSize: 20, border: "none", background: "none", cursor: "pointer" }}>
      {liked ? "❤️" : "🤍"} {likes}
    </button>
  );
}`
      }
    ],
    real: {
      title: "The quantity of a product in the cart",
      html: "<p>You have seen the \"−  1  +\" selector in every shop. It is one piece of state and two buttons. The total price is <b>calculated</b> from the state (it doesn't need its own state):</p>",
      code: `const { useState } = React;

function CartRow({ name, price }) {
  const [quantity, setQuantity] = useState(1);
  const btn = { width: 32, height: 32, borderRadius: 8, border: "1px solid #ccc", background: "white", fontSize: 18 };

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: "system-ui" }}>
      <span style={{ width: 110 }}>{name}</span>
      <button style={btn} onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
      <b>{quantity}</b>
      <button style={btn} onClick={() => setQuantity(quantity + 1)}>+</button>
      <span>= \${price * quantity}</span>
    </div>
  );
}

function App() {
  return <CartRow name="🎧 Headphones" price={25} />;
}`
    },
    exercise: {
      task: "<p>Build a counter:</p><ol><li>A <code>count</code> state (initial value <code>0</code>).</li><li>Show <code>count</code> inside an <code>&lt;h2&gt;</code>.</li><li>The <code>id=\"plus\"</code> button adds 1, the <code>id=\"minus\"</code> button subtracts 1.</li></ol>",
      css: `body { font-family: system-ui; padding: 10px; }
button { font-size: 18px; width: 44px; height: 40px; margin: 4px; border-radius: 10px; border: 1px solid #ccc; cursor: pointer; }
h2 { font-size: 40px; margin: 6px 4px; }`,
      starter: `const { useState } = React;

function App() {
  // create the count state

  return (
    <div>
      <h2>0</h2>
      <button id="minus">−</button>
      <button id="plus">+</button>
    </div>
  );
}`,
      hint: "<code>const [count, setCount] = useState(0);</code>, <code>&lt;h2&gt;{count}&lt;/h2&gt;</code>, <code>onClick={() =&gt; setCount(count + 1)}</code>",
      solution: `const { useState } = React;

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>{count}</h2>
      <button id="minus" onClick={() => setCount(count - 1)}>−</button>
      <button id="plus" onClick={() => setCount(count + 1)}>+</button>
    </div>
  );
}`,
      test: `await wait(80);
const h = q("#root h2"), plus = q("#plus"), minus = q("#minus");
assert(h && plus && minus, "The h2, #plus and #minus elements were not found");
assert(h.textContent.trim() === "0", "It should show 0 at the start");
plus.click(); await wait(30); plus.click(); await wait(30); plus.click(); await wait(50);
assert(h.textContent.trim() === "3", "After clicking + 3 times it should be 3, but it is: " + h.textContent);
minus.click(); await wait(50);
assert(h.textContent.trim() === "2", "After clicking − it should be 2, but it is: " + h.textContent);
assert(/useState/.test(code), "Use useState");`
    }
  }
);
