// 💡 Suggestions for HTML and CSS — used by js/autocomplete.js.
// An editor says its language with data-lang="html" | "css" | "js" (no attribute — JavaScript).
// Inside an HTML file, <style> ... </style> counts as CSS and <script> ... </script> as JavaScript.
// An editor can also give the other files of the same page (textarea.jsoSources = () => ({ html, css, js })),
// so the lists show YOUR ids and classes: .card in CSS, class="card" in HTML, querySelector("#btn") in JS.
//
//   HTML: <  → tags · inside a tag → attributes · inside "..." → values · </ → the tag to close
//         at the start of a line: div, p, button... and Emmet: div.card, #app, ul>li*3, ! (a page skeleton)
//         typing > after <div ...> adds </div> by itself
//   CSS:  selectors (tags, your .classes and #ids, :hover, @media) → properties → values
//   JS:   querySelector("  getElementById("  classList.add("  addEventListener("  createElement("
window.JSO_AC_WEB = (function () {
  "use strict";

  const ICON = { tag: "🏷️", attr: "▫", val: "◦", sel: "🎯", emmet: "⚡", prop: "▪", mine: "📄", event: "⚡", at: "@" };
  const item = (label, insert, info, icon, from, to, extra) => Object.assign({ label, insert, info, icon, from, to }, extra || {});
  const starts = (a, b) => a.toLowerCase().startsWith(b.toLowerCase());

  // =====================================================================
  //  HTML
  // =====================================================================
  // [tag, what it is, the text to insert (optional; "|" — where the cursor goes)]
  const TAGS = [
    ["div", "a box for other elements"],
    ["p", "a paragraph of text"],
    ["h1", "the main heading"],
    ["h2", "a section heading"],
    ["h3", "a smaller heading"],
    ["span", "a piece of text inside a line"],
    ["button", "a button"],
    ["a", "a link", '<a href="|"></a>'],
    ["img", "an image", '<img src="|" alt="">'],
    ["input", "a text field", '<input type="text" placeholder="|">'],
    ["label", "a label for a field", '<label for="|"></label>'],
    ["form", "a form", "<form>\n  |\n</form>"],
    ["ul", "a list with dots", "<ul>\n  <li>|</li>\n</ul>"],
    ["ol", "a numbered list", "<ol>\n  <li>|</li>\n</ol>"],
    ["li", "a list item"],
    ["section", "a part of the page"],
    ["header", "the top of the page or of a section"],
    ["nav", "navigation links"],
    ["main", "the main content"],
    ["footer", "the bottom of the page"],
    ["article", "an article or a card"],
    ["aside", "a side panel"],
    ["h4", "a small heading"],
    ["strong", "bold, important text"],
    ["em", "italic text"],
    ["small", "small text"],
    ["br", "a line break", "<br>"],
    ["hr", "a horizontal line", "<hr>"],
    ["textarea", "a text field with many lines", '<textarea placeholder="|"></textarea>'],
    ["select", "a drop-down list", '<select>\n  <option value="|"></option>\n</select>'],
    ["option", "an item of a drop-down list", '<option value="|"></option>'],
    ["table", "a table", "<table>\n  <tr>\n    <th>|</th>\n  </tr>\n  <tr>\n    <td></td>\n  </tr>\n</table>"],
    ["tr", "a table row"],
    ["th", "a table header cell"],
    ["td", "a table cell"],
    ["script", "JavaScript code", "<script>\n  |\n</script>"],
    ["style", "CSS code", "<style>\n  |\n</style>"],
    ["link", "connect a CSS file", '<link rel="stylesheet" href="|">'],
    ["canvas", "a drawing area", '<canvas id="|" width="300" height="150"></canvas>'],
    ["video", "a video", '<video src="|" controls></video>'],
    ["audio", "a sound", '<audio src="|" controls></audio>'],
    ["iframe", "a page inside the page", '<iframe src="|"></iframe>'],
    ["code", "code inside text"],
    ["pre", "text that keeps its spaces and lines"],
    ["blockquote", "a quote"],
    ["figure", "an image with a caption", '<figure>\n  <img src="|" alt="">\n  <figcaption></figcaption>\n</figure>'],
    ["figcaption", "the caption of a figure"],
    ["details", "a block that opens and closes", "<details>\n  <summary>|</summary>\n  \n</details>"],
    ["summary", "the title of <details>"],
    ["dialog", "a modal window"],
    ["progress", "a progress bar", '<progress value="|" max="100"></progress>'],
    ["title", "the page title (on the browser tab)"],
    ["meta", "page information", '<meta name="|" content="">']
  ];
  const TAG = new Map(TAGS.map((t) => [t[0], t]));
  const VOID = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"]);
  const snippet = (name) => (TAG.get(name) && TAG.get(name)[2]) || (VOID.has(name) ? `<${name}>` : `<${name}>|</${name}>`);

  const BOILERPLATE = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>|</title>
</head>
<body>

</body>
</html>`;

  // [attribute, what it is, has a value (true) or not (false)]
  const ATTR_ALL = [
    ["class", "CSS class name(s)", true], ["id", "a unique name: #id in CSS and JS", true],
    ["style", "CSS right on this element", true], ["title", "a tooltip on mouse hover", true],
    ["hidden", "hide the element", false], ["data-", "your own data: data-id=\"5\" → el.dataset.id", true]
  ];
  const ATTR = {
    a: [["href", "where the link goes", true], ["target", "_blank — open in a new tab", true]],
    img: [["src", "the image address", true], ["alt", "text if the image does not load", true], ["width", "width", true], ["height", "height", true]],
    input: [["type", "text, number, email, password, checkbox...", true], ["placeholder", "a grey hint inside the field", true],
      ["value", "the value", true], ["name", "the name (for the form)", true], ["required", "must be filled in", false],
      ["min", "the smallest number", true], ["max", "the largest number", true], ["maxlength", "the most characters", true],
      ["checked", "ticked (checkbox, radio)", false], ["disabled", "can't be used", false], ["autofocus", "focused when the page opens", false]],
    button: [["type", "button, submit or reset", true], ["disabled", "can't be clicked", false]],
    label: [["for", "the id of its field", true]],
    form: [["action", "where the form is sent", true], ["method", "get or post", true]],
    textarea: [["placeholder", "a grey hint", true], ["rows", "number of lines", true], ["name", "the name (for the form)", true], ["maxlength", "the most characters", true]],
    select: [["name", "the name (for the form)", true], ["multiple", "choose many", false]],
    option: [["value", "the value", true], ["selected", "chosen at the start", false]],
    link: [["rel", "stylesheet — a CSS file", true], ["href", "the file address", true]],
    script: [["src", "a JS file", true], ["defer", "run after the page is ready", false], ["type", "module — modern JS file", true]],
    video: [["src", "the video address", true], ["controls", "show play / pause buttons", false], ["autoplay", "start by itself", false], ["muted", "no sound", false], ["loop", "play again and again", false]],
    audio: [["src", "the sound address", true], ["controls", "show play / pause buttons", false], ["autoplay", "start by itself", false], ["loop", "play again and again", false]],
    canvas: [["width", "width in pixels", true], ["height", "height in pixels", true]],
    iframe: [["src", "the page address", true], ["width", "width", true], ["height", "height", true]],
    td: [["colspan", "spread over several columns", true], ["rowspan", "spread over several rows", true]],
    th: [["colspan", "spread over several columns", true], ["rowspan", "spread over several rows", true]],
    progress: [["value", "how much is done", true], ["max", "the total", true]],
    meta: [["name", "description, viewport...", true], ["content", "the value", true], ["charset", "UTF-8", true]],
    html: [["lang", "the language of the page", true]]
  };
  const INPUT_TYPES = [["text", "any text"], ["number", "a number"], ["email", "an email address"], ["password", "hidden characters"],
    ["checkbox", "a tick box"], ["radio", "one choice of several"], ["range", "a slider"], ["date", "a date"], ["color", "a colour picker"],
    ["file", "choose a file"], ["search", "a search field"], ["tel", "a phone number"], ["submit", "a send button"]];
  const ATTR_VALUES = {
    target: [["_blank", "open in a new tab"], ["_self", "open in the same tab"]],
    rel: [["stylesheet", "a CSS file"], ["noopener", "safe for _blank links"]],
    method: [["post", "send data (forms)"], ["get", "add the data to the address"]],
    lang: [["en", "English"], ["uz", "Uzbek"], ["ru", "Russian"]],
    charset: [["UTF-8", "every language and emoji"]],
    name: [["viewport", "for phones"], ["description", "the page description for Google"]],
    content: [["width=device-width, initial-scale=1.0", "for phones"]]
  };

  // ids, classes and tags of the page
  function namesOf(src) {
    const html = src.html || "", css = src.css || "";
    const ids = new Set(), classes = new Set(), tags = new Set(), cssClasses = new Set();
    html.replace(/\bid\s*=\s*["']([^"']+)["']/g, (_, x) => ids.add(x.trim()));
    html.replace(/\bclass\s*=\s*["']([^"']*)["']/g, (_, x) => x.split(/\s+/).forEach((c) => c && classes.add(c)));
    html.replace(/<([a-zA-Z][\w-]*)/g, (_, x) => tags.add(x.toLowerCase()));
    const styles = (html.match(/<style\b[^>]*>[\s\S]*?(?:<\/style>|$)/gi) || []).join("\n");
    (css + "\n" + styles).replace(/\/\*[\s\S]*?\*\//g, "").replace(/url\([^)]*\)/g, "")
      .replace(/\.(-?[A-Za-z_][\w-]*)/g, (_, x) => cssClasses.add(x));
    return { ids, classes, tags, cssClasses };
  }

  // the tags that are still open before this point: ["body", "div", "ul"]
  function openTags(text) {
    const stack = [];
    text.replace(/<!--[\s\S]*?(?:-->|$)/g, "")
      .replace(/(<(script|style)\b[^>]*>)[\s\S]*?(<\/\2\s*>|$)/gi, "$1$3")
      .replace(/<(\/?)([A-Za-z][\w-]*)(?:\s(?:[^<>"']|"[^"]*"|'[^']*')*)?(\/?)>/g, (all, close, name, self) => {
        name = name.toLowerCase();
        if (close) { const i = stack.lastIndexOf(name); if (i !== -1) stack.length = i; }
        else if (!self && !VOID.has(name)) stack.push(name);
        return "";
      });
    return stack;
  }

  // Emmet: div.card · #app · ul>li*3 · nav>a.link*4 · section.hero>h1+p is NOT supported (only > and *)
  function emmet(abbr) {
    if (abbr === "!") return BOILERPLATE;
    const nodes = [];
    for (const part of abbr.split(">")) {
      const m = part.match(/^([A-Za-z][\w-]*)?((?:[.#][A-Za-z_][\w-]*)*)(?:\*(\d{1,2}))?$/);
      if (!m || (!m[1] && !m[2])) return null;
      const cls = [], ids = [];
      (m[2].match(/[.#][\w-]+/g) || []).forEach((x) => (x[0] === "." ? cls : ids).push(x.slice(1)));
      nodes.push({ tag: m[1] ? m[1].toLowerCase() : null, cls, id: ids[0], n: Math.max(1, Math.min(+m[3] || 1, 30)) });
    }
    nodes.forEach((nd, i) => {
      if (!nd.tag) nd.tag = { ul: "li", ol: "li", table: "tr", tr: "td", select: "option" }[i ? nodes[i - 1].tag : ""] || "div";
    });
    let caret = false;
    const build = (i, ind) => {
      const nd = nodes[i], out = [];
      for (let k = 0; k < nd.n; k++) {
        const open = `<${nd.tag}${nd.id ? ` id="${nd.id}"` : ""}${nd.cls.length ? ` class="${nd.cls.join(" ")}"` : ""}>`;
        if (VOID.has(nd.tag)) out.push(ind + open);
        else if (i === nodes.length - 1) { out.push(ind + open + (caret ? "" : "|") + `</${nd.tag}>`); caret = true; }
        else out.push(ind + open + "\n" + build(i + 1, ind + "  ") + "\n" + ind + `</${nd.tag}>`);
      }
      return out.join("\n");
    };
    return build(0, "");
  }

  // inside "..." of an attribute? → { attr, start }
  function openQuote(seg) {
    let q = null, at = 0;
    for (let i = 0; i < seg.length; i++) {
      const ch = seg[i];
      if (q) { if (ch === q) q = null; }
      else if (ch === '"' || ch === "'") { q = ch; at = i; }
    }
    if (!q) return null;
    const nm = seg.slice(0, at).match(/([\w-]+)\s*=\s*$/);
    return { attr: nm ? nm[1].toLowerCase() : "", start: at + 1 };
  }

  function htmlSuggest(t, pos, force, src, start) {
    const v = t.value;
    const lt = v.lastIndexOf("<", pos - 1), gt = v.lastIndexOf(">", pos - 1);
    const sources = { html: src.html || v, css: src.css || "" };

    if (lt >= start && lt > gt) {
      const seg = v.slice(lt, pos);
      // </  → the tag that is still open
      let m = seg.match(/^<\/([\w-]*)$/);
      if (m) {
        const open = openTags(v.slice(start, lt)).reverse();
        return [...new Set(open)].filter((n) => starts(n, m[1])).map((n, i) =>
          item(`</${n}>`, `</${n}>`, i === 0 ? "close the last open tag" : "close <" + n + ">", ICON.tag, lt, pos));
      }
      // <di  → tags
      m = seg.match(/^<([A-Za-z][\w-]*)?$/);
      if (m) {
        const w = m[1] || "";
        return TAGS.filter((x) => starts(x[0], w)).map((x) => item(x[0], snippet(x[0]), x[1], ICON.tag, lt, pos));
      }
      m = seg.match(/^<([A-Za-z][\w-]*)\s/);
      if (!m) return [];
      const tag = m[1].toLowerCase();
      const q = openQuote(seg);
      if (q) return valueSuggest(tag, q.attr, seg.slice(q.start), pos, sources);
      // attribute names
      const am = seg.match(/\s([\w-]*)$/);
      if (!am || (!am[1] && !force)) return [];
      const have = new Set((seg.match(/\s([\w-]+)(?=\s*=|\s|$)/g) || []).map((x) => x.trim().toLowerCase()));
      const list = (ATTR[tag] || []).concat(ATTR_ALL);
      const from = pos - am[1].length;
      return list.filter(([n]) => starts(n, am[1]) && n !== am[1] && !have.has(n)).map(([n, info, val]) =>
        item(n, n === "data-" ? 'data-|=""' : val ? `${n}="|"` : n, info, ICON.attr, from, pos, { retrigger: val && n !== "data-" }));
    }

    // text: a tag name or Emmet at the start of a line
    const ls = v.lastIndexOf("\n", pos - 1) + 1;
    const m = v.slice(Math.max(ls, start), pos).match(/^(\s*)(!|[A-Za-z.#][\w.#*>-]*)$/);
    if (!m) return [];
    const abbr = m[2], from = pos - abbr.length;
    if (abbr === "!") return [item("!", BOILERPLATE, "an HTML page skeleton", ICON.emmet, from, pos)];
    if (/^[A-Za-z][\w-]*$/.test(abbr)) {
      return TAGS.filter((x) => starts(x[0], abbr)).map((x) => item(x[0], snippet(x[0]), x[1], ICON.tag, from, pos));
    }
    const out = emmet(abbr);
    if (!out) return [];
    return [item(abbr, out, "Emmet → " + out.split("\n")[0].replace("|", ""), ICON.emmet, from, pos)];
  }

  function valueSuggest(tag, attr, valText, pos, sources) {
    const names = namesOf(sources);
    let list = [];
    let partial = valText;
    if (attr === "class") {
      partial = valText.match(/[\w-]*$/)[0];
      const used = new Set(valText.split(/\s+/));
      list = [...names.cssClasses].filter((c) => !used.has(c)).map((c) => [c, "a class from your CSS", ICON.mine]);
    } else if (attr === "for") {
      list = [...names.ids].map((id) => [id, "an id from your HTML", ICON.mine]);
    } else if (attr === "href" && tag === "a") {
      list = [...names.ids].map((id) => ["#" + id, "go to this part of the page", ICON.mine]).concat([["https://", "another site"]]);
    } else if (attr === "type") {
      list = tag === "button" ? [["button", "an ordinary button"], ["submit", "sends the form"], ["reset", "clears the form"]]
        : tag === "input" ? INPUT_TYPES : tag === "script" ? [["module", "a modern JS file (import / export)"]] : [];
    } else list = ATTR_VALUES[attr] || [];
    const from = pos - partial.length;
    return list.filter(([x]) => starts(x, partial) && x !== partial).map(([x, info, icon]) => item(x, x, info, icon || ICON.val, from, pos));
  }

  // typed ">" after <div ...> → add </div> after the cursor
  function autoClose(t) {
    const v = t.value, pos = t.selectionEnd;
    if (pos !== t.selectionStart || region(t, pos).lang !== "html") return false;
    const lt = v.lastIndexOf("<", pos - 1);
    if (lt < 0) return false;
    const m = v.slice(lt, pos).match(/^<([A-Za-z][\w-]*)(?:\s(?:[^<>"']|"[^"]*"|'[^']*')*)?>$/);
    if (!m || /\/>$/.test(v.slice(lt, pos))) return false;
    const name = m[1];
    if (VOID.has(name.toLowerCase())) return false;
    const close = `</${name}>`;
    if (v.slice(pos).startsWith(close)) return false;
    if (!document.execCommand("insertText", false, close)) {
      t.setRangeText(close, pos, pos, "end");
      t.dispatchEvent(new Event("input", { bubbles: true }));
    }
    t.setSelectionRange(pos, pos);
    return true;
  }

  // =====================================================================
  //  CSS
  // =====================================================================
  const COLORS = [["white", ""], ["black", ""], ["#333", "dark grey"], ["#f5f5f5", "light grey"], ["red", ""], ["blue", ""],
    ["green", ""], ["orange", ""], ["gray", ""], ["#7c5cff", "purple"], ["transparent", "no colour"],
    ["rgb(|)", "red, green, blue: 0–255"], ["rgba(0, 0, 0, 0.5)", "a colour with transparency"], ["var(--|)", "a CSS variable"]];
  const SIZES = (...xs) => xs.map((x) => [x, ""]);
  // [property, what it does, values: [value, what it means]]
  const PROPS = [
    ["color", "text colour", COLORS],
    ["background", "background: a colour or a gradient", COLORS.concat([["linear-gradient(135deg, #7c5cff, #22d3ee)", "a gradient"]])],
    ["background-color", "background colour", COLORS],
    ["font-size", "text size", SIZES("16px", "20px", "24px", "32px", "1.2rem", "2rem")],
    ["font-weight", "how bold the text is", [["bold", ""], ["normal", ""], ["600", "semi-bold"], ["700", "bold"], ["400", "normal"]]],
    ["font-family", "the font", [["system-ui, sans-serif", "the system font"], ["sans-serif", "without small strokes"], ["serif", "with small strokes"], ["monospace", "like code"], ['"Arial", sans-serif', "Arial"]]],
    ["font-style", "italic text", [["italic", ""], ["normal", ""]]],
    ["text-align", "align the text", [["center", "in the middle"], ["left", ""], ["right", ""], ["justify", "both edges"]]],
    ["line-height", "space between lines", SIZES("1.5", "1.6", "2")],
    ["text-decoration", "lines on the text", [["none", "remove the underline (links)"], ["underline", ""], ["line-through", "crossed out"]]],
    ["text-transform", "letter case", [["uppercase", "ALL CAPITALS"], ["lowercase", "all small"], ["capitalize", "First Letters"]]],
    ["letter-spacing", "space between letters", SIZES("1px", "2px", "0.05em")],
    ["display", "how the element is laid out", [["flex", "children in a row (or a column)"], ["grid", "rows and columns"], ["block", "full width, on a new line"],
      ["inline-block", "in the line, but with width and height"], ["none", "hide it"], ["inline-flex", "flex, but inside a line"]]],
    ["flex-direction", "flex: a row or a column", [["row", "side by side →"], ["column", "one under another ↓"], ["row-reverse", ""], ["column-reverse", ""]]],
    ["justify-content", "flex: place the items along the row", [["center", "in the middle"], ["space-between", "space between them"],
      ["space-around", "space around them"], ["space-evenly", "equal spaces"], ["flex-start", "at the start"], ["flex-end", "at the end"]]],
    ["align-items", "flex: place the items across the row", [["center", "in the middle"], ["flex-start", "at the top"], ["flex-end", "at the bottom"], ["stretch", "full height"], ["baseline", "on the text line"]]],
    ["flex-wrap", "move items to a new line when there is no room", [["wrap", ""], ["nowrap", ""]]],
    ["gap", "space between flex / grid items", SIZES("10px", "16px", "1rem", "8px 16px")],
    ["flex", "how much the item grows", [["1", "takes the free space"], ["0 0 auto", "does not grow"], ["1 1 200px", "grows, starts at 200px"]]],
    ["grid-template-columns", "grid: the columns", [["repeat(3, 1fr)", "3 equal columns"], ["1fr 1fr", "2 equal columns"],
      ["repeat(auto-fill, minmax(200px, 1fr))", "as many as fit (responsive)"], ["200px 1fr", "a side column and the rest"]]],
    ["width", "width", SIZES("100%", "300px", "auto", "50vw", "fit-content")],
    ["height", "height", SIZES("100%", "200px", "auto", "100vh")],
    ["max-width", "the largest width", SIZES("100%", "600px", "1200px")],
    ["min-height", "the smallest height", SIZES("100vh", "200px")],
    ["margin", "space outside the element", [["0", ""], ["0 auto", "centre a block"], ["10px", ""], ["20px 0", "top and bottom"]]],
    ["margin-top", "space above", SIZES("10px", "20px", "auto")],
    ["margin-bottom", "space below", SIZES("10px", "20px")],
    ["padding", "space inside the element", [["10px", ""], ["10px 20px", "top-bottom, left-right"], ["1rem", ""], ["0", ""]]],
    ["border", "a border line", [["1px solid #ccc", "thin grey"], ["2px solid black", ""], ["none", "no border"]]],
    ["border-radius", "rounded corners", [["8px", ""], ["12px", ""], ["50%", "a circle"], ["999px", "a pill"]]],
    ["box-shadow", "a shadow", [["0 2px 8px rgba(0, 0, 0, 0.15)", "a soft shadow"], ["0 10px 30px rgba(0, 0, 0, 0.2)", "a big shadow"], ["none", ""]]],
    ["position", "how the element is positioned", [["relative", "a base for absolute children"], ["absolute", "exactly where you say (top, left)"],
      ["fixed", "stays on the screen when you scroll"], ["sticky", "sticks when you scroll to it"], ["static", "normal"]]],
    ["top", "distance from the top", SIZES("0", "10px", "50%")],
    ["left", "distance from the left", SIZES("0", "10px", "50%")],
    ["right", "distance from the right", SIZES("0", "10px")],
    ["bottom", "distance from the bottom", SIZES("0", "10px")],
    ["z-index", "which element is on top", [["1", ""], ["10", ""], ["100", ""], ["-1", "behind"]]],
    ["overflow", "what to do with content that does not fit", [["hidden", "cut it"], ["auto", "scroll when needed"], ["scroll", "always scroll"], ["visible", "show it"]]],
    ["opacity", "transparency: 0 invisible, 1 solid", SIZES("0", "0.5", "1")],
    ["cursor", "the mouse pointer", [["pointer", "the hand 👆"], ["default", "the arrow"], ["not-allowed", "🚫"], ["grab", "✋"], ["text", "I"]]],
    ["transition", "smooth changes (on :hover)", [["all 0.3s", ""], ["all 0.3s ease", ""], ["transform 0.2s", ""], ["background 0.3s", ""]]],
    ["transform", "move, rotate, make bigger", [["translateY(-4px)", "a bit up"], ["scale(1.05)", "a bit bigger"], ["rotate(45deg)", "rotate"], ["translate(-50%, -50%)", "centre (with absolute)"]]],
    ["animation", "an animation (@keyframes)", [["name 1s ease infinite", ""]]],
    ["list-style", "list markers", [["none", "no dots"], ["disc", "dots"], ["decimal", "numbers"]]],
    ["object-fit", "how an image fills its box", [["cover", "fill, cut the edges"], ["contain", "show all of it"]]],
    ["outline", "a line around (focus)", [["none", ""], ["2px solid #7c5cff", ""]]],
    ["white-space", "spaces and line breaks", [["nowrap", "all in one line"], ["pre", "keep spaces and lines"]]],
    ["background-image", "a background image", [['url("|")', "an image"], ["linear-gradient(135deg, #7c5cff, #22d3ee)", "a gradient"]]],
    ["background-size", "the size of the background image", [["cover", "fill"], ["contain", "show all of it"]]],
    ["background-position", "where the background image is", [["center", ""]]],
    ["aspect-ratio", "width : height", [["1 / 1", "a square"], ["16 / 9", "a video"]]],
    ["filter", "effects", [["blur(4px)", "blur"], ["grayscale(1)", "black and white"], ["brightness(1.2)", "brighter"]]],
    ["user-select", "can the text be selected", [["none", "no"]]],
    ["content", "the text of ::before / ::after", [['"|"', ""]]],
    ["inset", "top, right, bottom and left at once", SIZES("0")]
  ];
  const PROP = new Map(PROPS.map((p) => [p[0], p]));
  const CSS_TAGS = ["body", "h1", "h2", "h3", "p", "a", "button", "img", "ul", "li", "input", "div", "span", "section", "header", "footer", "nav", "main", "form", "label", "table", "td", "html", "*"];
  const PSEUDO = [[":hover", "when the mouse is over it"], [":focus", "when it is focused (an input)"], [":active", "while it is being clicked"],
    [":first-child", "the first child"], [":last-child", "the last child"], [":nth-child(|)", "the n-th child: 2, odd, even"],
    ["::before", "add something before (content)"], ["::after", "add something after (content)"], ["::placeholder", "the grey hint of an input"], [":root", "the page (for CSS variables)"]];
  const AT = [["@media", "for small screens (phones)", "@media (max-width: 600px) {\n  |\n}"],
    ["@keyframes", "an animation", "@keyframes | {\n  from {\n  }\n  to {\n  }\n}"],
    ["@import", "add a font or another CSS file", '@import url("|");']];

  // the CSS before the cursor → { kind: "top" | "rule" | "group" | "frames", seg }
  function cssState(text) {
    const clean = text.replace(/\/\*[\s\S]*?(?:\*\/|$)/g, (m) => " ".repeat(m.length))
      .replace(/"[^"\n]*"?|'[^'\n]*'?/g, (m) => " ".repeat(m.length));
    const stack = [];
    let segStart = 0;
    for (let i = 0; i < clean.length; i++) {
      const ch = clean[i];
      if (ch === "{") {
        const pre = clean.slice(segStart, i).trim();
        stack.push(/^@(media|supports|container|layer)\b/.test(pre) ? "group" : /^@(-webkit-)?keyframes\b/.test(pre) ? "frames" : "rule");
        segStart = i + 1;
      } else if (ch === "}") { stack.pop(); segStart = i + 1; }
      else if (ch === ";") segStart = i + 1;
    }
    return { kind: stack[stack.length - 1] || "top", seg: text.slice(segStart) };
  }

  function cssSuggest(t, pos, force, src, start) {
    const v = t.value, text = v.slice(start, pos);
    const lastOpen = text.lastIndexOf("/*");
    if (lastOpen > text.lastIndexOf("*/")) return []; // inside a comment
    const { kind, seg } = cssState(text);
    const lineEnd = v.indexOf("\n", pos);
    const rest = v.slice(pos, lineEnd === -1 ? v.length : lineEnd);

    if (kind === "rule") {
      const ci = seg.indexOf(":");
      if (ci === -1) {
        const w = seg.match(/[\w-]*$/)[0];
        if (seg.trim() !== w || (!w && !force)) return [];
        return PROPS.filter((p) => starts(p[0], w) && p[0] !== w).map(([n, info, vals]) =>
          item(n, /^\s*:/.test(rest) ? n : `${n}: |;`, info, ICON.prop, pos - w.length, pos, { retrigger: !!(vals && vals.length) && !/^\s*:/.test(rest) }));
      }
      const prop = seg.slice(0, ci).trim().toLowerCase();
      const p = PROP.get(prop) || (/color$/.test(prop) ? [prop, "", COLORS] : null);
      if (!p) return [];
      const partial = seg.slice(ci + 1).replace(/^\s+/, "");
      const semi = /^\s*;/.test(rest) ? "" : ";";
      return p[2].filter(([x]) => starts(x, partial) && x !== partial).map(([x, info]) =>
        item(x.replace("|", ""), x.includes("|") ? x : x + semi, info || "", ICON.val, pos - partial.length, pos));
    }

    // selectors
    const w = seg.match(/(?:::?|[.#@])?[\w-]*$/)[0];
    if (!w && !force) return [];
    const from = pos - w.length;
    const first = !rest.trim(); // nothing follows on this line — add { } too
    const block = (s) => (first ? s + " {\n  |\n}" : s);
    if (kind === "frames") {
      return [["from", "the start"], ["to", "the end"], ["50%", "the middle"]].filter(([x]) => starts(x, w) && x !== w)
        .map(([x, info]) => item(x, block(x), info, ICON.sel, from, pos));
    }
    if (w[0] === "@") return AT.filter(([x]) => starts(x, w) && x !== w).map(([x, info, ins]) => item(x, ins, info, ICON.at, from, pos));
    const names = namesOf({ html: src.html || "", css: "" });
    if (w[0] === ":") {
      return PSEUDO.filter(([x]) => starts(x, w) && x !== w).map(([x, info]) =>
        item(x.replace("|", ""), x.includes("|") ? x : block(x), info, ICON.sel, from, pos));
    }
    if (w[0] === ".") {
      return [...names.classes].map((c) => "." + c).filter((x) => starts(x, w) && x !== w)
        .map((x) => item(x, block(x), "a class in your HTML", ICON.mine, from, pos));
    }
    if (w[0] === "#") {
      return [...names.ids].map((c) => "#" + c).filter((x) => starts(x, w) && x !== w)
        .map((x) => item(x, block(x), "an id in your HTML", ICON.mine, from, pos));
    }
    const mine = [...names.tags].filter((x) => CSS_TAGS.includes(x));
    const tags = [...new Set(mine.concat(CSS_TAGS))].filter((x) => starts(x, w) && x !== w);
    const out = tags.map((x) => item(x, block(x), names.tags.has(x) ? "a tag in your HTML" : "all <" + x + "> elements", ICON.sel, from, pos));
    if (!w) [...names.classes].slice(0, 6).forEach((c) => out.push(item("." + c, block("." + c), "a class in your HTML", ICON.mine, from, pos)));
    return out;
  }

  // =====================================================================
  //  JavaScript strings: ids, classes, events, tags
  // =====================================================================
  const EVENTS = [["click", "a click"], ["input", "every change in a field"], ["submit", "a form is sent"], ["keydown", "a key is pressed"],
    ["change", "a field changed (select, checkbox)"], ["mouseover", "the mouse comes over it"], ["mouseout", "the mouse leaves"],
    ["dblclick", "a double click"], ["keyup", "a key is released"], ["scroll", "the page is scrolled"], ["load", "everything is loaded"],
    ["DOMContentLoaded", "the HTML is ready"], ["focus", "the field is focused"], ["blur", "the field lost focus"]];

  function jsSuggest(t, pos, src, start) {
    const text = t.value.slice(start, pos);
    const names = () => namesOf({ html: src.html || (start ? t.value : ""), css: src.css || "" });
    let m = text.match(/(?:querySelector(?:All)?|closest|matches)\(\s*["'`]([^"'`]*)$/);
    if (m) {
      const w = m[1].match(/[.#]?[\w-]*$/)[0], n = names();
      const list = [...n.ids].map((x) => ["#" + x, "an id in your HTML"])
        .concat([...n.classes].map((x) => ["." + x, "a class in your HTML"]), [...n.tags].map((x) => [x, "a tag in your HTML"]));
      return list.filter(([x]) => starts(x, w) && x !== w).map(([x, info]) => item(x, x, info, ICON.mine, pos - w.length, pos));
    }
    m = text.match(/getElementById\(\s*["'`]([\w-]*)$/);
    if (m) return [...names().ids].filter((x) => starts(x, m[1]) && x !== m[1]).map((x) => item(x, x, "an id in your HTML", ICON.mine, pos - m[1].length, pos));
    m = text.match(/classList\.(?:add|remove|toggle|contains)\(\s*["'`]([\w-]*)$/);
    if (m) {
      const n = names(), all = [...new Set([...n.cssClasses, ...n.classes])];
      return all.filter((x) => starts(x, m[1]) && x !== m[1]).map((x) => item(x, x, n.cssClasses.has(x) ? "a class from your CSS" : "a class in your HTML", ICON.mine, pos - m[1].length, pos));
    }
    m = text.match(/addEventListener\(\s*["'`](\w*)$/);
    if (m) return EVENTS.filter(([x]) => starts(x, m[1]) && x !== m[1]).map(([x, info]) => item(x, x, info, ICON.event, pos - m[1].length, pos));
    m = text.match(/createElement\(\s*["'`]([\w-]*)$/);
    if (m) return TAGS.filter(([x]) => starts(x, m[1]) && x !== m[1]).map(([x, info]) => item(x, x, info, ICON.tag, pos - m[1].length, pos));
    return null;
  }

  // =====================================================================
  //  For js/autocomplete.js
  // =====================================================================
  // Which language is at this point? Inside an HTML file <style> is CSS, <script> and onclick="..." are JS.
  // quote: the quote of the attribute (then the JS inside must use the other one)
  function region(t, pos) {
    const base = (t.dataset && t.dataset.lang) || "js";
    if (base !== "html") return { lang: base, start: 0 };
    const v = t.value, low = v.slice(0, pos).toLowerCase();
    for (const [open, close, lang] of [["<script", "</script", "js"], ["<style", "</style", "css"]]) {
      const o = low.lastIndexOf(open), c = low.lastIndexOf(close);
      if (o > c) {
        const gt = low.indexOf(">", o);
        if (gt !== -1 && gt < pos) return { lang, start: gt + 1 };
      }
    }
    // <button onclick="document.get|">
    const lt = low.lastIndexOf("<"), gt = low.lastIndexOf(">");
    if (lt > gt && /^<[a-z]/.test(low.slice(lt, lt + 2))) {
      const q = openQuote(v.slice(lt, pos));
      if (q && /^on[a-z]+$/.test(q.attr)) return { lang: "js", start: lt + q.start, quote: v[lt + q.start - 1] };
    }
    return { lang: "html", start: 0 };
  }

  // the JavaScript of an HTML file: everything inside <script> and onclick="..." (for "from your code" names)
  function jsText(html) {
    const out = [];
    (html || "").replace(/<script\b[^>]*>([\s\S]*?)(?:<\/script>|$)/gi, (_, s) => out.push(s));
    (html || "").replace(/\son[a-z]+\s*=\s*(?:"([^"]*)"|'([^']*)')/gi, (_, a, b) => out.push(a || b || ""));
    return out.join("\n");
  }

  // a list of suggestions, or null — then the JavaScript suggestions are used
  function suggest(t, pos, force, src) {
    const r = region(t, pos);
    if (r.lang === "html") return htmlSuggest(t, pos, force, src, r.start);
    if (r.lang === "css") return cssSuggest(t, pos, force, src, r.start);
    return jsSuggest(t, pos, src, r.start);
  }

  // CSS: ";" over the ";" that is already there; Enter before the ";" of "color: red|;" jumps over it first
  function keydown(e, t) {
    if (e.ctrlKey || e.metaKey || e.altKey) return false;
    const pos = t.selectionEnd;
    if (pos !== t.selectionStart || region(t, pos).lang !== "css") return false;
    const v = t.value;
    if (e.key === ";" && v[pos] === ";") { e.preventDefault(); t.setSelectionRange(pos + 1, pos + 1); return true; }
    if (e.key === "Enter") {
      const lineEnd = v.indexOf("\n", pos), end = lineEnd === -1 ? v.length : lineEnd;
      const ls = v.lastIndexOf("\n", pos - 1) + 1;
      if (/^;\s*$/.test(v.slice(pos, end)) && v.slice(ls, pos).includes(":")) t.setSelectionRange(end, end); // the editor adds the new line
    }
    return false;
  }

  return { suggest, autoClose, keydown, region, emmet, openTags, jsText };
})();
