/* ClinicFlow demo. Runs only in the browser: no login, no server, no database. */
(() => {
  const { iso, addDays, monday } = window.CFDate;
  const KEY = "clinicflow-demo-v1";
  const $ = (q, el = document) => el.querySelector(q);
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const icon = (n) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${window.ICONS[n]}</svg>`;
  const today = () => iso(new Date());

  /* ---------- Saved data ---------- */
  let db;
  try {
    db = JSON.parse(localStorage.getItem(KEY));
    // Start fresh after a few days so the calendar never looks empty.
    if (!db || !db.patients || db.seeded < addDays(today(), -3)) db = null;
  } catch {
    db = null;
  }
  db ||= window.CFSeed();
  const save = () => {
    try {
      localStorage.setItem(KEY, JSON.stringify(db));
    } catch {
      /* Private window: changes last until the page closes. */
    }
  };
  const id = () => "n" + db.next++;
  const by = (list, x) => db[list].find((o) => o.id === x);
  const drop = (list, x) => (db[list] = db[list].filter((o) => o.id !== x));

  /* ---------- Formatting ---------- */
  const parse = (s) => {
    const [y, m, d] = s.split("-").map(Number);
    return new Date(y, m - 1, d);
  };
  const fmt = (s, o = { month: "short", day: "numeric", year: "numeric" }) => (s ? parse(s).toLocaleDateString("en-US", o) : "Not set");
  const clock = (m) => `${Math.floor(m / 60) % 12 || 12}:${String(m % 60).padStart(2, "0")} ${m < 720 ? "AM" : "PM"}`;
  const hhmm = (m) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
  const money = (n, cur) => (cur === "USD" ? "$" : "₱") + Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const full = (p) => (p ? `${p.first} ${p.last}` : "Removed patient");
  const last = (p) => (p ? `${p.last}, ${p.first}` : "Removed patient");
  const age = (dob) => {
    const [y, m, d] = dob.split("-").map(Number);
    const n = new Date();
    return n.getFullYear() - y - (n.getMonth() + 1 < m || (n.getMonth() + 1 === m && n.getDate() < d) ? 1 : 0);
  };
  const sorted = () => [...db.patients].sort((a, b) => last(a).localeCompare(last(b), "en", { sensitivity: "base" }));
  const stageOf = (p) => db.stages.find((s) => s.id === p.stage);
  const stageTag = (p) => {
    const s = stageOf(p);
    return `<span class="dot" style="background:${esc(s ? s.color : "#cbd5e1")}"></span>${esc(s ? s.name : "Unassigned")}`;
  };
  const status = (s) => `<span class="st ${esc(s.split(" ")[0])}">${esc(s)}</span>`;
  const tags = (t) => t.map((x) => `<span class="tag">${esc(x)}</span>`).join("");
  const splitTags = (s) => s.split(",").map((t) => t.trim()).filter(Boolean);
  const total = (i) => i.items.reduce((n, l) => n + l.qty * l.price, 0) + i.tax;
  const paid = (i) => db.payments.filter((y) => y.invoice === i.id && y.status === "Verified").reduce((n, y) => n + y.amount, 0);

  let toastTimer;
  const toast = (t) => {
    const el = $("#toast");
    el.textContent = t;
    el.classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("on"), 2800);
  };
  const file = (name, text) => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };

  /* ---------- Dialog form ---------- */
  const dialog = $("#dialog");
  function form({ title, note = "", fields, submit, onSubmit, onDelete, deleteLabel = "Delete" }) {
    const field = (f) => {
      const val = f.value ?? "";
      const a = `name="${f.name}" ${f.required ? "required" : ""}`;
      const control = f.options
        ? `<select ${a}>${f.options.map(([v, t]) => `<option value="${esc(v)}" ${String(v) === String(val) ? "selected" : ""}>${esc(t)}</option>`).join("")}</select>`
        : f.type === "textarea"
          ? `<textarea ${a}>${esc(val)}</textarea>`
          : `<input ${a} type="${f.type || "text"}" value="${esc(val)}" placeholder="${esc(f.placeholder)}" ${f.attrs || ""} />`;
      return `<label class="${f.w || ""}">${esc(f.label)}${f.required ? " *" : ""}${control}</label>`;
    };
    dialog.innerHTML = `<form method="dialog"><header><div><h2 id="dt">${esc(title)}</h2><p class="soft sm">${esc(note)}</p></div>
      <button class="icon" type="button" data-close aria-label="Close">${icon("x")}</button></header>
      <div class="fields">${fields.map(field).join("")}</div>
      <footer>${onDelete ? `<button class="btn del" type="button" data-del>${esc(deleteLabel)}</button>` : ""}
      <button class="btn" type="button" data-close>Cancel</button><button class="btn go">${esc(submit)}</button></footer></form>`;
    dialog.setAttribute("aria-labelledby", "dt");
    const f = $("form", dialog);
    // Spaces alone do not count as a filled-in field.
    f.addEventListener("input", (e) => e.target.setCustomValidity?.(""));
    f.onsubmit = (e) => {
      e.preventDefault();
      const v = Object.fromEntries(new FormData(f));
      for (const k in v) v[k] = String(v[k]).trim();
      const blank = fields.find((x) => x.required && !v[x.name]);
      if (blank) {
        f.elements[blank.name].setCustomValidity("Please fill this in.");
        f.elements[blank.name].reportValidity();
        return;
      }
      dialog.close();
      onSubmit(v);
      save();
      render();
    };
    dialog.querySelectorAll("[data-close]").forEach((b) => (b.onclick = () => dialog.close()));
    if (onDelete)
      $("[data-del]", dialog).onclick = () => {
        dialog.close();
        onDelete();
        save();
        render();
      };
    dialog.showModal();
  }
  dialog.addEventListener("click", (e) => e.target === dialog && dialog.close());

  const patientOptions = (blank) => [...(blank ? [["", blank]] : []), ...sorted().map((p) => [p.id, full(p)])];
  const stageOptions = () => [["", "None"], ...db.stages.map((s) => [s.id, s.name])];
  const TAGS_NOTE = "Tags (separate with commas)";

  function patientForm(p) {
    form({
      title: p ? "Edit patient" : "Add patient",
      note: p ? "Update this patient's record." : "Create a new patient record for your clinic.",
      submit: p ? "Save changes" : "Add patient",
      fields: [
        { name: "first", label: "First name", required: true, w: "h", value: p?.first },
        { name: "last", label: "Last name", required: true, w: "h", value: p?.last },
        { name: "dob", label: "Date of birth", type: "date", w: "h", value: p?.dob, attrs: `max="${today()}"` },
        { name: "sex", label: "Sex", w: "h", value: p?.sex, options: [["", "Unspecified"], ["Female", "Female"], ["Male", "Male"]] },
        { name: "phone", label: "Phone", w: "h", value: p?.phone, placeholder: "+63 917 000 0000" },
        { name: "email", label: "Email", type: "email", w: "h", value: p?.email },
        { name: "address", label: "Address", value: p?.address },
        { name: "stage", label: "Pipeline stage", w: "h", value: p?.stage, options: stageOptions() },
        { name: "tags", label: TAGS_NOTE, w: "h", value: p?.tags.join(", "), placeholder: "VIP, diabetes" },
        { name: "notes", label: "Notes", type: "textarea", value: p?.notes },
      ],
      onSubmit: (v) => {
        v.tags = splitTags(v.tags);
        if (p) Object.assign(p, v);
        else db.patients.push({ id: id(), added: today(), ...v });
        toast(p ? "Patient updated" : "Patient added");
      },
      deleteLabel: "Delete patient",
      onDelete: p && (() => removePatient(p)),
    });
  }
  function removePatient(p) {
    drop("patients", p.id);
    db.appointments = db.appointments.filter((a) => a.patient !== p.id);
    db.messages = db.messages.filter((a) => a.patient !== p.id);
    db.documents = db.documents.filter((a) => a.patient !== p.id);
    if (route()[0] === "patients") location.hash = "#/patients";
    toast("Patient deleted");
  }

  function apptForm(a, date = today(), start = 540) {
    form({
      title: a ? "Edit appointment" : "New appointment",
      note: a ? "Change the time, service or status." : "Book an appointment for a patient.",
      submit: a ? "Save changes" : "Book appointment",
      fields: [
        { name: "patient", label: "Patient", required: true, value: a?.patient, options: patientOptions("Select patient") },
        { name: "service", label: "Service", value: a?.service, options: [["", "No service"], ...db.services.filter((s) => s.active || s.id === a?.service).map((s) => [s.id, `${s.name} (${s.min} min)`])] },
        { name: "date", label: "Date", type: "date", required: true, w: "t", value: a?.date || date },
        { name: "time", label: "Time", type: "time", required: true, w: "t", value: hhmm(a?.start ?? start), attrs: 'min="07:00" max="18:45"' },
        { name: "min", label: "Minutes", type: "number", required: true, w: "t", value: a?.min || 30, attrs: 'min="5" max="240"' },
        { name: "status", label: "Status", value: a?.status, options: ["Scheduled", "Completed", "Cancelled", "No-show"].map((s) => [s, s]) },
        { name: "notes", label: "Notes", type: "textarea", value: a?.notes },
      ],
      onSubmit: (v) => {
        const [h, m] = v.time.split(":").map(Number);
        const o = { patient: v.patient, service: v.service, date: v.date, start: h * 60 + m, min: Number(v.min), status: v.status, notes: v.notes };
        if (a) Object.assign(a, o);
        else db.appointments.push({ id: id(), ...o });
        ui.date = v.date;
        toast(a ? "Appointment updated" : "Appointment booked");
      },
      onDelete: a && (() => (drop("appointments", a.id), toast("Appointment deleted"))),
    });
    // Picking a service fills in how long it takes.
    const f = $("form", dialog);
    f.elements.service.onchange = () => {
      const s = by("services", f.elements.service.value);
      if (s) f.elements.min.value = s.min;
    };
  }

  function serviceForm(s) {
    form({
      title: s ? "Edit service" : "Add service",
      note: "Active services show on the booking page.",
      submit: s ? "Save changes" : "Add service",
      fields: [
        { name: "name", label: "Name", required: true, value: s?.name },
        { name: "desc", label: "Description", value: s?.desc },
        { name: "min", label: "Minutes", type: "number", required: true, w: "t", value: s?.min || 30, attrs: 'min="5" max="240"' },
        { name: "price", label: "Price", type: "number", required: true, w: "t", value: s?.price, attrs: 'min="0" step="0.01"' },
        { name: "cur", label: "Currency", w: "t", value: s?.cur, options: [["PHP", "PHP"], ["USD", "USD"]] },
        { name: "active", label: "Status", value: s && !s.active ? "" : "1", options: [["1", "Active"], ["", "Hidden"]] },
      ],
      onSubmit: (v) => {
        Object.assign(v, { min: Number(v.min), price: Number(v.price), active: !!v.active });
        if (s) Object.assign(s, v);
        else db.services.push({ id: id(), ...v });
        toast(s ? "Service updated" : "Service added");
      },
      onDelete: s && (() => (drop("services", s.id), toast("Service deleted"))),
    });
  }

  function payForm(i) {
    const left = total(i) - paid(i);
    form({
      title: "Record payment",
      note: "It stays pending until someone verifies it on the Payments page.",
      submit: "Record payment",
      fields: [
        { name: "method", label: "Method", w: "h", options: ["GCash", "Bank transfer", "Cash", "Card"].map((m) => [m, m]) },
        { name: "amount", label: `Amount (${i.cur})`, type: "number", required: true, w: "h", value: left, attrs: `min="0.01" max="${left}" step="0.01"` },
        { name: "ref", label: "Reference no.", placeholder: "GCash ref or bank slip no." },
        { name: "note", label: "Notes", type: "textarea" },
      ],
      onSubmit: (v) => {
        db.payments.unshift({ id: id(), invoice: i.id, date: today(), status: "Pending", method: v.method, ref: v.ref, note: v.note, amount: Number(v.amount) });
        toast("Payment recorded. Verify it on the Payments page.");
      },
    });
  }

  function videoForm(x, stage) {
    form({
      title: x ? "Edit video" : "New video",
      submit: x ? "Save changes" : "Add video",
      fields: [
        { name: "title", label: "Title", required: true, value: x?.title },
        { name: "desc", label: "Description", type: "textarea", value: x?.desc },
        { name: "stage", label: "Stage", w: "h", value: x?.stage || stage, options: VSTAGES.map(([s]) => [s, s]) },
        { name: "date", label: "Publish date", type: "date", w: "h", value: x?.date },
        { name: "tags", label: TAGS_NOTE, value: x?.tags.join(", ") },
      ],
      onSubmit: (v) => {
        v.tags = splitTags(v.tags);
        if (x) Object.assign(x, v);
        else db.videos.push({ id: id(), ...v });
        toast(x ? "Video updated" : "Video added");
      },
      onDelete: x && (() => (drop("videos", x.id), toast("Video deleted"))),
    });
  }

  function stageForm(s) {
    form({
      title: s ? "Edit stage" : "Add stage",
      submit: s ? "Save changes" : "Add stage",
      fields: [
        { name: "name", label: "Name", required: true, value: s?.name },
        { name: "color", label: "Color", type: "color", value: s?.color || "#60a5fa" },
      ],
      onSubmit: (v) => {
        if (s) Object.assign(s, v);
        else db.stages.push({ id: id(), ...v });
      },
    });
  }

  function docForm() {
    form({
      title: "Add document",
      note: "This demo saves the details only. No file is uploaded.",
      submit: "Add document",
      fields: [
        { name: "title", label: "Title", required: true },
        { name: "cat", label: "Type", w: "h", options: CATS.map((c) => [c, c]) },
        { name: "patient", label: "Patient", required: true, w: "h", options: patientOptions("Select patient") },
      ],
      onSubmit: (v) => {
        db.documents.unshift({ id: id(), size: "Sample", date: today(), ...v });
        toast("Document added");
      },
    });
  }

  /* ---------- Screens ---------- */
  const VSTAGES = [["Idea", "#94a3b8"], ["Scripting", "#60a5fa"], ["Recording", "#fbbf24"], ["Editing", "#a78bfa"], ["Published", "#34d399"]];
  const CATS = ["Lab result", "Imaging", "Prescription", "Consent"];
  const CH = { Call: "phone", Note: "note", Email: "mail", SMS: "message", Chat: "message" };
  const NAV = [["patients", "Patients", "patients"], ["appointments", "Appointments", "calendar"], ["pipeline", "Pipeline", "pipeline"], ["invoices", "Invoices", "invoice"], ["payments", "Payments", "payment"], ["services", "Services", "services"]];
  const WORK = [["messages", "Communication", "message"], ["documents", "Clinic documents", "folder"], ["videos", "Video content", "video"]];

  const ui = { q: "", tag: "", page: 0, tab: "Calendar", view: innerWidth < 760 ? "Day" : "Week", date: today(), ptab: "Overview", cat: "All", work: false, menu: false, book: { step: 1 } };
  const route = () => location.hash.replace(/^#\//, "").split("/");
  const head = (title, sub, act = "") => `<div class="head"><div><h1>${title}</h1><p>${sub}</p></div><div class="row noprint">${act}</div></div>`;
  const go = (act, ic, text, data = "") => `<button class="btn go" data-act="${act}" ${data}>${icon(ic)}${text}</button>`;
  const ibtn = (act, ic, label, data = "", cls = "") => `<button class="icon ${cls}" data-act="${act}" ${data} aria-label="${esc(label)}" title="${esc(label)}">${icon(ic)}</button>`;
  const empty = (t) => `<p class="empty">${t}</p>`;
  const missing = (what, href) => `<a class="back" href="#/${href}">${icon("back")}Back to ${href}</a><div class="card">${empty(`This ${what} is no longer here.`)}</div>`;

  function patientRows() {
    const q = ui.q.toLowerCase();
    const digits = q.replace(/[\s-]/g, "");
    const list = sorted().filter((p) => (!ui.tag || p.tags.includes(ui.tag)) && (!q || full(p).toLowerCase().includes(q) || last(p).toLowerCase().includes(q) || p.phone.replace(/[\s-]/g, "").includes(digits)));
    const pages = Math.max(1, Math.ceil(list.length / 12));
    ui.page = Math.min(ui.page, pages - 1);
    const rows = list.slice(ui.page * 12, ui.page * 12 + 12);
    return `<div class="card scroll">${
      rows.length
        ? `<table><thead><tr><th>Name</th><th>Phone</th><th class="hide">Email</th><th>Stage</th><th class="hide">Tags</th><th class="hide"><span class="sr">Edit</span></th></tr></thead><tbody>${rows
            .map((p) => `<tr data-go="#/patients/${p.id}"><td class="name"><a href="#/patients/${p.id}">${esc(last(p))}</a></td><td class="soft">${esc(p.phone)}</td><td class="soft hide">${esc(p.email)}</td><td>${stageTag(p)}</td><td class="hide">${tags(p.tags)}</td><td class="num hide">${ibtn("editPatient", "edit", "Edit " + full(p), `data-id="${p.id}"`)}</td></tr>`)
            .join("")}</tbody></table>`
        : empty("No patients match. Try another name or tag.")
    }</div><div class="pager"><span>Page ${ui.page + 1} of ${pages}</span><span class="row"><button class="btn" data-act="page" data-n="-1" ${ui.page ? "" : "disabled"}>Previous</button><button class="btn" data-act="page" data-n="1" ${ui.page < pages - 1 ? "" : "disabled"}>Next</button></span></div>`;
  }

  const msgList = (list) =>
    list.length
      ? `<div class="stack">${list
          .map((m) => `<div class="card pad item"><div><p class="sm row" style="gap:7px">${icon(CH[m.channel])}<b>${m.channel}</b><span class="soft">${m.dir} · ${esc(full(by("patients", m.patient)))} · ${fmt(m.date)}, ${m.time}</span></p><p style="margin-top:6px">${esc(m.text)}</p></div>${ibtn("delMsg", "trash", "Delete this entry", `data-id="${m.id}"`)}</div>`)
          .join("")}</div>`
      : `<div class="card">${empty("Nothing logged yet.")}</div>`;
  const docList = (list) =>
    list.length
      ? `<div class="stack">${list
          .map((d) => `<div class="card pad item"><div><b>${esc(d.title)}</b><p class="sm soft" style="margin-top:3px"><span class="tag">${d.cat}</span>${esc(full(by("patients", d.patient)))} · ${d.size} · ${fmt(d.date)}</p></div><div class="acts">${ibtn("getDoc", "download", "Download " + d.title, `data-id="${d.id}"`)}${ibtn("delDoc", "trash", "Delete " + d.title, `data-id="${d.id}"`, "red")}</div></div>`)
          .join("")}</div>`
      : `<div class="card">${empty("No documents here yet.")}</div>`;
  const invTable = (list) =>
    `<div class="card scroll">${
      list.length
        ? `<table><thead><tr><th>Invoice</th><th>Patient</th><th>Status</th><th class="hide">Due</th><th class="num">Total</th></tr></thead><tbody>${list
            .map((i) => `<tr data-go="#/invoices/${i.id}"><td class="name"><a href="#/invoices/${i.id}">${i.no}</a></td><td class="soft">${esc(last(by("patients", i.patient)))}</td><td>${status(i.status)}</td><td class="soft hide">${fmt(i.due)}</td><td class="num">${money(total(i), i.cur)}</td></tr>`)
            .join("")}</tbody></table>`
        : empty("No invoices yet.")
    }</div>`;

  /* Appointments that overlap sit side by side. */
  function lanes(list) {
    const out = [];
    let group = [];
    let end = -1;
    const flush = () => {
      const ends = [];
      group.forEach((g) => {
        let l = ends.findIndex((e) => e <= g.a.start);
        if (l < 0) l = ends.length;
        ends[l] = g.a.start + Math.max(g.a.min, 20);
        g.lane = l;
      });
      group.forEach((g) => out.push({ ...g, of: ends.length }));
      group = [];
    };
    [...list].sort((x, y) => x.start - y.start).forEach((a) => {
      if (a.start >= end) flush(), (end = -1);
      group.push({ a });
      end = Math.max(end, a.start + Math.max(a.min, 20));
    });
    flush();
    return out;
  }
  function calendar() {
    const week = ui.view === "Week";
    const start = week ? monday(ui.date) : ui.date;
    const days = Array.from({ length: week ? 7 : 1 }, (_, n) => addDays(start, n));
    const H = 48;
    const title = week ? `${fmt(days[0], { month: "short", day: "numeric" })} to ${fmt(days[6])}` : fmt(ui.date, { weekday: "long", month: "short", day: "numeric", year: "numeric" });
    return `<div class="card"><div class="calbar"><button class="btn" data-act="calToday">Today</button>${ibtn("calMove", "left", week ? "Previous week" : "Previous day", 'data-n="-1"')}${ibtn("calMove", "right", week ? "Next week" : "Next day", 'data-n="1"')}<b style="font-weight:500">${title}</b>
      <div class="tabs">${["Week", "Day"].map((v) => `<button data-act="calView" data-v="${v}" aria-pressed="${ui.view === v}">${v}</button>`).join("")}</div>${go("newAppt", "plus", "New")}</div>
      <div class="scroll"><div class="cal" style="--days:${days.length};--w:${week ? 112 : 0}px"><div class="dh" style="border-left:0"></div>${days
        .map((d) => `<div class="dh ${d === today() ? "now" : ""}">${fmt(d, { weekday: "short" })}<b>${parse(d).getDate()}</b></div>`)
        .join("")}<div class="hours" style="height:${12 * H}px">${Array.from({ length: 11 }, (_, n) => `<span style="top:${(n + 1) * H}px">${clock((n + 8) * 60).replace(":00", "")}</span>`).join("")}</div>${days
        .map(
          (d) =>
            `<div class="day" data-day="${d}">${lanes(db.appointments.filter((a) => a.date === d))
              .map(({ a, lane, of }) => {
                const top = Math.max(0, ((a.start - 420) / 60) * H);
                const p = by("patients", a.patient);
                const s = by("services", a.service);
                const label = `${last(p)}, ${clock(a.start)}${s ? ", " + s.name : ""}, ${a.status}`;
                return `<button class="appt ${esc(a.status)} ${a.min < 40 ? "short" : ""}" data-act="editAppt" data-id="${a.id}" title="${esc(label)}" aria-label="${esc(label)}" style="top:${top}px;height:${Math.max(18, (a.min / 60) * H - 1)}px;left:calc(${(lane / of) * 100}% + 3px);width:calc(${100 / of}% - 6px)"><b>${esc(last(p))}</b><span>${clock(a.start)}${s ? " · " + esc(s.name) : ""}</span></button>`;
              })
              .join("")}</div>`,
        )
        .join("")}</div></div></div><p class="soft sm" style="margin-top:10px">Click an empty spot to book it. Click an appointment to change it.</p>`;
  }

  const board = (cols, kind) =>
    `<div class="board">${cols
      .map(
        (c) => `<section class="col" data-drop="${esc(c.id)}" data-kind="${kind}" aria-label="${esc(c.name)}"><header><span class="dot" style="background:${esc(c.color)}"></span>${esc(c.name)}<span class="n">${c.items.length}</span>${kind === "videos" ? ibtn("newVideo", "plus", "Add a video to " + c.name, `data-stage="${c.name}"`) : ""}</header>
        <div class="cards">${
          c.items
            .map((x) => {
              const move = `<select class="move" data-move="${x.id}" data-kind="${kind}" aria-label="Move to another stage">${cols.map((o) => `<option value="${esc(o.id)}" ${o.id === c.id ? "selected" : ""}>${esc(o.name)}</option>`).join("")}</select>`;
              return kind === "patients"
                ? `<div class="kan" tabindex="0" data-card="${x.id}" data-kind="${kind}" data-open="#/patients/${x.id}"><b>${esc(full(x))}</b><span class="soft sm">${esc(x.phone)}</span>${move}</div>`
                : `<div class="kan" tabindex="0" data-card="${x.id}" data-kind="${kind}"><b>${esc(x.title)}</b><p class="soft sm" style="margin:5px 0">${esc(x.desc)}</p>${tags(x.tags)}${x.date ? `<p class="soft sm" style="margin-top:5px">${fmt(x.date)}</p>` : ""}${move}<div class="foot"><span></span><span>${ibtn("editVideo", "edit", "Edit " + x.title, `data-id="${x.id}"`)}${ibtn("delVideo", "trash", "Delete " + x.title, `data-id="${x.id}"`)}</span></div></div>`;
            })
            .join("") || `<p class="hint">Drop ${kind} here</p>`
        }</div></section>`,
      )
      .join("")}</div>`;

  const screens = {
    patients(pid) {
      if (pid) return patient(pid);
      const all = [...new Set(db.patients.flatMap((p) => p.tags))].sort();
      if (ui.tag && !all.includes(ui.tag)) ui.tag = "";
      return `${head("Patients", `${db.patients.length} patients in Sunrise Family Clinic`, go("newPatient", "plus", "Add patient"))}
        <div class="row" style="margin-bottom:14px"><div class="find">${icon("search")}<input id="q" type="search" placeholder="Search name or phone" aria-label="Search name or phone" value="${esc(ui.q)}" /></div>
        <select id="tag" aria-label="Filter by tag" style="width:160px"><option value="">All tags</option>${all.map((t) => `<option ${t === ui.tag ? "selected" : ""}>${esc(t)}</option>`).join("")}</select></div><div id="rows">${patientRows()}</div>`;
    },
    appointments() {
      const n = db.requests.length;
      const reqs = n
        ? `<div class="stack">${db.requests
            .map((r) => `<div class="card pad item"><div><b>${esc(r.name)}</b> <span class="soft">${fmt(r.date, { weekday: "short", month: "short", day: "numeric" })}, ${clock(r.start)}</span><p class="soft sm" style="margin-top:4px">${esc([by("services", r.service)?.name, r.phone, r.email].filter(Boolean).join(" · "))}</p>${r.note ? `<p class="soft sm" style="margin-top:4px">“${esc(r.note)}”</p>` : ""}</div><div class="acts"><button class="btn" data-act="decline" data-id="${r.id}">${icon("x")}Decline</button>${go("approve", "check", "Approve", `data-id="${r.id}"`)}</div></div>`)
            .join("")}</div>`
        : `<div class="card">${empty('No requests waiting. <a href="#/book" style="text-decoration:underline">Book one as a patient</a> to see it arrive here.')}</div>`;
      return `${head("Appointments", "Manage your schedule and approve public booking requests.", `<a class="btn" href="#/book">${icon("link")}See the booking page</a>`)}
        <div class="tabs">${["Calendar", "Booking requests"].map((t) => `<button data-act="apptTab" data-v="${t}" aria-pressed="${ui.tab === t}">${t}${t === "Calendar" ? "" : ` (${n})`}</button>`).join("")}</div>${ui.tab === "Calendar" ? calendar() : reqs}`;
    },
    pipeline() {
      const known = new Set(db.stages.map((s) => s.id));
      const cols = [...db.stages.map((s) => ({ ...s, items: sorted().filter((p) => p.stage === s.id) })), { id: "", name: "Unassigned", color: "#cbd5e1", items: sorted().filter((p) => !known.has(p.stage)) }];
      return head("Pipeline", "Move patients from one stage to the next.", `<a class="btn" href="#/settings">${icon("settings")}Manage stages</a>`) + board(cols, "patients");
    },
    invoices(iid) {
      if (iid === "new") return newInvoice();
      if (iid) return invoice(iid);
      return head("Invoices", "Billing and payment records.", `<a class="btn go" href="#/invoices/new">${icon("plus")}New invoice</a>`) + invTable(db.invoices);
    },
    payments() {
      const list = db.payments.filter((y) => y.status === "Pending");
      return (
        head("Payments", "Verify pending payments. Verified payments update the invoice balance.") +
        (list.length
          ? `<div class="stack">${list
              .map((y) => {
                const i = by("invoices", y.invoice);
                return `<div class="card pad item"><div><p class="row"><b style="font-size:17px;font-weight:600">${money(y.amount, i.cur)}</b><span class="tag">${esc(y.method)}</span>${y.ref ? `<span class="soft">Ref: ${esc(y.ref)}</span>` : ""}</p><p class="soft sm" style="margin-top:5px">${esc(full(by("patients", i.patient)))} · <a href="#/invoices/${i.id}" style="text-decoration:underline">${i.no}</a></p>${y.note ? `<p class="soft sm" style="margin-top:4px">“${esc(y.note)}”</p>` : ""}</div><div class="acts"><button class="btn" data-act="reject" data-id="${y.id}">${icon("x")}Reject</button>${go("verify", "check", "Verify", `data-id="${y.id}"`)}</div></div>`;
              })
              .join("")}</div>`
          : `<div class="card">${empty("All caught up. No payments are waiting.")}</div>`)
      );
    },
    services() {
      return `${head("Services", "Your clinic's catalog of bookable services.", go("newService", "plus", "Add service"))}<div class="card scroll"><table><thead><tr><th>Name</th><th>Duration</th><th>Price</th><th class="hide">Status</th><th><span class="sr">Edit</span></th></tr></thead><tbody>${db.services
        .map((s) => `<tr><td><b style="font-weight:500">${esc(s.name)}</b><br><span class="soft sm">${esc(s.desc)}</span></td><td class="soft">${s.min} min</td><td>${money(s.price, s.cur)}</td><td class="hide"><span class="tag">${s.active ? "Active" : "Hidden"}</span></td><td class="num">${ibtn("editService", "edit", "Edit " + s.name, `data-id="${s.id}"`)}</td></tr>`)
        .join("")}</tbody></table></div>`;
    },
    messages() {
      const sel = (n, l, o) => `<label>${l}<select name="${n}" ${n === "patient" ? "required" : ""}>${o.map(([v, t]) => `<option value="${esc(v)}">${esc(t)}</option>`).join("")}</select></label>`;
      return `${head("Communication", "A log of every call, note and message. It keeps records only and sends nothing.")}
        <form class="card pad" id="log" style="margin-bottom:16px"><div class="row" style="align-items:flex-end;margin-bottom:12px">${sel("patient", "Patient", patientOptions("Select"))}${sel("channel", "Channel", Object.keys(CH).map((c) => [c, c]))}${sel("dir", "Direction", ["Internal", "Inbound", "Outbound"].map((c) => [c, c]))}</div>
        <label><span class="sr">Entry</span><textarea name="text" required placeholder="Log a note, call summary or message"></textarea></label><div style="text-align:right;margin-top:10px"><button class="btn go">Add entry</button></div></form>${msgList(db.messages)}`;
    },
    documents() {
      const list = db.documents.filter((d) => ui.cat === "All" || d.cat === ui.cat);
      return `${head("Clinic documents", "Clinical documents across your clinic.", go("newDoc", "plus", "Add document"))}<div class="chips">${["All", ...CATS].map((c) => `<button data-act="cat" data-v="${c}" aria-pressed="${ui.cat === c}">${c}</button>`).join("")}</div>${docList(list)}`;
    },
    videos() {
      return head("Video content", "Marketing content, from idea to published.", go("newVideo", "plus", "New video", 'data-stage="Idea"')) + board(VSTAGES.map(([s, color]) => ({ id: s, name: s, color, items: db.videos.filter((v) => v.stage === s) })), "videos");
    },
    settings() {
      return `${head("Settings", "Clinic configuration and preferences.")}<div class="two"><section class="card pad"><h2>Clinic</h2><dl class="facts"><dt>Name</dt><dd>Sunrise Family Clinic</dd><dt>Booking page</dt><dd><a href="#/book" style="text-decoration:underline">Open it</a></dd><dt>Your role</dt><dd>Owner (demo)</dd></dl></section>
        <section class="card pad"><h2>Pipeline stages</h2><p class="soft sm" style="margin:4px 0 12px">Reorder, rename, recolor or add stages. Deleting a stage moves its patients to Unassigned.</p><div class="stack">${db.stages
          .map((s, n) => `<div class="card row" style="padding:6px 10px;flex-wrap:nowrap;gap:4px">${ibtn("stageMove", "up", `Move ${s.name} up`, `data-id="${s.id}" data-n="-1" ${n ? "" : "disabled"}`)}${ibtn("stageMove", "down", `Move ${s.name} down`, `data-id="${s.id}" data-n="1" ${n < db.stages.length - 1 ? "" : "disabled"}`)}<span class="dot" style="background:${esc(s.color)};margin-left:4px"></span><span style="flex:1;min-width:0;overflow-wrap:anywhere">${esc(s.name)}</span><span class="soft sm hide">${db.patients.filter((p) => p.stage === s.id).length} patients</span>${ibtn("editStage", "edit", "Edit " + s.name, `data-id="${s.id}"`)}${ibtn("delStage", "trash", "Delete " + s.name, `data-id="${s.id}"`, "red")}</div>`)
          .join("")}<div><button class="btn" data-act="newStage">${icon("plus")}Add stage</button></div></div></section></div>`;
    },
  };

  function patient(pid) {
    const p = by("patients", pid);
    if (!p) return missing("patient", "patients");
    const mine = (l) => db[l].filter((x) => x.patient === pid);
    const appts = mine("appointments").sort((a, b) => (a.date + hhmm(a.start) < b.date + hhmm(b.start) ? 1 : -1));
    const fact = (k, v) => `<div><dt>${k}</dt><dd>${esc(v || "Not set")}</dd></div>`;
    const tabs = {
      Overview: () => `<div class="two"><section class="card pad"><h2>Contact</h2><dl class="facts">${fact("Phone", p.phone)}${fact("Email", p.email)}${fact("Date of birth", p.dob && fmt(p.dob))}${fact("Sex", p.sex)}${fact("Address", p.address)}</dl></section><section class="card pad"><h2>Notes</h2><p class="soft" style="margin:14px 0">${esc(p.notes || "No notes yet.")}</p><p class="soft sm">Added ${fmt(p.added)}</p></section></div>`,
      Appointments: () => `<div class="card scroll">${appts.length ? `<table><thead><tr><th>Date</th><th>Service</th><th>Status</th><th><span class="sr">Edit</span></th></tr></thead><tbody>${appts.map((a) => `<tr><td>${fmt(a.date)}, ${clock(a.start)}</td><td class="soft">${esc(by("services", a.service)?.name || "No service")}</td><td><span class="tag">${a.status}</span></td><td class="num">${ibtn("editAppt", "edit", "Edit appointment", `data-id="${a.id}"`)}</td></tr>`).join("")}</tbody></table>` : empty("No appointments yet.")}</div>`,
      Invoices: () => invTable(mine("invoices")),
      Messages: () => msgList(mine("messages")),
      Documents: () => docList(mine("documents")),
    };
    return `<a class="back" href="#/patients">${icon("back")}Back to patients</a><div class="head"><div><h1>${esc(full(p))}</h1><p>${[p.sex, p.dob && age(p.dob) + " years old"].filter(Boolean).join(" · ")} ${stageTag(p)}</p><div style="margin-top:8px">${tags(p.tags)}</div></div><div class="row"><button class="btn" data-act="exportPatient" data-id="${p.id}">${icon("download")}Export</button><button class="btn" data-act="editPatient" data-id="${p.id}">${icon("edit")}Edit</button></div></div>
      <div class="tabs">${Object.keys(tabs).map((t) => `<button data-act="ptab" data-v="${t}" aria-pressed="${ui.ptab === t}">${t}</button>`).join("")}</div>${tabs[ui.ptab]()}`;
  }

  function invoice(iid) {
    const i = by("invoices", iid);
    if (!i) return missing("invoice", "invoices");
    const p = by("patients", i.patient);
    const t = total(i);
    const pd = paid(i);
    const pays = db.payments.filter((y) => y.invoice === iid);
    const open = !["Paid", "Void"].includes(i.status);
    return `<a class="back noprint" href="#/invoices">${icon("back")}Back to invoices</a><div class="head noprint"><div class="row"><h1>${i.no}</h1>${status(i.status)}</div><div class="row"><button class="btn" data-act="print">${icon("print")}Print</button>${open ? `<button class="btn" data-act="void" data-id="${iid}">${icon("ban")}Void</button>${i.status === "Draft" ? `<button class="btn" data-act="sent" data-id="${iid}">Mark as sent</button>` : ""}${go("pay", "card", "Record payment", `data-id="${iid}"`)}` : ""}</div></div>
      <section class="card bill"><div class="top"><div><h2 style="font-size:20px;font-weight:600">Sunrise Family Clinic</h2><p class="soft">Invoice</p></div><div><p>${i.no}</p><p class="soft">Issued ${fmt(i.issued)}</p>${i.due ? `<p class="soft">Due ${fmt(i.due)}</p>` : ""}</div></div>
      <p class="soft sm">Bill to</p><p style="font-weight:500">${esc(full(p))}</p><p class="soft">${esc(p?.email)}</p><p class="soft">${esc(p?.phone)}</p>
      <div class="scroll" style="margin-top:18px"><table><thead><tr><th>Description</th><th class="num">Qty</th><th class="num">Unit price</th><th class="num">Amount</th></tr></thead><tbody>${i.items.map((l) => `<tr><td>${esc(l.desc)}</td><td class="num">${l.qty}</td><td class="num">${money(l.price, i.cur)}</td><td class="num">${money(l.qty * l.price, i.cur)}</td></tr>`).join("")}</tbody></table></div>
      <dl class="sum"><dt class="soft">Subtotal</dt><dd>${money(t - i.tax, i.cur)}</dd><dt class="soft">Tax</dt><dd>${money(i.tax, i.cur)}</dd><dt class="t">Total</dt><dd class="t">${money(t, i.cur)}</dd><dt class="soft">Paid</dt><dd>${money(pd, i.cur)}</dd><dt>Balance</dt><dd><b>${money(t - pd, i.cur)}</b></dd></dl>${i.notes ? `<p class="soft" style="margin-top:14px">${esc(i.notes)}</p>` : ""}</section>
      <section class="card pad" style="margin-top:16px"><h2>Payments</h2>${pays.length ? `<div class="scroll"><table><thead><tr><th>Date</th><th>Method</th><th class="hide">Reference</th><th>Status</th><th class="num">Amount</th></tr></thead><tbody>${pays.map((y) => `<tr><td class="soft">${fmt(y.date)}</td><td>${esc(y.method)}</td><td class="soft hide">${esc(y.ref || "None")}</td><td>${status(y.status)}</td><td class="num">${money(y.amount, i.cur)}</td></tr>`).join("")}</tbody></table></div>` : empty("No payments yet.")}</section>`;
  }

  /* New invoice keeps its draft here while the page redraws. */
  let draft;
  const blankDraft = () => ({ patient: "", due: addDays(today(), 7), cur: "PHP", tax: 0, status: "Sent", notes: "", items: [{ desc: "", qty: 1, price: "" }] });
  function newInvoice() {
    draft ||= blankDraft();
    const d = draft;
    const opt = (v, t, s) => `<option value="${esc(v)}" ${v === s ? "selected" : ""}>${esc(t)}</option>`;
    return `<a class="back" href="#/invoices">${icon("back")}Back to invoices</a><div class="head"><h1>New invoice</h1></div><form id="inv" class="new"><div class="stack"><div class="card pad row" style="align-items:flex-end"><label style="flex:2 1 180px">Patient *<select name="patient" required>${patientOptions("Select patient").map(([v, t]) => opt(v, t, d.patient)).join("")}</select></label><label style="flex:1 1 130px">Due date<input type="date" name="due" value="${d.due}" /></label><label style="flex:1 1 80px">Currency<select name="cur">${opt("PHP", "PHP", d.cur)}${opt("USD", "USD", d.cur)}</select></label></div>
      <div class="card pad"><div class="row" style="justify-content:space-between;margin-bottom:12px"><h2>Line items</h2><select id="addSvc" aria-label="Add from a service" style="width:200px"><option value="">Add from service</option>${db.services.map((s) => opt(s.id, s.name, "")).join("")}</select></div>${d.items
        .map((l, n) => `<div class="line"><input data-line="${n}" data-f="desc" required aria-label="Description" placeholder="Description" value="${esc(l.desc)}" /><input data-line="${n}" data-f="qty" type="number" min="1" required aria-label="Quantity" value="${l.qty}" /><input data-line="${n}" data-f="price" type="number" min="0" step="0.01" required aria-label="Unit price" placeholder="0.00" value="${l.price}" />${ibtn("delLine", "trash", "Remove line", `type="button" data-n="${n}" ${d.items.length > 1 ? "" : "disabled"}`)}</div>`)
        .join("")}<button class="btn" type="button" data-act="addLine">${icon("plus")}Add line</button></div><label>Notes<textarea name="notes">${esc(d.notes)}</textarea></label></div>
      <aside class="card pad"><h2>Summary</h2><dl class="sum" style="width:auto"><dt class="soft">Subtotal</dt><dd id="subt"></dd><dt class="soft"><label for="tax" style="font-weight:400">Tax</label></dt><dd><input id="tax" name="tax" type="number" min="0" step="0.01" value="${d.tax}" style="width:90px;text-align:right" /></dd><dt class="t">Total</dt><dd class="t" id="tot"></dd></dl><label style="margin:14px 0">Status<select name="status">${opt("Sent", "Sent", d.status)}${opt("Draft", "Draft", d.status)}</select></label><button class="btn go" style="width:100%">Create invoice</button></aside></form>`;
  }
  function invSum() {
    if (!$("#subt")) return;
    const sub = draft.items.reduce((n, l) => n + Number(l.qty) * Number(l.price), 0);
    $("#subt").textContent = money(sub, draft.cur);
    $("#tot").textContent = money(sub + Number(draft.tax), draft.cur);
  }

  /* ---------- Public booking page ---------- */
  function booking() {
    const b = ui.book;
    const s = by("services", b.service);
    const steps = `<ol class="steps">${["Service", "Date and time", "Your details"].map((t, n) => `<li class="${b.step > n ? "on" : ""}" ${b.step === n + 1 ? 'aria-current="step"' : ""}><i>${n + 1}</i>${t}</li>`).join("")}</ol>`;
    let body;
    if (b.step === 4)
      body = `<div class="card pad" style="text-align:center;padding:28px"><h2 style="font-size:18px">Request sent</h2><p class="soft" style="margin:8px 0 18px">${esc(s?.name)} on ${fmt(b.date)} at ${clock(b.start)}. The clinic will confirm it.</p><div class="row" style="justify-content:center"><button class="btn go" data-act="seeRequest">See it on the clinic side</button><button class="btn" data-act="bookAgain">Book another</button></div></div>`;
    else if (b.step === 1 || !s)
      body = `${steps}<div class="stack">${db.services.filter((x) => x.active).map((x) => `<button class="pick" data-act="bookService" data-id="${x.id}"><span><b>${esc(x.name)}</b><br><span class="soft sm">${esc(x.desc)}<br>${x.min} min</span></span><b>${money(x.price, x.cur)}</b></button>`).join("")}</div>`;
    else if (b.step === 2) {
      const now = new Date();
      const mins = now.getHours() * 60 + now.getMinutes();
      const busy = (t) => db.appointments.some((a) => a.date === b.date && !["Cancelled", "No-show"].includes(a.status) && t < a.start + a.min && a.start < t + s.min);
      const times = Array.from({ length: 16 }, (_, n) => 540 + n * 30).filter((t) => t + s.min <= 1020 && (b.date !== today() || t > mins) && !busy(t));
      body = `${steps}<button class="back" style="border:0;background:none;padding:0" data-act="bookBack">${icon("back")}${esc(s.name)}</button><h2>Pick a date</h2><div class="dates">${Array.from({ length: 14 }, (_, n) => addDays(today(), n)).map((d) => `<button data-act="bookDate" data-v="${d}" aria-pressed="${b.date === d}">${fmt(d, { weekday: "short" })}<b>${parse(d).getDate()}</b>${fmt(d, { month: "short" })}</button>`).join("")}</div>${b.date ? `<h2 style="margin-top:10px">Pick a time</h2>${times.length ? `<div class="times">${times.map((t) => `<button class="btn" data-act="bookTime" data-v="${t}">${clock(t)}</button>`).join("")}</div>` : `<p class="soft" style="margin-top:8px">No times left that day. Please pick another.</p>`}` : ""}`;
    } else
      body = `${steps}<button class="back" style="border:0;background:none;padding:0" data-act="bookBack">${icon("back")}${esc(s.name)}, ${fmt(b.date, { month: "short", day: "numeric" })}, ${clock(b.start)}</button><form id="bookForm" class="stack"><p class="soft sm">This is a demo. Use a made-up name and number.</p><label>Full name *<input name="name" required value="Demo Patient" /></label><label>Phone *<input name="phone" required value="+639170000000" /></label><label>Email<input name="email" type="email" /></label><label>Note<textarea name="note"></textarea></label><button class="btn go">Request appointment</button></form>`;
    return `<div class="book"><div class="brand"><span class="mark">${icon("services")}</span><div>Sunrise Family Clinic<small>Book an appointment</small></div></div>${body}<p class="soft sm" style="text-align:center;margin-top:28px"><a href="#/appointments" style="text-decoration:underline">Back to the clinic side</a></p></div>`;
  }

  /* ---------- Draw ---------- */
  let lastRoute;
  function render() {
    const [r, sub] = route();
    const app = $("#app");
    if (r === "book") {
      app.innerHTML = booking();
      document.title = "Book an appointment · ClinicFlow demo";
    } else {
      const cur = screens[r] ? r : "patients";
      const link = ([k, t, ic]) => `<a href="#/${k}" ${cur === k ? 'aria-current="page"' : ""}>${icon(ic)}${t}</a>`;
      const inWork = WORK.some(([k]) => k === cur);
      const openWork = ui.work || inWork;
      const board = $(".board", app)?.scrollLeft;
      app.innerHTML = `<div class="shell"><aside class="side ${ui.menu ? "open" : ""}"><div class="brand"><span class="mark">${icon("services")}</span><div>Sunrise Family Clinic<small>ClinicFlow</small></div><button class="menu" data-act="menu" aria-label="Menu" aria-expanded="${ui.menu}">${icon(ui.menu ? "x" : "menu")}</button></div>
        <nav aria-label="Main">${NAV.map(link).join("")}<button data-act="work" aria-expanded="${openWork}">${icon("work")}My Work${icon(openWork ? "up" : "down")}</button>${openWork ? `<div class="sub">${WORK.map(link).join("")}</div>` : ""}${link(["settings", "Settings", "settings"])}</nav>
        <div class="who"><p><b>Demo, sample data.</b><br>Your changes stay in this browser.</p><button data-act="reset">${icon("reset")}Reset demo</button></div></aside><main>${screens[cur](screens[r] ? sub : "")}</main></div>`;
      document.title = `${$("h1")?.textContent || "ClinicFlow"} · ClinicFlow demo`;
      if (lastRoute === location.hash && board) $(".board", app).scrollLeft = board;
      if (sub === "new") invSum();
    }
    if (lastRoute !== location.hash) scrollTo(0, 0);
    lastRoute = location.hash;
  }

  /* ---------- Actions ---------- */
  const refreshInvoice = (i) => {
    const pd = paid(i);
    if (i.status !== "Void" && pd > 0) i.status = pd >= total(i) ? "Paid" : "Partially paid";
  };
  const acts = {
    menu: () => (ui.menu = !ui.menu),
    work: () => (ui.work = !ui.work),
    reset() {
      db = window.CFSeed();
      draft = null;
      ui.date = today();
      ui.menu = false;
      ui.book = { step: 1 };
      Object.assign(ui, { q: "", tag: "", page: 0, cat: "All" });
      toast("Demo reset");
    },
    page: (d) => (ui.page += Number(d.n)),
    newPatient: () => patientForm(),
    editPatient: (d) => patientForm(by("patients", d.id)),
    ptab: (d) => (ui.ptab = d.v),
    exportPatient(d) {
      const p = by("patients", d.id);
      const of = (l) => db[l].filter((x) => x.patient === p.id);
      file(`${p.first}-${p.last}.json`.replace(/[^\w.-]+/g, "-"), JSON.stringify({ note: "Made-up demo data", patient: p, appointments: of("appointments"), invoices: of("invoices"), messages: of("messages"), documents: of("documents") }, null, 2));
      toast("Patient file downloaded");
    },
    apptTab: (d) => (ui.tab = d.v),
    calToday: () => (ui.date = today()),
    calMove: (d) => (ui.date = addDays(ui.date, d.n * (ui.view === "Week" ? 7 : 1))),
    calView: (d) => (ui.view = d.v),
    newAppt: () => apptForm(null, ui.view === "Day" ? ui.date : today()),
    editAppt: (d) => apptForm(by("appointments", d.id)),
    approve(d) {
      const r = by("requests", d.id);
      const s = by("services", r.service);
      let p = db.patients.find((x) => x.phone === r.phone && full(x).toLowerCase() === r.name.toLowerCase());
      if (!p) {
        const parts = r.name.trim().split(/\s+/);
        const l = parts.length > 1 ? parts.pop() : "";
        p = { id: id(), first: parts.join(" "), last: l, sex: "", dob: "", address: "", stage: db.stages.find((x) => x.name === "Consultation Booked")?.id || "", tags: ["new"], notes: "", phone: r.phone, email: r.email, added: today() };
        db.patients.push(p);
      }
      db.appointments.push({ id: id(), date: r.date, start: r.start, min: s?.min || 30, patient: p.id, service: r.service, status: "Scheduled", notes: r.note });
      drop("requests", r.id);
      ui.date = r.date;
      toast(`Approved. ${r.name} is on the calendar.`);
    },
    decline: (d) => (drop("requests", d.id), toast("Request declined")),
    print: () => print(),
    void: (d) => {
      by("invoices", d.id).status = "Void";
      db.payments.forEach((y) => y.invoice === d.id && y.status === "Pending" && (y.status = "Rejected"));
      toast("Invoice voided");
    },
    sent: (d) => ((by("invoices", d.id).status = "Sent"), toast("Marked as sent")),
    pay: (d) => payForm(by("invoices", d.id)),
    verify(d) {
      const y = by("payments", d.id);
      y.status = "Verified";
      const i = by("invoices", y.invoice);
      refreshInvoice(i);
      toast(`Verified. ${i.no} is now ${i.status.toLowerCase()}.`);
    },
    reject: (d) => ((by("payments", d.id).status = "Rejected"), toast("Payment rejected")),
    newService: () => serviceForm(),
    editService: (d) => serviceForm(by("services", d.id)),
    delMsg: (d) => (drop("messages", d.id), toast("Entry deleted")),
    cat: (d) => (ui.cat = d.v),
    newDoc: () => docForm(),
    getDoc(d) {
      const x = by("documents", d.id);
      file(x.title.replace(/[^\w.-]+/g, "-") + ".txt", `${x.title}\n\nThis is a sample file from the ClinicFlow demo.`);
    },
    delDoc: (d) => (drop("documents", d.id), toast("Document deleted")),
    newVideo: (d) => videoForm(null, d.stage),
    editVideo: (d) => videoForm(by("videos", d.id)),
    delVideo: (d) => (drop("videos", d.id), toast("Video deleted")),
    newStage: () => stageForm(),
    editStage: (d) => stageForm(by("stages", d.id)),
    delStage(d) {
      db.patients.forEach((p) => p.stage === d.id && (p.stage = ""));
      drop("stages", d.id);
      toast("Stage deleted");
    },
    stageMove(d) {
      const n = db.stages.findIndex((s) => s.id === d.id);
      const [s] = db.stages.splice(n, 1);
      db.stages.splice(n + Number(d.n), 0, s);
    },
    addLine: () => draft.items.push({ desc: "", qty: 1, price: "" }),
    delLine: (d) => draft.items.splice(Number(d.n), 1),
    bookService: (d) => (ui.book = { step: 2, service: d.id }),
    bookDate: (d) => (ui.book.date = d.v),
    bookTime: (d) => Object.assign(ui.book, { start: Number(d.v), step: 3 }),
    bookBack: () => ui.book.step--,
    bookAgain: () => (ui.book = { step: 1 }),
    seeRequest() {
      ui.book = { step: 1 };
      ui.tab = "Booking requests";
      location.hash = "#/appointments";
    },
  };
  const move = (kind, cardId, to) => {
    const x = by(kind, cardId);
    if (!x || x.stage === to) return;
    x.stage = to;
    save();
    render();
    $(`[data-card="${cardId}"]`)?.focus({ preventScroll: true });
    toast(`${kind === "patients" ? full(x) : x.title} moved to ${kind === "patients" ? stageOf(x)?.name || "Unassigned" : to}`);
  };

  let justDragged = false;
  document.addEventListener("click", (e) => {
    if (justDragged) return void (justDragged = false);
    const b = e.target.closest("[data-act]");
    if (b) {
      const { act, id: i, n, v } = b.dataset;
      acts[act](b.dataset);
      if (dialog.open) return;
      save();
      render();
      // Keep keyboard focus on the same control after the redraw.
      const same = [...document.querySelectorAll(`[data-act="${act}"]`)].find((x) => x.dataset.id === i && x.dataset.n === n && x.dataset.v === v);
      same?.focus({ preventScroll: true });
      return;
    }
    if (e.target.closest("a, select, input, textarea, dialog")) {
      if (e.target.closest(".side a")) {
        ui.menu = false;
        if (e.target.closest("a").getAttribute("href") === location.hash) render();
      }
      return;
    }
    const open = e.target.closest("[data-go], [data-open]");
    if (open) return void (location.hash = open.dataset.go || open.dataset.open);
    const day = e.target.closest(".day");
    if (day) {
      const m = 420 + Math.floor((e.clientY - day.getBoundingClientRect().top) / 24) * 30;
      apptForm(null, day.dataset.day, Math.min(m, 1110));
    }
  });
  document.addEventListener("keydown", (e) => {
    const c = e.target;
    if (!c.matches?.("[data-card]")) return;
    if (e.key === "Enter" && c.dataset.open) location.hash = c.dataset.open;
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const cols = [...document.querySelectorAll("[data-drop]")];
    const next = cols[cols.indexOf(c.closest("[data-drop]")) + step];
    if (next) move(c.dataset.kind, c.dataset.card, next.dataset.drop);
  });

  document.addEventListener("input", (e) => {
    const t = e.target;
    if (t.id === "q") {
      ui.q = t.value.trim();
      ui.page = 0;
      $("#rows").innerHTML = patientRows();
    }
    if (t.form?.id === "inv") {
      if (t.dataset.line) draft.items[t.dataset.line][t.dataset.f] = t.value;
      else if (t.name) draft[t.name] = t.value;
      invSum();
    }
  });
  document.addEventListener("change", (e) => {
    const t = e.target;
    if (t.id === "tag") {
      ui.tag = t.value;
      ui.page = 0;
      $("#rows").innerHTML = patientRows();
    }
    if (t.dataset.move) move(t.dataset.kind, t.dataset.move, t.value);
    if (t.id === "addSvc" && t.value) {
      const s = by("services", t.value);
      const l = { desc: s.name, qty: 1, price: s.price };
      if (draft.items.length === 1 && !draft.items[0].desc) draft.items = [l];
      else draft.items.push(l);
      if (draft.items.length === 1) draft.cur = s.cur;
      else if (draft.cur !== s.cur) toast(`${s.name} is priced in ${s.cur}. Please check the amount.`);
      render();
    }
  });
  document.addEventListener("submit", (e) => {
    const f = e.target;
    if (!["log", "inv", "bookForm"].includes(f.id)) return;
    e.preventDefault();
    const v = Object.fromEntries(new FormData(f));
    for (const k in v) v[k] = String(v[k]).trim();
    if (f.id === "log") {
      if (!v.text) return toast("Please write something first.");
      const n = new Date();
      db.messages.unshift({ id: id(), date: today(), time: clock(n.getHours() * 60 + n.getMinutes()), ...v });
      toast("Entry added");
    }
    if (f.id === "inv") {
      const items = draft.items.map((l) => ({ desc: l.desc.trim(), qty: Number(l.qty), price: Number(l.price) }));
      if (items.some((l) => !l.desc)) return toast("Please describe every line.");
      const num = Math.max(0, ...db.invoices.map((i) => Number(i.no.split("-")[2]))) + 1;
      const i = { id: id(), no: `INV-${today().slice(0, 4)}-${String(num).padStart(5, "0")}`, patient: v.patient, status: v.status, issued: today(), due: v.due, cur: v.cur, tax: Number(v.tax), notes: v.notes, items };
      db.invoices.unshift(i);
      draft = null;
      save();
      toast(`${i.no} created`);
      location.hash = `#/invoices/${i.id}`;
      return;
    }
    if (f.id === "bookForm") {
      if (!v.name || !v.phone) return toast("Please add a name and phone number.");
      db.requests.push({ id: id(), ...v, service: ui.book.service, date: ui.book.date, start: ui.book.start });
      ui.book.step = 4;
    }
    save();
    render();
  });

  /* Drag with a mouse or pen. On touch screens each card has a stage menu instead. */
  let drag;
  document.addEventListener("pointerdown", (e) => {
    const c = e.target.closest(".kan");
    justDragged = false;
    if (!c || e.button || e.pointerType === "touch" || e.target.closest("button, select, a")) return;
    drag = { c, x: e.clientX, y: e.clientY };
  });
  document.addEventListener("pointermove", (e) => {
    if (!drag) return;
    if (!drag.ghost) {
      if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 6) return;
      const r = drag.c.getBoundingClientRect();
      drag.dx = drag.x - r.left;
      drag.dy = drag.y - r.top;
      drag.ghost = drag.c.cloneNode(true);
      drag.ghost.classList.add("ghost");
      drag.ghost.removeAttribute("data-card");
      drag.ghost.style.width = r.width + "px";
      document.body.append(drag.ghost);
      drag.c.classList.add("dragging");
    }
    drag.ghost.style.left = e.clientX - drag.dx + "px";
    drag.ghost.style.top = e.clientY - drag.dy + "px";
    const b = $(".board");
    const r = b.getBoundingClientRect();
    if (e.clientX > r.right - 50) b.scrollLeft += 14;
    if (e.clientX < r.left + 50) b.scrollLeft -= 14;
    const over = document.elementFromPoint(e.clientX, e.clientY)?.closest("[data-drop]");
    document.querySelectorAll(".col.over").forEach((x) => x !== over && x.classList.remove("over"));
    over?.classList.add("over");
    drag.over = over;
  });
  const endDrag = (ok) => {
    if (!drag) return;
    const { c, ghost, over } = drag;
    drag = null;
    if (!ghost) return;
    ghost.remove();
    c.classList.remove("dragging");
    document.querySelectorAll(".col.over").forEach((x) => x.classList.remove("over"));
    justDragged = ok;
    if (ok && over) move(c.dataset.kind, c.dataset.card, over.dataset.drop);
  };
  document.addEventListener("pointerup", () => endDrag(true));
  document.addEventListener("pointercancel", () => endDrag(false));

  addEventListener("hashchange", () => {
    if (dialog.open) dialog.close();
    ui.menu = false;
    if (lastRoute?.split("/").length < 3) ui.ptab = "Overview";
    render();
  });
  render();
})();
