// Sample data for the Spotlight Studio demo. Everything here is made up.
// It lives in memory only: nothing is saved or sent, and a refresh starts over.
(() => {
  try { if (window.parent !== window && window.parent.DEMO) { window.DEMO = window.parent.DEMO; return; } } catch (e) {}

  // ---------- Dates: always around today, posting Mon / Wed / Fri ----------
  const eastern = opts => new Intl.DateTimeFormat("en-CA", { timeZone:"America/New_York", ...opts }).format(new Date());
  const today = () => eastern({ year:"numeric", month:"2-digit", day:"2-digit" });
  const time = () => eastern({ hour:"2-digit", minute:"2-digit", hourCycle:"h23" });
  const utcHour = 11 + (Number(eastern({ timeZoneName:"longOffset", hour:"2-digit" }).match(/-0(\d)/)?.[1]) || 5);   // 11 AM Eastern in UTC
  function postDays(step, count){
    const out = [], d = new Date(today() + "T12:00:00Z");
    while (out.length < count){ d.setUTCDate(d.getUTCDate() + step); if ([1,3,5].includes(d.getUTCDay())) out.push(d.toISOString().slice(0,10)); }
    return out;
  }
  const next = postDays(1, 5), past = postDays(-1, 6);

  // ---------- Pictures, drawn in code ----------
  const PAL = [["#5b3a29","#f7e9d7","#e8955a"],["#1f5c57","#eaf6f1","#f2c14e"],["#7a3b2e","#fdeee2","#f2a65a"],["#2f3e63","#eef1fa","#e8955a"]];
  const xml = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  function wrap(text, max){ const lines = [""]; text.split(" ").forEach(w => { const l = lines.length - 1; if ((lines[l] + " " + w).trim().length > max) lines.push(w); else lines[l] = (lines[l] + " " + w).trim(); }); return lines.filter(Boolean); }
  const cup = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"><path d="M10 60h120v50a45 45 0 0 1-45 45H55a45 45 0 0 1-45-45z"/><path d="M130 75h15a22 22 0 0 1 0 44h-16"/><path d="M45 35q-12-14 0-28M75 35q-12-14 0-28M105 35q-12-14 0-28"/></g>`;
  function slideArt(text, i, n, p, reel){
    const [bg, fg, ac] = i % 2 ? [PAL[p][1], PAL[p][0], PAL[p][2]] : PAL[p];
    const lines = wrap(text, 14), size = lines.length > 4 ? 100 : 118, y0 = 560 - (lines.length - 1) * size * .55;
    return `<rect width="1080" height="1350" fill="${bg}"/><circle cx="930" cy="1180" r="300" fill="${ac}" opacity=".22"/><rect x="90" y="110" width="110" height="14" rx="7" fill="${ac}"/>
      ${lines.map((l, k) => `<text x="90" y="${y0 + k * size * 1.1}" font-family="Archivo,Arial,sans-serif" font-weight="800" font-size="${size}" fill="${fg}">${xml(l)}</text>`).join("")}
      ${cup(760, 1010, 1.35, ac)}<text x="90" y="1250" font-family="Arial,sans-serif" font-size="40" fill="${fg}" opacity=".75">Demo Coffee Shop${n > 1 ? ` · ${i + 1}/${n}` : ""}</text>
      ${reel ? `<circle cx="540" cy="900" r="105" fill="${fg}" opacity=".95"/><path d="M510 845l90 55-90 55z" fill="${bg}"/>` : ""}`;
  }
  const uri = (w, h, body) => "data:image/svg+xml;charset=utf-8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${body}</svg>`);
  const slide = (...a) => uri(1080, 1350, slideArt(...a));
  function strip(slides, p, reel){
    const show = slides.slice(0, 3), w = 1080, gap = 60, total = show.length * w + (show.length - 1) * gap, W = 3480, H = 1522;
    return uri(W, H, `<rect width="${W}" height="${H}" fill="${PAL[p][2]}" opacity=".28"/>` + show.map((t, i) => `<g transform="translate(${(W - total) / 2 + i * (w + gap)} 86)">${slideArt(t, i, slides.length, p, reel)}</g>`).join(""));
  }

  // ---------- Posts ----------
  const PASS = "PASS\n- Spelling and grammar checked\n- Every claim can be backed up\n- Tone matches the brand playbook\n- Image descriptions match the pictures";
  const POSTS = [
    { status:"ready-for-art", post_date:next[1], title:"3 ways to keep your iced latte cold", format:"Carousel", pillar:"Tips", score:4.6, p:0,
      slides:["3 ways to keep your iced latte cold","Chill the glass first","Use bigger ice cubes","Pour the milk before the coffee","Which one will you try?"],
      cap:"Nobody likes a watery latte.\n\nThree small tricks that help:\n1. Chill the glass first\n2. Use bigger ice cubes\n3. Pour the milk before the coffee\n\nWhich one are you trying first?\n\n#icedlatte #coffeetips" },
    { status:"ready-for-art", post_date:next[2], title:"Watch a flat white come together", format:"Reel", pillar:"Behind the bar", score:4.4, p:1,
      slides:["Watch a flat white come together"],
      cap:"Steam. Swirl. Pour.\n\nThis is how a flat white comes together at our counter.\n\n#flatwhite #barista" },
    { status:"approved", post_date:next[3], title:"Rainy day menu: pick your mood", format:"Carousel", pillar:"Menu", score:4.3, p:3, art_ok:"OK " + today(),
      slides:["Rainy day menu: pick your mood","Cozy? Mocha","Sleepy? Double espresso","Calm? Chamomile tea"],
      cap:"Rain outside, something warm inside.\n\nCozy, sleepy or calm? Tell us your mood and we'll pick your drink.\n\n#rainyday #coffeeshop" },
    { status:"post-approved", post_date:next[0], title:"Meet your morning crew", format:"Photo", pillar:"People", score:4.2, p:2, art_ok:"OK " + today(),
      slides:["Meet your morning crew"],
      cap:"The lights go on before the sun does.\n\nSay hi to the crew behind your first cup of the day.\n\n#localcoffee" },
    { status:"checking", post_date:next[4], title:"Oat, almond or whole milk?", format:"Carousel", pillar:"Tips", score:4.1, p:1,
      slides:["Oat, almond or whole milk?","Oat: creamy and mild","Almond: light and nutty","Whole: classic and rich"],
      cap:"Same coffee, three different cups.\n\nWhat's your usual?\n\n#oatmilk #coffee" },
    { status:"parked", title:"Latte art in 20 seconds", format:"Reel", pillar:"Behind the bar", score:3.8, p:2, notes:"Good idea. Saved for later so the week isn't all videos.",
      slides:["Latte art in 20 seconds"], cap:"Pour slow, finish fast.\n\n#latteart" },
    { status:"dropped", title:"The best coffee in the world", format:"Photo", pillar:"Menu", score:2.1, p:0, notes:"Dropped by the Checker: nobody can prove this claim.",
      slides:["The best coffee in the world"], cap:"" },
    ...[
      ["What is a flat white?","Carousel","Tips",["What is a flat white?","A double shot","Smooth steamed milk","A thin layer of foam"],"Small cup, big flavor.\n\n#flatwhite"],
      ["Cold brew or iced coffee?","Carousel","Tips",["Cold brew or iced coffee?","Cold brew: steeped slowly","Iced coffee: brewed hot, then chilled"],"They look the same. They don't taste the same.\n\n#coldbrew"],
      ["Your cup, your name","Photo","People",["Your cup, your name"],"We may spell it wrong. We always mean well.\n\n#coffeeshop"],
      ["The 2-minute pour over","Reel","Behind the bar",["The 2-minute pour over"],"Two minutes, one good cup.\n\n#pourover"],
      ["How to read a coffee label","Carousel","Tips",["How to read a coffee label","Roast date","Origin","Tasting notes"],"Three things to look for on your next bag.\n\n#coffeebeans"],
      ["Bring a friend Friday","Photo","Menu",["Bring a friend Friday"],"Coffee is better with company.\n\n#friday"]
    ].map(([title, format, pillar, slides, cap], k) => ({ status:"posted", post_date:past[k], posted:past[k], time:"11:0" + (k % 5 + 1), title, format, pillar, slides, cap, score:4 + (k % 4) / 10, p:k % 4, art_ok:"OK" }))
  ];

  const files = {};
  const rows = POSTS.map((x, i) => {
    const id = "DEMO-" + String(i + 1).padStart(2, "0"), reel = x.format === "Reel";
    const imgs = x.slides.map((t, k) => slide(t, k, x.slides.length, x.p, reel));
    files[id] = {
      thumb:strip(x.slides, x.p, reel), first:imgs[0], cap:x.cap,
      verdict:["checking","parked","dropped"].includes(x.status) ? "" : "PASS", forArt:["checking","parked","dropped"].includes(x.status) ? "" : PASS,
      preview:x.cap ? { kind:reel ? "reel" : "images", connected:["facebook"], when:x.post_date ? x.post_date + " 11:00" : "",
        platforms:[{ id:"facebook", account:"Demo Coffee Shop", caption:x.cap }], media:imgs.map((url, k) => ({ url, alt:x.slides[k] })) } : null,
      highlevel:x.status === "post-approved" ? { state:"done", mode:"scheduled", when:x.post_date + " 11:00", posts:{ facebook:{} } }
        : x.status === "posted" ? { state:"live", posts:{ facebook:{ published_at:x.posted + "T" + utcHour + ":0" + (i % 5) + ":00Z" } } } : null
    };
    const owner = { checking:"Checker", "ready-for-art":"Art", approved:"Client", "post-approved":"Scheduler", posted:"Scheduler" }[x.status] || "Strategist";
    return { id, title:x.title, format:x.format, pillar:x.pillar, status:x.status, post_date:x.post_date || "", score:x.score, owner, art_ok:x.art_ok || "", posted:x.posted || "", time:x.time || "", notes:x.notes || "" };
  });

  // ---------- The board ----------
  const subs = [];
  const tell = msg => subs.slice().forEach(f => { try { f(msg); } catch (e) {} });
  const row = id => rows.find(r => r.id === id);
  const OWNER = { scouted:"Trend Scout", writing:"Copywriter", making:"Designer", checking:"Checker", "ready-for-art":"Art", approved:"Client", "post-approved":"Scheduler", posted:"Scheduler", parked:"Strategist", dropped:"Strategist" };
  const run = {};   // counts moves per card, so an old timer never overrides a newer move
  function set(r, to){ r.status = to; r.owner = to === "making" && r.format === "Reel" ? "Video Producer" : OWNER[to] || r.owner; }

  window.DEMO = {
    on:f => subs.push(f),
    board:() => ({ today:today(), time:time(), rows, files,
      stages:[ { id:"checking", label:"Checking", who:"Vera checks facts and rules" }, { id:"ready-for-art", label:"Ready for Art", who:"Art approves" }, { id:"approved", label:"Final approval from Client", who:"Client reviews" },
        { id:"post-approved", label:"Post approved", who:"Scheduler sends it to HighLevel" }, { id:"posted", label:"Posted", who:"Live" } ],
      hidden:[ { id:"scouted", label:"Ideas" }, { id:"writing", label:"Writing" }, { id:"making", label:"Making" } ],
      shelf:[ { id:"parked", label:"Parked", who:"Later" }, { id:"dropped", label:"Dropped", who:"Not doing" } ] }),
    calendar:() => ({ today:today(), time:time(), entries:rows.filter(r => r.status === "posted").map(r => ({ id:r.id, title:r.title, posted:r.posted, time:r.time, format:r.format, pillar:r.pillar, platforms:["facebook"],
      media:files[r.id].preview ? files[r.id].preview.media.length : 1, caption:files[r.id].cap, thumb:files[r.id].first, added_by:"Juno", added:r.posted + " " + r.time })) }),
    move(id, to, note){
      const r = row(id), f = files[id], from = r.status, n = run[id] = (run[id] || 0) + 1;
      const later = (ms, fn) => setTimeout(() => { if (run[id] === n) fn(); }, ms);
      set(r, to);
      if (note) r.notes = "Note: " + note;
      if (to === "approved" && from === "ready-for-art") r.art_ok = "OK " + today();
      if (to === "ready-for-art") r.art_ok = "";
      if (to === "post-approved"){
        r.posted = ""; r.time = "";
        const done = { state:"done", mode:"scheduled", when:r.post_date + " 11:00", posts:{ facebook:{} } };
        if (from === "posted") f.highlevel = done;
        else { f.highlevel = { state:"sending", posts:{} }; later(2200, () => { f.highlevel = done; tell({ id }); }); }
      } else if (to === "posted"){
        r.posted = today(); r.time = time(); f.highlevel = { state:"live", posts:{ facebook:{ published_at:new Date().toISOString() } } };
      } else f.highlevel = null;
      if (["scouted","writing","making"].includes(to)){   // the team picks it up, fixes it and brings it back
        r.art_ok = ""; f.verdict = ""; f.forArt = "";
        const who = to === "scouted" ? "Nora" : to === "writing" ? "Theo" : r.format === "Reel" ? "Leo" : "Iris";
        if (!r.post_date) { r.post_date = next[4]; if (f.preview) f.preview.when = r.post_date + " 11:00"; }
        later(4500, () => { set(r, "checking"); tell({ id, say:`${who} is done. Vera is checking it now.` });
          later(4000, () => { set(r, "ready-for-art"); f.verdict = "PASS"; f.forArt = PASS; tell({ id, say:"Checked and back in Ready for Art." }); }); });
      }
      tell({ id });
      return r;
    }
  };
})();
