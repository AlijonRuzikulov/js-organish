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
        toast(`🎯 Bugungi maqsad bajarildi! 🔥 ${streak()} kun ketma-ket`);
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
    chip.title = `Kunlik seriya: ${s} kun · Bugun: ${p}/${goal} ⭐`;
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
  const WEEK = ["Ya", "Du", "Se", "Ch", "Pa", "Ju", "Sh"]; // getDay(): 0 — yakshanba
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
    const msg = p >= goal ? "🎉 Bugungi maqsad bajarildi! Ertaga ham qaytib keling — seriya o'sib boradi."
      : p > 0 ? `Yana <b>${goal - p} ⭐</b> — va bugungi maqsad bajariladi!`
      : s > 0 ? "Seriyani uzmang — bugun bitta mashq yeching! 💪"
      : "Bugun bitta mashq yechib, seriyani boshlang. Har kuni oz-ozdan — eng tez yo'l!";

    box.innerHTML = `
      <div class="ring${p >= goal ? " full" : ""}">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <circle class="ring-bg" cx="50" cy="50" r="${R}"></circle>
          <circle class="ring-fg" cx="50" cy="50" r="${R}" style="stroke-dasharray:${C};stroke-dashoffset:${C}"></circle>
        </svg>
        <div class="ring-text"><b>${p}/${goal}</b><small>⭐ bugun</small></div>
      </div>
      <div class="daily-info">
        <h3>${s > 0 ? `🔥 ${s} kunlik seriya` : "🔥 Seriyani boshlang!"} <small>Eng yaxshi: ${best} kun</small></h3>
        <p class="daily-msg">${msg}</p>
        <div class="week">${days.join("")}</div>
        <div class="goal-pick"><span>Kunlik maqsad:</span>
          ${[[1, "Yengil"], [3, "O'rtacha"], [5, "Jiddiy"]].map(([g, t]) =>
            `<button class="chip${g === goal ? " active" : ""}" data-goal="${g}">${g} ⭐ ${t}</button>`).join("")}
        </div>
      </div>
      <div class="daily-actions">
        <button class="btn btn-primary" data-act="review">🔁 Takrorlash${due ? ` <span class="pill">${due}</span>` : ""}</button>
        <button class="btn btn-ghost" data-act="bug">🐞 Xatoni top</button>
        <small>⭐ Dars mashqi — 1 · Xato tuzatish — 1<br>⭐ Takrorlash — 1 · Loyiha — 2</small>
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
      toast(`🎯 Kunlik maqsad: ${goal} ⭐`);
    }));
    box.querySelector('[data-act="review"]').addEventListener("click", () => go("review"));
    box.querySelector('[data-act="bug"]').addEventListener("click", () => {
      const b = BUGS.find((x) => !state.done.has(lessonKey(x.id, "b"))) || BUGS[0];
      if (b) go("b/" + b.id);
    });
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
        <h1 class="article-title">🔁 Takrorlash</h1>
        <p class="article-intro">O'rganilgan narsa takrorlanmasa, bir haftada ~70% unutiladi. Bu yerda o'tilgan darslardan savollar
          <b>oraliqli takrorlash</b> usulida qaytadi: to'g'ri javob bergan savolingiz keyingi safar 3, 7, 14 kundan keyin,
          xato qilganingiz esa ertaga yana so'raladi. Shunday qilib bilim uzoq muddatli xotiraga o'tadi.</p>
        <div class="rv-stats">
          <div><b>${due.length}</b><small>bugun takrorlash kerak</small></div>
          <div><b>${unlocked}</b><small>ochilgan savol</small></div>
          <div><b>${total}</b><small>jami savol</small></div>
        </div>
        <div class="rv-actions">
          ${due.length
            ? `<button class="btn btn-primary" data-mode="due">▶ Boshlash (${Math.min(10, due.length)} ta savol)</button>`
            : `<p class="rv-empty">${unlocked
                ? "🎉 Bugun uchun hamma savollar takrorlangan! Ertaga yangilari qo'shiladi."
                : "📚 Hali birorta dars \"o'rganildi\" deb belgilanmagan. Dars mashqini bajarsangiz, o'sha darsning savollari shu yerga qo'shiladi."}</p>`}
          <button class="btn btn-ghost" data-mode="free">🎲 Erkin mashq: ${unlocked ? "o'tilgan darslardan" : "barcha darslardan"} 10 ta savol</button>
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
          <button class="btn btn-small btn-ghost" data-act="quit">✕ Tugatish</button>
          <div class="rv-bar"><div class="rv-fill" style="width:${progress}%"></div></div>
          <span class="rv-count">${session.answered + 1} / ${session.total + session.requeued.size}</span>
        </div>
        <div class="rv-card">
          <span class="rv-tag">${lesson ? esc(lesson.emoji + " " + lesson.title) : ""}${session.requeued.has(q.id) ? " · 🔁 qayta" : ""}</span>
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
    fb.innerHTML = `<b>${ok ? "✅ To'g'ri!" : "❌ Noto'g'ri"}</b> <span>${esc(q.why || "")}</span>
      ${ok ? "" : "<small>Bu savol sessiya oxirida yana bir bor so'raladi.</small>"}
      <button class="btn btn-primary btn-small" data-act="next">${session.queue.length ? "Keyingi →" : "Natijani ko'rish"} <kbd>Enter</kbd></button>`;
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
        <h1 class="article-title">${s.correct} / ${s.answered} to'g'ri</h1>
        <div class="rv-bar big"><div class="rv-fill" style="width:${pct}%"></div></div>
        <p class="article-intro">${pct >= 90 ? "Ajoyib natija! Bilimlaringiz mustahkam."
          : pct >= 70 ? "Yaxshi! Xato qilgan savollaringiz ertaga yana chiqadi."
          : "Hech qisi yo'q — takrorlash aynan shuning uchun kerak. Quyidagi darslarni yana bir ko'rib chiqing."}</p>
        ${weak.length ? `<h3>📖 Qayta o'qish tavsiya etiladi:</h3><div class="rv-weak">${weak.map((w) =>
          `<button class="btn btn-ghost btn-small" data-go="${w.k.replace(":", "/")}">${esc(w.l.emoji + " " + w.l.title)}</button>`).join("")}</div>` : ""}
        <div class="rv-actions">
          <button class="btn btn-primary" data-act="again">🎲 Yana 10 ta savol</button>
          <button class="btn btn-ghost" data-act="home">🏠 Bosh sahifa</button>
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
    document.title = "Takrorlash — JS Organish";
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
    item("🎯", "Bugungi maqsad", `${p}/${goal} ⭐`, false, () => chip.click());
    item("🔁", "Takrorlash", due ? `<span class="pill">${due}</span>` : "✓", state.view === "review", () => go("review"));
  });

  updateChip();
});
