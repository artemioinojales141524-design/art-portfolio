/* Demo build — the licensing/auth layer of the real product is replaced here.
   Visitors are signed straight into a demo store; any credentials work.
   All data lives in the visitor's own browser (localStorage). */
"use strict";

const DEMO = { store: "Sunny Farm Poultry Supply", name: "Demo Owner", role: "Owner (Demo)" };

const authScreen = $("#authScreen");

function enterApp() {
  $("#storeBrand").textContent = DEMO.store;
  $("#userName").textContent = DEMO.name;
  $("#userRole").textContent = DEMO.role;
  $("#userAvatar").textContent = "D";
  $("#licenseLine").textContent = "Demo mode — data stays in your browser";
  authScreen.classList.add("hidden");
  document.querySelector(".app").classList.remove("hidden");
  window.startApp();
}

$("#loginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  enterApp();
});

$("#signOut").addEventListener("click", () => {
  document.querySelector(".app").classList.add("hidden");
  $("#authTitle").textContent = "Demo mode";
  $("#authSub").textContent = "Any username and password signs you back in.";
  authScreen.classList.remove("hidden");
});

(function boot() {
  document.documentElement.dataset.theme = db.dark ? "dark" : "light";
  enterApp();
})();
