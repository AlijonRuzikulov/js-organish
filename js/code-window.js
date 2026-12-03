// 🖥️ Code window — the code-writing part of a lesson in a separate browser window.
// With two screens (a laptop and a monitor) or one big monitor split into two halves,
// you read the lesson in one window and write the code in the other one.
//  • "🖥️ Separate window" next to the ✍️ Exercise heading opens the exercise there
//    (task, editor, ▶ Run, ✓ Check, result and console).
//  • "⌨️ Write it" on the lesson examples then opens in the code window too.
//  • The two windows follow each other: open another lesson in one, and the other one goes there as well.
//  • Everything is saved in the same localStorage, so the code, ⭐ points and progress are shared.
// The windows talk through a BroadcastChannel. The code window is the same index.html opened with ?win=code
// (index.html adds the "code-win" class to <html> before the page is drawn).
(window.JSO_PLUGINS = window.JSO_PLUGINS || []).push(function (api) {
  "use strict";

  const { store, state, toast } = api;
  const html = document.documentElement;
  const $ = (s) => document.querySelector(s);
  const NAME = "jso-code-window";
  const POPUP = html.classList.contains("code-win");
  const isLesson = (h) => /^#\/[lrb]\/[\w-]+/.test(h || "");

  // =====================================================================
  //  A separate window (also used by js/web.js — the 🌐 web editor)
  // =====================================================================
  // Where to open it: where it was last time (key — where that is remembered), otherwise on the right half of this screen
  function features(key) {
    const s = window.screen, r = store.get(key, null);
    const aw = s.availWidth, ah = s.availHeight, al = s.availLeft || 0, at = s.availTop || 0;
    let x = al + Math.round(aw / 2), y = at, w = Math.round(aw / 2), h = ah;
    if (r && r.w >= 320 && r.h >= 320) ({ x, y, w, h } = r);
    return `popup=yes,left=${x},top=${y},width=${w},height=${h}`;
  }

  // With two screens, Chrome and Edge can put the window on the other screen
  // (the browser asks once: "manage windows on all your displays").
  async function place(w, key, label) {
    const r = store.get(key, null);
    if (!window.screen.isExtended || !window.getScreenDetails) {
      if (!r) toast(`🖥️ The ${label} is on the right half. Put this page on the left half: Win + ←`);
      return;
    }
    try {
      const d = await window.getScreenDetails();
      const inside = (sc, x, y) => x >= sc.availLeft && x < sc.availLeft + sc.availWidth && y >= sc.availTop && y < sc.availTop + sc.availHeight;
      const saved = r ? d.screens.find((sc) => inside(sc, r.x + 40, r.y + 40)) : null;
      if (saved && saved === d.currentScreen) return; // it was on this screen last time — it already is
      if (saved) { w.moveTo(r.x, r.y); w.resizeTo(r.w, r.h); }
      else {
        const other = d.screens.filter((sc) => sc !== d.currentScreen)
          .sort((a, b) => b.availWidth * b.availHeight - a.availWidth * a.availHeight)[0];
        if (!other) return;
        w.moveTo(other.availLeft, other.availTop);
        w.resizeTo(other.availWidth, other.availHeight);
      }
      toast(`🖥️ The ${label} is on your other screen`);
    } catch (e) {
      toast(`🖥️ Drag the ${label} to your other screen`);
    }
  }

  api.sideWindow = {
    // opens url in the window called name; returns the window, or null when the browser blocked it
    open(url, name, key, label) {
      const w = window.open(url, name, features(key));
      if (!w) toast("⚠️ The browser blocked the window. Allow pop-up windows for this site and press the button again.");
      else place(w, key, label);
      return w;
    },
    // inside the separate window: remember where it is, to open it in the same place next time
    track(key) {
      const save = () => store.set(key, { x: screenX, y: screenY, w: outerWidth, h: outerHeight });
      let t = null;
      window.addEventListener("resize", () => { clearTimeout(t); t = setTimeout(save, 500); });
      window.addEventListener("pagehide", save);
    }
  };

  if (!("BroadcastChannel" in window) || !$("#lvExercise")) return;

  const ch = new BroadcastChannel(NAME);
  const send = (m) => { try { ch.postMessage(m); } catch (e) { /* ignore */ } };

  if (POPUP) codeWindow(); else lessonPage();

  // =====================================================================
  //  The code window itself (index.html?win=code)
  // =====================================================================
  function codeWindow() {
    const bar = document.createElement("div");
    bar.className = "cw-bar";
    bar.innerHTML = `
      <span class="cw-logo" aria-hidden="true">🖥️</span>
      <span class="cw-title"><b id="cwNum"></b><span id="cwName">Code window</span></span>
      <button class="wr-btn" data-c="task" title="Show or hide the task">📋 <span>Task</span></button>
      <button class="wr-btn" data-c="smaller" title="Smaller font">A−</button>
      <button class="wr-btn" data-c="bigger" title="Bigger font">A+</button>
      <button class="wr-btn cw-back" data-c="back" title="Close this window and write the code on the lesson page again">↩ <span>Back to the lesson page</span></button>`;
    document.body.prepend(bar);

    const empty = document.createElement("div");
    empty.className = "cw-empty";
    empty.innerHTML = `<div><div class="cw-empty-ico">🖥️</div><b>Code window</b>
      <p>Open a lesson in the main window — its exercise appears here.</p></div>`;
    document.body.appendChild(empty);

    let size = store.get("codewin:size", 15);
    let task = store.get("codewin:task", true);
    const apply = () => {
      html.style.setProperty("--cw-size", size + "px");
      html.classList.toggle("cw-no-task", !task);
      bar.querySelector('[data-c="task"]').classList.toggle("on", task);
    };
    apply();

    // the title bar shows the lesson that is open
    function update() {
      const on = state.view === "lesson";
      html.classList.toggle("cw-none", !on);
      $("#cwNum").textContent = on ? $("#lvNum").textContent : "";
      $("#cwName").textContent = on ? $("#lvTitle").textContent : "Code window";
      document.title = on ? "🖥️ " + $("#lvTitle").textContent : "🖥️ Code window — JS Organish";
    }

    function back() {
      send({ t: "bye" });
      let page = null;
      try { page = window.opener && !window.opener.closed ? window.opener : null; } catch (e) { /* ignore */ }
      if (page) { window.close(); return; }
      // the lesson page was closed — this window becomes a normal page
      location.replace(location.pathname + (location.hash || "#/"));
    }

    bar.addEventListener("click", (e) => {
      const b = e.target.closest("[data-c]");
      if (!b) return;
      switch (b.dataset.c) {
        case "task": task = !task; store.set("codewin:task", task); break;
        case "smaller": size = Math.max(11, size - 1); store.set("codewin:size", size); break;
        case "bigger": size = Math.min(26, size + 1); store.set("codewin:size", size); break;
        case "back": back(); return;
      }
      apply();
      $("#exEditor").focus();
    });

    function hello() {
      // lets the lesson page find this window again after it was reloaded
      try { if (window.opener && !window.opener.closed) window.opener.JSO_CODE_WIN = window; } catch (e) { /* ignore */ }
      send({ t: "hello", hash: location.hash });
    }

    ch.onmessage = (e) => {
      const m = e.data || {};
      if (m.t === "ping") hello();
      else if (m.t === "nav" && isLesson(m.hash) && m.hash !== location.hash) location.hash = m.hash;
      else if (m.t === "write" && m.opts && window.JSO_WRITER) window.JSO_WRITER.open(m.opts);
      else if (m.t === "close") back();
    };

    // a lesson opened here (for example "Next lesson →" after a correct answer) — the lesson page goes there too
    window.addEventListener("hashchange", () => {
      update();
      send({ t: "nav", hash: location.hash });
    });

    // remember where the window is, to open it in the same place next time
    api.sideWindow.track("codewin:rect");
    window.addEventListener("pagehide", () => send({ t: "bye" }));

    // after the first route() (it runs when all plugins are ready)
    setTimeout(() => { update(); hello(); }, 0);
  }

  // =====================================================================
  //  The lesson page (the normal window)
  // =====================================================================
  function lessonPage() {
    let win = null;       // the code window (when this page knows it)
    let linked = false;   // a code window is open
    let ready = false;    // ... and has answered
    let pending = null;   // a message to give it when it is ready
    let poll = null;

    // "🖥️ Separate window" next to the exercise heading
    const h2 = $("#exHeading");
    const head = document.createElement("div");
    head.className = "cw-head";
    h2.replaceWith(head);
    head.appendChild(h2);
    const openBtn = document.createElement("button");
    openBtn.className = "btn btn-small btn-ghost cw-open";
    openBtn.title = "Open the exercise in a separate window: put it on your second screen or on the other half of the screen";
    openBtn.innerHTML = "🖥️ <span>Separate window</span>";
    head.appendChild(openBtn);
    openBtn.addEventListener("click", () => openWin(null));

    // shown instead of the editor while the exercise is in the code window
    const away = document.createElement("div");
    away.className = "cw-away";
    away.innerHTML = `<span class="cw-away-ico" aria-hidden="true">🖥️</span>
      <div class="cw-away-text"><b>The exercise is open in the code window.</b><br>
        <small>Write and check the code there. Open another lesson here, and the code window goes to it too.</small></div>
      <div class="cw-away-btns">
        <button class="btn btn-small btn-ghost" data-c="focus">Show the window</button>
        <button class="btn btn-small btn-primary" data-c="back">↩ Write here again</button>
      </div>`;
    $("#exTask").after(away);
    away.addEventListener("click", (e) => {
      const b = e.target.closest("[data-c]");
      if (!b) return;
      if (b.dataset.c === "focus") focusWin(true);
      else closeWin();
    });

    // "⌨️ Write it": when the code window is open, the example opens there
    const W = window.JSO_WRITER;
    if (W) {
      const openHere = W.open;
      W.open = (opts) => {
        if (!linked) return openHere(opts);
        deliver({ t: "write", opts: { code: opts.code, react: !!opts.react, key: opts.key, title: opts.title } });
        focusWin(false);
        toast("⌨️ Opened in the code window");
      };
      // the same button in the "Write it" window: move the example there
      const wrTitle = $(".wr-title");
      if (wrTitle && W.current) {
        const b = document.createElement("button");
        b.className = "wr-btn cw-wr";
        b.title = "Move to a separate window (for a second screen or the other half of the screen)";
        b.innerHTML = "🖥️ <span>Separate window</span>";
        wrTitle.insertBefore(b, wrTitle.querySelector('[data-w="close"]'));
        b.addEventListener("click", (e) => {
          e.stopPropagation();
          const cur = W.current();
          W.close();
          openWin(cur ? { t: "write", opts: cur } : null);
        });
      }
    }

    function setLinked(on) {
      if (on === linked) return;
      linked = on;
      html.classList.toggle("cw-linked", on);
      if (!on) {
        ready = false;
        pending = null;
        win = null;
        clearInterval(poll);
        if (api.refreshExercise) api.refreshExercise();
        if (W && W.refreshLabels) W.refreshLabels();
      }
    }

    function watch() {
      clearInterval(poll);
      poll = setInterval(() => {
        let gone = true;
        try { gone = !win || win.closed; } catch (e) { /* ignore */ }
        if (gone) setLinked(false);
      }, 800);
    }

    function deliver(m) {
      if (ready) send(m);
      else pending = m;
    }

    function focusWin(tell) {
      let ok = false;
      try { if (win && !win.closed) { win.focus(); ok = true; } } catch (e) { /* ignore */ }
      if (!ok && tell) toast("🖥️ The code window is already open — look on your other screen");
    }

    function closeWin() {
      send({ t: "close" });
      try { if (win && !win.closed) win.close(); } catch (e) { /* ignore */ }
      setLinked(false);
      const ex = $("#lvExercise");
      if (ex) ex.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function openWin(msg) {
      let open = false;
      try { open = linked && (!win || !win.closed); } catch (e) { /* ignore */ }
      if (open) { if (msg) deliver(msg); focusWin(true); return; }
      ready = false;
      pending = msg;
      const url = location.pathname + "?win=code" + (isLesson(location.hash) ? location.hash : "#/");
      win = api.sideWindow.open(url, NAME, "codewin:rect", "code window");
      if (!win) { pending = null; return; }
      setLinked(true);
      watch();
    }

    ch.onmessage = (e) => {
      const m = e.data || {};
      if (m.t === "hello") {
        if (!win) {
          try { const w = window.JSO_CODE_WIN; if (w && !w.closed) win = w; } catch (er) { /* ignore */ }
        }
        setLinked(true);
        ready = true;
        if (win) watch();
        if (pending) { send(pending); pending = null; }
        // this page was reloaded on another lesson — the code window comes here
        if (isLesson(location.hash) && m.hash !== location.hash) send({ t: "nav", hash: location.hash });
      } else if (m.t === "bye") {
        setLinked(false);
      } else if (m.t === "nav" && linked && m.hash && m.hash !== location.hash) {
        location.hash = m.hash;
      }
    };

    // another lesson opened here — the code window goes there too
    window.addEventListener("hashchange", () => {
      if (linked && isLesson(location.hash)) send({ t: "nav", hash: location.hash });
    });

    // is a code window already open (for example this page was reloaded)?
    send({ t: "ping" });
  }
});
