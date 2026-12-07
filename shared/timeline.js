// Спільна шкала часу для всіх уроків про часи.
// TENSES — усі часи з їхнім «знаком» і кольором на шкалі. Колір часу однаковий на всьому сайті:
// Past Simple — помаранчевий, Present Simple — зелений, Present Continuous — фіолетовий,
// Past Continuous — рожевий, Present Perfect — бірюзовий, Future — жовтий.
// contrast — протилежний колір: у кожному уроці він позначає форму для you / we / they
// (were, are, play, do), а колір часу — форму для he / she / it (was, is, plays, does). slug — урок, якщо він уже є.
// TL(kind, opts) — повертає SVG шкали з потрібним знаком.
window.TENSES = [
  { key: "present-simple",     name: "Present Simple",     ua: "завжди, зазвичай",                  kind: "repeat",    color: "#20a873", contrast: "#e0457b", slug: "present-simple" },
  { key: "present-continuous", name: "Present Continuous", ua: "саме зараз, у процесі",             kind: "waveNow",   color: "#8b5cf6", contrast: "#d99a00", slug: "present-continuous" },
  { key: "past-simple",        name: "Past Simple",        ua: "сталося й закінчилось",             kind: "point",     color: "#f2762e", contrast: "#4f6bed", slug: "past-simple" },
  { key: "past-continuous",    name: "Past Continuous",    ua: "тривало в минулому, коли…",         kind: "interrupt", color: "#e0559b" },
  { key: "present-perfect",    name: "Present Perfect",    ua: "було раніше, а результат зараз",    kind: "arrowNow",  color: "#0ea5b7" },
  { key: "future",             name: "Future (will)",      ua: "буде потім",                        kind: "future",    color: "#f5a524" },
];

