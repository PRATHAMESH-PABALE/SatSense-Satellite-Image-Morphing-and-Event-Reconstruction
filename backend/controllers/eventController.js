const axios = require("axios");
const { cities, findCityByLocation } = require("../data/cityEventDataset");

exports.getLiveEvents = async (req, res) => {
  try {
    const response = await axios.get(
      "https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson",
      { timeout: 10000 }
    );

    const events = response.data.features.slice(0, 8).map((eq, index) => ({
      id: index + 1,
      title: eq.properties.place,
      category: "Earthquake",
      magnitude: eq.properties.mag,
      date: new Date(eq.properties.time).toISOString(),
      coordinates: {
        lat: eq.geometry.coordinates[1],
        lon: eq.geometry.coordinates[0]
      }
    }));

    res.json(events);
  } catch (error) {
    console.error("USGS ERROR:", error.message);
    res.status(500).json({ error: "Failed to fetch earthquake events" });
  }
};

exports.getDemoCities = (req, res) => {
  const overview = cities.map((city) => ({
    id: city.id,
    name: city.name,
    center: city.center,
    radiusKm: city.radiusKm,
    eventCount: city.events.length,
  }));
  res.json(overview);
};

exports.getCityEvents = (req, res) => {
  const { cityId } = req.params;
  const city = cities.find((c) => c.id === cityId);
  if (!city) {
    return res.status(404).json({ error: "City not found in demo dataset" });
  }
  res.json({
    city: {
      id: city.id,
      name: city.name,
      center: city.center,
    },
    events: city.events,
  });
};

exports.getEventsByLocation = (req, res) => {
  const lat = parseFloat(req.query.lat);
  const lon = parseFloat(req.query.lon);

  if (Number.isNaN(lat) || Number.isNaN(lon)) {
    return res.status(400).json({ error: "Invalid or missing lat/lon query params" });
  }

  const city = findCityByLocation(lat, lon);
  if (!city) {
    return res.json({
      city: null,
      events: [],
      message: "No demo dataset available for this location",
    });
  }

  res.json({
    city: {
      id: city.id,
      name: city.name,
      center: city.center,
    },
    events: city.events,
  });
};
