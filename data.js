const FALLBACK_IMG = "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80";

const SITE_DATA = {
  brand: {
    name: "LAHIRU TOURS AND TRAVELS",
    tagline: "Your journey · Our priority",
    phoneDisplay: "071 559 0699",
    whatsappNumber: "94715590699",
    email: "lahirutoursandtravel@gmail.com",
    facebookUrl: "https://www.facebook.com/share/17d57e1tY9/",
    tiktokUrl: "https://www.tiktok.com/@lahiru.tours8?_r=1&_t=ZS-93gL6yT4tE6",
    developerName: "Kaveesha B Wijewardhana",
    developerUrl: "https://www.facebook.com/share/17d57e1tY9/"
  },

  assets: {
    logoImage: "logo.jpg",
    mapImage: "map.png",
    pageBgImage: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=80"
  },

  currencyRatesFromUSD: {
    USD: 1,
    LKR: 300,
    EUR: 0.92,
    GBP: 0.79,
    AUD: 1.52,
    INR: 84
  },

  vehicles: [
    {
      id: "alto",
      category: "Budget · Alto",
      models: ["Suzuki Alto"],
      maxPassengers: 3,
      dayRateUSD: 40,
      kmRateLKR: 95,
      image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=900&q=80"
    },
    {
      id: "wagonr",
      category: "Compact · Wagon R",
      models: ["Suzuki Wagon R"],
      maxPassengers: 3,
      dayRateUSD: 45,
      kmRateLKR: 105,
      image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=80"
    },
    {
      id: "semi",
      category: "Semi-Luxury · Car",
      models: ["Toyota Axio / Belta"],
      maxPassengers: 3,
      dayRateUSD: 55,
      kmRateLKR: 125,
      image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80"
    },
    {
      id: "minivan",
      category: "Family · Mini Van",
      models: ["Suzuki Every / NV200"],
      maxPassengers: 5,
      dayRateUSD: 60,
      kmRateLKR: 135,
      image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=900&q=80"
    },
    {
      id: "car",
      category: "Comfort · Sedan Car",
      models: ["Toyota Prius / Premise"],
      maxPassengers: 4,
      dayRateUSD: 65,
      kmRateLKR: 145,
      image: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=900&q=80"
    },
    {
      id: "kdh-flat",
      category: "Group · KDH Flat Roof",
      models: ["Toyota KDH Flat Roof"],
      maxPassengers: 9,
      dayRateUSD: 85,
      kmRateLKR: 195,
      image: "https://images.unsplash.com/photo-1464219789935-c2d9d9aba644?auto=format&fit=crop&w=900&q=80"
    },
    {
      id: "kdh-high",
      category: "Executive · KDH High Roof",
      models: ["Toyota KDH High Roof"],
      maxPassengers: 12,
      dayRateUSD: 100,
      kmRateLKR: 235,
      image: "https://images.unsplash.com/photo-1570125909238-79569a2c4f67?auto=format&fit=crop&w=900&q=80"
    }
  ],

  locations: [
    { name: "Colombo Airport (BIA)", district: "Gampaha", lat: 7.1808, lng: 79.8841 },
    { name: "Negombo", district: "Gampaha", lat: 7.2008, lng: 79.8358 },
    { name: "Colombo", district: "Colombo", lat: 6.9271, lng: 79.8612 },
    { name: "Mount Lavinia", district: "Colombo", lat: 6.8390, lng: 79.8648 },
    { name: "Kalutara", district: "Kalutara", lat: 6.5854, lng: 79.9607 },
    { name: "Bentota", district: "Kalutara", lat: 6.4259, lng: 79.9958 },
    { name: "Kandy", district: "Kandy", lat: 7.2906, lng: 80.6337 },
    { name: "Pinnawala", district: "Kegalle", lat: 7.3005, lng: 80.3863 },
    { name: "Mawanella", district: "Kegalle", lat: 7.2512, lng: 80.4456 },
    { name: "Kitulgala", district: "Kegalle", lat: 6.9905, lng: 80.4158 },
    { name: "Ratnapura", district: "Ratnapura", lat: 6.6828, lng: 80.3992 },
    { name: "Sinharaja", district: "Ratnapura", lat: 6.4064, lng: 80.4600 },
    { name: "Adam's Peak (Nallathanniya)", district: "Nuwara Eliya", lat: 6.8096, lng: 80.4994 },
    { name: "Nuwara Eliya", district: "Nuwara Eliya", lat: 6.9497, lng: 80.7891 },
    { name: "Hatton", district: "Nuwara Eliya", lat: 6.8916, lng: 80.5956 },
    { name: "Ella", district: "Badulla", lat: 6.8667, lng: 81.0466 },
    { name: "Haputale", district: "Badulla", lat: 6.7667, lng: 80.9583 },
    { name: "Bandarawela", district: "Badulla", lat: 6.8322, lng: 80.9867 },
    { name: "Badulla", district: "Badulla", lat: 6.9934, lng: 81.0550 },
    { name: "Dambulla", district: "Matale", lat: 7.8731, lng: 80.6511 },
    { name: "Sigiriya", district: "Matale", lat: 7.9570, lng: 80.7603 },
    { name: "Matale", district: "Matale", lat: 7.4675, lng: 80.6234 },
    { name: "Riverston", district: "Matale", lat: 7.5280, lng: 80.7390 },
    { name: "Anuradhapura", district: "Anuradhapura", lat: 8.3114, lng: 80.4037 },
    { name: "Polonnaruwa", district: "Polonnaruwa", lat: 7.9403, lng: 81.0188 },
    { name: "Minneriya", district: "Polonnaruwa", lat: 8.0333, lng: 80.8500 },
    { name: "Galle", district: "Galle", lat: 6.0535, lng: 80.2210 },
    { name: "Unawatuna", district: "Galle", lat: 6.0174, lng: 80.2489 },
    { name: "Hikkaduwa", district: "Galle", lat: 6.1395, lng: 80.1063 },
    { name: "Weligama", district: "Matara", lat: 5.9746, lng: 80.4296 },
    { name: "Mirissa", district: "Matara", lat: 5.9483, lng: 80.4716 },
    { name: "Udawalawe", district: "Ratnapura", lat: 6.4400, lng: 80.8900 },
    { name: "Tissamaharama", district: "Hambantota", lat: 6.2785, lng: 81.2870 },
    { name: "Yala National Park", district: "Hambantota", lat: 6.3667, lng: 81.5167 },
    { name: "Tangalle", district: "Hambantota", lat: 6.0240, lng: 80.7911 },
    { name: "Trincomalee", district: "Trincomalee", lat: 8.5874, lng: 81.2152 },
    { name: "Pasikudah", district: "Batticaloa", lat: 7.9265, lng: 81.5633 },
    { name: "Arugam Bay", district: "Ampara", lat: 6.8404, lng: 81.8364 },
    { name: "Jaffna", district: "Jaffna", lat: 9.6615, lng: 80.0255 },
    { name: "Wilpattu", district: "Puttalam", lat: 8.4500, lng: 80.0333 }
  ],

  mapPlaces: [
    { name: "Anuradhapura", category: "Culture & Heritage", x: 50, y: 18, bestTime: "May – Sep", speciality: "Ancient sacred city with grand stupas, stone ruins, and tranquil heritage atmosphere.", mustDo: ["Sacred city temples", "Ancient stupas & tanks", "Heritage walk"], img: "https://images.unsplash.com/photo-1527004013197-933c4bb611b3?auto=format&fit=crop&w=900&q=80" },
    { name: "Polonnaruwa", category: "Culture & Heritage", x: 52, y: 37, bestTime: "May – Sep", speciality: "Medieval royal capital filled with carved stone statues, palaces, and peaceful ruins.", mustDo: ["Stone carvings", "Royal palace ruins", "Lakefront breeze"], img: "https://images.unsplash.com/photo-1588598198321-9735fd52df29?auto=format&fit=crop&w=900&q=80" },
    { name: "Sigiriya", category: "Culture & Heritage", x: 64, y: 52, bestTime: "Jan – Apr", speciality: "Iconic rock fortress rising above lush greenery with ancient water gardens and views.", mustDo: ["Lion Rock climb", "Pidurangala sunrise", "Royal garden walk"], img: "https://images.unsplash.com/photo-1586611292717-f828b167408c?auto=format&fit=crop&w=900&q=80" },
    { name: "Kandy", category: "Culture & Heritage", x: 37, y: 45, bestTime: "Jan – Apr", speciality: "Cultural hill city around Kandy Lake, home to sacred heritage and botanical gardens.", mustDo: ["Temple of the Tooth", "Kandy Lake walk", "Botanical Gardens"], img: "https://images.unsplash.com/photo-1588598198321-9735fd52df29?auto=format&fit=crop&w=900&q=80" },
    { name: "Galle", category: "Culture & Heritage", x: 33, y: 83, bestTime: "Nov – Apr", speciality: "Historic coastal fort with cobblestone lanes, ocean ramparts, and lighthouse views.", mustDo: ["Dutch Fort ramparts", "Lighthouse walk", "Sunset coast"], img: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=900&q=80" },
    { name: "Nuwara Eliya", category: "Hill Country", x: 46, y: 63, bestTime: "Feb – Apr", speciality: "Cool misty highland town surrounded by rolling tea estates, waterfalls, and mountain air.", mustDo: ["Tea plantations", "Gregory Lake", "Misty viewpoints"], img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80" },
    { name: "Ella", category: "Hill Country", x: 56, y: 72, bestTime: "Jan – May", speciality: "Scenic hill village famous for the Nine Arches Bridge, lush valleys, and mountain trails.", mustDo: ["Nine Arches Bridge", "Little Adam's Peak", "Ravana Falls"], img: "https://images.unsplash.com/photo-1546708973-b33954f51132?auto=format&fit=crop&w=900&q=80" },
    { name: "Haputale", category: "Hill Country", x: 49, y: 87, bestTime: "Jan – Apr", speciality: "Quiet ridge town offering sweeping views across southern plains and misty tea slopes.", mustDo: ["Ridge viewpoints", "Tea hills", "Cool mountain breeze"], img: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=900&q=80" },
    { name: "Mirissa", category: "Beaches", x: 39, y: 76, bestTime: "Nov – Apr", speciality: "Crescent bay with palm-lined shores, golden sunsets, and southern coast charm.", mustDo: ["Coconut Tree Hill", "Bay sunrise & swim", "Coastal views"], img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80" },
    { name: "Weligama", category: "Beaches", x: 73, y: 65, bestTime: "Nov – Apr", speciality: "Wide sandy bay known for gentle surf waves, palms, and relaxed coastal mornings.", mustDo: ["Weligama Bay waves", "Beach walk", "Coastal relaxation"], img: "https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=900&q=80" },
    { name: "Trincomalee", category: "Beaches", x: 64, y: 24, bestTime: "May – Sep", speciality: "Northeast coastal town with turquoise coves, clear water, and island reefs.", mustDo: ["Nilaveli & Marble Beach", "Pigeon Island", "Bay views"], img: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=900&q=80" },
    { name: "Pasikudah", category: "Beaches", x: 75, y: 42, bestTime: "May – Sep", speciality: "Calm, shallow turquoise bay on the east coast ideal for peaceful swims.", mustDo: ["Calm bay swimming", "Sunrise shore", "East coast breeze"], img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80" },
    { name: "Yala National Park", category: "Wildlife", x: 61, y: 84, bestTime: "Feb – Jul", speciality: "Flagship wildlife sanctuary blending jungle, lagoons, and coast with rich animal life.", mustDo: ["Safari drive", "Leopard & elephant spotting", "Lagoon birds"], img: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=900&q=80" },
    { name: "Udawalawe", category: "Wildlife", x: 54, y: 29, bestTime: "All year", speciality: "Open grasslands and reservoir landscapes renowned for large herds of wild elephants.", mustDo: ["Elephant safari", "Reservoir views", "Open plains"], img: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=900&q=80" },
    { name: "Minneriya", category: "Wildlife", x: 60, y: 41, bestTime: "Jul – Oct", speciality: "Ancient reservoir surrounded by forest where elephants gather along grassy shores.", mustDo: ["Elephant gathering", "Tank shoreline", "Wildlife viewing"], img: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=900&q=80" },
    { name: "Kitulgala", category: "Adventure", x: 35, y: 63, bestTime: "May – Dec", speciality: "Lush rainforest river valley along the Kelani River known for outdoor adventure.", mustDo: ["White-water rafting", "Rainforest trails", "River activities"], img: "https://images.unsplash.com/photo-1530866495561-507c9faab2ed?auto=format&fit=crop&w=900&q=80" },
    { name: "Arugam Bay", category: "Adventure", x: 77, y: 78, bestTime: "May – Sep", speciality: "Celebrated east-coast surf destination with point breaks, lagoons, and coastal energy.", mustDo: ["Point-break surfing", "Lagoon ride", "Sunset coast"], img: "https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=900&q=80" },
    { name: "Riverston", category: "Adventure", x: 66, y: 74, bestTime: "Jan – Apr", speciality: "Highland ridge featuring wind-swept peaks, cloud forests, and dramatic views.", mustDo: ["Ridge hike", "Cloud forest walk", "Scenic drive"], img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80" }
  ],

  experiences: [
    {
      title: "Yala Wildlife Safari",
      location: "Yala National Park",
      category: "Wildlife",
      summary: "Morning or afternoon wildlife drive through coastal scrub, lagoons, and forests.",
      image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=900&q=80"
    },
    {
      title: "Udawalawe Elephant Safari",
      location: "Udawalawe",
      category: "Wildlife",
      summary: "Open grasslands and reservoir views known for wild elephant herds.",
      image: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=900&q=80"
    },
    {
      title: "White-Water Rafting",
      location: "Kitulgala",
      category: "Adventure",
      summary: "Exciting river rapids along the Kelani River surrounded by green rainforest.",
      image: "https://images.unsplash.com/photo-1530866495561-507c9faab2ed?auto=format&fit=crop&w=900&q=80"
    },
    {
      title: "Mirissa Whale Watching",
      location: "Mirissa",
      category: "Beaches",
      summary: "Early morning boat outing off the south coast to spot whales and dolphins.",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80"
    },
    {
      title: "Surfing Lessons & Waves",
      location: "Weligama & Arugam Bay",
      category: "Beaches",
      summary: "Enjoy rolling waves and coastal surf sessions in welcoming bays.",
      image: "https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=900&q=80"
    },
    {
      title: "Snorkeling & Coral Bays",
      location: "Trincomalee & Hikkaduwa",
      category: "Beaches",
      summary: "Clear water snorkeling, marine views, and relaxed coastal time.",
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=900&q=80"
    },
    {
      title: "Jungle Zip-Line & Trails",
      location: "Kitulgala & Ella",
      category: "Adventure",
      summary: "Canopy thrills, lush valley trails, and active outdoor nature days.",
      image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=900&q=80"
    },
    {
      title: "Mountain & Sunrise Hikes",
      location: "Ella & Haputale",
      category: "Hill Country",
      summary: "Scenic ridge walks, Little Adam's Peak, and cool highland viewpoints.",
      image: "https://images.unsplash.com/photo-1546708973-b33954f51132?auto=format&fit=crop&w=900&q=80"
    },
    {
      title: "Ancient Rock & Temple Visits",
      location: "Sigiriya & Kandy",
      category: "Culture & Heritage",
      summary: "Explore historic fortresses, sacred heritage sites, and cultural landmarks.",
      image: "https://images.unsplash.com/photo-1586611292717-f828b167408c?auto=format&fit=crop&w=900&q=80"
    }
  ],

  galleryPhotos: [
    "https://images.unsplash.com/photo-1546708973-b33954f51132?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1586611292717-f828b167408c?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=900&q=80"
  ]
};

const CAT_COLORS = {
  "Culture & Heritage": "#d97706",
  "Hill Country": "#15803d",
  "Beaches": "#0284c7",
  "Wildlife": "#7c3aed",
  "Adventure": "#dc2626"
};

const CAT_ICONS = {
  "Culture & Heritage": "🏛",
  "Hill Country": "⛰",
  "Beaches": "🏖",
  "Wildlife": "🐘",
  "Adventure": "⚡"
};

// Apply logo, background photo, and footer credit across all pages
(function applyGlobalSiteEnhancements() {
  const bgUrl = SITE_DATA.assets && SITE_DATA.assets.pageBgImage;
  if (bgUrl) {
    document.documentElement.style.setProperty("--page-bg-photo", `url("${bgUrl}")`);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const logoUrl = (SITE_DATA.assets && SITE_DATA.assets.logoImage) || "logo.jpg";
    const brandName = (SITE_DATA.brand && SITE_DATA.brand.name) || "LAHIRU TOURS AND TRAVELS";
    const tagline = (SITE_DATA.brand && SITE_DATA.brand.tagline) || "Your journey · Our priority";

    // Header brand logo + text
    document.querySelectorAll("a.brand").forEach(brandLink => {
      brandLink.innerHTML = `
        <img src="${logoUrl}" alt="${brandName} Logo" class="brand-logo-img" />
        <span class="brand-text-group">
          <span class="brand-name">${brandName}</span>
          <span class="brand-tag">${tagline}</span>
        </span>
      `;
    });

    // Footer brand logo + text
    document.querySelectorAll(".footer-brand").forEach(fb => {
      if (!fb.querySelector("img")) {
        fb.innerHTML = `
          <span class="footer-brand-row">
            <img src="${logoUrl}" alt="${brandName} Logo" class="footer-logo-img" />
            <span>${brandName}</span>
          </span>
        `;
      }
    });

    // Footer bottom: Left copyright | Right developer credit
    const devName = SITE_DATA.brand.developerName || "Kaveesha B Wijewardhana";
    const devUrl = SITE_DATA.brand.developerUrl || "#";
    document.querySelectorAll(".footer-bottom").forEach(fb => {
      const existingP = fb.querySelector("p");
      const yearText = existingP ? existingP.textContent.trim() : "© 2026 LAHIRU TOURS AND TRAVELS. Your journey · Our priority.";
      fb.innerHTML = `
        <div class="footer-bottom-row">
          <span class="muted-light small">${yearText}</span>
          <a href="${devUrl}" target="_blank" rel="noopener" class="footer-dev-credit">Designed and developed by ${devName}</a>
        </div>
      `;
    });
  });
})();