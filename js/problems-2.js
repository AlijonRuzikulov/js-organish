// 🧠 Problems — medium level (see js/problems-1.js for the format).
window.PROBLEMS = (window.PROBLEMS || []).concat([
  {
    id: "group-anagrams",
    title: "Group Anagrams",
    level: "medium",
    topics: ["Hash map", "String", "Sorting"],
    fn: "groupAnagrams",
    params: ["strs"],
    compare: "groups",
    desc: `<p>Group the words of the array <code>strs</code> so that <b>anagrams</b> (words with the same letters) are in the
      same group. Return the groups in any order; the words inside a group can be in any order too.</p>`,
    examples: [
      { args: [["eat", "tea", "tan", "ate", "nat", "bat"]], out: [["bat"], ["nat", "tan"], ["ate", "eat", "tea"]] },
      { args: [[""]], out: [[""]] },
      { args: [["a"]], out: [["a"]] }
    ],
    constraints: ["1 ≤ strs.length ≤ 10⁴", "0 ≤ strs[i].length ≤ 100", "Only lower-case English letters"],
    starter: "function groupAnagrams(strs) {\n  \n}\n",
    hints: [
      "Two words are anagrams if their sorted letters are the same: <code>\"eat\"</code> and <code>\"tea\"</code> both become <code>\"aet\"</code>.",
      "Use a <code>Map</code>: sorted word → list of the words.",
      "<code>[...map.values()]</code> gives all the groups as an array."
    ],
    solution: {
      code: "function groupAnagrams(strs) {\n  const groups = new Map(); // sorted letters → words\n  for (const word of strs) {\n    const key = word.split(\"\").sort().join(\"\");\n    if (!groups.has(key)) groups.set(key, []);\n    groups.get(key).push(word);\n  }\n  return [...groups.values()];\n}",
      explain: "<p>Give every word a \"signature\" that is the same for all its anagrams — its letters in sorted order. Words with the same signature go into the same bucket of a Map.</p>",
      time: "O(n · k log k), k — word length", space: "O(n · k)"
    },
    tests: [[["abc", "bca", "cab", "xyz", "zyx", "q"]], [["", ""]], [["ab", "ba", "abc"]], [["listen", "silent", "enlist", "google", "gogole"]],
      { gen: "[Array.from({ length: 10000 }, () => R.str(R.int(1, 6), 'abc'))]" }]
  },

  {
    id: "top-k-frequent",
    title: "Top K Frequent Elements",
    level: "medium",
    topics: ["Hash map", "Sorting"],
    fn: "topKFrequent",
    params: ["nums", "k"],
    compare: "unordered",
    desc: `<p>Return the <code>k</code> numbers that appear most often in <code>nums</code>. The answer is always unique;
      return it in any order.</p>`,
    examples: [
      { args: [[1, 1, 1, 2, 2, 3], 2], out: [1, 2], why: "1 appears 3 times, 2 appears 2 times." },
      { args: [[1], 1], out: [1] }
    ],
    constraints: ["1 ≤ nums.length ≤ 10⁵", "1 ≤ k ≤ the number of different numbers", "The answer is unique"],
    starter: "function topKFrequent(nums, k) {\n  \n}\n",
    hints: [
      "Count how many times each number appears — a <code>Map</code> number → count.",
      "Sort the entries by their count, from big to small: <code>[...map.entries()].sort((a, b) =&gt; b[1] - a[1])</code>.",
      "Take the first k entries and return only the numbers: <code>.slice(0, k).map((e) =&gt; e[0])</code>."
    ],
    solution: {
      code: "function topKFrequent(nums, k) {\n  const count = new Map();\n  for (const x of nums) count.set(x, (count.get(x) || 0) + 1);\n  return [...count.entries()]\n    .sort((a, b) => b[1] - a[1])\n    .slice(0, k)\n    .map((entry) => entry[0]);\n}",
      explain: "<p>Count, sort by the count, take the first k. Sorting the different numbers costs O(m log m). A faster O(n) way is \"bucket sort\": put every number into a bucket by its count and read the buckets from the biggest.</p>",
      time: "O(n + m log m)", space: "O(m)"
    },
    tests: [[[4, 4, 4, 5, 5, 6], 1], [[1, 2, 2, 3, 3, 3], 3], [[-1, -1, 2], 1], [[5, 3, 5, 3, 5, 1, 1, 1, 1], 2],
      { gen: "(() => { const a = []; for (let v = 0; v < 400; v++) for (let c = 0; c <= v; c++) a.push(v); return [R.shuffle(a), 10]; })()" }]
  },

  {
    id: "product-except-self",
    title: "Product of Array Except Self",
    level: "medium",
    topics: ["Array", "Prefix sums"],
    fn: "productExceptSelf",
    params: ["nums"],
    desc: `<p>Return an array <code>answer</code> where <code>answer[i]</code> is the product of all the numbers of
      <code>nums</code> <b>except</b> <code>nums[i]</code>.</p>
      <p>Solve it in O(n) and <b>without division</b>.</p>`,
    examples: [
      { args: [[1, 2, 3, 4]], out: [24, 12, 8, 6], why: "24 = 2·3·4, 12 = 1·3·4, 8 = 1·2·4, 6 = 1·2·3" },
      { args: [[-1, 1, 0, -3, 3]], out: [0, 0, 9, 0, 0] }
    ],
    constraints: ["2 ≤ nums.length ≤ 10⁵", "-30 ≤ nums[i] ≤ 30", "Every product fits in a normal number"],
    starter: "function productExceptSelf(nums) {\n  \n}\n",
    hints: [
      "For each i the answer is (the product of everything on the <b>left</b>) × (the product of everything on the <b>right</b>).",
      "First pass, from left to right: write the left products into the answer array.",
      "Second pass, from right to left: keep one variable <code>right</code> (the product of the elements on the right) and multiply it in."
    ],
    solution: {
      code: "function productExceptSelf(nums) {\n  const n = nums.length;\n  const answer = new Array(n);\n  let left = 1;\n  for (let i = 0; i < n; i++) {\n    answer[i] = left; // product of everything before i\n    left *= nums[i];\n  }\n  let right = 1;\n  for (let i = n - 1; i >= 0; i--) {\n    answer[i] *= right; // times the product of everything after i\n    right *= nums[i];\n  }\n  return answer;\n}",
      explain: "<p>Split \"everything except me\" into \"everything before me\" and \"everything after me\". Two passes build both products without division, so zeros cause no trouble.</p>",
      time: "O(n)", space: "O(1) besides the answer"
    },
    tests: [[[2, 3]], [[0, 0]], [[1, 0]], [[5, 1, 1, 1]], [[-1, -2, -3, -4]],
      { gen: "[Array.from({ length: 100000 }, () => (R.int(0, 9) === 0 ? -1 : 1))]" }]
  },

  {
    id: "longest-substring",
    title: "Longest Substring Without Repeating Characters",
    level: "medium",
    topics: ["Sliding window", "Hash map", "String"],
    fn: "lengthOfLongestSubstring",
    params: ["s"],
    desc: `<p>Return the length of the longest <b>substring</b> (a part of the string without gaps) in which no character
      repeats.</p>`,
    examples: [
      { args: ["abcabcbb"], out: 3, why: "\"abc\" has length 3." },
      { args: ["bbbbb"], out: 1, why: "\"b\"" },
      { args: ["pwwkew"], out: 3, why: "\"wke\". \"pwke\" is not a substring — its letters are not next to each other in s." }
    ],
    constraints: ["0 ≤ s.length ≤ 5·10⁴", "s contains letters, digits, symbols and spaces"],
    starter: "function lengthOfLongestSubstring(s) {\n  \n}\n",
    hints: [
      "A <b>sliding window</b>: two borders <code>left</code> and <code>right</code>; inside the window no character repeats.",
      "Move <code>right</code> one step at a time. If the new character is already inside the window, move <code>left</code> just past its previous position.",
      "Remember the last index of every character in a <code>Map</code>."
    ],
    solution: {
      code: "function lengthOfLongestSubstring(s) {\n  const last = new Map(); // character → its last index\n  let left = 0;\n  let best = 0;\n  for (let right = 0; right < s.length; right++) {\n    const ch = s[right];\n    if (last.has(ch) && last.get(ch) >= left) left = last.get(ch) + 1;\n    last.set(ch, right);\n    best = Math.max(best, right - left + 1);\n  }\n  return best;\n}",
      explain: "<p>The window <code>[left, right]</code> never contains a repeated character. When the new character was already seen inside the window, jump <code>left</code> past that place. Each index moves only forward, so the whole thing is one pass.</p>",
      time: "O(n)", space: "O(k), k — different characters"
    },
    tests: [[""], [" "], ["au"], ["dvdf"], ["abba"], ["tmmzuxt"], ["abcdefg"],
      { gen: "[R.str(50000, 'abcdefghijklmnopqrstuvwxyz0123456789')]" }]
  },

  {
    id: "maximum-subarray",
    title: "Maximum Subarray",
    level: "medium",
    topics: ["Array", "Dynamic programming"],
    fn: "maxSubArray",
    params: ["nums"],
    desc: `<p>Find the <b>subarray</b> (a part of the array without gaps, at least one element) with the biggest sum and
      return that sum.</p>`,
    examples: [
      { args: [[-2, 1, -3, 4, -1, 2, 1, -5, 4]], out: 6, why: "[4, -1, 2, 1] has the biggest sum: 6." },
      { args: [[1]], out: 1 },
      { args: [[5, 4, -1, 7, 8]], out: 23, why: "The whole array." }
    ],
    constraints: ["1 ≤ nums.length ≤ 10⁵", "-10⁴ ≤ nums[i] ≤ 10⁴"],
    starter: "function maxSubArray(nums) {\n  \n}\n",
    hints: [
      "Checking every subarray is O(n²) or worse — too slow for 100 000 numbers.",
      "Kadane's idea: walk once and keep the best sum of a subarray that <b>ends here</b>: <code>cur = Math.max(x, cur + x)</code>.",
      "Remember the biggest <code>cur</code> you have ever had. Start from <code>nums[0]</code>, not 0 — all the numbers can be negative."
    ],
    solution: {
      code: "function maxSubArray(nums) {\n  let cur = nums[0];\n  let best = nums[0];\n  for (let i = 1; i < nums.length; i++) {\n    cur = Math.max(nums[i], cur + nums[i]); // continue, or start again here\n    best = Math.max(best, cur);\n  }\n  return best;\n}",
      explain: "<p><b>Kadane's algorithm.</b> At every element decide: is it better to continue the previous subarray or to start a new one here? If the previous sum is negative, it only makes things worse — start again.</p>",
      time: "O(n)", space: "O(1)"
    },
    tests: [[[-1]], [[-3, -1, -2]], [[2, -1, 2]], [[0, 0, 0]], [[-2, -3, 4, -1, -2, 1, 5, -3]],
      { gen: "[R.ints(100000, -10000, 10000)]" }]
  },

  {
    id: "three-sum",
    title: "3Sum",
    level: "medium",
    topics: ["Two pointers", "Sorting", "Array"],
    fn: "threeSum",
    params: ["nums"],
    compare: "groups",
    desc: `<p>Return all the <b>different</b> triplets <code>[a, b, c]</code> of elements of <code>nums</code> (at different
      indexes) with <code>a + b + c = 0</code>. The same triplet must not be repeated. The order of the triplets and of the
      numbers inside them doesn't matter.</p>`,
    examples: [
      { args: [[-1, 0, 1, 2, -1, -4]], out: [[-1, -1, 2], [-1, 0, 1]] },
      { args: [[0, 1, 1]], out: [] },
      { args: [[0, 0, 0]], out: [[0, 0, 0]] }
    ],
    constraints: ["3 ≤ nums.length ≤ 3000", "-10⁵ ≤ nums[i] ≤ 10⁵"],
    starter: "function threeSum(nums) {\n  \n}\n",
    hints: [
      "Three loops are O(n³) — 27 billion steps for 3000 numbers. Sort the array first.",
      "Fix one number <code>nums[i]</code>, then look for two others with two pointers: <code>lo = i + 1</code>, <code>hi = n - 1</code>. Sum too small → <code>lo++</code>, too big → <code>hi--</code>.",
      "Skip equal neighbours (for <code>i</code>, and after you find a triplet, for <code>lo</code> and <code>hi</code>) so you don't add the same triplet twice."
    ],
    solution: {
      code: "function threeSum(nums) {\n  nums.sort((a, b) => a - b);\n  const result = [];\n  for (let i = 0; i < nums.length - 2; i++) {\n    if (i > 0 && nums[i] === nums[i - 1]) continue; // same first number again\n    let lo = i + 1;\n    let hi = nums.length - 1;\n    while (lo < hi) {\n      const sum = nums[i] + nums[lo] + nums[hi];\n      if (sum < 0) lo++;\n      else if (sum > 0) hi--;\n      else {\n        result.push([nums[i], nums[lo], nums[hi]]);\n        while (lo < hi && nums[lo] === nums[lo + 1]) lo++;\n        while (lo < hi && nums[hi] === nums[hi - 1]) hi--;\n        lo++;\n        hi--;\n      }\n    }\n  }\n  return result;\n}",
      explain: "<p>After sorting, fixing the first number turns the rest into \"two sum in a sorted array\", which two pointers solve in one pass. Skipping equal values keeps the triplets unique without a Set.</p>",
      time: "O(n²)", space: "O(1) besides the answer"
    },
    tests: [[[0, 0, 0, 0]], [[-2, 0, 1, 1, 2]], [[1, 2, -2, -1]], [[-4, -2, -2, -2, 0, 1, 2, 2, 2, 3, 3, 4, 4, 6, 6]],
      { gen: "[R.ints(3000, -100000, 100000)]" }]
  },

  {
    id: "memoize",
    title: "Memoize",
    level: "medium",
    topics: ["Closure", "Hash map"],
    fn: "memoize",
    params: ["fnName", "calls"],
    wrap: "(memoize, fnName, calls) => {\n  let callCount = 0;\n  const fns = {\n    sum: (a, b) => a + b,\n    square: (n) => n * n\n  };\n  const memoized = memoize((...args) => {\n    callCount++;\n    return fns[fnName](...args);\n  });\n  const results = calls.map((args) => memoized(...args));\n  return { results, callCount };\n}",
    desc: `<p>Write <code>memoize(fn)</code>. It returns a new function that works like <code>fn</code>, but <b>remembers</b>
      results: when it is called again with the same arguments, it returns the saved result and doesn't call
      <code>fn</code> again.</p>
      <p>The arguments are numbers. The checker counts how many times the real <code>fn</code> was called.</p>`,
    examples: [
      { args: ["sum", [[2, 2], [2, 2], [1, 2]]], out: { results: [4, 4, 3], callCount: 2 }, why: "The second sum(2, 2) comes from memory." },
      { args: ["square", [[3], [3], [4], [3]]], out: { results: [9, 9, 16, 9], callCount: 2 } }
    ],
    constraints: ["Up to 10⁵ calls", "Arguments are integers"],
    starter: "function memoize(fn) {\n  return function (...args) {\n    \n  };\n}\n",
    hints: [
      "Keep a cache (an object or a Map) inside <code>memoize</code> — the returned function remembers it (closure).",
      "Make a key from the arguments: <code>const key = args.join(\",\")</code>.",
      "If the key is in the cache, return the saved value; otherwise call <code>fn(...args)</code>, save the result and return it."
    ],
    solution: {
      code: "function memoize(fn) {\n  const cache = new Map();\n  return function (...args) {\n    const key = args.join(\",\");\n    if (cache.has(key)) return cache.get(key);\n    const value = fn(...args);\n    cache.set(key, value);\n    return value;\n  };\n}",
      explain: "<p>The cache lives in the closure of the returned function. Use <code>cache.has(key)</code>, not <code>if (cache.get(key))</code> — a saved result can be 0, and 0 is \"falsy\".</p>",
      time: "O(1) per call", space: "O(number of different arguments)"
    },
    tests: [["sum", [[1, 2], [2, 1], [1, 2]]], ["square", [[0], [0], [0]]], ["sum", [[0, 0], [0, 0], [-1, 1], [1, -1]]],
      ["square", [[1], [2], [3], [1], [2], [3]]], ["sum", [[12, 3], [1, 23], [12, 3]]]]
  },

  {
    id: "flatten-array",
    title: "Flatten a Nested Array",
    level: "medium",
    topics: ["Recursion", "Array"],
    fn: "flatten",
    params: ["arr", "n"],
    desc: `<p>Return a <b>flattened</b> copy of the nested array <code>arr</code>: every inner array is replaced by its
      elements, but only up to depth <code>n</code>. With <code>n = 0</code> nothing changes.</p>
      <p>This is what <code>arr.flat(n)</code> does — write it yourself, without <code>.flat()</code>.</p>`,
    examples: [
      { args: [[1, 2, [3, 4], [5, [6, 7]]], 0], out: [1, 2, [3, 4], [5, [6, 7]]] },
      { args: [[1, 2, [3, 4], [5, [6, 7]]], 1], out: [1, 2, 3, 4, 5, [6, 7]] },
      { args: [[[1, [2, [3]]]], 2], out: [1, 2, [3]] }
    ],
    constraints: ["0 ≤ n ≤ 1000", "Up to 10⁵ numbers in total"],
    starter: "function flatten(arr, n) {\n  \n}\n",
    forbid: [{ re: "\\.flat\\s*\\(", msg: "Solve it without <code>.flat()</code> — the goal is to write it yourself." }],
    hints: [
      "Go through the array. A normal value goes straight into the result.",
      "If the value is an array <b>and</b> <code>n &gt; 0</code>, flatten it with depth <code>n - 1</code> (recursion!) and add all its items.",
      "<code>Array.isArray(x)</code> tells you if x is an array. <code>result.push(...items)</code> adds many items at once."
    ],
    solution: {
      code: "function flatten(arr, n) {\n  const result = [];\n  for (const x of arr) {\n    if (Array.isArray(x) && n > 0) result.push(...flatten(x, n - 1));\n    else result.push(x);\n  }\n  return result;\n}",
      explain: "<p>Recursion fits nested data well: an inner array is just a smaller version of the same problem, with one level less. When <code>n</code> reaches 0, arrays are copied as they are.</p>",
      time: "O(total number of elements)", space: "O(n) for the recursion"
    },
    tests: [[[], 1], [[[]], 1], [[1, [2], [[3]]], 1], [[1, [2], [[3]]], 5], [[[[[[1]]]]], 3], [["a", ["b", ["c"]]], 1]]
  },

  {
    id: "group-by",
    title: "Group By",
    level: "medium",
    topics: ["Hash map", "Function"],
    fn: "groupBy",
    params: ["arr", "fn"],
    code: [1],
    desc: `<p>Write <code>groupBy(arr, fn)</code>. It returns an <b>object</b>: every key is a result of <code>fn(item)</code>,
      and its value is an array of the items that gave this key, in their original order.</p>`,
    examples: [
      { args: [[{ id: "1" }, { id: "1" }, { id: "2" }], "(item) => item.id"], out: { 1: [{ id: "1" }, { id: "1" }], 2: [{ id: "2" }] } },
      { args: [[1, 2, 3, 4, 5], "(n) => (n % 2 === 0 ? \"even\" : \"odd\")"], out: { odd: [1, 3, 5], even: [2, 4] } },
      { args: [["apple", "avocado", "banana"], "(s) => s[0]"], out: { a: ["apple", "avocado"], b: ["banana"] } }
    ],
    constraints: ["0 ≤ arr.length ≤ 10⁵", "fn always returns a string"],
    starter: "function groupBy(arr, fn) {\n  \n}\n",
    hints: [
      "Start with an empty object: <code>const groups = {};</code>",
      "For every item: <code>const key = fn(item);</code>",
      "If <code>groups[key]</code> doesn't exist yet, create an empty array for it; then <code>push</code> the item."
    ],
    solution: {
      code: "function groupBy(arr, fn) {\n  const groups = {};\n  for (const item of arr) {\n    const key = fn(item);\n    if (!groups[key]) groups[key] = [];\n    groups[key].push(item);\n  }\n  return groups;\n}",
      explain: "<p>A function as an argument (a <b>callback</b>) decides the key; your code only collects the items. This is how <code>Object.groupBy</code> and lodash's <code>groupBy</code> work.</p>",
      time: "O(n)", space: "O(n)"
    },
    tests: [[[], "(x) => String(x)"], [[1, 1, 1], "(x) => String(x)"], [[[1, 2, 3], [1, 3, 5], [1, 5, 9]], "(list) => String(list[0])"],
      [["a", "bb", "cc", "ddd"], "(s) => String(s.length)"],
      { gen: "[R.ints(50000, 0, 999), '(n) => String(n % 7)']" }]
  },

  {
    id: "curry",
    title: "Curry",
    level: "medium",
    topics: ["Closure", "Function"],
    fn: "curry",
    params: ["fn", "calls"],
    code: [0],
    wrap: "(curry, fn, calls) => {\n  let f = curry(fn);\n  for (const args of calls) f = f(...args);\n  return f;\n}",
    desc: `<p>Write <code>curry(fn)</code>. The <b>curried</b> function collects arguments over one or more calls. As soon as it
      has as many arguments as <code>fn</code> expects (<code>fn.length</code>), it calls <code>fn</code> with all of them
      and returns the result.</p>
      <p>For example, with <code>sum3 = (a, b, c) =&gt; a + b + c</code>: <code>curry(sum3)(1)(2)(3)</code>,
      <code>curry(sum3)(1, 2)(3)</code> and <code>curry(sum3)(1, 2, 3)</code> all return <code>6</code>.</p>`,
    examples: [
      { args: ["(a, b, c) => a + b + c", [[1], [2], [3]]], out: 6, why: "curry(fn)(1)(2)(3)" },
      { args: ["(a, b, c) => a + b + c", [[1, 2], [3]]], out: 6, why: "curry(fn)(1, 2)(3)" },
      { args: ["(a, b) => a * b", [[4, 5]]], out: 20 }
    ],
    constraints: ["1 ≤ fn.length ≤ 5", "All the calls together pass exactly fn.length arguments"],
    starter: "function curry(fn) {\n  return function curried(...args) {\n    \n  };\n}\n",
    hints: [
      "<code>fn.length</code> is the number of parameters <code>fn</code> expects.",
      "Inside <code>curried(...args)</code>: if <code>args.length &gt;= fn.length</code>, return <code>fn(...args)</code>.",
      "Otherwise return a new function that collects more arguments: <code>(...more) =&gt; curried(...args, ...more)</code>."
    ],
    solution: {
      code: "function curry(fn) {\n  return function curried(...args) {\n    if (args.length >= fn.length) return fn(...args);\n    return (...more) => curried(...args, ...more);\n  };\n}",
      explain: "<p>Each call either has enough arguments (then call <code>fn</code>) or returns a new function that remembers the arguments so far (a closure) and waits for more.</p>",
      time: "O(number of arguments)", space: "O(number of arguments)"
    },
    tests: [["(x) => x * 2", [[21]]], ["(a, b, c, d) => a + b + c + d", [[1], [2], [3], [4]]], ["(a, b, c, d) => a + b + c + d", [[1, 2, 3, 4]]],
      ["(a, b, c) => [a, b, c]", [["x"], ["y", "z"]]], ["(a, b, c, d, e) => a * b * c * d * e", [[1, 2], [3], [4, 5]]]]
  },

  {
    id: "promise-all",
    title: "Promise All",
    level: "medium",
    topics: ["Promise", "Async"],
    fn: "promiseAll",
    params: ["functions"],
    code: [0],
    desc: `<p><code>functions</code> is an array of functions; each one returns a <b>promise</b>. Write
      <code>promiseAll(functions)</code> that returns one promise:</p>
      <ul>
        <li>it <b>resolves</b> with an array of all the results, in the same order as <code>functions</code>
          (not in the order they finish), when all the promises resolve;</li>
        <li>it <b>rejects</b> with the reason of the first promise that rejects.</li>
      </ul>
      <p>Don't use <code>Promise.all</code> — this is how it works inside.</p>`,
    examples: [
      { args: ["[() => new Promise((res) => setTimeout(() => res(5), 50))]"], out: [5] },
      { args: ["[\n  () => new Promise((res) => setTimeout(() => res(1), 60)),\n  () => new Promise((res) => setTimeout(() => res(2), 10))\n]"], out: [1, 2], why: "The second promise finishes first, but its result is still second." },
      { args: ["[() => Promise.resolve(1), () => Promise.reject(\"Error\")]"], out: { __rejected: "Error" } }
    ],
    constraints: ["0 ≤ functions.length ≤ 10", "Every promise finishes within 100 ms"],
    starter: "function promiseAll(functions) {\n  return new Promise((resolve, reject) => {\n    \n  });\n}\n",
    forbid: [{ re: "Promise\\s*\\.\\s*all(Settled)?\\b", msg: "Write it without <code>Promise.all</code> — the goal is to build it yourself." }],
    hints: [
      "Call every function: <code>functions[i]()</code> gives a promise. Use <code>.then</code> to get its value.",
      "Put each value at the <b>same index</b> in a results array: <code>results[i] = value</code>, and count how many are done.",
      "When the count equals <code>functions.length</code>, call <code>resolve(results)</code>. Pass <code>reject</code> to every <code>.catch</code>. Don't forget the empty array — resolve right away."
    ],
    solution: {
      code: "function promiseAll(functions) {\n  return new Promise((resolve, reject) => {\n    const results = new Array(functions.length);\n    let done = 0;\n    if (functions.length === 0) {\n      resolve(results);\n      return;\n    }\n    functions.forEach((fn, i) => {\n      fn()\n        .then((value) => {\n          results[i] = value; // keep the original order\n          done++;\n          if (done === functions.length) resolve(results);\n        })\n        .catch(reject); // the first rejection wins\n    });\n  });\n}",
      explain: "<p>All the promises run at the same time. A counter tells when the last one has finished, and the index <code>i</code> keeps the original order. A promise can be settled only once, so after the first <code>reject</code> the other results are ignored.</p>",
      time: "O(n)", space: "O(n)"
    },
    tests: [["[]"], ["[() => Promise.resolve(\"a\"), () => Promise.resolve(\"b\"), () => Promise.resolve(\"c\")]"],
      ["[\n  () => new Promise((res) => setTimeout(() => res(3), 30)),\n  () => Promise.resolve(1),\n  () => new Promise((res) => setTimeout(() => res(2), 10))\n]"],
      ["[\n  () => new Promise((res, rej) => setTimeout(() => rej(\"late\"), 40)),\n  () => new Promise((res, rej) => setTimeout(() => rej(\"early\"), 10))\n]"],
      ["[() => Promise.resolve(0), () => Promise.reject(new Error(\"boom\"))]"],
      ["[() => Promise.resolve([1, 2]), () => Promise.resolve({ ok: true })]"]]
  },

  {
    id: "merge-intervals",
    title: "Merge Intervals",
    level: "medium",
    topics: ["Sorting", "Array"],
    fn: "merge",
    params: ["intervals"],
    desc: `<p><code>intervals</code> is an array of intervals <code>[start, end]</code>. Merge all the overlapping intervals
      and return the result, sorted by <code>start</code>. Intervals that only touch (<code>[1, 4]</code> and
      <code>[4, 5]</code>) also merge.</p>`,
    examples: [
      { args: [[[1, 3], [2, 6], [8, 10], [15, 18]]], out: [[1, 6], [8, 10], [15, 18]], why: "[1, 3] and [2, 6] overlap → [1, 6]." },
      { args: [[[1, 4], [4, 5]]], out: [[1, 5]] },
      { args: [[[4, 7], [1, 4]]], out: [[1, 7]] }
    ],
    constraints: ["1 ≤ intervals.length ≤ 10⁴", "0 ≤ start ≤ end ≤ 10⁴"],
    starter: "function merge(intervals) {\n  \n}\n",
    hints: [
      "Sort the intervals by their start: <code>intervals.sort((a, b) =&gt; a[0] - b[0])</code>.",
      "Go through them. If an interval starts before (or exactly when) the last merged one ends, they overlap — extend the end: <code>last[1] = Math.max(last[1], end)</code>.",
      "Otherwise push it as a new interval."
    ],
    solution: {
      code: "function merge(intervals) {\n  intervals.sort((a, b) => a[0] - b[0]);\n  const result = [];\n  for (const [start, end] of intervals) {\n    const last = result[result.length - 1];\n    if (last && start <= last[1]) last[1] = Math.max(last[1], end);\n    else result.push([start, end]);\n  }\n  return result;\n}",
      explain: "<p>After sorting, intervals that can overlap stand next to each other, so you only compare each one with the last merged interval. Don't forget <code>Math.max</code>: an interval can be completely inside the previous one.</p>",
      time: "O(n log n)", space: "O(n)"
    },
    tests: [[[[1, 1]]], [[[1, 4], [0, 4]]], [[[1, 4], [2, 3]]], [[[1, 4], [0, 0]]], [[[2, 3], [4, 5], [6, 7], [8, 9], [1, 10]]], [[[1, 3], [5, 7], [3, 5]]],
      { gen: "[Array.from({ length: 10000 }, () => { const a = R.int(0, 10000), b = R.int(0, 10000); return [Math.min(a, b), Math.max(a, b)]; })]" }]
  },

  {
    id: "number-of-islands",
    title: "Number of Islands",
    level: "medium",
    topics: ["Grid", "Recursion", "BFS"],
    fn: "numIslands",
    params: ["grid"],
    desc: `<p><code>grid</code> is a map: <code>1</code> is land and <code>0</code> is water. An <b>island</b> is land
      connected up, down, left or right (not diagonally). Count the islands.</p>`,
    examples: [
      { args: [[[1, 1, 1, 1, 0], [1, 1, 0, 1, 0], [1, 1, 0, 0, 0], [0, 0, 0, 0, 0]]], out: 1 },
      { args: [[[1, 1, 0, 0, 0], [1, 1, 0, 0, 0], [0, 0, 1, 0, 0], [0, 0, 0, 1, 1]]], out: 3 }
    ],
    constraints: ["1 ≤ rows, columns ≤ 300", "grid[r][c] is 0 or 1"],
    starter: "function numIslands(grid) {\n  \n}\n",
    hints: [
      "Go through every cell. When you find land (1) that you haven't visited yet, you have found a new island — count it.",
      "Then \"sink\" the whole island: visit all the land connected to it and mark it as visited (for example, set it to 0).",
      "To visit the neighbours use recursion (DFS: call yourself for up, down, left, right) or a queue (BFS)."
    ],
    solution: {
      code: "function numIslands(grid) {\n  const rows = grid.length;\n  const cols = grid[0].length;\n  let count = 0;\n  for (let r = 0; r < rows; r++) {\n    for (let c = 0; c < cols; c++) {\n      if (grid[r][c] !== 1) continue;\n      count++;\n      // sink the whole island with a queue (BFS)\n      const queue = [[r, c]];\n      grid[r][c] = 0;\n      for (let q = 0; q < queue.length; q++) {\n        const [y, x] = queue[q];\n        for (const [dy, dx] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {\n          const ny = y + dy, nx = x + dx;\n          if (ny >= 0 && ny < rows && nx >= 0 && nx < cols && grid[ny][nx] === 1) {\n            grid[ny][nx] = 0;\n            queue.push([ny, nx]);\n          }\n        }\n      }\n    }\n  }\n  return count;\n}",
      explain: "<p>Every time you step on unvisited land, it is a new island; then you visit (and \"sink\") all of it, so it is never counted again. Every cell is visited at most once. A queue is safer than recursion for huge islands — very deep recursion can overflow the call stack.</p>",
      time: "O(rows · columns)", space: "O(rows · columns)"
    },
    tests: [[[[0]]], [[[1]]], [[[1, 0, 1, 0, 1]]], [[[1], [1], [0], [1]]], [[[1, 0, 1], [0, 1, 0], [1, 0, 1]]], [[[1, 1, 1], [1, 0, 1], [1, 1, 1]]],
      { gen: "[Array.from({ length: 300 }, () => R.ints(300, 0, 1))]" }]
  },

  {
    id: "coin-change",
    title: "Coin Change",
    level: "medium",
    topics: ["Dynamic programming"],
    fn: "coinChange",
    params: ["coins", "amount"],
    desc: `<p>You have coins of the values in <code>coins</code> (as many of each as you want). Return the <b>fewest</b> coins
      that make exactly <code>amount</code>. If it is impossible, return <code>-1</code>.</p>`,
    examples: [
      { args: [[1, 2, 5], 11], out: 3, why: "11 = 5 + 5 + 1" },
      { args: [[2], 3], out: -1 },
      { args: [[1], 0], out: 0 }
    ],
    constraints: ["1 ≤ coins.length ≤ 12", "1 ≤ coins[i] ≤ 2³¹ − 1", "0 ≤ amount ≤ 10⁴"],
    starter: "function coinChange(coins, amount) {\n  \n}\n",
    hints: [
      "Taking the biggest coin first doesn't always work: coins [1, 3, 4] and amount 6 → 4 + 1 + 1 (3 coins), but 3 + 3 needs only 2.",
      "Dynamic programming: <code>dp[x]</code> = the fewest coins for the amount x. <code>dp[0] = 0</code>, everything else starts as <code>Infinity</code>.",
      "For every x from 1 to amount and every coin c ≤ x: <code>dp[x] = Math.min(dp[x], dp[x - c] + 1)</code>. If <code>dp[amount]</code> is still Infinity, return -1."
    ],
    solution: {
      code: "function coinChange(coins, amount) {\n  const dp = new Array(amount + 1).fill(Infinity);\n  dp[0] = 0;\n  for (let x = 1; x <= amount; x++) {\n    for (const c of coins) {\n      if (c <= x && dp[x - c] + 1 < dp[x]) dp[x] = dp[x - c] + 1;\n    }\n  }\n  return dp[amount] === Infinity ? -1 : dp[amount];\n}",
      explain: "<p>The best way to pay <code>x</code> ends with some coin <code>c</code>, and before it you paid <code>x - c</code> in the best way. So the answers for small amounts build the answers for bigger ones — each amount is solved only once.</p>",
      time: "O(amount · coins)", space: "O(amount)"
    },
    tests: [[[1, 3, 4], 6], [[2, 5, 10, 1], 27], [[186, 419, 83, 408], 6249], [[3, 7], 5], [[1], 10000], [[7, 13, 29, 41, 53, 97], 9999], [[2147483647], 2]]
  },

  {
    id: "min-stack",
    title: "Min Stack",
    level: "medium",
    topics: ["Stack", "Design"],
    fn: "MinStack",
    design: true,
    params: ["operations", "values"],
    desc: `<p>Write a class <code>MinStack</code> — a stack that can also return its smallest element. Every method must
      work in <b>O(1)</b>:</p>
      <ul>
        <li><code>push(val)</code> — puts <code>val</code> on the top,</li>
        <li><code>pop()</code> — removes the top element,</li>
        <li><code>top()</code> — returns the top element,</li>
        <li><code>getMin()</code> — returns the smallest element in the stack.</li>
      </ul>
      <p>The checker creates your class and calls the methods one by one: <code>operations[i]</code> with the arguments
      <code>values[i]</code>. A method that returns nothing gives <code>null</code> in the output.</p>`,
    examples: [
      { args: [["MinStack", "push", "push", "push", "getMin", "pop", "top", "getMin"], [[], [-2], [0], [-3], [], [], [], []]], out: [null, null, null, null, -3, null, 0, -2] }
    ],
    constraints: ["Up to 10⁵ calls", "pop, top and getMin are called only when the stack is not empty"],
    starter: "class MinStack {\n  constructor() {\n    \n  }\n\n  push(val) {\n    \n  }\n\n  pop() {\n    \n  }\n\n  top() {\n    \n  }\n\n  getMin() {\n    \n  }\n}\n",
    hints: [
      "Keep a normal array for the values.",
      "Searching for the minimum on every <code>getMin</code> is O(n). Instead keep a second array: on each push, store the minimum <b>so far</b>: <code>Math.min(val, previous minimum)</code>.",
      "<code>pop</code> removes from both arrays; <code>getMin</code> is the last item of the second array."
    ],
    solution: {
      code: "class MinStack {\n  constructor() {\n    this.items = [];\n    this.mins = []; // mins[i] = the smallest of items[0..i]\n  }\n\n  push(val) {\n    this.items.push(val);\n    const min = this.mins.length ? Math.min(val, this.mins[this.mins.length - 1]) : val;\n    this.mins.push(min);\n  }\n\n  pop() {\n    this.items.pop();\n    this.mins.pop();\n  }\n\n  top() {\n    return this.items[this.items.length - 1];\n  }\n\n  getMin() {\n    return this.mins[this.mins.length - 1];\n  }\n}",
      explain: "<p>Every level of the stack remembers the minimum of everything below it. When you pop, the previous minimum is right there — nothing has to be searched again.</p>",
      time: "O(1) per method", space: "O(n)"
    },
    tests: [
      [["MinStack", "push", "getMin", "push", "getMin", "push", "getMin", "pop", "getMin", "pop", "getMin"], [[], [5], [], [3], [], [7], [], [], [], [], []]],
      [["MinStack", "push", "push", "getMin", "pop", "getMin", "top"], [[], [1], [1], [], [], [], []]],
      [["MinStack", "push", "push", "push", "getMin", "pop", "getMin", "pop", "getMin"], [[], [2], [0], [3], [], [], [], [], []]],
      { gen: "(() => { const ops = ['MinStack'], vals = [[]]; for (let i = 0; i < 50000; i++) { ops.push('push'); vals.push([R.int(-1e9, 1e9)]); } for (let i = 0; i < 50000; i++) { ops.push('getMin'); vals.push([]); } return [ops, vals]; })()" }
    ]
  },

  {
    id: "lru-cache",
    title: "LRU Cache",
    level: "medium",
    topics: ["Hash map", "Design"],
    fn: "LRUCache",
    design: true,
    params: ["operations", "values"],
    desc: `<p>Write a class <code>LRUCache</code> — a cache with a limited size that throws away the <b>Least Recently
      Used</b> key when it is full:</p>
      <ul>
        <li><code>constructor(capacity)</code> — how many keys the cache can hold,</li>
        <li><code>get(key)</code> — returns the value, or <code>-1</code> if the key is not in the cache,</li>
        <li><code>put(key, value)</code> — adds or updates the key. If there are now more than <code>capacity</code> keys,
          remove the one that was used (read or written) longest ago.</li>
      </ul>
      <p>Both methods must work in <b>O(1)</b>. The checker calls the methods like in <i>Min Stack</i>.</p>`,
    examples: [
      { args: [["LRUCache", "put", "put", "get", "put", "get", "put", "get", "get", "get"], [[2], [1, 1], [2, 2], [1], [3, 3], [2], [4, 4], [1], [3], [4]]], out: [null, null, null, 1, null, -1, null, -1, 3, 4], why: "put(3, 3) removes key 2 (key 1 was just read). put(4, 4) removes key 1." }
    ],
    constraints: ["1 ≤ capacity ≤ 5·10⁴", "Up to 10⁵ calls"],
    starter: "class LRUCache {\n  constructor(capacity) {\n    \n  }\n\n  get(key) {\n    \n  }\n\n  put(key, value) {\n    \n  }\n}\n",
    hints: [
      "A JavaScript <code>Map</code> remembers the order in which keys were added — the first key is the oldest.",
      "On <code>get</code>: if the key exists, delete it and set it again — now it is the newest.",
      "On <code>put</code>: delete the key if it exists, set it, and if <code>map.size &gt; capacity</code>, delete the oldest key: <code>map.keys().next().value</code>."
    ],
    solution: {
      code: "class LRUCache {\n  constructor(capacity) {\n    this.capacity = capacity;\n    this.map = new Map(); // the first key is the least recently used\n  }\n\n  get(key) {\n    if (!this.map.has(key)) return -1;\n    const value = this.map.get(key);\n    this.map.delete(key); // move the key to the end (the newest)\n    this.map.set(key, value);\n    return value;\n  }\n\n  put(key, value) {\n    this.map.delete(key);\n    this.map.set(key, value);\n    if (this.map.size > this.capacity) {\n      const oldest = this.map.keys().next().value;\n      this.map.delete(oldest);\n    }\n  }\n}",
      explain: "<p>A Map is a hash table that keeps insertion order. Re-inserting a key moves it to the end, so the first key is always the least recently used. In other languages this needs a hash map plus a doubly linked list.</p>",
      time: "O(1) per method", space: "O(capacity)"
    },
    tests: [
      [["LRUCache", "put", "get", "put", "get", "get"], [[1], [2, 1], [2], [3, 2], [2], [3]]],
      [["LRUCache", "put", "put", "put", "put", "get", "get"], [[2], [2, 1], [1, 1], [2, 3], [4, 1], [1], [2]]],
      [["LRUCache", "get", "put", "get", "put", "put", "get", "get"], [[2], [2], [2, 6], [1], [1, 5], [1, 2], [1], [2]]],
      { gen: "(() => { const ops = ['LRUCache'], vals = [[50000]]; for (let i = 0; i < 100000; i++) { if (R.int(0, 1)) { ops.push('put'); vals.push([R.int(0, 80000), R.int(0, 1000000)]); } else { ops.push('get'); vals.push([R.int(0, 80000)]); } } return [ops, vals]; })()" }
    ]
  }
]);
