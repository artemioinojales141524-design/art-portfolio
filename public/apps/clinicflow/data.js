/* Made-up sample data. Every date is set from today, so the clinic always looks busy. */
(function () {
  const pad = (n) => String(n).padStart(2, "0");
  const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const addDays = (s, n) => {
    const [y, m, d] = s.split("-").map(Number);
    return iso(new Date(y, m - 1, d + n));
  };
  const monday = (s) => {
    const [y, m, d] = s.split("-").map(Number);
    return addDays(s, -((new Date(y, m - 1, d).getDay() + 6) % 7));
  };
  window.CFDate = { iso, addDays, monday };

  window.CFSeed = function () {
    const today = iso(new Date());
    const mon = monday(today);
    const ago = (n) => addDays(today, -n);

    const stages = [
      { id: "s1", name: "New Inquiry", color: "#94a3b8" },
      { id: "s2", name: "Consultation Booked", color: "#60a5fa" },
      { id: "s3", name: "In Treatment", color: "#34d399" },
      { id: "s4", name: "Follow-up", color: "#fbbf24" },
      { id: "s5", name: "Completed", color: "#a78bfa" },
    ];

    const p = (n, first, last, sex, dob, address, stage, tags, notes) => ({
      id: "p" + n,
      first,
      last,
      sex,
      dob,
      address,
      stage,
      tags,
      notes: notes || "",
      phone: "+6391712345" + pad(n),
      email: `${first}.${last}@example.com`.toLowerCase().replace(/ /g, ""),
      added: ago(20),
    });
    const patients = [
      p(1, "Maria", "Santos", "Female", "1988-03-12", "12 Mabini St, Quezon City", "s1", ["VIP"], "Prefers morning appointments."),
      p(2, "Jose", "Reyes", "Male", "1975-07-30", "44 Rizal Ave, Manila", "s1", ["hypertension"]),
      p(3, "Andrea", "Cruz", "Female", "1992-11-05", "9 Bonifacio Dr, Makati", "s1", ["new"]),
      p(4, "Miguel", "Bautista", "Male", "1965-01-22", "7 Katipunan Rd, Pasig", "s2", ["senior", "diabetes"]),
      p(5, "Sofia", "Garcia", "Female", "1990-09-18", "21 Aurora Blvd, Quezon City", "s2", ["prenatal"]),
      p(6, "Angelo", "dela Cruz", "Male", "1983-05-14", "5 Ortigas Ave, Pasig", "s2", []),
      p(7, "Isabella", "Ramos", "Female", "1998-02-27", "88 Taft Ave, Manila", "s3", []),
      p(8, "Gabriel", "Mendoza", "Male", "1970-12-02", "3 Shaw Blvd, Mandaluyong", "s3", ["hypertension"]),
      p(9, "Camille", "Torres", "Female", "1995-06-21", "17 EDSA, Quezon City", "s3", ["VIP", "asthma"]),
      p(10, "Rafael", "Villanueva", "Male", "1961-08-08", "2 Roxas Blvd, Pasay", "s4", ["senior"]),
      p(11, "Bianca", "Aquino", "Female", "2001-04-19", "63 Espana Blvd, Manila", "s4", ["new"]),
      p(12, "Diego", "Castillo", "Male", "1987-10-11", "29 Timog Ave, Quezon City", "s4", []),
      p(13, "Patricia", "Flores", "Female", "1979-03-03", "40 Kalayaan Ave, Makati", "s5", ["diabetes"]),
      p(14, "Enrique", "Domingo", "Male", "1968-07-25", "11 Julia Vargas, Pasig", "s5", ["senior"]),
      p(15, "Louise", "Navarro", "Female", "1993-12-30", "8 McKinley Rd, Taguig", "s5", ["VIP"]),
    ];

    const services = [
      { id: "v1", name: "Annual Physical Exam", desc: "Comprehensive yearly check-up.", min: 60, price: 2500, cur: "PHP", active: true },
      { id: "v2", name: "ECG", desc: "Electrocardiogram with reading.", min: 30, price: 1200, cur: "PHP", active: true },
      { id: "v3", name: "Follow-up Visit", desc: "Short follow-up appointment.", min: 15, price: 500, cur: "PHP", active: true },
      { id: "v4", name: "General Consultation", desc: "Standard doctor consultation.", min: 30, price: 800, cur: "PHP", active: true },
      { id: "v5", name: "Lab Result Review", desc: "Review and interpret lab results.", min: 15, price: 400, cur: "PHP", active: true },
      { id: "v6", name: "Teleconsultation", desc: "Video consultation (international).", min: 20, price: 30, cur: "USD", active: true },
    ];

    let an = 0;
    const a = (day, h, m, pat, svc) => {
      const date = addDays(mon, day);
      return {
        id: "a" + ++an,
        date,
        start: h * 60 + m,
        min: services.find((s) => s.id === svc).min,
        patient: "p" + pat,
        service: svc,
        status: date < today ? "Completed" : "Scheduled",
        notes: "",
      };
    };
    const appointments = [
      a(0, 9, 0, 3, "v2"), a(0, 11, 0, 4, "v4"), a(0, 14, 0, 5, "v1"),
      a(1, 9, 30, 6, "v5"), a(1, 13, 0, 7, "v6"),
      a(2, 8, 0, 8, "v4"), a(2, 10, 0, 9, "v3"), a(2, 15, 0, 10, "v2"),
      a(3, 9, 0, 11, "v4"), a(3, 11, 0, 12, "v1"),
      a(4, 10, 0, 13, "v3"), a(4, 13, 30, 14, "v4"),
      a(5, 9, 0, 15, "v5"), a(5, 10, 30, 1, "v6"),
      a(7, 9, 0, 2, "v2"), a(8, 10, 0, 3, "v4"), a(9, 14, 0, 4, "v3"), a(11, 9, 30, 5, "v1"),
    ];

    const requests = [
      { id: "r1", name: "Nathaniel Ocampo", phone: "+639181112201", email: "nathaniel.ocampo@example.com", service: "v4", date: addDays(today, 2), start: 600, note: "First visit, general check-up." },
      { id: "r2", name: "Grace Salvador", phone: "+639181112202", email: "", service: "v3", date: addDays(today, 3), start: 780, note: "Follow-up on lab results." },
      { id: "r3", name: "Oliver Panganiban", phone: "+639181112203", email: "oliver.p@example.com", service: "v2", date: addDays(today, 4), start: 930, note: "" },
    ];

    const issued = ago(8);
    const no = (n) => `INV-${issued.slice(0, 4)}-${String(n).padStart(5, "0")}`;
    const inv = (n, pat, status, due, cur, desc, price) => ({
      id: "i" + n, no: no(n), patient: "p" + pat, status, issued, due, cur, tax: 0, notes: "",
      items: [{ desc, qty: 1, price }],
    });
    const invoices = [
      inv(1, 1, "Paid", ago(5), "PHP", "General Consultation", 800),
      inv(2, 3, "Paid", ago(4), "PHP", "ECG", 1200),
      inv(3, 5, "Partially paid", addDays(today, 4), "PHP", "Annual Physical Exam", 2500),
      inv(4, 7, "Sent", addDays(today, 6), "USD", "Teleconsultation", 30),
      inv(5, 2, "Draft", "", "PHP", "Follow-up Visit", 500),
      inv(6, 6, "Void", ago(2), "PHP", "Lab Result Review", 400),
    ];
    const payments = [
      { id: "y1", invoice: "i1", date: ago(6), method: "GCash", ref: "GC-8842-1190", status: "Verified", amount: 800, note: "" },
      { id: "y2", invoice: "i2", date: ago(5), method: "Bank transfer", ref: "BDO-559210", status: "Verified", amount: 1200, note: "" },
      { id: "y3", invoice: "i3", date: ago(3), method: "GCash", ref: "GC-2231-7788", status: "Verified", amount: 1000, note: "" },
      { id: "y4", invoice: "i3", date: ago(1), method: "GCash", ref: "GC-9930-1122", status: "Pending", amount: 900, note: "Second installment, awaiting review." },
      { id: "y5", invoice: "i5", date: ago(1), method: "Bank transfer", ref: "BPI-778812", status: "Pending", amount: 500, note: "Bank transfer, awaiting review." },
    ];

    const messages = [
      { id: "m1", channel: "Call", dir: "Inbound", patient: "p13", date: ago(1), time: "9:48 AM", text: "Patient called to reschedule. Handled, new slot booked." },
      { id: "m2", channel: "Note", dir: "Internal", patient: "p9", date: ago(2), time: "11:48 AM", text: "Asthma action plan reviewed during visit." },
      { id: "m3", channel: "Email", dir: "Outbound", patient: "p8", date: ago(3), time: "11:48 AM", text: "Sent hypertension management guide and next steps." },
      { id: "m4", channel: "SMS", dir: "Outbound", patient: "p5", date: ago(4), time: "11:48 AM", text: "Your prenatal check-up is scheduled. Please arrive 10 minutes early." },
      { id: "m5", channel: "Note", dir: "Internal", patient: "p1", date: ago(5), time: "11:48 AM", text: "Patient requested lab copies be emailed." },
      { id: "m6", channel: "Call", dir: "Outbound", patient: "p1", date: ago(6), time: "11:48 AM", text: "Reminder call for tomorrow's appointment. Confirmed." },
    ];

    const documents = [
      { id: "d1", title: "CBC Lab Result", cat: "Lab result", patient: "p3", size: "180 KB", date: ago(1) },
      { id: "d2", title: "Prenatal Ultrasound", cat: "Imaging", patient: "p5", size: "500 KB", date: ago(1) },
      { id: "d3", title: "Prescription for Amlodipine", cat: "Prescription", patient: "p8", size: "64 KB", date: ago(2) },
      { id: "d4", title: "Consent Form", cat: "Consent", patient: "p1", size: "40 KB", date: ago(3) },
    ];

    const videos = [
      { id: "x1", stage: "Idea", title: "5 Signs You Should See a Doctor", desc: "Educational short for social media.", tags: ["education", "social"], date: "" },
      { id: "x2", stage: "Scripting", title: "Managing Hypertension at Home", desc: "Tips for patients with high blood pressure.", tags: ["hypertension", "education"], date: "" },
      { id: "x3", stage: "Recording", title: "Clinic Tour", desc: "Walkthrough of Sunrise Family Clinic facilities.", tags: ["brand", "tour"], date: "" },
      { id: "x4", stage: "Editing", title: "Flu Season Prep", desc: "What to do before flu season hits.", tags: ["seasonal", "prevention"], date: "" },
      { id: "x5", stage: "Published", title: "Meet Dr. Santos", desc: "Introduction to our lead physician.", tags: ["brand", "team"], date: ago(12) },
      { id: "x6", stage: "Published", title: "Why Annual Physicals Matter", desc: "Promoting preventive care.", tags: ["prevention", "education"], date: ago(5) },
    ];

    return { seeded: today, next: 100, stages, patients, services, appointments, requests, invoices, payments, messages, documents, videos };
  };
})();