function TL(kind, o = {}) {
  const W = o.w || 360, H = o.h || 92, now = o.now || Math.round(W * .62), y = o.y || 46;
  const c = o.color || "#f2762e", ink = "#4a3d63", lb = o.labels !== false;
  const t = (x, yy, s, size = 12, fill = ink) => `<text x="${x}" y="${yy}" font-family="Nunito, system-ui, sans-serif" font-weight="800" font-size="${size}" fill="${fill}" stroke="none" text-anchor="middle">${s}</text>`;
  const dot = (x, d = 0, r = 7) => `<circle class="dot" style="animation-delay:${d}s" cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="#fff" stroke-width="2"/>`;
  const wave = (x1, x2) => { let p = `M${x1} ${y}`; for (let x = x1; x < x2; x += 12) p += ` q3 -9 6 0 t6 0`; return `<path d="${p}" stroke="${c}" stroke-width="3.2" fill="none"/>`; };
  const L0 = 16, R = W - 14;
  let m = "";
  if (kind === "point") m = dot(now - (now - L0) * .45) + (lb ? t(now - (now - L0) * .45, y + 30, o.label || "yesterday") : "");
  if (kind === "repeat") m = [.12, .3, .48, .66, .84].map((f, i) => dot(L0 + (R - L0) * f, i * .08, 6)).join("") + (lb ? t((L0 + R) / 2, y + 30, o.label || "every day") : "");
  if (kind === "waveNow") m = wave(now - 40, now + 34) + (lb ? t(now, y - 18, o.label || "right now", 12, c) : "");
  if (kind === "interrupt") { const a = now - (now - L0) * .75, b = now - (now - L0) * .2; m = wave(a, b) + dot((a + b) / 2 + 10, 0, 8) + (lb ? t((a + b) / 2, y + 30, o.label || "was cooking — phone rang") : ""); }
  if (kind === "arrowNow") { const a = now - (now - L0) * .7; m = `<path d="M${a} ${y} H${now - 8}" stroke="${c}" stroke-width="4"/><path d="M${now - 16} ${y - 7} L${now - 6} ${y} L${now - 16} ${y + 7}" stroke="${c}" stroke-width="4" fill="none"/>` + dot(a, 0, 6) + (lb ? t((a + now) / 2, y + 30, o.label || "ever, already, just") : ""); }
  if (kind === "temp") { const a = now - (now - L0) * .35, b = now + (R - now) * .4; m = `<rect x="${a}" y="${y - 14}" width="${b - a}" height="28" rx="14" fill="${c}" opacity=".13" stroke="none"/>` + wave(a + 8, b - 8) + (lb ? t((a + b) / 2, y + 34, o.label || "this month") : ""); }
  if (kind === "change") { const a = now - (now - L0) * .6; m = `<path d="M${a} ${y + 14} Q${(a + now) / 2} ${y + 10} ${now + 20} ${y - 18}" stroke="${c}" stroke-width="3.4" fill="none"/><path d="M${now + 10} ${y - 20} l12 0 l-4 10" stroke="${c}" stroke-width="3" fill="none"/>` + (lb ? t((a + now) / 2, y + 34, o.label || "getting colder") : ""); }
  if (kind === "plan") { const x = now + (R - now) * .55; m = dot(x) + `<path d="M${now + 4} ${y - 16} Q${(now + x) / 2} ${y - 34} ${x - 4} ${y - 12}" stroke="${c}" stroke-width="2" stroke-dasharray="4 4" fill="none"/>` + (lb ? t(x, y + 30, o.label || "next month") : ""); }
  if (kind === "always") m = `<path d="M${L0} ${y} H${R}" stroke="${c}" stroke-width="5" opacity=".55"/>` + (lb ? t((L0 + R) / 2, y + 30, o.label || "always true") : "");
  if (kind === "timetable") m = [.2, .4, .6, .8].map((f, i) => { const x = L0 + (R - L0) * f; return `<rect class="dot" style="animation-delay:${i * .08}s" x="${x - 6}" y="${y - 6}" width="12" height="12" rx="2" fill="${c}" stroke="#fff" stroke-width="2"/>`; }).join("") + (lb ? t((L0 + R) / 2, y + 30, o.label || "every day at 7:00") : "");
  if (kind === "future") m = dot(now + (R - now) * .55) + (lb ? t(now + (R - now) * .55, y + 30, o.label || "tomorrow") : "");
  if (kind === "state") { const a = L0 + 30, b = now - 40; m = `<rect x="${a}" y="${y - 6}" width="${b - a}" height="12" rx="6" fill="${c}" stroke="none"/>` + (lb ? t((a + b) / 2, y + 30, o.label || "for five years") : ""); }
  if (kind === "seq") m = [.25, .45, .65].map((f, i) => { const x = L0 + (now - L0) * f; return dot(x, i * .15) + (lb ? t(x, y + 30, String(i + 1)) : ""); }).join("");
  if (kind === "habit") { const a = L0 + 20, b = now - 40; m = `<rect x="${a}" y="${y - 14}" width="${b - a}" height="28" rx="14" fill="${c}" opacity=".15" stroke="none"/>` + [0, .25, .5, .75, 1].map((f, i) => dot(a + 14 + (b - a - 28) * f, i * .1, 6)).join("") + (lb ? t((a + b) / 2, y + 34, o.label || "when I was a child") : ""); }
  if (kind === "ask") m = `<circle cx="${now - (now - L0) * .45}" cy="${y}" r="12" fill="#fff" stroke="${c}" stroke-width="2.4" stroke-dasharray="4 3"/>` + t(now - (now - L0) * .45, y + 5, "?", 15, c) + (lb ? t(now - (now - L0) * .45, y + 32, o.label || "коли? що? де?") : "");
  return `<svg class="ill tl" viewBox="0 0 ${W} ${H}" aria-hidden="true" stroke="${ink}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" fill="none">
    <path d="M${L0} ${y} H${now}" stroke="#d9cfe6" stroke-width="4"/><path d="M${now} ${y} H${R}" stroke="#d9cfe6" stroke-width="3" stroke-dasharray="2 7"/>
    <path d="M${now} ${y - 24} V${y + 22}" stroke-width="2.4"/>${t(now, H - 4, "now", 12)}${o.extra || ""}${m}</svg>`;
}
