# Taman — travel Egypt at the fair price

**BINF 301 – Information & Communication Architecture, GIU**
Team ID: NA · Built by **Ziad Mahmoud Elshaer** (ID: 19002870)

**Repository:** https://github.com/ziadelshaer037-eng/taman

## The idea
Visitors to Egypt rarely know what a taxi ride, a souvenir or a guide should cost. They overpay, or spend the trip worried about being overcharged. **Taman** (تمن, Egyptian Arabic for "price") is a website that puts fair price ranges, live exchange rates, a trip planner, verified local guides and a weather-based packing list in one place.

**Target users:** international tourists and Arab visitors planning or taking a trip to Egypt.

## Features (owner: Ziad Mahmoud Elshaer, all features)
| # | Feature | Page | What it does |
|---|---------|------|--------------|
| 1 | Explore places | `explore.html` | Search, filter by city and type, sort by price, save places to the trip |
| 2 | Fair Price Guide | `prices.html` | Live currency converter (API), quote checker, fair price table |
| 3 | Trip Planner | `planner.html` | Set 1–14 days, add saved places to days, total budget, saved in the browser |
| 4 | Verified Guides | `guides.html` | Filter guides by city and language, validated booking form, booking reference |
| 5 | Weather & Packing | `weather.html` | Live 5-day forecast (API) and a packing list generated from it |

## User stories (summary — full list with acceptance criteria in the PD1 document)
- As a first-time tourist, I want to filter sights by city so that I only see places I can visit on my route.
- As a budget traveller, I want to sort sights by ticket price so that I can plan within my budget.
- As a tourist paying in dollars, I want to convert an amount to EGP at the live rate so that I know what I am really paying.
- As a tourist who was quoted a price, I want to check it against a fair range so that I know if I am being overcharged.
- As a traveller with limited time, I want to set how many days I have so that my plan fits my trip.
- As a budget traveller, I want to add places to days and see the total so that I know how much to bring.
- As a tourist who doesn't speak Arabic, I want to filter guides by language so that I find one I can talk to.
- As a tourist, I want to book a guide with a clear form so that I receive a confirmed booking at a fixed price.
- As a traveller, I want to see the 5-day forecast for my destination so that I plan outdoor visits on good days.
- As a traveller packing my bag, I want a packing list based on the forecast so that I bring the right things.

## Figma prototype
- Prototype: https://www.figma.com/proto/Uba7HTtVLMBt6gCTcitX29/Taman---BINF-301-Prototype---Ziad-Mahmoud-Elshaer?node-id=1-144&starting-point-node-id=1%3A144
- Design file: https://www.figma.com/design/Uba7HTtVLMBt6gCTcitX29/Taman---BINF-301-Prototype---Ziad-Mahmoud-Elshaer

## Live APIs
- **ExchangeRate-API (open access):** `https://open.er-api.com/v6/latest/USD` — Home and Fair Price Guide
- **Open-Meteo Forecast API:** `https://api.open-meteo.com/v1/forecast` — Weather & Packing

Both are free and need no API key.

## How to run
Open `index.html` in a browser, or use VS Code's Live Server. An internet connection is needed for the live rates and the weather.

## Folder structure
```
index.html  explore.html  prices.html  planner.html  guides.html  weather.html
css/style.css          shared stylesheet
js/main.js             shared: mobile menu, active link, localStorage helpers
js/data.js             sample data: places, prices, guides, city coordinates
js/home.js  js/explore.js  js/prices.js  js/planner.js  js/guides.js  js/weather.js
```

Prices in `data.js` are sample estimates for this course prototype.
