/* Poultry Supply POS & Inventory — vanilla JS, data persisted in localStorage */
"use strict";

const STORE_KEY = "poultryPOS.v1";
const peso = (n) => "₱" + (Number(n) || 0).toLocaleString("en-PH", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));
const dayKey = (d) => {
  const dt = new Date(d);
  return dt.getFullYear() + "-" + String(dt.getMonth() + 1).padStart(2, "0") + "-" + String(dt.getDate()).padStart(2, "0");
};
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------------- data ---------------- */
let db = load();

function load() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) { /* corrupted storage — reseed */ }
  const seeded = seed();
  localStorage.setItem(STORE_KEY, JSON.stringify(seeded));
  return seeded;
}
function save() { localStorage.setItem(STORE_KEY, JSON.stringify(db)); }

function seed() {
  const products = [
    { id: 1, name: "Darak (Rice Bran)", category: "Rice By-products", unit: "kg",   cost: 14,  price: 20,  stock: 10,  low: 25 },
    { id: 2, name: "Broiler Feeds",     category: "Feeds",            unit: "kg",   cost: 32,  price: 42,  stock: 180, low: 40 },
    { id: 3, name: "Starter Feeds",     category: "Feeds",            unit: "kg",   cost: 34,  price: 45,  stock: 22,  low: 30 },
    { id: 4, name: "Layer Mash",        category: "Feeds",            unit: "kg",   cost: 28,  price: 38,  stock: 140, low: 40 },
    { id: 5, name: "Grower Pellets",    category: "Feeds",            unit: "kg",   cost: 30,  price: 40,  stock: 95,  low: 30 },
    { id: 6, name: "Corn Grits",        category: "Feeds",            unit: "kg",   cost: 22,  price: 30,  stock: 200, low: 50 },
    { id: 7, name: "Day-old Chicks",    category: "Livestock",        unit: "pc",   cost: 38,  price: 55,  stock: 60,  low: 20 },
    { id: 8, name: "Vitamins (B-Complex)", category: "Medicine & Vitamins", unit: "sachet", cost: 18, price: 28, stock: 75, low: 15 },
    { id: 9, name: "Antibiotic Soluble Powder", category: "Medicine & Vitamins", unit: "sachet", cost: 35, price: 50, stock: 40, low: 10 },
    { id: 10, name: "Feeding Trough",   category: "Supplies",         unit: "pc",   cost: 65,  price: 95,  stock: 25,  low: 8 },
    { id: 11, name: "Waterer (1 gal)",  category: "Supplies",         unit: "pc",   cost: 80,  price: 120, stock: 18,  low: 6 },
    { id: 12, name: "Rice Hull",        category: "Rice By-products", unit: "sack", cost: 25,  price: 40,  stock: 55,  low: 15 },
  ];

  // ~2 months of demo sales so charts and deltas have data
  const transactions = [];
  const restocks = [];
  let txId = 1000;
  const now = new Date();
  let rnd = 42;
  const rand = () => { rnd = (rnd * 1103515245 + 12345) % 2147483648; return rnd / 2147483648; };

  for (let back = 63; back >= 0; back--) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - back);
    // weekly bell-ish volume: busier midweek, quieter Sundays
    const dow = d.getDay();
    const base = dow === 0 ? 2 : dow === 3 || dow === 4 ? 9 : 6;
    const count = Math.max(1, Math.round(base + (rand() - 0.5) * 4));
    for (let i = 0; i < count; i++) {
      const items = [];
      const nItems = 1 + Math.floor(rand() * 3);
      for (let k = 0; k < nItems; k++) {
        const p = products[Math.floor(rand() * products.length)];
        const qty = p.unit === "kg" ? 1 + Math.floor(rand() * 10) : 1 + Math.floor(rand() * 3);
        items.push({ productId: p.id, name: p.name, qty, price: p.price, cost: p.cost });
      }
      const total = items.reduce((s, it) => s + it.qty * it.price, 0);
      const cost = items.reduce((s, it) => s + it.qty * it.cost, 0);
      const hh = 7 + Math.floor(rand() * 11), mm = Math.floor(rand() * 60);
      const when = new Date(d.getFullYear(), d.getMonth(), d.getDate(), hh, mm);
      const paid = Math.ceil(total / 50) * 50;
      transactions.push({ id: ++txId, at: when.toISOString(), items, total, cost, paid, change: paid - total });
    }
    if (back % 9 === 0) {
      const p = products[Math.floor(rand() * products.length)];
      const qty = 50 + Math.floor(rand() * 100);
      restocks.push({ id: back, at: new Date(d.getFullYear(), d.getMonth(), d.getDate(), 8, 30).toISOString(), productId: p.id, name: p.name, qty, costPerUnit: p.cost });
    }
  }
  transactions.sort((a, b) => new Date(a.at) - new Date(b.at));
  return { products, transactions, restocks, nextProductId: 13, nextTxId: txId, dark: false };
}

