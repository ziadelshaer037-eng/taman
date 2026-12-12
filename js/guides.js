/* Feature 4 — Verified Guide Booking (filter guides, validate booking form, confirm)
   Author: Ziad Mahmoud Elshaer */

// 1. Elements
const guideCity = document.getElementById("guideCity");
const guideLanguage = document.getElementById("guideLanguage");
const guidesGrid = document.getElementById("guidesGrid");
const noGuides = document.getElementById("noGuides");
const selectedGuideText = document.getElementById("selectedGuideText");
const bookingForm = document.getElementById("bookingForm");
const bookingTotal = document.getElementById("bookingTotal");
const bookingConfirm = document.getElementById("bookingConfirm");
const tourDays = document.getElementById("tourDays");

let selectedGuide = null;

// 2. Show guides that match the city and language filters
function showGuides() {
  const city = guideCity.value;
  const language = guideLanguage.value;
  guidesGrid.innerHTML = "";

  const results = GUIDES.filter(function (g) {
    const cityOk = city === "All" || g.city === city;
    const languageOk = language === "All" || g.languages.includes(language);
    return cityOk && languageOk;
  });

  noGuides.classList.toggle("hidden", results.length > 0);

  results.forEach(function (g) {
    const card = document.createElement("article");
    card.className = "card guide-card";
    if (selectedGuide && selectedGuide.id === g.id) {
      card.classList.add("selected");
    }
    card.innerHTML =
      '<div class="avatar">' + g.initials + "</div>" +
      '<div style="flex:1">' +
        "<h3>" + g.name + "</h3>" +
        '<p class="verified">✔ Licensed guide · ★ ' + g.rating + "</p>" +
        "<p>" + g.city + " · " + g.languages.join(", ") + "</p>" +
        "<p><strong>" + formatEGP(g.pricePerDay) + "</strong> per day</p>" +
      "</div>" +
      '<button class="btn btn-small" data-id="' + g.id + '">Select</button>';
    guidesGrid.appendChild(card);
  });
}

guideCity.addEventListener("change", showGuides);
guideLanguage.addEventListener("change", showGuides);

// 3. Select a guide
guidesGrid.addEventListener("click", function (event) {
  if (!event.target.matches("button[data-id]")) {
    return;
  }
  const id = Number(event.target.dataset.id);
  selectedGuide = GUIDES.find(function (g) { return g.id === id; });
  selectedGuideText.textContent = "You are booking " + selectedGuide.name + " in " + selectedGuide.city + ".";
  document.getElementById("guideError").textContent = "";
  updateTotal();
  showGuides();
  document.getElementById("bookingPanel").scrollIntoView({ behavior: "smooth" });
});

// 4. Total price = price per day × number of days
function updateTotal() {
  if (selectedGuide === null) {
    bookingTotal.textContent = "Total: —";
    return;
  }
  const total = selectedGuide.pricePerDay * Number(tourDays.value);
  bookingTotal.textContent = "Total: " + formatEGP(total);
}
tourDays.addEventListener("change", updateTotal);

// 5. Helper: show or clear an error under one field
function setError(inputId, errorId, message) {
  document.getElementById(errorId).textContent = message;
  document.getElementById(inputId).classList.toggle("invalid", message !== "");
  return message === "";   // true means the field is valid
}

// 6. Validate the form and confirm the booking
bookingForm.addEventListener("submit", function (event) {
  event.preventDefault();
  bookingConfirm.classList.add("hidden");

  const name = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const dateValue = document.getElementById("tourDate").value;
  const groupSize = Number(document.getElementById("groupSize").value);

  // Today's date at midnight, to compare with the chosen date
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const chosenDate = new Date(dateValue + "T00:00:00");

  const nameOk = setError("fullName", "nameError",
    name.length < 3 ? "Please enter your full name (at least 3 letters)." : "");
  const emailOk = setError("email", "emailError",
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "Please enter a valid email, like you@example.com." : "");
  const dateOk = setError("tourDate", "dateError",
    dateValue === "" ? "Please choose a date." :
    chosenDate < today ? "The date cannot be in the past." : "");
  const groupOk = setError("groupSize", "groupError",
    !Number.isInteger(groupSize) || groupSize < 1 || groupSize > 10 ? "Group size must be from 1 to 10." : "");

  let guideOk = true;
  if (selectedGuide === null) {
    document.getElementById("guideError").textContent = "Please select a guide from the list above.";
    guideOk = false;
  }

  if (!(nameOk && emailOk && dateOk && groupOk && guideOk)) {
    return;
  }

  // Everything is valid: create a booking reference and save the booking
  const reference = "TMN-" + Math.floor(100000 + Math.random() * 900000);
  const bookings = loadData("tamanBookings", []);
  bookings.push({
    reference: reference,
    guide: selectedGuide.name,
    name: name,
    email: email,
    date: dateValue,
    groupSize: groupSize,
    days: Number(tourDays.value),
    total: selectedGuide.pricePerDay * Number(tourDays.value)
  });
  saveData("tamanBookings", bookings);

  bookingConfirm.innerHTML =
    "<strong>Booking confirmed!</strong> Reference <strong>" + reference + "</strong>.<br>" +
    selectedGuide.name + " will meet you on " + dateValue + " for " + tourDays.value + " day(s). " +
    "Total: " + formatEGP(selectedGuide.pricePerDay * Number(tourDays.value)) + ", paid to the guide on the day.";
  bookingConfirm.classList.remove("hidden");
  bookingForm.reset();
  selectedGuide = null;
  selectedGuideText.textContent = "Choose a guide above to start your booking.";
  updateTotal();
  showGuides();
});

// 7. The date picker should not allow past dates
const now = new Date();
const todayText = now.getFullYear() + "-" +
  String(now.getMonth() + 1).padStart(2, "0") + "-" +
  String(now.getDate()).padStart(2, "0");
document.getElementById("tourDate").min = todayText;   // format YYYY-MM-DD

// 8. Start
showGuides();
