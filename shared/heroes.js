// Спільні герої IN / ON / AT та помічники для малювання (SVG).
// Уроки можуть підключати цей файл. Щоб експеримент не залежав від змін тут — скопіюй файл у папку уроку.
// Ілюстрації-сценки (inline SVG) в єдиному пастельному стилі.
// Візуальна мова: IN — підсвічений простір (.as/.al), ON — підсвічена поверхня (.sf), AT — пін-мітка (Pin).
const L = "#4a3d63";
const C = {
  sky: "#e3eeff", blue: "#a8cdff", blueD: "#58A6FF", pink: "#ffbcbc", pinkD: "#FF6B6B",
  pap: "#FFEDD5", peach: "#ffcfae", lav: "#ddd0f7", lavD: "#b79be6", skin: "#ffdcc6",
  hair: "#5a4a78", hair2: "#c9774f", wood: "#ecc39b", woodD: "#c99268", white: "#fffaf6",
  green: "#c4e8cd", greenD: "#8fcfa0", grey: "#e4dfee", greyD: "#b9b1cc", yellow: "#ffe08a",
};

const svg = (body, vb = "0 0 240 130") =>
  `<svg class="ill" viewBox="${vb}" preserveAspectRatio="xMidYMid meet" stroke="${L}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" fill="none" aria-hidden="true">${body}</svg>`;

// Голова з обличчям
function Head(x, y, o = {}) {
  const hair = o.hair || C.hair;
  return `<g transform="translate(${x} ${y})">
    <circle r="9.5" fill="${C.skin}"/>
    <path d="M-9.5 -1 a9.5 9.5 0 0 1 19 0 q-4 -5 -9.5 -4.5 q-5.5 .5 -9.5 4.5z" fill="${hair}"/>
    ${o.hat === "chef" ? `<path d="M-8 -6 q-7 -9 1 -12 q4 -7 11 -1 q8 0 3 13z" fill="#fff"/>` : ""}
    ${o.hat === "party" ? `<path d="M-5 -8 L1 -24 L6 -8z" fill="${C.yellow}"/><circle cx="1" cy="-25" r="2" fill="${C.pinkD}" stroke="none"/>` : ""}
    ${o.cap ? `<path d="M-9.5 -2 a9.5 9.5 0 0 1 19 0z" fill="${o.cap}"/><path d="M9 -2 h6"/>` : ""}
    <circle cx="-3.2" cy="1" r="1.1" fill="${L}" stroke="none"/><circle cx="3.2" cy="1" r="1.1" fill="${L}" stroke="none"/>
    <path d="M-2.6 4.4 q2.6 2.2 5.2 0" stroke-width="1.2"/>
    <circle cx="-5.5" cy="4" r="1.6" fill="${C.pink}" stroke="none" opacity=".8"/><circle cx="5.5" cy="4" r="1.6" fill="${C.pink}" stroke="none" opacity=".8"/>
  </g>`;
}

// Людина: ноги стоять на y
function P(x, y, shirt, o = {}) {
  const arm = {
    down: "M-8 -33 q-5 7 -5 14 M8 -33 q5 7 5 14",
    wave: "M-8 -33 q-5 7 -5 14 M8 -33 q7 -6 8 -16",
    up: "M-8 -33 q-7 -6 -9 -16 M8 -33 q7 -6 9 -16",
    hold: "M-8 -33 q-5 7 -5 14 M8 -33 q8 2 11 -4",
    phone: "M-8 -33 q-5 7 -5 14 M8 -33 q6 -2 4 -13",
  }[o.arms || "down"];
  return `<g transform="translate(${x} ${y}) scale(${o.s || 1})">
    ${o.noLegs ? "" : `<path d="M-4 -17 L-5 0 M4 -17 L5 0" stroke-width="3.6"/>`}
    <path d="${arm}" stroke-width="3.2"/>
    <rect x="-9" y="-38" width="18" height="24" rx="8" fill="${shirt}"/>
    ${o.stripes ? `<path d="M-9 -30 h18 M-9 -24 h18 M-9 -18 h18" stroke-width="1.2"/>` : ""}
    ${o.coat ? `<path d="M0 -38 v24"/><path d="M-5 -36 q0 9 5 10 q5 -1 5 -10" stroke="${C.blueD}" stroke-width="1.4"/>` : ""}
    ${o.extra || ""}
    ${Head(0, -48, o)}
  </g>`;
}

