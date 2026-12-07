// Урок Present Continuous. Пояснення, приклади й ілюстрації власні.
(() => {
  const T1 = "#8b5cf6", T2 = "#d99a00", AUX = "#6d28d9";
  Kit.setColors(T1, T2);
  const { run, esc, heroSvg, jump } = Kit;
  const NOW = { extra: ACC.now };

  run(() => {
    const el = document.getElementById("timeline");
    el.innerHTML = TL("waveNow", { color: T1, w: 760, h: 170, y: 120, now: 420, label: " ",
      extra: `${txt(170, 40, "дія вже почалась", 16, T1)}${txt(170, 62, "і ще триває — саме зараз", 16, T1)}<g class="tl-h" style="--c:${T1}">${B(520, 106, "-ing", { arms: "up", s: .9, ...NOW })}</g>` });
    el.addEventListener("click", () => el.querySelectorAll(".tl-h").forEach(jump));
  });

  run(() => {
    Kit.uses("uses", [
      ["waveNow", "Саме зараз", "Дія відбувається в цю секунду, поки ми говоримо.",
        [["Listen! The birds {are singing}.", "Послухай! Птахи співають."], ["I['m cooking] dinner now.", "Я зараз готую вечерю."]], "right now"],
      ["temp", "Тимчасово, у ці дні", "Не саме в цю секунду, але зараз так — тимчасово, не назавжди.",
        [["He [is living] in Paris for two months.", "Він живе в Парижі два місяці (тимчасово)."], ["I['m reading] a great book these days.", "Я ці дні читаю чудову книжку."]], "this month"],
      ["change", "Зміни, розвиток", "Щось поступово змінюється: стає більшим, холоднішим, кращим.",
        [["The weather [is getting] colder.", "Погода стає холоднішою."], ["Your English [is getting] better!", "Твоя англійська стає кращою!"]], "getting colder"],
      ["plan", "Плани на найближче", "Ти вже домовилась: є квитки, зустріч, час. Звучить як «уже вирішено».",
        [["We{'re flying} to Spain next month.", "Ми летимо до Іспанії наступного місяця."], ["I['m meeting] Anna tomorrow.", "Я завтра зустрічаюсь з Анною."]], "next month"],
    ]);
    Kit.timeWords("timeWords", [["now", "зараз"], ["right now", "прямо зараз"], ["at the moment", "в цей момент"], ["today", "сьогодні"],
      ["this week", "цього тижня"], ["these days", "ці дні"], ["Look!", "Дивись!"], ["Listen!", "Слухай!"]]);
  });

  run(() => {
    Kit.pairs("pairs", [
      ["I", "am", T1, "I'm playing — я граю", NOW],
      ["he / she / it", "is", T1, "she's playing — вона грає", NOW],
      ["you / we / they", "are", T2, "they're playing — вони грають", NOW],
    ]);
    Kit.examples("fEx", [
      ["Look! It[’s raining].", "Дивись! Іде дощ."],
      ["They{’re playing} football at the moment.", "Вони зараз грають у футбол."],
      ["I[’m not working] today.", "Я сьогодні не працюю."],
      ["{Are} you listening?", "Ти слухаєш?"],
    ]);
    const R = [
      ["Більшість дієслів", "+ ing", "play → play<span class=\"end\">ing</span>", "read → read<span class=\"end\">ing</span>"],
      ["Закінчується на -e", "e → ing", "mak<s>e</s> → mak<span class=\"end\">ing</span>", "writ<s>e</s> → writ<span class=\"end\">ing</span>"],
      ["Коротке: приголосна + голосна + приголосна", "подвоюємо", "swim → swim<span class=\"end\">m</span><span class=\"end\">ing</span>", "run → run<span class=\"end\">n</span><span class=\"end\">ing</span>"],
      ["Закінчується на -ie", "ie → ying", "l<s>ie</s> → l<span class=\"end\">y</span><span class=\"end\">ing</span>", "d<s>ie</s> → d<span class=\"end\">y</span><span class=\"end\">ing</span>"],
    ];
    document.getElementById("rules").innerHTML = R.map(([w, h, a, b]) => `<div class="rule"><span class="when">${w}</span><span class="how">${h}</span><span class="ex">${a}</span><span class="ex">${b}</span></div>`).join("");
    const DOUBLE = new Set(["swim", "run", "sit", "stop", "get", "shop", "put"]);
    Kit.machine("machine", {
      words: [["play", "грати"], ["read", "читати"], ["watch", "дивитись"], ["study", "вчити"], ["make", "робити"], ["write", "писати"], ["dance", "танцювати"],
        ["swim", "плавати"], ["run", "бігти"], ["sit", "сидіти"], ["stop", "зупинятись"], ["lie", "лежати"]],
      rule: (v) => v.endsWith("ie") ? [v.slice(0, -2) + "y", "ing", 0, "закінчується на -ie: ie → y + ing"]
        : DOUBLE.has(v) ? [v + v.slice(-1), "ing", 0, "коротке, приголосна + голосна + приголосна: подвоюємо останню літеру"]
        : v.endsWith("e") && !v.endsWith("ee") ? [v.slice(0, -1), "ing", 0, "закінчується на -e: e прибираємо"]
        : [v, "ing", 0, "звичайне дієслово: + ing"],
      hero: () => "-ing",
    });
  });

  // конструктор
  run(() => {
    const SUBJ = [["I", "am"], ["you", "are"], ["he", "is"], ["she", "is"], ["it", "is"], ["we", "are"], ["they", "are"]];
    const ACT = [["read a book", "reading", "a book"], ["play football", "playing", "football"], ["watch TV", "watching", "TV"], ["study English", "studying", "English"],
      ["make dinner", "making", "dinner"], ["swim", "swimming", ""], ["run", "running", ""], ["lie on the sofa", "lying", "on the sofa"]];
    const st = { s: 3, a: 0, m: "+" };
    const box = document.getElementById("builder");
    box.innerHTML = `
      <div class="b-row"><span>Хто</span><div class="seg" data-k="s">${SUBJ.map(([s], i) => `<button type="button" data-i="${i}">${s}</button>`).join("")}</div></div>
      <div class="b-row"><span>Що</span><div class="seg" data-k="a">${ACT.map((a, i) => `<button type="button" data-i="${i}">${a[0]}</button>`).join("")}</div></div>
      <div class="b-row"><span>Тип</span><div class="seg" data-k="m">${[["+", "+ ствердження"], ["-", "− заперечення"], ["?", "? питання"]].map(([m, t]) => `<button type="button" data-i="${m}">${t}</button>`).join("")}</div></div>
      <div class="b-out" id="bOut" aria-live="polite"></div>`;
    const cap = (s) => s[0].toUpperCase() + s.slice(1);
    const SHORT = { am: "'m", is: "'s", are: "'re" };
    const render = () => {
      box.querySelectorAll(".seg").forEach((g) => g.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(st[g.dataset.k]) === b.dataset.i)));
      const [subj, be] = SUBJ[st.s], [, ing, rest] = ACT[st.a];
      const v = `${ing.slice(0, -3)}<span class="k1">ing</span>`, r = rest ? " " + rest : "";
      let html, hw, formula; const bk = be === "are" ? "k2" : "k1", hc = be === "are" ? T2 : T1;
      if (st.m === "+") { html = `${cap(subj)} <span class="${bk}">${be}</span> ${v}${r}.`; hw = be; formula = `<b>${subj}</b> + <b>${be}</b> + дієслово<b>-ing</b> · коротко: ${cap(subj)}${SHORT[be]} ${ing}`; }
      else if (st.m === "-") { html = be === "am" ? `I <span class="k1">am</span> <span class="c-neg">not</span> ${v}${r}.` : `${cap(subj)} <span class="${bk}">${be}</span><span class="c-neg">n't</span> ${v}${r}.`; hw = be === "am" ? "not" : be + "n't"; formula = `<b>${be} not</b> + дієслово<b>-ing</b> — -ing лишається!`; }
      else { html = `<span class="${bk}">${cap(be)}</span> ${subj} ${v}${r}?`; hw = be; formula = `<b>${cap(be)}</b> стає першим, <b>-ing</b> лишається`; }
      const out = document.getElementById("bOut");
      out.innerHTML = `${heroSvg(hw, hc, st.m === "?" ? "up" : "wave", NOW)}<span class="sent">${html}</span><span class="formula">${formula}</span>`;
      jump(out.querySelector(".hh"));
    };
    box.addEventListener("click", (e) => { const b = e.target.closest(".seg button"); if (!b) return; const k = b.closest(".seg").dataset.k; st[k] = k === "m" ? b.dataset.i : +b.dataset.i; render(); });
    render();
  });

  run(() => Kit.transform("why", [
    { title: "he / she / it — is", auxColor: T1, hero: (m) => [m === "-" ? "isn't" : "is", T1, NOW],
      st: { "+": [["S", "She"], ["AUX", "is"], ["V", "read"], ["ED", "ing"], ["R", "a book"], ["P", "."]],
        "-": [["S", "She"], ["AUX", "is"], ["NOT", "n't"], ["V", "read"], ["ED", "ing"], ["R", "a book"], ["P", "."]],
        "?": [["AUX", "Is"], ["S", "she"], ["V", "read"], ["ED", "ing"], ["R", "a book"], ["P", "?"]] },
      why: { "+": "<span class=\"c-aux\">is</span> + read<span class=\"c-end\">ing</span>: дві частини разом.", "-": "<span class=\"c-aux\">is</span> сам бере <span class=\"c-neg\">not</span>. -ing лишається на місці.", "?": "<span class=\"c-aux\">Is</span> стрибає на початок. -ing знову лишається." } },
    { title: "you / we / they — are", auxColor: T2, hero: (m) => [m === "-" ? "aren't" : "are", T2, NOW],
      st: { "+": [["S", "They"], ["AUX", "are"], ["V", "play"], ["ED", "ing"], ["R", "football"], ["P", "."]],
        "-": [["S", "They"], ["AUX", "are"], ["NOT", "n't"], ["V", "play"], ["ED", "ing"], ["R", "football"], ["P", "."]],
        "?": [["AUX", "Are"], ["S", "they"], ["V", "play"], ["ED", "ing"], ["R", "football"], ["P", "?"]] },
      why: { "+": "<span class=\"c-aux\">are</span> + play<span class=\"c-end\">ing</span>.", "-": "<b>aren't playing</b> — без do.", "?": "<b>Are they playing?</b> — без do." } },
  ]));

  // дієслова стану
  run(() => {
    const G = [
      ["Почуття", [["like", "I like this song.", "I'm liking this song."], ["love", "She loves her cat.", "She's loving her cat."], ["want", "I want some water.", "I'm wanting some water."], ["need", "We need help.", "We're needing help."], ["hate", "He hates rain.", "He's hating rain."]]],
      ["Думки", [["know", "I know the answer.", "I'm knowing the answer."], ["understand", "Do you understand?", "Are you understanding?"], ["believe", "I believe you.", "I'm believing you."], ["remember", "I remember her name.", "I'm remembering her name."]]],
      ["Відчуття", [["see", "I see a bird.", "I'm seeing a bird."], ["hear", "I hear music.", "I'm hearing music."], ["smell", "It smells nice.", "It's smelling nice."]]],
      ["Володіння й інше", [["have (мати)", "I have a car.", "I'm having a car."], ["own", "They own a shop.", "They're owning a shop."], ["cost", "It costs 10 dollars.", "It's costing 10 dollars."], ["seem", "She seems tired.", "She's seeming tired."]]],
    ];
    const box = document.getElementById("stv"), out = document.getElementById("stvOut");
    box.innerHTML = G.map(([h, vs], gi) => `<div class="stv-g"><h3>${h}</h3><div class="chips">${vs.map(([v], vi) => `<button type="button" data-g="${gi}" data-v="${vi}" aria-pressed="false">${v}</button>`).join("")}</div></div>`).join("");
    box.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      box.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
      const [v, ok, bad] = G[+b.dataset.g][1][+b.dataset.v];
      out.innerHTML = `<span class="toy-lab">${v} — стан, не дія</span><span class="ok">✓ ${esc(ok)}</span><span class="bad">✗ <s>${esc(bad)}</s></span>`;
    });
  });

  run(() => Kit.flips("flips", [
    ["Зазвичай", "I <span class=\"c-end\">drink</span> coffee every morning.", "Я п'ю каву щоранку.", "Зараз", "I'<span class=\"c-aux\">m</span> drink<span class=\"c-end\">ing</span> tea now.", "Зараз я п'ю чай."],
    ["Зазвичай", "She <span class=\"c-end\">works</span> in an office.", "Вона працює в офісі.", "Зараз", "She'<span class=\"c-aux\">s</span> work<span class=\"c-end\">ing</span> from home this week.", "Цього тижня вона працює з дому."],
    ["Зазвичай", "We <span class=\"c-end\">walk</span> to school.", "Ми ходимо до школи пішки.", "Зараз", "We'<span class=\"c-aux\">re</span> tak<span class=\"c-end\">ing</span> a bus today.", "Сьогодні ми їдемо автобусом."],
    ["Зазвичай", "It <span class=\"c-end\">rains</span> a lot in autumn.", "Восени часто йде дощ.", "Зараз", "Look! It'<span class=\"c-aux\">s</span> rain<span class=\"c-end\">ing</span>.", "Дивись! Іде дощ."],
    ["Зазвичай", "He <span class=\"c-end\">plays</span> football on Sundays.", "Він грає у футбол по неділях.", "Зараз", "He'<span class=\"c-aux\">s</span> play<span class=\"c-end\">ing</span> football right now.", "Він саме зараз грає у футбол."],
    ["Зазвичай", "I <span class=\"c-end\">read</span> before bed.", "Я читаю перед сном.", "Зараз", "I'<span class=\"c-aux\">m</span> read<span class=\"c-end\">ing</span> a great book these days.", "Ці дні я читаю чудову книжку."],
  ]));

  run(() => Kit.mistakes("mist", [
    ["I <s>playing</s> tennis now.", "I<b>'m playing</b> tennis now.", "без am / is / are не можна"],
    ["She <s>are</s> reading.", "She <b>is</b> reading.", "she → is"],
    ["He is <s>swiming</s>.", "He is <b>swimming</b>.", "коротке swim → подвоюємо m"],
    ["They're <s>writeing</s>.", "They're <b>writing</b>.", "-e прибираємо"],
    ["<s>Do</s> you <s>watching</s> TV?", "<b>Are</b> you watching TV?", "питання з are, не з do"],
    ["She <s>doesn't reading</s>.", "She <b>isn't reading</b>.", "заперечення з isn't"],
    ["I <s>am knowing</s> the answer.", "I <b>know</b> the answer.", "know — дієслово стану"],
    ["<s>Is she liking</s> pizza?", "<b>Does she like</b> pizza?", "like — дієслово стану"],
  ]));
  run(() => Kit.cheat("cheat", [
    ["Ствердження", ["I <b>am</b> + -ing · I'm playing", "he / she / it <b>is</b> + -ing · she's playing", "you / we / they <b>are</b> + -ing · they're playing"]],
    ["Заперечення й питання", ["I'm not · isn't · aren't + -ing", "<b>Is</b> she playing? <b>Are</b> you playing?", "do / does тут не буває"]],
    ["-ing", ["play → <i>playing</i>", "make → <i>making</i> (без e)", "swim → <i>swimming</i> (подвоюємо)", "lie → <i>lying</i>"]],
    ["Коли", ["now · right now · at the moment", "today · this week · these days", "Look! · Listen!"]],
    ["Не в -ing", ["like · love · want · need · know", "understand · believe · see · hear", "have (мати) · own · cost · seem"]],
  ]));

  run(() => Games.tabs(document.getElementById("gameTabs"), [
    { name: "Обери правильне", desc: "Встав пропущене.", run: (b) => Games.choice(b, { color: T1, hero: "?", items: [
      { q: "Look! The baby ___.", opts: ["is sleeping", "sleeps", "are sleeping"], a: 0, why: "Look! — саме зараз; baby = it → is" },
      { q: "They ___ football now.", opts: ["are playing", "is playing", "playing"], a: 0, why: "they → are + -ing" },
      { q: "I ___ not working today.", opts: ["am", "is", "do"], a: 0, why: "I → am" },
      { q: "___ you listening?", opts: ["Are", "Do", "Is"], a: 0, why: "питання з are" },
      { q: "She is ___ a letter.", opts: ["writing", "writeing", "writting"], a: 0, why: "write: e прибираємо" },
      { q: "He is ___ in the pool.", opts: ["swiming", "swimming", "swims"], a: 1, why: "swim → swimming" },
      { q: "I ___ the answer.", opts: ["know", "am knowing"], a: 0, why: "know — дієслово стану" },
      { q: "We ___ to Spain next month.", opts: ["are flying", "fly", "flying"], a: 0, why: "домовлений план — am / is / are + -ing" },
      { q: "The weather ___ colder.", opts: ["is getting", "gets", "get"], a: 0, why: "зміна, процес — is getting" },
      { q: "She ___ a new car.", opts: ["has", "is having"], a: 0, why: "have = мати — стан" },
      { q: "We ___ lunch right now.", opts: ["are having", "have"], a: 0, why: "have lunch — дія, right now" },
    ] }) },
    { name: "Зазвичай чи зараз?", desc: "Це буває зазвичай (дієслово без -ing) чи відбувається саме зараз (am / is / are + -ing)?", run: (b) => Games.zones(b, { zones: { usual: ["зазвичай · без -ing", "usually"], now: ["зараз · am / is / are + -ing", "now"] }, items: [
      { s: "I ___ (drink) coffee every morning.", zone: "usual", why: "every morning — звичка: I drink" },
      { s: "Look! It ___ (snow).", zone: "now", why: "Look! — зараз: it's snowing" },
      { s: "She ___ (work) in a bank.", zone: "usual", why: "постійна робота: she works" },
      { s: "Be quiet! The baby ___ (sleep).", zone: "now", why: "саме зараз: is sleeping" },
      { s: "We ___ (go) to the gym on Mondays.", zone: "usual", why: "on Mondays — регулярно: we go" },
      { s: "I ___ (read) a great book these days.", zone: "now", why: "these days — тимчасово: I'm reading" },
      { s: "Water ___ (boil) at 100 degrees.", zone: "usual", why: "факт: boils" },
      { s: "Listen! Someone ___ (sing).", zone: "now", why: "Listen! — зараз: is singing" },
      { s: "He ___ (like) pizza.", zone: "usual", why: "like — стан: he likes" },
    ] }) },
    { name: "Склади речення", desc: "Торкайся слів по черзі.", run: (b) => Games.build(b, { color: AUX, hero: "is", items: [
      { words: ["She", "is", "reading", "a book", "."], ua: "Вона читає книжку.", why: "is + -ing" },
      { words: ["Are", "you", "listening", "?"], ua: "Ти слухаєш?", why: "Are стає першим" },
      { words: ["I'm", "not", "working", "today", "."], ua: "Я сьогодні не працюю.", why: "I'm not + -ing" },
      { words: ["What", "are", "you", "doing", "?"], ua: "Що ти робиш?", why: "питальне слово + are + хто + -ing" },
      { words: ["They", "aren't", "playing", "now", "."], ua: "Вони зараз не грають.", why: "aren't + -ing" },
      { words: ["The weather", "is", "getting", "warmer", "."], ua: "Погода стає теплішою.", why: "зміна: is getting" },
    ] }) },
    { name: "Знайди помилку", desc: "У кожному реченні одна помилка.", run: (b) => Games.fix(b, { color: "var(--neg)", hero: "oops", items: [
      { words: ["I", "playing", "tennis", "now."], bad: 1, good: "'m playing", why: "потрібно am" },
      { words: ["She", "are", "cooking."], bad: 1, good: "is", why: "she → is" },
      { words: ["He", "is", "runing."], bad: 2, good: "running", why: "run → running" },
      { words: ["Do", "you", "watching", "TV?"], bad: 0, good: "Are", why: "питання з are" },
      { words: ["I", "am", "knowing", "her."], bad: 2, good: "know (I know her)", why: "know — дієслово стану" },
      { words: ["They're", "makeing", "a cake."], bad: 1, good: "making", why: "-e прибираємо" },
    ] }) },
    { name: "Пари", desc: "Знайди пари: дієслово і форма -ing.", run: (b) => Games.match(b, { pairs: [["play", "playing"], ["make", "making"], ["swim", "swimming"], ["run", "running"], ["lie", "lying"], ["write", "writing"], ["sit", "sitting"], ["study", "studying"], ["dance", "dancing"], ["stop", "stopping"]] }) },
    { name: "Дія чи стан?", desc: "Чи можна сказати це в -ing?", run: (b) => Games.choice(b, { color: T2, hero: "?", items: [
      { q: "I ___ some water.", opts: ["want", "am wanting"], a: 0, why: "want — стан" },
      { q: "She ___ a shower now.", opts: ["is taking", "takes"], a: 0, why: "take a shower — дія, now" },
      { q: "Do you ___ me?", opts: ["understand", "understanding"], a: 0, why: "understand — стан" },
      { q: "We ___ a party tonight.", opts: ["are having", "have"], a: 0, why: "have a party — дія" },
      { q: "This bag ___ 50 euros.", opts: ["costs", "is costing"], a: 0, why: "cost — стан" },
      { q: "I ___ music. Can you hear it?", opts: ["hear", "am hearing"], a: 0, why: "hear — відчуття, стан" },
      { q: "They ___ dinner at the moment.", opts: ["are cooking", "cook"], a: 0, why: "cook — дія, at the moment" },
      { q: "He ___ his new job.", opts: ["loves", "is loving"], a: 0, why: "love — почуття, стан" },
    ] }) },
  ]));

  Kit.wire();
})();

