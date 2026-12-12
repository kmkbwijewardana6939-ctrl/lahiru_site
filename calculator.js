function normalizeLocationName(name) {
  return String(name || "").trim().toLowerCase();
}

function getValidLocations() {
  if (!window.SITE_DATA || !Array.isArray(SITE_DATA.locations)) return [];
  return SITE_DATA.locations.filter(
    loc =>
      loc &&
      typeof loc.name === "string" &&
      Number.isFinite(Number(loc.lat)) &&
      Number.isFinite(Number(loc.lng))
  );
}

function findLocationByName(name) {
  const locations = getValidLocations();
  if (!locations.length) return null;

  const target = normalizeLocationName(name);
  if (!target) return locations[0];

  return (
    locations.find(l => normalizeLocationName(l.name) === target) ||
    locations.find(l => normalizeLocationName(l.name).includes(target) || target.includes(normalizeLocationName(l.name))) ||
    null
  );
}

function findVehicleById(id) {
  const vehicles = (window.SITE_DATA && Array.isArray(SITE_DATA.vehicles)) ? SITE_DATA.vehicles : [];
  if (!vehicles.length) return null;
  return vehicles.find(v => String(v.id) === String(id)) || vehicles[0];
}

function haversineKm(lat1, lng1, lat2, lng2) {
  const nLat1 = Number(lat1);
  const nLng1 = Number(lng1);
  const nLat2 = Number(lat2);
  const nLng2 = Number(lng2);

  if (![nLat1, nLng1, nLat2, nLng2].every(Number.isFinite)) {
    return 0;
  }

  const R = 6371;
  const toRad = deg => (deg * Math.PI) / 180;
  const dLat = toRad(nLat2 - nLat1);
  const dLng = toRad(nLng2 - nLng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(nLat1)) * Math.cos(toRad(nLat2)) * Math.sin(dLng / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c * 1.28);
}

function estimateDistanceBetweenLocations(fromName, toName) {
  if (!fromName || !toName) return 0;
  const a = findLocationByName(fromName);
  const b = findLocationByName(toName);
  if (!a || !b) return 0;
  if (normalizeLocationName(a.name) === normalizeLocationName(b.name)) return 0;
  return Math.max(10, haversineKm(a.lat, a.lng, b.lat, b.lng));
}

function findNearestLocation(lat, lng) {
  const locations = getValidLocations();
  if (!locations.length) return { location: null, approxKm: 0 };

  let best = locations[0];
  let bestDist = Infinity;

  locations.forEach(loc => {
    const d = haversineKm(lat, lng, loc.lat, loc.lng);
    if (d < bestDist) {
      bestDist = d;
      best = loc;
    }
  });

  return { location: best, approxKm: bestDist };
}

function detectLiveLocation(onSuccess, onError) {
  if (!navigator.geolocation) {
    if (onError) onError("Live location is not supported in this browser.");
    return;
  }
  navigator.geolocation.getCurrentPosition(
    pos => {
      const { latitude, longitude } = pos.coords;
      const found = findNearestLocation(latitude, longitude);
      if (!found.location) {
        if (onError) onError("No valid locations configured in SITE_DATA.locations.");
        return;
      }
      if (onSuccess) onSuccess(found.location, latitude, longitude);
    },
    err => {
      if (onError) onError(err && err.message ? err.message : "Could not read live location.");
    },
    { enableHighAccuracy: true, timeout: 10000 }
  );
}

function formatMoneyFromUSD(usdAmount, currency = "USD") {
  const rates = (window.SITE_DATA && window.SITE_DATA.currencyRatesFromUSD) || {};
  const rate = Number(rates[currency]) || 1;
  const val = Number(usdAmount || 0) * rate;
  const symbols = { USD: "$", LKR: "Rs ", EUR: "€", GBP: "£", AUD: "A$", INR: "₹" };
  const sym = symbols[currency] || "$";
  return `${sym}${Math.round(val).toLocaleString()}`;
}

function formatMoneyFromLKR(lkrAmount, currency = "USD") {
  const rates = (window.SITE_DATA && window.SITE_DATA.currencyRatesFromUSD) || {};
  const lkrPerUSD = Number(rates.LKR) || 332.47;
  const usdVal = Number(lkrAmount || 0) / lkrPerUSD;
  return formatMoneyFromUSD(usdVal, currency);
}

// Under 3 days: per-km LKR; 3+ days: per-day USD (-$7/day when freeDriverStay is checked)
function calculateTripQuote({ vehicleId, days = 3, totalKm = 0, freeDriverStay = false }) {
  const vehicle = findVehicleById(vehicleId);
  const safeDays = Math.max(1, Number(days) || 1);
  const safeKm = Math.max(0, Number(totalKm) || 0);
  const rates = (window.SITE_DATA && window.SITE_DATA.currencyRatesFromUSD) || {};
  const lkrPerUSD = Number(rates.LKR) || 332.47;

  let baseUSD = 0;
  let billingMode = "";

  if (!vehicle) {
    return {
      vehicle: null,
      days: safeDays,
      km: safeKm,
      freeDriverStay: Boolean(freeDriverStay),
      totalUSD: 0,
      billingMode: ""
    };
  }

  if (safeDays < 3) {
    const totalLKR = safeKm * Number(vehicle.kmRateLKR || 0);
    baseUSD = totalLKR / lkrPerUSD;
    billingMode = `Per-km rate (${vehicle.kmRateLKR} LKR/km × ${safeKm} km)`;
  } else {
    const effectiveDayRate = Math.max(15, Number(vehicle.dayRateUSD || 0) - (freeDriverStay ? 7 : 0));
    baseUSD = safeDays * effectiveDayRate;
    billingMode = `${safeDays} days × $${effectiveDayRate}/day${freeDriverStay ? " (-$7 driver stay)" : ""}`;
  }

  return {
    vehicle,
    days: safeDays,
    km: safeKm,
    freeDriverStay: Boolean(freeDriverStay),
    totalUSD: Math.round(baseUSD * 100) / 100,
    billingMode
  };
}

function calculateDropQuote({ vehicleId, pickup, dropoff, customKm }) {
  const vehicle = findVehicleById(vehicleId);
  const km = customKm !== undefined && customKm !== "" && !isNaN(Number(customKm))
    ? Math.max(0, Number(customKm))
    : estimateDistanceBetweenLocations(pickup, dropoff);
  const rates = (window.SITE_DATA && window.SITE_DATA.currencyRatesFromUSD) || {};
  const lkrPerUSD = Number(rates.LKR) || 332.47;
  const totalUSD = vehicle ? (km * Number(vehicle.kmRateLKR || 0)) / lkrPerUSD : 0;

  return {
    vehicle,
    pickup,
    dropoff,
    km,
    totalUSD: Math.round(totalUSD * 100) / 100
  };
}

function buildWhatsAppUrl(message) {
  const brand = (window.SITE_DATA && window.SITE_DATA.brand) || {};
  const num = brand.whatsappNumber || "94715590699";
  return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
}