import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./ComplaintSuccess.css";

function ComplaintSuccess() {
  const navigate = useNavigate();
  const location = useLocation();

  const complaintId = location.state?.complaintId || "CMP583460";

  return (
    <div className="success-page">
      <div className="success-card">
        <div className="success-icon">✓</div>

        <h1>Complaint Logged Successfully!</h1>

        <p className="success-message">
          Thank you for taking the time to report this civic concern. Local
          authorities and municipal engineers can now track and address it.
        </p>

        <div className="tracking-box">
          <span>YOUR TRACKING ID</span>
          <h2>{complaintId}</h2>
          <p>
            Use this code on the Track Complaint page to monitor status updates
            and active works team logs.
          </p>
        </div>

        <div className="success-buttons">
          <button
            className="track-btn"
            onClick={() =>
              navigate("/track", {
                state: { complaintId },
              })
            }
          >
            Track This Complaint
          </button>

          <button className="another-btn" onClick={() => navigate("/report")}>
            ↻ File Another Concern
          </button>
        </div>
      </div>
    </div>
  );
}

export default ComplaintSuccess;
