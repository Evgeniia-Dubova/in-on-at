// Питання для «Повторення» з усіх уроків. lesson — slug уроку.
// Щоб додати урок: допиши його питання сюди.
window.REVIEW_BANK = [
  // in / on / at
  ...[["in", "the kitchen"], ["on", "the table"], ["at", "the bus stop"], ["in", "Paris"], ["on", "a bus"], ["at", "a party"], ["in", "a taxi"], ["on", "TV"],
    ["at", "25 Green Street"], ["on", "Green Street"], ["in", "the sea"], ["at", "the doctor's"], ["on", "the first floor"], ["at", "home"], ["on", "foot"], ["in", "the sky"]]
    .map(([a, p]) => ({ lesson: "in-on-at", q: `___ ${p}`, opts: ["in", "on", "at"], a: ["in", "on", "at"].indexOf(a), why: `${a} ${p}` })),
  // інші прийменники місця
  { lesson: "prepositions-of-place", q: "The cat is ___ the box. (поруч)", opts: ["next to", "next", "near of"], a: 0, why: "next завжди з to" },
  { lesson: "prepositions-of-place", q: "I'm ___ Anna and Tom.", opts: ["between", "among"], a: 0, why: "між двома — between" },
  { lesson: "prepositions-of-place", q: "He is ___ his friends.", opts: ["between", "among"], a: 1, why: "серед багатьох — among" },
  { lesson: "prepositions-of-place", q: "The café is ___ the bank. (навпроти)", opts: ["opposite", "opposite of"], a: 0, why: "після opposite не треба of" },
  { lesson: "prepositions-of-place", q: "The car is ___ the house. (перед)", opts: ["in front of", "in front", "before"], a: 0, why: "in front of" },
  { lesson: "prepositions-of-place", q: "The lamp is ___ the table. (висить)", opts: ["on", "over"], a: 1, why: "on — торкається, over — висить над" },
  { lesson: "prepositions-of-place", q: "She lives ___ here. (далеко)", opts: ["far from", "far of"], a: 0, why: "далеко від — far from" },
  { lesson: "prepositions-of-place", q: "The cat is ___ the sofa. (позаду)", opts: ["behind", "in front of"], a: 0, why: "позаду — behind" },
  // past simple
  { lesson: "past-simple", q: "I ___ at home last night.", opts: ["was", "were"], a: 0, why: "I → was" },
  { lesson: "past-simple", q: "___ you late?", opts: ["Was", "Were"], a: 1, why: "you → were" },
  { lesson: "past-simple", q: "She ___ a lot for her exam.", opts: ["studied", "studyed"], a: 0, why: "приголосна + y → ied" },
  { lesson: "past-simple", q: "I didn't ___ the film.", opts: ["watch", "watched"], a: 0, why: "після didn't — без -ed" },
  { lesson: "past-simple", q: "___ you call Helen?", opts: ["Did", "Were"], a: 0, why: "з дієсловами — Did" },
  { lesson: "past-simple", q: "They ___ at the station early.", opts: ["arrived", "arriveed"], a: 0, why: "-e → d" },
  { lesson: "past-simple", q: "I ___ at home. (не була)", opts: ["wasn't", "didn't was"], a: 0, why: "з was не потрібне didn't" },
  { lesson: "past-simple", q: "We ___ the guitar yesterday.", opts: ["played", "plaied"], a: 0, why: "голосна + y → + ed" },
  // present simple
  { lesson: "present-simple", q: "She ___ in a bank.", opts: ["works", "work"], a: 0, why: "she + s" },
  { lesson: "present-simple", q: "He ___ TV every evening.", opts: ["watches", "watchs"], a: 0, why: "-ch → es" },
  { lesson: "present-simple", q: "Tom ___ like coffee.", opts: ["doesn't", "don't"], a: 0, why: "he → doesn't" },
  { lesson: "present-simple", q: "Does she ___ chocolate?", opts: ["like", "likes"], a: 0, why: "після does — без -s" },
  { lesson: "present-simple", q: "___ you play tennis?", opts: ["Do", "Does"], a: 0, why: "you → Do" },
  // present continuous
  { lesson: "present-continuous", q: "Look! It ___.", opts: ["is raining", "rains"], a: 0, why: "Look! — зараз" },
  { lesson: "present-continuous", q: "They ___ football now.", opts: ["are playing", "playing"], a: 0, why: "are + -ing" },
  { lesson: "present-continuous", q: "He is ___.", opts: ["swimming", "swiming"], a: 0, why: "подвоюємо m" },
  { lesson: "present-continuous", q: "___ you listening?", opts: ["Are", "Do"], a: 0, why: "питання з are" },
  { lesson: "present-continuous", q: "I ___ the answer.", opts: ["know", "am knowing"], a: 0, why: "know — стан" },
  { lesson: "present-continuous", q: "She ___ in an office. (зазвичай)", opts: ["works", "is working"], a: 0, why: "постійно — Present Simple" },
  // am / is / are
  { lesson: "to-be", q: "She ___ at home.", opts: ["is", "are", "am"], a: 0, why: "she → is" },
  { lesson: "to-be", q: "I ___ 30.", opts: ["am", "have"], a: 0, why: "вік — am" },
  { lesson: "to-be", q: "___ you happy?", opts: ["Are", "Do"], a: 0, why: "питання з are" },
  { lesson: "to-be", q: "I ___ ready.", opts: ["'m not", "amn't"], a: 0, why: "I'm not" },
  { lesson: "to-be", q: "My parents ___ from Lviv.", opts: ["are", "is"], a: 0, why: "parents → are" },
  // have got
  { lesson: "have-got", q: "She ___ got green eyes.", opts: ["has", "have"], a: 0, why: "she → has" },
  { lesson: "have-got", q: "___ you got a pen?", opts: ["Have", "Do"], a: 0, why: "питання з Have" },
  { lesson: "have-got", q: "Has he got a car? — Yes, he ___.", opts: ["has", "has got"], a: 0, why: "без got у відповіді" },
  { lesson: "have-got", q: "I ___ got a brother.", opts: ["haven't", "don't"], a: 0, why: "haven't got" },
];
