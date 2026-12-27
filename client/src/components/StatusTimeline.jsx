import React from "react";
import "./StatusTimeline.css";

export default function StatusTimeline({ status = "Pending" }) {
  const steps = ["Report", "Review", "In Progress", "Resolved"];

  const currentStatus = status.toLowerCase();

  const currentStep =
    currentStatus === "resolved"
      ? 3
      : currentStatus === "in progress"
        ? 2
        : currentStatus === "under review"
          ? 1
          : 0;

  return (
    <div className="status-timeline">
      {steps.map((step, index) => (
        <div
          key={step}
          className={`timeline-step ${index <= currentStep ? "active" : ""}`}
        >
          <div className="timeline-circle">
            {index < currentStep ? "✓" : index + 1}
          </div>

          <span>{step}</span>
        </div>
      ))}
    </div>
  );
}
