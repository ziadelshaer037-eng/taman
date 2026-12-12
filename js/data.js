/* =========================================================
   Taman — shared sample data
   Author: Ziad Mahmoud Elshaer
   Note: prices are sample estimates for this course prototype,
   not official figures.
   ========================================================= */

// Places used by the Explore page and the Trip Planner
const PLACES = [
  { id: 1, name: "Giza Pyramids & Sphinx", city: "Cairo", category: "History", price: 700, hours: 3, emoji: "🔺", color: "#F3DDB3" },
  { id: 2, name: "Grand Egyptian Museum", city: "Cairo", category: "Museum", price: 1450, hours: 4, emoji: "🏛️", color: "#E6D5C3" },
  { id: 3, name: "Khan el-Khalili Bazaar", city: "Cairo", category: "Shopping", price: 0, hours: 2, emoji: "🛍️", color: "#F1C9A8" },
  { id: 4, name: "Al-Azhar Park", city: "Cairo", category: "Nature", price: 50, hours: 2, emoji: "🌳", color: "#CFE3C7" },
  { id: 5, name: "Karnak Temple", city: "Luxor", category: "History", price: 600, hours: 3, emoji: "🏺", color: "#F3DDB3" },
  { id: 6, name: "Valley of the Kings", city: "Luxor", category: "History", price: 750, hours: 3, emoji: "⚱️", color: "#EBD2A6" },
  { id: 7, name: "Felucca ride on the Nile", city: "Luxor", category: "Nature", price: 400, hours: 1, emoji: "⛵", color: "#C9E0E6" },
  { id: 8, name: "Philae Temple", city: "Aswan", category: "History", price: 550, hours: 2, emoji: "🛕", color: "#F3DDB3" },
  { id: 9, name: "Nubian Village", city: "Aswan", category: "Culture", price: 200, hours: 3, emoji: "🎨", color: "#F6D6E0" },
  { id: 10, name: "Qaitbay Citadel", city: "Alexandria", category: "History", price: 200, hours: 2, emoji: "🏰", color: "#E6D5C3" },
  { id: 11, name: "Bibliotheca Alexandrina", city: "Alexandria", category: "Museum", price: 250, hours: 2, emoji: "📚", color: "#D6DDEB" },
  { id: 12, name: "Ras Mohammed snorkelling", city: "Sharm El Sheikh", category: "Nature", price: 900, hours: 6, emoji: "🐠", color: "#C9E0E6" }
];

// Fair price ranges (EGP) used by the Fair Price Guide
const FAIR_PRICES = [
  { item: "Taxi / ride-hailing, per km", category: "Transport", min: 10, max: 15 },
  { item: "Airport taxi, Cairo Airport to Downtown", category: "Transport", min: 350, max: 500 },
  { item: "Metro ticket (Cairo)", category: "Transport", min: 8, max: 20 },
  { item: "Felucca, 1 hour (whole boat)", category: "Transport", min: 300, max: 500 },
  { item: "Bottle of water, 1.5 L", category: "Food", min: 10, max: 20 },
  { item: "Koshary, regular plate", category: "Food", min: 40, max: 80 },
  { item: "Falafel sandwich", category: "Food", min: 10, max: 25 },
  { item: "Fresh juice, large", category: "Food", min: 30, max: 60 },
  { item: "Papyrus print, small", category: "Souvenirs", min: 100, max: 250 },
  { item: "Cotton scarf", category: "Souvenirs", min: 150, max: 350 },
  { item: "Alabaster statue, small", category: "Souvenirs", min: 200, max: 500 },
  { item: "Camel ride at the Pyramids, 30 min", category: "Activities", min: 300, max: 500 }
];

// Verified local guides used by the Guide Booking page
const GUIDES = [
  { id: 1, name: "Mariam Fathy", city: "Cairo", languages: ["English", "French"], pricePerDay: 1800, rating: 4.9, initials: "MF" },
  { id: 2, name: "Omar Hassan", city: "Cairo", languages: ["English", "German"], pricePerDay: 1600, rating: 4.7, initials: "OH" },
  { id: 3, name: "Nada Samir", city: "Luxor", languages: ["English", "Spanish"], pricePerDay: 1500, rating: 4.8, initials: "NS" },
  { id: 4, name: "Karim Adel", city: "Luxor", languages: ["English", "Italian"], pricePerDay: 1400, rating: 4.6, initials: "KA" },
  { id: 5, name: "Hana Mostafa", city: "Aswan", languages: ["English", "German"], pricePerDay: 1300, rating: 4.9, initials: "HM" },
  { id: 6, name: "Youssef Nabil", city: "Alexandria", languages: ["English", "French"], pricePerDay: 1350, rating: 4.5, initials: "YN" }
];

// City coordinates used by the Weather page (Open-Meteo needs latitude and longitude)
const CITIES = {
  Cairo: { lat: 30.0444, lon: 31.2357 },
  Luxor: { lat: 25.6872, lon: 32.6396 },
  Aswan: { lat: 24.0889, lon: 32.8998 },
  Alexandria: { lat: 31.2001, lon: 29.9187 },
  "Sharm El Sheikh": { lat: 27.9158, lon: 34.3300 }
};
