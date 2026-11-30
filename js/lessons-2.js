// Lessons (part 2)
window.LESSONS = window.LESSONS || [];

window.LESSONS.push(
  // ---------------------------------------------------------------- 5
  {
    id: "conditions",
    title: "Conditions: if / else",
    emoji: "🔀",
    minutes: 9,
    project: "quiz",
    intro: "A program makes decisions just like a person: <i>\"If it rains, I take an umbrella; otherwise, I don't\"</i>. For this we use <code>if / else</code>.",
    sections: [
      {
        h: "Comparisons",
        html: "<p>A comparison always gives <code>true</code> or <code>false</code>.</p><ul><li><code>===</code> equal, <code>!==</code> not equal</li><li><code>&gt;</code> greater, <code>&lt;</code> less, <code>&gt;=</code>, <code>&lt;=</code></li></ul><p>⚠️ Always check equality with <b>three</b> signs <code>===</code> (two signs <code>==</code> mix up the types).</p>",
        code: `console.log(5 > 3);       // true
console.log(10 === 10);   // true
console.log("5" === 5);   // false (different types)
console.log("5" == 5);    // true 😬 — that's why we use ===`
      },
      {
        h: "if, else if, else",
        html: "<p>Conditions are checked from top to bottom. The first block whose condition is <code>true</code> runs, and the rest are skipped.</p>",
        code: `const score = 78;

if (score >= 86) {
  console.log("Excellent 🏆");
} else if (score >= 71) {
  console.log("Good 👍");
} else if (score >= 56) {
  console.log("Satisfactory");
} else {
  console.log("You need to retake it");
}`
      },
      {
        h: "And (&&), Or (||), Not (!)",
        html: "<ul><li><code>a &amp;&amp; b</code> — both are true</li><li><code>a || b</code> — at least one is true</li><li><code>!a</code> — the opposite</li></ul>",
        code: `const age = 19;
const hasLicense = true;

if (age >= 18 && hasLicense) {
  console.log("You can drive a car 🚗");
}

const isWeekend = !false;
console.log(isWeekend); // true`
      },
      {
        h: "A short condition: the ternary",
        html: "<p><code>condition ? ifTrue : ifFalse</code> — a one-line <code>if</code> for small decisions.</p>",
        code: `const online = true;
const status = online ? "🟢 Online" : "⚪ Offline";
console.log(status);`
      }
    ],
    real: {
      title: "Free delivery and a login check",
      html: "<p>You have seen \"Free delivery on orders over $50\" in online shops. That is a simple <code>if</code>. Login pages work with conditions too:</p>",
      code: `function deliveryPrice(sum) {
  if (sum >= 50) return 0;
  return 5;
}
console.log(deliveryPrice(70)); // 0
console.log(deliveryPrice(20)); // 5

const password = "12345";
if (password.length < 8) {
  console.warn("The password must be at least 8 characters long");
}`
    },
    exercise: {
      task: "<p>Write a function <code>grade</code>. It takes a <code>score</code> and returns:</p><ul><li>86 and above → <code>\"Excellent\"</code></li><li>71–85 → <code>\"Good\"</code></li><li>56–70 → <code>\"Satisfactory\"</code></li><li>55 and below → <code>\"Fail\"</code></li></ul>",
      starter: `function grade(score) {
  // write it with if / else if / else

}

console.log(grade(90)); // Excellent
console.log(grade(60)); // Satisfactory`,
      hint: "Start with the biggest: <code>if (score >= 86) return \"Excellent\";</code> then <code>if (score >= 71) return \"Good\";</code> and so on. At the end: <code>return \"Fail\";</code>",
      solution: `function grade(score) {
  if (score >= 86) {
    return "Excellent";
  } else if (score >= 71) {
    return "Good";
  } else if (score >= 56) {
    return "Satisfactory";
  } else {
    return "Fail";
  }
}

console.log(grade(90)); // Excellent
console.log(grade(60)); // Satisfactory`,
      test: `assert(typeof grade === "function", "The function grade was not found");
const cases = [[100, "Excellent"], [86, "Excellent"], [85, "Good"], [71, "Good"], [70, "Satisfactory"], [56, "Satisfactory"], [55, "Fail"], [0, "Fail"]];
for (const [s, expected] of cases) {
  const r = grade(s);
  assert(r === expected, "grade(" + s + ") should return \\"" + expected + "\\", but it returns: " + JSON.stringify(r));
}`
    }
  },

  // ---------------------------------------------------------------- 6
  {
    id: "arrays",
    title: "Arrays (lists)",
    emoji: "📚",
    minutes: 8,
    project: "todo",
    intro: "One box holds one thing. To store 100 products we don't create 100 variables — we use an <b>array</b> (a list).",
    sections: [
      {
        h: "Creating an array and the index",
        html: "<p>An array is written inside <code>[ ]</code>, separated by commas. Every element has an <b>index</b> (its position number), and it starts <b>from 0</b>!</p>",
        code: `const fruits = ["apple", "pomegranate", "grape"];

console.log(fruits[0]);      // apple  (the first one is 0!)
console.log(fruits[2]);      // grape
console.log(fruits.length);  // 3 elements
console.log(fruits[fruits.length - 1]); // the last one`
      },
      {
        h: "Adding and removing",
        html: "<ul><li><code>push()</code> — adds to the end</li><li><code>pop()</code> — removes the last one</li><li><code>unshift()</code> — adds to the start</li><li><code>shift()</code> — removes the first one</li></ul><p><code>const</code> lets you change what is <b>inside</b> an array — you just can't assign a completely different array.</p>",
        code: `const cart = ["bread", "milk"];
cart.push("eggs");
console.log(cart);    // ["bread","milk","eggs"]

cart.pop();
console.log(cart);    // ["bread","milk"]

cart.unshift("tea");
console.log(cart);    // ["tea","bread","milk"]`
      },
      {
        h: "Searching",
        html: "<p><code>includes()</code> — is it there (<code>true/false</code>), <code>indexOf()</code> — at which position (<code>-1</code> = not found).</p>",
        code: `const cities = ["Tashkent", "Samarkand", "Bukhara"];
console.log(cities.includes("Bukhara"));   // true
console.log(cities.indexOf("Samarkand"));  // 1
console.log(cities.indexOf("Khiva"));      // -1`
      }
    ],
    real: {
      title: "A todo list, a cart, a playlist",
      html: "<p>Almost every list around you is an array: chats in Telegram, songs on Spotify, products in a shop. For example, when you press \"Add task\", this is what actually happens:</p>",
      code: `const tasks = ["Study", "Workout"];

function addTask(text) {
  tasks.push(text);
  console.log(\`"\${text}" added. Total: \${tasks.length}\`);
}

addTask("Read a book");
addTask("Build a project");
console.log(tasks);`
    },
    exercise: {
      task: "<ol><li>Add <code>\"grape\"</code> to the end of the <code>fruits</code> array.</li><li>Put the length of the array into a variable <code>count</code> (using <code>length</code>, not by typing 3!).</li><li>Put the first element of the array into a variable <code>first</code>.</li></ol>",
      starter: `const fruits = ["apple", "pomegranate"];

// 1. add "grape"

// 2. count

// 3. first

// When you are done, remove the // on the next line:
// console.log(fruits, count, first);`,
      hint: "<code>fruits.push(\"grape\");</code>, <code>const count = fruits.length;</code>, <code>const first = fruits[0];</code>",
      solution: `const fruits = ["apple", "pomegranate"];

fruits.push("grape");
const count = fruits.length;
const first = fruits[0];

console.log(fruits, count, first);`,
      test: `assert(Array.isArray(fruits), "The fruits array was not found");
assert(fruits[fruits.length - 1] === "grape", "The last element of the array should be \\"grape\\"");
assert(fruits.length === 3, "The array should have 3 elements, but it has: " + fruits.length);
assert(count === fruits.length, "count should be equal to the length of the array");
assert(/fruits\\.length/.test(code), "Calculate count with fruits.length");
assert(first === "apple", "first should be fruits[0]");`
    }
  },

  // ---------------------------------------------------------------- 7
  {
    id: "loops",
    title: "Loops and array methods",
    emoji: "🔁",
    minutes: 10,
    project: "todo",
    intro: "Need to do the same thing with every item in a list? We don't write it 100 times by hand — a <b>loop</b> repeats it for us.",
    sections: [
      {
        h: "The for loop",
        html: "<p>The classic <code>for</code> has three parts: <code>start; condition; step</code>. While the condition is <code>true</code>, the loop keeps going.</p>",
        code: `for (let i = 1; i <= 5; i++) {
  console.log(\`Step \${i}\`);
}`
      },
      {
        h: "for...of and forEach",
        html: "<p>Convenient ways to go through the elements of an array one by one:</p>",
        code: `const names = ["Ali", "Vali", "Gani"];

for (const name of names) {
  console.log("Hello,", name);
}

names.forEach((name, index) => {
  console.log(index + 1, name);
});`
      },
      {
        h: "map — transform every element",
        html: "<p><code>map</code> makes a <b>new</b> value from every element and returns a new array.</p>",
        code: `const prices = [10, 25, 40];
const discounted = prices.map((price) => price * 0.9);
console.log(discounted); // [9, 22.5, 36]`
      },
      {
        h: "filter — pick some of them",
        html: "<p><code>filter</code> keeps only the elements that match a condition.</p>",
        code: `const ages = [12, 25, 17, 30, 8];
const adults = ages.filter((age) => age >= 18);
console.log(adults); // [25, 30]`
      },
      {
        h: "Calculating a sum",
        html: "<p>The most common task: add everything up. You can do it with a loop or with <code>reduce</code>.</p>",
        code: `const numbers = [5, 10, 15];

let sum = 0;
for (const n of numbers) {
  sum += n;
}
console.log(sum); // 30

const sum2 = numbers.reduce((acc, n) => acc + n, 0);
console.log(sum2); // 30`
      }
    ],
    real: {
      title: "Search and filters in a shop",
      html: "<p>When you click a \"Price under $100\" filter on Amazon or type a word into the search box, a <code>filter</code> is working behind the scenes:</p>",
      code: `const products = ["iPhone 15", "Samsung S24", "Xiaomi 14", "iPhone 13"];
const search = "iphone";

const found = products.filter((p) =>
  p.toLowerCase().includes(search)
);
console.log(\`\${found.length} found:\`, found);`
    },
    exercise: {
      task: "<p>With the given <code>prices</code> array:</p><ol><li><code>total</code> — the sum of all prices (with a loop or <code>reduce</code>).</li><li><code>expensive</code> — only the prices greater than <code>10000</code> (with <code>filter</code>).</li></ol>",
      starter: `const prices = [12000, 5000, 30000, 8000];

// 1. total
let total = 0;


// 2. expensive


// When you are done, remove the // on the next line:
// console.log(total, expensive);`,
      hint: "<code>for (const p of prices) { total += p; }</code> and <code>const expensive = prices.filter((p) =&gt; p &gt; 10000);</code>",
      solution: `const prices = [12000, 5000, 30000, 8000];

let total = 0;
for (const price of prices) {
  total += price;
}

const expensive = prices.filter((price) => price > 10000);

console.log(total, expensive);`,
      test: `assert(total === 55000, "total should be 55000, but it is: " + total);
assert(Array.isArray(expensive), "expensive should be an array");
assert(JSON.stringify(expensive) === "[12000,30000]", "expensive should be [12000, 30000], but it is: " + JSON.stringify(expensive));
assert(/filter/.test(code), "Use the filter method for expensive");`
    }
  },

  // ---------------------------------------------------------------- 8
  {
    id: "objects",
    title: "Objects",
    emoji: "🧱",
    minutes: 9,
    project: "quiz",
    intro: "An array is an ordered list. An <b>object</b> describes the <b>properties</b> of one thing: a user's name, age and city. Every value has a name (a key).",
    sections: [
      {
        h: "Creating an object",
        html: "<p>An object is written inside <code>{ }</code> as <code>key: value</code> pairs. You read a value with a dot.</p>",
        code: `const user = {
  name: "Sardor",
  age: 22,
  city: "Namangan",
  student: true
};

console.log(user.name);     // Sardor
console.log(user["city"]);  // Namangan (the second way)`
      },
      {
        h: "Changing and adding",
        html: "<p>To change an existing key or add a new one, you simply assign a value.</p>",
        code: `const user = { name: "Sardor", age: 22 };
user.age = 23;               // change
user.email = "s@mail.com";   // add a new key
delete user.email;           // delete
console.log(user);`
      },
      {
        h: "An array of objects",
        html: "<p>Real data very often looks like this: every element is an object.</p>",
        code: `const students = [
  { name: "Ali", score: 90 },
  { name: "Zarina", score: 75 },
  { name: "Bobur", score: 60 }
];

students.forEach((s) => console.log(\`\${s.name}: \${s.score}\`));

const topStudents = students.filter((s) => s.score >= 86);
console.log("Top students:", topStudents.map((s) => s.name));`
      },
      {
        h: "Methods — functions inside an object",
        html: "<p>An object can contain functions too. <code>this</code> means \"this object\".</p>",
        code: `const account = {
  owner: "Laylo",
  balance: 50,
  topUp(amount) {
    this.balance += amount;
    console.log(\`\${this.owner}'s balance: $\${this.balance}\`);
  }
};
account.topUp(20);`
      }
    ],
    real: {
      title: "Data that comes from a server (JSON)",
      html: "<p>When a website asks a server for products, the answer comes back exactly as objects (this format is called <b>JSON</b>). The name, price and picture on a product card are all keys of an object:</p>",
      code: `const response = '{"id":7,"name":"Laptop","price":850,"inStock":3}';
const product = JSON.parse(response); // text -> object

console.log(product.name, "-", "$" + product.price);
console.log(product.inStock > 0 ? "✅ In stock" : "❌ Sold out");`
    },
    exercise: {
      task: "<ol><li>Create a <code>product</code> object: <code>name</code> — <code>\"Phone\"</code>, <code>price</code> — <code>3000000</code>, <code>available</code> — <code>true</code>.</li><li>There is a sale: on the next line change <code>price</code> to <code>2500000</code>.</li><li>Print <code>product.name</code> and <code>product.price</code> to the console.</li></ol>",
      starter: `// 1. the product object


// 2. change the price


// 3. print it
`,
      hint: "<code>const product = { name: \"Phone\", price: 3000000, available: true };</code> then <code>product.price = 2500000;</code>",
      solution: `const product = {
  name: "Phone",
  price: 3000000,
  available: true
};

product.price = 2500000;

console.log(product.name, product.price);`,
      test: `assert(typeof product === "object" && product !== null, "The product object was not found");
assert(product.name === "Phone", "product.name should be \\"Phone\\"");
assert(product.available === true, "product.available should be true");
assert(product.price === 2500000, "price should be changed to 2500000, but it is: " + product.price);
assert(/3000000/.test(code), "First write the price as 3000000, then change it");
assert(logs.length > 0, "Print the result to the console");`
    }
  }
);
