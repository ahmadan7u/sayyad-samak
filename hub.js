(() => {
  const SB = "https://uitwqjlrogdzrbtygcaa.supabase.co", KEY = "sb_publishable_sjxdvAagpqJ93fAi7yvQdQ_fe1kD2hu";
  const $ = (s2) => document.querySelector(s2), ls = { g: (k) => {
    try {
      return localStorage.getItem(k);
    } catch (e) {
      return null;
    }
  }, s: (k, v) => {
    try {
      localStorage.setItem(k, v);
    } catch (e) {
    }
  } };
  const NAME = { h: "حمود", l: "لولو" }, room = ls.g("mk_room") || "";
  let me = ls.g("mk_me");
  if (me !== "h" && me !== "l") me = null;
  const ok = room.length >= 20, ot = () => me === "h" ? "l" : "h", gx = (m, f) => ot() === "h" ? m : f;
  const wins = (d) => d && (d.h || d.l || d.d) ? `حمود ${+d.h || 0} · لولو ${+d.l || 0}` : "";
  const BIG = [
    { k: "hayat", t: "حياتنا", d: "مدينة مفتوحة، بيت وسيارات وبحر", ch: "hayat-", p: "hayat/save", st: (d) => d && d.v ? "حياتكم محفوظة، كمّلوا" : "" },
    { k: "koora", t: "كلاسيكو", d: "كورة: ضد بعض، أو سوا بنفس الفريق", ch: "koora-", p: "koora/stats", st: wins },
    { k: "ana-hon", t: "أنا هون", d: "جزيرة ليلها ما بيخلص، وقنديلين", ch: "hon-", p: "hon/save", st: (d) => !d || !d.d ? "" : d.d.end && d.d.end[0] ? "وصلتوا للشروق" : "رحلتكم محفوظة، كمّلوا" },
    { k: "dodge", t: "صياد السمك", d: "ارموا الطابة وتفادوها، أو سوا ضد روبوتات", ch: "dodge-", p: "dodge/stats", st: wins }
  ];
  const I = {
    // أيقونات بسيطة 24×24
    most: '<path d="M7.5 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6M16.5 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6M2.5 19c0-3 2-5 5-5s4.5 2 4.5 5M12 19c0-3 1.5-5 4.5-5s5 2 5 5"/>',
    draw: '<path d="M4 20l1-4.5L16 4.5l3.5 3.5L8.5 19zM13.5 7l3.5 3.5"/>',
    rps: '<path d="M6 4.5l9 11M18 4.5l-9 11M7 20a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5M17 20a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5"/>',
    bs: '<path d="M3 14h18l-2.5 5h-13zM7 14v-4h9v4M11 10V5"/>',
    xo: '<path d="M4 4l6 6M10 4l-6 6M17 20a3 3 0 1 0 0-6 3 3 0 0 0 0 6M12 3v18M3 12h18"/>',
    mem: '<path d="M4 6h8v12H4zM15 7l5 1.5-3 10.5-2-.6"/>',
    c4: '<path d="M4 4h16v16H4z"/><path d="M8.5 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3M15.5 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3M8.5 17a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3M15.5 17a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3"/>',
    dots: '<path d="M6 6h12v12M6 6v12"/><path d="M6 6h.01M18 6h.01M6 18h.01M18 18h.01" stroke-width="4"/>',
    hang: '<path d="M4 20h9M7 20V4h9v3M16 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5M16 12v5"/>',
    react: '<path d="M13 3L5 13.5h6L10 21l8-10.5h-6z"/>',
    td: '<path d="M4 5h16v11h-8l-4 4v-4H4zM12 8v3M12 13.5h.01"/>',
    wyr: '<path d="M4 8h15l-3.5-3.5M20 16H5l3.5 3.5"/>',
    know: '<path d="M12 20C5 15.5 3.5 12 3.5 9A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8.5 2c0 3-1.5 6.5-8.5 11z"/>',
    court: '<path d="M12 4v16M7 20h10M5 7h14M5 7l-2.5 6h5zM19 7l-2.5 6h5z"/>',
    home: '<path d="M4 5h16v14H4zM4 16l5-5 4 4 2.5-2.5L20 17M15.5 9h.01"/>'
  };
  const MINI = { most: "مين أكتر؟", draw: "ارسم وخمّن", rps: "حجر ورقة مقص", bs: "معركة السفن", xo: "إكس أو", mem: "سباق الذاكرة", c4: "أربعة بخط", dots: "النقاط والمربعات", hang: "المشنقة", react: "سباق السرعة", td: "صراحة ولا جرأة؟", wyr: "شو بتختار؟", know: "قديش بتعرفني؟", court: "المحكمة", home: "صورنا وذكرياتنا" };
  const kv = {};
  let where = null, last = ls.g("hub_last"), mg = null;
  const icon = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg>`, set = (e, h) => {
    if (e._h !== h) {
      e._h = h;
      e.innerHTML = h;
    }
  };
  function order() {
    const a = BIG.slice(), top = BIG.find((g) => g.k === where) || BIG.find((g) => g.k === last);
    if (top) {
      a.splice(a.indexOf(top), 1);
      a.unshift(top);
    }
    return a;
  }
  function miniSub(k) {
    const s2 = kv["g/state"], c = s2 && s2.sc && s2.sc[k];
    if (!c) return "";
    if (k === "most") return c.p ? `اتفقتو ${+c.a || 0} من ${+c.p}` : "";
    if (k === "draw") return c.p ? `خمّنتو ${+c.a || 0} من ${+c.p}` : "";
    return wins(c);
  }
  function draw() {
    set($("#big"), order().map((g) => {
      const s2 = g.st(kv[g.p]);
      return `<a class="g" href="${g.k}/" data-g="${g.k}"><img src="hub/${g.k}.webp" alt="">${where === g.k ? `<span class="in">${NAME[ot()]} جوا هلأ</span>` : ""}<div><h2>${g.t}</h2><p>${g.d}</p>${s2 ? `<p class="st">${s2}</p>` : ""}</div></a>`;
    }).join(""));
    const row = (k, sub, c = "") => `<a class="m ${c}" href="mini/?g=${k}" data-g="mini">${icon(k)}<span>${MINI[k]}${sub ? `<small>${sub}</small>` : ""}</span></a>`;
    set($("#small"), Object.keys(MINI).filter((k) => k !== "court" && k !== "home").map((k) => row(k, k === "most" ? miniSub(k) || "165 سؤال، وكل واحد يختار: حمود ولا لولو" : miniSub(k), k === "most" ? "wide" : "")).join("") + row("court", "كل واحد يحكي قصته، والحكم محايد", "wide c") + row("home", "ألبومكم وصورة كل واحد", "wide all"));
    const av = (p) => {
      const x = kv["g/prof_" + p], on = p === me || p === ot() && where;
      const c = `av ${p}${on ? " on" : ""}`;
      return ok && x && /^[\w-]{1,200}$/.test(x.img || "") ? `<img class="${c}" alt="${NAME[p]}" src="${SB}/storage/v1/object/public/couple/${encodeURIComponent(room)}/${x.img}.jpg">` : `<span class="${c}">${NAME[p][0]}</span>`;
    };
    set($("#duo"), av("h") + av("l"));
    const big = BIG.find((g) => g.k === where), inMini = where === "mini", j = $("#join");
    j.hidden = !(big || inMini);
    if (!j.hidden) {
      const n = big ? `«${big.t}»` : mg && MINI[mg] && mg !== "home" ? `«${MINI[mg]}»` : "الألعاب الصغيرة";
      j.href = big ? big.k + "/" : "mini/";
      j.dataset.g = big ? big.k : "mini";
      set(j.firstElementChild, `${NAME[ot()]} هلأ جوا ${n}`);
      set(j.lastElementChild, `ادخل${me === "l" ? "ي" : ""} ${gx("معه", "معها")}`);
    }
    $("#say").hidden = !j.hidden || !(ok && me);
    if (ok && me) set($("#say"), where === "hub" ? `${NAME[ot()]} ${gx("فاتح", "فاتحة")} المنصة هلأ. ${gx("احكيله", "احكيلها")} شو بدكم تلعبوا.` : `أهلين ${NAME[me]}. ${NAME[ot()]} مش ${gx("فاتح", "فاتحة")} هلأ.`);
    $("#swap").hidden = !me;
    if (me) set($("#swap"), `مش ${NAME[me]}؟ بدّل`);
    gate();
  }
  function gate() {
    let h = "";
    if (!ok) h = `<div class="card"><h2>افتحوا الرابط الخاص مرة وحدة</h2><p>كل واحد إله رابط، وبعدها المنصة بتتذكره. إذا الرابط معك، الصقه هون. وبدونه بتقدروا تلعبوا لحالكم بس.</p><form id="f"><input id="fi" dir="ltr" autocomplete="off" aria-label="الرابط الخاص" placeholder="https://…"><button class="pb">افتح</button></form><p id="fm" role="status" style="margin:8px 0 0"></p></div>`;
    else if (!me) h = '<div class="card"><h2>مين إنت؟</h2><p>اختار اسمك مرة وحدة، وبكل الألعاب بتكون هو.</p><div class="two"><button data-me="h" style="background:var(--h)">حمود</button><button data-me="l" style="background:var(--l)">لولو</button></div></div>';
    set($("#gate"), h);
  }
  addEventListener("submit", (e) => {
    e.preventDefault();
    const q = new URLSearchParams($("#fi").value.trim().split("#")[1] || ""), k = q.get("k") || "";
    if (k.length < 20) {
      $("#fm").textContent = "هاد مش الرابط الخاص. انسخه كامل من أوله لآخره.";
      return;
    }
    ls.s("mk_room", k);
    if (/^[hl]$/.test(q.get("p") || "")) ls.s("mk_me", q.get("p"));
    location.reload();
  });
  addEventListener("click", (e) => {
    const b = e.target.closest("[data-me],[data-g]");
    if (!b) return;
    if (b.dataset.me) {
      ls.s("mk_me", b.dataset.me);
      location.reload();
      return;
    }
    if (b.dataset.g !== "mini") ls.s("hub_last", b.dataset.g);
  });
  $("#swap").onclick = () => {
    ls.s("mk_me", ot());
    location.reload();
  };
  let ask = null;
  addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    ask = e;
    $("#inst").hidden = false;
  });
  $("#inst").onclick = () => {
    if (ask) ask.prompt();
    ask = null;
    $("#inst").hidden = true;
  };
  addEventListener("appinstalled", () => {
    $("#inst").hidden = true;
  });
  draw();
  if (!ok) return;
  async function load() {
    const ps = ["g/state", "g/prof_h", "g/prof_l", ...BIG.map((g) => g.p)];
    try {
      const r = await fetch(`${SB}/rest/v1/couple_kv?select=path,data&room=eq.${encodeURIComponent(room)}&path=in.${encodeURIComponent("(" + ps.map((p) => `"${p}"`).join(",") + ")")}`, { headers: { apikey: KEY, "x-room": room } });
      if (!r.ok) return;
      for (const x of await r.json()) kv[x.path] = x.data;
      mg = kv["g/state"] && kv["g/state"].game;
      draw();
    } catch (e) {
    }
  }
  load();
  if (!me) return;
  let sb = null;
  const at = {};
  function seen(k, st, ch) {
    let on = false;
    for (const i in st) for (const m of st[i]) if ((m.who || m.pres && m.pres.p) === ot()) on = true;
    at[k] = on;
    const g = BIG.find((g2) => at[g2.k]);
    where = g ? g.k : at.mini ? "mini" : at.hub ? "hub" : null;
    draw();
  }
  function join(k, topic, mine) {
    const ch = sb.channel(topic + room, { config: { broadcast: { self: false }, presence: { key: mine ? me + "-" + Math.random().toString(36).slice(2, 8) : "" } } });
    ch.on("presence", { event: "sync" }, () => seen(k, ch.presenceState()));
    if (k === "mini") ch.on("broadcast", { event: "w" }, ({ payload }) => {
      if (payload && payload.p === "g/state" && payload.d) {
        kv["g/state"] = payload.d;
        mg = payload.d.game;
        draw();
      }
    });
    ch.subscribe((s2) => {
      if (s2 === "SUBSCRIBED" && mine) ch.track({ who: me }).catch(() => {
      });
    });
  }
  function live() {
    if (sb || !window.supabase || document.hidden) return;
    sb = window.supabase.createClient(SB, KEY, { global: { headers: { "x-room": room } }, auth: { persistSession: false } });
    BIG.forEach((g) => join(g.k, g.ch));
    join("mini", "couple-");
    join("hub", "hub-", true);
  }
  function stop() {
    if (!sb) return;
    const s2 = sb;
    sb = null;
    for (const k in at) delete at[k];
    where = null;
    s2.removeAllChannels().catch(() => {
    });
  }
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
    else {
      live();
      load();
    }
  });
  addEventListener("pagehide", stop);
  addEventListener("pageshow", (e) => {
    if (e.persisted) {
      live();
      load();
    }
  });
  const s = document.createElement("script");
  s.src = "supabase.js";
  s.onload = live;
  document.head.append(s);
  window.__hub = { at, get where() {
    return where;
  } };
})();
