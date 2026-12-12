/* Feature 1 — Explore places (search, filter, sort, save to trip)
   Author: Ziad Mahmoud Elshaer */

// 1. Get the elements we need from the page
const searchInput = document.getElementById("searchInput");
const cityFilter = document.getElementById("cityFilter");
const categoryFilter = document.getElementById("categoryFilter");
const sortSelect = document.getElementById("sortSelect");
const resetBtn = document.getElementById("resetBtn");
const placesGrid = document.getElementById("placesGrid");
const noResults = document.getElementById("noResults");
const resultCount = document.getElementById("resultCount");
const searchError = document.getElementById("searchError");
const savedMessage = document.getElementById("savedMessage");

// 2. Read the user's choices and show only the matching places
function showPlaces() {
  const text = searchInput.value.trim().toLowerCase();
  const city = cityFilter.value;
  const category = categoryFilter.value;

  // Wrong input: only letters, numbers, spaces and - ' & are allowed in the search
  if (/[^a-z0-9\s\-'&]/i.test(text)) {
    searchError.textContent = "Please use letters and numbers only.";
    searchInput.classList.add("invalid");
    return;
  }
  searchError.textContent = "";
  searchInput.classList.remove("invalid");

  // Keep a place only if it passes all three filters
  let results = PLACES.filter(function (place) {
    const matchesText = place.name.toLowerCase().includes(text);
    const matchesCity = city === "All" || place.city === city;
    const matchesCategory = category === "All" || place.category === category;
    return matchesText && matchesCity && matchesCategory;
  });

  // Sort the results
  if (sortSelect.value === "priceLow") {
    results.sort(function (a, b) { return a.price - b.price; });
  } else if (sortSelect.value === "priceHigh") {
    results.sort(function (a, b) { return b.price - a.price; });
  } else {
    results.sort(function (a, b) { return a.name.localeCompare(b.name); });
  }

  renderCards(results);
}

// 3. Build one card per place and put them on the page
function renderCards(results) {
  placesGrid.innerHTML = "";
  const saved = loadData("tamanSaved", []);

  if (results.length === 0) {
    noResults.classList.remove("hidden");
    resultCount.textContent = "";
    return;
  }
  noResults.classList.add("hidden");
  resultCount.textContent = "Showing " + results.length + " of " + PLACES.length + " places";

  results.forEach(function (place) {
    const isSaved = saved.includes(place.id);
    const priceText = place.price === 0 ? "Free entry" : formatEGP(place.price);

    const card = document.createElement("article");
    card.className = "card place-card";
    card.innerHTML =
      '<div class="place-img" style="background:' + place.color + '">' + place.emoji + "</div>" +
      '<div class="place-body">' +
        "<div><span class=\"tag\">" + place.city + '</span><span class="tag">' + place.category + "</span></div>" +
        "<h3>" + place.name + "</h3>" +
        '<div class="place-meta"><span>' + priceText + "</span><span>⏱ " + place.hours + " h</span></div>" +
        '<button class="btn btn-small" data-id="' + place.id + '">' +
          (isSaved ? "✓ Saved to trip" : "+ Save to trip") +
        "</button>" +
      "</div>";
    placesGrid.appendChild(card);
  });
}

// 4. Save or unsave a place when its button is clicked
placesGrid.addEventListener("click", function (event) {
  if (!event.target.matches("button[data-id]")) {
    return;
  }
  const id = Number(event.target.dataset.id);
  let saved = loadData("tamanSaved", []);
  const place = PLACES.find(function (p) { return p.id === id; });

  if (saved.includes(id)) {
    saved = saved.filter(function (savedId) { return savedId !== id; });
    savedMessage.textContent = place.name + " was removed from your trip.";
  } else {
    saved.push(id);
    savedMessage.innerHTML = place.name + ' was saved. <a href="planner.html">Open the Trip Planner</a>';
  }
  saveData("tamanSaved", saved);
  savedMessage.classList.remove("hidden");
  showPlaces();
});

// 5. Run the filter every time the user types or changes a choice
searchInput.addEventListener("input", showPlaces);
cityFilter.addEventListener("change", showPlaces);
categoryFilter.addEventListener("change", showPlaces);
sortSelect.addEventListener("change", showPlaces);

resetBtn.addEventListener("click", function () {
  searchInput.value = "";
  cityFilter.value = "All";
  categoryFilter.value = "All";
  sortSelect.value = "name";
  showPlaces();
});

// Stop the form from reloading the page if the user presses Enter
document.getElementById("filterForm").addEventListener("submit", function (event) {
  event.preventDefault();
});

// 6. Show all places when the page first opens
showPlaces();
