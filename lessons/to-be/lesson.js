// Маленький урок to be: am / is / are. Пояснення, приклади й ілюстрації власні.
(() => {
  const T1 = "#20a873", T2 = "#e0457b";
  Kit.setColors(T1, T2);
  const { run, esc, heroSvg, jump } = Kit;
  const A = (t, c = T1) => `<span style="color:color-mix(in srgb,${c} 85%,#2b1638);font-weight:900">${t}</span>`;

  // українською пропускаємо — англійською ні
  run(() => Kit.flips("gap", [
    ["Українською", "Я ___ вчителька.", "«є» пропускаємо", "Англійською", `I ${A("am")} a teacher.`, "am обов'язкове"],
    ["Українською", "Вона ___ вдома.", "«є» пропускаємо", "Англійською", `She ${A("is")} at home.`, "is обов'язкове"],
    ["Українською", "Ми ___ втомлені.", "«є» пропускаємо", "Англійською", `We ${A("are", T2)} tired.`, "are обов'язкове"],
  ]));

  run(() => {
    Kit.pairs("pairs", [
      ["I", "am", T1, "я є — I am"],
      ["he / she / it", "is", T1, "він, вона, воно є — she is"],
      ["you / we / they", "are", T2, "ти, ви, ми, вони є — they are"],
    ]);
    Kit.examples("whoEx", [
      ["I [am] a student.", "Я студентка."],
      ["My brother [is] 25.", "Моєму братові 25."],
      ["It [is] cold today.", "Сьогодні холодно."],
      ["You {are} right.", "Ти маєш рацію."],
      ["My parents {are} from Lviv.", "Мої батьки зі Львова."],
    ]);
    Kit.timeWords("short", [["I'm", "= I am"], ["he's / she's / it's", "= he / she / it is"], ["you're / we're / they're", "= … are"],
      ["isn't", "= is not"], ["aren't", "= are not"], ["I'm not", "= I am not"]]);
  });

  run(() => {
    const U = [
      ["Хто ти", "ім'я, професія", `I ${A("am")} Anna.<br>She ${A("is")} a doctor.`],
      ["Який / яка", "стан, характер", `I ${A("am")} tired.<br>They ${A("are", T2)} happy.`],
      ["Де", "місце", `We ${A("are", T2)} at home.<br>The keys ${A("are", T2)} on the table.`],
      ["Звідки", "країна, місто", `I ${A("am")} from Ukraine.<br>He ${A("is")} from Kyiv.`],
      ["Скільки років", "не «мати», а «бути»!", `I ${A("am")} 30.<br><s>I have 30 years</s>`],
      ["Погода, час", "it is", `It ${A("is")} cold.<br>It ${A("is")} 5 o'clock.`],
    ];
    const box = document.getElementById("uses");
    box.innerHTML = U.map(([h, w, ex]) => `<div class="rule"><span class="when">${w}</span><span class="how">${h}</span><span class="ex">${ex}</span></div>`).join("");
  });

  run(() => Kit.transform("why", [
    { title: "he / she / it — is", auxColor: T1, hero: (m) => [m === "-" ? "isn't" : "is", T1, {}],
      st: { "+": [["S", "She"], ["AUX", "is"], ["R", "at home"], ["P", "."]], "-": [["S", "She"], ["AUX", "is"], ["NOT", "n't"], ["R", "at home"], ["P", "."]], "?": [["AUX", "Is"], ["S", "she"], ["R", "at home"], ["P", "?"]] },
      why: { "+": "<b>is</b> — «є».", "-": "is сам бере <span class=\"c-neg\">not</span>: <b>isn't</b>.", "?": "<b>Is</b> стрибає на початок — і вже питання. Відповідь: <i>Yes, she is. / No, she isn't.</i>" } },
    { title: "you / we / they — are", auxColor: T2, hero: (m) => [m === "-" ? "aren't" : "are", T2, {}],
      st: { "+": [["S", "They"], ["AUX", "are"], ["R", "tired"], ["P", "."]], "-": [["S", "They"], ["AUX", "are"], ["NOT", "n't"], ["R", "tired"], ["P", "."]], "?": [["AUX", "Are"], ["S", "they"], ["R", "tired"], ["P", "?"]] },
      why: { "+": "<b>are</b> — «є».", "-": "<b>aren't</b> = are not.", "?": "<b>Are</b> на початку. Відповідь: <i>Yes, they are. / No, they aren't.</i>" } },
    { title: "I — am", auxColor: T1, hero: (m) => [m === "-" ? "not" : "am", T1, {}],
      st: { "+": [["S", "I"], ["AUX", "am"], ["R", "ready"], ["P", "."]], "-": [["S", "I"], ["AUX", "am"], ["NOT", "\u00a0not"], ["R", "ready"], ["P", "."]], "?": [["AUX", "Am"], ["S", "I"], ["R", "late"], ["P", "?"]] },
      why: { "+": "<b>I am</b> або коротко <b>I'm</b>.", "-": "<b>I'm not</b> — слова «amn't» не буває.", "?": "<b>Am I</b> late? — <i>Yes, you are.</i>" } },
  ]));

  run(() => Kit.mistakes("mist", [
    ["I <s>student</s>.", "I <b>am</b> a student.", "без am не можна"],
    ["She <s>are</s> at home.", "She <b>is</b> at home.", "she → is"],
    ["I <s>have 30 years</s>.", "I <b>am</b> 30.", "вік — з am / is / are"],
    ["<s>Do</s> you happy?", "<b>Are</b> you happy?", "питання з are, не з do"],
    ["I <s>amn't</s> tired.", "I<b>'m not</b> tired.", "amn't не буває"],
    ["Yes, <s>I'm</s>.", "Yes, I <b>am</b>.", "у короткій відповіді без скорочення"],
    ["I <s>am agree</s>.", "I <b>agree</b>.", "agree — дієслово, am не потрібне"],
  ]));

  run(() => Kit.scheme("scheme", { title: "am / is / are — схема", blocks: [{ name: "Дієслово be зараз", rows: [
    ["+", `I + ${A("am")} · he / she / it + ${A("is")} · you / we / they + ${A("are", T2)}`, "I am happy. She is at work. They are tired."],
    ["−", `I'm ${A("not")} · ${A("is")}n't · ${A("are", T2)}n't`, "He isn't late. We aren't at home."],
    ["?", `${A("Am")} / ${A("Is")} / ${A("Are", T2)} + хто + …?`, "Is she at home? Are you OK?"],
    ["✓✗", `Yes, I ${A("am")}. · No, he ${A("is")}n't. · Yes, they ${A("are", T2)}.`, ""],
    ["Wh", `Where / How old / Who … + ${A("is")} / ${A("are", T2)} + хто?`, "Where are you from? How old is he?"],
  ] }], note: "Українською «є» пропускаємо, англійською — ніколи." }));

  run(() => Games.tabs(document.getElementById("gameTabs"), [
    { name: "am, is чи are?", desc: "Встав правильну форму.", run: (b) => Games.choice(b, { color: T1, hero: "?", items: [
      { q: "I ___ a teacher.", opts: ["am", "is", "are"], a: 0, why: "I → am" },
      { q: "She ___ at home.", opts: ["am", "is", "are"], a: 1, why: "she → is" },
      { q: "They ___ tired.", opts: ["am", "is", "are"], a: 2, why: "they → are" },
      { q: "My sister ___ 20.", opts: ["is", "has", "are"], a: 0, why: "вік — is" },
      { q: "___ you from Ukraine?", opts: ["Are", "Do", "Is"], a: 0, why: "you → Are" },
      { q: "It ___ cold today.", opts: ["is", "are", "am"], a: 0, why: "it → is" },
      { q: "We ___ late.", opts: ["aren't", "isn't", "don't"], a: 0, why: "we → aren't" },
      { q: "I ___ hungry.", opts: ["'m not", "amn't", "don't"], a: 0, why: "I'm not" },
      { q: "The keys ___ on the table.", opts: ["are", "is"], a: 0, why: "the keys = they → are" },
      { q: "My dad ___ a doctor.", opts: ["is", "are", "am"], a: 0, why: "my dad = he → is" },
      { q: "Is he your brother? — Yes, he ___.", opts: ["is", "'s", "does"], a: 0, why: "коротка відповідь без скорочення" },
    ] }) },
    { name: "Склади речення", desc: "Торкайся слів по черзі.", run: (b) => Games.build(b, { color: T1, hero: "is", items: [
      { words: ["I", "am", "from", "Ukraine", "."], ua: "Я з України.", why: "I am" },
      { words: ["Is", "she", "at home", "?"], ua: "Вона вдома?", why: "Is на початку" },
      { words: ["They", "aren't", "tired", "."], ua: "Вони не втомлені.", why: "aren't = are not" },
      { words: ["How old", "are", "you", "?"], ua: "Скільки тобі років?", why: "How old + are + you" },
      { words: ["My brother", "is", "25", "."], ua: "Моєму братові 25.", why: "вік — is" },
      { words: ["Where", "are", "the keys", "?"], ua: "Де ключі?", why: "the keys → are" },
    ] }) },
    { name: "Знайди помилку", desc: "У кожному реченні одна помилка.", run: (b) => Games.fix(b, { color: "var(--neg)", hero: "oops", items: [
      { words: ["She", "are", "a doctor."], bad: 1, good: "is", why: "she → is" },
      { words: ["I", "have", "30 years."], bad: 1, good: "am 30", why: "вік: I am 30" },
      { words: ["Do", "you", "happy?"], bad: 0, good: "Are", why: "питання з are" },
      { words: ["We", "is", "at home."], bad: 1, good: "are", why: "we → are" },
      { words: ["I", "amn't", "ready."], bad: 1, good: "'m not", why: "I'm not" },
      { words: ["My parents", "is", "from Lviv."], bad: 1, good: "are", why: "parents = they → are" },
    ] }) },
    { name: "Пари", desc: "Знайди пари: скорочення і повна форма.", run: (b) => Games.match(b, { pairs: [["I'm", "I am"], ["she's", "she is"], ["they're", "they are"], ["isn't", "is not"], ["aren't", "are not"], ["we're", "we are"], ["it's", "it is"], ["you're", "you are"]] }) },
  ]));

  Kit.wire();
})();
