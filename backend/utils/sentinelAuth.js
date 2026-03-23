const axios = require("axios");

async function getSentinelToken() {
  const response = await axios.post(
    "https://services.sentinel-hub.com/oauth/token",
    new URLSearchParams({
      grant_type: "client_credentials",
      client_id: process.env.SENTINEL_CLIENT_ID,
      client_secret: process.env.SENTINEL_CLIENT_SECRET
    })
  );

  return response.data.access_token;
}

module.exports = getSentinelToken;
