/* Login, accounts & license keys — works fully offline.
   Passwords are stored as SHA-256 hashes. License keys encode an expiry
   date and are signed against the store name, so a key only works for
   the store it was issued to. Keys are generated with keygen.html
   (seller-only tool — never ship that file to customers). */
"use strict";

const AUTH_KEY = "poultryPOS.auth";
const SESSION_KEY = "poultryPOS.session";
const KEY_SECRET = "PPOS-2026-KAMOTE-SECRET-73"; // must match keygen.html

async function sha256hex(str) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(str));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
}
const normStore = (s) => s.toUpperCase().replace(/[^A-Z0-9]/g, "");

async function licenseSig(storeNorm, expiryCompact) {
  return (await sha256hex(storeNorm + "|" + expiryCompact + "|" + KEY_SECRET)).slice(0, 10).toUpperCase();
}
/* key format: PPOS-YYYYMMDD-SIGNATURE */
async function parseKey(key, storeName) {
  const m = String(key).trim().toUpperCase().match(/^PPOS-(\d{8})-([A-F0-9]{10})$/);
  if (!m) return { ok: false, reason: "That doesn't look like a valid key." };
  const [, compact, sig] = m;
  const expected = await licenseSig(normStore(storeName), compact);
  if (sig !== expected) return { ok: false, reason: "This key is not valid for this store name." };
  const expiry = compact.slice(0, 4) + "-" + compact.slice(4, 6) + "-" + compact.slice(6, 8);
  if (new Date() > endOfDay(expiry)) return { ok: false, reason: "This key expired on " + prettyDate(expiry) + "." };
  return { ok: true, expiry };
}
const endOfDay = (ymd) => new Date(ymd + "T23:59:59");
const prettyDate = (ymd) => new Date(ymd + "T12:00:00").toLocaleDateString("en-PH", { dateStyle: "medium" });
const daysLeft = (ymd) => Math.max(0, Math.ceil((endOfDay(ymd) - new Date()) / 864e5));

/* ---------------- state ---------------- */
let auth = null;
try { auth = JSON.parse(localStorage.getItem(AUTH_KEY)); } catch (e) { auth = null; }
function saveAuth() { localStorage.setItem(AUTH_KEY, JSON.stringify(auth)); }

let pendingUser = null; // user awaiting license renewal

/* ---------------- UI helpers ---------------- */
const authScreen = $("#authScreen");
function showForm(which) {
  ["loginForm", "setupForm", "renewForm"].forEach((id) => $("#" + id).classList.toggle("hidden", id !== which));
  authScreen.classList.remove("hidden");
  document.querySelector(".app").classList.add("hidden");
  if (which === "loginForm") { $("#authTitle").textContent = "Welcome back"; $("#authSub").textContent = "Sign in to " + (auth ? auth.store : "your store"); }
  if (which === "setupForm") { $("#authTitle").textContent = "Set up your store"; $("#authSub").textContent = "One-time setup for the store owner"; }
  if (which === "renewForm") { $("#authTitle").textContent = "License expired"; $("#authSub").textContent = ""; }
}
function formError(id, msg) {
  const el = $("#" + id);
  el.textContent = msg || "";
  el.classList.toggle("hidden", !msg);
}

function enterApp(username) {
  const user = auth.users.find((u) => u.username === username);
  if (!user) { showForm("loginForm"); return; }
  // license gate
  if (new Date() > endOfDay(auth.license.expiry)) {
    pendingUser = username;
    $("#renewMsg").textContent =
      (auth.license.type === "trial" ? "Your free trial ended on " : "Your license expired on ") +
      prettyDate(auth.license.expiry) + ". Enter a new license key to continue. Your data is safe.";
    showForm("renewForm");
    return;
  }
  // brand + user labels
  $("#storeBrand").textContent = auth.store;
  $("#userName").textContent = user.name;
  $("#userRole").textContent = user.role;
  $("#userAvatar").textContent = (user.name[0] || "?").toUpperCase();
  const dl = daysLeft(auth.license.expiry);
  const line = $("#licenseLine");
  line.textContent = auth.license.type === "trial"
    ? `Free trial — ${dl} day${dl === 1 ? "" : "s"} left`
    : `Licensed until ${prettyDate(auth.license.expiry)}`;
  line.classList.toggle("warn", dl <= 7);

  authScreen.classList.add("hidden");
  document.querySelector(".app").classList.remove("hidden");
  window.startApp();
}

function setSession(username, remember) {
  sessionStorage.setItem(SESSION_KEY, username);
  if (remember) localStorage.setItem(SESSION_KEY, username);
}
function clearSession() {
  sessionStorage.removeItem(SESSION_KEY);
  localStorage.removeItem(SESSION_KEY);
}

/* ---------------- handlers ---------------- */
$("#setupForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const store = $("#setStore").value.trim();
  const name = $("#setName").value.trim();
  const username = $("#setUser").value.trim().toLowerCase();
  const pass = $("#setPass").value;
  const key = $("#setKey").value.trim();
  if (!store || !name || !username) { formError("setupError", "Store name, owner name and username are required."); return; }
  if (pass.length < 4) { formError("setupError", "Password must be at least 4 characters."); return; }

  let license;
  if (key) {
    const parsed = await parseKey(key, store);
    if (!parsed.ok) { formError("setupError", parsed.reason); return; }
    license = { type: "paid", key: key.toUpperCase(), expiry: parsed.expiry };
  } else {
    const t = new Date(); t.setDate(t.getDate() + 13); // today + 13 = 14 usable days
    license = { type: "trial", key: null, expiry: dayKey(t) };
  }
  auth = {
    store,
    users: [{ name, username, passHash: await sha256hex(pass), role: "Owner" }],
    license,
    createdAt: new Date().toISOString(),
  };
  saveAuth();
  setSession(username, true);
  formError("setupError", "");
  enterApp(username);
});

$("#loginForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const username = $("#loginUser").value.trim().toLowerCase();
  const pass = $("#loginPass").value;
  const user = auth && auth.users.find((u) => u.username === username);
  if (!user || user.passHash !== await sha256hex(pass)) {
    formError("loginError", "Incorrect username or password.");
    return;
  }
  formError("loginError", "");
  setSession(username, $("#rememberMe").checked);
  $("#loginPass").value = "";
  enterApp(username);
});

$("#renewForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const parsed = await parseKey($("#renewKey").value, auth.store);
  if (!parsed.ok) { formError("renewError", parsed.reason); return; }
  auth.license = { type: "paid", key: $("#renewKey").value.trim().toUpperCase(), expiry: parsed.expiry };
  saveAuth();
  formError("renewError", "");
  $("#renewKey").value = "";
  enterApp(pendingUser || auth.users[0].username);
});
$("#renewBack").addEventListener("click", () => { clearSession(); showForm("loginForm"); });

$("#signOut").addEventListener("click", () => {
  clearSession();
  $("#loginUser").value = ""; $("#loginPass").value = "";
  showForm("loginForm");
});

/* ---------------- boot ---------------- */
(function boot() {
  document.documentElement.dataset.theme = db.dark ? "dark" : "light";
  if (!auth) { showForm("setupForm"); return; }
  const sess = sessionStorage.getItem(SESSION_KEY) || localStorage.getItem(SESSION_KEY);
  if (sess && auth.users.some((u) => u.username === sess)) enterApp(sess);
  else showForm("loginForm");
})();
