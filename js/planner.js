/* Feature 3 — Trip Planner (days, add/remove places, total budget)
   Author: Ziad Mahmoud Elshaer
   The plan is saved in localStorage as: { days: 3, items: [ { day: 1, placeId: 2 }, ... ] } */

// 1. Elements
const daysForm = document.getElementById("daysForm");
const daysInput = document.getElementById("daysInput");
const daysError = document.getElementById("daysError");
const clearPlanBtn = document.getElementById("clearPlanBtn");
const addForm = document.getElementById("addForm");
const placeSelect = document.getElementById("placeSelect");
const daySelect = document.getElementById("daySelect");
const placeError = document.getElementById("placeError");
const addMessage = document.getElementById("addMessage");
const savedHint = document.getElementById("savedHint");
const daysContainer = document.getElementById("daysContainer");
const totalBudget = document.getElementById("totalBudget");

// 2. Load the saved plan, or start a new 3-day plan
let plan = loadData("tamanPlan", { days: 3, items: [] });
daysInput.value = plan.days;

// Find a place object by its id
function getPlace(id) {
  return PLACES.find(function (p) { return p.id === id; });
}

// 3. Fill the "Place" list: places saved on the Explore page come first
function fillPlaceSelect() {
  const saved = loadData("tamanSaved", []);
  placeSelect.innerHTML = '<option value="">Choose a place…</option>';

  const savedPlaces = PLACES.filter(function (p) { return saved.includes(p.id); });
  const otherPlaces = PLACES.filter(function (p) { return !saved.includes(p.id); });

  if (savedPlaces.length > 0) {
    addGroup("Saved from Explore", savedPlaces);
    savedHint.textContent = "You have " + savedPlaces.length + " saved place(s) from the Explore page.";
  } else {
    savedHint.innerHTML = 'Tip: save places on the <a href="explore.html">Explore page</a> and they will appear first here.';
  }
  addGroup("All places", otherPlaces);
}

function addGroup(label, places) {
  const group = document.createElement("optgroup");
  group.label = label;
  places.forEach(function (p) {
    const option = document.createElement("option");
    option.value = p.id;
    option.textContent = p.name + " (" + p.city + ")";
    group.appendChild(option);
  });
  placeSelect.appendChild(group);
}

// 4. Fill the "Day" list: Day 1 ... Day N
function fillDaySelect() {
  daySelect.innerHTML = "";
  for (let d = 1; d <= plan.days; d++) {
    const option = document.createElement("option");
    option.value = d;
    option.textContent = "Day " + d;
    daySelect.appendChild(option);
  }
}

// 5. Draw every day with its places, and the total budget
function renderPlan() {
  daysContainer.innerHTML = "";
  let total = 0;

  for (let d = 1; d <= plan.days; d++) {
    const dayItems = plan.items.filter(function (item) { return item.day === d; });
    let dayHours = 0;
    let listHTML = "";

    dayItems.forEach(function (item) {
      const place = getPlace(item.placeId);
      dayHours += place.hours;
      total += place.price;
      listHTML +=
        '<div class="plan-item">' +
          "<span>" + place.emoji + " " + place.name + "<br><small>" + (place.price === 0 ? "Free" : formatEGP(place.price)) + " · " + place.hours + " h</small></span>" +
          '<button class="remove-btn" title="Remove" data-day="' + d + '" data-id="' + place.id + '">✕</button>' +
        "</div>";
    });

    if (dayItems.length === 0) {
      listHTML = '<p class="rate-note">Nothing planned yet.</p>';
    }

    // Warn if a day is longer than 10 hours
    const warning = dayHours > 10 ? '<p class="error-text">This day has ' + dayHours + " hours of visits. Consider moving something.</p>" : "";

    const block = document.createElement("div");
    block.className = "panel day-block";
    block.innerHTML = "<h3>Day " + d + "<small class=\"rate-note\">" + dayHours + " h</small></h3>" + listHTML + warning;
    daysContainer.appendChild(block);
  }

  totalBudget.textContent = formatEGP(total);
  saveData("tamanPlan", plan);
}

// 6. Change the number of days (with validation 1–14)
daysForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const days = Number(daysInput.value);

  if (!Number.isInteger(days) || days < 1 || days > 14) {
    daysError.textContent = "Please enter a whole number from 1 to 14.";
    daysInput.classList.add("invalid");
    return;
  }
  daysError.textContent = "";
  daysInput.classList.remove("invalid");

  plan.days = days;
  // Remove places that were in days that no longer exist
  plan.items = plan.items.filter(function (item) { return item.day <= days; });
  fillDaySelect();
  renderPlan();
});

// 7. Add a place to a day
addForm.addEventListener("submit", function (event) {
  event.preventDefault();
  addMessage.classList.remove("message-success", "message-warning");

  if (placeSelect.value === "") {
    placeError.textContent = "Please choose a place.";
    addMessage.classList.add("hidden");
    return;
  }
  placeError.textContent = "";

  const placeId = Number(placeSelect.value);
  const day = Number(daySelect.value);
  const place = getPlace(placeId);

  // Do not allow the same place twice in the whole trip
  const alreadyIn = plan.items.find(function (item) { return item.placeId === placeId; });
  if (alreadyIn) {
    addMessage.textContent = place.name + " is already in Day " + alreadyIn.day + ".";
    addMessage.classList.add("message-warning");
    addMessage.classList.remove("hidden");
    return;
  }

  plan.items.push({ day: day, placeId: placeId });
  addMessage.textContent = place.name + " was added to Day " + day + ".";
  addMessage.classList.add("message-success");
  addMessage.classList.remove("hidden");
  renderPlan();
});

// 8. Remove a place (click on ✕)
daysContainer.addEventListener("click", function (event) {
  if (!event.target.matches(".remove-btn")) {
    return;
  }
  const day = Number(event.target.dataset.day);
  const id = Number(event.target.dataset.id);
  plan.items = plan.items.filter(function (item) {
    return !(item.day === day && item.placeId === id);
  });
  renderPlan();
});

// 9. Clear the whole plan
clearPlanBtn.addEventListener("click", function () {
  plan.items = [];
  addMessage.classList.add("hidden");
  renderPlan();
});

// 10. Start
fillPlaceSelect();
fillDaySelect();
renderPlan();
