const { cities } = require("../data/cityEventDataset");
const { GoogleGenerativeAI } = require("@google/generative-ai");

let genAI = null;

function getModel() {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not set in environment");
  }
  if (!genAI) {
    genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  }
  return genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
}

// Given a city id and simple yearly stats from the frontend,
// ask Gemini to describe historical patterns and prevention ideas.
exports.getCityHistoryInsights = async (req, res) => {
  try {
    const { cityId } = req.params;
    const { yearStats } = req.body || {};

    const city = cities.find((c) => c.id === cityId);
    if (!city) {
      return res.status(404).json({ error: "City not found in demo dataset" });
    }

    if (!yearStats || typeof yearStats !== "object") {
      return res.status(400).json({ error: "yearStats object is required in request body" });
    }

    const model = getModel();

    const prompt = [
      `You are a disaster risk analyst.`,
      `The user is exploring historical disaster-like events for the city "${city.name}".`,
      `You are given simple yearly counts of events broken down by hazard type.`,
      `Summarize key patterns (which years and types stand out, any clustering of hazards,`,
      `and what that might mean for preparedness).`,
      `Then give 3-5 concrete prevention or preparedness recommendations for city planners.`,
      ``,
      `Return a short, structured explanation in plain English,`,
      `using bullet points where appropriate. Do not invent precise statistics beyond what is provided.`,
      ``,
      `Here is the data as JSON:`,
      JSON.stringify(yearStats, null, 2),
    ].join("\n");

    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
    });

    const text = result?.response?.text?.() || "No insights generated.";

    res.json({
      city: { id: city.id, name: city.name },
      insights: text,
    });
  } catch (error) {
    console.error("Gemini city history error:", error);
    if (error.message && error.message.includes("GEMINI_API_KEY")) {
      return res.status(500).json({
        error: "Gemini API key not configured on server",
      });
    }
    res.status(500).json({ error: "Failed to generate city history insights" });
  }
};

