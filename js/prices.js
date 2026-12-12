/* Feature 2 — Fair Price Guide (live currency converter, quote checker, price table)
   Author: Ziad Mahmoud Elshaer
   Live API: ExchangeRate-API (open access) — https://open.er-api.com/v6/latest/USD */

// 1. Elements
const amountInput = document.getElementById("amountInput");
const currencySelect = document.getElementById("currencySelect");
const convertResult = document.getElementById("convertResult");
const rateNote = document.getElementById("rateNote");
const amountError = document.getElementById("amountError");

const itemSelect = document.getElementById("itemSelect");
const quoteInput = document.getElementById("quoteInput");
const quoteForm = document.getElementById("quoteForm");
const verdict = document.getElementById("verdict");

const priceCategory = document.getElementById("priceCategory");
const priceTableBody = document.getElementById("priceTableBody");
const tableCurrency = document.getElementById("tableCurrency");

// The rates object from the API, e.g. { USD: 1, EGP: 48.6, EUR: 0.92, ... }
let rates = null;

// 2. Get the live rates from the API
function loadRates() {
  fetch("https://open.er-api.com/v6/latest/USD")
    .then(function (response) {
      if (!response.ok) {
        throw new Error("Network response was not OK");
      }
      return response.json();
    })
    .then(function (data) {
      if (data.result !== "success") {
        throw new Error("API returned an error");
      }
      rates = data.rates;
      rateNote.textContent = "Live rate · last updated " + data.time_last_update_utc.slice(0, 16);
      convert();
      showPriceTable();
    })
    .catch(function () {
      convertResult.textContent = "—";
      rateNote.textContent = "Could not load live rates. Please check your connection and refresh.";
      showPriceTable();
    });
}

// 3. How many EGP is 1 unit of the chosen currency?
//    The API's base is USD, so: EGP per X = (EGP per USD) / (X per USD)
function egpPerUnit(currency) {
  return rates.EGP / rates[currency];
}

// 4. Converter: runs every time the amount or currency changes
function convert() {
  if (rates === null) {
    return;
  }
  const amount = Number(amountInput.value);

  if (amountInput.value === "" || amount <= 0) {
    amountError.textContent = "Enter an amount greater than 0.";
    amountInput.classList.add("invalid");
    convertResult.textContent = "—";
    return;
  }
  amountError.textContent = "";
  amountInput.classList.remove("invalid");

  const currency = currencySelect.value;
  const egp = amount * egpPerUnit(currency);
  convertResult.textContent = amount + " " + currency + " = " + formatEGP(egp);
}

amountInput.addEventListener("input", convert);
currencySelect.addEventListener("change", function () {
  convert();
  showPriceTable();
});

// 5. Fill the item list of the quote checker from the data
FAIR_PRICES.forEach(function (row, index) {
  const option = document.createElement("option");
  option.value = index;
  option.textContent = row.item;
  itemSelect.appendChild(option);
});

// 6. Quote checker: compare the quoted price with the fair range
quoteForm.addEventListener("submit", function (event) {
  event.preventDefault();
  let valid = true;

  if (itemSelect.value === "") {
    document.getElementById("itemError").textContent = "Please choose an item.";
    valid = false;
  } else {
    document.getElementById("itemError").textContent = "";
  }

  const quote = Number(quoteInput.value);
  if (quoteInput.value === "" || quote <= 0) {
    document.getElementById("quoteError").textContent = "Enter a price greater than 0.";
    quoteInput.classList.add("invalid");
    valid = false;
  } else {
    document.getElementById("quoteError").textContent = "";
    quoteInput.classList.remove("invalid");
  }

  if (!valid) {
    verdict.classList.add("hidden");
    return;
  }

  const row = FAIR_PRICES[itemSelect.value];
  const rangeText = row.min + "–" + row.max + " EGP";
  verdict.classList.remove("hidden", "message-success", "message-warning", "message-danger");

  if (quote <= row.max) {
    verdict.classList.add("message-success");
    verdict.textContent = "✓ Fair price. The usual range for this is " + rangeText + ".";
  } else if (quote <= row.max * 1.5) {
    verdict.classList.add("message-warning");
    verdict.textContent = "A bit high. The usual range is " + rangeText + ". You can politely ask for a lower price.";
  } else {
    verdict.classList.add("message-danger");
    const extra = Math.round(((quote - row.max) / row.max) * 100);
    verdict.textContent = "Too high: about " + extra + "% above the fair maximum (" + rangeText + ").";
  }
});

// 7. Price table, filtered by category, with a column in the chosen currency
function showPriceTable() {
  const category = priceCategory.value;
  const currency = currencySelect.value;
  tableCurrency.textContent = currency;
  priceTableBody.innerHTML = "";

  FAIR_PRICES.forEach(function (row) {
    if (category !== "All" && row.category !== category) {
      return;
    }
    let converted = "—";
    if (rates !== null) {
      const perUnit = egpPerUnit(currency);
      converted = (row.min / perUnit).toFixed(2) + "–" + (row.max / perUnit).toFixed(2);
    }
    const tr = document.createElement("tr");
    tr.innerHTML =
      "<td>" + row.item + "</td>" +
      "<td>" + row.category + "</td>" +
      "<td>" + row.min + "–" + row.max + "</td>" +
      "<td>" + converted + "</td>";
    priceTableBody.appendChild(tr);
  });
}

priceCategory.addEventListener("change", showPriceTable);

// 8. Start
loadRates();
