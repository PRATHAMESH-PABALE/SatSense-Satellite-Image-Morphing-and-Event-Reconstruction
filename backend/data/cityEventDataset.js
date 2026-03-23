// Static demo dataset of city-level disaster events and their satellite images.
// You can safely edit this file to add real images or new cities/events.

// Helper to generate many placeholder image paths without writing them all by hand.
function generateImageSet(basePath, countBefore, countAfter) {
  const beforeImages = [];
  const afterImages = [];

  for (let i = 1; i <= countBefore; i++) {
    const idx = String(i).padStart(3, "0");
    beforeImages.push(`${basePath}/before_${idx}.jpg`);
  }

  for (let i = 1; i <= countAfter; i++) {
    const idx = String(i).padStart(3, "0");
    afterImages.push(`${basePath}/after_${idx}.jpg`);
  }

  return { beforeImages, afterImages };
}

// Five demo cities with approximate centers and search radius (km).
// For each city we create a few events; each event gets a batch of placeholder images.
// Total images ≈ 5 cities × 4 events × (20 before + 20 after) = 800 image paths.
// You do NOT need to actually have all 800 image files; just create the ones you want to demo.
const cities = [
  {
    id: "delhi",
    name: "Delhi",
    center: { lat: 28.6139, lon: 77.209 },
    radiusKm: 40,
    events: [],
  },
  {
    id: "mumbai",
    name: "Mumbai",
    center: { lat: 19.076, lon: 72.8777 },
    radiusKm: 40,
    events: [],
  },
  {
    id: "chennai",
    name: "Chennai",
    center: { lat: 13.0827, lon: 80.2707 },
    radiusKm: 40,
    events: [],
  },
  {
    id: "kolkata",
    name: "Kolkata",
    center: { lat: 22.5726, lon: 88.3639 },
    radiusKm: 40,
    events: [],
  },
  {
    id: "bengaluru",
    name: "Bengaluru",
    center: { lat: 12.9716, lon: 77.5946 },
    radiusKm: 40,
    events: [],
  },
];

