import { useEffect, useState } from "react";
import axios from "axios";
import "./ImageFetch.css";

export default function ImageFetch({ onComplete, setSelectedEvent, setEvents }) {

  const [events, setLocalEvents] = useState([]);
  const [activeEvent, setActiveEvent] = useState(null);
  const [images, setImages] = useState(null);
  const [loading, setLoading] = useState(false);

  // Fetch earthquake events
  useEffect(() => {
  axios
    .get("http://localhost:5000/api/events")
    .then(res => {
      setLocalEvents(res.data);

      if (setEvents) {
        setEvents(res.data);
      }
    })
    .catch(err => console.error("Event fetch error:", err));
}, [setEvents]);

  const fetchImages = async () => {
    try {
      setLoading(true);

      const res = await axios.post(
        "http://localhost:5000/api/satellite-images",
        {
          lat: activeEvent.coordinates.lat,
          lon: activeEvent.coordinates.lon,
          date: activeEvent.date,
          count: 8
        }
      );

      setImages(res.data);
    } catch (error) {
      alert("Failed to fetch satellite images");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="image-fetch-container">
      <h3 className="section-title">Select a Live Earthquake Event</h3>

      {/* Event List */}

      <div className="events-grid">
        {events.map(event => (
          <div
            key={event.id}
            onClick={() => {
              setActiveEvent(event);
              setSelectedEvent(event);
            }}
            className={`event-card ${activeEvent?.id === event.id ? "active" : ""}`}
          >
            <div className="event-header">
              <span className="event-icon">🌍</span>
              <strong className="event-title">{event.title}</strong>
            </div>

            <div className="event-details">
              <div className="event-detail-item">
                <span className="detail-label">Type:</span>
                <span className="detail-value">{event.category}</span>
              </div>

              <div className="event-detail-item">
                <span className="detail-label">Date:</span>
                <span className="detail-value">
                  {new Date(event.date).toDateString()}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Fetch Button */}

      <button
        disabled={!activeEvent || loading}
        onClick={fetchImages}
        className="btn-fetch"
      >
        {loading ? (
          <>
            <span className="spinner"></span>
            Fetching Images...
          </>
        ) : (
          <>
            <span className="btn-icon">🛰</span>
            Fetch Satellite Images
          </>
        )}
      </button>

      {/* Images */}

      {images && (
        <div className="images-section">

          {/* BEFORE IMAGES */}

          <div className="images-group">
            <h4 className="images-title">
              <span className="title-icon">📷</span>
              Before Event Images ({images.beforeImages.length})
            </h4>

            <div className="images-grid">
              {images.beforeImages.map((img, index) => (
                <div key={index} className="image-wrapper">
                  <img
                    src={`http://localhost:5000${img}`}
                    alt={`Before ${index}`}
                    className="satellite-image"
                  />
                  <div className="image-label">Before #{index + 1}</div>
                </div>
              ))}
            </div>
          </div>

          {/* AFTER IMAGES */}

          <div className="images-group">
            <h4 className="images-title">
              <span className="title-icon">📷</span>
              After Event Images ({images.afterImages.length})
            </h4>

            <div className="images-grid">
              {images.afterImages.map((img, index) => (
                <div key={index} className="image-wrapper">
                  <img
                    src={`http://localhost:5000${img}`}
                    alt={`After ${index}`}
                    className="satellite-image"
                  />
                  <div className="image-label">After #{index + 1}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Proceed */}

          <button
            onClick={onComplete}
            className="btn-proceed"
          >
            <span className="btn-icon">▶️</span>
            Proceed to Video Conversion
          </button>

        </div>
      )}
    </div>
  );
}