/* ---------------- period helpers ---------------- */
function rangeFor(period, ref = new Date()) {
  const y = ref.getFullYear(), m = ref.getMonth(), d = ref.getDate();
  if (period === "today") return [new Date(y, m, d), new Date(y, m, d + 1)];
  if (period === "week") { const dow = (ref.getDay() + 6) % 7; return [new Date(y, m, d - dow), new Date(y, m, d - dow + 7)]; }
  if (period === "month") return [new Date(y, m, 1), new Date(y, m + 1, 1)];
  return [new Date(y, 0, 1), new Date(y + 1, 0, 1)];
}
function prevRange(period, ref = new Date()) {
  const y = ref.getFullYear(), m = ref.getMonth(), d = ref.getDate();
  if (period === "today") return rangeFor("today", new Date(y, m, d - 1));
  if (period === "week") return rangeFor("week", new Date(y, m, d - 7));
  if (period === "month") return rangeFor("month", new Date(y, m - 1, 15));
  return rangeFor("year", new Date(y - 1, 6, 1));
}
function txIn([from, to]) {
  return db.transactions.filter((t) => { const at = new Date(t.at); return at >= from && at < to; });
}
function sums(txs) {
  return {
    sales: txs.reduce((s, t) => s + t.total, 0),
    income: txs.reduce((s, t) => s + (t.total - t.cost), 0),
    count: txs.length,
  };
}

/* ---------------- overview ---------------- */
let period = "today";
let trendRange = "month";
const PERIOD_LABEL = { today: "Today", week: "This Week", month: "This Month", year: "This Year" };
const PREV_LABEL = { today: "yesterday", week: "last week", month: "last month", year: "last year" };

function renderOverview() {
  const cur = sums(txIn(rangeFor(period)));
  const prev = sums(txIn(prevRange(period)));

  $$(".stat-period").forEach((el) => (el.textContent = PERIOD_LABEL[period]));
  $("#salesValue").textContent = peso(cur.sales);
  $("#incomeValue").textContent = peso(cur.income);
  $("#txValue").textContent = cur.count;

  setDelta($("#salesDelta"), cur.sales, prev.sales, peso);
  setDelta($("#incomeDelta"), cur.income, prev.income, peso);
  setDelta($("#txDelta"), cur.count, prev.count, (n) => String(n));

  renderSparks();
  renderDonut();
  renderTrend();
  renderAlerts();
}

function setDelta(el, cur, prev, fmt) {
  if (prev === 0 && cur === 0) { el.textContent = "—"; el.className = "stat-delta"; return; }
  const diff = cur - prev;
  const pct = prev === 0 ? 100 : Math.round(Math.abs(diff) / prev * 100);
  const up = diff >= 0;
  el.className = "stat-delta " + (up ? "up" : "down");
  el.innerHTML = `${up ? "▲" : "▼"} ${pct}% <small>(${up ? "+" : "−"}${fmt(Math.abs(diff))} vs ${PREV_LABEL[period]})</small>`;
}

