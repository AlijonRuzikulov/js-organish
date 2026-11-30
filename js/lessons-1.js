// Lessons (part 1): the basics for beginners.
// Each lesson: sections — reading parts, real — an example from real projects,
// exercise — practice (test runs when "✓ Check" is pressed).
window.LESSONS = window.LESSONS || [];

window.LESSONS.push(
  // ---------------------------------------------------------------- 1
  {
    id: "intro",
    title: "What is JavaScript? console.log",
    emoji: "👋",
    minutes: 5,
    project: "counter",
    intro: "Think of a website as a person: <b>HTML</b> is the skeleton, <b>CSS</b> is the clothes and the look, and <b>JavaScript</b> is the brain. When a button is clicked and something happens, a number changes or a window opens — that is all JavaScript.",
    sections: [
      {
        h: "Your first command: console.log",
        html: "<p><code>console.log()</code> prints whatever is inside the parentheses to the <b>console</b>. The console is a developer's notebook: it shows you what your code is doing. Regular users never see it.</p><p>Text is always written inside quotes: <code>\"hello\"</code> or <code>'hello'</code>.</p>",
        code: `console.log("Hello, world!");
console.log("I am learning JavaScript");
console.log(2 + 3);`
      },
      {
        h: "Comments",
        html: "<p>Anything after <code>//</code> is a <b>comment</b> — the computer ignores it. Comments are for people: they explain what the code does.</p>",
        code: `// This line is not executed
console.log("This one is executed"); // you can also add a comment at the end of a line`
      },
      {
        h: "One command per line",
        html: "<p>The computer runs code <b>from top to bottom</b>, line by line. It is a common habit to end each command with <code>;</code>.</p>",
        code: `console.log("Step 1: I woke up");
console.log("Step 2: I had breakfast");
console.log("Step 3: I sat down to learn JS 💻");`
      }
    ],
    real: {
      title: "How do developers find bugs?",
      html: "<p>In real projects <code>console.log</code> is the most used \"detective\" tool. For example, if the cart total in an online shop is wrong, a developer logs every step to the console to find where the mistake is. Press <kbd>F12</kbd> in your browser to see the console of any website.</p>",
      code: `console.log("Added to cart: Phone");
console.log("Price:", 250);
console.warn("Only 1 left in stock!");
console.error("Payment failed");`
    },
    exercise: {
      task: "<ol><li>Print exactly <code>Hello, world!</code> to the console.</li><li>On the next line, print your name.</li></ol>",
      starter: `// Write your code here 👇
`,
      hint: "Put the text inside quotes: <code>console.log(\"Hello, world!\");</code>",
      solution: `console.log("Hello, world!");
console.log("Alijon");`,
      test: `assert(logs.includes("Hello, world!"), "The console does not show exactly \\"Hello, world!\\" (check upper/lower case and punctuation)");
assert(logs.length >= 2, "Print your name with a second console.log");`
    }
  },

  // ---------------------------------------------------------------- 2
  {
    id: "variables",
    title: "Variables: let and const",
    emoji: "📦",
    minutes: 7,
    project: "counter",
    intro: "A variable is a <b>labeled box</b>. You put data into the box and later use it by its name.",
    sections: [
      {
        h: "let — a box whose value can change",
        html: "<p>A variable created with <code>let</code> can be given a new value later.</p>",
        code: `let score = 0;
console.log(score); // 0

score = 10;          // a new value
console.log(score); // 10

score = score + 5;   // add 5 to the old value
console.log(score); // 15`
      },
      {
        h: "const — a box that can't be reassigned",
        html: "<p>A value created with <code>const</code> can't be reassigned. <b>Rule of thumb:</b> always start with <code>const</code>, and use <code>let</code> only when the value needs to change.</p>",
        code: `const name = "Dilnoza";
const birthYear = 2004;
console.log(name, birthYear);

// name = "Aziz"; // ❌ Error: you can't reassign a const`
      },
      {
        h: "Naming rules",
        html: "<ul><li>A name starts with a letter, <code>_</code> or <code>$</code> (not a digit).</li><li>No spaces. Several words are written in <b>camelCase</b>: <code>userName</code>, <code>totalPrice</code>.</li><li>Use meaningful names: <code>price</code>, not <code>x</code>.</li></ul>",
        code: `let totalPrice = 0;    // ✅ good
let itemsInCart = 3;   // ✅ good
// let 2price = 5;     // ❌ can't start with a digit
// let total price = 5; // ❌ no spaces allowed
console.log(totalPrice, itemsInCart);`
      },
      {
        h: "Shortcuts",
        html: "<p>You will see these a lot in real code: <code>+=</code>, <code>-=</code>, <code>++</code>, <code>--</code>.</p>",
        code: `let likes = 120;
likes += 1;  // likes = likes + 1
likes++;     // add 1 again
likes -= 2;  // subtract 2
console.log(likes); // 120`
      }
    ],
    real: {
      title: "Instagram \"likes\" and a shopping cart",
      html: "<p>Every website stores its data in variables. When you like a post, the <code>likes</code> variable grows by 1. In an online shop the price and the quantity are stored in variables:</p>",
      code: `const product = "Wireless earbuds";
const price = 25;
let quantity = 1;

quantity++; // the user clicked "+"
const total = price * quantity;

console.log(product, "x", quantity, "=", total, "dollars");`
    },
    exercise: {
      task: "<ol><li>Create a variable <code>name</code> with <code>const</code> and put your name in it.</li><li>Create <code>score</code> with <code>let</code>, with the value <code>10</code>.</li><li>On the next line add <code>5</code> to <code>score</code> (with <code>+=</code>).</li><li>Print <code>name</code> and <code>score</code> to the console.</li></ol>",
      starter: `// 1. name

// 2. score

// 3. add 5 to score

// 4. print them
`,
      hint: "<code>const name = \"Ali\";</code> → <code>let score = 10;</code> → <code>score += 5;</code> → <code>console.log(name, score);</code>",
      solution: `const name = "Alijon";
let score = 10;
score += 5;
console.log(name, score);`,
      test: `assert(typeof name === "string" && name.trim().length > 0, "name must be a non-empty string (inside quotes)");
assert(/const\\s+name\\b/.test(code), "Create name with const");
assert(/let\\s+score\\b/.test(code), "Create score with let");
assert(score === 15, "score should be 15, but it is: " + score);
assert(logs.length > 0, "Print the result with console.log");`
    }
  },

  // ---------------------------------------------------------------- 3
  {
    id: "types",
    title: "Data types and strings",
    emoji: "🔤",
    minutes: 8,
    project: "color-flipper",
    intro: "Different things go into the boxes: numbers, text, yes/no answers. JavaScript calls these <b>types</b>.",
    sections: [
      {
        h: "The main types",
        html: "<ul><li><b>number</b> — a number: <code>25</code>, <code>3.14</code>, <code>-7</code></li><li><b>string</b> — text: <code>\"hello\"</code></li><li><b>boolean</b> — true/false: <code>true</code> or <code>false</code></li><li><b>undefined</b> — no value has been given yet</li><li><b>null</b> — intentionally \"empty\"</li></ul><p><code>typeof</code> tells you the type of a value.</p>",
        code: `console.log(typeof 25);       // number
console.log(typeof "hello");  // string
console.log(typeof true);     // boolean
let empty;
console.log(typeof empty);    // undefined`
      },
      {
        h: "Joining strings and template literals",
        html: "<p>You can join strings with <code>+</code>. The modern way is a <b>template literal</b>: the text goes inside <code>`</code> (backtick, the key under <kbd>Esc</kbd>) and variables go inside <code>${...}</code>.</p>",
        code: `const name = "Madina";
const age = 20;

// the old way
console.log("Hi, " + name + "! You are " + age + " years old.");

// the modern way ✨
console.log(\`Hi, \${name}! You are \${age} years old.\`);
console.log(\`Next year you will be \${age + 1}\`);`
      },
      {
        h: "Watch out: \"5\" + 3",
        html: "<p>If one side is a string, <code>+</code> does not add — it <b>glues</b> them together. Values from a form are always strings, so convert them with <code>Number()</code>.</p>",
        code: `console.log("5" + 3);         // "53" 😮
console.log(Number("5") + 3); // 8 ✅
console.log("5" * 3);         // 15 (here it is converted to a number automatically)`
      },
      {
        h: "Useful things you can do with strings",
        html: "<p>Strings have their own \"methods\" — you write them after a dot.</p>",
        code: `const message = "  JavaScript Rocks  ";
console.log(message.length);         // its length
console.log(message.trim());         // removes spaces at both ends
console.log(message.toUpperCase());  // UPPER CASE
console.log(message.includes("Rocks")); // true`
      }
    ],
    real: {
      title: "A Telegram bot message and a nicely formatted price",
      html: "<p>When a bot writes \"Hi, Ali! You have 3 new orders\", that is a template literal. To show prices like <code>2,500,000</code>, developers use <code>toLocaleString</code>:</p>",
      code: `const customer = "Ali";
const orders = 3;
const price = 2500000;

console.log(\`Hi, \${customer}! You have \${orders} new orders.\`);
console.log(\`Total: \${price.toLocaleString("en-US")} UZS\`);`
    },
    exercise: {
      task: "<p>Using the given <code>name</code> and <code>messages</code> variables, create a variable <code>text</code> with a template literal:</p><p><code>Hi, Ali! You have 3 new messages.</code></p><p>The name and the number must come from the variables (don't type them by hand!). Then print <code>text</code> to the console.</p>",
      starter: `const name = "Ali";
const messages = 3;

// create text here 👇
`,
      hint: "<code>const text = `Hi, ${name}! You have ${messages} new messages.`;</code>",
      solution: `const name = "Ali";
const messages = 3;

const text = \`Hi, \${name}! You have \${messages} new messages.\`;
console.log(text);`,
      test: `assert(typeof text === "string", "The variable text was not found");
assert(text === "Hi, " + name + "! You have " + messages + " new messages.", "text is different from what we expect. Now it is: \\"" + text + "\\"");
assert(code.includes("\${name}") && code.includes("\${messages}"), "Put the name and the number in with \${name} and \${messages}");`
    }
  },

  // ---------------------------------------------------------------- 4
  {
    id: "functions",
    title: "Functions",
    emoji: "⚙️",
    minutes: 9,
    project: "calculator",
    intro: "A function is a <b>recipe</b>. You write it once and use it as many times as you like. You give it \"ingredients\" (parameters) and it gives you back a \"dish\" (a result).",
    sections: [
      {
        h: "Creating and calling a function",
        html: "<p>The word <code>function</code>, a name, parameters in parentheses, and the code to run inside <code>{ }</code>. A function runs <b>only when it is called</b>.</p>",
        code: `function greet(name) {
  console.log(\`Hello, \${name}!\`);
}

greet("Aziz");   // we call it
greet("Malika"); // and call it again`
      },
      {
        h: "return — giving back a result",
        html: "<p><code>return</code> sends a value back from the function. You can store it in a variable or use it somewhere else. Code after <code>return</code> does not run.</p>",
        code: `function square(n) {
  return n * n;
}

const result = square(7);
console.log(result);         // 49
console.log(square(3) + 1);  // 10`
      },
      {
        h: "Several parameters",
        html: "<p>Parameters are separated by commas. Their order matters.</p>",
        code: `function fullName(firstName, lastName) {
  return firstName + " " + lastName;
}
console.log(fullName("Alisher", "Navoi"));`
      },
      {
        h: "Arrow functions",
        html: "<p>In modern code functions are often written as short <b>arrow</b> functions: <code>=&gt;</code>. If the body is a single expression, you don't need <code>return</code> and <code>{ }</code>.</p>",
        code: `const double = (n) => n * 2;
const add = (a, b) => a + b;

console.log(double(21)); // 42
console.log(add(2, 3));  // 5`
      }
    ],
    real: {
      title: "Calculating the cart total",
      html: "<p>In a real project the same calculation is needed in many places: in the cart, on the order page, on the receipt. So it is moved into one function and used everywhere. If there is a bug, it is fixed in only one place.</p>",
      code: `function totalPrice(price, quantity, discountPercent = 0) {
  const sum = price * quantity;
  const discount = sum * discountPercent / 100;
  return sum - discount;
}

console.log(totalPrice(120, 2));      // 240
console.log(totalPrice(120, 2, 10));  // 216 (10% off)`
    },
    exercise: {
      task: "<p>Write a function called <code>total</code>: it takes <code>price</code> and <code>quantity</code> and <b>returns</b> their product (<code>return</code>).</p><p>For example: <code>total(1000, 3)</code> → <code>3000</code></p>",
      starter: `function total(price, quantity) {
  // return the result here
}

console.log(total(1000, 3));`,
      hint: "Inside the function write <code>return price * quantity;</code>",
      solution: `function total(price, quantity) {
  return price * quantity;
}

console.log(total(1000, 3));`,
      test: `assert(typeof total === "function", "A function named total was not found");
assert(total(1000, 3) === 3000, "total(1000, 3) should return 3000, but it returns: " + total(1000, 3));
assert(total(25000, 2) === 50000, "total(25000, 2) should return 50000");
assert(total(5, 0) === 0, "total(5, 0) should return 0");`
    }
  }
);
