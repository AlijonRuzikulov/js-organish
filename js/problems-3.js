// 🧠 Problems — hard level (see js/problems-1.js for the format).
window.PROBLEMS = (window.PROBLEMS || []).concat([
  {
    id: "trapping-rain-water",
    title: "Trapping Rain Water",
    level: "hard",
    topics: ["Two pointers", "Array"],
    fn: "trap",
    params: ["height"],
    desc: `<p><code>height</code> is a row of bars of width 1. After it rains, water stays between the bars. Return how many
      units of water are trapped.</p>`,
    examples: [
      { args: [[0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]], out: 6 },
      { args: [[4, 2, 0, 3, 2, 5]], out: 9 }
    ],
    constraints: ["1 ≤ height.length ≤ 10⁵", "0 ≤ height[i] ≤ 10⁵"],
    starter: "function trap(height) {\n  \n}\n",
    hints: [
      "The water above bar i = min(the highest bar on its left, the highest bar on its right) − <code>height[i]</code> (or 0).",
      "Looking left and right for every bar is O(n²). Compute <code>leftMax[i]</code> and <code>rightMax[i]</code> with two passes instead — O(n).",
      "Even better, two pointers from both ends: always move the side with the lower wall — its water level is already known."
    ],
    solution: {
      code: "function trap(height) {\n  let left = 0;\n  let right = height.length - 1;\n  let leftMax = 0;\n  let rightMax = 0;\n  let water = 0;\n  while (left < right) {\n    if (height[left] < height[right]) {\n      // the right side has a higher wall, so the left side decides the level\n      leftMax = Math.max(leftMax, height[left]);\n      water += leftMax - height[left];\n      left++;\n    } else {\n      rightMax = Math.max(rightMax, height[right]);\n      water += rightMax - height[right];\n      right--;\n    }\n  }\n  return water;\n}",
      explain: "<p>The water level at a bar is limited by the <b>lower</b> of the two highest walls around it. If the left bar is lower than the right one, a wall at least as high as the right bar exists on the right, so the left maximum alone decides the water above the left bar. Move that side and repeat.</p>",
      time: "O(n)", space: "O(1)"
    },
    tests: [[[1]], [[2, 0, 2]], [[3, 0, 0, 2, 0, 4]], [[5, 4, 3, 2, 1]], [[1, 2, 3, 4, 5]], [[0, 0, 0]], [[5, 2, 1, 2, 1, 5]],
      { gen: "[R.ints(100000, 0, 100000)]" }]
  },

  {
    id: "minimum-window-substring",
    title: "Minimum Window Substring",
    level: "hard",
    topics: ["Sliding window", "Hash map", "String"],
    fn: "minWindow",
    params: ["s", "t"],
    desc: `<p>Return the <b>shortest substring</b> of <code>s</code> that contains every character of <code>t</code>
      (repeated characters as many times as in <code>t</code>). If there is no such substring, return <code>""</code>.
      The answer is always unique.</p>`,
    examples: [
      { args: ["ADOBECODEBANC", "ABC"], out: "BANC" },
      { args: ["a", "a"], out: "a" },
      { args: ["a", "aa"], out: "", why: "t needs two a's, but s has only one." }
    ],
    constraints: ["1 ≤ s.length, t.length ≤ 10⁵", "Upper- and lower-case English letters"],
    starter: "function minWindow(s, t) {\n  \n}\n",
    hints: [
      "Count the characters you need from <code>t</code> (a Map).",
      "Grow the window with <code>right</code> until it contains everything; then shrink it from <code>left</code> while it still does — and remember the shortest window.",
      "Keep a number <code>missing</code> — how many characters are still needed — so you don't have to check the whole Map at every step."
    ],
    solution: {
      code: "function minWindow(s, t) {\n  const need = new Map();\n  for (const ch of t) need.set(ch, (need.get(ch) || 0) + 1);\n  let missing = t.length;\n  let bestStart = 0;\n  let bestLen = Infinity;\n  let left = 0;\n  for (let right = 0; right < s.length; right++) {\n    const ch = s[right];\n    if (need.has(ch)) {\n      if (need.get(ch) > 0) missing--;\n      need.set(ch, need.get(ch) - 1);\n    }\n    while (missing === 0) {\n      if (right - left + 1 < bestLen) {\n        bestLen = right - left + 1;\n        bestStart = left;\n      }\n      const out = s[left];\n      if (need.has(out)) {\n        need.set(out, need.get(out) + 1);\n        if (need.get(out) > 0) missing++;\n      }\n      left++;\n    }\n  }\n  return bestLen === Infinity ? \"\" : s.slice(bestStart, bestStart + bestLen);\n}",
      explain: "<p>A sliding window: <code>right</code> grows it until nothing is missing, then <code>left</code> shrinks it as long as it stays complete. Negative counts in the Map mean \"extra\" characters, which you can drop. Each index enters and leaves the window once.</p>",
      time: "O(m + n)", space: "O(k), k — different characters"
    },
    tests: [["ab", "b"], ["ab", "a"], ["aa", "aa"], ["bba", "ab"], ["cabwefgewcwaefgcf", "cae"], ["abc", "d"], ["AaBb", "ab"],
      { gen: "[R.str(50000, 'abcde') + 'xaby' + 'z' + R.str(50000, 'abcde'), 'zyx']" }]
  },

  {
    id: "largest-rectangle",
    title: "Largest Rectangle in Histogram",
    level: "hard",
    topics: ["Stack", "Array"],
    fn: "largestRectangleArea",
    params: ["heights"],
    desc: `<p><code>heights</code> are the bars of a histogram, each of width 1. Return the area of the largest rectangle
      that fits inside the histogram.</p>`,
    examples: [
      { args: [[2, 1, 5, 6, 2, 3]], out: 10, why: "The bars 5 and 6 give a rectangle of height 5 and width 2." },
      { args: [[2, 4]], out: 4 }
    ],
    constraints: ["1 ≤ heights.length ≤ 10⁵", "0 ≤ heights[i] ≤ 10⁴"],
    starter: "function largestRectangleArea(heights) {\n  \n}\n",
    hints: [
      "For every bar, the biggest rectangle with exactly its height stretches left and right until a lower bar.",
      "A <b>monotonic stack</b> finds those borders in one pass: keep the indexes of bars with increasing heights.",
      "When a lower bar comes, pop the higher bars. For each popped bar you now know its right border (the current index) and its left border (the new top of the stack)."
    ],
    solution: {
      code: "function largestRectangleArea(heights) {\n  const stack = []; // indexes, their heights increase\n  let best = 0;\n  for (let i = 0; i <= heights.length; i++) {\n    const h = i === heights.length ? 0 : heights[i]; // a 0 at the end empties the stack\n    while (stack.length && heights[stack[stack.length - 1]] >= h) {\n      const height = heights[stack.pop()];\n      const left = stack.length ? stack[stack.length - 1] + 1 : 0;\n      best = Math.max(best, height * (i - left));\n    }\n    stack.push(i);\n  }\n  return best;\n}",
      explain: "<p>The stack keeps bars that are still \"open\" — no lower bar has appeared on their right yet. A lower bar closes them: the popped bar's rectangle spans from the bar after the new stack top up to <code>i - 1</code>. Every index is pushed and popped once.</p>",
      time: "O(n)", space: "O(n)"
    },
    tests: [[[0]], [[1]], [[1, 1]], [[2, 1, 2]], [[6, 2, 5, 4, 5, 1, 6]], [[4, 2, 0, 3, 2, 5]], [[1, 2, 3, 4, 5]], [[5, 4, 3, 2, 1]],
      { gen: "[R.ints(100000, 0, 10000)]" },
      { gen: "[Array.from({ length: 100000 }, (_, i) => i % 10000)]" }]
  },

  {
    id: "sliding-window-maximum",
    title: "Sliding Window Maximum",
    level: "hard",
    topics: ["Sliding window", "Deque"],
    fn: "maxSlidingWindow",
    params: ["nums", "k"],
    desc: `<p>A window of size <code>k</code> moves over <code>nums</code> from the left to the right, one position at a
      time. Return the maximum of every window.</p>`,
    examples: [
      { args: [[1, 3, -1, -3, 5, 3, 6, 7], 3], out: [3, 3, 5, 5, 6, 7], why: "[1 3 -1] → 3, [3 -1 -3] → 3, [-1 -3 5] → 5, [-3 5 3] → 5, [5 3 6] → 6, [3 6 7] → 7" },
      { args: [[1], 1], out: [1] }
    ],
    constraints: ["1 ≤ nums.length ≤ 10⁵", "1 ≤ k ≤ nums.length"],
    starter: "function maxSlidingWindow(nums, k) {\n  \n}\n",
    hints: [
      "Finding the maximum of every window separately is O(n·k) — too slow when k is big.",
      "Keep a <b>deque</b> (an array of indexes) in which the values decrease. Its front is always the maximum of the window.",
      "Before adding index i, remove the smaller values from the back. Remove the front when it falls out of the window (<code>front &lt;= i - k</code>). Use a <code>head</code> index instead of <code>shift()</code>."
    ],
    solution: {
      code: "function maxSlidingWindow(nums, k) {\n  const deque = []; // indexes; nums[deque[...]] decrease\n  let head = 0;     // the front of the deque\n  const result = [];\n  for (let i = 0; i < nums.length; i++) {\n    while (deque.length > head && nums[deque[deque.length - 1]] <= nums[i]) deque.pop();\n    deque.push(i);\n    if (deque[head] <= i - k) head++; // the front left the window\n    if (i >= k - 1) result.push(nums[deque[head]]);\n  }\n  return result;\n}",
      explain: "<p>A smaller number to the left of a bigger one can never be a window maximum again, so it is thrown away. The deque therefore stays decreasing and its front is the answer. Every index is added and removed at most once.</p>",
      time: "O(n)", space: "O(k)"
    },
    tests: [[[1, -1], 1], [[9, 11], 2], [[4, -2], 2], [[7, 2, 4], 2], [[1, 3, 1, 2, 0, 5], 3], [[5, 4, 3, 2, 1], 2],
      { gen: "[R.ints(100000, -10000, 10000), 50000]" }]
  },

  {
    id: "longest-valid-parentheses",
    title: "Longest Valid Parentheses",
    level: "hard",
    topics: ["Stack", "String"],
    fn: "longestValidParentheses",
    params: ["s"],
    desc: `<p>The string <code>s</code> contains only <code>(</code> and <code>)</code>. Return the length of the longest part
      of it (without gaps) that is a valid bracket sequence.</p>`,
    examples: [
      { args: ["(()"], out: 2, why: "\"()\"" },
      { args: [")()())"], out: 4, why: "\"()()\"" },
      { args: [""], out: 0 }
    ],
    constraints: ["0 ≤ s.length ≤ 3·10⁴"],
    starter: "function longestValidParentheses(s) {\n  \n}\n",
    hints: [
      "Use a stack of <b>indexes</b>. Start it with <code>-1</code> — the position just before the current valid part.",
      "On <code>(</code> push its index. On <code>)</code> pop; if the stack is now empty, push the current index (it is a new border).",
      "Otherwise the current valid part has the length <code>i - stack[stack.length - 1]</code>. Keep the biggest."
    ],
    solution: {
      code: "function longestValidParentheses(s) {\n  const stack = [-1];\n  let best = 0;\n  for (let i = 0; i < s.length; i++) {\n    if (s[i] === \"(\") {\n      stack.push(i);\n    } else {\n      stack.pop();\n      if (stack.length === 0) stack.push(i); // an unmatched \")\" — a new border\n      else best = Math.max(best, i - stack[stack.length - 1]);\n    }\n  }\n  return best;\n}",
      explain: "<p>The bottom of the stack is always the index just before the current valid part (an unmatched <code>)</code>, or -1). Above it are the indexes of <code>(</code> that are still open. After a match, the distance to the new top is the length of a valid part.</p>",
      time: "O(n)", space: "O(n)"
    },
    tests: [["()"], [")("], ["()(()"], ["()(())"], ["(()())"], ["((((("], ["))))())()()(()"],
      { gen: "['()'.repeat(15000)]" },
      { gen: "[R.str(30000, '()')]" }]
  },

  {
    id: "edit-distance",
    title: "Edit Distance",
    level: "hard",
    topics: ["Dynamic programming", "String"],
    fn: "minDistance",
    params: ["word1", "word2"],
    desc: `<p>Return the fewest steps that turn <code>word1</code> into <code>word2</code>. One step is one of:</p>
      <ul><li>insert a character,</li><li>delete a character,</li><li>replace a character.</li></ul>`,
    examples: [
      { args: ["horse", "ros"], out: 3, why: "horse → rorse (replace h) → rose (delete r) → ros (delete e)" },
      { args: ["intention", "execution"], out: 5 }
    ],
    constraints: ["0 ≤ word1.length, word2.length ≤ 500", "Lower-case English letters"],
    starter: "function minDistance(word1, word2) {\n  \n}\n",
    hints: [
      "<code>dp[i][j]</code> = the fewest steps to turn the first i letters of word1 into the first j letters of word2.",
      "If <code>word1[i - 1] === word2[j - 1]</code>: <code>dp[i][j] = dp[i - 1][j - 1]</code>. Otherwise it is 1 + the minimum of insert (<code>dp[i][j - 1]</code>), delete (<code>dp[i - 1][j]</code>) and replace (<code>dp[i - 1][j - 1]</code>).",
      "The first row and column: <code>dp[i][0] = i</code> and <code>dp[0][j] = j</code> (only deleting or only inserting)."
    ],
    solution: {
      code: "function minDistance(word1, word2) {\n  const m = word1.length, n = word2.length;\n  const dp = Array.from({ length: m + 1 }, (_, i) => {\n    const row = new Array(n + 1).fill(0);\n    row[0] = i;\n    return row;\n  });\n  for (let j = 0; j <= n; j++) dp[0][j] = j;\n  for (let i = 1; i <= m; i++) {\n    for (let j = 1; j <= n; j++) {\n      if (word1[i - 1] === word2[j - 1]) dp[i][j] = dp[i - 1][j - 1];\n      else dp[i][j] = 1 + Math.min(dp[i][j - 1], dp[i - 1][j], dp[i - 1][j - 1]);\n    }\n  }\n  return dp[m][n];\n}",
      explain: "<p>Look at the last letters. If they are equal, they cost nothing. If not, the last step was an insert, a delete or a replace — try all three on smaller prefixes, which are already solved in the table. Plain recursion would solve the same prefixes millions of times.</p>",
      time: "O(m · n)", space: "O(m · n)"
    },
    tests: [["", ""], ["a", ""], ["", "abc"], ["abc", "abc"], ["kitten", "sitting"], ["sunday", "saturday"], ["abcdef", "azced"],
      { gen: "[R.str(500, 'abcd'), R.str(500, 'abcd')]" }]
  },

  {
    id: "n-queens",
    title: "N-Queens",
    level: "hard",
    topics: ["Backtracking", "Recursion"],
    fn: "totalNQueens",
    params: ["n"],
    desc: `<p>Put <code>n</code> chess queens on an <code>n × n</code> board so that no two queens attack each other (no two
      in the same row, column or diagonal). Return the number of different ways to do it.</p>`,
    examples: [
      { args: [4], out: 2 },
      { args: [1], out: 1 }
    ],
    constraints: ["1 ≤ n ≤ 10"],
    starter: "function totalNQueens(n) {\n  \n}\n",
    hints: [
      "Place the queens row by row: exactly one queen in every row (<b>backtracking</b>).",
      "In each row try every column; skip it if its column or one of its diagonals is already taken, otherwise place the queen and go to the next row.",
      "The cells of one diagonal have the same <code>row - col</code>; of the other diagonal — the same <code>row + col</code>. Keep three Sets: columns, and the two kinds of diagonals."
    ],
    solution: {
      code: "function totalNQueens(n) {\n  const cols = new Set(), diag1 = new Set(), diag2 = new Set();\n  let count = 0;\n  function place(row) {\n    if (row === n) {\n      count++;\n      return;\n    }\n    for (let col = 0; col < n; col++) {\n      if (cols.has(col) || diag1.has(row - col) || diag2.has(row + col)) continue;\n      cols.add(col); diag1.add(row - col); diag2.add(row + col);\n      place(row + 1);\n      cols.delete(col); diag1.delete(row - col); diag2.delete(row + col); // undo\n    }\n  }\n  place(0);\n  return count;\n}",
      explain: "<p><b>Backtracking</b>: build the answer step by step and undo the last step when you get stuck. Because every row gets one queen and taken columns and diagonals are skipped immediately, most of the n<sup>n</sup> placements are never tried.</p>",
      time: "O(n!)", space: "O(n)"
    },
    tests: [[2], [3], [5], [6], [7], [8], [10]]
  },

  {
    id: "word-ladder",
    title: "Word Ladder",
    level: "hard",
    topics: ["BFS", "Graph", "Hash map"],
    fn: "ladderLength",
    params: ["beginWord", "endWord", "wordList"],
    desc: `<p>Turn <code>beginWord</code> into <code>endWord</code> by changing <b>one letter at a time</b>. Every word you pass
      through (and <code>endWord</code>) must be in <code>wordList</code>. Return the number of words in the
      <b>shortest</b> such sequence (including <code>beginWord</code>), or <code>0</code> if it is impossible.</p>`,
    examples: [
      { args: ["hit", "cog", ["hot", "dot", "dog", "lot", "log", "cog"]], out: 5, why: "hit → hot → dot → dog → cog" },
      { args: ["hit", "cog", ["hot", "dot", "dog", "lot", "log"]], out: 0, why: "\"cog\" is not in the list." }
    ],
    constraints: ["1 ≤ word length ≤ 10", "1 ≤ wordList.length ≤ 5000", "All the words have the same length and only lower-case letters", "beginWord ≠ endWord"],
    starter: "function ladderLength(beginWord, endWord, wordList) {\n  \n}\n",
    hints: [
      "Think of every word as a point of a graph; two words are connected if they differ in exactly one letter.",
      "The shortest path in such a graph is found with <b>BFS</b> (breadth-first search) — a queue, level by level.",
      "To find the neighbours fast, change each letter of the word to every letter from a to z and check a <code>Set</code> of the word list. Remove a word from the Set when you visit it."
    ],
    solution: {
      code: "function ladderLength(beginWord, endWord, wordList) {\n  const words = new Set(wordList);\n  if (!words.has(endWord)) return 0;\n  const letters = \"abcdefghijklmnopqrstuvwxyz\";\n  let level = [beginWord];\n  let steps = 1;\n  words.delete(beginWord);\n  while (level.length) {\n    const next = [];\n    for (const word of level) {\n      if (word === endWord) return steps;\n      for (let i = 0; i < word.length; i++) {\n        for (const ch of letters) {\n          const candidate = word.slice(0, i) + ch + word.slice(i + 1);\n          if (words.has(candidate)) {\n            words.delete(candidate); // visited\n            next.push(candidate);\n          }\n        }\n      }\n    }\n    level = next;\n    steps++;\n  }\n  return 0;\n}",
      explain: "<p>BFS visits all words that are 1 step away, then all words 2 steps away, and so on — so the first time it reaches <code>endWord</code>, the path is the shortest. Generating neighbours by changing letters (26 · L per word) is much faster than comparing every pair of words.</p>",
      time: "O(n · L · 26)", space: "O(n)"
    },
    tests: [["a", "c", ["a", "b", "c"]], ["hot", "dog", ["hot", "dog"]], ["hot", "dog", ["hot", "dog", "dot"]], ["lost", "cost", ["most", "fist", "lost", "cost", "fish"]],
      ["talk", "tail", ["talk", "tons", "fall", "tail", "gale", "hall", "negs"]], ["red", "tax", ["ted", "tex", "red", "tax", "tad", "den", "rex", "pee"]],
      { gen: "(() => { const set = new Set(); while (set.size < 5000) set.add(R.str(5, 'abcdefgh')); const list = [...set]; return [list[0], list[4999], list]; })()" }]
  },

  {
    id: "json-stringify",
    title: "Convert to a JSON String",
    level: "hard",
    topics: ["Recursion", "String"],
    fn: "jsonStringify",
    params: ["value"],
    desc: `<p>Write <code>jsonStringify(value)</code> that works like <code>JSON.stringify(value)</code> (without extra
      spaces). <code>value</code> can be a string, a number, a boolean, <code>null</code>, an array or an object — and they
      can be nested in each other.</p>
      <p>Strings contain only letters, digits and spaces. Keep the key order of <code>Object.keys</code>.
      <code>JSON.stringify</code> is not allowed — this is how it works inside.</p>`,
    examples: [
      { args: [{ y: 1, x: 2 }], out: "{\"y\":1,\"x\":2}" },
      { args: [{ a: "str", b: -12, c: true, d: null }], out: "{\"a\":\"str\",\"b\":-12,\"c\":true,\"d\":null}" },
      { args: [[1, [2, { k: "v" }], []]], out: "[1,[2,{\"k\":\"v\"}],[]]" }
    ],
    constraints: ["The depth of nesting is at most 100", "Strings contain only letters, digits and spaces"],
    starter: "function jsonStringify(value) {\n  \n}\n",
    forbid: [{ re: "JSON\\s*\\.\\s*stringify", msg: "Write it without <code>JSON.stringify</code> — the goal is to build it yourself." }],
    hints: [
      "Check the type first: <code>null</code> → <code>\"null\"</code>; a string → put it in double quotes; a number or a boolean → <code>String(value)</code>.",
      "An array → <code>\"[\" + value.map(jsonStringify).join(\",\") + \"]\"</code> — the function calls itself (recursion).",
      "An object → for every key <code>\"\\\"\" + key + \"\\\":\" + jsonStringify(value[key])</code>, joined with commas inside <code>{ }</code>. Careful: <code>typeof null</code> is <code>\"object\"</code> and so is an array."
    ],
    solution: {
      code: "function jsonStringify(value) {\n  if (value === null) return \"null\";\n  if (typeof value === \"string\") return '\"' + value + '\"';\n  if (typeof value === \"number\" || typeof value === \"boolean\") return String(value);\n  if (Array.isArray(value)) return \"[\" + value.map(jsonStringify).join(\",\") + \"]\";\n  const parts = Object.keys(value).map((key) => '\"' + key + '\":' + jsonStringify(value[key]));\n  return \"{\" + parts.join(\",\") + \"}\";\n}",
      explain: "<p>Simple values are turned into text directly; arrays and objects call the same function for each of their items. The order of the checks matters: <code>null</code> and arrays are also of type <code>\"object\"</code>, so check them before the plain object.</p>",
      time: "O(size of the value)", space: "O(depth)"
    },
    tests: [[null], [true], [0], ["hello"], [[]], [{}], [[null, false]], [{ nested: { deeper: { x: [1, 2, 3] } } }], [{ "a b": "c d" }], [-3.5],
      [[{ a: [] }, { b: {} }, "x y", 12]]]
  }
]);
