// Урок Past Simple: was / were, -ed, заперечення й питання. Пояснення, приклади й ілюстрації власні.
(() => {
  const T1 = "#f2762e", T2 = "#4f6bed", GREY = "#c9c2d6";
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const SVGA = `stroke="${L}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" fill="none"`;
  const heroSvg = (word, color, arms = "wave", vb = "-38 -74 76 78", o = {}) =>
    `<svg class="ill" viewBox="${o.extra === ACC.sack ? "-38 -74 88 78" : vb}" ${SVGA} aria-hidden="true"><g class="hh" style="--c:${color}">${B(0, 0, word, { arms, ...o })}</g></svg>`;
  const WAS = { extra: ACC.clock, closed: true }, NOW = { extra: ACC.now }, WILL = { extra: ACC.binoculars }, DID = { extra: ACC.sack };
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
      <g class="tl-h" style="--c:${T1}">${B(420, 92, "was", { arms: "down", s: .95, ...WAS })}</g>
      <g class="tl-h" style="--c:${GREY}">${B(680, 92, "am", { arms: "down", s: .95, ...NOW })}</g></svg>`;
    document.getElementById("timeline").addEventListener("click", () => document.querySelectorAll(".tl-h").forEach(jump));
  });

  // ---------- ПОДОРОЖ У ЧАСІ (іграшка) ----------
  run(() => {
    const P = [
      { x: 180, w: "was", o: WAS, lab: "yesterday · вчора", s1: `I <span class="c-aux">was</span> tired.`, s2: `She play<span class="c-end">ed</span> tennis.`, ua: "Я була втомлена. Вона грала в теніс." },
      { x: 400, w: "am", o: NOW, lab: "now · зараз", s1: `I <span class="c-aux">am</span> tired.`, s2: `She play<span class="c-end">s</span> tennis.`, ua: "Я втомлена. Вона грає в теніс (зазвичай)." },
      { x: 620, w: "will", o: WILL, lab: "tomorrow · завтра", s1: `I <span class="c-aux">will</span> be tired.`, s2: `She <span class="c-aux">will</span> play tennis.`, ua: "Я буду втомлена. Вона гратиме в теніс." },
    ];
    const box = document.getElementById("toy");
    box.innerHTML = `<svg class="ill" viewBox="0 28 800 124" ${SVGA} aria-hidden="true">
        <rect x="30" y="112" width="370" height="8" rx="4" fill="color-mix(in srgb, ${T1} 30%, #fff)" stroke="none"/>
        <rect x="400" y="112" width="370" height="8" rx="4" fill="color-mix(in srgb, #f5a524 30%, #fff)" stroke="none"/>
        <path d="M400 96 V136" stroke-width="3"/>${txt(400, 148, "now", 13)}
        ${txt(120, 146, "past", 13, T1)}${txt(690, 146, "future", 13, "#c98a00")}
        <g id="toyHero" class="toy-h">${P.map((p, i) => `<g data-i="${i}" style="--c:${i === 1 ? GREY : i === 0 ? T1 : "#f5a524"}">${B(0, 0, p.w, { arms: "wave", ...p.o })}</g>`).join("")}</g></svg>
      <div class="toy-ctl"><span>вчора</span><input id="toyR" type="range" min="0" max="2" step="1" value="0" aria-label="Коли: вчора, зараз чи завтра"><span>завтра</span></div>
      <div class="toy-out" id="toyOut" aria-live="polite"></div>`;
    const r = document.getElementById("toyR"), hero = document.getElementById("toyHero"), out = document.getElementById("toyOut");
    const set = (i) => {
      const p = P[i];
      hero.style.transform = `translate(${p.x}px, 108px)`;
      hero.querySelectorAll("g[data-i]").forEach((g) => { g.style.display = +g.dataset.i === i ? "" : "none"; });
      jump(hero.querySelector(`g[data-i="${i}"]`));
      out.innerHTML = `<span class="toy-lab">${p.lab}</span><b>${p.s1}</b><b>${p.s2}</b><span class="muted">${p.ua}</span>`;
    };
    r.addEventListener("input", () => set(+r.value));
    set(0);
  });

  // ---------- КОЛИ ВЖИВАЄМО ----------
  run(() => {
    const mini = (kind) => TL(kind, { color: T1, label: { point: "last night", state: "for five years" }[kind] });
    const U = [
      ["point", "Закінчена дія", "Сталося один раз у минулому і вже закінчилось. Часто знаємо, коли саме.",
        [["I [watched] a film last night.", "Я дивилась фільм учора ввечері."], ["She [called] me yesterday.", "Вона дзвонила мені вчора."]]],
      ["seq", "Дії одна за одною", "Розповідаємо, що було спочатку, потім і в кінці — як історію.",
        [["I [finished] work, [walked] home and [cooked] dinner.", "Я закінчила роботу, пішла додому пішки й приготувала вечерю."]]],
      ["habit", "Звичка в минулому", "Тоді так було часто або регулярно, а зараз — уже ні.",
        [["When I was a child, I [played] football every day.", "У дитинстві я щодня грала у футбол."], ["We [visited] Grandma every summer.", "Ми щоліта їздили до бабусі."]]],
      ["state", "Стан, який закінчився", "Щось тривало якийсь час, але вже в минулому: жила, працювала, була.",
        [["I [lived] in Lviv for five years.", "Я жила у Львові п'ять років (тепер — ні)."], ["The weather [was] terrible last week.", "Минулого тижня була жахлива погода."]]],
      ["ask", "Питання про минуле", "Питаємо, що сталося, де, коли або як — про вже завершене.",
        [["What {did} you do at the weekend?", "Що ти робила на вихідних?"], ["Where {were} you yesterday?", "Де ти була вчора?"]]],
    ];
    const box = document.getElementById("uses");
    box.innerHTML = U.map(([k, h, d, ex], i) => `<article class="use" data-k="${k}"><span class="n">Правило ${i + 1}</span><h3>${h}</h3>${mini(k)}<p>${d}</p>
      <ul class="exs">${ex.map(([en, ua]) => `<li><span class="en">${sent(en)}</span><span class="tr">${esc(ua)}</span></li>`).join("")}</ul></article>`).join("");
    box.addEventListener("click", (e) => { const u = e.target.closest(".use"); if (!u) return; u.classList.remove("play"); void u.offsetWidth; u.classList.add("play"); });

    const F = [
      ["I <span class=\"k2\">live</span> in Kyiv.", "Я живу в Києві.", "I <span class=\"k\">lived</span> in Lviv.", "Я жила у Львові (тепер — ні)."],
      ["I <span class=\"k2\">am</span> happy.", "Я щаслива.", "I <span class=\"k\">was</span> tired yesterday.", "Учора я була втомлена."],
      ["They <span class=\"k2\">are</span> at work.", "Вони на роботі.", "They <span class=\"k\">were</span> at home last night.", "Вони були вдома вчора ввечері."],
      ["I <span class=\"k2\">like</span> coffee.", "Я люблю каву.", "I <span class=\"k\">liked</span> milk as a child.", "У дитинстві я любила молоко."],
      ["She <span class=\"k2\">plays</span> tennis.", "Вона грає в теніс.", "She <span class=\"k\">played</span> tennis last Sunday.", "Вона грала в теніс минулої неділі."],
      ["We <span class=\"k2\">don't watch</span> TV.", "Ми не дивимось телевізор.", "We <span class=\"k\">didn't watch</span> TV last night.", "Ми не дивились телевізор учора."],
    ];
    const fb = document.getElementById("flips");
    fb.innerHTML = F.map(([a, au, b, bu]) => `<button type="button" class="flip" aria-label="Перевернути картку"><span class="in">
      <span class="side now"><span class="lab">Зараз · Present</span><b>${a}</b><span class="tr">${au}</span></span>
      <span class="side then"><span class="lab">Тоді · Past Simple</span><b>${b}</b><span class="tr">${bu}</span></span></span></button>`).join("");
    fb.addEventListener("click", (e) => e.target.closest(".flip")?.classList.toggle("on"));
  });

  // ---------- WAS / WERE ----------
  run(() => {
    const pairs = [["am / is", "was", T1, "я / він, вона, воно — був, була, було"], ["are", "were", T2, "ти, ви, ми, вони — були"]];
    document.getElementById("pairs").innerHTML = pairs.map(([now, past, c, ua]) =>
      `<div class="pair">${heroSvg(past, c, "down", undefined, WAS)}<div><span class="now">${now}</span> <span class="arr">→</span> <span class="past" style="color:color-mix(in srgb,${c} 85%,#2b1638)">${past}</span><small>${ua}</small></div></div>`).join("");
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
      const c = "k2", col = T2;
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
      out.innerHTML = `${heroSvg(key.length > 6 ? key.slice(0, 6) : key, kc, act[0] === "v" && st.m !== "+" ? "hold" : st.m === "?" ? "up" : "wave", undefined, act[0] === "v" && st.m !== "+" ? DID : act[0] === "be" ? WAS : {})}<span class="sent">${html}</span><span class="formula">${formula} · ${act[3]}</span>`;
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

  // ---------- ЧОМУ ТАК? (анімований перетворювач) ----------
  run(() => {
    const ROWS = [
      { id: "be", title: "З was / were", st: {
        "+": [["S", "She"], ["AUX", "was"], ["R", "happy"], ["P", "."]],
        "-": [["S", "She"], ["AUX", "was"], ["NOT", "n't"], ["R", "happy"], ["P", "."]],
        "?": [["AUX", "Was"], ["S", "she"], ["R", "happy"], ["P", "?"]] },
        why: { "+": "<b>was</b> — це саме дієслово «бути» в минулому. Йому ніхто не потрібен.",
          "-": "<b>was</b> сам бере <span class=\"c-neg\">not</span>: was + not = <b>wasn't</b>. Помічник didn't не потрібен.",
          "?": "<b>was</b> сам перестрибує на початок — і речення вже питання." } },
      { id: "v", title: "З іншими дієсловами", st: {
        "+": [["S", "She"], ["V", "play"], ["ED", "ed"], ["R", "tennis"], ["P", "."]],
        "-": [["S", "She"], ["AUX", "did"], ["NOT", "n't"], ["V", "play"], ["R", "tennis"], ["P", "."]],
        "?": [["AUX", "Did"], ["S", "she"], ["V", "play"], ["R", "tennis"], ["P", "?"]] },
        why: { "+": "<b>play</b> отримує хвостик <span class=\"c-end\">-ed</span> — так видно, що це минуле.",
          "-": "<b>play</b> так не вміє: не можна сказати «played not». Приходить помічник <span class=\"c-aux\">did</span> і <b>забирає -ed собі</b> в мішечок. Тому play — знову без -ed.",
          "?": "<span class=\"c-aux\">Did</span> стає першим і несе минуле. <b>play</b> — без -ed: минуле показуємо лише один раз." } },
    ];
    const GLUE = new Set(["NOT", "ED", "P"]);
    const CLS = { AUX: "c-aux", NOT: "c-neg", ED: "c-end" };
    const box = document.getElementById("why");
    box.innerHTML = ROWS.map((r) => `<div class="tf" data-r="${r.id}"><div class="tf-head"><h3>${r.title}</h3>
      <div class="seg">${["+", "-", "?"].map((m) => `<button type="button" data-m="${m}">${m === "+" ? "+ ствердження" : m === "-" ? "− заперечення" : "? питання"}</button>`).join("")}</div></div>
      <div class="tf-stage"><div class="tf-hero"></div><div class="tf-line"></div></div><p class="tf-why"></p></div>`).join("");
    const draw = (row, r, m, animate) => {
      const line = row.querySelector(".tf-line");
      const before = {};
      if (animate) line.querySelectorAll(".tok").forEach((t) => { before[t.dataset.k] = t.getBoundingClientRect(); });
      const toks = r.st[m];
      line.innerHTML = toks.map(([k, w], n) => `<span class="tok ${CLS[k] || ""} ${toks[n + 1] && GLUE.has(toks[n + 1][0]) ? "glue" : ""}" data-k="${k}">${w}</span>`).join("");
      row.querySelectorAll(".seg button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.m === m));
      row.querySelector(".tf-why").innerHTML = r.why[m];
      const aux = toks.find(([k]) => k === "AUX");
      row.querySelector(".tf-hero").innerHTML = heroSvg(aux ? aux[1].toLowerCase() + (m === "-" ? "n't" : "") : r.id === "v" ? "-ed" : "was", aux ? T2 : T1,
        r.id === "v" && m !== "+" ? "hold" : "wave", undefined, r.id === "v" && m !== "+" ? DID : r.id === "be" ? WAS : {});
      if (!animate) return;
      jump(row.querySelector(".tf-hero .hh"));
      line.querySelectorAll(".tok").forEach((t) => {
        const o = before[t.dataset.k], n = t.getBoundingClientRect();
        if (o) t.animate([{ transform: `translate(${o.left - n.left}px, ${o.top - n.top}px)` }, { transform: "none" }], { duration: 550, easing: "cubic-bezier(.3,1.2,.4,1)" });
        else t.animate([{ transform: "translateY(-26px) scale(.5)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 500, delay: 150, easing: "ease-out", fill: "backwards" });
      });
      // -ed «летить» у мішечок до did
      if (before.ED && !line.querySelector('[data-k="ED"]')) {
        const aux = line.querySelector('[data-k="AUX"]').getBoundingClientRect(), st = row.querySelector(".tf-stage").getBoundingClientRect();
        const g = document.createElement("span"); g.className = "tok c-end ghost"; g.textContent = "ed";
        g.style.left = before.ED.left - st.left + "px"; g.style.top = before.ED.top - st.top + "px";
        row.querySelector(".tf-stage").appendChild(g);
        g.animate([{ transform: "none", opacity: 1 }, { transform: `translate(${aux.left - before.ED.left}px, ${aux.top - before.ED.top - 30}px) scale(.6)`, opacity: 0 }], { duration: 650, easing: "ease-in" }).onfinish = () => g.remove();
      }
    };
    ROWS.forEach((r) => {
      const row = box.querySelector(`.tf[data-r="${r.id}"]`);
      draw(row, r, "+", false);
      row.querySelector(".seg").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) draw(row, r, b.dataset.m, true); });
    });
  });

  // ---------- КОМІКС ----------
  const FR = {
    walk: () => `<svg class="ill" viewBox="0 0 220 130" ${SVGA}><rect width="220" height="130" fill="#fff5ec" stroke="none"/><rect y="100" width="220" height="30" fill="#e9e3ef" stroke="none"/>
      <rect x="150" y="36" width="54" height="64" fill="${C.lav}"/>${[50, 66, 82].map((y) => `<rect x="160" y="${y - 6}" width="12" height="9" fill="#fff"/><rect x="182" y="${y - 6}" width="12" height="9" fill="#fff"/>`).join("")}
      ${txt(177, 30, "OFFICE", 10)}<g style="--c:${T1}">${B(70, 102, "", { arms: "wave", s: 1.1 })}</g><path d="M30 92 h-16 M34 82 h-12" stroke-width="2" opacity=".5"/></svg>`,
    work: () => `<svg class="ill" viewBox="0 0 220 130" ${SVGA}><rect width="220" height="130" fill="#f1f4ff" stroke="none"/>
      <g style="--c:${T1}">${B(110, 96, "", { arms: "hold", s: 1.05, legs: false })}</g><rect x="40" y="86" width="140" height="10" rx="3" fill="${C.wood}"/><path d="M56 96 V126 M164 96 V126" stroke-width="3"/>
      <path d="M126 86 l6 -24 h34 l-6 24z" fill="#cfd6ea"/><circle cx="183" cy="34" r="14" fill="#fff"/><path d="M183 26 v9 l6 3"/></svg>`,
    cook: () => `<svg class="ill" viewBox="0 0 220 130" ${SVGA}><rect width="220" height="130" fill="#fff3f0" stroke="none"/>
      <rect x="120" y="86" width="80" height="44" fill="#fff"/><rect x="116" y="80" width="88" height="8" rx="3" fill="${C.grey}"/>
      <path d="M140 80 v-16 h40 v16z" fill="${C.peach}"/><path d="M136 64 h48"/><path d="M150 56 q-4 -7 0 -14 M168 56 q-4 -7 0 -14" opacity=".45"/>
      <g style="--c:${T1}">${B(76, 128, "", { arms: "hold", s: 1.1, hat: "chef" })}</g></svg>`,
    tv: () => `<svg class="ill" viewBox="0 0 220 130" ${SVGA}><rect width="220" height="130" fill="#f6f0ff" stroke="none"/>
      <rect x="140" y="30" width="66" height="46" rx="6" fill="${C.lavD}"/><rect x="146" y="36" width="54" height="34" rx="3" fill="#bfe3ff"/><path d="M164 76 l-6 14 M182 76 l6 14"/>
      <path d="M20 118 v-26 q0 -8 8 -8 h70 q8 0 8 8 v26z" fill="${C.pink}"/><g style="--c:${T1}">${B(62, 104, "", { arms: "wave", s: 1, legs: false })}</g>
      <rect x="14" y="100" width="98" height="18" rx="8" fill="${C.pinkD}" opacity=".7"/></svg>`,
  };
  const COMIC = [["walk", "He <b>walk<span class=\"c-end\">ed</span></b> to work."], ["work", "He <b>work<span class=\"c-end\">ed</span></b> all day."],
    ["cook", "He <b>cook<span class=\"c-end\">ed</span></b> dinner."], ["tv", "He <b>watch<span class=\"c-end\">ed</span></b> TV and <b>relax<span class=\"c-end\">ed</span></b>."]];
  run(() => {
    const box = document.getElementById("comic");
    box.innerHTML = COMIC.map(([k, t], i) => `<figure class="cf"><span class="cf-n">${i + 1}</span>${FR[k]()}<figcaption>${t}</figcaption></figure>`).join("");
    box.addEventListener("click", (e) => { const f = e.target.closest(".cf"); if (f) f.querySelectorAll("g[style]").forEach(jump); });
  });

  // ---------- ЩО СТАЛОСЯ ВЧОРА? (сцена) ----------
  function yesterdayScene(root) {
    const H = [
      { k: "balloons", x: 104, y: 46, q: "We ___ Anna's birthday.", opts: ["celebrated", "celebrate", "celebrateed"], a: 0, why: "celebrate закінчується на -e: + d" },
      { k: "umbrella", x: 460, y: 168, q: "It ___ in the evening.", opts: ["rainned", "rained", "rain"], a: 1, why: "rain + ed" },
      { k: "guitar", x: 546, y: 168, q: "Tom ___ the guitar.", opts: ["played", "plaied", "play"], a: 0, why: "голосна + y: просто + ed" },
      { k: "pans", x: 300, y: 146, q: "Dad ___ a big dinner.", opts: ["cooked", "cook", "cookd"], a: 0, why: "cook + ed" },
      { k: "tv", x: 228, y: 48, q: "We ___ a funny film.", opts: ["watch", "watched", "watcht"], a: 1, why: "watch + ed" },
      { k: "music", x: 372, y: 34, q: "Everybody ___ all night.", opts: ["danceed", "danced", "dance"], a: 1, why: "dance закінчується на -e: + d" },
    ];
    const art = `<svg class="ill ys-svg" viewBox="0 0 600 260" ${SVGA}>
      <rect width="600" height="210" fill="#fbf6ff" stroke="none"/><rect y="210" width="600" height="50" fill="${C.pap}" stroke="none"/><path d="M0 210 H600" opacity=".3"/>
      <path d="M40 20 q40 30 80 0 q40 30 80 0 q40 30 80 0 q40 30 80 0" stroke-opacity=".5"/>
      <ellipse cx="62" cy="72" rx="14" ry="18" fill="${C.pinkD}"/><ellipse cx="86" cy="64" rx="14" ry="18" fill="${C.yellow}"/><path d="M62 90 q4 30 -4 70 M86 82 q-4 40 4 80"/>
      <rect x="140" y="52" width="80" height="56" rx="6" fill="${C.lavD}"/><rect x="147" y="59" width="66" height="42" rx="3" fill="#bfe3ff"/>${txt(180, 85, "😄", 18)}<path d="M170 108 l-8 16 M190 108 l8 16"/>
      <rect x="216" y="168" width="70" height="42" fill="#fff"/><rect x="212" y="162" width="78" height="8" rx="3" fill="${C.grey}"/><path d="M228 162 v-10 h24 v10z M258 162 v-8 h20 v8z" fill="${C.peach}"/>
      <path d="M300 60 v-30 l14 -4 v28" stroke-width="2"/><circle cx="296" cy="62" r="5" fill="${L}"/><circle cx="310" cy="56" r="5" fill="${L}"/>${txt(346, 52, "♪ ♫", 22, "#9B6FD6")}
      <path d="M410 214 l14 -46" stroke-width="2.4"/><path d="M398 178 q26 -22 52 0z" fill="#3b9be0"/><path d="M404 222 q4 6 0 10 M416 226 q4 6 0 10" stroke="#3b9be0" stroke-width="2"/>
      <path d="M500 214 l30 -70" stroke-width="2.4"/><ellipse cx="500" cy="200" rx="22" ry="16" fill="${C.wood}" transform="rotate(-24 500 200)"/><circle cx="502" cy="198" r="5" fill="${L}"/>
      ${H.map((h, n) => `<g class="ys-hot" data-n="${n}" tabindex="0" role="button" aria-label="Підказка ${n + 1}"><circle cx="${h.x}" cy="${h.y}" r="13" class="ys-ring"/><text x="${h.x}" y="${h.y + 4.5}" text-anchor="middle" font-family="Nunito,system-ui,sans-serif" font-weight="900" font-size="13" fill="#fff" stroke="none" class="ys-mark">?</text></g>`).join("")}</svg>`;
    root.innerHTML = `<div class="gm"><div class="gm-top"><span class="gm-title">Що сталося вчора? Кімната після свята</span><span class="gm-prog" id="ysProg"></span></div>
      ${art}<div id="ysQ"><p class="muted">Торкнись знаку «?» у кімнаті — і склади речення про вчорашній вечір.</p></div></div>`;
    let done = 0;
    const prog = () => { root.querySelector("#ysProg").textContent = `розгадано ${done} / ${H.length}`; };
    prog();
    const open = (n) => {
      const h = H[n], q = root.querySelector("#ysQ");
      q.innerHTML = `<div class="g-text">${esc(h.q).replace("___", '<span class="gap">?</span>')}</div><div class="opts">${h.opts.map((o, k) => `<button type="button" class="opt" data-k="${k}">${o}</button>`).join("")}</div><div class="ys-fb"></div>`;
      q.querySelector(".opts").addEventListener("click", (e) => {
        const b = e.target.closest(".opt"); if (!b) return;
        if (+b.dataset.k === h.a) {
          b.classList.add("right"); q.querySelector(".gap").textContent = h.opts[h.a];
          const g = root.querySelector(`.ys-hot[data-n="${n}"]`);
          if (!g.classList.contains("solved")) { g.classList.add("solved"); g.querySelector(".ys-mark").textContent = "✓"; done++; prog(); }
          q.querySelector(".ys-fb").innerHTML = `<div class="g-fb good">Так! ${h.why}${done === H.length ? " · Усю історію розгадано!" : ""}</div>`;
        } else { b.classList.add("wrong"); q.querySelector(".ys-fb").innerHTML = `<div class="g-fb bad">Не зовсім.<small>Підказка: ${h.why}</small></div>`; }
      });
    };
    root.querySelector(".ys-svg").addEventListener("click", (e) => { const g = e.target.closest(".ys-hot"); if (g) open(+g.dataset.n); });
    root.querySelector(".ys-svg").addEventListener("keydown", (e) => { const g = e.target.closest(".ys-hot"); if (g && e.key === "Enter") open(+g.dataset.n); });
  }

  // ---------- ІГРИ ----------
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
    ].map(([q, opts, a, why]) => ({ q, opts, a, why }));
    const pic = (k) => FR[k]();
    Games.tabs(document.getElementById("gameTabs"), [
      { name: "Обери правильне", desc: "Встав пропущене слово.", run: (b) => Games.choice(b, { items: Q, color: T1, hero: "?" }) },
      { name: "Склади речення", desc: "Торкайся слів по черзі, щоб скласти речення. Торкнись слова в реченні, щоб забрати його назад.", run: (b) => Games.build(b, { color: T2, hero: "did", items: [
        { words: ["Did", "you", "watch", "the film", "?"], ua: "Ти дивилась фільм?", why: "Did + хто + дієслово без -ed" },
        { words: ["She", "didn't", "like", "the food", "."], ua: "Їй не сподобалась їжа.", why: "didn't + дієслово без -ed" },
        { words: ["Were", "you", "at home", "last night", "?"], ua: "Ти була вдома вчора ввечері?", why: "were стає першим" },
        { words: ["I", "wasn't", "tired", "."], ua: "Я не була втомлена.", why: "was + not = wasn't" },
        { words: ["We", "played", "the guitar", "yesterday", "."], ua: "Ми грали на гітарі вчора.", why: "play + ed" },
        { words: ["Where", "were", "you", "at ten o'clock", "?"], ua: "Де ти була о десятій?", why: "питальне слово + were + хто" },
        { words: ["They", "didn't", "stay", "at the party", "."], ua: "Вони не залишились на вечірці.", why: "didn't + stay (без -ed)" },
        { words: ["Did", "he", "call", "you", "?"], ua: "Він тобі дзвонив?", why: "Did + хто + дієслово" },
      ] }) },
      { name: "Знайди помилку", desc: "У кожному реченні одна помилка. Знайди її!", run: (b) => Games.fix(b, { color: "var(--neg)", hero: "oops", items: [
        { words: ["I", "didn't", "played", "tennis."], bad: 2, good: "play", why: "після didn't — без -ed" },
        { words: ["You", "was", "late."], bad: 1, good: "were", why: "you → were" },
        { words: ["She", "studyed", "a lot."], bad: 1, good: "studied", why: "приголосна + y → ied" },
        { words: ["Did", "you", "watched", "the film?"], bad: 2, good: "watch", why: "після did — без -ed" },
        { words: ["They", "arriveed", "early."], bad: 1, good: "arrived", why: "-e → лише d" },
        { words: ["Was", "they", "happy?"], bad: 0, good: "Were", why: "they → were" },
        { words: ["I", "didn't", "was", "at home."], bad: 1, good: "wasn't", hint: "", why: "з was не потрібне didn't: I wasn't at home" },
        { words: ["We", "visit", "Grandma", "last summer."], bad: 1, good: "visited", why: "last summer — минуле: visit + ed" },
      ] }) },
      { name: "Машина часу", desc: "Відправ речення у вчора: обери правильну форму.", run: (b) => Games.choice(b, { color: T1, hero: "was", items: [
        { pre: "Зараз: I am happy.", q: "Yesterday I ___ happy.", opts: ["was", "were", "am"], a: 0, why: "am → was" },
        { pre: "Зараз: They are at home.", q: "Last night they ___ at home.", opts: ["was", "were", "are"], a: 1, why: "are → were" },
        { pre: "Зараз: She plays tennis.", q: "Last Sunday she ___ tennis.", opts: ["plays", "played", "playd"], a: 1, why: "play + ed" },
        { pre: "Зараз: We don't watch TV.", q: "Last night we ___ TV.", opts: ["didn't watch", "don't watched", "didn't watched"], a: 0, why: "don't → didn't, дієслово без -ed" },
        { pre: "Зараз: Do you like coffee?", q: "___ you like coffee as a child?", opts: ["Did", "Do", "Were"], a: 0, why: "Do → Did" },
        { pre: "Зараз: He isn't tired.", q: "He ___ tired yesterday.", opts: ["wasn't", "weren't", "didn't"], a: 0, why: "isn't → wasn't" },
        { pre: "Зараз: I study English.", q: "Last year I ___ English.", opts: ["studyed", "studied", "studies"], a: 1, why: "y → ied" },
        { pre: "Зараз: We live in Kyiv.", q: "In 2020 we ___ in Lviv.", opts: ["lived", "liveed", "live"], a: 0, why: "live + d" },
      ] }) },
      { name: "Пари", desc: "Знайди пари: дієслово і його форма в минулому.", run: (b) => Games.match(b, { pairs: [["play", "played"], ["study", "studied"], ["live", "lived"], ["cry", "cried"], ["watch", "watched"], ["arrive", "arrived"], ["stay", "stayed"], ["am / is", "was"], ["are", "were"], ["try", "tried"]] }) },
      { name: "Збери історію", desc: "Розстав події в тому порядку, як вони сталися.", run: (b) => Games.order(b, { stories: [
        { title: "Звичайний день героя", steps: COMIC.map(([k, t]) => ({ t, pic: pic(k) })) },
        { title: "Мій вечір", steps: [{ t: "I <b>finished</b> work at six." }, { t: "I <b>walked</b> to the shop." }, { t: "I <b>cooked</b> dinner." }, { t: "I <b>washed</b> the dishes." }] },
        { title: "Поїздка до Львова", steps: [{ t: "We <b>booked</b> a hotel." }, { t: "We <b>packed</b> our bags." }, { t: "We <b>arrived</b> in Lviv." }, { t: "We <b>visited</b> the old town." }] },
      ] }) },
      { name: "Постав на шкалу", desc: "Коли це відбувається: у минулому, зараз чи в майбутньому?", run: (b) => Games.zones(b, { items: [
        { s: "I was tired yesterday.", zone: "past", why: "was + yesterday" },
        { s: "She is at work now.", zone: "now", why: "is + now" },
        { s: "We will visit Grandma tomorrow.", zone: "future", why: "will + tomorrow" },
        { s: "They watched a film last night.", zone: "past", why: "-ed + last night" },
        { s: "I am happy today.", zone: "now", why: "am — зараз" },
        { s: "Did you call Helen?", zone: "past", why: "Did — питання про минуле" },
        { s: "He will be late.", zone: "future", why: "will — майбутнє" },
        { s: "We weren't at home on Monday.", zone: "past", why: "weren't — минуле" },
        { s: "I'm reading a book right now.", zone: "now", why: "right now — саме зараз" },
        { s: "It will rain next week.", zone: "future", why: "will + next week" },
      ] }) },
      { name: "Що сталося вчора?", desc: "Кімната після свята. Розгадай, що тут відбувалося.", run: yesterdayScene },
    ]);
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

// схема утворення (шпаргалка + плаваюча кнопка)
try { Kit.scheme("scheme", {"title": "Past Simple — схема", "blocks": [{"name": "Бути: was / were", "rows": [["+", "I / he / she / it + <span class=\"c-aux\">was</span><br>you / we / they + <span class=\"c-aux\">were</span>", "I was tired.<br>They were at home."], ["−", "<span class=\"c-aux\">was</span><span class=\"c-neg\">n’t</span> · <span class=\"c-aux\">were</span><span class=\"c-neg\">n’t</span>", "She wasn’t late.<br>We weren’t there."], ["?", "<span class=\"c-aux\">Was</span> / <span class=\"c-aux\">Were</span> + хто + …?", "Was he happy?<br>Were you at home?"], ["✓✗", "Yes, I <span class=\"c-aux\">was</span>. · No, they <span class=\"c-aux\">were</span><span class=\"c-neg\">n’t</span>.", ""], ["Wh", "Where / When … + <span class=\"c-aux\">was</span> / <span class=\"c-aux\">were</span> + хто …?", "Where were you yesterday?"]]}, {"name": "Інші дієслова", "rows": [["+", "хто + <span class=\"v\">дієслово</span><span class=\"c-end\">-ed</span> — для всіх однаково", "I played. She called."], ["−", "хто + <span class=\"c-aux\">did</span><span class=\"c-neg\">n’t</span> + <span class=\"v\">дієслово</span> (без -ed)", "He didn’t play."], ["?", "<span class=\"c-aux\">Did</span> + хто + <span class=\"v\">дієслово</span> …?", "Did you call her?"], ["✓✗", "Yes, I <span class=\"c-aux\">did</span>. · No, she <span class=\"c-aux\">did</span><span class=\"c-neg\">n’t</span>.", ""], ["Wh", "What / Where … + <span class=\"c-aux\">did</span> + хто + <span class=\"v\">дієслово</span>?", "What did you watch?"]]}], "note": "Минуле показуємо лише один раз: або -ed, або did. З was / were did не буває."}); } catch (e) { console.error(e); }