function last14Days() {
  const out = [];
  const now = new Date();
  for (let b = 13; b >= 0; b--) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - b);
    out.push(dayKey(d));
  }
  return out;
}
function renderSparks() {
  const byDay = {};
  db.transactions.forEach((t) => {
    const k = dayKey(t.at);
    (byDay[k] = byDay[k] || { sales: 0, income: 0, count: 0 });
    byDay[k].sales += t.total; byDay[k].income += t.total - t.cost; byDay[k].count++;
  });
  const days = last14Days();
  spark($("#salesSpark"), days.map((k) => (byDay[k] || {}).sales || 0));
  spark($("#incomeSpark"), days.map((k) => (byDay[k] || {}).income || 0));
  spark($("#txSpark"), days.map((k) => (byDay[k] || {}).count || 0));
}
function spark(el, vals) {
  const w = 220, h = 42, max = Math.max(...vals, 1);
  const step = w / (vals.length - 1);
  const pts = vals.map((v, i) => `${(i * step).toFixed(1)},${(h - 4 - (v / max) * (h - 10)).toFixed(1)}`);
  el.innerHTML = `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">
    <polyline points="${pts.join(" ")}" fill="none" stroke="var(--lime)" stroke-width="2"/>
    <polygon points="0,${h} ${pts.join(" ")} ${w},${h}" fill="var(--lime)" opacity="0.15"/>
  </svg>`;
}

const DONUT_COLORS = ["#2f4f34", "#a8c94e", "#6f9c5a", "#d8c25a", "#8fb9a8", "#c98d4a"];
function renderDonut() {
  const from = new Date(); from.setDate(from.getDate() - 30);
  const rev = {};
  db.transactions.forEach((t) => {
    if (new Date(t.at) < from) return;
    t.items.forEach((it) => { rev[it.name] = (rev[it.name] || 0) + it.qty * it.price; });
  });
  const entries = Object.entries(rev).sort((a, b) => b[1] - a[1]);
  const top = entries.slice(0, 5);
  const rest = entries.slice(5).reduce((s, e) => s + e[1], 0);
  if (rest > 0) top.push(["Others", rest]);
  const total = top.reduce((s, e) => s + e[1], 0) || 1;

  const R = 60, C = 2 * Math.PI * R;
  let offset = 0;
  const segs = top.map(([name, amt], i) => {
    const frac = amt / total;
    const seg = `<circle r="${R}" cx="80" cy="80" fill="none" stroke="${DONUT_COLORS[i % DONUT_COLORS.length]}"
      stroke-width="22" stroke-dasharray="${(frac * C).toFixed(2)} ${C.toFixed(2)}"
      stroke-dashoffset="${(-offset * C).toFixed(2)}" transform="rotate(-90 80 80)"/>`;
    offset += frac;
    return seg;
  });
  $("#donut").innerHTML = `<svg viewBox="0 0 160 160">${segs.join("")}
    <text x="80" y="76" text-anchor="middle" class="donut-center-label">Total</text>
    <text x="80" y="94" text-anchor="middle" class="donut-center-total">${peso(total)}</text>
  </svg>`;
  $("#donutLegend").innerHTML = top.map(([name, amt], i) =>
    `<li><i class="dot" style="background:${DONUT_COLORS[i % DONUT_COLORS.length]}"></i>${esc(name)}<span class="amt">${peso(amt)}</span></li>`
  ).join("");
}

