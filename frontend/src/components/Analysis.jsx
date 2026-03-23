import axios from "axios";
import { useState } from "react";
import "./Analysis.css";

export default function Analysis({ event }) {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const runAnalysis = async () => {
    try {
      setLoading(true);
      const res = await axios.post(
        "http://localhost:5000/api/analyze",
        {
          type: event.category,
          magnitude: event.magnitude || 4.5,
          location: event.title
        }
      );
      setResult(res.data);
    } catch (error) {
      alert("Analysis failed");
    } finally {
      setLoading(false);
    }
  };

  const getSeverityClass = (severity) => {
    if (!severity) return "";
    const lower = severity.toLowerCase();
    if (lower.includes("high") || lower.includes("severe")) return "severity-high";
    if (lower.includes("medium") || lower.includes("moderate")) return "severity-medium";
    return "severity-low";
  };

  return (
    <div className="analysis-container">
      <h3 className="section-title">Incident Analysis</h3>
      <p className="section-description">
        Run comprehensive AI-powered analysis to assess the incident's impact, severity, and potential causes.
      </p>

      <div className="analysis-info-card">
        <div className="info-item">
          <span className="info-label">Event:</span>
          <span className="info-value">{event.title}</span>
        </div>
        <div className="info-item">
          <span className="info-label">Category:</span>
          <span className="info-value">{event.category}</span>
        </div>
        <div className="info-item">
          <span className="info-label">Date:</span>
          <span className="info-value">{new Date(event.date).toDateString()}</span>
        </div>
      </div>

      <button 
        onClick={runAnalysis}
        disabled={loading}
        className="btn-analyze"
      >
        {loading ? (
          <>
            <span className="spinner"></span>
            Analyzing...
          </>
        ) : (
          <>
            <span className="btn-icon">🔍</span>
            Analyze Incident
          </>
        )}
      </button>

      {loading && (
        <div className="loading-section">
          <div className="progress-bar">
            <div className="progress-bar-fill"></div>
          </div>
          <p className="loading-text">Running AI analysis on incident data...</p>
        </div>
      )}

      {result && (
        <div className="results-section">
          <div className="results-header">
            <h4 className="results-title">
              <span className="title-icon">📋</span>
              Analysis Results
            </h4>
            <span className="success-badge">✓ Complete</span>
          </div>

          <div className="results-grid">
            <div className="result-card">
              <div className="result-icon">🌍</div>
              <div className="result-content">
                <span className="result-label">Event Type</span>
                <span className="result-value">{result.eventType}</span>
              </div>
            </div>

            <div className="result-card">
              <div className="result-icon">📍</div>
              <div className="result-content">
                <span className="result-label">Location</span>
                <span className="result-value">{result.location}</span>
              </div>
            </div>

            <div className="result-card">
              <div className="result-icon">⚠️</div>
              <div className="result-content">
                <span className="result-label">Severity</span>
                <span className={`result-value ${getSeverityClass(result.severity)}`}>
                  {result.severity}
                </span>
              </div>
            </div>

            <div className="result-card">
              <div className="result-icon">🔬</div>
              <div className="result-content">
                <span className="result-label">Cause</span>
                <span className="result-value">{result.cause}</span>
              </div>
            </div>

            <div className="result-card full-width">
              <div className="result-icon">💥</div>
              <div className="result-content">
                <span className="result-label">Impact</span>
                <span className="result-value">{result.impact}</span>
              </div>
            </div>
          </div>

          <div className="summary-card">
            <div className="summary-header">
              <span className="summary-icon">📝</span>
              <h5 className="summary-title">Analysis Summary</h5>
            </div>
            <p className="summary-text">{result.analysisSummary}</p>
          </div>

          <div className="action-buttons">
            <button className="btn-export">
              <span className="btn-icon">📄</span>
              Export Report
            </button>
            <button className="btn-share">
              <span className="btn-icon">🔗</span>
              Share Analysis
            </button>
          </div>
        </div>
      )}
    </div>
  );
}