// Пін-мітка «у точці» (AT)
const Pin = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" stroke="none">
  <ellipse rx="11" ry="3.4" class="as"/>
  <path d="M0 -3 C-6 -12 -10 -17 -10 -23 a10 10 0 0 1 20 0 c0 6 -4 11 -10 20z" class="a"/>
  <circle cy="-23" r="3.8" fill="#fff"/></g>`;

const ground = (y = 116, fill = C.pap) => `<path d="M0 ${y} H240 V130 H0z" fill="${fill}" stroke="none" opacity=".7"/><path d="M0 ${y} H240" opacity=".35"/>`;
const tree = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 v-14" stroke-width="2.4"/><circle cy="-22" r="11" fill="${C.green}"/></g>`;
const cloud = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0 h30 a7 7 0 0 0 -4 -13 a10 10 0 0 0 -18 -2 a7 7 0 0 0 -8 15z" fill="#fff" stroke-opacity=".35"/>`;
const sun = (x, y) => `<circle cx="${x}" cy="${y}" r="10" fill="${C.yellow}" stroke-opacity=".4"/>`;
const txt = (x, y, t, size = 10, fill = L, anchor = "middle") =>
  `<text x="${x}" y="${y}" font-family="Nunito, system-ui, sans-serif" font-weight="900" font-size="${size}" fill="${fill}" stroke="none" text-anchor="${anchor}">${t}</text>`;
const wheel = (x, y, r = 8) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${L}"/><circle cx="${x}" cy="${y}" r="${r * .4}" fill="${C.grey}" stroke="none"/>`;


