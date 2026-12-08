// Урок have got / has got. Пояснення, приклади й ілюстрації власні.
(() => {
  const T1 = "#2f8be6", T2 = "#ff6f61";
  Kit.setColors(T1, T2);
  const { run, esc, heroSvg, jump, SVGA } = Kit;
  const A = (t, c = T1) => `<span style="color:color-mix(in srgb,${c} 85%,#2b1638);font-weight:900">${t}</span>`;

  // що в кого є
  run(() => {
    const fr = (bg, art) => `<svg class="ill" viewBox="0 0 220 130" ${SVGA} aria-hidden="true"><rect width="220" height="130" fill="${bg}" stroke="none"/><rect y="112" width="220" height="18" fill="#f3e9df" stroke="none"/>${art}</svg>`;
    const hero = (c, extra = "", o = {}) => `<g class="oh" style="--c:${c}">${B(70, 114, "", { arms: "hold", s: 1.05, ...o, extra })}</g>`;
    const O = [
      [T2, fr("#fff3f6", hero(T2) + `<g transform="translate(140 112)"><path d="M-14 0 q-4 -18 8 -20 q14 -1 14 12 q0 8 -4 8z" fill="${C.peach}"/><path d="M-4 -20 l-2 -9 l6 5 l5 -5 l0 9" fill="${C.peach}"/><circle cx="0" cy="-13" r="1" fill="${L}" stroke="none"/><circle cx="6" cy="-13" r="1" fill="${L}" stroke="none"/><path d="M10 -4 q14 0 12 -16"/></g>`),
        `I${A("'ve got", T2)} a cat.`, "У мене є кіт."],
      [T1, fr("#effaf3", hero(T1, `<rect x="24" y="-44" width="11" height="18" rx="2" fill="${L}"/><rect x="26" y="-41" width="7" height="12" rx="1" fill="#bfe3ff" stroke="none"/>`)),
        `She${A("'s got")} a new phone.`, "У неї новий телефон."],
      [T2, fr("#f3f0ff", `<g class="oh" style="--c:${T2}">${B(58, 114, "", { arms: "wave", s: .95 })}</g><g class="oh" style="--c:${T2}">${B(112, 114, "", { arms: "wave", s: .75 })}</g><g class="oh" style="--c:${T2}">${B(160, 114, "", { arms: "up", s: .62 })}</g>`),
        `We${A("'ve got", T2)} two children.`, "У нас двоє дітей."],
      [T1, fr("#fff7e6", hero(T1, "", { hat: "beanie" }) + `<circle cx="64" cy="-0" r="0"/><g transform="translate(150 60)"><circle r="20" fill="#fff"/><circle cx="-7" r="4" fill="#3fae6e"/><circle cx="7" r="4" fill="#3fae6e"/><path d="M-12 -14 q12 -10 24 0" stroke="${C.hair2}" stroke-width="5"/></g>`),
        `He${A("'s got")} green eyes.`, "У нього зелені очі."],
    ];
    const box = document.getElementById("owners");
    box.innerHTML = O.map(([c, art, en, ua]) => `<figure class="own" style="--c:${c}">${art}<b>${en}</b><span>${ua}</span></figure>`).join("");
    box.addEventListener("click", (e) => e.target.closest(".own")?.querySelectorAll(".oh").forEach(jump));
  });

  run(() => {
    Kit.pairs("pairs", [
      ["I / you / we / they", "have got", T2, "I've got — у мене є"],
      ["he / she / it", "has got", T1, "she's got — у неї є"],
    ]);
    Kit.examples("whoEx", [
      ["I{'ve got} brown hair.", "У мене каштанове волосся."],
      ["My sister [has got] green eyes.", "У моєї сестри зелені очі."],
      ["They {haven't got} a car.", "У них немає машини."],
      ["He [hasn't got] a brother.", "У нього немає брата."],
    ]);
    Kit.timeWords("short", [["I've got", "= I have got"], ["she's got", "= she has got"], ["haven't got", "= have not got"], ["hasn't got", "= has not got"]]);
  });

  run(() => {
    const U = [
      ["Речі", "що в тебе є", `I${A("'ve got", T2)} a new phone.<br>She${A("\'s got")} a bike.`],
      ["Родина, друзі", "хто в тебе є", `I${A("'ve got", T2)} a brother.<br>She ${A("hasn't got")} any friends here.`],
      ["Зовнішність", "очі, волосся", `He${A("'s got")} blue eyes.<br>I${A("\'ve got", T2)} long hair.`],
      ["Тварини", "домашні улюбленці", `We${A("'ve got", T2)} a dog.<br>It${A("\'s got")} a long tail.`],
      ["Хвороби", "що болить", `I${A("'ve got", T2)} a cold.<br>She${A("\'s got")} a headache.`],
    ];
    document.getElementById("uses").innerHTML = U.map(([h, w, ex]) => `<div class="rule"><span class="when">${w}</span><span class="how">${h}</span><span class="ex">${ex}</span></div>`).join("");
  });

  run(() => {
    Kit.transform("why", [
      { title: "I / you / we / they — have", auxColor: T2, hero: (m) => [m === "-" ? "haven't" : "have", T2, {}],
        st: { "+": [["S", "They"], ["AUX", "have"], ["R", "got"], ["R2", "a car"], ["P", "."]],
          "-": [["S", "They"], ["AUX", "have"], ["NOT", "n't"], ["R", "got"], ["R2", "a car"], ["P", "."]],
          "?": [["AUX", "Have"], ["S", "they"], ["R", "got"], ["R2", "a car"], ["P", "?"]] },
        why: { "+": "<b>have got</b> — у них є. Коротко: <i>They've got</i>.", "-": "have сам бере <span class=\"c-neg\">not</span>: <b>haven't got</b>.", "?": "<b>Have</b> стрибає на початок, got лишається: <b>Have they got…?</b>" } },
      { title: "he / she / it — has", auxColor: T1, hero: (m) => [m === "-" ? "hasn't" : "has", T1, {}],
        st: { "+": [["S", "She"], ["AUX", "has"], ["R", "got"], ["R2", "a phone"], ["P", "."]],
          "-": [["S", "She"], ["AUX", "has"], ["NOT", "n't"], ["R", "got"], ["R2", "a phone"], ["P", "."]],
          "?": [["AUX", "Has"], ["S", "she"], ["R", "got"], ["R2", "a phone"], ["P", "?"]] },
        why: { "+": "<b>has got</b> — у неї є. Коротко: <i>She's got</i>.", "-": "<b>hasn't got</b> = has not got.", "?": "<b>Has she got</b> a phone?" } },
    ]);
    document.getElementById("answers").innerHTML = [
      [`${A("Have", T2)} you got a ticket?`, `Yes, I ${A("have", T2)}.`, `No, I ${A("haven't", T2)}.`],
      [`${A("Has")} he got a phone?`, `Yes, he ${A("has")}.`, `No, he ${A("hasn't")}.`],
    ].map(([q, y, n]) => `<div class="rule"><span class="how" style="font-size:1.2rem">${q}</span><span class="ex">✓ ${y}</span><span class="ex">✗ ${n}</span></div>`).join("");
    Kit.examples("howEx", [
      ["How many brothers {have} you got? — I{'ve got} two.", "Скільки в тебе братів? — Двоє."],
      ["How many cats [has] she got? — She[’s got] three.", "Скільки в неї котів? — Три."],
    ]);
  });

  run(() => Kit.mistakes("mist", [
    ["I <s>have got 35 years</s>.", "I<b>'m</b> 35.", "вік — з am / is / are"],
    ["She <s>have got</s> a dog.", "She <b>has got</b> a dog.", "she → has"],
    ["I <s>don't have got</s> a car.", "I <b>haven't got</b> a car.", "з got — haven't, без don't"],
    ["<s>Do</s> you <s>have got</s> a pen?", "<b>Have</b> you got a pen?", "питання з Have"],
    ["Yes, <s>I've</s>.", "Yes, I <b>have</b>.", "у «так» без скорочення"],
    ["Yes, he <s>has got</s>.", "Yes, he <b>has</b>.", "у короткій відповіді без got"],
    ["He <s>hasn't</s> a sister.", "He <b>hasn't got</b> a sister.", "got не губимо"],
  ]));

  run(() => Games.tabs(document.getElementById("gameTabs"), [
    { name: "have чи has?", desc: "Встав правильну форму.", run: (b) => Games.choice(b, { color: T1, hero: "?", items: [
      { q: "I ___ got brown hair.", opts: ["have", "has"], a: 0, why: "I → have" },
      { q: "She ___ got green eyes.", opts: ["have", "has"], a: 1, why: "she → has" },
      { q: "We ___ got a dog.", opts: ["'ve", "'s"], a: 0, why: "we → 've" },
      { q: "My brother ___ got a car.", opts: ["hasn't", "haven't"], a: 0, why: "my brother = he → hasn't" },
      { q: "___ you got a ticket?", opts: ["Have", "Has", "Do"], a: 0, why: "you → Have" },
      { q: "___ he got a phone?", opts: ["Has", "Have", "Does"], a: 0, why: "he → Has" },
      { q: "Have they got a TV? — Yes, they ___.", opts: ["have", "'ve", "have got"], a: 0, why: "Yes, they have." },
      { q: "Has she got a cat? — No, she ___.", opts: ["hasn't", "hasn't got", "haven't"], a: 0, why: "No, she hasn't." },
      { q: "I ___ 35.", opts: ["'m", "'ve got"], a: 0, why: "вік — am" },
      { q: "How many sisters ___ you got?", opts: ["have", "has", "do"], a: 0, why: "you → have" },
      { q: "The room ___ got a big window.", opts: ["has", "have"], a: 0, why: "the room = it → has" },
    ] }) },
    { name: "Склади речення", desc: "Торкайся слів по черзі.", run: (b) => Games.build(b, { color: T2, hero: "have", items: [
      { words: ["I've", "got", "a new phone", "."], ua: "У мене новий телефон.", why: "I've got" },
      { words: ["She", "hasn't", "got", "a car", "."], ua: "У неї немає машини.", why: "hasn't got" },
      { words: ["Have", "you", "got", "a pen", "?"], ua: "У тебе є ручка?", why: "Have + you + got" },
      { words: ["Has", "he", "got", "a brother", "?"], ua: "У нього є брат?", why: "Has + he + got" },
      { words: ["How many", "cats", "have", "they", "got", "?"], ua: "Скільки в них котів?", why: "How many + що + have + хто + got" },
      { words: ["We", "haven't", "got", "a TV", "."], ua: "У нас немає телевізора.", why: "haven't got" },
    ] }) },
    { name: "Знайди помилку", desc: "У кожному реченні одна помилка.", run: (b) => Games.fix(b, { color: "var(--neg)", hero: "oops", items: [
      { words: ["She", "have", "got", "a dog."], bad: 1, good: "has", why: "she → has" },
      { words: ["I", "have got", "30 years."], bad: 1, good: "am 30", why: "вік: I'm 30" },
      { words: ["Do", "you", "have got", "a car?"], bad: 0, good: "Have (Have you got)", why: "питання з Have" },
      { words: ["Yes,", "I've."], bad: 1, good: "I have", why: "у «так» без скорочення" },
      { words: ["He", "don't", "have got", "a phone."], bad: 1, good: "hasn't got", why: "з got — hasn't" },
      { words: ["Has", "they", "got", "a TV?"], bad: 0, good: "Have", why: "they → Have" },
    ] }) },
    { name: "Пари", desc: "Знайди пари: скорочення і повна форма.", run: (b) => Games.match(b, { pairs: [["I've got", "I have got"], ["she's got", "she has got"], ["haven't", "have not"], ["hasn't", "has not"], ["we've got", "we have got"], ["he's got", "he has got"]] }) },
  ]));

  run(() => Kit.scheme("scheme", { title: "have got / has got — схема", blocks: [{ name: "have got / has got", rows: [
    ["+", `I / you / we / they + ${A("have", T2)} got (${A("'ve", T2)} got)<br>he / she / it + ${A("has")} got (${A("'s")} got)`, "I've got a cat.<br>She's got a car."],
    ["−", `${A("haven't", T2)} got · ${A("hasn't")} got`, "We haven't got a TV.<br>He hasn't got a brother."],
    ["?", `${A("Have", T2)} + I / you / we / they + got …?<br>${A("Has")} + he / she / it + got …?`, "Have you got a pen?<br>Has she got a phone?"],
    ["✓✗", `Yes, I ${A("have", T2)}. · No, I ${A("haven't", T2)}.<br>Yes, she ${A("has")}. · No, she ${A("hasn't")}.`, ""],
    ["Wh", `How many + що + ${A("have", T2)} / ${A("has")} + хто + got?`, "How many brothers have you got?"],
  ] }], note: "Вік — не з have got: I'm 35. У короткій відповіді — без got і без скорочення: Yes, I have." }));

  Kit.wire();
})();
