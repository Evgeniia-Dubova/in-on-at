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
        <b>She <span class="c-aux">is</span> <span class="adv">${w}</span> late.</b>
        <span class="muted">Слово частоти — <b>перед</b> drink, але <b>після</b> is. ${w === "never" ? "never вже заперечне: <b>I never drink</b>, не <s>I don't never drink</s>." : ""}</span>`;
    };
    r.addEventListener("input", () => set(+r.value));
    set(2);
    Kit.timeWords("timeWords", [["every day", "щодня"], ["every morning", "щоранку"], ["on Mondays", "по понеділках"], ["at the weekend", "на вихідних"],
      ["in the evening", "увечері"], ["once a week", "раз на тиждень"], ["twice a month", "двічі на місяць"], ["three times a year", "тричі на рік"]]);
  });

  // конструктор
  run(() => {
    const SUBJ = [["I", "am"], ["you", "are"], ["he", "is"], ["she", "is"], ["it", "is"], ["we", "are"], ["they", "are"]];
    const ACT = [["be", "be: happy", "happy"], ["be", "be: at work", "at work"],
      ["v", "play tennis", "play|plays|tennis"], ["v", "watch TV", "watch|watches|TV"], ["v", "study English", "study|studies|English"],
      ["v", "have breakfast", "have|has|breakfast"], ["v", "go to school", "go|goes|to school"], ["v", "like chocolate", "like|likes|chocolate"]];
    const st = { s: 2, a: 2, m: "+" };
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
      if (act[0] === "be") {
        const neg = be === "am" ? "'m not" : be + "n't";
        const bk = be === "are" ? "k2" : "k1"; hc = be === "are" ? T2 : T1;
        if (st.m === "+") { html = `${cap(subj)} <span class="${bk}">${be}</span> ${act[2]}.`; hw = be; formula = `<b>${subj}</b> + <b>${be}</b> + …`; }
        else if (st.m === "-") { html = be === "am" ? `I<span class="k1">'m</span> <span class="c-neg">not</span> ${act[2]}.` : `${cap(subj)} <span class="${bk}">${be}</span><span class="c-neg">n't</span> ${act[2]}.`; hw = be === "am" ? "not" : neg; formula = be === "am" ? "<b>I'm not</b> (amn't не буває)" : `<b>${be}n't</b> = ${be} not`; }
        else { html = `<span class="${bk}">${cap(be)}</span> ${subj} ${act[2]}?`; hw = be; formula = `<b>${cap(be)}</b> стає першим`; }
      } else {
        const [base, s3, rest] = act[2].split("|");
        const aux = third ? "does" : "do";
        if (st.m === "+") {
          if (third) { let i = 0; while (i < base.length && base[i] === s3[i]) i++; if (base === "have") i = 0;
            html = `${cap(subj)} ${s3.slice(0, i)}<span class="k1">${s3.slice(i)}</span> ${rest}.`; hw = "-s"; hc = T2; formula = `he / she / it + дієслово<b>-s</b>`; }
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
    { title: "З am / is / are", hero: (m) => [m === "-" ? "isn't" : "is", T1, {}],
      st: { "+": [["S", "She"], ["AUX", "is"], ["R", "happy"], ["P", "."]], "-": [["S", "She"], ["AUX", "is"], ["NOT", "n't"], ["R", "happy"], ["P", "."]], "?": [["AUX", "Is"], ["S", "she"], ["R", "happy"], ["P", "?"]] },
      why: { "+": "<b>is</b> — це саме дієслово «бути». Помічник не потрібен.", "-": "<b>is</b> сам бере <span class=\"c-neg\">not</span>: <b>isn't</b>.", "?": "<b>is</b> сам стрибає на початок." } },
    { title: "I / you / we / they + дієслово", hero: (m) => [m === "+" ? "play" : m === "-" ? "don't" : "do", T2, {}],
      st: { "+": [["S", "They"], ["V", "play"], ["R", "tennis"], ["P", "."]], "-": [["S", "They"], ["AUX", "do"], ["NOT", "n't"], ["V", "play"], ["R", "tennis"], ["P", "."]], "?": [["AUX", "Do"], ["S", "they"], ["V", "play"], ["R", "tennis"], ["P", "?"]] },
      why: { "+": "Дієслово без змін.", "-": "play сам не вміє брати not — приходить помічник <span class=\"c-aux\">do</span>: <b>don't play</b>.", "?": "<span class=\"c-aux\">Do</span> стає першим: <b>Do they play?</b>" } },
    { title: "he / she / it + дієслово", ghost: "s", hero: (m) => m === "+" ? ["-s", T1, {}] : [m === "-" ? "doesn't" : "does", T1, DOES],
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
    ["be", ["I <b>am</b> · he / she / it <b>is</b> · you / we / they <b>are</b>", "isn't · aren't · I'm not", "Is she…? Are you…?"]],
    ["Як часто", ["never · rarely · sometimes · often · usually · always", "перед дієсловом, після am / is / are"]],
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
      { q: "We ___ happy.", opts: ["is", "are", "am"], a: 1, why: "we → are" },
    ] }) },
    { name: "Склади речення", desc: "Торкайся слів по черзі. Торкнись слова в реченні, щоб забрати його назад.", run: (b) => Games.build(b, { color: AUX, hero: "do", items: [
      { words: ["She", "doesn't", "like", "coffee", "."], ua: "Вона не любить каву.", why: "doesn't + дієслово без -s" },
      { words: ["Do", "you", "play", "tennis", "?"], ua: "Ти граєш у теніс?", why: "Do + you + дієслово" },
      { words: ["Where", "does", "he", "work", "?"], ua: "Де він працює?", why: "питальне слово + does + he + дієслово" },
      { words: ["I", "usually", "get up", "at seven", "."], ua: "Я зазвичай встаю о сьомій.", why: "usually — перед дієсловом" },
      { words: ["She", "is", "always", "late", "."], ua: "Вона завжди запізнюється.", why: "always — після is" },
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
try { Kit.scheme("scheme", {"title": "Present Simple — схема", "blocks": [{"name": "Бути: am / is / are", "rows": [["+", "I + <span class=\"c-aux\">am</span> · he / she / it + <span class=\"c-aux\">is</span> · you / we / they + <span class=\"c-aux\">are</span>", "I am happy. She is at work."], ["−", "I<span class=\"c-aux\">’m</span> <span class=\"c-neg\">not</span> · <span class=\"c-aux\">is</span><span class=\"c-neg\">n’t</span> · <span class=\"c-aux\">are</span><span class=\"c-neg\">n’t</span>", "He isn’t late. We aren’t tired."], ["?", "<span class=\"c-aux\">Am</span> / <span class=\"c-aux\">Is</span> / <span class=\"c-aux\">Are</span> + хто + …?", "Is she at home? Are you OK?"], ["✓✗", "Yes, I <span class=\"c-aux\">am</span>. · No, he <span class=\"c-aux\">is</span><span class=\"c-neg\">n’t</span>.", ""], ["Wh", "Where / How … + <span class=\"c-aux\">is</span> / <span class=\"c-aux\">are</span> + хто?", "Where are you from?"]]}, {"name": "Інші дієслова", "rows": [["+", "I / you / we / they + <span class=\"v\">дієслово</span><br>he / she / it + <span class=\"v\">дієслово</span><span class=\"c-end\">-s</span>", "I play tennis.<br>She plays tennis."], ["−", "I / you / we / they + <span class=\"c-aux\">do</span><span class=\"c-neg\">n’t</span> + <span class=\"v\">дієслово</span><br>he / she / it + <span class=\"c-aux\">does</span><span class=\"c-neg\">n’t</span> + <span class=\"v\">дієслово</span> (без -s)", "They don’t play.<br>He doesn’t play."], ["?", "<span class=\"c-aux\">Do</span> + I / you / we / they + <span class=\"v\">дієслово</span>?<br><span class=\"c-aux\">Does</span> + he / she / it + <span class=\"v\">дієслово</span>?", "Do you play?<br>Does she play?"], ["✓✗", "Yes, I <span class=\"c-aux\">do</span>. · No, she <span class=\"c-aux\">does</span><span class=\"c-neg\">n’t</span>.", ""], ["Wh", "Where / What … + <span class=\"c-aux\">do</span> / <span class=\"c-aux\">does</span> + хто + <span class=\"v\">дієслово</span>?", "Where does he work?"]]}], "note": "Слова частоти (always, usually, never…) — перед дієсловом, але після am / is / are."}); } catch (e) { console.error(e); }