// схема утворення (шпаргалка + плаваюча кнопка)
try { Kit.scheme("scheme", {"title": "Present Continuous — схема", "blocks": [{"name": "am / is / are + дієслово-ing", "rows": [["+", "I + <span class=\"c-aux\">am</span> · he / she / it + <span class=\"c-aux\">is</span> · you / we / they + <span class=\"c-aux\">are</span> + <span class=\"v\">дієслово</span><span class=\"c-end\">-ing</span>", "I’m reading. She’s working.<br>They’re playing."], ["−", "I<span class=\"c-aux\">’m</span> <span class=\"c-neg\">not</span> · <span class=\"c-aux\">is</span><span class=\"c-neg\">n’t</span> · <span class=\"c-aux\">are</span><span class=\"c-neg\">n’t</span> + <span class=\"v\">дієслово</span><span class=\"c-end\">-ing</span>", "He isn’t sleeping.<br>We aren’t working."], ["?", "<span class=\"c-aux\">Am</span> / <span class=\"c-aux\">Is</span> / <span class=\"c-aux\">Are</span> + хто + <span class=\"v\">дієслово</span><span class=\"c-end\">-ing</span>?", "Are you listening?<br>Is it raining?"], ["✓✗", "Yes, I <span class=\"c-aux\">am</span>. · No, they <span class=\"c-aux\">are</span><span class=\"c-neg\">n’t</span>.", ""], ["Wh", "What / Where … + <span class=\"c-aux\">am</span> / <span class=\"c-aux\">is</span> / <span class=\"c-aux\">are</span> + хто + <span class=\"v\">дієслово</span><span class=\"c-end\">-ing</span>?", "What are you doing?"]]}], "note": "-ing лишається завжди: і в запереченні, і в питанні. Do / does тут не буває. Дієслова стану (like, know, want…) не беруть -ing."}); } catch (e) { console.error(e); }
