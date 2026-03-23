import { useState } from "react";
import axios from "axios";
import { MapContainer, TileLayer, Circle, useMapEvents } from "react-leaflet";

function LocationSelector({ onLocationSelected }) {
  useMapEvents({
    click(e) {
      const { lat, lng } = e.latlng;
      onLocationSelected({ lat, lon: lng });
    },
  });
  return null;
}

export default function MonitoringDashboard({ event, goBack }) {
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [selectedCity, setSelectedCity] = useState(null);
  const [cityEvents, setCityEvents] = useState([]);
  const [activeEvent, setActiveEvent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [historyInsights, setHistoryInsights] = useState(null);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [message, setMessage] = useState("Click anywhere on the map to load demo events for that region.");

  const center = event
    ? [event.coordinates.lat, event.coordinates.lon]
    : [22.5, 79]; // default India center

  const handleLocationSelected = async ({ lat, lon }) => {
    setSelectedLocation({ lat, lon });
    setSelectedCity(null);
    setCityEvents([]);
    setActiveEvent(null);
    setHistoryInsights(null);
    setMessage("Loading events for selected location...");

    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5000/api/events/by-location", {
        params: { lat, lon },
      });

      if (!res.data.city || !res.data.events || res.data.events.length === 0) {
        setSelectedCity(null);
        setCityEvents([]);
        setMessage("No images available for this location in the demo dataset.");
        return;
      }

      setSelectedCity(res.data.city);
      setCityEvents(res.data.events);
      setMessage(`Showing ${res.data.events.length} demo events for ${res.data.city.name}.`);

      // After we have events, ask backend (Gemini) for history insights.
      try {
        setHistoryLoading(true);

        const yearStats = res.data.events.reduce((acc, ev) => {
          const year = new Date(ev.date).getFullYear();
          if (!acc[year]) {
            acc[year] = { total: 0, byType: {} };
          }
          acc[year].total += 1;
          const typeKey = ev.category || "Other";
          acc[year].byType[typeKey] = (acc[year].byType[typeKey] || 0) + 1;
          return acc;
        }, {});

        const insightsRes = await axios.post(
          `http://localhost:5000/api/events/city/${res.data.city.id}/history-insights`,
          { yearStats }
        );

        setHistoryInsights(insightsRes.data.insights);
      } catch (aiErr) {
        console.error("Failed to load history insights", aiErr);
        setHistoryInsights(null);
      } finally {
        setHistoryLoading(false);
      }
    } catch (err) {
      console.error("Error loading events for location", err);
      setMessage("Failed to load events for this location.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>🌍 Disaster Monitoring Dashboard</h2>

      <button
        onClick={goBack}
        style={{
          marginBottom: "20px",
          padding: "10px 20px",
          cursor: "pointer"
        }}
      >
        ⬅ Back to Main Dashboard
      </button>

      <p style={{ marginBottom: "10px" }}>
        Click on any location over India. If the location falls inside one of the demo cities
        (Delhi, Mumbai, Chennai, Kolkata, Bengaluru), the preloaded events and satellite images
        from the dataset will be displayed.
      </p>

      <div style={{ display: "flex", gap: "20px" }}>
        <div style={{ flex: 2 }}>
          <MapContainer
            center={center}
            zoom={5}
            style={{ height: "600px", width: "100%" }}
          >
            <TileLayer
              attribution="OpenStreetMap"
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <LocationSelector onLocationSelected={handleLocationSelected} />

            {/* Show a circle for the selected location */}
            {selectedLocation && (
              <Circle
                center={[selectedLocation.lat, selectedLocation.lon]}
                radius={30000}
                pathOptions={{
                  color: "blue",
                  fillOpacity: 0.15
                }}
              />
            )}
          </MapContainer>
        </div>

        <div style={{ flex: 1, maxHeight: "600px", overflowY: "auto", border: "1px solid #eee", borderRadius: "8px", padding: "12px" }}>
          <h3>Selected Region</h3>
          <p style={{ fontSize: "14px", color: "#555" }}>{message}</p>

          {loading && <p>Loading...</p>}

          {selectedLocation && (
            <div style={{ marginBottom: "10px", fontSize: "13px" }}>
              <strong>Lat:</strong> {selectedLocation.lat.toFixed(4)}{" "}
              <strong>Lon:</strong> {selectedLocation.lon.toFixed(4)}
            </div>
          )}

          {selectedCity && (
            <div style={{ marginBottom: "12px" }}>
              <strong>City:</strong> {selectedCity.name}
            </div>
          )}

          {cityEvents.length > 0 && (
            <>
              <h4>Events in this city</h4>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "10px" }}>
                {cityEvents.map((ev) => (
                  <div
                    key={ev.id}
                    onClick={() => setActiveEvent(ev)}
                    style={{
                      padding: "8px",
                      borderRadius: "6px",
                      border: activeEvent && activeEvent.id === ev.id ? "2px solid #2563eb" : "1px solid #ddd",
                      cursor: "pointer",
                      background: activeEvent && activeEvent.id === ev.id ? "#eff6ff" : "#fafafa",
                    }}
                  >
                    <div style={{ fontWeight: 600, fontSize: "14px" }}>{ev.title}</div>
                    <div style={{ fontSize: "12px", color: "#555" }}>
                      {ev.category} • {new Date(ev.date).toDateString()}
                    </div>
                  </div>
                ))}
              </div>

              {activeEvent && (
                <div>
                  <h4>Satellite Images</h4>

                  <div>
                    <strong>Before event ({activeEvent.images.before.length})</strong>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", margin: "6px 0 10px" }}>
                      {activeEvent.images.before.slice(0, 8).map((img, idx) => (
                        <img
                          key={idx}
                          src={`http://localhost:5000${img}`}
                          alt={`Before ${idx + 1}`}
                          style={{ width: "70px", height: "70px", objectFit: "cover", borderRadius: "4px", border: "1px solid #ddd" }}
                          onError={(e) => {
                            // In case the demo image file does not exist yet
                            e.currentTarget.style.opacity = "0.4";
                          }}
                        />
                      ))}
                    </div>
                  </div>

                  <div>
                    <strong>After event ({activeEvent.images.after.length})</strong>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", margin: "6px 0" }}>
                      {activeEvent.images.after.slice(0, 8).map((img, idx) => (
                        <img
                          key={idx}
                          src={`http://localhost:5000${img}`}
                          alt={`After ${idx + 1}`}
                          style={{ width: "70px", height: "70px", objectFit: "cover", borderRadius: "4px", border: "1px solid #ddd" }}
                          onError={(e) => {
                            e.currentTarget.style.opacity = "0.4";
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Simple yearly bar chart based on the demo events */}
              <div style={{ marginTop: "20px" }}>
                <h4>Historical pattern (demo data)</h4>
                <p style={{ fontSize: "12px", color: "#666" }}>
                  Bars show how many demo events occurred each year for this city. This is based on the static
                  dataset included with the app.
                </p>
                {(() => {
                  // Build per-year totals and per-type counts so we can
                  // show both numbers and a simple bar.
                  const yearly = cityEvents.reduce((acc, ev) => {
                    const year = new Date(ev.date).getFullYear();
                    if (!acc[year]) {
                      acc[year] = { total: 0, byType: {} };
                    }
                    acc[year].total += 1;
                    const typeKey = ev.category || "Other";
                    acc[year].byType[typeKey] = (acc[year].byType[typeKey] || 0) + 1;
                    return acc;
                  }, {});

                  const yearEntries = Object.entries(yearly).sort(
                    ([aYear], [bYear]) => Number(aYear) - Number(bYear)
                  );

                  if (yearEntries.length === 0) {
                    return <p style={{ fontSize: "12px" }}>No yearly data available.</p>;
                  }

                  const maxTotal = Math.max(...yearEntries.map(([, info]) => info.total));

                  return (
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      {yearEntries.map(([year, info]) => {
                        const widthPercent = maxTotal > 0 ? (info.total / maxTotal) * 80 + 20 : 0; // keep minimum width
                        const typesText = Object.entries(info.byType)
                          .map(([t, c]) => `${t}: ${c}`)
                          .join(", ");

                        return (
                          <div key={year}>
                            <div
                              style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                fontSize: "12px",
                                marginBottom: "2px",
                              }}
                            >
                              <span style={{ fontWeight: 600 }}>{year}</span>
                              <span>{info.total} event(s)</span>
                            </div>
                            <div
                              style={{
                                background: "#e5e7eb",
                                borderRadius: "999px",
                                height: "10px",
                                overflow: "hidden",
                              }}
                            >
                              <div
                                style={{
                                  width: `${widthPercent}%`,
                                  height: "100%",
                                  background: "linear-gradient(90deg, #60a5fa, #2563eb)",
                                }}
                                title={`${year}: ${info.total} event(s)`}
                              />
                            </div>
                            <div style={{ fontSize: "11px", color: "#555", marginTop: "2px" }}>
                              Types: {typesText}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  );
                })()}
              </div>

              {/* AI-generated narrative about historical risk & prevention */}
              <div style={{ marginTop: "16px" }}>
                <h4>AI prevention insights</h4>
                {historyLoading && <p style={{ fontSize: "12px" }}>Generating insights with Gemini...</p>}
                {!historyLoading && historyInsights && (
                  <div style={{ fontSize: "12px", color: "#333", whiteSpace: "pre-wrap" }}>
                    {historyInsights}
                  </div>
                )}
                {!historyLoading && !historyInsights && (
                  <p style={{ fontSize: "12px", color: "#777" }}>
                    Insights will appear here when the AI service is configured.
                  </p>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}