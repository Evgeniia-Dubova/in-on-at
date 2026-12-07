// Набір ігор для будь-якого уроку. Урок дає лише дані.
//   Games.tabs(el, [{ name, desc, run(box) }])       — вкладки з кількома іграми
//   Games.choice(box, { items:[{ q:"I ___ home.", opts:["was","were"], a:0, why }], n })
//   Games.build(box,  { items:[{ words:["Did","you","play","?"], ua, why }], n })
//   Games.fix(box,    { items:[{ words:["I","didn't","played","tennis."], bad:2, good:"play", why }], n })
//   Games.match(box,  { pairs:[["play","played"], ...], n })
//   Games.order(box,  { stories:[{ title, steps:[{ t, pic }] }] })
//   Games.zones(box,  { items:[{ s, zone:"past"|"now"|"future", why }], n, zones?:{ key:[ua, en] } })
// Спільні опції: color (колір героя), hero (слово на герої), onResult(item, ok)
(() => {
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const SV = `stroke="${typeof L !== "undefined" ? L : "#4a3d63"}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" fill="none"`;
  const hero = (w, color, arms = "up") => typeof B === "function"
    ? `<svg class="ill gm-hero" viewBox="-38 -74 76 78" ${SV} aria-hidden="true"><g class="hh" style="--c:${color}">${B(0, 0, w, { arms })}</g></svg>` : "";
  const hop = (box) => { const h = box.querySelector(".gm-hero .hh"); if (!h) return; h.classList.remove("hop"); void h.getBoundingClientRect(); h.classList.add("hop"); };
  const frame = (box, cfg, title) => {
    box.innerHTML = `<div class="gm"><div class="gm-top"><span class="gm-title">${esc(title || "")}</span><span class="gm-prog"></span></div><div class="gm-body"></div><div class="gm-fb" aria-live="polite"></div></div>`;
    return { body: box.querySelector(".gm-body"), prog: box.querySelector(".gm-prog"), fb: box.querySelector(".gm-fb") };
  };
  const say = (fb, ok, html) => { fb.innerHTML = `<div class="g-fb ${ok ? "good" : "bad"}">${html}</div>`; };
  const endScreen = (box, cfg, ok, total, missed, again, fmt) => {
    box.innerHTML = `<div class="gm"><div class="g-end">${hero(ok === total ? "yes!" : "ok", cfg.color || "var(--aux)")}
      <span class="big">${ok} / ${total}</span><p>${ok === total ? "Ідеально!" : ok >= total * .7 ? "Дуже добре!" : "Ще трохи практики — і все вийде."}</p>
      ${missed.length ? `<div class="gm-miss"><b>Повтори:</b>${missed.map((m) => `<div class="m">${fmt(m)}</div>`).join("")}</div>` : ""}
      <button type="button" class="go">Ще раз</button></div></div>`;
    hop(box);
    box.querySelector(".go").addEventListener("click", again);
  };

  const Games = {
    tabs(el, list) {
      el.innerHTML = `<div class="gm-tabs" role="tablist">${list.map((g, i) => `<button type="button" role="tab" data-i="${i}" aria-selected="${i === 0}">${esc(g.name)}</button>`).join("")}</div>
        <p class="gm-desc muted"></p><div class="gm-box"></div>`;
      const box = el.querySelector(".gm-box"), desc = el.querySelector(".gm-desc");
      const open = (i) => {
        el.querySelectorAll(".gm-tabs button").forEach((b) => b.setAttribute("aria-selected", b.dataset.i == i));
        desc.textContent = list[i].desc || "";
        try { list[i].run(box); } catch (e) { console.error(e); box.textContent = "Не вдалося запустити гру."; }
      };
      el.querySelector(".gm-tabs").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) open(+b.dataset.i); });
      open(0);
    },

    choice(box, cfg) {
      const items = shuffle(cfg.items).slice(0, cfg.n || 10);
      let i = 0, ok = 0; const missed = [];
      const ask = () => {
        if (i >= items.length) return endScreen(box, cfg, ok, items.length, missed, () => Games.choice(box, cfg), (m) => `<span class="yes">${esc(m.q.replace("___", m.opts[m.a]))}</span><span class="why">${esc(m.why || "")}</span>`);
        const it = items[i], f = frame(box, cfg, cfg.title);
        f.prog.textContent = `${i + 1} / ${items.length} · правильно ${ok}`;
        f.body.innerHTML = `<div class="g-q">${hero(cfg.hero || "?", cfg.color || "var(--aux)")}<div class="g-text">${it.pre ? `<small>${esc(it.pre)}</small>` : ""}${esc(it.q).replace("___", '<span class="gap">?</span>')}</div></div>
          <div class="opts">${it.opts.map((o, k) => `<button type="button" class="opt" data-k="${k}">${esc(o)}</button>`).join("")}</div>`;
        let miss = false, lock = false;
        f.body.querySelector(".opts").addEventListener("click", (e) => {
          const b = e.target.closest(".opt"); if (!b || lock) return;
          if (+b.dataset.k === it.a) {
            lock = true; b.classList.add("right"); f.body.querySelector(".gap").textContent = it.opts[it.a];
            if (!miss) ok++; cfg.onResult?.(it, !miss);
            say(f.fb, true, `Так! ${esc(it.why || "")}`); hop(box);
            setTimeout(() => { i++; ask(); }, 1200);
          } else {
            b.classList.add("wrong");
            if (!miss) { miss = true; missed.push(it); }
            say(f.fb, false, `Не зовсім.<small>Підказка: ${esc(it.why || "подумай ще")}</small>`);
          }
        });
      };
      ask();
    },

    build(box, cfg) {
      const items = shuffle(cfg.items).slice(0, cfg.n || 6);
      let i = 0, ok = 0; const missed = [];
      const ask = () => {
        if (i >= items.length) return endScreen(box, cfg, ok, items.length, missed, () => Games.build(box, cfg), (m) => `<span class="yes">${esc(m.words.join(" ").replace(/ ([?.!,])/g, "$1"))}</span><span class="why">${esc(m.why || "")}</span>`);
        const it = items[i], f = frame(box, cfg, cfg.title);
        f.prog.textContent = `${i + 1} / ${items.length} · правильно ${ok}`;
        const bank = shuffle(it.words.map((w, k) => ({ w, k })));
        let line = [], miss = false;
        const draw = () => {
          f.body.innerHTML = `<div class="g-q">${hero(cfg.hero || "?", cfg.color || "var(--aux)")}<div class="g-text"><small>Склади речення:</small>${esc(it.ua || "")}</div></div>
            <div class="bl-line">${line.map((t, n) => `<button type="button" class="brick in" data-n="${n}">${esc(t.w)}</button>`).join("") || '<span class="muted">торкайся слів нижче</span>'}</div>
            <div class="bl-bank">${bank.map((t, n) => line.includes(t) ? `<span class="brick ghost">${esc(t.w)}</span>` : `<button type="button" class="brick" data-b="${n}">${esc(t.w)}</button>`).join("")}</div>
            <div class="bl-act"><button type="button" class="go" ${line.length === it.words.length ? "" : "disabled"}>Перевірити</button></div>`;
        };
        draw();
        f.body.addEventListener("click", (e) => {
          const b = e.target.closest(".brick, .go"); if (!b) return;
          if (b.dataset.b != null) { line.push(bank[+b.dataset.b]); f.fb.innerHTML = ""; draw(); }
          else if (b.dataset.n != null) { line.splice(+b.dataset.n, 1); f.fb.innerHTML = ""; draw(); }
          else if (b.classList.contains("go")) {
            const good = line.map((t) => t.w).join(" ") === it.words.join(" ");
            if (good) {
              if (!miss) ok++; cfg.onResult?.(it, !miss);
              f.body.querySelector(".bl-line").classList.add("done");
              say(f.fb, true, `Так! ${esc(it.why || "")}`); hop(box);
              setTimeout(() => { i++; ask(); }, 1400);
            } else {
              if (!miss) { miss = true; missed.push(it); }
              f.body.querySelector(".bl-line").classList.add("shake");
              say(f.fb, false, `Ще не так. Торкнись слова в реченні, щоб забрати його.<small>${esc(it.why || "")}</small>`);
            }
          }
        });
      };
      ask();
    },

    fix(box, cfg) {
      const items = shuffle(cfg.items).slice(0, cfg.n || 6);
      let i = 0, ok = 0; const missed = [];
      const ask = () => {
        if (i >= items.length) return endScreen(box, cfg, ok, items.length, missed, () => Games.fix(box, cfg), (m) => `<span class="no"><s>${esc(m.words[m.bad])}</s> → <b>${esc(m.good)}</b></span><span class="why">${esc(m.why || "")}</span>`);
        const it = items[i], f = frame(box, cfg, cfg.title);
        f.prog.textContent = `${i + 1} / ${items.length} · правильно ${ok}`;
        f.body.innerHTML = `<div class="g-q">${hero(cfg.hero || "?", cfg.color || "var(--neg)")}<div class="g-text"><small>Знайди слово з помилкою і торкнись його:</small></div></div>
          <div class="fx-line">${it.words.map((w, k) => `<button type="button" class="fx-w" data-k="${k}">${esc(w)}</button>`).join("")}</div>`;
        let miss = false, lock = false;
        f.body.querySelector(".fx-line").addEventListener("click", (e) => {
          const b = e.target.closest(".fx-w"); if (!b || lock) return;
          if (+b.dataset.k === it.bad) {
            lock = true; b.classList.add("fixed"); b.innerHTML = `<s>${esc(it.words[it.bad])}</s> ${esc(it.good)}`;
            if (!miss) ok++; cfg.onResult?.(it, !miss);
            say(f.fb, true, `Знайшла! ${esc(it.why || "")}`); hop(box);
            setTimeout(() => { i++; ask(); }, 1600);
          } else {
            b.classList.add("okw");
            if (!miss) { miss = true; missed.push(it); }
            say(f.fb, false, `Тут усе гаразд. Шукай далі.`);
          }
        });
      };
      ask();
    },

    match(box, cfg) {
      const pairs = shuffle(cfg.pairs).slice(0, cfg.n || 6);
      const cards = shuffle(pairs.flatMap((p, k) => [{ t: p[0], k, s: 0 }, { t: p[1], k, s: 1 }]));
      let open = [], moves = 0, found = 0, lock = false;
      const f = frame(box, cfg, cfg.title);
      const prog = () => { f.prog.textContent = `пар знайдено: ${found} / ${pairs.length} · ходів ${moves}`; };
      prog();
      f.body.innerHTML = `<div class="mt-grid">${cards.map((c, n) => `<button type="button" class="mt" data-n="${n}" aria-label="Картка"><span class="mt-in"><span class="mt-f">?</span><span class="mt-b ${c.s ? "s1" : "s0"}">${esc(c.t)}</span></span></button>`).join("")}</div>`;
      f.body.querySelector(".mt-grid").addEventListener("click", (e) => {
        const b = e.target.closest(".mt"); if (!b || lock || b.classList.contains("on")) return;
        b.classList.add("on"); open.push(b);
        if (open.length < 2) return;
        moves++; lock = true;
        const [a, c] = open.map((x) => cards[+x.dataset.n]);
        if (a.k === c.k) {
          open.forEach((x) => x.classList.add("done")); found++; open = []; lock = false; prog();
          say(f.fb, true, `${esc(a.s ? c.t : a.t)} → ${esc(a.s ? a.t : c.t)}`);
          if (found === pairs.length) setTimeout(() => {
            box.innerHTML = `<div class="gm"><div class="g-end">${hero("yes!", cfg.color || "var(--aux)")}<span class="big">${moves} ходів</span><p>Усі пари знайдено!</p><button type="button" class="go">Ще раз</button></div></div>`;
            hop(box); box.querySelector(".go").addEventListener("click", () => Games.match(box, cfg));
          }, 700);
        } else {
          prog(); setTimeout(() => { open.forEach((x) => x.classList.remove("on")); open = []; lock = false; }, 900);
        }
      });
    },

    order(box, cfg) {
      const stories = shuffle(cfg.stories);
      let s = 0;
      const next = () => {
        if (s >= stories.length) {
          box.innerHTML = `<div class="gm"><div class="g-end">${hero("yes!", cfg.color || "var(--aux)")}<span class="big">${stories.length} історії</span><p>Усі історії зібрано!</p><button type="button" class="go">Ще раз</button></div></div>`;
          hop(box); box.querySelector(".go").addEventListener("click", () => Games.order(box, cfg)); return;
        }
        const st = stories[s], f = frame(box, cfg, cfg.title);
        f.prog.textContent = `історія ${s + 1} / ${stories.length}`;
        const mix = shuffle(st.steps.map((x, k) => ({ ...x, k })));
        let want = 0;
        f.body.innerHTML = `<div class="g-text"><small>Торкайся подій у тому порядку, як вони сталися:</small>${esc(st.title)}</div>
          <div class="od-grid">${mix.map((x) => `<button type="button" class="od" data-k="${x.k}">${x.pic || ""}<span class="od-t">${x.t}</span><span class="od-n"></span></button>`).join("")}</div>`;
        f.body.querySelector(".od-grid").addEventListener("click", (e) => {
          const b = e.target.closest(".od"); if (!b || b.classList.contains("done")) return;
          if (+b.dataset.k === want) {
            b.classList.add("done"); b.querySelector(".od-n").textContent = ++want;
            if (want === st.steps.length) { say(f.fb, true, "Так! Історія зібрана."); hop(box); setTimeout(() => { s++; next(); }, 1500); }
            else f.fb.innerHTML = "";
          } else { b.classList.remove("shake"); void b.offsetWidth; b.classList.add("shake"); say(f.fb, false, "Це сталося пізніше. Що було спочатку?"); }
        });
      };
      next();
    },

    zones(box, cfg) {
      const items = shuffle(cfg.items).slice(0, cfg.n || 8);
      let i = 0, ok = 0; const missed = [];
      const Z = cfg.zones || { past: ["минуле", "past"], now: ["зараз", "now"], future: ["майбутнє", "future"] };
      const ask = () => {
        if (i >= items.length) return endScreen(box, cfg, ok, items.length, missed, () => Games.zones(box, cfg), (m) => `<span class="yes">${esc(m.s)} → ${Z[m.zone][0]}</span><span class="why">${esc(m.why || "")}</span>`);
        const it = items[i], f = frame(box, cfg, cfg.title);
        f.prog.textContent = `${i + 1} / ${items.length} · правильно ${ok}`;
        f.body.innerHTML = `<div class="zn-card">${esc(it.s)}</div>
          <div class="zn-line" style="grid-template-columns:repeat(${Object.keys(Z).length},1fr)">${Object.entries(Z).map(([k, [ua, en]]) => `<button type="button" class="zn ${k}" data-z="${k}"><b>${en}</b><span>${ua}</span></button>`).join("")}</div>`;
        let miss = false, lock = false;
        f.body.querySelector(".zn-line").addEventListener("click", (e) => {
          const b = e.target.closest(".zn"); if (!b || lock) return;
          if (b.dataset.z === it.zone) {
            lock = true; b.classList.add("right");
            if (!miss) ok++; cfg.onResult?.(it, !miss);
            say(f.fb, true, `Так! ${esc(it.why || "")}`);
            f.body.querySelector(".zn-card").classList.add("fly-" + it.zone);
            setTimeout(() => { i++; ask(); }, 1200);
          } else {
            b.classList.add("wrong"); if (!miss) { miss = true; missed.push(it); }
            say(f.fb, false, `Не зовсім.<small>Підказка: ${esc(it.why || "")}</small>`);
          }
        });
      };
      ask();
    },
  };
  window.Games = Games;
})();
