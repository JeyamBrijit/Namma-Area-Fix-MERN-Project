import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./EmergencyReport.css";

const API = "http://localhost:5000/api";

export default function EmergencyReport() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    category: "",
    description: "",
    location: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const getLocation = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setForm((prev) => ({
          ...prev,
          location: `${position.coords.latitude}, ${position.coords.longitude}`,
        }));
      },
      () => setError("Unable to get your location."),
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.category || !form.description || !form.location) {
      setError("Please complete all fields.");
      return;
    }

    try {
      setLoading(true);

      const token = localStorage.getItem("naf_token");

      const response = await fetch(`${API}/complaints`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...form,
          isEmergency: true,
          priority: "Emergency",
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Submission failed");
      }

      navigate("/complaint-success", {
        state: {
          complaintId: data.complaint?.complaintId || data.complaintId,
        },
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="emergency-page">
      <section className="emergency-card">
        <div className="emergency-heading">
          <span>⚠️ EMERGENCY REPORTING</span>
          <h1>Report an Emergency</h1>
          <p>Report urgent public safety hazards to the authorities.</p>
        </div>

        <div className="emergency-warning">
          For immediate danger, contact your local emergency services. In India,
          call 112 for emergency assistance.
        </div>

        <form onSubmit={handleSubmit}>
          <label>Emergency Category</label>

          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            required
          >
            <option value="">Select emergency type</option>
            <option value="Downed Power Lines">Downed Power Lines</option>
            <option value="Toxic Gas Leak">Toxic Gas Leak</option>
            <option value="Water Main Burst">Water Main Burst</option>
            <option value="Road Collapse">Road Collapse</option>
            <option value="Other Emergency">Other Emergency</option>
          </select>

          <label>Description</label>

          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Describe the emergency..."
            required
          />

          <label>Emergency Location</label>

          <input
            name="location"
            value={form.location}
            onChange={handleChange}
            placeholder="Enter address or GPS coordinates"
            required
          />

          <button type="button" className="gps-button" onClick={getLocation}>
            📍 Detect My Location
          </button>

          {error && <p className="emergency-error">{error}</p>}

          <button type="submit" className="emergency-submit" disabled={loading}>
            {loading ? "Submitting..." : "Submit Emergency Report"}
          </button>
        </form>
      </section>
    </main>
  );
}