function renderTrend() {
  const now = new Date();
  let buckets = [], labels = [], sub = "";
  if (trendRange === "week") {
    sub = "Daily sales and net income this week";
    const [from] = rangeFor("week");
    for (let i = 0; i < 7; i++) {
      const d = new Date(from.getFullYear(), from.getMonth(), from.getDate() + i);
      buckets.push(["day", dayKey(d)]);
      labels.push(d.toLocaleDateString("en-PH", { weekday: "short" }));
    }
  } else if (trendRange === "month") {
    sub = "Daily sales and net income this month";
    const days = now.getDate();
    for (let i = 1; i <= days; i++) {
      const d = new Date(now.getFullYear(), now.getMonth(), i);
      buckets.push(["day", dayKey(d)]);
      labels.push(i === 1 || i % 7 === 0 || i === days ? d.toLocaleDateString("en-PH", { month: "short", day: "numeric" }) : "");
    }
  } else {
    sub = "Monthly sales and net income this year";
    for (let m = 0; m <= now.getMonth(); m++) {
      buckets.push(["month", now.getFullYear() + "-" + String(m + 1).padStart(2, "0")]);
      labels.push(new Date(now.getFullYear(), m, 1).toLocaleDateString("en-PH", { month: "short" }));
    }
  }
  $("#trendSub").textContent = sub;

  const sales = new Array(buckets.length).fill(0);
  const income = new Array(buckets.length).fill(0);
  db.transactions.forEach((t) => {
    const at = new Date(t.at);
    const dk = dayKey(at);
    const mk = at.getFullYear() + "-" + String(at.getMonth() + 1).padStart(2, "0");
    buckets.forEach(([kind, key], i) => {
      if ((kind === "day" && key === dk) || (kind === "month" && key === mk)) {
        sales[i] += t.total; income[i] += t.total - t.cost;
      }
    });
  });
  lineChart($("#trendChart"), labels, [
    { vals: sales, cls: "sales" },
    { vals: income, cls: "income" },
  ]);
}

