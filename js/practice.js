// Mashq qilish odatlari: kunlik seriya (streak), kunlik maqsad va takrorlash (oraliqli takrorlash).
// app.js ishga tushishidan oldin plagin sifatida ro'yxatdan o'tadi va uning API'sidan foydalanadi.
(window.JSO_PLUGINS = window.JSO_PLUGINS || []).push(function (api) {
  "use strict";

  const { store, state, esc, highlight, toast, confetti, go, showView, lessonKey, TRACKS } = api;
  const BUGS = window.BUGS || [];
  const BANK = window.REVIEW || {};
  const $ = (s) => document.querySelector(s);
  const pad = (n) => String(n).padStart(2, "0");
  const dayKey = (d = new Date()) => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };

  // =====================================================================
  //  Kunlik faollik va seriya
  // =====================================================================
  // log: { "2026-11-30": { p: 3, ids: ["l:intro", ...] } }
  const log = store.get("activity", {});
  let goal = store.get("goal", 3);

  const todayPoints = () => (log[dayKey()] || { p: 0 }).p;
  const active = (d) => ((log[dayKey(d)] || { p: 0 }).p > 0);

  // Bugun hali mashq qilinmagan bo'lsa, seriya kechagidan hisoblanadi (u hali uzilmagan)
  function streak() {
    let d = new Date();
    if (!active(d)) d = addDays(d, -1);
    let n = 0;
    while (active(d)) { n++; d = addDays(d, -1); }
    return n;
  }

  function bestStreak() {
    const days = Object.keys(log).filter((k) => log[k].p > 0).sort();
    let best = 0, cur = 0, prev = null;
    for (const k of days) {
      cur = prev && dayKey(addDays(new Date(prev + "T00:00:00"), 1)) === k ? cur + 1 : 1;
      best = Math.max(best, cur);
      prev = k;
    }
    return best;
  }

  // Bir xil ish uchun kuniga bir marta ball beriladi
  function award(id, pts) {
    const k = dayKey();
    const day = log[k] || (log[k] = { p: 0, ids: [] });
    if (day.ids.includes(id)) return;
    const before = day.p;
    day.ids.push(id);
    day.p += pts;
    store.set("activity", log);
    updateChip();
    floatPlus(pts);
    if (before < goal && day.p >= goal) {
      setTimeout(() => {
        confetti();
        toast(`🎯 Today's goal is done! 🔥 ${dayWord(streak())} in a row`);
      }, 900);
    }
    if (state.view === "home") renderDaily();
    api.renderList();
  }
  document.addEventListener("jso:activity", (e) => award(e.detail.id, e.detail.points || 1));

  // ---------- Yuqori paneldagi 🔥 ----------
  const chip = $("#streakChip");
  function updateChip() {
    const s = streak(), p = todayPoints();
    chip.querySelector("b").textContent = s;
    chip.classList.toggle("active", p > 0);
    chip.classList.toggle("goal", p >= goal);
    chip.title = `Daily streak: ${dayWord(s)} · Today: ${p}/${goal} ⭐`;
  }
  function floatPlus(pts) {
    const s = document.createElement("span");
    s.className = "plus-float";
    s.textContent = "+" + pts + " ⭐";
    chip.appendChild(s);
    s.addEventListener("animationend", () => s.remove());
    chip.classList.remove("bump"); void chip.offsetWidth; chip.classList.add("bump");
  }
  chip.addEventListener("click", () => {
    go("");
    setTimeout(() => { const p = $("#dailyPanel"); if (p) p.scrollIntoView({ behavior: "smooth", block: "center" }); }, 200);
  });

  // ---------- Bosh sahifadagi "Bugungi kun" paneli ----------
  const WEEK = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"]; // getDay(): 0 — Sunday
  const dayWord = (n) => n + (n === 1 ? " day" : " days");
  function renderDaily() {
    const box = $("#dailyPanel");
    if (!box) return;
    const p = todayPoints(), s = streak(), best = bestStreak(), due = dueList().length;
    const R = 42, C = 2 * Math.PI * R, pct = Math.min(1, p / goal);
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = addDays(new Date(), -i), k = dayKey(d), v = (log[k] || { p: 0 }).p;
      days.push(`<div class="wd${v > 0 ? " on" : ""}${v >= goal ? " full" : ""}${i === 0 ? " today" : ""}" title="${k}: ${v} ⭐">
        <i>${v >= goal ? "🔥" : v > 0 ? "✓" : ""}</i><span>${WEEK[d.getDay()]}</span></div>`);
    }
    const msg = p >= goal ? "🎉 Today's goal is done! Come back tomorrow — your streak keeps growing."
      : p > 0 ? `Just <b>${goal - p} ⭐</b> more and today's goal is done!`
      : s > 0 ? "Don't break your streak — solve one exercise today! 💪"
      : "Solve one exercise today to start your streak. A little every day is the fastest way!";

    box.innerHTML = `
      <div class="ring${p >= goal ? " full" : ""}">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <circle class="ring-bg" cx="50" cy="50" r="${R}"></circle>
          <circle class="ring-fg" cx="50" cy="50" r="${R}" style="stroke-dasharray:${C};stroke-dashoffset:${C}"></circle>
        </svg>
        <div class="ring-text"><b>${p}/${goal}</b><small>⭐ today</small></div>
      </div>
      <div class="daily-info">
        <h3>${s > 0 ? `🔥 ${s}-day streak` : "🔥 Start your streak!"} <small>Best: ${dayWord(best)}</small></h3>
        <p class="daily-msg">${msg}</p>
        <div class="week">${days.join("")}</div>
        <div class="goal-pick"><span>Daily goal:</span>
          ${[[1, "Light"], [3, "Regular"], [5, "Serious"]].map(([g, t]) =>
            `<button class="chip${g === goal ? " active" : ""}" data-goal="${g}">${g} ⭐ ${t}</button>`).join("")}
        </div>
      </div>
      <div class="daily-actions">
        <button class="btn btn-primary" data-act="review">🔁 Review${due ? ` <span class="pill">${due}</span>` : ""}</button>
        <button class="btn btn-ghost" data-act="bug">🐞 Find the bug</button>
        ${window.PROBLEMS ? `<button class="btn btn-ghost" data-act="problem">🧠 Solve a problem</button>` : ""}
        <small>⭐ Lesson exercise — 1 · Bug fix — 1<br>⭐ Review — 1 · Project — 2<br>⭐ Problem — 1 / 2 / 3</small>
      </div>`;

    // halqa animatsiyasi
    requestAnimationFrame(() => {
      const fg = box.querySelector(".ring-fg");
      if (fg) fg.style.strokeDashoffset = C * (1 - pct);
    });
    box.querySelectorAll("[data-goal]").forEach((b) => b.addEventListener("click", () => {
      goal = Number(b.dataset.goal);
      store.set("goal", goal);
      renderDaily();
      updateChip();
      toast(`🎯 Daily goal: ${goal} ⭐`);
    }));
    box.querySelector('[data-act="review"]').addEventListener("click", () => go("review"));
    box.querySelector('[data-act="bug"]').addEventListener("click", () => {
      const b = BUGS.find((x) => !state.done.has(lessonKey(x.id, "b"))) || BUGS[0];
      if (b) go("b/" + b.id);
    });
    const pb = box.querySelector('[data-act="problem"]');
    if (pb) pb.addEventListener("click", () => go("problems"));
  }
  api.onHome(renderDaily);

  // =====================================================================
  //  Takrorlash: oraliqli takrorlash (Leitner qutilari)
  // =====================================================================
  // To'g'ri javob — savol keyingi "quti"ga o'tadi va kamroq so'raladi: 1, 3, 7, 14, 30, 60 kundan keyin.
  // Xato — birinchi qutiga qaytadi va ertaga yana so'raladi.
  const INTERVALS = [1, 1, 3, 7, 14, 30, 60];
  const srs = store.get("srs", {}); // { "l:intro#0": { box: 2, due: "2026-12-03" } }

  const lessonOf = (key) => {
    const [t, id] = key.split(":");
    return ((TRACKS[t] && TRACKS[t].items) || []).find((l) => l.id === id);
  };
  function allQs(onlyUnlocked) {
    const out = [];
    Object.keys(BANK).forEach((key) => {
      if (onlyUnlocked && !state.done.has(key)) return;
      BANK[key].forEach((q, i) => out.push(Object.assign({}, q, { id: key + "#" + i, key })));
    });
    return out;
  }
  function dueList() {
    const t = dayKey();
    return allQs(true).filter((q) => !srs[q.id] || srs[q.id].due <= t);
  }

  const view = $("#reviewView");
  let session = null;

  function renderReviewHome() {
    session = null;
    const due = dueList(), unlocked = allQs(true).length, total = allQs(false).length;
    view.innerHTML = `
      <div class="rv-wrap">
        <h1 class="article-title">🔁 Review</h1>
        <p class="article-intro">If you don't review what you learned, you forget about 70% of it within a week. Here, questions from the
          lessons you finished come back using <b>spaced repetition</b>: a question you answered correctly returns after 3, 7, 14 days,
          and one you got wrong is asked again tomorrow. This way the knowledge moves into your long-term memory.</p>
        <div class="rv-stats">
          <div><b>${due.length}</b><small>due for review today</small></div>
          <div><b>${unlocked}</b><small>unlocked questions</small></div>
          <div><b>${total}</b><small>total questions</small></div>
        </div>
        <div class="rv-actions">
          ${due.length
            ? `<button class="btn btn-primary" data-mode="due">▶ Start (${Math.min(10, due.length)} questions)</button>`
            : `<p class="rv-empty">${unlocked
                ? "🎉 All questions for today are reviewed! New ones will appear tomorrow."
                : "📚 No lesson is marked as \"learned\" yet. When you complete a lesson exercise, that lesson's questions are added here."}</p>`}
          <button class="btn btn-ghost" data-mode="free">🎲 Free practice: 10 questions from ${unlocked ? "finished lessons" : "all lessons"}</button>
        </div>
      </div>`;
    view.querySelectorAll("[data-mode]").forEach((b) => b.addEventListener("click", () => startSession(b.dataset.mode)));
  }

  function startSession(mode) {
    const pool = mode === "free" ? shuffle(allQs(true).length ? allQs(true) : allQs(false)) : shuffle(dueList());
    const queue = pool.slice(0, 10);
    if (!queue.length) return renderReviewHome();
    session = { mode, queue, total: queue.length, answered: 0, correct: 0, wrongKeys: new Set(), requeued: new Set(), cur: null, picked: false };
    nextQuestion();
  }

  function nextQuestion() {
    if (!session.queue.length) return finish();
    const q = session.queue.shift();
    session.cur = q;
    session.picked = false;
    const lesson = lessonOf(q.key);
    const opts = shuffle(q.o.map((text, i) => ({ text, i })));
    const progress = Math.round((session.answered / (session.total + session.requeued.size)) * 100);
    const looksCode = (t) => /[(){}=<>;"[\]]|^-?\d/.test(t);
    view.innerHTML = `
      <div class="rv-wrap">
        <div class="rv-top">
          <button class="btn btn-small btn-ghost" data-act="quit">✕ Finish</button>
          <div class="rv-bar"><div class="rv-fill" style="width:${progress}%"></div></div>
          <span class="rv-count">${session.answered + 1} / ${session.total + session.requeued.size}</span>
        </div>
        <div class="rv-card">
          <span class="rv-tag">${lesson ? esc(lesson.emoji + " " + lesson.title) : ""}${session.requeued.has(q.id) ? " · 🔁 again" : ""}</span>
          <h2 class="rv-q">${esc(q.q)}</h2>
          ${q.code ? `<pre class="rv-code">${highlight(q.code)}</pre>` : ""}
          <div class="rv-opts">
            ${opts.map((o, n) => `<button class="rv-opt" data-i="${o.i}"><kbd>${n + 1}</kbd><span class="${looksCode(o.text) ? "mono" : ""}">${esc(o.text)}</span></button>`).join("")}
          </div>
          <div class="rv-feedback"></div>
        </div>
      </div>`;
    view.querySelector('[data-act="quit"]').addEventListener("click", () => (session.answered ? finish() : renderReviewHome()));
    view.querySelectorAll(".rv-opt").forEach((b) => b.addEventListener("click", () => answer(Number(b.dataset.i))));
  }

  function answer(i) {
    if (!session || session.picked) return;
    session.picked = true;
    const q = session.cur;
    const ok = i === q.a;
    session.answered++;
    view.querySelectorAll(".rv-opt").forEach((b) => {
      const bi = Number(b.dataset.i);
      b.disabled = true;
      if (bi === q.a) b.classList.add("correct");
      else if (bi === i) b.classList.add("wrong");
    });

    // Oraliqli takrorlash jadvalini yangilaymiz (faqat o'tilgan darslar uchun)
    if (state.done.has(q.key)) {
      const r = srs[q.id] || { box: 0 };
      const box = ok ? Math.min(r.box + 1, INTERVALS.length - 1) : 0;
      srs[q.id] = { box, due: dayKey(addDays(new Date(), ok ? INTERVALS[box] : 1)) };
      store.set("srs", srs);
    }
    if (ok) session.correct++;
    else {
      session.wrongKeys.add(q.key);
      if (!session.requeued.has(q.id)) { session.requeued.add(q.id); session.queue.push(q); }
    }

    const fb = view.querySelector(".rv-feedback");
    fb.className = "rv-feedback " + (ok ? "ok" : "bad");
    fb.innerHTML = `<b>${ok ? "✅ Correct!" : "❌ Wrong"}</b> <span>${esc(q.why || "")}</span>
      ${ok ? "" : "<small>This question will be asked once more at the end of the session.</small>"}
      <button class="btn btn-primary btn-small" data-act="next">${session.queue.length ? "Next →" : "See the result"} <kbd>Enter</kbd></button>`;
    fb.querySelector('[data-act="next"]').addEventListener("click", nextQuestion);
    fb.querySelector('[data-act="next"]').focus({ preventScroll: true });
  }

  function finish() {
    const s = session;
    session = null;
    const total = s.answered || 1;
    const pct = Math.round((s.correct / total) * 100);
    if (s.answered >= 3) award("review:" + Date.now(), 1);
    if (pct >= 80 && s.answered >= 3) confetti();
    const weak = [...s.wrongKeys].map((k) => ({ k, l: lessonOf(k) })).filter((x) => x.l);
    view.innerHTML = `
      <div class="rv-wrap rv-finish">
        <div class="rv-big">${pct >= 90 ? "🏆" : pct >= 70 ? "🎉" : pct >= 40 ? "💪" : "📚"}</div>
        <h1 class="article-title">${s.correct} / ${s.answered} correct</h1>
        <div class="rv-bar big"><div class="rv-fill" style="width:${pct}%"></div></div>
        <p class="article-intro">${pct >= 90 ? "Excellent result! Your knowledge is solid."
          : pct >= 70 ? "Good! The questions you missed will come back tomorrow."
          : "No worries — this is exactly why we review. Take another look at the lessons below."}</p>
        ${weak.length ? `<h3>📖 Recommended to read again:</h3><div class="rv-weak">${weak.map((w) =>
          `<button class="btn btn-ghost btn-small" data-go="${w.k.replace(":", "/")}">${esc(w.l.emoji + " " + w.l.title)}</button>`).join("")}</div>` : ""}
        <div class="rv-actions">
          <button class="btn btn-primary" data-act="again">🎲 10 more questions</button>
          <button class="btn btn-ghost" data-act="home">🏠 Home</button>
        </div>
      </div>`;
    view.querySelectorAll("[data-go]").forEach((b) => b.addEventListener("click", () => go(b.dataset.go)));
    view.querySelector('[data-act="again"]').addEventListener("click", () => startSession(dueList().length ? "due" : "free"));
    view.querySelector('[data-act="home"]').addEventListener("click", () => go(""));
  }

  // Klaviatura: 1–4 — javob, Enter — keyingi savol
  document.addEventListener("keydown", (e) => {
    if (state.view !== "review" || !session || e.ctrlKey || e.metaKey || e.altKey) return;
    if (/^[1-4]$/.test(e.key) && !session.picked) {
      const btn = view.querySelectorAll(".rv-opt")[Number(e.key) - 1];
      if (btn) { e.preventDefault(); btn.click(); }
    } else if (e.key === "Enter" && session.picked) {
      e.preventDefault();
      nextQuestion();
    }
  });

  api.addRoute(/^#\/review/, () => {
    showView("review");
    renderReviewHome();
    document.title = "Review — JS Organish";
    api.renderList();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // =====================================================================
  //  Yon paneldagi "🔥 Bugun" bo'limi
  // =====================================================================
  api.onListRender(() => {
    const ul = $("#practiceNav");
    if (!ul) return;
    const due = dueList().length, p = todayPoints();
    ul.innerHTML = "";
    const item = (icon, title, meta, active, onClick) => {
      const li = document.createElement("li");
      li.className = "project-item" + (active ? " active" : "");
      li.innerHTML = `<span class="num">${icon}</span><span class="name"></span><span class="side-meta">${meta}</span>`;
      li.querySelector(".name").textContent = title;
      li.addEventListener("click", onClick);
      ul.appendChild(li);
    };
    item("🎯", "Today's goal", `${p}/${goal} ⭐`, false, () => chip.click());
    item("🔁", "Review", due ? `<span class="pill">${due}</span>` : "✓", state.view === "review", () => go("review"));
  });

  // Another window (for example the 🖥️ code window) earned points or answered questions:
  // take its fresh data, so this window does not save its old copy over it
  const refill = (obj, fresh) => { Object.keys(obj).forEach((k) => delete obj[k]); Object.assign(obj, fresh); };
  window.addEventListener("storage", (e) => {
    if (e.key === "jso:activity") refill(log, store.get("activity", {}));
    else if (e.key === "jso:srs") refill(srs, store.get("srs", {}));
    else if (e.key === "jso:goal") goal = store.get("goal", 3);
    else return;
    updateChip();
    if (state.view === "home") renderDaily();
    api.renderList();
  });

  updateChip();
});
