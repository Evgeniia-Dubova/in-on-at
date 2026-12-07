// Урок Present Simple. Пояснення, приклади й ілюстрації власні.
(() => {
  const T1 = "#20a873", T2 = "#e0457b", AUX = "#0f766e";
  Kit.setColors(T1, T2);
  const { run, esc, heroSvg, jump, SVGA } = Kit;
  const DOES = { extra: ACC.bag("-s"), wide: true };

  // шкала в шапці
  run(() => {
    const el = document.getElementById("timeline");
    el.innerHTML = TL("repeat", { color: T1, w: 760, h: 170, y: 104, now: 470, label: "every morning · щоранку",
      extra: `${txt(240, 30, "звичка повторюється: і вчора, і сьогодні, і завтра", 16, T1)}
        <g class="tl-h" style="--c:${T2}">${B(150, 96, "I", { arms: "wave", s: .9 })}</g><g class="tl-h" style="--c:${T1}">${B(620, 96, "-s", { arms: "up", s: .9 })}</g>` });
    el.addEventListener("click", () => { el.querySelectorAll(".tl-h").forEach(jump); const s = el.querySelector(".tl"); s.classList.remove("play"); void s.getBoundingClientRect(); s.classList.add("play"); });
  });


  // ---------- ДЕНЬ ГЕРОЯ ----------
  run(() => {
    const fr = (bg, art) => `<svg class="ill" viewBox="0 0 200 130" ${SVGA} aria-hidden="true"><rect width="200" height="130" fill="${bg}" stroke="none"/>${art}</svg>`;
    const H = (x, y, o = {}) => `<g class="dh" style="--c:var(--dc)">${B(x, y, "", { arms: "wave", s: .95, ...o })}</g>`;
    const D = [
      ["7:00", "get up", "gets up", "встаю / встає", fr("#fff6e8", `<rect x="20" y="86" width="120" height="16" rx="6" fill="${C.lav}"/><rect x="20" y="74" width="34" height="14" rx="6" fill="#fff"/><path d="M24 102 v14 M136 102 v14" stroke-width="3"/>${H(90, 92, { arms: "up" })}<circle cx="164" cy="44" r="16" fill="#fff"/><path d="M164 34 v10 l7 4"/><path d="M152 26 l-5 -5 M176 26 l5 -5" stroke-width="2"/>${txt(164, 80, "7:00", 13)}`)],
      ["8:00", "drink coffee", "drinks coffee", "п'ю / п'є каву", fr("#fff3ec", `${H(80, 118, { arms: "hold" })}<path d="M106 82 h18 v16 q0 6 -6 6 h-6 q-6 0 -6 -6z" fill="#fff"/><path d="M124 86 q7 0 7 5 q0 5 -7 5"/><path d="M110 76 q-3 -6 0 -12 M118 76 q-3 -6 0 -12" opacity=".45"/>${txt(164, 30, "8:00", 13)}`)],
      ["9:00", "go to work", "goes to work", "йду / йде на роботу", fr("#eef4ff", `<rect y="112" width="200" height="18" fill="#e3e6f0" stroke="none"/><rect x="132" y="40" width="54" height="72" fill="${C.lav}"/>${[54, 70, 86].map((y) => `<rect x="140" y="${y}" width="12" height="9" fill="#fff"/><rect x="164" y="${y}" width="12" height="9" fill="#fff"/>`).join("")}${H(70, 114, { arms: "hold", extra: `<rect x="28" y="-40" width="16" height="12" rx="2" fill="${C.woodD}"/>` })}${txt(40, 30, "9:00", 13)}`)],
      ["19:00", "cook dinner", "cooks dinner", "готую / готує вечерю", fr("#fff1ef", `<rect x="112" y="86" width="76" height="44" fill="#fff"/><rect x="108" y="80" width="84" height="8" rx="3" fill="${C.grey}"/><path d="M130 80 v-14 h38 v14z" fill="${C.peach}"/><path d="M126 66 h46"/><path d="M140 58 q-4 -7 0 -14 M156 58 q-4 -7 0 -14" opacity=".45"/>${H(70, 126, { arms: "hold", hat: "chef" })}${txt(40, 30, "19:00", 13)}`)],
      ["21:00", "watch TV", "watches TV", "дивлюсь / дивиться телевізор", fr("#f4efff", `<rect x="124" y="34" width="64" height="44" rx="6" fill="${C.lavD}"/><rect x="130" y="40" width="52" height="32" rx="3" fill="#bfe3ff"/><path d="M146 78 l-6 12 M166 78 l6 12"/><path d="M14 120 v-24 q0 -8 8 -8 h70 q8 0 8 8 v24z" fill="${C.pink}"/>${H(58, 106, { legs: false })}<rect x="8" y="104" width="98" height="16" rx="8" fill="${C.pinkD}" opacity=".7"/>${txt(40, 26, "21:00", 13)}`)],
      ["23:00", "go to bed", "goes to bed", "лягаю / лягає спати", fr("#e9ecfb", `<path d="M160 24 a16 16 0 1 0 14 24 a12 12 0 1 1 -14 -24z" fill="${C.yellow}"/><rect x="20" y="88" width="140" height="16" rx="6" fill="${C.blue}"/><path d="M24 104 v12 M156 104 v12" stroke-width="3"/><rect x="26" y="76" width="34" height="14" rx="6" fill="#fff"/>${H(64, 90, { legs: false, arms: "none", closed: true })}<path d="M60 88 q40 -12 96 0 v6 h-96z" fill="${C.sky}"/>${txt(100, 40, "z z z", 14, "#7c6cf0")}${txt(40, 30, "23:00", 13)}`)],
    ];
    const box = document.getElementById("day");
    let who = "I";
    const render = (anim) => {
      const she = who === "She";
      box.style.setProperty("--dc", she ? T1 : T2);
      box.innerHTML = D.map(([t, v1, v3, ua, art]) => {
        let verb = v1;
        if (she) { const [w, ...rest] = v3.split(" "), [b] = v1.split(" "); let i = 0; while (i < b.length && b[i] === w[i]) i++;
          verb = `${w.slice(0, i)}<span class="ds">${w.slice(i)}</span>${rest.length ? " " + rest.join(" ") : ""}`; }
        return `<figure class="dcard">${art}<figcaption><span class="dt">${t} · every day</span><b>${who} <span class="dv">${verb}</span>.</b><span class="dua">${ua.split(" / ")[she ? 1 : 0] || ua}</span></figcaption></figure>`;
      }).join("");
      if (anim) box.querySelectorAll(".dh").forEach(jump);
    };
    document.getElementById("daySeg").addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      who = b.dataset.p; document.querySelectorAll("#daySeg button").forEach((x) => x.setAttribute("aria-pressed", x === b)); render(true);
    });
    box.addEventListener("click", (e) => jump(e.target.closest(".dcard")?.querySelector(".dh")));
    render(false);
  });

  run(() => Kit.uses("uses", [
    ["repeat", "Звички й регулярні дії", "Те, що робиш часто, щодня, щотижня. Головне — повторюється.",
      [["I {drink} coffee every morning.", "Я п'ю каву щоранку."], ["We {play} tennis on Saturdays.", "Ми граємо в теніс по суботах."]], "every morning"],
    ["always", "Факти й загальні істини", "Те, що правда завжди, а не лише сьогодні.",
      [["Water [boils] at 100 degrees.", "Вода кипить при 100 градусах."], ["Cats {like} fish.", "Коти люблять рибу."]], "always true"],
    ["timetable", "Розклади", "Потяги, уроки, фільми — коли щось відбувається за розкладом.",
      [["The train [leaves] at 7 pm.", "Потяг відходить о 19:00."], ["The lesson [starts] at nine.", "Урок починається о дев'ятій."]], "at 7:00"],
    ["state", "Постійний стан", "Де живеш, де працюєш, що любиш — не на хвилинку, а взагалі.",
      [["She [works] in an office.", "Вона працює в офісі."], ["I {live} in Kyiv.", "Я живу в Києві."]], "my life now"],
    ["ask", "Питання про звички", "Як часто? Що зазвичай? Де ти працюєш?",
      [["{Do} you like coffee?", "Ти любиш каву?"], ["Where [does] she work?", "Де вона працює?"]]],
  ]));

  run(() => {
    Kit.pairs("pairs", [
      ["I / you / we / they", "play", T2, "дієслово як є — без змін"],
      ["he / she / it", "plays", T1, "один він, вона, воно — + s"],
    ]);
    Kit.groups("who", [
      ["play", T2, [["I", "я"], ["you", "ти / ви"], ["we", "ми"], ["they", "вони"]], "без змін: I play, they play"],
      ["plays", T1, [["he", "він"], ["she", "вона"], ["it", "воно"], ["Tom", "Том"], ["my mum", "моя мама"]], "один хтось — + s: she plays"],
    ]);
    Kit.examples("sEx", [
      ["I {watch} TV in the evening.", "Я дивлюсь телевізор увечері."],
      ["My brother [watches] TV in the evening.", "Мій брат дивиться телевізор увечері."],
      ["They {have} breakfast at eight.", "Вони снідають о восьмій."],
      ["She [has] breakfast at eight.", "Вона снідає о восьмій."],
    ]);
    const R = [
      ["Більшість дієслів", "+ s", "work → work<span class=\"end\">s</span>", "like → like<span class=\"end\">s</span>"],
      ["-ch, -sh, -s, -x, -o", "+ es", "watch → watch<span class=\"end\">es</span>", "go → go<span class=\"end\">es</span>"],
      ["Приголосна + y", "y → ies", "stud<s>y</s> → stud<span class=\"end\">ies</span>", "cr<s>y</s> → cr<span class=\"end\">ies</span>"],
      ["Особливе", "have → has", "have → <span class=\"end\">has</span>", "але play → play<span class=\"end\">s</span>"],
    ];
    document.getElementById("rules").innerHTML = R.map(([w, h, a, b]) => `<div class="rule"><span class="when">${w}</span><span class="how">${h}</span><span class="ex">${a}</span><span class="ex">${b}</span></div>`).join("");
    Kit.machine("machine", {
      pre: "", words: [["work", "працювати"], ["play", "грати"], ["watch", "дивитись"], ["go", "йти"], ["wash", "мити"], ["fix", "лагодити"], ["kiss", "цілувати"],
        ["study", "вчити"], ["fly", "літати"], ["stay", "залишатись"], ["have", "мати"], ["do", "робити"]],
      rule: (v) => v === "have" ? ["", "has", 0, "have — особливе: he has"]
        : /[^aeiou]y$/.test(v) ? [v.slice(0, -1), "ies", 0, "приголосна + y: y міняємо на ies"]
        : /(ch|sh|s|x|o)$/.test(v) ? [v, "es", 0, "закінчується на -ch, -sh, -s, -x або -o: + es"]
        : [v, "s", 0, /y$/.test(v) ? "голосна + y: просто + s" : "звичайне дієслово: + s"],
      hero: (end) => "-" + end,
      pre2: "she ",
    });
  });

  // як часто
  run(() => {
    const F = [["never", 0, "ніколи"], ["rarely", 15, "рідко"], ["sometimes", 45, "іноді"], ["often", 65, "часто"], ["usually", 85, "зазвичай"], ["always", 100, "завжди"]];
    const box = document.getElementById("freqBox");
    box.innerHTML = `<svg class="ill" viewBox="0 0 760 120" ${SVGA} aria-hidden="true">
        <defs><linearGradient id="fg" x1="0" x2="1"><stop offset="0" stop-color="${T1}" stop-opacity=".12"/><stop offset="1" stop-color="${T1}" stop-opacity=".9"/></linearGradient></defs>
        <path d="M40 104 L720 104 L720 78 z" fill="url(#fg)" stroke="none"/>
        ${F.map(([w, p]) => `${txt(40 + p * 6.8, 118, p + "%", 11, "#6a5c78")}<path d="M${40 + p * 6.8} 104 v6"/>`).join("")}
        <g class="fq-h" id="fqH" style="--c:${T1}">${B(0, 0, "", { arms: "wave", s: .85 })}</g></svg>
      <input type="range" id="fqR" min="0" max="5" step="1" value="2" aria-label="Як часто">
      <div class="fq-out" id="fqOut" aria-live="polite"></div>`;
    const r = document.getElementById("fqR"), h = document.getElementById("fqH"), out = document.getElementById("fqOut");
    const set = (i) => {
      const [w, p, ua] = F[i];
      h.style.transform = `translate(${40 + p * 6.8}px, 100px)`;
      jump(h);
      out.innerHTML = `<span class="toy-lab">${w} · ${ua} · ${p}%</span>
        <b>I <span class="adv">${w}</span> drink coffee in the morning.</b>
        <b>She <span class="adv">${w}</span> walks to work.</b>
        <span class="muted">Слово частоти стоїть <b>перед</b> дієсловом. ${w === "never" ? "never вже заперечне: <b>I never drink</b>, не <s>I don't never drink</s>." : ""}</span>`;
    };
    r.addEventListener("input", () => set(+r.value));
    set(2);
    Kit.timeWords("timeWords", [["every day", "щодня"], ["every morning", "щоранку"], ["on Mondays", "по понеділках"], ["at the weekend", "на вихідних"],
      ["in the evening", "увечері"], ["once a week", "раз на тиждень"], ["twice a month", "двічі на місяць"], ["three times a year", "тричі на рік"]]);
  });

  // конструктор
  run(() => {
    const SUBJ = [["I", "-"], ["you", "-"], ["he", "is"], ["she", "is"], ["it", "is"], ["we", "-"], ["they", "-"]];
    const ACT = [["v", "play tennis", "play|plays|tennis"], ["v", "watch TV", "watch|watches|TV"], ["v", "study English", "study|studies|English"],
      ["v", "have breakfast", "have|has|breakfast"], ["v", "go to school", "go|goes|to school"], ["v", "like chocolate", "like|likes|chocolate"]];
    const st = { s: 2, a: 0, m: "+" };
    const box = document.getElementById("builder");
    box.innerHTML = `
      <div class="b-row"><span>Хто</span><div class="seg" data-k="s">${SUBJ.map(([s], i) => `<button type="button" data-i="${i}">${s}</button>`).join("")}</div></div>
      <div class="b-row"><span>Що</span><div class="seg" data-k="a">${ACT.map((a, i) => `<button type="button" data-i="${i}">${a[1]}</button>`).join("")}</div></div>
      <div class="b-row"><span>Тип</span><div class="seg" data-k="m">${[["+", "+ ствердження"], ["-", "− заперечення"], ["?", "? питання"]].map(([m, t]) => `<button type="button" data-i="${m}">${t}</button>`).join("")}</div></div>
      <div class="b-out" id="bOut" aria-live="polite"></div>`;
    const cap = (s) => s[0].toUpperCase() + s.slice(1);
    const render = () => {
      box.querySelectorAll(".seg").forEach((g) => g.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(st[g.dataset.k]) === b.dataset.i)));
      const [subj, be] = SUBJ[st.s], act = ACT[st.a], third = be === "is";
      let html, hw, hc = AUX, ho = {}, formula;
      {
        const [base, s3, rest] = act[2].split("|");
        const aux = third ? "does" : "do";
        if (st.m === "+") {
          if (third) { let i = 0; while (i < base.length && base[i] === s3[i]) i++; if (base === "have") i = 0;
            html = `${cap(subj)} ${s3.slice(0, i)}<span class="k1">${s3.slice(i)}</span> ${rest}.`; hw = "-s"; hc = T1; formula = `he / she / it + дієслово<b>-s</b>`; }
          else { html = `${cap(subj)} <span class="k2">${base}</span> ${rest}.`; hw = base; hc = T2; formula = `<b>${subj}</b> + дієслово без змін`; }
        } else if (st.m === "-") { hc = third ? T1 : T2; html = `${cap(subj)} <span class="${third ? "k1" : "k2"}">${aux}</span><span class="c-neg">n't</span> ${base} ${rest}.`; hw = aux + "n't"; ho = third ? DOES : {}; formula = `<b>${subj}</b> + <b>${aux}n't</b> + дієслово <b>без -s</b> (${base})`; }
        else { hc = third ? T1 : T2; html = `<span class="${third ? "k1" : "k2"}">${cap(aux)}</span> ${subj} ${base} ${rest}?`; hw = aux; ho = third ? DOES : {}; formula = `<b>${cap(aux)}</b> + <b>${subj}</b> + дієслово <b>без -s</b> + …?`; }
      }
      const out = document.getElementById("bOut");
      out.innerHTML = `${heroSvg(hw, hc, ho.wide ? "hold" : "wave", ho)}<span class="sent">${html}</span><span class="formula">${formula}</span>`;
      jump(out.querySelector(".hh"));
    };
    box.addEventListener("click", (e) => { const b = e.target.closest(".seg button"); if (!b) return; const k = b.closest(".seg").dataset.k; st[k] = k === "m" ? b.dataset.i : +b.dataset.i; render(); });
    render();
  });

  // чому так
  run(() => Kit.transform("why", [
    { title: "I / you / we / they + дієслово", auxColor: T2, hero: (m) => [m === "+" ? "play" : m === "-" ? "don't" : "do", T2, {}],
      st: { "+": [["S", "They"], ["V", "play"], ["R", "tennis"], ["P", "."]], "-": [["S", "They"], ["AUX", "do"], ["NOT", "n't"], ["V", "play"], ["R", "tennis"], ["P", "."]], "?": [["AUX", "Do"], ["S", "they"], ["V", "play"], ["R", "tennis"], ["P", "?"]] },
      why: { "+": "Дієслово без змін.", "-": "play сам не вміє брати not — приходить помічник <span class=\"c-aux\">do</span>: <b>don't play</b>.", "?": "<span class=\"c-aux\">Do</span> стає першим: <b>Do they play?</b>" } },
    { title: "he / she / it + дієслово", ghost: "s", auxColor: T1, hero: (m) => m === "+" ? ["-s", T1, {}] : [m === "-" ? "doesn't" : "does", T1, DOES],
      st: { "+": [["S", "She"], ["V", "play"], ["ED", "s"], ["R", "tennis"], ["P", "."]], "-": [["S", "She"], ["AUX", "does"], ["NOT", "n't"], ["V", "play"], ["R", "tennis"], ["P", "."]], "?": [["AUX", "Does"], ["S", "she"], ["V", "play"], ["R", "tennis"], ["P", "?"]] },
      why: { "+": "Для she — хвостик <span class=\"c-end\">-s</span>: <b>plays</b>.", "-": "Приходить <span class=\"c-aux\">does</span> і <b>забирає -s собі</b> в мішечок. Тому play — знову без -s.", "?": "<span class=\"c-aux\">Does</span> стає першим і несе -s. Дієслово — без -s: <b>Does she play?</b>" } },
  ]));

  run(() => Kit.mistakes("mist", [
    ["He <s>play</s> football.", "He <b>plays</b> football.", "he / she / it — + s"],
    ["She <s>don't</s> like tea.", "She <b>doesn't</b> like tea.", "she → doesn't"],
    ["She doesn't <s>likes</s> tea.", "She doesn't <b>like</b> tea.", "після doesn't — без -s"],
    ["<s>Does</s> she <s>plays</s>?", "Does she <b>play</b>?", "після does — без -s"],
    ["I <s>am work</s> in an office.", "I <b>work</b> in an office.", "am тут не потрібне"],
    ["He <s>watchs</s> TV.", "He <b>watches</b> TV.", "-ch → + es"],
    ["She <s>studys</s> English.", "She <b>studies</b> English.", "приголосна + y → ies"],
    ["I <s>don't never</s> eat meat.", "I <b>never</b> eat meat.", "never уже заперечення"],
  ]));
  run(() => Kit.cheat("cheat", [
    ["Ствердження", ["I / you / we / they + <b>play</b>", "he / she / it + <i>plays</i>", "-ch, -sh, -s, -x, -o → <i>-es</i>", "приголосна + y → <i>-ies</i> · have → <i>has</i>"]],
    ["Заперечення", ["I / you / we / they <b>don't</b> play", "he / she / it <b>doesn't</b> play", "після don't / doesn't — без -s"]],
    ["Питання", ["<b>Do</b> you play? — Yes, I do.", "<b>Does</b> she play? — No, she doesn't.", "Where <b>do</b> you work?"]],
    ["Як часто", ["never · rarely · sometimes · often · usually · always", "стоять перед дієсловом: I often play"]],
  ]));

  // ігри
  run(() => Games.tabs(document.getElementById("gameTabs"), [
    { name: "Обери правильне", desc: "Встав пропущене слово.", run: (b) => Games.choice(b, { color: T1, hero: "?", items: [
      { q: "She ___ in a bank.", opts: ["work", "works", "working"], a: 1, why: "she + s" },
      { q: "I ___ coffee every morning.", opts: ["drink", "drinks"], a: 0, why: "I — без змін" },
      { q: "He ___ TV in the evening.", opts: ["watchs", "watches", "watch"], a: 1, why: "-ch → es" },
      { q: "My sister ___ English.", opts: ["studies", "studys", "study"], a: 0, why: "y → ies" },
      { q: "They ___ like fish.", opts: ["don't", "doesn't"], a: 0, why: "they → don't" },
      { q: "Tom ___ like coffee.", opts: ["don't", "doesn't"], a: 1, why: "Tom = he → doesn't" },
      { q: "___ you play the piano?", opts: ["Do", "Does", "Are"], a: 0, why: "you → Do" },
      { q: "___ your mum cook every day?", opts: ["Do", "Does"], a: 1, why: "your mum = she → Does" },
      { q: "Does she ___ chocolate?", opts: ["like", "likes"], a: 0, why: "після does — без -s" },
      { q: "She ___ breakfast at eight.", opts: ["haves", "has", "have"], a: 1, why: "have → has" },
      { q: "The train ___ at 7 pm.", opts: ["leave", "leaves"], a: 1, why: "the train = it → leaves" },
      { q: "We ___ football on Sundays.", opts: ["play", "plays"], a: 0, why: "we — без змін" },
    ] }) },
    { name: "Склади речення", desc: "Торкайся слів по черзі. Торкнись слова в реченні, щоб забрати його назад.", run: (b) => Games.build(b, { color: AUX, hero: "do", items: [
      { words: ["She", "doesn't", "like", "coffee", "."], ua: "Вона не любить каву.", why: "doesn't + дієслово без -s" },
      { words: ["Do", "you", "play", "tennis", "?"], ua: "Ти граєш у теніс?", why: "Do + you + дієслово" },
      { words: ["Where", "does", "he", "work", "?"], ua: "Де він працює?", why: "питальне слово + does + he + дієслово" },
      { words: ["I", "usually", "get up", "at seven", "."], ua: "Я зазвичай встаю о сьомій.", why: "usually — перед дієсловом" },
      { words: ["She", "never", "eats", "meat", "."], ua: "Вона ніколи не їсть м'яса.", why: "never — перед дієсловом" },
      { words: ["My dad", "watches", "TV", "every evening", "."], ua: "Мій тато дивиться телевізор щовечора.", why: "my dad = he → watches" },
      { words: ["We", "don't", "work", "on Sundays", "."], ua: "Ми не працюємо по неділях.", why: "we → don't" },
    ] }) },
    { name: "Знайди помилку", desc: "У кожному реченні одна помилка.", run: (b) => Games.fix(b, { color: "var(--neg)", hero: "oops", items: [
      { words: ["He", "play", "football."], bad: 1, good: "plays", why: "he + s" },
      { words: ["She", "don't", "like", "tea."], bad: 1, good: "doesn't", why: "she → doesn't" },
      { words: ["Does", "she", "likes", "tea?"], bad: 2, good: "like", why: "після does — без -s" },
      { words: ["My", "brother", "studys", "a lot."], bad: 2, good: "studies", why: "y → ies" },
      { words: ["I", "am", "work", "in a shop."], bad: 1, good: "—", why: "am тут зайве: I work" },
      { words: ["Do", "your", "mum", "cook?"], bad: 0, good: "Does", why: "your mum = she → Does" },
      { words: ["They", "doesn't", "have", "a car."], bad: 1, good: "don't", why: "they → don't" },
    ] }) },
    { name: "Пари", desc: "Знайди пари: дієслово і форма для she.", run: (b) => Games.match(b, { pairs: [["play", "plays"], ["watch", "watches"], ["study", "studies"], ["go", "goes"], ["have", "has"], ["fly", "flies"], ["wash", "washes"], ["stay", "stays"], ["do", "does"], ["fix", "fixes"]] }) },
    { name: "Навіщо цей час?", desc: "Визнач, що це: звичка, факт чи розклад.", run: (b) => Games.zones(b, { zones: { habit: ["звичка", "habit"], fact: ["факт", "fact"], timetable: ["розклад", "timetable"] }, items: [
      { s: "I drink tea every morning.", zone: "habit", why: "every morning — звичка" },
      { s: "The sun rises in the east.", zone: "fact", why: "так завжди" },
      { s: "The bus leaves at 8:15.", zone: "timetable", why: "точний час за розкладом" },
      { s: "She goes to the gym on Mondays.", zone: "habit", why: "on Mondays — регулярно" },
      { s: "Water boils at 100 degrees.", zone: "fact", why: "фізичний факт" },
      { s: "The film starts at nine.", zone: "timetable", why: "сеанс за розкладом" },
      { s: "We always have pizza on Fridays.", zone: "habit", why: "always — звичка" },
      { s: "Penguins don't fly.", zone: "fact", why: "так завжди" },
    ] }) },
  ]));

  Kit.wire();
})();

