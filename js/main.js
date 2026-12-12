/* =========================================================
   Taman — shared JavaScript (loaded on every page)
   Author: Ziad Mahmoud Elshaer
   ========================================================= */

// 1. Mobile menu: show or hide the links when the ☰ button is clicked
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("open");
    const isOpen = navLinks.classList.contains("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
  });
}

// 2. Highlight the menu link of the page we are on
const currentPage = window.location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".nav-links a").forEach(function (link) {
  if (link.getAttribute("href") === currentPage) {
    link.classList.add("active");
  }
});

// 3. Small helpers to save and load data in the browser (localStorage)
//    localStorage only stores text, so we convert objects to JSON text and back.
function saveData(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function loadData(key, defaultValue) {
  const text = localStorage.getItem(key);
  if (text === null) {
    return defaultValue;
  }
  try {
    return JSON.parse(text);
  } catch (error) {
    return defaultValue;
  }
}

// 4. Format a number as Egyptian pounds, e.g. 1500 -> "1,500 EGP"
function formatEGP(amount) {
  return Math.round(amount).toLocaleString("en-US") + " EGP";
}

// 5. Footer year
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}
