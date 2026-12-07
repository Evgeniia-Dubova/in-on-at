// Набір «цеглинок» для уроків про граматику. Урок дає дані, кит малює.
// Потрібні: shared/heroes.js, shared/timeline.js. Кольори уроку — CSS-змінні --t1 / --t2.
//   Kit.setColors(t1, t2)
//   Kit.uses(el, [[kind, title, text, [[en, ua], ...], label?], ...])   — правила вживання на шкалі
//   Kit.pairs(el, [[now, past/word, color, ua, heroOpts], ...])
//   Kit.groups(el, [[key, color, [[en, ua], ...], note], ...])
//   Kit.examples(el, [[en, ua], ...])   — [слово] кольором t1, {слово} — t2
//   Kit.machine(el, { words:[[w, ua]], rule:(w)=>[stem, end, kind, why], color2Kind })
//   Kit.transform(el, rows)              — анімоване + / − / ?
//   Kit.flips(el, [[frontLab, frontHtml, frontUa, backLab, backHtml, backUa], ...])
//   Kit.timeWords(el, [[en, ua], ...]), Kit.mistakes(el, [[no, yes, why]]), Kit.cheat(el, [[title, [lines]]])
//   Kit.scheme(el, { title, blocks:[{ name, rows:[[type, formula, example]] }] }) — схема утворення + плаваюча кнопка «Схема»
//   Kit.wire()                           — стрибки героїв у прикладах + «Перевір себе»
(() => {
  let T1 = "#20a873", T2 = "#e0559b";
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const SVGA = `stroke="${L}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" fill="none"`;
  const heroSvg = (word, color, arms = "wave", o = {}) =>
    `<svg class="ill" viewBox="${o.extra === ACC.sack || o.wide ? "-38 -74 88 78" : o.extra === ACC.now ? "-38 -80 76 84" : "-38 -74 76 78"}" ${SVGA} aria-hidden="true"><g class="hh" style="--c:${color}">${B(0, 0, word, { arms, ...o })}</g></svg>`;
  const jump = (el) => { if (!el) return; el.classList.remove("hop"); void el.getBoundingClientRect(); el.classList.add("hop"); };
  document.addEventListener("animationend", (e) => e.target.closest?.(".hop")?.classList.remove("hop"));
  const sent = (s) => esc(s).replace(/\[(.+?)\]/g, (_, w) => `<span class="prep" tabindex="0" style="--c:${T1}">${w}</span>`)
    .replace(/\{(.+?)\}/g, (_, w) => `<span class="prep" tabindex="0" style="--c:${T2}">${w}</span>`);
  const exHtml = (list) => list.map(([en, ua]) => `<li><span class="en">${sent(en)}</span><span class="tr">${esc(ua)}</span></li>`).join("");
  const run = (f) => { try { f(); } catch (e) { console.error(e); } };
  const $ = (el) => typeof el === "string" ? document.getElementById(el) : el;

  const Kit = {
    esc, heroSvg, jump, sent, run, SVGA,
    get T1() { return T1; }, get T2() { return T2; },
    setColors(a, b) { T1 = a; T2 = b; },
    examples(el, list) { $(el).innerHTML = exHtml(list); },
    uses(el, list) {
      el = $(el);
      el.innerHTML = list.map(([k, h, d, ex, label], i) => `<article class="use"><span class="n">Правило ${i + 1}</span><h3>${h}</h3>${TL(k, { color: T1, label })}<p>${d}</p><ul class="exs">${exHtml(ex)}</ul></article>`).join("");
      el.addEventListener("click", (e) => { const u = e.target.closest(".use"); if (!u) return; const s = u.querySelector(".tl"); s.classList.remove("play"); void s.getBoundingClientRect(); s.classList.add("play"); });
    },
    pairs(el, list) {
      el = $(el);
      el.innerHTML = list.map(([now, w, c, ua, o]) => `<div class="pair">${heroSvg(w, c, "wave", o || {})}<div>${now ? `<span class="now">${now}</span> <span class="arr">→</span> ` : ""}<span class="past" style="color:color-mix(in srgb,${c} 85%,#2b1638)">${w}</span><small>${ua}</small></div></div>`).join("");
      el.addEventListener("click", (e) => jump(e.target.closest(".pair")?.querySelector(".hh")));
    },
    groups(el, list) {
      $(el).innerHTML = list.map(([k, c, ps, note]) => `<div class="grp" style="--c:${c}"><span class="k">${k}</span><div class="pron">${ps.map(([e, u]) => `<span>${e} <i>${u}</i></span>`).join("")}</div><span class="muted">${note}</span></div>`).join("");
    },
    machine(el, cfg) {
      el = $(el);
      el.innerHTML = `<div class="chips">${cfg.words.map(([v]) => `<button type="button" data-v="${v}" aria-pressed="false">${v}</button>`).join("")}</div><div class="m-out" aria-live="polite"></div>`;
      const out = el.querySelector(".m-out");
      const show = (v) => {
        const [stem, end, alt, why] = cfg.rule(v), ua = cfg.words.find((x) => x[0] === v)[1];
        el.querySelectorAll(".chips button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.v === v));
        out.innerHTML = `${heroSvg(cfg.hero ? cfg.hero(end) : end, alt ? T2 : T1)}<span class="m-word">${cfg.pre || ""}${v}</span><span class="m-arrow">→</span>
          <span class="m-res">${cfg.pre2 || ""}${stem}<span class="${alt ? "end2" : "end"}">${end.replace(/^-/, "")}</span></span><span class="m-rule">${why} · ${ua}</span>`;
        jump(out.querySelector(".hh"));
      };
      el.querySelector(".chips").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) show(b.dataset.v); });
      show(cfg.words[0][0]);
    },
    transform(el, rows) {
      el = $(el);
      const GLUE = new Set(["NOT", "ED", "P"]), CLS = { AUX: "c-aux", NOT: "c-neg", ED: "c-end" };
      el.innerHTML = rows.map((r, i) => `<div class="tf" data-r="${i}"><div class="tf-head"><h3>${r.title}</h3>
        <div class="seg">${["+", "-", "?"].map((m) => `<button type="button" data-m="${m}">${m === "+" ? "+ ствердження" : m === "-" ? "− заперечення" : "? питання"}</button>`).join("")}</div></div>
        <div class="tf-stage"><div class="tf-hero"></div><div class="tf-line"></div></div><p class="tf-why"></p></div>`).join("");
      const draw = (row, r, m, animate) => {
        const line = row.querySelector(".tf-line"), before = {};
        if (animate) line.querySelectorAll(".tok").forEach((t) => { before[t.dataset.k] = t.getBoundingClientRect(); });
        const toks = r.st[m];
        line.innerHTML = toks.map(([k, w], n) => `<span class="tok ${CLS[k] || ""} ${toks[n + 1] && GLUE.has(toks[n + 1][0]) ? "glue" : ""}" data-k="${k}"${k === "AUX" && r.auxColor ? ` style="color:color-mix(in srgb,${r.auxColor} 85%,#2b1638)"` : ""}>${w}</span>`).join("");
        row.querySelectorAll(".seg button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.m === m));
        row.querySelector(".tf-why").innerHTML = r.why[m];
        const [hw, hc, ho] = r.hero(m);
        row.querySelector(".tf-hero").innerHTML = heroSvg(hw, hc, ho && (ho.extra === ACC.sack || ho.wide) ? "hold" : "wave", ho || {});
        if (!animate) return;
        jump(row.querySelector(".tf-hero .hh"));
        line.querySelectorAll(".tok").forEach((t) => {
          const o = before[t.dataset.k], n = t.getBoundingClientRect();
          if (o) t.animate([{ transform: `translate(${o.left - n.left}px, ${o.top - n.top}px)` }, { transform: "none" }], { duration: 550, easing: "cubic-bezier(.3,1.2,.4,1)" });
          else t.animate([{ transform: "translateY(-26px) scale(.5)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 500, delay: 150, easing: "ease-out", fill: "backwards" });
        });
        const auxEl = line.querySelector('[data-k="AUX"]');
        if (before.ED && !line.querySelector('[data-k="ED"]') && auxEl) {
          const aux = auxEl.getBoundingClientRect(), st = row.querySelector(".tf-stage").getBoundingClientRect();
          const g = document.createElement("span"); g.className = "tok c-end ghost"; g.textContent = r.ghost || "ed";
          g.style.left = before.ED.left - st.left + "px"; g.style.top = before.ED.top - st.top + "px";
          row.querySelector(".tf-stage").appendChild(g);
          g.animate([{ transform: "none", opacity: 1 }, { transform: `translate(${aux.left - before.ED.left}px, ${aux.top - before.ED.top - 30}px) scale(.6)`, opacity: 0 }], { duration: 650, easing: "ease-in" }).onfinish = () => g.remove();
        }
      };
      rows.forEach((r, i) => {
        const row = el.querySelector(`.tf[data-r="${i}"]`);
        draw(row, r, "+", false);
        row.querySelector(".seg").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) draw(row, r, b.dataset.m, true); });
      });
    },
    flips(el, list) {
      el = $(el);
      el.innerHTML = list.map(([fl, a, au, bl, b, bu]) => `<button type="button" class="flip" aria-label="Перевернути картку"><span class="in">
        <span class="side now"><span class="lab">${fl}</span><b>${a}</b><span class="tr">${au}</span></span>
        <span class="side then"><span class="lab">${bl}</span><b>${b}</b><span class="tr">${bu}</span></span></span></button>`).join("");
      el.addEventListener("click", (e) => e.target.closest(".flip")?.classList.toggle("on"));
    },
    timeWords(el, list) { $(el).innerHTML = list.map(([e, u]) => `<div class="tw"><b>${e}</b><span>${u}</span></div>`).join(""); },
    mistakes(el, list) { $(el).innerHTML = list.map(([n, y, w]) => `<div class="m"><span class="no">✗ ${n}</span><span class="yes">✓ ${y}</span><span class="why">${w}</span></div>`).join(""); },
    cheat(el, list) { $(el).innerHTML = list.map(([h, ls]) => `<div class="cg"><h3>${h}</h3>${ls.map((l) => `<p>${l}</p>`).join("")}</div>`).join(""); },
    scheme(el, data) {
      const table = (cls) => `<div class="sch ${cls}">${data.blocks.map((b) => `<div class="sch-b"><h4>${b.name}</h4>
        <table><tbody>${b.rows.map(([t, f, ex]) => `<tr><th scope="row">${t}</th><td class="sch-f">${f}</td><td class="sch-e">${ex}</td></tr>`).join("")}</tbody></table></div>`).join("")}
        ${data.note ? `<p class="sch-note">${data.note}</p>` : ""}</div>`;
      if (el) $(el).innerHTML = table("inline");
      // плаваюча кнопка + панель — схема завжди під рукою
      const btn = document.createElement("button");
      btn.type = "button"; btn.className = "sch-fab"; btn.setAttribute("aria-expanded", "false"); btn.innerHTML = "<span>+ − ?</span> Схема";
      const panel = document.createElement("div");
      panel.className = "sch-panel"; panel.hidden = true; panel.setAttribute("role", "dialog"); panel.setAttribute("aria-label", "Схема утворення");
      panel.innerHTML = `<div class="sch-top"><b>${data.title || "Схема утворення"}</b><button type="button" class="sch-x" aria-label="Закрити">×</button></div>${table("pop")}`;
      document.body.append(btn, panel);
      const set = (open) => { panel.hidden = !open; btn.setAttribute("aria-expanded", String(open)); btn.classList.toggle("on", open); };
      btn.addEventListener("click", () => set(panel.hidden));
      panel.querySelector(".sch-x").addEventListener("click", () => set(false));
      document.addEventListener("keydown", (e) => { if (e.key === "Escape") set(false); });
    },
    wire() {
      document.querySelectorAll(".exs").forEach((ul) => ul.addEventListener("click", (e) => {
        const li = e.target.closest("li"); if (!li) return;
        const prep = li.querySelector(".prep"), second = prep && prep.style.getPropertyValue("--c") === T2;
        const hs = [...li.closest("section").querySelectorAll(".hh")];
        jump(hs.find((h) => (h.style.getPropertyValue("--c") === T2) === second) || hs[0]);
      }));
      const qm = document.getElementById("quizMode");
      qm?.addEventListener("change", () => {
        document.body.classList.toggle("quiz", qm.checked);
        document.querySelectorAll(".prep.shown").forEach((p) => p.classList.remove("shown"));
      });
      document.addEventListener("click", (e) => { if (document.body.classList.contains("quiz") && e.target.classList?.contains("prep")) e.target.classList.add("shown"); });
    },
  };
  window.Kit = Kit;
})();
