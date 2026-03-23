const axios = require("axios");
const fs = require("fs");
const path = require("path");

/* =====================================================
   NASA GIBS CONFIG
===================================================== */
const GIBS_BASE =
  "https://gibs.earthdata.nasa.gov/wms/epsg4326/best/wms.cgi";

/* =====================================================
   AXIOS INSTANCE (NASA-SAFE)
===================================================== */
const axiosInstance = axios.create({
  timeout: 12000,
  headers: {
    "User-Agent": "Satellite-Change-Detection-App/1.0"
  }
});

/* =====================================================
   HELPERS
===================================================== */

/**
 * Build WMS URL
 * WMS 1.3.0 + EPSG:4326
 * BBOX = south,west,north,east
 */
function buildGibsUrl(date, bbox) {
  return (
    `${GIBS_BASE}?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0` +
    `&LAYERS=MODIS_Terra_CorrectedReflectance_TrueColor` +
    `&FORMAT=image/jpeg` +
    `&CRS=EPSG:4326` +
    `&WIDTH=800&HEIGHT=800` +
    `&TIME=${date}` +
    `&BBOX=${bbox}`
  );
}

/**
 * Shift date safely (UTC)
 */
function shiftDate(baseDate, days) {
  const d = new Date(baseDate);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().split("T")[0];
}

/**
 * Fetch image with retry + empty-tile protection
 */
async function fetchWithRetry(url, retries = 3) {
  for (let i = 0; i < retries; i++) {
    try {
      const res = await axiosInstance.get(url, {
        responseType: "arraybuffer"
      });

      // MODIS empty / black tile protection
      if (!res.data || res.data.length < 15000) {
        throw new Error("Empty satellite tile");
      }

      return res;
    } catch (err) {
      console.warn(`Retry ${i + 1}/${retries} failed`);
      if (i === retries - 1) throw err;
      await new Promise(r => setTimeout(r, 1500));
    }
  }
}

/* =====================================================
   CONTROLLER
===================================================== */
exports.fetchSatelliteImages = async (req, res) => {
  try {
    const { lat, lon, date, count = 8 } = req.body;

    /* -------------------------
       VALIDATION
    -------------------------- */
    if (lat == null || lon == null || !date) {
      return res.status(400).json({
        error: "lat, lon and date are required"
      });
    }

    /* -------------------------
       DATE NORMALIZATION
    -------------------------- */
    const today = new Date();
    today.setUTCHours(0, 0, 0, 0);

    let eventDate = new Date(date);
    eventDate.setUTCHours(0, 0, 0, 0);

    if (isNaN(eventDate.getTime())) {
      return res.status(400).json({ error: "Invalid date format" });
    }

    /* -------------------------
       MODIS AVAILABILITY LAG
       (MODIS is ~30 days behind)
    -------------------------- */
    const MAX_AVAILABLE_DATE = new Date(today);
    MAX_AVAILABLE_DATE.setUTCDate(
      MAX_AVAILABLE_DATE.getUTCDate() - 30
    );

    // Clamp future or unavailable dates
    if (eventDate > MAX_AVAILABLE_DATE) {
      console.warn(
        `Clamping ${eventDate.toISOString().split("T")[0]} to MODIS availability`
      );
      eventDate = new Date(MAX_AVAILABLE_DATE);
    }

    const eventDateISO = eventDate.toISOString().split("T")[0];
    console.log("FINAL EVENT DATE USED:", eventDateISO);

    /* -------------------------
       BBOX (MODIS NEEDS BIG AREA)
    -------------------------- */
    const delta = 3.0; // IMPORTANT for MODIS
    const south = lat - delta;
    const north = lat + delta;
    const west = lon - delta;
    const east = lon + delta;
    const bbox = `${south},${west},${north},${east}`;

    /* -------------------------
       DATE LISTS
    -------------------------- */
    const beforeDates = [
      shiftDate(eventDate, -60),
      shiftDate(eventDate, -50),
      shiftDate(eventDate, -40),
      shiftDate(eventDate, -30),
      shiftDate(eventDate, -20),
      shiftDate(eventDate, -15),
      shiftDate(eventDate, -10),
      shiftDate(eventDate, -5)
    ].slice(0, count);

    let afterDates = [
      shiftDate(eventDate, 5),
      shiftDate(eventDate, 10),
      shiftDate(eventDate, 15),
      shiftDate(eventDate, 20),
      shiftDate(eventDate, 30),
      shiftDate(eventDate, 40),
      shiftDate(eventDate, 50),
      shiftDate(eventDate, 60)
    ]
      .slice(0, count)
      .filter(d => new Date(d) <= MAX_AVAILABLE_DATE);

    // Fallback if event is very recent
    if (afterDates.length === 0) {
      afterDates = Array.from({ length: count }, (_, i) =>
        shiftDate(eventDate, -(i + 1))
      );
    }

    /* -------------------------
       DIRECTORIES
    -------------------------- */
    const beforeDir = path.join(__dirname, "../uploads/before");
    const afterDir = path.join(__dirname, "../uploads/after");
    fs.mkdirSync(beforeDir, { recursive: true });
    fs.mkdirSync(afterDir, { recursive: true });

    const beforeImages = [];
    const afterImages = [];

    /* -------------------------
       FETCH BEFORE IMAGES
    -------------------------- */
    console.log(`Fetching ${beforeDates.length} BEFORE images...`);

    await Promise.all(
      beforeDates.map(async (d, i) => {
        if (new Date(d) > MAX_AVAILABLE_DATE) {
          console.warn("Skipping unavailable MODIS date:", d);
          return;
        }

        console.log(`Fetching BEFORE ${i + 1}: ${d}`);
        const url = buildGibsUrl(d, bbox);
        const img = await fetchWithRetry(url);

        const filePath = path.join(beforeDir, `before_${i}.jpg`);
        fs.writeFileSync(filePath, img.data);
        beforeImages.push(`/uploads/before/before_${i}.jpg`);
      })
    );

    /* -------------------------
       FETCH AFTER IMAGES
    -------------------------- */
    console.log(`Fetching ${afterDates.length} AFTER images...`);

    await Promise.all(
      afterDates.map(async (d, i) => {
        if (new Date(d) > MAX_AVAILABLE_DATE) {
          console.warn("Skipping unavailable MODIS date:", d);
          return;
        }

        console.log(`Fetching AFTER ${i + 1}: ${d}`);
        const url = buildGibsUrl(d, bbox);
        const img = await fetchWithRetry(url);

        const filePath = path.join(afterDir, `after_${i}.jpg`);
        fs.writeFileSync(filePath, img.data);
        afterImages.push(`/uploads/after/after_${i}.jpg`);
      })
    );

    console.log(
      `SUCCESS → ${beforeImages.length} BEFORE, ${afterImages.length} AFTER`
    );

    return res.json({
      beforeImages,
      afterImages
    });
  } catch (error) {
    console.error("Satellite fetch error:", error.message);
    return res.status(500).json({
      error: "Failed to fetch satellite images",
      details: error.message
    });
  }
};