// схема утворення (шпаргалка + плаваюча кнопка)
try { Kit.scheme("scheme", {"title": "Present Simple — схема", "blocks": [{"name": "Схема Present Simple", "rows": [["+", "I / you / we / they + <span class=\"v\">дієслово</span><br>he / she / it + <span class=\"v\">дієслово</span><span class=\"c-end\">-s</span>", "I play tennis.<br>She plays tennis."], ["−", "I / you / we / they + <span class=\"c-aux\">do</span><span class=\"c-neg\">n’t</span> + <span class=\"v\">дієслово</span><br>he / she / it + <span class=\"c-aux\">does</span><span class=\"c-neg\">n’t</span> + <span class=\"v\">дієслово</span> (без -s)", "They don’t play.<br>He doesn’t play."], ["?", "<span class=\"c-aux\">Do</span> + I / you / we / they + <span class=\"v\">дієслово</span>?<br><span class=\"c-aux\">Does</span> + he / she / it + <span class=\"v\">дієслово</span>?", "Do you play?<br>Does she play?"], ["✓✗", "Yes, I <span class=\"c-aux\">do</span>. · No, she <span class=\"c-aux\">does</span><span class=\"c-neg\">n’t</span>.", ""], ["Wh", "Where / What … + <span class=\"c-aux\">do</span> / <span class=\"c-aux\">does</span> + хто + <span class=\"v\">дієслово</span>?", "Where does he work?"]]}], "note": "Слова частоти (always, usually, never…) стоять перед дієсловом: I usually get up at seven."}); } catch (e) { console.error(e); }
