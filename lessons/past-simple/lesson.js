// Урок Past Simple: was / were, -ed, заперечення й питання. Пояснення, приклади й ілюстрації власні.
(() => {
  const T1 = "#f2762e", T2 = "#4f6bed", GREY = "#c9c2d6";
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const SVGA = `stroke="${L}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" fill="none"`;
  const heroSvg = (word, color, arms = "wave", vb = "-38 -74 76 78") =>
    `<svg class="ill" viewBox="${vb}" ${SVGA} aria-hidden="true"><g class="hh" style="--c:${color}">${B(0, 0, word, { arms })}</g></svg>`;
  const jump = (el) => { if (!el) return; el.classList.remove("hop"); void el.getBoundingClientRect(); el.classList.add("hop"); };
  document.addEventListener("animationend", (e) => e.target.closest?.(".hop")?.classList.remove("hop"));
  // [слово] — бірюзове, {слово} — фіолетове
  const sent = (s) => esc(s).replace(/\[(.+?)\]/g, `<span class="prep" tabindex="0" style="--c:${T1}">$1</span>`)
    .replace(/\{(.+?)\}/g, `<span class="prep" tabindex="0" style="--c:${T2}">$1</span>`);
  const exList = (el, list) => { el.innerHTML = list.map(([en, ua]) => `<li><span class="en">${sent(en)}</span><span class="tr">${esc(ua)}</span></li>`).join(""); };
  const run = (f) => { try { f(); } catch (e) { console.error(e); } };

  // ---------- ТАЙМЛАЙН ----------
  run(() => {
    const marks = [["when I was a child", 70], ["last week", 230], ["yesterday", 360], ["last night", 470]];
    document.getElementById("timeline").innerHTML = `<svg class="ill" viewBox="0 0 760 170" ${SVGA} role="img" aria-label="Шкала часу: минуле ліворуч, зараз праворуч">
      <rect x="10" y="96" width="560" height="10" rx="5" fill="color-mix(in srgb, ${T1} 25%, #fff)" stroke="none"/>
      <path d="M570 101 H740" stroke-width="3" stroke-dasharray="2 8" opacity=".35"/>
      ${marks.map(([t, x]) => `<circle cx="${x}" cy="101" r="6" fill="${T1}" stroke="#fff" stroke-width="2"/>${txt(x, 138, t, 14, "#4a3d63")}`).join("")}
      <path d="M620 70 V132" stroke-width="3"/>${txt(620, 158, "NOW · зараз", 15, "#4a3d63")}
      ${txt(290, 30, "PAST · минуле — тут Past Simple", 17, T1)}
      <g class="tl-h" style="--c:${T1}">${B(420, 92, "was", { arms: "wave", s: .95 })}</g>
      <g class="tl-h" style="--c:${GREY}">${B(680, 92, "am", { arms: "down", s: .95 })}</g></svg>`;
    document.getElementById("timeline").addEventListener("click", () => document.querySelectorAll(".tl-h").forEach(jump));
  });

  // ---------- WAS / WERE ----------
  run(() => {
    const pairs = [["am / is", "was", T1, "я / він, вона, воно — був, була, було"], ["are", "were", T2, "ти, ви, ми, вони — були"]];
    document.getElementById("pairs").innerHTML = pairs.map(([now, past, c, ua]) =>
      `<div class="pair">${heroSvg(past, c)}<div><span class="now">${now}</span> <span class="arr">→</span> <span class="past" style="color:color-mix(in srgb,${c} 85%,#2b1638)">${past}</span><small>${ua}</small></div></div>`).join("");
    document.getElementById("pairs").addEventListener("click", (e) => jump(e.target.closest(".pair")?.querySelector(".hh")));
    const grp = [["was", T1, [["I", "я"], ["he", "він"], ["she", "вона"], ["it", "воно"]], "wasn't = was not"],
      ["were", T2, [["you", "ти / ви"], ["we", "ми"], ["they", "вони"]], "weren't = were not"]];
    document.getElementById("who").innerHTML = grp.map(([k, c, ps, neg]) =>
      `<div class="grp" style="--c:${c}"><span class="k">${k}</span><div class="pron">${ps.map(([e, u]) => `<span>${e} <i>${u}</i></span>`).join("")}</div><span class="muted">${neg}</span></div>`).join("");
    exList(document.getElementById("beEx"), [
      ["I [was] at home last night.", "Я була вдома минулого вечора."],
      ["They {were} happy.", "Вони були щасливі."],
      ["She [wasn't] tired.", "Вона не була втомлена."],
      ["{Were} you late? — Yes, I [was].", "Ти запізнилась? — Так."],
      ["Where {were} you at ten o'clock?", "Де ти була о десятій?"],
    ]);
  });

  // ---------- -ED ----------
  run(() => {
    const rules = [
      ["Більшість дієслів", "+ ed", "play → play<span class=\"end\">ed</span>", "watch → watch<span class=\"end\">ed</span>"],
      ["Закінчується на -e", "+ d", "live → live<span class=\"end\">d</span>", "arrive → arrive<span class=\"end\">d</span>"],
      ["Приголосна + y", "y → ied", "stud<s>y</s> → stud<span class=\"end2\">ied</span>", "cr<s>y</s> → cr<span class=\"end2\">ied</span>"],
    ];
    document.getElementById("rules").innerHTML = rules.map(([w, h, a, b]) => `<div class="rule"><span class="when">${w}</span><span class="how">${h}</span><span class="ex">${a}</span><span class="ex">${b}</span></div>`).join("") +
      `<div class="rule"><span class="when">Але голосна + y</span><span class="how">+ ed</span><span class="ex">play → play<span class="end">ed</span></span><span class="ex">stay → stay<span class="end">ed</span></span></div>`;

    const V = [["play", "грати"], ["watch", "дивитись"], ["call", "дзвонити"], ["finish", "закінчувати"], ["stay", "залишатись"],
      ["live", "жити"], ["arrive", "приїжджати"], ["like", "подобатись"], ["study", "вчити"], ["cry", "плакати"], ["try", "пробувати"], ["talk", "говорити"]];
    const ed = (v) => /[^aeiou]y$/.test(v) ? [v.slice(0, -1), "ied", 3, "приголосна + y: y міняємо на ied"]
      : v.endsWith("e") ? [v, "d", 2, "закінчується на -e: додаємо лише d"]
      : [v, "ed", 1, /y$/.test(v) ? "голосна + y: просто + ed" : "звичайне дієслово: + ed"];
    const chips = document.getElementById("mChips"), out = document.getElementById("mOut");
    chips.innerHTML = V.map(([v]) => `<button type="button" data-v="${v}" aria-pressed="false">${v}</button>`).join("");
    const show = (v) => {
      const [stem, end, kind, why] = ed(v);
      const ua = V.find((x) => x[0] === v)[1];
      chips.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.v === v));
      out.innerHTML = `${heroSvg("-" + end, kind === 3 ? T2 : T1)}<span class="m-word">${v}</span><span class="m-arrow">→</span>
        <span class="m-res">${stem}<span class="${kind === 3 ? "end2" : "end"}">${end}</span></span><span class="m-rule">${why} · ${ua}</span>`;
      jump(out.querySelector(".hh"));
    };
    chips.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) show(b.dataset.v); });
    show("play");
    exList(document.getElementById("edEx"), [
      ["I [played] the piano when I was a child.", "Я грала на піаніно, коли була дитиною."],
      ["We [watched] a film last night.", "Ми дивились фільм учора ввечері."],
      ["They [arrived] at the station early.", "Вони приїхали на вокзал рано."],
      ["She {studied} English yesterday.", "Вона вчила англійську вчора."],
    ]);
  });

  // ---------- СЛОВА ЧАСУ ----------
  run(() => {
    const W = [["yesterday", "вчора"], ["last night", "минулого вечора"], ["last week", "минулого тижня"], ["last weekend", "минулих вихідних"],
      ["last year", "минулого року"], ["two days ago", "два дні тому"], ["in 2020", "у 2020 році"], ["when I was a child", "коли я була дитиною"]];
    document.getElementById("timeWords").innerHTML = W.map(([e, u]) => `<div class="tw"><b>${e}</b><span>${u}</span></div>`).join("");
  });

  // ---------- КОНСТРУКТОР ----------
  run(() => {
    const SUBJ = [["I", "was"], ["you", "were"], ["he", "was"], ["she", "was"], ["it", "was"], ["we", "were"], ["they", "were"]];
    const ACT = [
      ["be", "be: tired", "tired", "втомлений"], ["be", "be: at home", "at home", "вдома"], ["be", "be: late", "late", "запізнився"],
      ["v", "play the guitar", "play|played|the guitar", "грати на гітарі"], ["v", "watch a film", "watch|watched|a film", "дивитись фільм"],
      ["v", "study for the exam", "study|studied|for the exam", "вчити до іспиту"], ["v", "like the food", "like|liked|the food", "смакувати їжа"],
    ];
    const st = { s: 0, a: 0, m: "+" };
    const box = document.getElementById("builder");
    box.innerHTML = `
      <div class="b-row"><span>Хто</span><div class="seg" data-k="s">${SUBJ.map(([s], i) => `<button type="button" data-i="${i}">${s}</button>`).join("")}</div></div>
      <div class="b-row"><span>Що</span><div class="seg" data-k="a">${ACT.map((a, i) => `<button type="button" data-i="${i}">${a[1]}</button>`).join("")}</div></div>
      <div class="b-row"><span>Тип</span><div class="seg" data-k="m">${[["+", "+ ствердження"], ["-", "− заперечення"], ["?", "? питання"]].map(([m, t]) => `<button type="button" data-i="${m}">${t}</button>`).join("")}</div></div>
      <div class="b-out" id="bOut" aria-live="polite"></div>`;
    const cap = (s) => s[0].toUpperCase() + s.slice(1);
    function render() {
      box.querySelectorAll(".seg").forEach((g) => g.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(st[g.dataset.k]) === b.dataset.i)));
      const [subj, be] = SUBJ[st.s], act = ACT[st.a];
      const c = be === "was" ? "k1" : "k2", col = be === "was" ? T1 : T2;
      let html, key, kc = col, formula;
      if (act[0] === "be") {
        if (st.m === "+") { html = `${cap(subj)} <span class="${c}">${be}</span> ${act[2]}.`; key = be; formula = `<b>${subj}</b> + <b>${be}</b> + …`; }
        else if (st.m === "-") { html = `${cap(subj)} <span class="${c}">${be}n't</span> ${act[2]}.`; key = be + "n't"; formula = `<b>${subj}</b> + <b>${be}n't</b> (= ${be} not) + …`; }
        else { html = `<span class="${c}">${cap(be)}</span> ${subj} ${act[2]}?`; key = be; formula = `Питання: <b>${be}</b> стає першим — <b>${cap(be)}</b> + <b>${subj}</b> + …?`; }
      } else {
        const [base, past, rest] = act[2].split("|");
        kc = T1;
        if (st.m === "+") { const i = past.lastIndexOf(base.endsWith("y") ? "ied" : base.endsWith("e") ? "d" : "ed");
          html = `${cap(subj)} ${past.slice(0, i)}<span class="k1">${past.slice(i)}</span> ${rest}.`; key = "-" + past.slice(i); formula = `<b>${subj}</b> + дієслово<b>-ed</b> — однаково для всіх`; }
        else if (st.m === "-") { html = `${cap(subj)} <span class="k2">didn't</span> ${base} ${rest}.`; key = "didn't"; kc = T2; formula = `<b>${subj}</b> + <b>didn't</b> + дієслово <b>без -ed</b> (${base}, не ${past})`; }
        else { html = `<span class="k2">Did</span> ${subj} ${base} ${rest}?`; key = "did"; kc = T2; formula = `<b>Did</b> + <b>${subj}</b> + дієслово <b>без -ed</b> + …?`; }
      }
      const out = document.getElementById("bOut");
      out.innerHTML = `${heroSvg(key.length > 6 ? key.slice(0, 6) : key, kc, st.m === "?" ? "up" : "wave")}<span class="sent">${html}</span><span class="formula">${formula} · ${act[3]}</span>`;
      jump(out.querySelector(".hh"));
    }
    box.addEventListener("click", (e) => {
      const b = e.target.closest(".seg button"); if (!b) return;
      const k = b.closest(".seg").dataset.k;
      st[k] = k === "m" ? b.dataset.i : +b.dataset.i;
      render();
    });
    render();
  });

  // ---------- ПОМИЛКИ ----------
  run(() => {
    const M = [
      ["You <s>was</s> late.", "You <b>were</b> late.", "you, we, they — завжди were"],
      ["<s>Was</s> you happy?", "<b>Were</b> you happy?", "у питанні теж were для you"],
      ["I didn't <s>played</s> tennis.", "I didn't <b>play</b> tennis.", "після didn't — без -ed"],
      ["Did you <s>watched</s> the film?", "Did you <b>watch</b> the film?", "після did — без -ed"],
      ["She <s>studyed</s> a lot.", "She <b>studied</b> a lot.", "приголосна + y → ied"],
      ["They <s>arriveed</s> early.", "They <b>arrived</b> early.", "закінчується на -e → лише d"],
      ["I <s>didn't was</s> at home.", "I <b>wasn't</b> at home.", "з was / were не потрібне didn't"],
    ];
    document.getElementById("mist").innerHTML = M.map(([n, y, w]) => `<div class="m"><span class="no">✗ ${n}</span><span class="yes">✓ ${y}</span><span class="why">${w}</span></div>`).join("");
  });

  // ---------- ШПАРГАЛКА ----------
  run(() => {
    const G = [
      ["Бути (be)", ["I / he / she / it → <b>was</b>", "you / we / they → <i>were</i>", "− <b>wasn't</b> / <i>weren't</i>", "? <b>Was</b> he…? <i>Were</i> they…?"]],
      ["Інші дієслова", ["+ дієслово<b>-ed</b>: played, watched", "-e → <b>d</b>: lived", "приголосна + y → <i>ied</i>: studied"]],
      ["Заперечення й питання", ["− <i>didn't</i> + дієслово: didn't play", "? <i>Did</i> + хто + дієслово: Did you play?", "після did / didn't — <b>без -ed</b>"]],
      ["Коли", ["yesterday · last night · last week", "two days ago · when I was a child"]],
    ];
    document.getElementById("cheat").innerHTML = G.map(([h, ls]) => `<div class="cg"><h3>${h}</h3>${ls.map((l) => `<p>${l}</p>`).join("")}</div>`).join("");
  });

  // ---------- ГРА ----------
  run(() => {
    const Q = [
      ["I ___ at home last night.", ["was", "were"], 0, "I → was"],
      ["They ___ very tired.", ["was", "were"], 1, "they → were"],
      ["___ you late yesterday?", ["Was", "Were"], 1, "you → were, навіть у питанні"],
      ["She ___ happy at the party.", ["wasn't", "weren't"], 0, "she → was, тож wasn't"],
      ["We ___ at school on Monday.", ["was", "were"], 1, "we → were"],
      ["It ___ cold last week.", ["was", "were"], 0, "it → was"],
      ["I ___ Helen yesterday.", ["called", "call", "callied"], 0, "звичайне дієслово: + ed"],
      ["They ___ at the hotel early.", ["arrived", "arriveed", "arrive"], 0, "arrive закінчується на -e: + d"],
      ["She ___ a lot for her exam.", ["studyed", "studied", "study"], 1, "приголосна + y → ied"],
      ["My brother ___ when he lost the game.", ["cried", "cryed", "cry"], 0, "приголосна + y → ied"],
      ["We ___ the film last weekend.", ["watched", "watcht", "watch"], 0, "watch + ed"],
      ["He didn't ___ the food.", ["liked", "like"], 1, "після didn't — без -ed"],
      ["___ you play the guitar as a child?", ["Did", "Were"], 0, "з іншими дієсловами питання з Did"],
      ["I ___ in a small town when I was a child.", ["lived", "liveed", "live"], 0, "live + d"],
      ["They ___ like the music.", ["didn't", "weren't"], 0, "like — дієслово, тож didn't"],
      ["We ___ at the party for very long.", ["didn't stay", "didn't stayed"], 0, "після didn't — без -ed"],
      ["They ___ the game. Yes, they won!", ["played", "plaied"], 0, "голосна + y: просто + ed"],
      ["Where ___ you at ten o'clock?", ["was", "were"], 1, "you → were"],
    ];
    const box = document.getElementById("gameBox"), score = document.getElementById("gScore");
    let st;
    const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
    function start() { st = { list: shuffle(Q.slice()).slice(0, 10), i: 0, ok: 0, miss: [] }; ask(); }
    function ask() {
      if (st.i >= st.list.length) return end();
      const [s, opts] = st.list[st.i];
      score.textContent = `${st.i + 1} / ${st.list.length} · правильно ${st.ok}`;
      box.innerHTML = `<div class="g-q">${heroSvg("?", T1, "up")}<div class="g-text">${esc(s).replace("___", '<span class="gap">?</span>')}</div></div>
        <div class="opts">${opts.map((o, i) => `<button type="button" class="opt" data-i="${i}">${esc(o)}</button>`).join("")}</div><div id="gFb"></div>`;
    }
    function end() {
      score.textContent = "";
      box.innerHTML = `<div class="g-end">${heroSvg(st.ok >= 8 ? "yes!" : "was", T1, "up")}<span class="big">${st.ok} / ${st.list.length}</span>
        <p>${st.ok === st.list.length ? "Ідеально!" : st.ok >= 7 ? "Дуже добре!" : "Ще трохи практики — і все вийде."}</p>
        ${st.miss.length ? `<div class="mist" style="width:100%;text-align:left">${st.miss.map(([s, o, r, w]) => `<div class="m"><span class="yes">${esc(s.replace("___", o[r]))}</span><span class="why">${esc(w)}</span></div>`).join("")}</div>` : ""}
        <button type="button" class="go" id="gAgain">Ще раз</button></div>`;
      jump(box.querySelector(".hh"));
      document.getElementById("gAgain").addEventListener("click", start);
    }
    box.addEventListener("click", (e) => {
      const b = e.target.closest(".opt"); if (!b || box.dataset.lock === "1") return;
      const q = st.list[st.i], [s, opts, r, why] = q, i = +b.dataset.i;
      const fb = document.getElementById("gFb");
      if (i === r) {
        box.dataset.lock = "1";
        b.classList.add("right");
        if (!q.missed) st.ok++;
        box.querySelector(".gap").textContent = opts[r];
        fb.innerHTML = `<div class="g-fb good">Так! ${esc(why)}</div>`;
        jump(box.querySelector(".hh"));
        setTimeout(() => { box.dataset.lock = "0"; st.i++; ask(); }, 1200);
      } else {
        b.classList.add("wrong");
        if (!q.missed) { q.missed = true; st.miss.push(q); }
        fb.innerHTML = `<div class="g-fb bad">Не зовсім.<small>Підказка: ${esc(why)}</small></div>`;
      }
    });
    start();
  });

  // ---------- стрибки в прикладах + Перевір себе ----------
  run(() => {
    document.querySelectorAll(".exs").forEach((ul) => ul.addEventListener("click", (e) => {
      const li = e.target.closest("li"); if (!li) return;
      const sec = li.closest("section");
      const prep = li.querySelector(".prep");
      const purple = prep && prep.style.getPropertyValue("--c") === T2;
      const hs = [...sec.querySelectorAll(".hh")];
      jump(hs.find((h) => (h.style.getPropertyValue("--c") === T2) === purple) || hs[0]);
    }));
    const qm = document.getElementById("quizMode");
    qm.addEventListener("change", () => {
      document.body.classList.toggle("quiz", qm.checked);
      document.querySelectorAll(".prep.shown").forEach((p) => p.classList.remove("shown"));
    });
    document.addEventListener("click", (e) => { if (document.body.classList.contains("quiz") && e.target.classList?.contains("prep")) e.target.classList.add("shown"); });
  });
})();
