const express = require("express");
const axios = require("axios");
const getToken = require("../utils/sentinelAuth");

const router = express.Router();

// Fetch one satellite image
async function fetchImage(token, lat, lon, from, to) {
  const response = await axios.post(
    "https://services.sentinel-hub.com/api/v1/process",
    {
      input: {
        bounds: {
          bbox: [lon - 0.02, lat - 0.02, lon + 0.02, lat + 0.02],
          properties: {
            crs: "http://www.opengis.net/def/crs/EPSG/0/4326"
          }
        },
        data: [{
          type: "sentinel-2-l2a",
          dataFilter: {
            timeRange: { from, to }
          }
        }]
      },
      output: {
        width: 512,
        height: 512,
        responses: [{
          identifier: "default",
          format: { type: "image/png" }
        }]
      },
      evalscript: `
        //VERSION=3
        function setup() {
          return {
            input: ["B04", "B03", "B02"],
            output: { bands: 3 }
          };
        }
        function evaluatePixel(s) {
          return [s.B04, s.B03, s.B02];
        }
      `
    },
    {
      headers: {
        Authorization: "Bearer " + token,
        "Content-Type": "application/json"
      },
      responseType: "arraybuffer"
    }
  );

  return "data:image/png;base64," + response.data.toString("base64");
}

// Fetch multiple before & after images
router.post("/multi-images", async (req, res) => {
  try {
    const { lat, lon, date } = req.body;
    const token = await getToken();

    const beforeImages = [];
    const afterImages = [];

    // BEFORE images (past)
    for (let i = 1; i <= 6; i++) {
      const from = new Date(
        new Date(date).getTime() - (i + 1) * 7 * 86400000
      ).toISOString();

      const to = new Date(
        new Date(date).getTime() - i * 7 * 86400000
      ).toISOString();

      beforeImages.push(
        await fetchImage(token, lat, lon, from, to)
      );
    }

    // AFTER images (future)
    for (let i = 0; i < 6; i++) {
      const from = new Date(
        new Date(date).getTime() + i * 7 * 86400000
      ).toISOString();

      const to = new Date(
        new Date(date).getTime() + (i + 1) * 7 * 86400000
      ).toISOString();

      afterImages.push(
        await fetchImage(token, lat, lon, from, to)
      );
    }

    res.json({ beforeImages, afterImages });

  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: "Sentinel Hub image fetch failed" });
  }
});

module.exports = router;
