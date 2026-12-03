// 🧠 Problems — easy level. The page and the checker are in js/problems.js.
// Every problem: the function name (fn), parameter names, statement, examples, constraints,
// a starter, hints, a solution (also used as the reference to calculate the expected answers)
// and hidden tests. A test is an array of arguments, or { gen: "..." } — JS code that builds
// big arguments (R is a seeded random helper: R.int, R.ints, R.str, R.shuffle).
window.PROBLEMS = (window.PROBLEMS || []).concat([
  {
    id: "sum",
    title: "Sum of Two Numbers",
    level: "easy",
    topics: ["Math"],
    fn: "sum",
    params: ["a", "b"],
    desc: `<p>Write a function <code>sum(a, b)</code> that <b>returns</b> the sum of two numbers.</p>
      <p>This is a warm-up to see how the checker works. Your function must <b>return</b> the answer:
      <code>console.log</code> only prints it, and the checker can't see printed text.</p>`,
    examples: [
      { args: [2, 3], out: 5 },
      { args: [-4, 10], out: 6 },
      { args: [0, 0], out: 0 }
    ],
    constraints: ["-1000 ≤ a, b ≤ 1000"],
    starter: "function sum(a, b) {\n  // your code here\n  \n}\n",
    hints: [
      "Use the <code>+</code> operator.",
      "Don't forget the word <code>return</code>: <code>return a + b;</code>"
    ],
    solution: {
      code: "function sum(a, b) {\n  return a + b;\n}",
      explain: "<p>Add the two numbers and return the result.</p>",
      time: "O(1)", space: "O(1)"
    },
    tests: [[1, 1], [-5, 5], [1000, 1000], [-1000, -1000], [7, -3], [123, 456]]
  },

  {
    id: "is-even",
    title: "Even or Odd",
    level: "easy",
    topics: ["Math"],
    fn: "isEven",
    params: ["n"],
    desc: `<p>Write a function <code>isEven(n)</code> that returns <code>true</code> if the number is even
      and <code>false</code> if it is odd.</p>`,
    examples: [
      { args: [4], out: true },
      { args: [7], out: false },
      { args: [0], out: true, why: "0 is an even number." }
    ],
    constraints: ["-10⁶ ≤ n ≤ 10⁶"],
    starter: "function isEven(n) {\n  \n}\n",
    hints: [
      "A number is even when it divides by 2 with no remainder.",
      "The remainder operator <code>%</code>: <code>n % 2</code> is <code>0</code> for even numbers. Return the comparison itself: <code>return n % 2 === 0;</code>",
      "Careful with negative numbers: <code>-3 % 2</code> is <code>-1</code>, not <code>1</code>."
    ],
    solution: {
      code: "function isEven(n) {\n  return n % 2 === 0;\n}",
      explain: "<p>An even number has no remainder when divided by 2. The comparison <code>n % 2 === 0</code> is already <code>true</code> or <code>false</code>, so return it directly — no <code>if</code> is needed.</p>",
      time: "O(1)", space: "O(1)"
    },
    tests: [[1], [2], [-3], [-8], [1000000], [999999], [-1]]
  },

  {
    id: "find-max",
    title: "Largest Number",
    level: "easy",
    topics: ["Array"],
    fn: "findMax",
    params: ["nums"],
    desc: `<p>Given an array of numbers <code>nums</code>, return the <b>largest</b> number in it.</p>
      <p>Solve it with a loop — <code>Math.max</code> is not allowed this time.</p>`,
    examples: [
      { args: [[3, 8, 1, 6]], out: 8 },
      { args: [[-5, -2, -9]], out: -2, why: "All numbers are negative, so the answer is negative too." },
      { args: [[7]], out: 7 }
    ],
    constraints: ["1 ≤ nums.length ≤ 10⁴", "-10⁵ ≤ nums[i] ≤ 10⁵"],
    starter: "function findMax(nums) {\n  \n}\n",
    forbid: [{ re: "Math\\.max", msg: "Solve it with a loop this time — without <code>Math.max</code>." }],
    hints: [
      "Keep the largest number you have seen so far in a variable.",
      "Start with <code>let max = nums[0];</code> — not with 0, because all numbers can be negative.",
      "Go through the array with <code>for (const x of nums)</code> and update <code>max</code> when <code>x &gt; max</code>."
    ],
    solution: {
      code: "function findMax(nums) {\n  let max = nums[0];\n  for (const x of nums) {\n    if (x > max) max = x;\n  }\n  return max;\n}",
      explain: "<p>Remember the biggest number seen so far. Start from the first element (not 0 — the numbers can all be negative) and compare it with every element.</p>",
      time: "O(n)", space: "O(1)"
    },
    tests: [[[1]], [[0, 0, 0]], [[-1, -1]], [[5, 4, 3, 2, 1]], [[1, 2, 3, 4, 5]], [[-100000, 100000]],
      { gen: "[R.ints(10000, -100000, 100000)]" }]
  },

  {
    id: "reverse-string",
    title: "Reverse a String",
    level: "easy",
    topics: ["String"],
    fn: "reverseString",
    params: ["s"],
    desc: `<p>Return the string <code>s</code> written backwards.</p>`,
    examples: [
      { args: ["hello"], out: "olleh" },
      { args: ["JavaScript"], out: "tpircSavaJ" },
      { args: ["a"], out: "a" }
    ],
    constraints: ["0 ≤ s.length ≤ 10⁴", "s contains letters, digits and spaces"],
    starter: "function reverseString(s) {\n  \n}\n",
    hints: [
      "Go from the last character (index <code>s.length - 1</code>) to the first and add each one to a new string.",
      "A short way: turn the string into an array, reverse it and join it back: <code>s.split(\"\").reverse().join(\"\")</code>."
    ],
    solution: {
      code: "function reverseString(s) {\n  let result = \"\";\n  for (let i = s.length - 1; i >= 0; i--) {\n    result += s[i];\n  }\n  return result;\n}",
      explain: "<p>Walk from the end of the string to the beginning and build a new string. The one-line version <code>s.split(\"\").reverse().join(\"\")</code> does the same.</p>",
      time: "O(n)", space: "O(n)"
    },
    tests: [[""], ["ab"], ["racecar"], ["Hello World"], ["12345"], [" a b "]]
  },

  {
    id: "count-vowels",
    title: "Count the Vowels",
    level: "easy",
    topics: ["String"],
    fn: "countVowels",
    params: ["s"],
    desc: `<p>Return how many vowels (<code>a e i o u</code>) the string <code>s</code> has.
      Upper-case vowels count too.</p>`,
    examples: [
      { args: ["hello"], out: 2 },
      { args: ["JavaScript"], out: 3, why: "a, a and i." },
      { args: ["sky"], out: 0 }
    ],
    constraints: ["0 ≤ s.length ≤ 10⁴"],
    starter: "function countVowels(s) {\n  \n}\n",
    hints: [
      "Make the string lower case first: <code>s.toLowerCase()</code>.",
      "For every character check <code>\"aeiou\".includes(ch)</code> and count."
    ],
    solution: {
      code: "function countVowels(s) {\n  let count = 0;\n  for (const ch of s.toLowerCase()) {\n    if (\"aeiou\".includes(ch)) count++;\n  }\n  return count;\n}",
      explain: "<p>Lower-case the string so you check only 5 letters, then count the characters that are in <code>\"aeiou\"</code>.</p>",
      time: "O(n)", space: "O(1)"
    },
    tests: [[""], ["AEIOU"], ["bcd"], ["Programming is fun"], ["UZBEKISTAN"], ["a e i o u"]]
  },

  {
    id: "fizz-buzz",
    title: "Fizz Buzz",
    level: "easy",
    topics: ["Math", "Array"],
    fn: "fizzBuzz",
    params: ["n"],
    desc: `<p>Return an array of strings for the numbers from <code>1</code> to <code>n</code>:</p>
      <ul>
        <li><code>"FizzBuzz"</code> if the number divides by 3 and by 5,</li>
        <li><code>"Fizz"</code> if it divides by 3,</li>
        <li><code>"Buzz"</code> if it divides by 5,</li>
        <li>otherwise the number itself as a string.</li>
      </ul>`,
    examples: [
      { args: [3], out: ["1", "2", "Fizz"] },
      { args: [5], out: ["1", "2", "Fizz", "4", "Buzz"] },
      { args: [15], out: ["1", "2", "Fizz", "4", "Buzz", "Fizz", "7", "8", "Fizz", "Buzz", "11", "Fizz", "13", "14", "FizzBuzz"] }
    ],
    constraints: ["1 ≤ n ≤ 10⁴"],
    starter: "function fizzBuzz(n) {\n  const result = [];\n  \n  return result;\n}\n",
    hints: [
      "Loop from 1 to n and push one string for each number.",
      "Check \"divides by 3 and 5\" first — otherwise 15 becomes just \"Fizz\".",
      "Numbers must be strings: <code>String(i)</code>."
    ],
    solution: {
      code: "function fizzBuzz(n) {\n  const result = [];\n  for (let i = 1; i <= n; i++) {\n    if (i % 15 === 0) result.push(\"FizzBuzz\");\n    else if (i % 3 === 0) result.push(\"Fizz\");\n    else if (i % 5 === 0) result.push(\"Buzz\");\n    else result.push(String(i));\n  }\n  return result;\n}",
      explain: "<p>The order of the checks matters: a number that divides by 15 also divides by 3, so check 15 (3 and 5) first.</p>",
      time: "O(n)", space: "O(n)"
    },
    tests: [[1], [2], [30], [100]]
  },

  {
    id: "counter",
    title: "Counter",
    level: "easy",
    topics: ["Closure"],
    fn: "createCounter",
    params: ["n", "calls"],
    desc: `<p>Write a function <code>createCounter(n)</code> that returns a <b>counter function</b>.
      The first call of the counter returns <code>n</code>, and every next call returns one more:
      <code>n</code>, <code>n + 1</code>, <code>n + 2</code>...</p>
      <p>This is a <b>closure</b>: the inner function remembers the variables of the outer function, even after the outer function has finished.</p>`,
    wrap: "(createCounter, n, calls) => {\n  const counter = createCounter(n);\n  const out = [];\n  for (let i = 0; i < calls; i++) out.push(counter());\n  return out;\n}",
    examples: [
      { args: [10, 3], out: [10, 11, 12], why: "counter() → 10, counter() → 11, counter() → 12" },
      { args: [-2, 5], out: [-2, -1, 0, 1, 2] }
    ],
    constraints: ["-1000 ≤ n ≤ 1000", "1 ≤ calls ≤ 1000"],
    starter: "function createCounter(n) {\n  return function () {\n    \n  };\n}\n",
    hints: [
      "<code>createCounter</code> must return a <b>function</b>.",
      "The inner function can change the variable <code>n</code> of the outer function — it is remembered between calls.",
      "Return the current value and then increase it: <code>return n++;</code>"
    ],
    solution: {
      code: "function createCounter(n) {\n  return function () {\n    return n++;\n  };\n}",
      explain: "<p>The returned function keeps a link to <code>n</code> (a closure). <code>n++</code> returns the old value and then increases <code>n</code>, so the next call returns one more.</p>",
      time: "O(1) per call", space: "O(1)"
    },
    tests: [[0, 1], [5, 1], [-1000, 3], [1000, 4], [0, 100]]
  },

  {
    id: "valid-palindrome",
    title: "Valid Palindrome",
    level: "easy",
    topics: ["String", "Two pointers"],
    fn: "isPalindrome",
    params: ["s"],
    desc: `<p>A phrase is a <b>palindrome</b> if, after making all letters lower case and removing everything that is
      not a letter or a digit, it reads the same forwards and backwards.</p>
      <p>Return <code>true</code> if <code>s</code> is a palindrome, otherwise <code>false</code>.</p>`,
    examples: [
      { args: ["A man, a plan, a canal: Panama"], out: true, why: "\"amanaplanacanalpanama\" reads the same both ways." },
      { args: ["race a car"], out: false, why: "\"raceacar\" is not the same backwards." },
      { args: [" "], out: true, why: "After cleaning, the string is empty — an empty string is a palindrome." }
    ],
    constraints: ["1 ≤ s.length ≤ 2·10⁵"],
    starter: "function isPalindrome(s) {\n  \n}\n",
    hints: [
      "Clean the string first: <code>s.toLowerCase().replace(/[^a-z0-9]/g, \"\")</code>.",
      "Two pointers: compare the first and the last character, then move both towards the middle.",
      "As soon as two characters are different, return <code>false</code>."
    ],
    solution: {
      code: "function isPalindrome(s) {\n  const clean = s.toLowerCase().replace(/[^a-z0-9]/g, \"\");\n  let left = 0;\n  let right = clean.length - 1;\n  while (left < right) {\n    if (clean[left] !== clean[right]) return false;\n    left++;\n    right--;\n  }\n  return true;\n}",
      explain: "<p>Keep only letters and digits, then compare characters from both ends. Two pointers walk towards the middle; one difference is enough to say \"no\".</p>",
      time: "O(n)", space: "O(n)"
    },
    tests: [["a"], ["ab"], ["aba"], ["Was it a car or a cat I saw?"], ["No lemon, no melon"], ["0P"], ["12321"], ["123ab321"],
      { gen: "(() => { const h = R.str(50000, 'abc'); return [h + 'x' + h.split('').reverse().join('')]; })()" }]
  },

  {
    id: "valid-anagram",
    title: "Valid Anagram",
    level: "easy",
    topics: ["String", "Hash map"],
    fn: "isAnagram",
    params: ["s", "t"],
    desc: `<p>Return <code>true</code> if <code>t</code> is an <b>anagram</b> of <code>s</code>: it uses exactly the same
      letters, the same number of times, maybe in a different order.</p>`,
    examples: [
      { args: ["anagram", "nagaram"], out: true },
      { args: ["rat", "car"], out: false },
      { args: ["listen", "silent"], out: true }
    ],
    constraints: ["1 ≤ s.length, t.length ≤ 5·10⁴", "s and t contain only lower-case English letters"],
    starter: "function isAnagram(s, t) {\n  \n}\n",
    hints: [
      "If the lengths are different, it can't be an anagram.",
      "Count every letter of <code>s</code> in an object: <code>count[ch] = (count[ch] || 0) + 1</code>.",
      "Then go through <code>t</code> and subtract. If a count goes below 0 — return <code>false</code>."
    ],
    solution: {
      code: "function isAnagram(s, t) {\n  if (s.length !== t.length) return false;\n  const count = {};\n  for (const ch of s) count[ch] = (count[ch] || 0) + 1;\n  for (const ch of t) {\n    if (!count[ch]) return false;\n    count[ch]--;\n  }\n  return true;\n}",
      explain: "<p>Count the letters of the first word, then \"spend\" them with the second word. If a letter is missing (its count is 0), the words are not anagrams. Sorting both words also works, but it is slower: O(n log n).</p>",
      time: "O(n)", space: "O(1) — at most 26 letters"
    },
    tests: [["a", "a"], ["a", "b"], ["ab", "a"], ["aacc", "ccac"], ["abc", "cba"], ["aabbcc", "abcabc"],
      { gen: "(() => { const s = R.str(50000, 'abcdefghij'); return [s, R.shuffle(s.split('')).join('')]; })()" }]
  },

  {
    id: "two-sum",
    title: "Two Sum",
    level: "easy",
    topics: ["Array", "Hash map"],
    fn: "twoSum",
    params: ["nums", "target"],
    compare: "unordered",
    desc: `<p>Given an array of numbers <code>nums</code> and a number <code>target</code>, return the <b>indexes</b>
      of the two numbers that add up to <code>target</code>.</p>
      <p>There is always exactly one answer, and you may not use the same element twice. The order of the two indexes doesn't matter.</p>`,
    examples: [
      { args: [[2, 7, 11, 15], 9], out: [0, 1], why: "nums[0] + nums[1] = 2 + 7 = 9" },
      { args: [[3, 2, 4], 6], out: [1, 2] },
      { args: [[3, 3], 6], out: [0, 1] }
    ],
    constraints: ["2 ≤ nums.length ≤ 10⁴", "-10⁹ ≤ nums[i], target ≤ 10⁹", "Exactly one answer exists"],
    starter: "function twoSum(nums, target) {\n  \n}\n",
    hints: [
      "The simple way: two loops that check every pair <code>i &lt; j</code>. It works, but it is O(n²).",
      "Faster: for every number <code>x</code> you need <code>target - x</code>. Have you already seen it?",
      "Keep a <code>Map</code>: number → its index. For every <code>nums[i]</code> first check <code>map.has(target - nums[i])</code>, then add <code>nums[i]</code>."
    ],
    solution: {
      code: "function twoSum(nums, target) {\n  const seen = new Map(); // number → index\n  for (let i = 0; i < nums.length; i++) {\n    const need = target - nums[i];\n    if (seen.has(need)) return [seen.get(need), i];\n    seen.set(nums[i], i);\n  }\n  return [];\n}",
      explain: "<p>Walk through the array once. For each number, the partner you need is <code>target - nums[i]</code>. A Map answers \"have I seen it, and where?\" in O(1). Check before adding, so an element is never paired with itself.</p>",
      time: "O(n)", space: "O(n)"
    },
    tests: [[[1, 2], 3], [[-1, -2, -3, -4, -5], -8], [[0, 4, 3, 0], 0], [[1, 5, 9, 14], 23], [[10, -10, 7, 3], 0],
      { gen: "(() => { const a = R.shuffle(Array.from({ length: 9998 }, (_, i) => 4 * (i + 1))); a.splice(R.int(0, a.length), 0, 1); a.splice(R.int(0, a.length), 0, 2); return [a, 3]; })()" }]
  },

  {
    id: "contains-duplicate",
    title: "Contains Duplicate",
    level: "easy",
    topics: ["Array", "Hash map"],
    fn: "containsDuplicate",
    params: ["nums"],
    desc: `<p>Return <code>true</code> if some value appears in the array <b>at least twice</b>, and
      <code>false</code> if every element is different.</p>`,
    examples: [
      { args: [[1, 2, 3, 1]], out: true },
      { args: [[1, 2, 3, 4]], out: false },
      { args: [[1, 1, 1, 3, 3, 4, 3, 2, 4, 2]], out: true }
    ],
    constraints: ["1 ≤ nums.length ≤ 10⁵", "-10⁹ ≤ nums[i] ≤ 10⁹"],
    starter: "function containsDuplicate(nums) {\n  \n}\n",
    hints: [
      "Comparing every pair is O(n²) — with 100 000 numbers that is 5 billion steps.",
      "A <code>Set</code> keeps only unique values.",
      "Compare <code>new Set(nums).size</code> with <code>nums.length</code>, or add the numbers one by one and stop as soon as one is already in the Set."
    ],
    solution: {
      code: "function containsDuplicate(nums) {\n  const seen = new Set();\n  for (const x of nums) {\n    if (seen.has(x)) return true;\n    seen.add(x);\n  }\n  return false;\n}",
      explain: "<p>A Set checks \"have I seen this value?\" in O(1), so one pass is enough. The loop also stops early on the first duplicate.</p>",
      time: "O(n)", space: "O(n)"
    },
    tests: [[[1]], [[1, 1]], [[0, -1, 1]], [[-5, 5, -5]], [[2, 14, 18, 22, 22]],
      { gen: "[R.shuffle(Array.from({ length: 100000 }, (_, i) => i))]" },
      { gen: "(() => { const a = R.shuffle(Array.from({ length: 100000 }, (_, i) => i)); a[50000] = a[99999]; return [a]; })()" }]
  },

  {
    id: "chunk-array",
    title: "Split an Array into Chunks",
    level: "easy",
    topics: ["Array"],
    fn: "chunk",
    params: ["arr", "size"],
    desc: `<p>Split the array <code>arr</code> into smaller arrays (chunks) of length <code>size</code>.
      The last chunk may be shorter if there are not enough elements.</p>`,
    examples: [
      { args: [[1, 2, 3, 4, 5], 2], out: [[1, 2], [3, 4], [5]] },
      { args: [[1, 9, 6, 3, 2], 3], out: [[1, 9, 6], [3, 2]] },
      { args: [[], 1], out: [], why: "An empty array has no chunks." }
    ],
    constraints: ["0 ≤ arr.length ≤ 10⁵", "1 ≤ size ≤ arr.length + 1"],
    starter: "function chunk(arr, size) {\n  \n}\n",
    hints: [
      "Loop with a step: <code>for (let i = 0; i &lt; arr.length; i += size)</code>.",
      "<code>arr.slice(i, i + size)</code> gives one chunk — <code>slice</code> stops at the end of the array by itself."
    ],
    solution: {
      code: "function chunk(arr, size) {\n  const result = [];\n  for (let i = 0; i < arr.length; i += size) {\n    result.push(arr.slice(i, i + size));\n  }\n  return result;\n}",
      explain: "<p>Jump through the array <code>size</code> elements at a time and cut a piece with <code>slice</code>. If fewer elements are left, <code>slice</code> just returns what is there.</p>",
      time: "O(n)", space: "O(n)"
    },
    tests: [[[1], 1], [[1, 2, 3], 1], [[1, 2, 3], 3], [[1, 2, 3], 4], [[8, 5, 3, 2, 6], 6], [["a", "b", "c", "d"], 2]]
  },

  {
    id: "move-zeroes",
    title: "Move Zeroes",
    level: "easy",
    topics: ["Array", "Two pointers"],
    fn: "moveZeroes",
    params: ["nums"],
    result: "arg0",
    desc: `<p>Move all <code>0</code>s to the end of the array <code>nums</code>. The other numbers must keep their order.</p>
      <p>Change the array itself (<b>in place</b>) — don't create a new array. Your function doesn't need to return anything:
      the checker looks at <code>nums</code> after your function finishes.</p>`,
    examples: [
      { args: [[0, 1, 0, 3, 12]], out: [1, 3, 12, 0, 0] },
      { args: [[0]], out: [0] }
    ],
    constraints: ["1 ≤ nums.length ≤ 10⁵"],
    starter: "function moveZeroes(nums) {\n  \n}\n",
    hints: [
      "Keep a position <code>pos</code> where the next non-zero number should go (it starts at 0).",
      "Go through the array: when a number is not 0, write it to <code>nums[pos]</code> and increase <code>pos</code>.",
      "In the end, fill the rest of the array (from <code>pos</code> to the end) with zeros."
    ],
    solution: {
      code: "function moveZeroes(nums) {\n  let pos = 0;\n  for (const x of nums) {\n    if (x !== 0) nums[pos++] = x;\n  }\n  while (pos < nums.length) nums[pos++] = 0;\n}",
      explain: "<p>Copy every non-zero number forward, to the next free position. Everything after the last copied number must be a zero.</p>",
      time: "O(n)", space: "O(1)"
    },
    tests: [[[1]], [[0, 0, 1]], [[1, 0, 0]], [[4, 2, 4, 0, 0, 3, 0, 5, 1, 0]], [[-1, 0, 0, -2]],
      { gen: "[R.ints(100000, 0, 3)]" }]
  },

  {
    id: "stock-profit",
    title: "Best Time to Buy and Sell Stock",
    level: "easy",
    topics: ["Array"],
    fn: "maxProfit",
    params: ["prices"],
    desc: `<p><code>prices[i]</code> is the price of a stock on day <code>i</code>. You can buy on one day and sell on a
      <b>later</b> day. Return the biggest profit you can make. If no profit is possible, return <code>0</code>.</p>`,
    examples: [
      { args: [[7, 1, 5, 3, 6, 4]], out: 5, why: "Buy on day 1 (price 1) and sell on day 4 (price 6): 6 - 1 = 5." },
      { args: [[7, 6, 4, 3, 1]], out: 0, why: "The price only goes down, so it's better not to buy." }
    ],
    constraints: ["1 ≤ prices.length ≤ 10⁵", "0 ≤ prices[i] ≤ 10⁴"],
    starter: "function maxProfit(prices) {\n  \n}\n",
    hints: [
      "Two loops (every buy day × every sell day) are O(n²) — too slow for 100 000 days.",
      "Go through the days once and remember the <b>lowest price so far</b>.",
      "On each day, the best profit if you sell today is <code>price - lowest</code>. Keep the biggest one."
    ],
    solution: {
      code: "function maxProfit(prices) {\n  let lowest = Infinity;\n  let best = 0;\n  for (const price of prices) {\n    if (price < lowest) lowest = price;\n    else if (price - lowest > best) best = price - lowest;\n  }\n  return best;\n}",
      explain: "<p>The best day to buy before today is simply the cheapest day so far. So one pass is enough: update the minimum and check the profit of selling today.</p>",
      time: "O(n)", space: "O(1)"
    },
    tests: [[[1]], [[1, 2]], [[2, 1]], [[3, 3, 3]], [[2, 4, 1]], [[3, 2, 6, 5, 0, 3]],
      { gen: "[R.ints(100000, 0, 10000)]" },
      { gen: "[Array.from({ length: 100000 }, (_, i) => Math.floor((100000 - i) / 10))]" }]
  },

  {
    id: "valid-parentheses",
    title: "Valid Parentheses",
    level: "easy",
    topics: ["Stack", "String"],
    fn: "isValid",
    params: ["s"],
    desc: `<p>The string <code>s</code> contains only the brackets <code>( ) [ ] { }</code>. Return <code>true</code> if it is
      <b>valid</b>:</p>
      <ul>
        <li>every opening bracket is closed by a bracket of the same type,</li>
        <li>brackets are closed in the correct order.</li>
      </ul>`,
    examples: [
      { args: ["()"], out: true },
      { args: ["()[]{}"], out: true },
      { args: ["(]"], out: false },
      { args: ["([)]"], out: false, why: "( is closed before [ is closed." },
      { args: ["{[]}"], out: true }
    ],
    constraints: ["1 ≤ s.length ≤ 10⁴"],
    starter: "function isValid(s) {\n  \n}\n",
    hints: [
      "Use an array as a <b>stack</b>: <code>push</code> every opening bracket.",
      "For a closing bracket, the last opening bracket (<code>stack.pop()</code>) must be its pair.",
      "At the end the stack must be empty — otherwise some brackets were never closed."
    ],
    solution: {
      code: "function isValid(s) {\n  const pairs = { \")\": \"(\", \"]\": \"[\", \"}\": \"{\" };\n  const stack = [];\n  for (const ch of s) {\n    if (ch === \"(\" || ch === \"[\" || ch === \"{\") stack.push(ch);\n    else if (stack.pop() !== pairs[ch]) return false;\n  }\n  return stack.length === 0;\n}",
      explain: "<p>The bracket opened last must be closed first — that is exactly how a stack works (last in, first out). If a closing bracket doesn't match the top of the stack, or the stack is not empty in the end, the string is not valid.</p>",
      time: "O(n)", space: "O(n)"
    },
    tests: [["("], [")"], ["(("], ["){"], ["[({})]"], ["(([]){})"], ["]"], ["({[)]}"],
      { gen: "['('.repeat(5000) + ')'.repeat(5000)]" }]
  },

  {
    id: "climbing-stairs",
    title: "Climbing Stairs",
    level: "easy",
    topics: ["Dynamic programming", "Recursion"],
    fn: "climbStairs",
    params: ["n"],
    desc: `<p>You are climbing a staircase with <code>n</code> steps. Each time you can climb <b>1 or 2</b> steps.
      In how many different ways can you reach the top?</p>`,
    examples: [
      { args: [2], out: 2, why: "1 + 1, or 2." },
      { args: [3], out: 3, why: "1 + 1 + 1, 1 + 2, or 2 + 1." }
    ],
    constraints: ["1 ≤ n ≤ 45"],
    starter: "function climbStairs(n) {\n  \n}\n",
    hints: [
      "To stand on step n you come either from step n − 1 or from step n − 2. So <code>ways(n) = ways(n - 1) + ways(n - 2)</code>.",
      "Plain recursion calculates the same values again and again — for n = 45 that is billions of calls.",
      "Go from the bottom up with two variables (like Fibonacci numbers), or remember the answers you already know (memoization)."
    ],
    solution: {
      code: "function climbStairs(n) {\n  let a = 1; // ways to reach the step before the previous one\n  let b = 1; // ways to reach the previous step\n  for (let i = 2; i <= n; i++) {\n    [a, b] = [b, a + b];\n  }\n  return b;\n}",
      explain: "<p>This is the Fibonacci sequence. Instead of recursion, build the answer from the bottom: every step needs only the two previous values. This is the main idea of <b>dynamic programming</b> — don't solve the same small problem twice.</p>",
      time: "O(n)", space: "O(1)"
    },
    tests: [[1], [4], [5], [10], [20], [45]]
  },

  {
    id: "binary-search",
    title: "Binary Search",
    level: "easy",
    topics: ["Binary search", "Array"],
    fn: "search",
    params: ["nums", "targets"],
    wrap: "(search, nums, targets) => targets.map((target) => search(nums, target))",
    desc: `<p>Write <code>search(nums, target)</code>. The array <code>nums</code> is sorted from small to big and has no repeated
      numbers. Return the index of <code>target</code>, or <code>-1</code> if it is not in the array.</p>
      <p>Your function must be fast — <b>O(log n)</b>: the checker calls it for many targets on a big array.</p>`,
    examples: [
      { args: [[-1, 0, 3, 5, 9, 12], [9, 2]], out: [4, -1], why: "9 is at index 4; 2 is not in the array." },
      { args: [[5], [5, 1]], out: [0, -1] }
    ],
    constraints: ["1 ≤ nums.length ≤ 10⁵", "nums is sorted, all numbers are different", "Up to 10⁵ targets"],
    starter: "function search(nums, target) {\n  \n}\n",
    hints: [
      "Look at the middle element. If it is smaller than the target, the answer can only be in the right half.",
      "Keep two borders: <code>lo = 0</code> and <code>hi = nums.length - 1</code>. While <code>lo &lt;= hi</code>: <code>mid = Math.floor((lo + hi) / 2)</code>.",
      "Each step throws away half of the array: 100 000 elements need only 17 steps. <code>indexOf</code> checks them one by one — too slow here."
    ],
    solution: {
      code: "function search(nums, target) {\n  let lo = 0;\n  let hi = nums.length - 1;\n  while (lo <= hi) {\n    const mid = Math.floor((lo + hi) / 2);\n    if (nums[mid] === target) return mid;\n    if (nums[mid] < target) lo = mid + 1;\n    else hi = mid - 1;\n  }\n  return -1;\n}",
      explain: "<p>Because the array is sorted, one comparison with the middle element tells you which half can contain the target. Halving the search area each step gives O(log n).</p>",
      time: "O(log n)", space: "O(1)"
    },
    tests: [[[1, 3], [1, 3, 2, 0, 4]], [[2, 4, 6, 8, 10], [2, 10, 6, 7]], [[-10, -5, 0, 5], [-10, -6, 5, 6]],
      { gen: "(() => { const nums = Array.from({ length: 100000 }, (_, i) => i * 3); return [nums, Array.from({ length: 100000 }, () => R.int(0, 300000))]; })()" }]
  }
]);
