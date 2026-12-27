import { useEffect, useState, useCallback } from "react";
import {
  FileText,
  ClipboardList,
  CheckCircle,
  Clock,
  Download,
  User,
  MapPin,
  PlusCircle,
  RefreshCw,
} from "lucide-react";
import jsPDF from "jspdf";
import StatusTimeline from "../components/StatusTimeline";
import "./ClientDashboard.css";

const API = "http://localhost:5000/api";
const SERVER_URL = "http://localhost:5000";

export default function ClientDashboard() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const token = localStorage.getItem("naf_token");

  // Load previously reported complaints
  const loadComplaints = useCallback(
    async (automatic = false) => {
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        if (automatic) {
          setRefreshing(true);
        } else {
          setLoading(true);
        }

        setError("");

        const response = await fetch(`${API}/complaints`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load complaints");
        }

        const list = Array.isArray(data) ? data : data.complaints || [];

        setComplaints(list);
      } catch (err) {
        setError(err.message || "Unable to load complaints");
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [token],
  );

  // Automatically refresh every 15 seconds
  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }

    loadComplaints();

    const interval = setInterval(() => {
      loadComplaints(true);
    }, 15000);

    return () => clearInterval(interval);
  }, [token, loadComplaints]);

  // Complaint statistics
  const counts = {
    total: complaints.length,

    pending: complaints.filter((c) => c.status?.toLowerCase() === "pending")
      .length,

    progress: complaints.filter(
      (c) => c.status?.toLowerCase() === "in progress",
    ).length,

    resolved: complaints.filter((c) => c.status?.toLowerCase() === "resolved")
      .length,
  };

  // Get uploaded complaint image
  const getImageUrl = (complaint) => {
    const image =
      complaint.imageUrl ||
      complaint.image ||
      complaint.photo ||
      complaint.imagePath;

    if (typeof image !== "string" || !image.trim()) {
      return null;
    }

    if (/^https?:\/\//i.test(image)) {
      return image;
    }

    return `${SERVER_URL}/${image.replace(/^\/+/, "")}`;
  };

  // Download complaint PDF
  const downloadPDF = (complaint) => {
    const pdf = new jsPDF();

    pdf.setFontSize(20);
    pdf.text("NAMMA AREA FIX", 20, 20);

    pdf.setFontSize(12);
    pdf.text("CITIZEN COMPLAINT REPORT", 20, 32);
    pdf.line(20, 38, 190, 38);

    const fields = [
      ["Complaint ID", complaint.complaintId || complaint._id],
      ["Category", complaint.category],
      ["Description", complaint.description],
      ["Location", complaint.location],
      ["Status", complaint.status],
      [
        "Reported Date",
        complaint.createdAt
          ? new Date(complaint.createdAt).toLocaleString()
          : "Not available",
      ],
      [
        "Last Updated",
        complaint.updatedAt
          ? new Date(complaint.updatedAt).toLocaleString()
          : "Not available",
      ],
      ["Resolution", complaint.resolution || "Pending"],
    ];

    let y = 52;

    fields.forEach(([label, value]) => {
      const lines = pdf.splitTextToSize(String(value || "Not available"), 115);

      if (y + lines.length * 7 > 275) {
        pdf.addPage();
        y = 20;
      }

      pdf.setFont("helvetica", "bold");
      pdf.text(`${label}:`, 20, y);

      pdf.setFont("helvetica", "normal");
      pdf.text(lines, 65, y);

      y += Math.max(10, lines.length * 7);
    });

    pdf.save(`${complaint.complaintId || complaint._id || "complaint"}.pdf`);
  };

  // Login check
  if (!token) {
    return (
      <div className="dashboard-message">
        Please log in to view your complaints.
      </div>
    );
  }

  return (
    <main className="client-dashboard">
      {/* Dashboard Header */}
      <header className="client-header">
        <div>
          <span className="client-tag">CITIZEN PORTAL</span>
          <h1> Dashboard</h1>
          <p>Report problems. Track progress. Improve your area.</p>
        </div>

        <div className="client-profile">
          <User size={22} />
          <span> Profile</span>
        </div>
      </header>

      {/* Complaint Statistics */}
      <section className="client-stats">
        <Stat icon={<FileText />} label="Total Reports" value={counts.total} />

        <Stat icon={<Clock />} label="Pending" value={counts.pending} />

        <Stat
          icon={<ClipboardList />}
          label="In Progress"
          value={counts.progress}
        />

        <Stat icon={<CheckCircle />} label="Resolved" value={counts.resolved} />
      </section>

      {/* Client Complaint History */}
      <section className="complaint-section">
        <div className="section-heading">
          <div>
            <h2> Complaints</h2>
            <p>View your submitted complaints and track their progress.</p>
          </div>

          <button
            className="refresh-button"
            onClick={() => loadComplaints()}
            disabled={loading || refreshing}
          >
            <RefreshCw size={17} />
            {refreshing ? "Refreshing..." : "Refresh"}
          </button>
        </div>

        {/* Loading */}
        {loading && <p>Loading complaints...</p>}

        {/* Error */}
        {error && (
          <div className="client-error">
            {error}
            <button onClick={() => loadComplaints()}>Try Again</button>
          </div>
        )}

        {/* No Complaints */}
        {!loading && !error && complaints.length === 0 && (
          <div className="empty-complaints">
            <FileText size={45} />
            <h3>No complaints yet</h3>
            <p>Submit your first neighbourhood problem report.</p>

            <a href="/report" className="report-link">
              <PlusCircle size={18} />
              Report a Problem
            </a>
          </div>
        )}

        {/* Complaint List */}
        {!loading && !error && (
          <div className="complaint-list">
            {complaints.map((complaint) => {
              const imageUrl = getImageUrl(complaint);
              const status = complaint.status || "Pending";

              return (
                <article className="complaint-card" key={complaint._id}>
                  {/* Complaint ID and Status */}
                  <div className="complaint-top">
                    <div>
                      <span className="complaint-label">COMPLAINT ID</span>

                      <h3>{complaint.complaintId || complaint._id}</h3>
                    </div>

                    <span
                      className={`status ${status
                        .toLowerCase()
                        .replaceAll(" ", "-")}`}
                    >
                      {status}
                    </span>
                  </div>

                  {/* Complaint Details */}
                  <h3>{complaint.category || "General Complaint"}</h3>

                  <p>{complaint.description || "No description available"}</p>

                  {/* Uploaded Issue Image */}
                  {imageUrl && (
                    <div className="complaint-image">
                      <img
                        src={imageUrl}
                        alt="Reported civic issue"
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    </div>
                  )}

                  {/* Location */}
                  <div className="complaint-location">
                    <MapPin size={16} />
                    <span>
                      {complaint.location || "Location not available"}
                    </span>
                  </div>

                  {/* Reported Date */}
                  <div className="complaint-date">
                    <Clock size={16} />
                    <span>
                      Reported:{" "}
                      {complaint.createdAt
                        ? new Date(complaint.createdAt).toLocaleString()
                        : "Date not available"}
                    </span>
                  </div>

                  {/* Latest Update */}
                  <div className="latest-update">
                    <RefreshCw size={16} />
                    <span>
                      Last updated:{" "}
                      {complaint.updatedAt
                        ? new Date(complaint.updatedAt).toLocaleString()
                        : "Update not available"}
                    </span>
                  </div>

                  {/* Complaint Status Timeline */}
                  <StatusTimeline status={status} />

                  {/* Download Complaint PDF */}
                  <div className="complaint-actions">
                    <button
                      onClick={() => downloadPDF(complaint)}
                      className="download-button"
                    >
                      <Download size={17} />
                      Download PDF
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}

// Dashboard Statistics Component
function Stat({ icon, label, value }) {
  return (
    <div className="client-stat">
      <div className="stat-icon">{icon}</div>

      <div>
        <h3>{value}</h3>
        <p>{label}</p>
      </div>
    </div>
  );
}