// ===== Герой-слово: сам прийменник з очима, руками й ногами =====
// x, y — точка, де стоять ноги (або низ тіла, якщо legs:false)
function B(x, y, w, o = {}) {
  const s = o.s || 1;
  const arms = {
    down: "M-18 -26 q-6 6 -6 14 M18 -26 q6 6 6 14",
    wave: "M-18 -26 q-6 6 -6 14 M18 -28 q9 -6 9 -18",
    up: "M-18 -28 q-9 -6 -9 -18 M18 -28 q9 -6 9 -18",
    hold: "M-18 -26 q-6 6 -6 14 M18 -26 q10 0 15 -8",
    knock: "M-18 -26 q-6 6 -6 14 M18 -28 q10 -2 16 -8",
    phone: "M-18 -26 q-6 6 -6 14 M18 -26 q8 -2 8 -14",
    ride: "M-18 -26 q-6 6 -6 14 M18 -26 q12 4 22 12",
    none: "",
  }[o.arms || "down"];
  let body, eyes = [-7, -34], mouth = "M-3 -28.5 q3 2.4 6 0", ty = -15.5, extraTop = "";
  if (o.shape === "apple") {
    body = `<path d="M0 -38 c-9 -6 -22 -2 -21 12 c1 12 10 18 15 16 c3 -1 4 -1.5 6 -1.5 c2 0 3 .5 6 1.5 c5 2 14 -4 15 -16 c1 -14 -12 -18 -21 -12z" class="wd apple"/>`;
    extraTop = `<path d="M0 -38 q0 -7 4 -10" stroke-width="2"/><path d="M3 -45 q9 -6 14 1 q-9 5 -14 -1z" fill="${C.greenD}"/>`;
    eyes = [-7, -29]; mouth = "M-3 -23.5 q3 2.4 6 0"; ty = -12.5;
  } else if (o.shape === "fish") {
    body = `<path d="M-26 -22 q22 -24 46 0 q-24 24 -46 0z" class="wd"/><path d="M18 -22 l12 -10 v20z" class="wd"/>`;
    eyes = [-17, -27]; mouth = ""; ty = -17.5;
  } else {
    body = `<rect x="-19" y="-44" width="38" height="32" rx="14" class="wd"/>`;
  }
  const hat = {
    chef: `<path d="M-12 -42 q-9 -11 1 -15 q5 -10 14 -2 q11 -1 4 17z" fill="#fff"/>`,
    party: `<path d="M-6 -43 L2 -64 L9 -43z" fill="${C.yellow}"/><circle cx="2" cy="-65" r="2.6" fill="${C.pinkD}" stroke="none"/>`,
    cap: `<path d="M-16 -41 q0 -11 16 -11 q16 0 16 11z" fill="${o.capColor || C.blueD}"/><path d="M14 -41 h9"/>`,
    beanie: `<path d="M-16 -41 q0 -15 16 -15 q16 0 16 15z" fill="${C.peach}"/><circle cy="-57" r="3.4" fill="${C.pink}"/>`,
    hairband: `<path d="M-15 -40 q15 -10 30 0" stroke="${C.yellow}" stroke-width="3"/>`,
  }[o.hat] || "";
  const eye = (cx) => o.closed
    ? `<path d="M${cx - 2.6} ${eyes[1]} q2.6 2 5.2 0" stroke="#fff" stroke-width="1.6"/>`
    : `<circle cx="${cx}" cy="${eyes[1]}" r="3.4" fill="#fff" stroke="none"/><circle cx="${cx + .6}" cy="${eyes[1] + .4}" r="1.7" fill="${L}" stroke="none"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})"><g class="bd">
    ${o.legs === false ? "" : `<path d="M-7 -12 v11 M7 -12 v11" stroke-width="3.4"/><path d="M-11 -.5 h5 M6 -.5 h5" stroke-width="3.4"/>`}
    ${arms ? `<path d="${arms}" stroke-width="3.2"/>` : ""}
    ${body}${extraTop}
    ${o.stripes ? `<path d="M-19 -36 h38 M-19 -28 h38 M-19 -20 h38" stroke="#fff" stroke-width="2.4" opacity=".7"/>` : ""}
    ${o.scarf ? `<path d="M-17 -15 h34" stroke="${C.yellow}" stroke-width="4"/><path d="M8 -15 l4 10" stroke="${C.yellow}" stroke-width="4"/>` : ""}
    ${o.shape === "fish" ? eye(eyes[0]) : eye(eyes[0]) + eye(-eyes[0])}
    ${mouth && !o.oh ? `<path d="${mouth}" stroke="#fff" stroke-width="1.6"/>` : ""}
    ${o.oh ? `<ellipse cx="0" cy="-27" rx="2.6" ry="3" fill="${L}" stroke="#fff" stroke-width="1"/>` : ""}
    <text class="wd-t" x="${o.shape === "fish" ? 2 : 0}" y="${ty}" font-family="Nunito, system-ui, sans-serif" font-weight="900" font-size="${o.fs || (String(w).length > 5 ? 9.5 : String(w).length > 4 ? 11 : 12.5)}" fill="#fff" stroke="none" text-anchor="middle">${w}</text>
    <text class="wd-q" x="${o.shape === "fish" ? 2 : 0}" y="${ty}" font-family="Nunito, system-ui, sans-serif" font-weight="900" font-size="12.5" stroke="none" text-anchor="middle">?</text>
    ${hat}${o.extra || ""}
  </g></g>`;
}
// пляма-точка під ногами (AT)
const Spot = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="22" ry="5" class="as al" stroke-width="1.6"/>`;


// ===== Характери героїв: аксесуари, які передають «роль» слова =====
// Використання: B(x, y, "was", { arms: "hold", closed: true, extra: ACC.clock })
const ACC = {
  // was / were — «вчорашній»: тримає годинник
  clock: `<circle cx="-27" cy="-9" r="8" fill="#fff"/><path d="M-27 -14 v5 l4 2" stroke-width="1.6"/><path d="M-31 -18 l-3 -3 M-23 -18 l3 -3" stroke-width="1.4"/>`,
  // will — дивиться в майбутнє через бінокль
  binoculars: `<rect x="-14" y="-40" width="11" height="12" rx="4" fill="${L}"/><rect x="3" y="-40" width="11" height="12" rx="4" fill="${L}"/><path d="M-3 -34 h6" stroke-width="3"/><circle cx="-8.5" cy="-34" r="2.6" fill="#bfe3ff" stroke="none"/><circle cx="8.5" cy="-34" r="2.6" fill="#bfe3ff" stroke="none"/>`,
  // мішечок з довільним закінченням: ACC.bag("-s")
  bag: (t) => `<path d="M30 -38 q-8 2 -8 12 q0 10 12 10 q12 0 12 -10 q0 -10 -8 -12z" fill="#ffd9b8"/><path d="M30 -38 l2 -4 l4 0 l2 4" stroke-width="1.6"/><text x="34" y="-22" font-family="Nunito, system-ui, sans-serif" font-weight="900" font-size="8.5" fill="#c2410c" stroke="none" text-anchor="middle">${t}</text>`,
  // didn't / did — забрав «-ed» собі в мішечок
  sack: `<path d="M30 -38 q-8 2 -8 12 q0 10 12 10 q12 0 12 -10 q0 -10 -8 -12z" fill="#ffd9b8"/><path d="M30 -38 l2 -4 l4 0 l2 4" stroke-width="1.6"/><text x="34" y="-22" font-family="Nunito, system-ui, sans-serif" font-weight="900" font-size="8.5" fill="#c2410c" stroke="none" text-anchor="middle">-ed</text>`,
  // am / is — «зараз»: маленька позначка now
  now: `<rect x="-14" y="-60" width="28" height="11" rx="5.5" fill="#fff"/><text x="0" y="-51.6" font-family="Nunito, system-ui, sans-serif" font-weight="900" font-size="8" fill="${L}" stroke="none" text-anchor="middle">now</text>`,
};
