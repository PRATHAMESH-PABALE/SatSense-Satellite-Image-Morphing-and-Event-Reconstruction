import { useState } from "react";
import ImageFetch from "../components/ImageFetch";
import VideoConvert from "../components/VideoConvert";
import Analysis from "../components/Analysis";
import MonitoringDashboard from "./MonitoringDashboard";
import "../pages/dashboard.css";

export default function Dashboard() {
  const [step, setStep] = useState(1);
  const [selectedEvent, setSelectedEvent] = useState(null);

  // NEW STATE → controls map dashboard
  const [showMapDashboard, setShowMapDashboard] = useState(false);

  const steps = [
    {
      id: 1,
      title: "Image Fetching",
      icon: "🛰",
      description: "Retrieve satellite imagery data",
    },
    {
      id: 2,
      title: "Video Conversion",
      icon: "🎞",
      description: "Generate timeline reconstruction",
    },
    {
      id: 3,
      title: "Analysis",
      icon: "📊",
      description: "Analyze incident patterns",
    },
  ];

  const getStepStatus = (stepId) => {
    if (step > stepId) return "complete";
    if (step === stepId) return "active";
    return "locked";
  };

  // 🔹 If map dashboard is active → show it
  if (showMapDashboard) {
    return (
      <MonitoringDashboard
        event={selectedEvent}
        goBack={() => setShowMapDashboard(false)}
      />
    );
  }

  return (
    <div className="dashboard-container">
      {/* Header */}
      <div className="header">
        <div className="header-icon">
          <span>🛰</span>
        </div>
        <h1>SatSense Dashboard</h1>
        <p>
          Follow the workflow below to reconstruct and analyze satellite incident
          data
        </p>
      </div>

      {/* Progress Indicator */}
      <div className="progress-container">
        <div className="progress-wrapper">
          <div className="progress-line">
            <div
              className="progress-line-fill"
              style={{
                width: `${((step - 1) / (steps.length - 1)) * 100}%`,
              }}
            />
          </div>

          {steps.map((s) => {
            const status = getStepStatus(s.id);

            return (
              <div key={s.id} className="progress-step">
                <div className={`progress-circle ${status}`}>
                  {status === "complete" ? "✓" : s.icon}
                </div>
                <div className="progress-text">
                  <p
                    className={`progress-title ${
                      status === "locked" ? "locked" : ""
                    }`}
                  >
                    {s.title}
                  </p>
                  <p className="progress-desc">{s.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Step Cards */}
      <div className="steps-container">
        {steps.map((s) => {
          const status = getStepStatus(s.id);
          const isActive = step === s.id;
          const isComplete = step > s.id;
          const isLocked = step < s.id;

          return (
            <div key={s.id} className={`step-card ${status}`}>
              {/* Card Header */}
              <div className="step-header">
                <div className="step-header-left">
                  <div className={`step-icon ${status}`}>
                    {isComplete ? "✓" : isLocked ? "🔒" : s.icon}
                  </div>
                  <div className="step-info">
                    <h3 className={isLocked ? "locked" : ""}>{s.title}</h3>
                    <p>{s.description}</p>
                  </div>
                </div>

                {isComplete && (
                  <span className="step-badge complete">Completed</span>
                )}
                {isLocked && <span className="step-badge locked">Locked</span>}
              </div>

              {/* Step Content */}
              {isActive && (
                <div className="step-content">
                  {s.id === 1 && (
                    <ImageFetch
                      onComplete={() => setStep(2)}
                      setSelectedEvent={setSelectedEvent}
                    />
                  )}

                  {s.id === 2 && (
                    <VideoConvert onComplete={() => setStep(3)} />
                  )}

                  {s.id === 3 && selectedEvent && (
                    <Analysis event={selectedEvent} />
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* NEW BUTTON → Monitoring Dashboard */}
      <div style={{ textAlign: "center", marginTop: "40px" }}>
        <button
          onClick={() => setShowMapDashboard(true)}
          style={{
            padding: "12px 25px",
            fontSize: "16px",
            backgroundColor: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          🌍 Open Monitoring Map Dashboard
        </button>
      </div>

      {/* Footer */}
      <div className="footer">
        <p>
          Step {step} of {steps.length} • Complete each step to proceed to the
          next
        </p>
      </div>
    </div>
  );
}