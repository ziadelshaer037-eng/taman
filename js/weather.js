/* Feature 5 — Weather & Packing Assistant
   Author: Ziad Mahmoud Elshaer
   Live API: Open-Meteo forecast API (free, no key) — https://open-meteo.com/ */

// 1. Elements
const cityForm = document.getElementById("cityForm");
const citySelect = document.getElementById("citySelect");
const weatherStatus = document.getElementById("weatherStatus");
const weatherError = document.getElementById("weatherError");
const weatherContent = document.getElementById("weatherContent");
const forecastGrid = document.getElementById("forecastGrid");
const packingList = document.getElementById("packingList");

// 2. Open-Meteo sends a "weather code" number. This turns it into words and an icon.
function describeWeather(code) {
  if (code === 0) return { text: "Clear sky", icon: "☀️" };
  if (code <= 2) return { text: "Partly cloudy", icon: "⛅" };
  if (code === 3) return { text: "Cloudy", icon: "☁️" };
  if (code <= 48) return { text: "Fog", icon: "🌫️" };
  if (code <= 67) return { text: "Rain", icon: "🌧️" };
  if (code <= 77) return { text: "Snow", icon: "❄️" };
  if (code <= 82) return { text: "Showers", icon: "🌦️" };
  return { text: "Thunderstorm", icon: "⛈️" };
}

// 3. Build the API address for a city and fetch the forecast
function getForecast(cityName) {
  const city = CITIES[cityName];
  if (!city) {
    showError("Please choose a city from the list.");
    return;
  }

  const url = "https://api.open-meteo.com/v1/forecast" +
    "?latitude=" + city.lat +
    "&longitude=" + city.lon +
    "&current=temperature_2m,weather_code,wind_speed_10m" +
    "&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,uv_index_max" +
    "&timezone=Africa%2FCairo&forecast_days=5";

  weatherStatus.textContent = "Loading forecast for " + cityName + "…";
  weatherStatus.classList.remove("hidden");
  weatherError.classList.add("hidden");

  fetch(url)
    .then(function (response) {
      if (!response.ok) {
        throw new Error("Network response was not OK");
      }
      return response.json();
    })
    .then(function (data) {
      showWeather(cityName, data);
    })
    .catch(function () {
      showError("Sorry, we could not load the weather right now. Check your internet connection and try again.");
    });
}

function showError(message) {
  weatherStatus.classList.add("hidden");
  weatherContent.classList.add("hidden");
  weatherError.textContent = message;
  weatherError.classList.remove("hidden");
}

// 4. Put the API data on the page
function showWeather(cityName, data) {
  weatherStatus.classList.add("hidden");
  weatherContent.classList.remove("hidden");

  // Current weather
  const now = describeWeather(data.current.weather_code);
  document.getElementById("cityName").textContent = cityName;
  document.getElementById("currentTemp").textContent = Math.round(data.current.temperature_2m) + "°C";
  document.getElementById("currentDesc").textContent = now.icon + " " + now.text;
  document.getElementById("currentWind").textContent = "Wind " + Math.round(data.current.wind_speed_10m) + " km/h";

  // 5-day forecast cards
  forecastGrid.innerHTML = "";
  const daily = data.daily;
  for (let i = 0; i < daily.time.length; i++) {
    const day = describeWeather(daily.weather_code[i]);
    const dateLabel = new Date(daily.time[i] + "T00:00:00")
      .toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });

    const card = document.createElement("div");
    card.className = "card day-card";
    card.innerHTML =
      "<p><strong>" + dateLabel + "</strong></p>" +
      '<p class="icon">' + day.icon + "</p>" +
      '<p class="temp">' + Math.round(daily.temperature_2m_max[i]) + "° / " + Math.round(daily.temperature_2m_min[i]) + "°</p>" +
      "<p>" + day.text + "</p>" +
      "<p>🌧 " + daily.precipitation_probability_max[i] + "% · UV " + Math.round(daily.uv_index_max[i]) + "</p>";
    forecastGrid.appendChild(card);
  }

  makePackingList(cityName, daily);
}

// 5. Packing list rules based on the forecast
function makePackingList(cityName, daily) {
  const maxTemp = Math.max.apply(null, daily.temperature_2m_max);
  const minTemp = Math.min.apply(null, daily.temperature_2m_min);
  const maxRain = Math.max.apply(null, daily.precipitation_probability_max);
  const maxUV = Math.max.apply(null, daily.uv_index_max);

  const items = ["💧 Refillable water bottle", "👟 Comfortable walking shoes", "🪪 Passport copy and some cash in EGP"];

  if (maxTemp >= 30) items.push("🧢 Wide hat and light, loose clothes");
  if (maxUV >= 6) items.push("🧴 Sunscreen SPF 50 and sunglasses");
  if (minTemp <= 15) items.push("🧥 Warm jacket for the evenings");
  if (maxTemp < 25 && minTemp > 15) items.push("👕 Light layers you can add or remove");
  if (maxRain >= 40) items.push("☂️ Small umbrella or rain jacket");
  if (cityName === "Sharm El Sheikh" || cityName === "Alexandria") items.push("🩱 Swimwear and a beach towel");
  items.push("🧣 A scarf to cover shoulders at religious sites");

  document.getElementById("packingIntro").textContent =
    "Over the next 5 days, " + cityName + " ranges from " + Math.round(minTemp) + "°C to " + Math.round(maxTemp) +
    "°C, with up to " + maxRain + "% chance of rain and UV up to " + Math.round(maxUV) + ".";

  packingList.innerHTML = "";
  items.forEach(function (item) {
    const li = document.createElement("li");
    li.textContent = item;
    packingList.appendChild(li);
  });
}

// 6. Load the chosen city when the form is submitted, and Cairo when the page opens
cityForm.addEventListener("submit", function (event) {
  event.preventDefault();
  getForecast(citySelect.value);
});

getForecast("Cairo");
