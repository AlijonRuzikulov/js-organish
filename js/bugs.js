// "Find the bug" exercises: each snippet has one (sometimes two) mistakes — find and fix them.
// The structure is like a lesson (exercise + test), just without the reading part.
window.BUGS = window.BUGS || [];

window.BUGS.push(
  {
    id: "typo", title: "The greeting doesn't appear", emoji: "🔤", level: 1, minutes: 2,
    intro: "The code should print <code>Hello, Ali</code> to the console, but a <b>red error</b> appears instead. Read the error message carefully — it often tells you the answer itself!",
    exercise: {
      task: "<p>Expected result: <code>Hello, Ali</code> in the console.</p>",
      starter: `const name = "Ali";
consol.log("Hello, " + name);`,
      hint: "Which word does the error message call \"not defined\"? Spell it correctly: <code>console</code>.",
      solution: `const name = "Ali";
console.log("Hello, " + name);`,
      test: `assert(logs.includes("Hello, Ali"), "\\"Hello, Ali\\" did not appear in the console");`
    }
  },
  {
    id: "assign", title: "It always says \"exactly 18\"", emoji: "⚖️", level: 1, minutes: 3,
    intro: "The <code>check</code> function should return <code>\"Exactly 18\"</code> only when the age is exactly 18. But it gives that answer for <b>any</b> age. What is wrong with the condition?",
    exercise: {
      task: "<p><code>check(25)</code> → <code>\"Not 18\"</code>, <code>check(18)</code> → <code>\"Exactly 18\"</code>.</p>",
      starter: `function check(age) {
  if (age = 18) {
    return "Exactly 18";
  }
  return "Not 18";
}

console.log(check(25)); // should print "Not 18"`,
      hint: "One <code>=</code> means <b>assignment</b>, three <code>===</code> mean <b>comparison</b>.",
      solution: `function check(age) {
  if (age === 18) {
    return "Exactly 18";
  }
  return "Not 18";
}

console.log(check(25));`,
      test: `assert(check(25) === "Not 18", "check(25) should return \\"Not 18\\", but it returns: " + JSON.stringify(check(25)));
assert(check(18) === "Exactly 18", "check(18) should return \\"Exactly 18\\"");
assert(check(7) === "Not 18", "check(7) should return \\"Not 18\\"");`
    }
  },
  {
    id: "concat", title: "The total is way too big", emoji: "💸", level: 1, minutes: 3,
    intro: "The cart total should be <code>65000</code>, but the screen shows <code>5000015000</code>! 😱 Remember that values coming from a form are always <b>strings</b>.",
    exercise: {
      task: "<p><code>total</code> should be a number equal to <code>65000</code>.</p>",
      starter: `// Values from a form are always strings
const price = "25000";
const quantity = "2";
const delivery = "15000";

const total = price * quantity + delivery;
console.log("Total:", total); // should be 65000`,
      hint: "<code>*</code> converts strings to numbers automatically, but <code>+</code> doesn't — it glues strings together. Use <code>Number(delivery)</code>.",
      solution: `const price = "25000";
const quantity = "2";
const delivery = "15000";

const total = Number(price) * Number(quantity) + Number(delivery);
console.log("Total:", total);`,
      test: `assert(total === 65000, "total should be 65000 (a number), but it is: " + JSON.stringify(total));`
    }
  },
  {
    id: "no-return", title: "The function returns undefined", emoji: "🕳️", level: 1, minutes: 2,
    intro: "<code>square(4)</code> should return <code>16</code>, but the console shows <code>undefined</code>. The function does the calculation... or does it?",
    exercise: {
      task: "<p><code>square(4)</code> → <code>16</code>, <code>square(5)</code> → <code>25</code>.</p>",
      starter: `function square(n) {
  n * n;
}

console.log(square(4)); // should be 16`,
      hint: "The calculated result must be <b>returned</b> from the function: <code>return</code>.",
      solution: `function square(n) {
  return n * n;
}

console.log(square(4));`,
      test: `assert(square(4) === 16, "square(4) should return 16, but it returns: " + square(4));
assert(square(5) === 25, "square(5) should return 25");`
    }
  },
  {
    id: "const", title: "The like button doesn't work", emoji: "🔒", level: 1, minutes: 2,
    intro: "The number of likes should grow by 1, but the code throws a <b>TypeError</b>. Pay attention to the word \"constant\" in the error message.",
    exercise: {
      task: "<p>At the end <code>likes</code> should be <code>11</code>.</p>",
      starter: `const likes = 10;
likes = likes + 1;
console.log(likes); // 11`,
      hint: "A variable whose value changes is created with <code>let</code>, not <code>const</code>.",
      solution: `let likes = 10;
likes = likes + 1;
console.log(likes);`,
      test: `assert(likes === 11, "likes should be 11, but it is: " + likes);`
    }
  },
  {
    id: "off-by-one", title: "The average score is NaN", emoji: "📏", level: 2, minutes: 4,
    intro: "We want the average of three scores, but the result is <code>NaN</code> (\"Not a Number\"). Does the loop go past the end of the array? What is <code>scores[3]</code>?",
    exercise: {
      task: "<p><code>total</code> should be <code>245</code>, and the average <code>81.66...</code></p>",
      starter: `const scores = [80, 95, 70];
let total = 0;

for (let i = 0; i <= scores.length; i++) {
  total += scores[i];
}

console.log("Total:", total);
console.log("Average:", total / scores.length);`,
      hint: "The indexes are 0, 1, 2, but <code>scores.length</code> is 3. With the condition <code>i &lt;= 3</code>, at the end <code>scores[3]</code> — which is <code>undefined</code> — gets added. Change <code>&lt;=</code> to <code>&lt;</code>.",
      solution: `const scores = [80, 95, 70];
let total = 0;

for (let i = 0; i < scores.length; i++) {
  total += scores[i];
}

console.log("Total:", total);
console.log("Average:", total / scores.length);`,
      test: `assert(total === 245, "total should be 245, but it is: " + total);`
    }
  },
  {
    id: "selector", title: "The button doesn't work (null)", emoji: "🎯", level: 2, minutes: 3,
    intro: "When the button is clicked, \"Clicked! ✅\" should appear. But as soon as the page opens, the console shows <code>Cannot read properties of null</code> — which means the element was <b>not found</b>.",
    exercise: {
      task: "<p>When the button is clicked, <code>#answer</code> should show <code>Clicked! ✅</code>.</p>",
      html: `<button id="btn">Click me</button>
<p id="answer"></p>`,
      css: `body { font-family: system-ui; padding: 10px; }
button { padding: 8px 14px; border-radius: 10px; border: 1px solid #ccc; font-size: 15px; }`,
      starter: `const btn = document.querySelector("btn");
const answer = document.querySelector("#answer");

btn.addEventListener("click", () => {
  answer.textContent = "Clicked! ✅";
});`,
      hint: "When you search by id, the selector starts with <code>#</code>: <code>\"#btn\"</code>.",
      solution: `const btn = document.querySelector("#btn");
const answer = document.querySelector("#answer");

btn.addEventListener("click", () => {
  answer.textContent = "Clicked! ✅";
});`,
      test: `q("#btn").click(); await wait(30);
assert(q("#answer").textContent === "Clicked! ✅", "After the click #answer should show \\"Clicked! ✅\\"");`
    }
  },
  {
    id: "call-now", title: "The text appears without a click", emoji: "⚡", level: 2, minutes: 3,
    intro: "The \"Hello! 👋\" text should appear <b>after the button is clicked</b>. But it is already there when the page opens, and the button does nothing. Look at the parentheses!",
    exercise: {
      task: "<p><code>#answer</code> should be empty at the start, and <code>Hello! 👋</code> should appear only after the button is clicked.</p>",
      html: `<button id="btn">Say hello</button>
<p id="answer"></p>`,
      css: `body { font-family: system-ui; padding: 10px; }
button { padding: 8px 14px; border-radius: 10px; border: 1px solid #ccc; font-size: 15px; }`,
      starter: `const btn = document.querySelector("#btn");
const answer = document.querySelector("#answer");

function sayHello() {
  answer.textContent = "Hello! 👋";
}

btn.addEventListener("click", sayHello());`,
      hint: "<code>sayHello()</code> calls the function <b>right now</b>. addEventListener needs the function itself: <code>sayHello</code> (without parentheses).",
      solution: `const btn = document.querySelector("#btn");
const answer = document.querySelector("#answer");

function sayHello() {
  answer.textContent = "Hello! 👋";
}

btn.addEventListener("click", sayHello);`,
      test: `assert(q("#answer").textContent === "", "#answer should be empty at the start — the function is being called immediately");
q("#btn").click(); await wait(30);
assert(q("#answer").textContent === "Hello! 👋", "After the click \\"Hello! 👋\\" should appear");`
    }
  },
  {
    id: "foreach-map", title: "The discounted prices are undefined", emoji: "🔁", level: 2, minutes: 3,
    intro: "We needed a <b>new array</b> with 10% off every price, but the console shows <code>undefined</code>. Does the method we used return anything?",
    exercise: {
      task: "<p><code>discounted</code> → <code>[900, 1800, 2700]</code></p>",
      starter: `const prices = [1000, 2000, 3000];

const discounted = prices.forEach((p) => p * 0.9);

console.log(discounted); // should be [900, 1800, 2700]`,
      hint: "<code>forEach</code> returns nothing. To make a new array from every element, use <code>map</code>.",
      solution: `const prices = [1000, 2000, 3000];

const discounted = prices.map((p) => p * 0.9);

console.log(discounted);`,
      test: `assert(Array.isArray(discounted), "discounted should be an array, but it is: " + discounted);
assert(JSON.stringify(discounted) === "[900,1800,2700]", "discounted should be [900, 1800, 2700], but it is: " + JSON.stringify(discounted));`
    }
  },
  {
    id: "timer", title: "The stopwatch stopped at 1", emoji: "⏲️", level: 2, minutes: 3,
    intro: "The number should grow by 1 every second. But it went up only once — to 1 — and stopped. Which timer <b>repeats</b>?",
    exercise: {
      task: "<p><code>#time</code> should keep growing every second (the check waits 2 seconds).</p>",
      html: `<h2 id="time">0</h2>`,
      css: `body { font-family: system-ui; padding: 10px; }
#time { font-size: 44px; color: #7c5cff; }`,
      starter: `const time = document.querySelector("#time");
let seconds = 0;

// It should grow by 1 every second
setTimeout(() => {
  seconds++;
  time.textContent = seconds;
}, 1000);`,
      hint: "<code>setTimeout</code> runs once, <code>setInterval</code> runs again and again.",
      solution: `const time = document.querySelector("#time");
let seconds = 0;

setInterval(() => {
  seconds++;
  time.textContent = seconds;
}, 1000);`,
      test: `await wait(2300);
const n = Number(q("#time").textContent);
assert(n >= 2, "After 2 seconds it should be at least 2, but it is: " + n);`
    }
  },
  {
    id: "react-onclick", title: "React: \"Too many re-renders\"", emoji: "🌀", level: 3, minutes: 3, react: true,
    intro: "As soon as the counter opens, React shows a <b>\"Too many re-renders\"</b> error and nothing is visible. Look at what is passed to <code>onClick</code>.",
    exercise: {
      task: "<p>It should show <code>0</code> at the start and <code>1</code> after the button is clicked.</p>",
      css: `body { font-family: system-ui; padding: 10px; }
button { font-size: 16px; padding: 6px 14px; border-radius: 8px; border: 1px solid #ccc; }`,
      starter: `const { useState } = React;

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>{count}</h2>
      <button id="btn" onClick={setCount(count + 1)}>+1</button>
    </div>
  );
}`,
      hint: "<code>onClick={setCount(count + 1)}</code> changes the state on every render, which causes another render... Pass a function: <code>onClick={() =&gt; setCount(count + 1)}</code>.",
      solution: `const { useState } = React;

function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>{count}</h2>
      <button id="btn" onClick={() => setCount(count + 1)}>+1</button>
    </div>
  );
}`,
      test: `await wait(100);
const h = q("#root h2");
assert(h && h.textContent === "0", "The h2 should show 0 at the start");
q("#btn").click(); await wait(60);
assert(q("#root h2").textContent === "1", "After the click it should be 1");`
    }
  },
  {
    id: "react-mutate", title: "React: the list doesn't update", emoji: "🧊", level: 3, minutes: 4, react: true,
    intro: "When the button is clicked, \"Grape\" should be added to the list. If you check in the console, it is added to the array — but <b>the screen doesn't change</b>. How does React expect state to be updated?",
    exercise: {
      task: "<p>Every click should add a new <code>li</code> to the list.</p>",
      css: `body { font-family: system-ui; padding: 10px; }
button { font-size: 15px; padding: 6px 12px; border-radius: 8px; border: 1px solid #ccc; }`,
      starter: `const { useState } = React;

function App() {
  const [fruits, setFruits] = useState(["Apple"]);

  function add() {
    fruits.push("Grape");
    setFruits(fruits);
  }

  return (
    <div>
      <button id="btn" onClick={add}>Add a grape</button>
      <ul>
        {fruits.map((f, i) => <li key={i}>{f}</li>)}
      </ul>
    </div>
  );
}`,
      hint: "<code>push</code> changes the old array — React thinks it is \"the same array\" and doesn't re-render. Give it a new array: <code>setFruits([...fruits, \"Grape\"])</code>.",
      solution: `const { useState } = React;

function App() {
  const [fruits, setFruits] = useState(["Apple"]);

  function add() {
    setFruits([...fruits, "Grape"]);
  }

  return (
    <div>
      <button id="btn" onClick={add}>Add a grape</button>
      <ul>
        {fruits.map((f, i) => <li key={i}>{f}</li>)}
      </ul>
    </div>
  );
}`,
      test: `await wait(100);
assert(qa("#root li").length === 1, "There should be 1 li at the start");
q("#btn").click(); await wait(60);
assert(qa("#root li").length === 2, "After one click there should be 2 li elements, but there are: " + qa("#root li").length);
q("#btn").click(); await wait(60);
assert(qa("#root li").length === 3, "After two clicks there should be 3 li elements");`
    }
  },
  {
    id: "react-input", title: "React: you can't type into the input", emoji: "⌨️", level: 3, minutes: 3, react: true,
    intro: "You type letters into the input — and nothing appears! React also shows a warning in the console. What did a controlled input need?",
    exercise: {
      task: "<p>The name typed into the input should appear in the <code>&lt;h2&gt;</code>: <code>Hello, Ali!</code></p>",
      css: `body { font-family: system-ui; padding: 10px; }
input { font-size: 16px; padding: 8px; border-radius: 8px; border: 1px solid #ccc; }`,
      starter: `const { useState } = React;

function App() {
  const [name, setName] = useState("");

  return (
    <div>
      <input id="name" value={name} placeholder="Your name..." />
      <h2>Hello, {name}!</h2>
    </div>
  );
}`,
      hint: "There is a <code>value</code>, but no <code>onChange</code> to update the state: <code>onChange={(e) =&gt; setName(e.target.value)}</code>.",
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
      test: `await wait(100);
typeInto(q("#name"), "Ali"); await wait(60);
assert(q("#root h2").textContent === "Hello, Ali!", "After typing \\"Ali\\" the h2 should be \\"Hello, Ali!\\", but it is: \\"" + q("#root h2").textContent + "\\"");`
    }
  }
);
