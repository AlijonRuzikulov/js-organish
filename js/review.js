// Review questions: 3 per lesson.
// The key is the lesson key ("l:..." — JS lessons, "r:..." — React lessons).
// o — options, a — index of the correct answer, why — explanation.
window.REVIEW = {
  // ===================== JavaScript =====================
  "l:intro": [
    { q: "What is printed to the console?", code: `console.log(2 + 3);`, o: ["2 + 3", "5", "23"], a: 1,
      why: "Numbers without quotes are calculated: 2 + 3 = 5. With quotes, \"2 + 3\" would be printed as text." },
    { q: "Which line is NOT executed?", o: ['console.log("A");', '// console.log("B");', "console.log(1);"], a: 1,
      why: "A line that starts with // is a comment. The computer ignores it." },
    { q: "What is console.log used for?", o: ["To write a big heading on the page", "To see in the console what your code is doing", "To publish a website"], a: 1,
      why: "The console is a developer's notebook. Regular users don't see it." }
  ],
  "l:variables": [
    { q: "What is printed to the console?", code: `let score = 5;
score = score + 10;
console.log(score);`, o: ["5", "10", "15"], a: 2, why: "First 5, then 10 was added to it: 15." },
    { q: "What happens when this code runs?", code: `const name = "Ali";
name = "Vali";`, o: ["name becomes \"Vali\"", "An error: you can't reassign a const", "Nothing changes and there is no error"], a: 1,
      why: "const is a box that can't be reassigned. If the value has to change, use let." },
    { q: "Which variable name is correct?", o: ["2price", "total price", "totalPrice"], a: 2,
      why: "A name can't start with a digit and can't contain spaces. Several words are written in camelCase." }
  ],
  "l:types": [
    { q: "What is printed to the console?", code: `console.log("5" + 3);`, o: ["8", "53", "Error"], a: 1,
      why: "If one side is a string, + doesn't add — it glues. To convert to a number use Number(\"5\")." },
    { q: "What is printed to the console?", code: `const name = "Ali";
console.log(\`Hello, \${name}!\`);`, o: ["Hello, ${name}!", "Hello, Ali!", "Hello, name!"], a: 1,
      why: "Inside a template literal (`...`), ${...} is replaced with the value of the variable." },
    { q: "What is printed to the console?", code: `console.log(typeof true);`, o: ["true", "boolean", "string"], a: 1,
      why: "true and false have the boolean (true/false) type." }
  ],
  "l:functions": [
    { q: "What is printed to the console?", code: `function f(a, b) {
  return a * b;
}
console.log(f(3, 4));`, o: ["7", "12", "34"], a: 1, why: "f(3, 4) → 3 * 4 = 12." },
    { q: "What is printed to the console?", code: `function greet() {
  "Hello";
}
console.log(greet());`, o: ["Hello", "undefined", "Error"], a: 1,
      why: "There is no return! If a function returns nothing, the result is undefined." },
    { q: "Which one is an arrow function?", o: ["function f() {}", "const f = () => 1;", "let f = 1;"], a: 1,
      why: "An arrow function is written with the => sign." }
  ],
  "l:conditions": [
    { q: "What is printed to the console?", code: `const age = 16;
if (age >= 18) {
  console.log("Adult");
} else {
  console.log("Child");
}`, o: ["Adult", "Child", "Nothing"], a: 1, why: "16 >= 18 is false, so the else block runs." },
    { q: "What is printed to the console?", code: `console.log("5" === 5);`, o: ["true", "false", "Error"], a: 1,
      why: "=== checks the type as well as the value: a string and a number are different." },
    { q: "What is printed to the console?", code: `const a = true, b = false;
console.log(a && b, a || b);`, o: ["true true", "false true", "false false"], a: 1,
      why: "&& needs both to be true (false). || needs only one (true)." }
  ],
  "l:arrays": [
    { q: "What is printed to the console?", code: `const f = ["apple", "pomegranate", "grape"];
console.log(f[1]);`, o: ["apple", "pomegranate", "grape"], a: 1, why: "The index starts at 0: f[0] is apple, f[1] is pomegranate." },
    { q: "What is printed to the console?", code: `const a = [1, 2];
a.push(3);
console.log(a.length);`, o: ["2", "3", "4"], a: 1, why: "push adds to the end: [1, 2, 3] — 3 elements." },
    { q: "What is printed to the console?", code: `console.log(["a", "b"].indexOf("z"));`, o: ["0", "-1", "undefined"], a: 1,
      why: "If indexOf can't find the element, it returns -1." }
  ],
  "l:loops": [
    { q: "What is printed to the console?", code: `const r = [1, 2, 3].map((x) => x * 10);
console.log(r);`, o: ["[10, 20, 30]", "60", "[1, 2, 3]"], a: 0, why: "map creates a new value from every element." },
    { q: "What is printed to the console?", code: `const r = [5, 12, 8, 20].filter((x) => x > 10);
console.log(r);`, o: ["[5, 8]", "[12, 20]", "2"], a: 1, why: "filter keeps the elements that match the condition (greater than 10)." },
    { q: "What is printed to the console?", code: `let s = 0;
for (let i = 1; i <= 3; i++) {
  s += i;
}
console.log(s);`, o: ["3", "6", "123"], a: 1, why: "1 + 2 + 3 = 6." }
  ],
  "l:objects": [
    { q: "What is printed to the console?", code: `const u = { name: "Laylo", age: 20 };
console.log(u.name);`, o: ["name", "Laylo", "20"], a: 1, why: "u.name is the value of the name key." },
    { q: "What is printed to the console?", code: `const u = { name: "Ali" };
u.age = 30;
console.log(u);`, o: ['{ name: "Ali" }', '{ name: "Ali", age: 30 }', "Error: const"], a: 1,
      why: "const lets you change what is inside an object — you just can't assign a different object." },
    { q: "Turning JSON text from a server into an object:", o: ["JSON.stringify()", "JSON.parse()", "Object()"], a: 1,
      why: "parse — text → object, stringify — object → text." }
  ],
  "l:dom": [
    { q: "What does document.querySelector(\"#title\") find?", o: ['the element with class="title"', 'the element with id="title"', "all <title> tags"], a: 1,
      why: "# means id, . means class. querySelector returns the first matching element." },
    { q: "Showing text typed by a user on the page safely:", o: ["innerHTML", "textContent", "outerHTML"], a: 1,
      why: "innerHTML also runs HTML code — someone could inject harmful code (XSS)." },
    { q: "Adding the \"active\" class to an element:", o: ['el.class = "active"', 'el.classList.add("active")', 'el.addClass("active")'], a: 1,
      why: "classList.add / remove / toggle — working with classes." }
  ],
  "l:events": [
    { q: "Listening for a button click:", o: ['btn.addEventListener("click", fn)', "btn.click = fn()", 'btn.on("press", fn)'], a: 0,
      why: "addEventListener(\"event\", function)." },
    { q: "So that the page doesn't reload when a form is submitted:", o: ["e.stopPropagation()", "e.preventDefault()", "e.cancel()"], a: 1,
      why: "preventDefault stops the browser's default action." },
    { q: "What is wrong in this code?", code: `btn.addEventListener("click", greet());`, o: ["Nothing is wrong", "greet() is called immediately — write greet without parentheses", "You must write onclick, not click"], a: 1,
      why: "Parentheses call the function right away. addEventListener needs the function itself: greet." }
  ],
  "l:timers": [
    { q: "In which order is this printed?", code: `console.log("A");
setTimeout(() => console.log("B"), 0);
console.log("C");`, o: ["A B C", "A C B", "B A C"], a: 1,
      why: "The setTimeout code runs after the current code finishes, even with 0 ms." },
    { q: "Repeating every 2 seconds:", o: ["setTimeout(fn, 2)", "setInterval(fn, 2000)", "setInterval(fn, 2)"], a: 1,
      why: "Time is in milliseconds: 2 seconds = 2000 ms. Again and again — setInterval." },
    { q: "Stopping a setInterval:", o: ["stopInterval(id)", "clearInterval(id)", "setInterval(null)"], a: 1,
      why: "We pass the id returned by setInterval to clearInterval." }
  ],
  "l:storage": [
    { q: "What is printed to the console?", code: `localStorage.setItem("n", 5);
console.log(typeof localStorage.getItem("n"));`, o: ["number", "string", "undefined"], a: 1,
      why: "localStorage stores only strings — even a number turns into a string." },
    { q: "Before saving an array in localStorage:", o: ["you call JSON.parse()", "you call JSON.stringify()", "you don't need to do anything"], a: 1,
      why: "stringify turns the array into text; when reading, parse turns it back." },
    { q: "What does localStorage.getItem(\"missingKey\") return?", o: ["undefined", "null", '"" (an empty string)'], a: 1,
      why: "If the key is not found, it returns null." }
  ],

  // ===================== React =====================
  "r:intro": [
    { q: "How is a CSS class written in JSX?", o: ['class="btn"', 'className="btn"', 'css="btn"'], a: 1,
      why: "class is a reserved word in JavaScript, so JSX uses className." },
    { q: "What is the problem with this component?", code: `function App() {
  return (
    <h1>A</h1>
    <p>B</p>
  );
}`, o: ["There is no problem", "Two parent elements — wrap them in <>...</>", "You can't use h1"], a: 1,
      why: "A component returns only one parent element." },
    { q: "How does a component name start?", o: ["With a lower-case letter: header", "With a capital letter: Header", "It doesn't matter"], a: 1,
      why: "React treats lower-case tags as regular HTML tags." }
  ],
  "r:props": [
    { q: "What does <Greeting name=\"Ali\" /> show on the screen?", code: `function Greeting({ name }) {
  return <p>Hello, {name}</p>;
}`, o: ["Hello, {name}", "Hello, Ali", "Hello, name"], a: 1, why: "{name} is replaced with the value that came from props." },
    { q: "How is a number passed as a prop?", o: ['price="5000"', "price={5000}", "price=5000"], a: 1,
      why: "In quotes it becomes a string. Numbers, arrays and functions go inside { }." },
    { q: "What is inside the children prop?", o: ["All the props", "The content written between the tags", "The component's parent"], a: 1,
      why: "<Card>this part</Card> — \"this part\" goes into children." }
  ],
  "r:state": [
    { q: "Why doesn't the screen update when a regular let variable changes?", o: ["React doesn't watch it — you need useState to re-render", "let doesn't work in React at all", "It's a browser bug"], a: 0,
      why: "React re-renders a component only when its state changes." },
    { q: "What are count and setCount?", code: `const [count, setCount] = useState(5);`, o: ["Both are numbers", "The current value and the function that changes it", "Two different states"], a: 1,
      why: "useState returns a [value, setter] pair." },
    { q: "The most reliable way to add 1 to the previous value:", o: ["count++", "setCount((c) => c + 1)", "setCount = count + 1"], a: 1,
      why: "The function form always works with the latest value." }
  ],
  "r:lists": [
    { q: "To build a JSX list from an array you use:", o: ["forEach", "map", "push"], a: 1,
      why: "forEach returns nothing, while map returns a new array (of JSX elements)." },
    { q: "What is the key for?", o: ["To make the element look nicer", "So that React knows which element changed", "Only for CSS"], a: 1,
      why: "Through the key React figures out what was added to or removed from the list." },
    { q: "The best value for a key:", o: ["Math.random()", "The unique id of the data", "Always 1"], a: 1,
      why: "A key must be unique and stable. Math.random() changes on every render." }
  ],
  "r:conditional": [
    { q: "If messages = 0, what appears on the screen?", code: `{messages > 0 && <b>{messages} new</b>}`, o: ["0", "Nothing", "0 new"], a: 1,
      why: "0 > 0 is false, so the part after && is not shown." },
    { q: "What appears on the screen?", code: `{0 && <b>New</b>}`, o: ["Nothing", "0", "New"], a: 1,
      why: "Careful! 0 is a \"falsy\" value, but React still renders it. That's why you write count > 0." },
    { q: "To show one of two options inside JSX:", o: ["if / else", "condition ? A : B", "switch"], a: 1,
      why: "You can't write if inside JSX — the ternary is used." }
  ],
  "r:forms": [
    { q: "What does a controlled input need?", o: ["Only value", "value and onChange", "Only id"], a: 1,
      why: "value comes from state, and onChange updates the state." },
    { q: "Where is the text typed into an input?", o: ["e.value", "e.target.value", "e.text"], a: 1,
      why: "e.target is the element where the event happened (the input), and .value is its value." },
    { q: "If there is a value but no onChange:", o: ["Everything works", "You can't type into the input", "The page reloads"], a: 1,
      why: "The value is bound to state, but the state never changes." }
  ],
  "r:effect": [
    { q: "When does useEffect(fn, []) run?", o: ["On every render", "Once, when the component appears", "Never"], a: 1,
      why: "An empty array means no dependencies, so it runs only after the first render." },
    { q: "What is the function returned from useEffect?", o: ["An error", "A cleanup function", "A new state"], a: 1,
      why: "It stops timers and subscriptions when the component disappears." },
    { q: "Where do you load data from a server?", o: ["Inside return", "Inside useEffect", "Inside useState"], a: 1,
      why: "A server request is a side effect, so it goes inside useEffect." }
  ],
  "r:todo-app": [
    { q: "The correct way to add an item to an array in state:", o: ["todos.push(x); setTodos(todos)", "setTodos([...todos, x])", "todos[todos.length] = x"], a: 1,
      why: "React expects a new array. push changes the old array — React doesn't notice the change." },
    { q: "Removing an item from an array:", o: ["todos.filter((t) => t.id !== id)", "delete todos[id]", "todos.pop(id)"], a: 0,
      why: "filter returns a new array with everything except the removed item." },
    { q: "What does this code do?", code: `setTodos(todos.map((t) =>
  t.id === id ? { ...t, done: true } : t
));`, o: ["Deletes every task", "Marks only one task as done", "Adds a new task"], a: 1,
      why: "map goes through all of them and replaces only the one with the matching id with a new object." }
  ],
  "r:vite": [
    { q: "Creating a new React project:", o: ["npm create vite@latest", "react new app", "git create react"], a: 0,
      why: "Vite is a fast, modern project tool." },
    { q: "In which file is React connected to #root?", o: ["App.jsx", "main.jsx", "package.json"], a: 1,
      why: "main.jsx — createRoot(...).render(<App />)." },
    { q: "Before publishing the finished project:", o: ["npm run dev", "npm run build", "npm install"], a: 1,
      why: "build collects the optimized files into the dist/ folder." }
  ]
};
