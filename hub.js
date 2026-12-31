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
    { k: "nafas", t: "آخر نَفَس", d: "50 بينزلوا عالجزيرة، وواحد بس بيضل", ch: "nafas-", p: "nafas/stats", st: (d) => !d ? "" : d.t && d.t.w ? `فزتوا سوا ${+d.t.w}` : wins({ h: d.h && d.h.w, l: d.l && d.l.w }) },
    { k: "koora", t: "كلاسيكو", d: "كورة: ضد بعض، أو سوا بنفس الفريق", ch: "koora-", p: "koora/stats", st: wins },
    { k: "ana-hon", t: "أنا هون", d: "جزيرة ليلها ما بيخلص، وقنديلين", ch: "hon-", p: "hon/save", st: (d) => !d || !d.d ? "" : d.d.end && d.d.end[0] ? "وصلتوا للشروق" : "رحلتكم محفوظة، كمّلوا" },
    { k: "dodge", t: "صياد السمك", d: "ارموا الطابة وتفادوها، أو سوا ضد روبوتات", ch: "dodge-", p: "dodge/stats", st: wins }
  ];
  const MINI = { most: "مين أكتر؟", draw: "ارسم وخمّن", rps: "حجر ورقة مقص", bs: "معركة السفن", xo: "إكس أو", mem: "سباق الذاكرة", c4: "أربعة بخط", dots: "النقاط والمربعات", hang: "المشنقة", react: "سباق السرعة", td: "صراحة ولا جرأة؟", wyr: "شو بتختار؟", know: "قديش بتعرفني؟", court: "المحكمة", home: "صورنا وذكرياتنا" };
  const kv = {};
  let where = null, last = ls.g("hub_last"), mg = null;
  const set = (e, h) => {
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
    const row = (k, sub, c = "") => `<a class="m ${c}" href="mini/?g=${k}" data-g="mini"><img src="hub/t/${k}.webp" alt="" loading="lazy"><span>${MINI[k]}${sub ? `<small>${sub}</small>` : ""}</span></a>`;
    set($("#small"), Object.keys(MINI).filter((k) => k !== "court" && k !== "home").map((k) => row(k, k === "most" ? miniSub(k) || "165 سؤال، وكل واحد يختار: حمود ولا لولو" : miniSub(k), k === "most" ? "wide" : "")).join("") + row("court", "كل واحد يحكي قصته", "") + row("home", "ألبومكم سوا", ""));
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
  const inApp = matchMedia("(display-mode: standalone),(display-mode: fullscreen)").matches || navigator.standalone === true, ios = /iPhone|iPad/.test(navigator.userAgent), phone = ios || /Android/.test(navigator.userAgent);
  let ask = null;
  const card = (v) => {
    $("#app").hidden = !v || inApp;
  };
  addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    ask = e;
    $("#how").hidden = true;
    card(true);
  });
  addEventListener("appinstalled", () => {
    ls.s("hub_inst", "1");
    card(false);
  });
  if (phone && !ls.g("hub_inst")) card(true);
  $("#inst").onclick = async () => {
    if (ask) {
      const a = ask;
      ask = null;
      a.prompt();
      await a.userChoice.catch(() => {
      });
      return;
    }
    const o = $("#how");
    o.innerHTML = ios ? "<li>اكبس زر المشاركة تحت.</li><li>اختار «إضافة إلى الشاشة الرئيسية».</li>" : "<li>إذا الصفحة مفتوحة جوا تطبيق تاني، اكبس ⋮ واختار «فتح في Chrome».</li><li>بكروم اكبس ⋮ فوق.</li><li>اختار «إضافة إلى الشاشة الرئيسية» وبعدها «تثبيت».</li>";
    o.hidden = false;
  };
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).catch(() => {
  });
  const born = Date.now();
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && Date.now() - born > 18e5 && navigator.onLine) location.reload();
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