function lineChart(el, labels, series) {
  const w = 760, h = 260, padL = 56, padR = 12, padT = 12, padB = 28;
  const max = Math.max(...series.flatMap((s) => s.vals), 1);
  const niceMax = Math.ceil(max / 1000) * 1000 || 10;
  const iw = w - padL - padR, ih = h - padT - padB;
  const x = (i) => padL + (labels.length === 1 ? iw / 2 : (i / (labels.length - 1)) * iw);
  const y = (v) => padT + ih - (v / niceMax) * ih;

  let gridLines = "", yLabels = "";
  const steps = 5;
  for (let g = 0; g <= steps; g++) {
    const v = (niceMax / steps) * g, yy = y(v);
    gridLines += `<line x1="${padL}" y1="${yy}" x2="${w - padR}" y2="${yy}" class="grid-line"/>`;
    yLabels += `<text x="${padL - 8}" y="${yy + 3}" text-anchor="end" class="axis-label">₱${v >= 1000 ? (v / 1000) + "k" : v}</text>`;
  }
  const xLabels = labels.map((l, i) => l ? `<text x="${x(i)}" y="${h - 8}" text-anchor="middle" class="axis-label">${esc(l)}</text>` : "").join("");

  const paths = series.map((s) => {
    if (!s.vals.length) return "";
    const pts = s.vals.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`);
    const stroke = s.cls === "sales" ? "var(--chart-sales)" : "var(--lime)";
    const smooth = smoothPath(s.vals.map((v, i) => [x(i), y(v)]));
    const area = s.cls === "income"
      ? `<path d="${smooth} L ${x(s.vals.length - 1).toFixed(1)} ${(padT + ih).toFixed(1)} L ${x(0).toFixed(1)} ${(padT + ih).toFixed(1)} Z" fill="var(--lime)" opacity="0.18" stroke="none"/>` : "";
    return area + `<path d="${smooth}" fill="none" stroke="${stroke}" stroke-width="2.2"/>`;
  }).join("");

  el.innerHTML = `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">${gridLines}${yLabels}${xLabels}${paths}</svg>`;
}
function smoothPath(pts) {
  if (pts.length < 2) return `M ${pts[0][0]} ${pts[0][1]}`;
  let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
    const cx = (x0 + x1) / 2;
    d += ` C ${cx.toFixed(1)} ${y0.toFixed(1)}, ${cx.toFixed(1)} ${y1.toFixed(1)}, ${x1.toFixed(1)} ${y1.toFixed(1)}`;
  }
  return d;
}

function renderAlerts() {
  const low = db.products.filter((p) => p.stock <= p.low).sort((a, b) => a.stock / a.low - b.stock / b.low);
  $("#alertList").innerHTML = low.length
    ? low.map((p) => {
        const critical = p.stock <= p.low / 2;
        return `<li><span class="alert-ico">${critical ? "⚠️" : "🟡"}</span>
          <div class="alert-meta"><strong>${esc(p.name)}</strong><span>${p.stock} ${esc(p.unit)} left</span></div>
          <span class="badge ${critical ? "critical" : "low"}">${critical ? "Critical" : "Low"}</span></li>`;
      }).join("")
    : `<li class="alert-empty">All products are sufficiently stocked. 🎉</li>`;
}

/* ---------------- POS ---------------- */
let cart = []; // {productId, qty}

function renderPOS() {
  const q = $("#posSearch").value.trim().toLowerCase();
  const list = db.products.filter((p) => !q || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
  $("#posGrid").innerHTML = list.map((p) => `
    <button class="pos-item" data-id="${p.id}" ${p.stock <= 0 ? "disabled" : ""}>
      <span class="p-name">${esc(p.name)}</span>
      <span class="p-price">${peso(p.price)}</span> <span class="muted">/ ${esc(p.unit)}</span>
      <span class="p-stock">${p.stock > 0 ? p.stock + " in stock" : "Out of stock"}</span>
    </button>`).join("") || `<p class="muted">No products match your search.</p>`;
}

function cartTotal() {
  return cart.reduce((s, line) => {
    const p = db.products.find((x) => x.id === line.productId);
    return s + (p ? p.price * line.qty : 0);
  }, 0);
}

function renderCart() {
  const listEl = $("#cartList");
  if (!cart.length) {
    listEl.innerHTML = `<li class="empty">Cart is empty</li>`;
  } else {
    listEl.innerHTML = cart.map((line) => {
      const p = db.products.find((x) => x.id === line.productId);
      return `<li class="cart-line" data-id="${line.productId}">
        <span class="c-name">${esc(p.name)}</span>
        <button class="qty-btn" data-act="dec">−</button>
        <span class="c-qty">${line.qty}</span>
        <button class="qty-btn" data-act="inc">+</button>
        <span class="c-amt">${peso(p.price * line.qty)}</span>
      </li>`;
    }).join("");
  }
  const total = cartTotal();
  $("#cartTotal").textContent = peso(total);
  const paid = parseFloat($("#amountPaid").value) || 0;
  const change = paid - total;
  $("#cartChange").textContent = peso(Math.max(0, change));
  $("#completeSale").disabled = !cart.length || paid < total;
}

function addToCart(id) {
  const p = db.products.find((x) => x.id === id);
  if (!p || p.stock <= 0) return;
  const line = cart.find((l) => l.productId === id);
  const inCart = line ? line.qty : 0;
  if (inCart >= p.stock) { toast(`Only ${p.stock} ${p.unit} of ${p.name} in stock`); return; }
  if (line) line.qty++; else cart.push({ productId: id, qty: 1 });
  renderCart();
}

function completeSale() {
  const total = cartTotal();
  const paid = parseFloat($("#amountPaid").value) || 0;
  if (!cart.length || paid < total) return;
  const items = cart.map((line) => {
    const p = db.products.find((x) => x.id === line.productId);
    return { productId: p.id, name: p.name, qty: line.qty, price: p.price, cost: p.cost };
  });
  const cost = items.reduce((s, it) => s + it.qty * it.cost, 0);
  db.transactions.push({ id: ++db.nextTxId, at: new Date().toISOString(), items, total, cost, paid, change: paid - total });
  items.forEach((it) => { const p = db.products.find((x) => x.id === it.productId); p.stock -= it.qty; });
  save();
  cart = [];
  $("#amountPaid").value = "";
  renderCart(); renderPOS();
  toast(`Sale completed — ${peso(total)} (change ${peso(paid - total)})`);
}

/* ---------------- inventory ---------------- */
let editingId = null;

function renderInventory() {
  const q = $("#invSearch").value.trim().toLowerCase();
  const list = db.products.filter((p) => !q || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
  $("#invTable tbody").innerHTML = list.map((p) => {
    const critical = p.stock <= p.low / 2, lowStock = p.stock <= p.low;
    const badge = critical ? `<span class="badge critical">Critical</span>` : lowStock ? `<span class="badge low">Low</span>` : `<span class="badge ok">In stock</span>`;
    return `<tr data-id="${p.id}">
      <td><strong>${esc(p.name)}</strong></td>
      <td class="muted">${esc(p.category)}</td>
      <td class="num">${peso(p.cost)}</td>
      <td class="num">${peso(p.price)}</td>
      <td class="num">${p.stock} ${esc(p.unit)}</td>
      <td>${badge}</td>
      <td><div class="actions">
        <button class="btn ghost sm" data-act="edit">Edit</button>
        <button class="btn danger-ghost sm" data-act="del">Delete</button>
      </div></td>
    </tr>`;
  }).join("") || `<tr><td colspan="7" class="muted">No products found.</td></tr>`;
}

function openModal(product) {
  editingId = product ? product.id : null;
  $("#modalTitle").textContent = product ? "Edit Product" : "Add Product";
  $("#mName").value = product ? product.name : "";
  $("#mCategory").value = product ? product.category : "Feeds";
  $("#mUnit").value = product ? product.unit : "";
  $("#mCost").value = product ? product.cost : "";
  $("#mPrice").value = product ? product.price : "";
  $("#mStock").value = product ? product.stock : "";
  $("#mLow").value = product ? product.low : 10;
  $("#modalBackdrop").classList.remove("hidden");
  $("#mName").focus();
}
function closeModal() { $("#modalBackdrop").classList.add("hidden"); }

function saveProduct() {
  const name = $("#mName").value.trim();
  if (!name) { toast("Product name is required"); return; }
  const data = {
    name,
    category: $("#mCategory").value,
    unit: $("#mUnit").value.trim() || "pc",
    cost: parseFloat($("#mCost").value) || 0,
    price: parseFloat($("#mPrice").value) || 0,
    stock: parseInt($("#mStock").value, 10) || 0,
    low: parseInt($("#mLow").value, 10) || 0,
  };
  if (editingId) {
    Object.assign(db.products.find((p) => p.id === editingId), data);
    toast(`${name} updated`);
  } else {
    db.products.push({ id: db.nextProductId++, ...data });
    toast(`${name} added`);
  }
  save(); closeModal();
  renderInventory(); renderPOS(); renderRestockOptions(); renderAlerts();
}

/* ---------------- restock ---------------- */
function renderRestockOptions() {
  $("#restockProduct").innerHTML = db.products
    .slice().sort((a, b) => a.name.localeCompare(b.name))
    .map((p) => `<option value="${p.id}">${esc(p.name)} (${p.stock} ${esc(p.unit)} left)</option>`).join("");
}
function renderRestockTable() {
  const rows = db.restocks.slice().sort((a, b) => new Date(b.at) - new Date(a.at));
  $("#restockTable tbody").innerHTML = rows.map((r) => `<tr>
    <td class="muted">${new Date(r.at).toLocaleString("en-PH", { dateStyle: "medium", timeStyle: "short" })}</td>
    <td><strong>${esc(r.name)}</strong></td>
    <td class="num">${r.qty}</td>
    <td class="num">${peso(r.costPerUnit)}</td>
    <td class="num">${peso(r.qty * r.costPerUnit)}</td>
  </tr>`).join("") || `<tr><td colspan="5" class="muted">No restocks recorded yet.</td></tr>`;
}
function addRestock() {
  const id = parseInt($("#restockProduct").value, 10);
  const qty = parseInt($("#restockQty").value, 10);
  const cpu = parseFloat($("#restockCost").value);
  const p = db.products.find((x) => x.id === id);
  if (!p || !qty || qty <= 0) { toast("Enter a valid quantity"); return; }
  p.stock += qty;
  if (cpu > 0) p.cost = cpu;
  db.restocks.push({ id: Date.now(), at: new Date().toISOString(), productId: p.id, name: p.name, qty, costPerUnit: cpu > 0 ? cpu : p.cost });
  save();
  $("#restockQty").value = ""; $("#restockCost").value = "";
  renderRestockTable(); renderRestockOptions(); renderInventory(); renderAlerts();
  toast(`Added ${qty} ${p.unit} to ${p.name}`);
}

/* ---------------- report ---------------- */
function renderReport() {
  const fromV = $("#repFrom").value, toV = $("#repTo").value;
  if (!fromV || !toV) return;
  const from = new Date(fromV + "T00:00:00");
  const to = new Date(toV + "T00:00:00"); to.setDate(to.getDate() + 1);
  const txs = db.transactions.filter((t) => { const at = new Date(t.at); return at >= from && at < to; });
  const s = sums(txs);
  const cogs = txs.reduce((sum, t) => sum + t.cost, 0);
  $("#repGross").textContent = peso(s.sales);
  $("#repCogs").textContent = peso(cogs);
  $("#repNet").textContent = peso(s.income);
  $("#repCount").textContent = s.count;

  const per = {};
  txs.forEach((t) => t.items.forEach((it) => {
    per[it.name] = per[it.name] || { qty: 0, rev: 0, cost: 0 };
    per[it.name].qty += it.qty; per[it.name].rev += it.qty * it.price; per[it.name].cost += it.qty * it.cost;
  }));
  const rows = Object.entries(per).sort((a, b) => b[1].rev - a[1].rev);
  $("#repTable tbody").innerHTML = rows.map(([name, v]) => `<tr>
    <td><strong>${esc(name)}</strong></td>
    <td class="num">${v.qty}</td>
    <td class="num">${peso(v.rev)}</td>
    <td class="num">${peso(v.cost)}</td>
    <td class="num">${peso(v.rev - v.cost)}</td>
  </tr>`).join("") || `<tr><td colspan="5" class="muted">No sales in this range.</td></tr>`;
}

/* ---------------- transactions ---------------- */
function renderTransactions() {
  const dateV = $("#txDate").value;
  let txs = db.transactions.slice().sort((a, b) => new Date(b.at) - new Date(a.at));
  if (dateV) txs = txs.filter((t) => dayKey(t.at) === dateV);
  $("#txTable tbody").innerHTML = txs.slice(0, 200).map((t) => `<tr>
    <td class="muted">#${t.id}</td>
    <td>${new Date(t.at).toLocaleString("en-PH", { dateStyle: "medium", timeStyle: "short" })}</td>
    <td class="muted">${t.items.map((it) => `${it.qty}× ${esc(it.name)}`).join(", ")}</td>
    <td class="num"><strong>${peso(t.total)}</strong></td>
    <td class="num">${peso(t.paid)}</td>
    <td class="num">${peso(t.change)}</td>
  </tr>`).join("") || `<tr><td colspan="6" class="muted">No transactions for this date.</td></tr>`;
}

/* ---------------- shared ---------------- */
let toastTimer;
function toast(msg) {
  const el = $("#toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add("hidden"), 2600);
}

function switchView(name) {
  $$(".view").forEach((v) => v.classList.add("hidden"));
  $("#view-" + name).classList.remove("hidden");
  $$(".nav-item[data-view]").forEach((b) => b.classList.toggle("active", b.dataset.view === name));
  if (name === "overview") renderOverview();
  if (name === "pos") { renderPOS(); renderCart(); }
  if (name === "inventory") renderInventory();
  if (name === "restock") { renderRestockOptions(); renderRestockTable(); }
  if (name === "report") renderReport();
  if (name === "transactions") renderTransactions();
}

function applyTheme() {
  document.documentElement.dataset.theme = db.dark ? "dark" : "light";
  $("#darkLabel").textContent = db.dark ? "Light mode" : "Dark mode";
  // re-render charts so CSS-variable colors resolve where needed
  if (!$("#view-overview").classList.contains("hidden")) renderOverview();
}

/* ---------------- events ---------------- */
$$(".nav-item[data-view]").forEach((b) => b.addEventListener("click", () => switchView(b.dataset.view)));
$$("[data-goto]").forEach((b) => b.addEventListener("click", () => switchView(b.dataset.goto)));

$("#periodSeg").addEventListener("click", (e) => {
  const btn = e.target.closest("button"); if (!btn) return;
  period = btn.dataset.period;
  $$("#periodSeg button").forEach((b) => b.classList.toggle("active", b === btn));
  renderOverview();
});
$("#trendSeg").addEventListener("click", (e) => {
  const btn = e.target.closest("button"); if (!btn) return;
  trendRange = btn.dataset.range;
  $$("#trendSeg button").forEach((b) => b.classList.toggle("active", b === btn));
  renderTrend();
});

$("#posSearch").addEventListener("input", renderPOS);
$("#posGrid").addEventListener("click", (e) => {
  const item = e.target.closest(".pos-item"); if (!item) return;
  addToCart(parseInt(item.dataset.id, 10));
});
$("#cartList").addEventListener("click", (e) => {
  const btn = e.target.closest(".qty-btn"); if (!btn) return;
  const id = parseInt(btn.closest(".cart-line").dataset.id, 10);
  const line = cart.find((l) => l.productId === id); if (!line) return;
  if (btn.dataset.act === "inc") { addToCart(id); return; }
  line.qty--;
  if (line.qty <= 0) cart = cart.filter((l) => l !== line);
  renderCart();
});
$("#amountPaid").addEventListener("input", renderCart);
$("#clearCart").addEventListener("click", () => { cart = []; $("#amountPaid").value = ""; renderCart(); });
$("#completeSale").addEventListener("click", completeSale);

$("#invSearch").addEventListener("input", renderInventory);
$("#addProduct").addEventListener("click", () => openModal(null));
$("#invTable").addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-act]"); if (!btn) return;
  const id = parseInt(btn.closest("tr").dataset.id, 10);
  const p = db.products.find((x) => x.id === id);
  if (btn.dataset.act === "edit") openModal(p);
  if (btn.dataset.act === "del" && confirm(`Delete "${p.name}"? Past transactions are kept.`)) {
    db.products = db.products.filter((x) => x.id !== id);
    save(); renderInventory(); renderPOS(); renderRestockOptions();
    toast(`${p.name} deleted`);
  }
});
$("#mCancel").addEventListener("click", closeModal);
$("#modalBackdrop").addEventListener("click", (e) => { if (e.target === $("#modalBackdrop")) closeModal(); });
$("#mSave").addEventListener("click", saveProduct);

$("#saveRestock").addEventListener("click", addRestock);
$("#repFrom").addEventListener("change", renderReport);
$("#repTo").addEventListener("change", renderReport);
$("#txDate").addEventListener("change", renderTransactions);

$("#darkToggle").addEventListener("click", () => { db.dark = !db.dark; save(); applyTheme(); });

/* ---------------- init (called by auth.js after successful sign-in) ---------------- */
window.startApp = function () {
  const now = new Date();
  const first = new Date(now.getFullYear(), now.getMonth(), 1);
  $("#repFrom").value = dayKey(first);
  $("#repTo").value = dayKey(now);
  applyTheme();
  switchView("overview");
};
