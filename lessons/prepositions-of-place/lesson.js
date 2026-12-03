// Урок «Under · behind · between»: жива сцена + картки слів + помилки + шпаргалка.
// Малюнки власні: герой із shared/heroes.js, коробка на підставці, вазон.
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const bold = (p) => { const i = p.indexOf(" the "); return i > 0 ? `<b>${esc(p.slice(0, i))}</b>${esc(p.slice(i))}` : `<b>${esc(p)}</b>`; };

  // ---------- місця в сцені (координати ніг героя) ----------
  const SPOTS = {
    above:   { x: 350, y: 96,  s: .8,  layer: "front",  arms: "up",   float: true, g: [{ p: ["above the box", "over the box"], ua: "над коробкою — вище, не торкається" }] },
    on:      { x: 350, y: 164, s: .85, layer: "front",  arms: "wave", top: true,   g: [{ p: ["on the box"], ua: "на коробці — стоїть на ній" }] },
    inside:  { x: 350, y: 246, s: .7,  layer: "inside", arms: "wave", g: [{ p: ["inside the box", "in the box"], ua: "всередині коробки" }] },
    under:   { x: 350, y: 300, s: .8,  layer: "under",  arms: "down", g: [{ p: ["under the box", "below the box"], ua: "під коробкою" }] },
    behind:  { x: 404, y: 247, s: .75, layer: "behind", arms: "wave", g: [{ p: ["behind the box"], ua: "за коробкою — вона трохи його ховає" }] },
    front:   { x: 350, y: 332, s: 1.0, layer: "front",  arms: "wave", g: [{ p: ["in front of the box"], ua: "перед коробкою — ближче до нас" }] },
    nextL:   { x: 270, y: 300, s: .9,  layer: "front",  arms: "wave", g: [{ p: ["next to the box", "beside the box", "by the box"], ua: "поруч з коробкою, впритул" }, { p: ["to the left of the box"], ua: "ліворуч від коробки" }] },
    between: { x: 200, y: 300, s: .9,  layer: "front",  arms: "up",   g: [{ p: ["between the plant and the box"], ua: "між вазоном і коробкою" }] },
    nearR:   { x: 478, y: 300, s: .9,  layer: "front",  arms: "wave", g: [{ p: ["near the box"], ua: "неподалік від коробки, але не впритул" }, { p: ["to the right of the box"], ua: "праворуч від коробки" }] },
    far:     { x: 600, y: 270, s: .62, layer: "front",  arms: "wave", g: [{ p: ["far from the box"], ua: "далеко від коробки" }] },
  };

  const hero = (x, y, s, arms, color = "var(--hero)", extra = "") =>
    `<g class="${color === "#W1#" ? "hw0" : color === "#W2#" ? "hw1" : ""}" style="--c:${color}" transform="translate(${x} ${y}) scale(${s})">${B(0, 0, "", { arms, extra })}</g>`;

  // частини сцени (щоб героя можна було класти «за», «всередину», «під»)
  const PART = {
    room: `<rect x="0" y="0" width="640" height="230" fill="#fbf6ff" stroke="none"/>
      <rect x="0" y="230" width="640" height="110" fill="${C.pap}" stroke="none"/><path d="M0 230 H640" opacity=".25"/>
      <rect x="480" y="40" width="70" height="80" rx="4" fill="${C.sky}"/><path d="M515 40 v80 M480 80 h70" opacity=".5"/>`,
    plant: `<path d="M92 300 L96 262 H126 L130 300z" fill="${C.peach}"/>
      <path d="M111 262 q-24 -26 -6 -52 M111 262 q4 -40 22 -54 M111 262 q-30 -8 -38 -30" stroke="${C.greenD}" stroke-width="2.6"/>
      <ellipse cx="104" cy="210" rx="9" ry="15" fill="${C.green}"/><ellipse cx="134" cy="206" rx="9" ry="15" fill="${C.green}" transform="rotate(25 134 206)"/><ellipse cx="74" cy="230" rx="8" ry="14" fill="${C.green}" transform="rotate(-50 74 230)"/>`,
    legs: `<path d="M322 250 V292 M378 250 V292" stroke="${C.wood}" stroke-width="4"/><path d="M310 250 V300 M390 250 V300" stroke="${C.woodD}" stroke-width="5"/>`,
    boxBack: `<rect x="300" y="170" width="100" height="80" fill="#fffaf3" stroke="none"/><path d="M300 236 h100" opacity=".15"/>`,
    boxFront: `<rect x="300" y="170" width="100" height="80" rx="3" fill="rgba(200,225,255,.22)"/>
      <path d="M312 184 l16 -9 M314 196 l26 -15" stroke="#fff" stroke-width="2.4" opacity=".85"/>
      <rect x="295" y="163" width="110" height="9" rx="3" fill="${C.wood}"/><path class="top-hl" d="M297 163 h106"/>
      <rect x="295" y="248" width="110" height="6" rx="2" fill="${C.wood}"/>`,
  };

  // повна статична сцена з героєм(ями) — для карток
  function staticScene(heroes, vb) {
    const at = (layer) => heroes.filter((h) => SPOTS[h.k].layer === layer).map((h) => { const s = SPOTS[h.k]; return hero(s.x, s.y, s.s, s.arms, h.c); }).join("");
    return `<svg class="ill" viewBox="${vb}" stroke="${L}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" fill="none" aria-hidden="true">
      ${PART.room}${PART.plant}${at("behind")}${PART.legs}${at("under")}${PART.boxBack}${at("inside")}${PART.boxFront}${at("front")}</svg>`;
  }

  // ---------- ЖИВА СЦЕНА ----------
  const svg = document.getElementById("exSvg");
  svg.setAttribute("stroke", L); svg.setAttribute("stroke-width", "1.6"); svg.setAttribute("stroke-linejoin", "round"); svg.setAttribute("stroke-linecap", "round"); svg.setAttribute("fill", "none");
  svg.innerHTML = `${PART.room}${PART.plant}<g id="lBehind"></g>${PART.legs}<g id="lUnder"></g>${PART.boxBack}<g id="lInside"></g>${PART.boxFront}<g id="lFront"></g>
    <g id="pads">${Object.entries(SPOTS).map(([k, s]) => `<ellipse class="pad" data-k="${k}" cx="${s.x}" cy="${s.y}" rx="20" ry="6"><title>${esc(s.g[0].p[0])}</title></ellipse>`).join("")}</g>`;
  const LAYER = { behind: "lBehind", under: "lUnder", inside: "lInside", front: "lFront" };
  const heroEl = document.createElementNS(NS, "g");
  heroEl.setAttribute("class", "hero");
  heroEl.style.setProperty("--c", "var(--hero)");
  const out = document.getElementById("exOut");
  let cur = "nextL", mode = "explore", task = null;

  function drawHero(k, animate = true) {
    const s = SPOTS[k];
    heroEl.innerHTML = B(0, 0, "", { arms: s.arms });
    heroEl.classList.toggle("float", !!s.float);
    if (!animate) heroEl.style.transition = "none";
    document.getElementById(LAYER[s.layer]).appendChild(heroEl);
    heroEl.style.transform = `translate(${s.x}px, ${s.y}px) scale(${s.s})`;
    if (!animate) { void heroEl.getBBox(); heroEl.style.transition = ""; }
    svg.classList.toggle("on-top", !!s.top);
    svg.querySelectorAll(".pad").forEach((p) => p.classList.toggle("cur", p.dataset.k === k));
  }

  function describe(k) {
    const s = SPOTS[k];
    const groups = s.g.map((g) => `<div class="phrases">${g.p.map((p) => `<span class="ph">${bold(p)}</span>`).join('<span class="eq">=</span>')}</div><div class="ua">${esc(g.ua)}</div>`).join("");
    return `${groups}<div class="say">«I'm ${esc(s.g[0].p[0])}.» — Я ${esc(s.g[0].ua.split(" — ")[0])}.</div>`;
  }

  function place(k) {
    cur = k;
    drawHero(k);
    if (mode === "explore") { out.innerHTML = describe(k); return; }
    if (!task || task.done) return;
    const t = task.list[task.i];
    const ok = SPOTS[k].g.some((g) => g.p.includes(t.p));
    if (ok) {
      if (!task.miss) task.score++;
      out.innerHTML = `<div class="fb good">Так! <b>${esc(t.p)}</b> — ${esc(t.ua)}</div>`;
      task.i++; task.miss = false;
      setTimeout(nextTask, 1100);
    } else {
      task.miss = true;
      const g = SPOTS[k].g[0];
      out.innerHTML = `<div class="fb bad">Це <b>${esc(g.p[0])}</b> — ${esc(g.ua)}.<small>А тобі треба <b>${esc(t.p)}</b> — ${esc(t.ua)}.</small></div>`;
    }
  }

  // завдання
  const TARGETS = [];
  Object.entries(SPOTS).forEach(([k, s]) => s.g.forEach((g) => g.p.forEach((p) => { if (!TARGETS.some((t) => t.p === p)) TARGETS.push({ p, ua: g.ua.split(" — ")[0] }); })));
  const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const taskBox = document.getElementById("exTask"), tip = document.getElementById("exTip");

  function startTasks() {
    task = { list: shuffle(TARGETS.slice()).slice(0, 8), i: 0, score: 0, miss: false, done: false };
    nextTask();
  }
  function nextTask() {
    if (mode !== "task") return;
    if (task.i >= task.list.length) {
      task.done = true;
      taskBox.innerHTML = `<div class="t">Готово!</div><span class="prog">з першої спроби: ${task.score} з ${task.list.length}</span>`;
      out.innerHTML = `<button type="button" class="go" id="again">Ще раз</button>`;
      document.getElementById("again").addEventListener("click", startTasks);
      return;
    }
    const t = task.list[task.i];
    taskBox.innerHTML = `<div class="t">Постав героя: ${bold(t.p)}<small>${esc(t.ua)}</small></div><span class="prog">${task.i + 1} / ${task.list.length}</span>`;
    out.innerHTML = "";
  }

  document.querySelectorAll(".modes button").forEach((b) => b.addEventListener("click", () => {
    mode = b.dataset.m;
    document.querySelectorAll(".modes button").forEach((x) => x.setAttribute("aria-pressed", x === b));
    taskBox.hidden = mode !== "task";
    tip.textContent = mode === "task" ? "Прочитай фразу і постав героя в потрібне місце." : "Перетягни героя або торкнись будь-якого кружечка. Сцена підпише, де він стоїть.";
    if (mode === "task") startTasks(); else out.innerHTML = describe(cur);
  }));

  // перетягування
  function pt(e) { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); }
  function nearest(p) {
    let best = null, d = 75;
    Object.entries(SPOTS).forEach(([k, s]) => { const dd = Math.hypot(s.x - p.x, (s.y - p.y) * 1.2); if (dd < d) { d = dd; best = k; } });
    return best;
  }
  let drag = null;
  svg.addEventListener("pointerdown", (e) => {
    const pad = e.target.closest(".pad");
    if (pad) { place(pad.dataset.k); return; }
    if (!e.target.closest(".hero")) return;
    e.preventDefault();
    svg.setPointerCapture(e.pointerId);
    drag = { s: SPOTS[cur].s };
    heroEl.classList.add("dragging");
    document.getElementById("lFront").appendChild(heroEl);
  });
  svg.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const p = pt(e);
    heroEl.style.transform = `translate(${p.x}px, ${p.y + 20}px) scale(${drag.s})`;
    const k = nearest({ x: p.x, y: p.y + 20 });
    svg.querySelectorAll(".pad").forEach((x) => x.classList.toggle("hov", x.dataset.k === k));
  });
  function endDrag(e) {
    if (!drag) return;
    drag = null;
    heroEl.classList.remove("dragging");
    svg.querySelectorAll(".pad.hov").forEach((x) => x.classList.remove("hov"));
    const p = pt(e);
    const k = nearest({ x: p.x, y: p.y + 20 });
    if (k) place(k); else drawHero(cur);
  }
  svg.addEventListener("pointerup", endDrag);
  svg.addEventListener("pointercancel", endDrag);

  drawHero(cur, false);
  out.innerHTML = describe(cur);

  // ---------- КАРТКИ СЛІВ ----------
  const W1 = "#W1#", W2 = "#W2#"; // замінюються кольорами конкретної картки
  const custom = {
    pair: () => `<svg class="ill" viewBox="0 0 640 230" stroke="${L}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" fill="none" aria-hidden="true">
      <rect width="640" height="230" fill="#fbf6ff" stroke="none"/><rect y="200" width="640" height="30" fill="${C.pap}" stroke="none"/>
      ${P(70, 200, C.peach, { s: 1.05 })}${hero(145, 200, 1.05, "up", W1)}${P(220, 200, C.blue, { s: 1.05, hair: C.hair2 })}
      ${txt(145, 46, "between", 36, "#W1#")}${txt(145, 80, "між двома", 24, "#6a5c78")}
      <path d="M318 30 V200" stroke-dasharray="4 6" opacity=".3"/>
      ${P(380, 200, C.lav, { s: .95 })}${P(430, 188, C.yellow, { s: .9, hair: C.hair2 })}${hero(486, 200, 1.0, "wave", W2)}${P(540, 188, C.pink, { s: .9 })}${P(592, 200, C.green, { s: .95, hair: C.hair2 })}${P(452, 214, C.blue, { s: .8 })}
      ${txt(486, 46, "among", 36, "#W2#")}${txt(486, 80, "серед багатьох", 24, "#6a5c78")}</svg>`,
    left: () => `<svg class="ill" viewBox="0 0 640 240" stroke="${L}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" fill="none" aria-hidden="true">
      <rect width="640" height="240" fill="#fbf6ff" stroke="none"/><rect y="200" width="640" height="40" fill="${C.pap}" stroke="none"/>
      <path d="M70 200 V70" stroke-width="3"/><rect x="18" y="64" width="134" height="36" rx="8" fill="#fff"/>${txt(84, 88, "← on the left", 17, "#W1#")}
      <rect x="380" y="120" width="100" height="80" rx="3" fill="${C.wood}"/><path d="M380 140 h100" opacity=".25"/>
      ${hero(320, 200, 1.0, "wave", W2)}
      <path d="M352 120 h22" stroke="#W2#" stroke-width="2.4"/><path d="M352 120 l7 -5 M352 120 l7 5" stroke="#W2#" stroke-width="2.4"/>
      ${txt(430, 108, "the box", 22)}${txt(330, 34, "to the left of the box", 26, "#W2#")}</svg>`,
    opposite: () => `<svg class="ill" viewBox="0 0 640 240" stroke="${L}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" fill="none" aria-hidden="true">
      <rect width="640" height="240" fill="#eaf3ff" stroke="none"/>
      <rect x="0" y="150" width="640" height="90" fill="#d6d9e6" stroke="none"/><path d="M20 196 h40 M100 196 h40 M180 196 h40 M260 196 h40 M340 196 h40 M420 196 h40 M500 196 h40 M580 196 h40" stroke="#fff" stroke-width="3"/>
      <rect x="20" y="60" width="130" height="90" fill="${C.peach}"/><path d="M14 60 h142 l-8 -16 h-126z" fill="${C.pink}"/>${txt(85, 92, "BANK", 22)}<rect x="70" y="104" width="30" height="46" fill="${C.sky}"/>
      <rect x="490" y="60" width="130" height="90" fill="${C.lav}"/><path d="M484 60 h142 l-8 -16 h-126z" fill="${C.green}"/>${txt(555, 92, "CAFÉ", 22)}<rect x="540" y="104" width="30" height="46" fill="${C.sky}"/>
      ${hero(555, 236, .95, "wave", W1)}
      <path d="M150 120 C 260 80 380 80 490 120" stroke="#W1#" stroke-width="2.4" stroke-dasharray="6 6"/>
      ${txt(320, 40, "opposite", 32, "#W1#")}</svg>`,
    middle: () => `<svg class="ill" viewBox="0 0 640 240" stroke="${L}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" fill="none" aria-hidden="true">
      <rect width="640" height="240" fill="#fbf6ff" stroke="none"/><rect y="110" width="640" height="130" fill="${C.pap}" stroke="none"/>
      <ellipse cx="320" cy="180" rx="230" ry="48" fill="${C.lav}"/><ellipse cx="320" cy="180" rx="200" ry="38" stroke-dasharray="6 6" opacity=".4"/>
      ${[[120, 172], [520, 172], [210, 210], [430, 210], [210, 150], [430, 150]].map(([x, y]) => `<path d="M${x - 10} ${y} l3 -18 h14 l3 18z" fill="${C.peach}"/><circle cx="${x}" cy="${y - 26}" r="9" fill="${C.green}"/>`).join("")}
      ${hero(320, 192, 1.05, "up", W1)}
      ${txt(320, 50, "in the middle of the room", 30, "#W1#")}</svg>`,
  };

  const CARDS = [
    { words: [["under", W1], ["below", W2]], ua: "під", pic: staticScene([{ k: "under", c: W1 }], "250 140 200 175"),
      diff: "<b>under</b> — прямо під чимось, ніби воно тебе накриває. <b>below</b> — просто нижче за рівнем, не обов'язково прямо під.",
      ex: [["The cat is [under] the table.", "Кіт під столом."], ["It's five degrees [below] zero.", "П'ять градусів нижче нуля."]] },
    { words: [["above", W2], ["over", W1]], ua: "над", pic: staticScene([{ k: "above", c: W1 }], "250 40 200 175"),
      diff: "<b>over</b> — прямо над, ніби накриває зверху. <b>above</b> — вище за рівнем. Часто обидва підходять.",
      ex: [["The lamp is [over] the table.", "Лампа над столом."], ["The plane is [above] the clouds.", "Літак над хмарами."]] },
    { words: [["on", W1]], ua: "на", pic: staticScene([{ k: "on", c: W1 }], "250 90 200 175"),
      diff: "Торкається поверхні. Різниця з <b>above</b>: <b>on</b> стоїть на коробці, <b>above</b> висить над нею.",
      ex: [["The cup is [on] the box.", "Чашка на коробці."]] },
    { words: [["inside", W1], ["outside", W2]], ua: "всередині / ззовні", pic: staticScene([{ k: "inside", c: W1 }, { k: "nearR", c: W2 }], "250 130 270 190"),
      diff: "<b>inside</b> — те саме, що <b>in</b>, але наголошує: саме всередині. <b>outside</b> — ззовні, не всередині.",
      ex: [["The toy is [inside] the box.", "Іграшка всередині коробки."], ["The dog is [outside].", "Пес надворі."]] },
    { words: [["in front of", W1], ["behind", W2]], ua: "перед / позаду", pic: staticScene([{ k: "front", c: W1 }, { k: "behind", c: W2 }], "250 140 210 200"),
      diff: "<b>in front of</b> — перед предметом, ближче до тебе. <b>behind</b> — позаду: предмет його трохи ховає.",
      ex: [["The car is [in front of] the house.", "Машина перед будинком."], ["The cat is [behind] the sofa.", "Кіт за диваном."]] },
    { words: [["next to", W1], ["beside", W1], ["by", W1]], eq: true, ua: "поруч, біля", pic: staticScene([{ k: "nextL", c: W1 }], "200 130 220 185"),
      diff: "Три слова з <b>одним значенням</b>: впритул поруч. Найчастіше кажуть <b>next to</b>.",
      ex: [["Sit [next to] me.", "Сідай поруч зі мною."], ["Our house is [by] the sea.", "Наш дім біля моря."]] },
    { words: [["near", W1], ["far from", W2]], ua: "неподалік / далеко від", pic: staticScene([{ k: "nearR", c: W1 }, { k: "far", c: W2 }], "280 130 360 185"),
      diff: "<b>near</b> — близько, але не впритул. <b>far from</b> — далеко від чогось. Без предмета: <b>far away</b> (далеко).",
      ex: [["The shop is [near] my house.", "Магазин неподалік від мого дому."], ["She lives [far from] here.", "Вона живе далеко звідси."]] },
    { words: [["between", W1], ["among", W2]], ua: "між / серед", pic: custom.pair(),
      diff: "<b>between</b> — між <u>двома</u> предметами чи людьми. <b>among</b> — серед <u>багатьох</u>.",
      ex: [["I'm [between] Anna and Tom.", "Я між Анною і Томом."], ["He is [among] his friends.", "Він серед своїх друзів."]] },
    { words: [["on the left", W1], ["to the left of", W2]], ua: "ліворуч / ліворуч від", pic: custom.left(),
      diff: "<b>on the left</b> — просто з лівого боку. <b>to the left of …</b> — ліворуч від конкретного предмета. Так само <b>on the right</b> і <b>to the right of</b>.",
      ex: [["The bank is [on the left].", "Банк ліворуч."], ["The cat is [to the left of] the box.", "Кіт ліворуч від коробки."]] },
    { words: [["opposite", W1]], ua: "навпроти", pic: custom.opposite(),
      diff: "Обличчям одне до одного, часто через вулицю чи стіл. Після <b>opposite</b> не треба <b>of</b>.",
      ex: [["The café is [opposite] the bank.", "Кафе навпроти банку."]] },
    { words: [["in the middle of", W1]], ua: "посередині", pic: custom.middle(),
      diff: "У самому центрі чогось: кімнати, площі, кола.",
      ex: [["The table is [in the middle of] the room.", "Стіл посередині кімнати."]] },
  ];
  // кольори карток: [колір першого слова, колір другого]
  const PAL = [["#ff7a59", "#4f8ff0"], ["#8b5cf6", "#f59e0b"], ["#12b3a6", "#ff6b6b"], ["#e0559b", "#3b9be0"], ["#f59e0b", "#7c6cf0"],
    ["#3b9be0", "#ff7a59"], ["#22b07d", "#e0559b"], ["#ff6b6b", "#12b3a6"], ["#7c6cf0", "#22b07d"], ["#f97316", "#4f8ff0"], ["#e0559b", "#f59e0b"]];
  const sent = (s, words) => esc(s).replace(/\[(.+?)\]/g, (_, w) => {
    const i = words.findIndex(([x]) => w.toLowerCase().startsWith(x.toLowerCase()));
    const col = words[Math.max(i, 0)][1];
    return `<span class="prep" tabindex="0" style="--c:${col}">${w}</span>`;
  });
  const exW = (en, words) => { const m = en.match(/\[(.+?)\]/); const i = m ? words.findIndex(([x]) => m[1].toLowerCase().startsWith(x.toLowerCase())) : 0; return words[Math.max(i, 0)][1] === W2 ? 1 : 0; };
  document.getElementById("cards").innerHTML = CARDS.map((c, i) => {
    const [c1, c2] = PAL[i % PAL.length];
    const html = `
    <article class="card glass">
      <div class="pic">${c.pic}</div>
      <div class="words">${c.words.map(([w, col]) => `<span class="word" style="--c:${col}">${esc(w)}</span>`).join(c.eq ? '<span class="eq">=</span>' : '<span class="eq">/</span>')}<span class="word-ua">— ${esc(c.ua)}</span></div>
      <p class="diff">${c.diff}</p>
      <ul class="exs">${c.ex.map(([en, ua]) => `<li data-w="${exW(en, c.words)}"><span class="en">${sent(en, c.words)}</span><span class="tr">${esc(ua)}</span></li>`).join("")}</ul>
    </article>`;
    return html.replaceAll(W1, c1).replaceAll(W2, c2);
  }).join("");

  // герой підстрибує, коли торкаєшся прикладу
  function hop(li) {
    const g = li.closest(".card")?.querySelector(`.pic .hw${li.dataset.w}`) || li.closest(".card")?.querySelector(".pic .hw0");
    if (!g) return;
    g.classList.remove("hop"); void g.getBBox(); g.classList.add("hop");
  }
  document.getElementById("cards").addEventListener("pointerover", (e) => { const li = e.target.closest(".exs li"); if (li && !li.contains(e.relatedTarget)) hop(li); });
  document.getElementById("cards").addEventListener("click", (e) => { const li = e.target.closest(".exs li"); if (li) hop(li); });

  // ---------- колір героя (експеримент) ----------
  const SW = [["#12b3a6", "Бірюзовий"], ["#2fa37a", "Зелений"], ["#ff7a59", "Корал"], ["#f5a524", "Сонячний"], ["#e0559b", "Ягідний"], ["#3b9be0", "Небесний"], ["#8b6cf0", "Лавандовий"]];
  const swBox = document.getElementById("swatches");
  const setHero = (c) => {
    document.documentElement.style.setProperty("--hero", c);
    swBox.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.c === c));
    try { localStorage.setItem("pp-hero", c); } catch {}
  };
  swBox.insertAdjacentHTML("beforeend", SW.map(([c, n]) => `<button type="button" data-c="${c}" title="${n}" aria-label="${n}" style="--c:${c}"></button>`).join(""));
  swBox.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) setHero(b.dataset.c); });
  let saved = null; try { saved = localStorage.getItem("pp-hero"); } catch {}
  setHero(SW.some(([c]) => c === saved) ? saved : SW[0][0]);

  // ---------- ПОМИЛКИ ----------
  const MIST = [
    ["The cat is next <s>the</s> box.", "The cat is <b>next to</b> the box.", "next завжди з to"],
    ["I'm in front <s>the</s> house.", "I'm <b>in front of</b> the house.", "in front завжди з of"],
    ["The café is opposite <s>of</s> the bank.", "The café is <b>opposite</b> the bank.", "після opposite не треба of"],
    ["She lives far <s>of</s> here.", "She lives <b>far from</b> here.", "далеко від — far from"],
    ["I'm between my three friends.", "I'm <b>among</b> my friends.", "between — лише між двома"],
    ["The lamp is on the table (а вона висить).", "The lamp is <b>over</b> the table.", "on — торкається, over — висить над"],
  ];
  document.getElementById("mist").innerHTML = MIST.map(([no, yes, why]) =>
    `<div class="m"><span class="no">✗ ${no}</span><span class="yes">✓ ${yes}</span><span class="why">${why}</span></div>`).join("");

  // ---------- ШПАРГАЛКА ----------
  const CHEAT = [["on", "на (торкається)"], ["above / over", "над"], ["under / below", "під"], ["inside / in", "всередині"], ["outside", "ззовні, надворі"],
    ["in front of", "перед"], ["behind", "позаду, за"], ["next to = beside = by", "поруч, впритул"], ["near", "неподалік"], ["far from", "далеко від"],
    ["between", "між (двома)"], ["among", "серед (багатьох)"], ["on the left / right", "ліворуч / праворуч"], ["to the left / right of", "ліворуч / праворуч від"],
    ["opposite", "навпроти"], ["in the middle of", "посередині"]];
  document.getElementById("cheat").innerHTML = CHEAT.map(([en, ua]) => `<div class="ch"><b>${esc(en)}</b><span>${esc(ua)}</span></div>`).join("");

  // ---------- Перевір себе ----------
  const qm = document.getElementById("quizMode");
  qm.addEventListener("change", () => {
    document.body.classList.toggle("quiz", qm.checked);
    document.querySelectorAll(".prep.shown").forEach((p) => p.classList.remove("shown"));
  });
  const reveal = (t) => { if (document.body.classList.contains("quiz") && t.classList?.contains("prep")) t.classList.add("shown"); };
  document.addEventListener("click", (e) => reveal(e.target));
  document.addEventListener("keydown", (e) => { if (e.key === "Enter") reveal(e.target); });
})();
