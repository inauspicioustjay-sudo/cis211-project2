// Corner Art Cafe - shared JavaScript for all pages.

// Interactive feature 1: light/dark theme toggle, remembered between pages.
const themeButton = document.getElementById("themeToggle");
function applyTheme(theme) {
  document.body.classList.toggle("dark", theme === "dark");
  if (themeButton) themeButton.textContent = theme === "dark" ? "Light mode" : "Dark mode";
}
let savedTheme = "light";
try { savedTheme = localStorage.getItem("ss-theme") || "light"; } catch (e) {}
applyTheme(savedTheme);
if (themeButton) {
  themeButton.addEventListener("click", function () {
    const next = document.body.classList.contains("dark") ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem("ss-theme", next); } catch (e) {}
  });
}

// Mobile menu button: shows/hides the navigation on small screens.
const menuToggle = document.getElementById("menuToggle");
const nav = document.querySelector("nav");
if (menuToggle && nav) {
  menuToggle.addEventListener("click", function () {
    const open = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", open);
  });
}

// Interactive feature 2: menu category filter (Menu page only).
const filterButtons = document.querySelectorAll(".filters button");
filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const category = button.dataset.filter;
    filterButtons.forEach(function (b) { b.classList.toggle("on", b === button); });
    document.querySelectorAll(".menu-item").forEach(function (item) {
      const show = category === "all" || item.dataset.category === category;
      item.classList.toggle("hidden", !show);
    });
  });
});

// FAQ accordion (Events page): click a question to show or hide its answer.
document.querySelectorAll(".faq button").forEach(function (question) {
  question.addEventListener("click", function () {
    const answer = question.nextElementSibling;
    const isHidden = answer.classList.toggle("hidden");
    question.setAttribute("aria-expanded", !isHidden);
  });
});

// Demonstration form (Contact page): checks the fields and shows a summary.
// Nothing is sent or saved anywhere.
const form = document.getElementById("reserveForm");
if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = form.elements["name"].value.trim();
    const email = form.elements["email"].value.trim();
    const guests = Number(form.elements["guests"].value);
    const visit = form.elements["visit"].value;
    let ok = true;
    function setError(id, message) {
      document.getElementById(id).textContent = message;
      if (message) ok = false;
    }
    setError("nameError", name.length < 2 ? "Please enter your name." : "");
    setError("emailError", /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) ? "" : "Please enter a valid email address.");
    setError("guestsError", guests >= 1 && guests <= 8 ? "" : "Choose between 1 and 8 guests.");
    setError("visitError", visit ? "" : "Please pick a visit type.");
    const result = document.getElementById("formResult");
    if (ok) {
      result.textContent = "Thanks, " + name + "! This is a demonstration form, so nothing was sent. " +
        "Your request: " + visit + " for " + guests + (guests === 1 ? " guest." : " guests.");
      result.classList.remove("hidden");
      form.reset();
    } else {
      result.classList.add("hidden");
    }
  });
}
