function findLocationByName(name) {
  return SITE_DATA.locations.find(l => l.name === name) || SITE_DATA.locations[0];
}

function findVehicleById(id) {
  return SITE_DATA.vehicles.find(v => v.id === id) || SITE_DATA.vehicles[0];
}

function haversineKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const toRad = deg => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c * 1.28);
}

function estimateDistanceBetweenLocations(fromName, toName) {
  if (!fromName || !toName || fromName === toName) return 0;
  const a = findLocationByName(fromName);
  const b = findLocationByName(toName);
  return Math.max(10, haversineKm(a.lat, a.lng, b.lat, b.lng));
}

function findNearestLocation(lat, lng) {
  let best = SITE_DATA.locations[0];
  let bestDist = Infinity;
  SITE_DATA.locations.forEach(loc => {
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
      if (onSuccess) onSuccess(found.location, latitude, longitude);
    },
    err => {
      if (onError) onError(err && err.message ? err.message : "Could not read live location.");
    },
    { enableHighAccuracy: true, timeout: 10000 }
  );
}

function formatMoneyFromUSD(usdAmount, currency = "USD") {
  const rate = SITE_DATA.currencyRatesFromUSD[currency] || 1;
  const val = usdAmount * rate;
  const symbols = { USD: "$", LKR: "Rs ", EUR: "€", GBP: "£", AUD: "A$", INR: "₹" };
  const sym = symbols[currency] || "$";
  return `${sym}${Math.round(val).toLocaleString()}`;
}

function formatMoneyFromLKR(lkrAmount, currency = "USD") {
  const lkrPerUSD = SITE_DATA.currencyRatesFromUSD.LKR || 300;
  const usdVal = lkrAmount / lkrPerUSD;
  return formatMoneyFromUSD(usdVal, currency);
}

// Under 3 days: per-km LKR; 3+ days: per-day USD (-$7/day when freeDriverStay is checked)
function calculateTripQuote({ vehicleId, days = 3, totalKm = 0, freeDriverStay = false }) {
  const vehicle = findVehicleById(vehicleId);
  const safeDays = Math.max(1, Number(days) || 1);
  const safeKm = Math.max(0, Number(totalKm) || 0);
  const lkrPerUSD = SITE_DATA.currencyRatesFromUSD.LKR || 300;

  let baseUSD = 0;
  let billingMode = "";

  if (safeDays < 3) {
    const totalLKR = safeKm * vehicle.kmRateLKR;
    baseUSD = totalLKR / lkrPerUSD;
    billingMode = `Per-km rate (${vehicle.kmRateLKR} LKR/km × ${safeKm} km)`;
  } else {
    const effectiveDayRate = Math.max(15, vehicle.dayRateUSD - (freeDriverStay ? 7 : 0));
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
  const lkrPerUSD = SITE_DATA.currencyRatesFromUSD.LKR || 300;
  const totalUSD = (km * vehicle.kmRateLKR) / lkrPerUSD;

  return {
    vehicle,
    pickup,
    dropoff,
    km,
    totalUSD: Math.round(totalUSD * 100) / 100
  };
}

function buildWhatsAppUrl(message) {
  const num = SITE_DATA.brand.whatsappNumber || "94715590699";
  return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
}