// Seed events per city.
const seedEvents = {
  delhi: [
    {
      id: "delhi-1",
      title: "Yamuna Flooding Near East Delhi",
      category: "Flood",
      date: "2024-07-15T10:00:00.000Z",
      description: "Monsoon-driven flooding along the Yamuna river impacting low-lying areas.",
    },
    {
      id: "delhi-2",
      title: "Urban Heatwave over Central Delhi",
      category: "Heatwave",
      date: "2024-06-05T09:30:00.000Z",
      description: "Persistent high surface temperatures and heat stress conditions.",
    },
    {
      id: "delhi-3",
      title: "Severe Air Pollution Episode",
      category: "Air Quality",
      date: "2023-11-01T06:00:00.000Z",
      description: "Thick smog and aerosol load due to regional biomass burning.",
    },
    {
      id: "delhi-4",
      title: "Localized Storm Cell over NCR",
      category: "Storm",
      date: "2023-08-20T15:45:00.000Z",
      description: "Short-duration convective storm with intense rainfall.",
    },
  ],
  mumbai: [
    {
      id: "mumbai-1",
      title: "Coastal Flooding at Marine Drive",
      category: "Coastal Flooding",
      date: "2024-08-10T05:30:00.000Z",
      description: "High-tide and storm surge affecting coastal promenade.",
    },
    {
      id: "mumbai-2",
      title: "Suburban Rail Corridor Flooding",
      category: "Flood",
      date: "2023-07-20T12:15:00.000Z",
      description: "Waterlogging along key rail corridors after heavy rain.",
    },
    {
      id: "mumbai-3",
      title: "Landslide Risk in Eastern Suburbs",
      category: "Landslide",
      date: "2023-08-02T07:00:00.000Z",
      description: "Slope instability along hilly terrain following prolonged rainfall.",
    },
    {
      id: "mumbai-4",
      title: "Oil Spill near Mumbai Port",
      category: "Marine Pollution",
      date: "2022-09-18T04:00:00.000Z",
      description: "Surface slick observed in near-shore waters.",
    },
  ],
  chennai: [
    {
      id: "chennai-1",
      title: "Adyar River Flooding",
      category: "Flood",
      date: "2024-11-15T11:00:00.000Z",
      description: "River overflow causing inundation in nearby settlements.",
    },
    {
      id: "chennai-2",
      title: "Cyclone Landfall South of City",
      category: "Cyclone",
      date: "2023-12-03T03:30:00.000Z",
      description: "Landfall of a tropical cyclone with strong winds and heavy rain.",
    },
    {
      id: "chennai-3",
      title: "Urban Waterlogging Event",
      category: "Flood",
      date: "2023-10-22T08:15:00.000Z",
      description: "Road-level flooding after intense cloudburst.",
    },
    {
      id: "chennai-4",
      title: "Coastal Erosion near Marina Beach",
      category: "Coastal Erosion",
      date: "2022-03-11T06:45:00.000Z",
      description: "Retreat of shoreline and beach loss visible from space.",
    },
  ],
  kolkata: [
    {
      id: "kolkata-1",
      title: "Hooghly Riverbank Flooding",
      category: "Flood",
      date: "2024-09-05T09:00:00.000Z",
      description: "Riverbank overtopping affecting nearby settlements.",
    },
    {
      id: "kolkata-2",
      title: "Cyclonic Storm over Bay of Bengal",
      category: "Cyclone",
      date: "2023-05-18T14:20:00.000Z",
      description: "Outer rainbands and cloud shield impacting the city.",
    },
    {
      id: "kolkata-3",
      title: "Urban Heat Island Episode",
      category: "Heatwave",
      date: "2023-04-10T10:00:00.000Z",
      description: "Elevated land surface temperatures in dense built-up core.",
    },
    {
      id: "kolkata-4",
      title: "Wetland Encroachment Detection",
      category: "Land Use Change",
      date: "2022-01-25T07:30:00.000Z",
      description: "Loss of peri-urban wetlands visible over time.",
    },
  ],
  bengaluru: [
    {
      id: "bengaluru-1",
      title: "Lake Overflow in Outer Ring Road Area",
      category: "Flood",
      date: "2024-09-02T06:30:00.000Z",
      description: "Inundation around lakes impacting tech corridor.",
    },
    {
      id: "bengaluru-2",
      title: "Urban Expansion toward North Bengaluru",
      category: "Land Use Change",
      date: "2023-07-01T10:00:00.000Z",
      description: "Rapid conversion of open land to built-up areas.",
    },
    {
      id: "bengaluru-3",
      title: "Localized Thunderstorm Activity",
      category: "Storm",
      date: "2023-05-12T15:10:00.000Z",
      description: "Short but intense convective event over city core.",
    },
    {
      id: "bengaluru-4",
      title: "Persistent Haze over City",
      category: "Air Quality",
      date: "2022-12-06T09:20:00.000Z",
      description: "Haze layer reducing visibility and affecting air quality.",
    },
  ],
};

// Attach generated image sets to each event.
cities.forEach((city) => {
  const eventsForCity = seedEvents[city.id] || [];
  city.events = eventsForCity.map((ev, index) => {
    // Base path example: /uploads/dataset/delhi/event1
    const basePath = `/uploads/dataset/${city.id}/event${index + 1}`;
    const { beforeImages, afterImages } = generateImageSet(basePath, 20, 20);
    return {
      ...ev,
      images: {
        before: beforeImages,
        after: afterImages,
      },
    };
  });
});

// Simple haversine distance in km between two lat/lon pairs.
function haversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function findCityByLocation(lat, lon) {
  let best = null;
  cities.forEach((city) => {
    const d = haversineKm(lat, lon, city.center.lat, city.center.lon);
    if (d <= city.radiusKm) {
      if (!best || d < best.distanceKm) {
        best = { city, distanceKm: d };
      }
    }
  });
  return best ? best.city : null;
}

module.exports = {
  cities,
  findCityByLocation,
};


