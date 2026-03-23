import axios from "axios";
import { useState } from "react";
import "./VideoConvert.css";

export default function VideoConvert({ onComplete }) {
  const [videoUrl, setVideoUrl] = useState(null);
  const [loading, setLoading] = useState(false);

  const generateVideo = async () => {
    try {
      setLoading(true);
      const res = await axios.post(
        "http://localhost:5000/api/generate-video"
      );
      setVideoUrl(`http://localhost:5000${res.data.videoUrl}`);
    } catch (error) {
      alert("Video generation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="video-convert-container">
      <h3 className="section-title">Incident Video Reconstruction</h3>
      <p className="section-description">
        Generate a timeline video reconstruction from the satellite imagery collected in the previous step.
      </p>

      <div className="generate-section">
        <button 
          onClick={generateVideo} 
          disabled={loading}
          className="btn-generate"
        >
          {loading ? (
            <>
              <span className="spinner"></span>
              Generating Video...
            </>
          ) : (
            <>
              <span className="btn-icon">🎬</span>
              Generate Incident Video
            </>
          )}
        </button>

        {loading && (
          <div className="progress-info">
            <div className="progress-bar">
              <div className="progress-bar-fill"></div>
            </div>
            <p className="progress-text">Processing satellite images and creating video timeline...</p>
          </div>
        )}
      </div>

      {videoUrl && (
        <div className="video-section">
          <div className="video-header">
            <h4 className="video-title">
              <span className="title-icon">🎞</span>
              Generated Video
            </h4>
            <span className="success-badge">✓ Ready</span>
          </div>

          <div className="video-wrapper">
            <video
              src={videoUrl}
              controls
              className="video-player"
            />
          </div>

          <div className="video-actions">
            <a 
              href={videoUrl} 
              download 
              className="btn-download"
            >
              <span className="btn-icon">💾</span>
              Download Video
            </a>
            <button
              onClick={onComplete}
              className="btn-proceed"
            >
              <span className="btn-icon">▶️</span>
              Proceed to Analysis
            </button>
          </div>
        </div>
      )}
    </div>
  );
}