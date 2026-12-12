/* Home page — live USD to EGP rate in the hero card
   Author: Ziad Mahmoud Elshaer */

const homeRate = document.getElementById("homeRate");
const homeRateNote = document.getElementById("homeRateNote");

// Ask the free ExchangeRate-API for today's rates with USD as the base
fetch("https://open.er-api.com/v6/latest/USD")
  .then(function (response) {
    if (!response.ok) {
      throw new Error("Network response was not OK");
    }
    return response.json();          // turn the JSON text into a JavaScript object
  })
  .then(function (data) {
    const egp = data.rates.EGP;      // e.g. 48.6
    homeRate.textContent = egp.toFixed(2) + " EGP";
    homeRateNote.textContent = "Live rate, updated " + data.time_last_update_utc.slice(0, 16);
  })
  .catch(function () {
    homeRate.textContent = "—";
    homeRateNote.textContent = "Could not load the live rate. Check your internet connection.";
  });
