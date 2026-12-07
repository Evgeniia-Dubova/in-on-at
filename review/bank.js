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
];
