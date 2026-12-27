import smartCityImage from "../images/smart-city.jpg";
import React, { useState, useEffect, useMemo } from "react";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import ClientDashboard from "./pages/ClientDashboard.jsx";
import ComplaintSuccess from "./pages/ComplaintSuccess";
import EmergencyReport from "./pages/EmergencyReport";
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  MapPinned,
  Camera,
  Clock3,
  CheckCircle2,
  Search,
  LocateFixed,
  UploadCloud,
  AlertCircle,
  Leaf,
  Users,
  Construction,
  Trash2,
  Lightbulb,
  Droplets,
  ChartNoAxesCombined,
  LogIn,
  ChevronRight,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import Layout from "./components/Layout";
import CityScene from "./components/CityScene";
import MapView from "./components/MapView";
import { useAuth } from "./context/AuthContext";
import api from "./api";
const demo = [
  {
    _id: "a",
    title: "Road surface damage",
    category: "Road Damage",
    status: "In Progress",
    locationName: "Anna Nagar, Chennai",
    coordinates: { lat: 13.085, lng: 80.21 },
  },
  {
    _id: "b",
    title: "Overflowing community bin",
    category: "Garbage",
    status: "Pending",
    locationName: "Shenoy Nagar, Chennai",
    coordinates: { lat: 13.078, lng: 80.225 },
  },
  {
    _id: "c",
    title: "Streetlight not working",
    category: "Street Light",
    status: "Resolved",
    locationName: "Kilpauk, Chennai",
    coordinates: { lat: 13.09, lng: 80.245 },
  },
];
function Home() {
  return (
    <>
      <section
        className="hero-home"
        style={{ backgroundImage: `url(${smartCityImage})` }}
      >
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <div className="hero-tag">
            <span className="hero-dot"></span>
            YOUR CITY. YOUR VOICE. YOUR IMPACT.
          </div>

          <h1>
            A Better City
            <br />
            <span>Starts With You.</span>
          </h1>

          <p>
            From damaged roads to broken streetlights, report local issues and
            help build a cleaner, safer, and better neighbourhood.
          </p>

          <div className="hero-buttons">
            <Link to="/report" className="hero-report-btn">
              Report a problem <ArrowRight size={18} />
            </Link>

            <Link to="/track" className="hero-track-btn">
              <MapPinned size={18} /> Track a complaint
            </Link>
          </div>

          <div className="hero-community">
            <div className="avatar-stack">
              <span>R</span>
              <span>A</span>
              <span>M</span>
              <span>+</span>
            </div>

            <div>
              <strong>Powered by People</strong>
              <small>Driven by Change</small>
            </div>
          </div>
        </div>

        <div className="hero-bottom-label">
          <span className="hero-dot"></span>
        </div>
      </section>

      <section className="section section-white">
        <div className="section-heading">
          <div>
            <span className="eyebrow">
              <h3>HOW IT WORKS</h3>
            </span>
            <h2>
              Small steps <em>Real change.</em>
            </h2>
            <p>
              Namma Area Fix makes it easy to report local issues and follow the
              progress. Every report is tracked, verified and assigned to the
              right team.
            </p>
          </div>
        </div>
        <div className="steps-grid">
          {[
            {
              n: "01",
              icon: <Camera />,
              title: "Report",
              text: "Share the issue, add a photo and pin the exact location.",
              tone: "green",
            },
            {
              n: "02",
              icon: <Search />,
              title: "Review",
              text: "Our city team reviews your report and verifies the details.",
              tone: "blue",
            },
            {
              n: "03",
              icon: <Construction />,
              title: "Take action",
              text: "The right team gets assigned and starts working on it.",
              tone: "orange",
            },
            {
              n: "04",
              icon: <CheckCircle2 />,
              title: "Resolve",
              text: "Follow progress and see when the issue is resolved.",
              tone: "purple",
            },
          ].map((x) => (
            <article className="step-card" key={x.n}>
              <div className="step-top">
                <span className={`step-icon ${x.tone}`}>{x.icon}</span>
                <span>{x.n}</span>
              </div>
              <h3>{x.title}</h3>
              <p>{x.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section impact-section">
        <div className="impact-copy">
          <span className="eyebrow">
            <h3>A BETTER PLACE TO LIVE</h3>
          </span>
          <h2>
            Good neighbourhoods
            <br />
            are built <em>together.</em>
          </h2>
          <p>
            One clear report can help fix a problem that affects an entire
            street. Be the neighbour who starts the change.
          </p>
          <Link to="/report" className="text-link">
            Make your first report <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="impact-stats">
          <div>
            <b>01</b>
            <span>Notice something?</span>
            <small>Your local knowledge matters.</small>
          </div>
          <div>
            <b>02</b>
            <span>Tell us about it</span>
            <small>Share details and location.</small>
          </div>
          <div>
            <b>03</b>
            <span>See the difference</span>
            <small>Track progress transparently.</small>
          </div>
        </div>
      </section>
      <section className="cta-band">
        <div>
          <span className="eyebrow">
            <h3>YOUR COMMUNITY NEEDS YOU</h3>
          </span>
          <h2>
            See something? <em>Say something.</em>
          </h2>
          <p>Let’s make every street a better place to call home.</p>
        </div>
        <Link to="/report" className="btn btn-dark btn-large">
          Report a problem <ArrowRight />
        </Link>
      </section>
    </>
  );
}
function Login() {
  const { login } = useAuth();
  const nav = useNavigate();
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const u = await login(form, mode === "login" ? "login" : "register");
      nav(u.role === "admin" ? "/admin" : "/");
    } catch (e) {
      setError(
        e.response?.data?.message ||
          "Unable to sign in. Check that the backend is running.",
      );
    } finally {
      setBusy(false);
    }
  };
  return (
    <section className="auth-page">
      <div className="auth-art">
        <span className="eyebrow">WELCOME TO YOUR COMMUNITY</span>
        <h2>
          Better places
          <br />
          start with <em>us.</em>
        </h2>
        <p>
          Join your neighbours in making local streets safer, cleaner and
          brighter.
        </p>
        <div className="auth-mini">
          <Leaf />
          <span>Community first. Always.</span>
        </div>
      </div>
      <form className="auth-card" onSubmit={submit}>
        <span className="eyebrow">
          {mode === "login" ? "YOUR ACCOUNT" : "GET STARTED"}
        </span>
        <h1>{mode === "login" ? "Welcome back" : "Create an account"}</h1>
        <p>
          {mode === "login"
            ? "Sign in to report issues and follow your updates."
            : "A few details and you’re ready to make a difference."}
        </p>
        {mode === "register" && (
          <label>
            Full name
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Your name"
            />
          </label>
        )}
        <label>
          Email address
          <input
            required
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@example.com"
          />
        </label>
        <label>
          Password
          <input
            required
            minLength="8"
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            placeholder="At least 8 characters"
          />
        </label>
        {error && (
          <div className="form-error">
            <AlertCircle size={16} />
            {error}
          </div>
        )}
        <button className="btn btn-primary btn-full" disabled={busy}>
          {busy
            ? "Please wait…"
            : mode === "login"
              ? "Sign in"
              : "Create account"}{" "}
          <ArrowRight size={17} />
        </button>
        <p className="auth-switch">
          {mode === "login"
            ? "New to Namma Area Fix?"
            : "Already have an account?"}{" "}
          <button
            type="button"
            onClick={() => {
              setMode(mode === "login" ? "register" : "login");
              setError("");
            }}
          >
            {mode === "login" ? "Create account" : "Sign in"}
          </button>
        </p>
      </form>
    </section>
  );
}
function Report() {
  const { user } = useAuth();
  const nav = useNavigate();
  const [loc, setLoc] = useState({ lat: 13.0827, lng: 80.2707 });
  const [form, setForm] = useState({
    title: "",
    category: "Road Damage",
    description: "",
    locationName: "Selected map location",
  });
  const [file, setFile] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const locate = () =>
    navigator.geolocation?.getCurrentPosition(
      (p) => {
        setLoc({ lat: p.coords.latitude, lng: p.coords.longitude });
        setForm((f) => ({ ...f, locationName: "My current location" }));
      },
      () =>
        setError(
          "Location access was not available. You can select a point on the map.",
        ),
    );
  const submit = async (e) => {
    e.preventDefault();
    if (!user) {
      nav("/login");
      return;
    }
    setBusy(true);
    setError("");
    const data = new FormData();
    Object.entries(form).forEach(([k, v]) => data.append(k, v));
    data.append("lat", loc.lat);
    data.append("lng", loc.lng);
    if (file) data.append("photo", file);
    try {
      const r = await api.post("/complaints", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      nav(`/track?complaint=${r.data.complaintId}`);
    } catch (e) {
      setError(
        e.response?.data?.message ||
          "Could not submit your report. Please try again.",
      );
    } finally {
      setBusy(false);
    }
  };
  return (
    <section className="page-shell">
      <div className="page-intro">
        <span className="eyebrow">MAKE YOUR VOICE COUNT</span>
        <h1>
          Report a <em>problem.</em>
        </h1>
        <p>
          Tell us what needs attention. A precise location helps the right team
          get there faster.
        </p>
      </div>
      <div className="report-layout">
        <form className="panel report-form" onSubmit={submit}>
          <div className="panel-title">
            <div>
              <span className="eyebrow">NEW REPORT</span>
              <h2>Issue details</h2>
            </div>
            <span className="required-note">* Required</span>
          </div>
          <label>
            Problem title *
            <input
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="e.g. Large pothole near the bus stop"
            />
          </label>
          <label>
            Problem type *
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            >
              {[
                "Road Damage",
                "Garbage",
                "Water Leakage",
                "Street Light",
                "Drainage",
                "Other",
              ].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
          <label>
            Description *
            <textarea
              required
              rows="4"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              placeholder="Describe what happened, how long it has been there, and who is affected…"
            />
          </label>
          <div className="label-row">
            <label>
              Location *<small>Click the map to place your pin.</small>
            </label>
            <button
              type="button"
              className="btn btn-outline btn-small"
              onClick={locate}
            >
              <LocateFixed size={15} /> Use my location
            </button>
          </div>
          <input
            value={form.locationName}
            onChange={(e) => setForm({ ...form, locationName: e.target.value })}
            placeholder="Street, area or landmark"
            required
          />
          <div className="mini-map">
            <MapView
              value={loc}
              onPick={(p) => setLoc(p)}
              selectable
              zoom={13}
            />
          </div>
          <div className="coords">
            Selected: {loc.lat.toFixed(5)}, {loc.lng.toFixed(5)}
          </div>
          <label className="upload-box">
            <UploadCloud size={24} />
            <b>{file ? file.name : "Add a photo (optional)"}</b>
            <span>JPG, PNG or WEBP · Up to 5 MB</span>
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
            />
          </label>
          {error && (
            <div className="form-error">
              <AlertCircle size={16} />
              {error}
            </div>
          )}
          <button className="btn btn-primary btn-full" disabled={busy}>
            {busy ? "Submitting report…" : "Submit complaint"}{" "}
            <ArrowRight size={17} />
          </button>
          <p className="privacy-note">
            <ShieldCheck size={14} /> Your report is linked to your account so
            you can follow its progress.
          </p>
        </form>
        <aside className="report-aside">
          <div className="aside-map">
            <MapView items={demo} value={loc} zoom={12} />
            <div className="map-overlay-label">
              <MapPinned size={15} /> Community issue map
            </div>
          </div>
          <div className="aside-note">
            <span className="aside-icon">
              <ShieldCheck />
            </span>
            <div>
              <b>What happens next?</b>
              <p>
                Your report receives a unique ID. The city team reviews it and
                updates the status as work progresses.
              </p>
            </div>
          </div>
          <div className="aside-note">
            <span className="aside-icon orange">
              <Camera />
            </span>
            <div>
              <b>A photo helps</b>
              <p>
                A clear photo can help the team understand the issue before they
                arrive.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
function Track() {
  const [query, setQuery] = useState(
    new URLSearchParams(location.search).get("complaint") || "",
  );
  const [item, setItem] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const search = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    setItem(null);
    try {
      const r = await api.get(`/complaints/track/${encodeURIComponent(query)}`);
      setItem(r.data);
    } catch (e) {
      setError(e.response?.data?.message || "Unable to find this complaint.");
    } finally {
      setBusy(false);
    }
  };
  return (
    <section className="page-shell narrow">
      <div className="page-intro">
        <span className="eyebrow">STAY IN THE LOOP</span>
        <h1>
          Track your <em>complaint.</em>
        </h1>
        <p>Every update brings your neighbourhood one step closer to better.</p>
      </div>
      <form className="track-search panel" onSubmit={search}>
        <label>
          Complaint ID
          <input
            required
            value={query}
            onChange={(e) => setQuery(e.target.value.toUpperCase())}
            placeholder="e.g. NAF-1234567-123"
          />
        </label>
        <button className="btn btn-primary" disabled={busy}>
          {busy ? "Searching…" : "Track status"} <Search size={17} />
        </button>
      </form>
      {error && (
        <div className="form-error track-error">
          <AlertCircle size={16} />
          {error}
        </div>
      )}
      {item && (
        <div className="panel track-result">
          <div className="result-top">
            <div>
              <span className="eyebrow">COMPLAINT DETAILS</span>
              <h2>{item.title}</h2>
              <p>
                {item.complaintId} · {item.category}
              </p>
            </div>
            <span
              className={`status status-${item.status.toLowerCase().replace(" ", "-")}`}
            >
              {item.status}
            </span>
          </div>
          <p className="result-description">{item.description}</p>
          <div className="result-location">
            <MapPin size={17} />
            {item.locationName}
          </div>
          {item.photoUrl && (
            <img
              className="complaint-photo"
              src={`${import.meta.env.VITE_API_URL?.replace("/api", "") || "http://localhost:5000"}${item.photoUrl}`}
              alt="Submitted issue"
            />
          )}
          <h3>Status history</h3>
          <div className="timeline">
            {item.updates.map((u, i) => (
              <div className="timeline-item" key={i}>
                <span />
                <div>
                  <b>{u.status}</b>
                  <p>{u.note}</p>
                  <small>{new Date(u.createdAt).toLocaleString()}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
function CommunityMap() {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState("All");
  useEffect(() => {
    api
      .get("/complaints")
      .then((r) => setItems(r.data))
      .catch(() => setItems(demo));
  }, []);
  const visible =
    filter === "All" ? items : items.filter((x) => x.status === filter);
  return (
    <section className="page-shell">
      <div className="page-intro map-intro">
        <div>
          <span className="eyebrow">SEE WHAT’S HAPPENING AROUND YOU</span>
          <h1>
            Community <em>map.</em>
          </h1>
          <p>
            Explore reported issues and follow the progress across your area.
          </p>
        </div>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option>All</option>
          <option>Pending</option>
          <option>In Progress</option>
          <option>Resolved</option>
        </select>
      </div>
      <div className="panel community-map">
        <MapView items={visible} zoom={12} />
      </div>
      <div className="map-legend">
        <span>
          <i className="dot red" /> Pending
        </span>
        <span>
          <i className="dot yellow" /> In progress
        </span>
        <span>
          <i className="dot green" /> Resolved
        </span>
        <b>{visible.length} reports shown</b>
      </div>
    </section>
  );
}
function Admin() {
  const { user } = useAuth();
  const nav = useNavigate();
  const [stats, setStats] = useState(null);
  const [rows, setRows] = useState([]);
  const [error, setError] = useState("");
  const load = () =>
    Promise.all([api.get("/complaints/stats/summary"), api.get("/complaints")])
      .then(([a, b]) => {
        setStats(a.data);
        setRows(b.data);
      })
      .catch((e) =>
        setError(e.response?.data?.message || "Admin access is required."),
      );
  useEffect(() => {
    if (!user) {
      nav("/login");
      return;
    }
    if (user.role !== "admin") {
      setError("This page is available to administrators only.");
      return;
    }
    load();
  }, []);
  const update = async (id, status) => {
    try {
      await api.patch(`/complaints/${id}/status`, { status });
      load();
    } catch (e) {
      setError(e.response?.data?.message || "Could not update status.");
    }
  };
  if (!user || user.role !== "admin")
    return (
      <section className="page-shell">
        <div className="form-error">
          {error || "Administrator access required."}
        </div>
      </section>
    );
  return (
    <section className="page-shell admin-page">
      <div className="page-intro">
        <span className="eyebrow">CITY OPERATIONS</span>
        <h1>
          Admin <em>dashboard.</em>
        </h1>
        <p>Review community reports and keep the response moving.</p>
      </div>
      {error && <div className="form-error">{error}</div>}
      {stats && (
        <div className="stat-grid">
          {[
            ["Total reports", stats.total, "blue"],
            ["Pending", stats.pending, "orange"],
            ["In progress", stats.inProgress, "purple"],
            ["Resolved", stats.resolved, "green"],
          ].map(([t, n, c]) => (
            <div className="stat-card" key={t}>
              <span className={`stat-icon ${c}`}>
                <ChartNoAxesCombined />
              </span>
              <div>
                <small>{t}</small>
                <b>{n}</b>
              </div>
            </div>
          ))}
        </div>
      )}
      <div className="admin-grid">
        <div className="panel admin-chart">
          <div className="panel-title">
            <h2>Complaint overview</h2>
            <span className="eyebrow">LIVE SUMMARY</span>
          </div>
          <div style={{ height: 250 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={[
                  { name: "Pending", value: stats?.pending || 0 },
                  { name: "In progress", value: stats?.inProgress || 0 },
                  { name: "Resolved", value: stats?.resolved || 0 },
                ]}
              >
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="value" fill="#21865c" radius={[7, 7, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="panel admin-map">
          <h2>Reported locations</h2>
          <MapView items={rows} zoom={11} />
        </div>
      </div>
      <div className="panel table-panel">
        <div className="panel-title">
          <h2>Recent complaints</h2>
          <span>{rows.length} total</span>
        </div>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Complaint</th>
                <th>Issue</th>
                <th>Location</th>
                <th>Status</th>
                <th>Update status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((x) => (
                <tr key={x._id}>
                  <td>
                    <b>{x.complaintId}</b>
                    <small>{new Date(x.createdAt).toLocaleDateString()}</small>
                  </td>
                  <td>
                    {x.category}
                    <small>{x.title}</small>
                  </td>
                  <td>{x.locationName}</td>
                  <td>
                    <span
                      className={`status status-${x.status.toLowerCase().replace(" ", "-")}`}
                    >
                      {x.status}
                    </span>
                  </td>
                  <td>
                    <select
                      value={x.status}
                      onChange={(e) => update(x._id, e.target.value)}
                    >
                      <option>Pending</option>
                      <option>In Progress</option>
                      <option>Resolved</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {rows.length === 0 && (
            <p className="empty-state">
              No complaints have been submitted yet.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
function About() {
  return (
    <section className="page-shell narrow">
      <div className="page-intro">
        <span className="eyebrow">OUR PURPOSE</span>
        <h1>
          A better area is <em>everyone’s work.</em>
        </h1>
        <p>
          Namma Area Fix brings residents and local response teams together
          through simple reporting, transparent updates and shared
          responsibility.
        </p>
      </div>
      <div className="about-cards">
        <article className="panel">
          <Users />
          <h2>Community-led</h2>
          <p>
            Local people know their streets best. We make it easier to turn that
            knowledge into action.
          </p>
        </article>
        <article className="panel">
          <ShieldCheck />
          <h2>Transparent</h2>
          <p>
            Every report receives an ID, so residents can check progress without
            guesswork.
          </p>
        </article>
        <article className="panel">
          <MapPinned />
          <h2>Location-aware</h2>
          <p>
            Map pins help teams understand where an issue is and plan their
            response.
          </p>
        </article>
      </div>
    </section>
  );
}
function NotFound() {
  return (
    <section className="page-shell narrow">
      <h1>Page not found</h1>
      <Link to="/" className="btn btn-primary">
        Back home
      </Link>
    </section>
  );
}
export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/report" element={<Report />} />
        <Route path="/track" element={<Track />} />
        <Route path="/map" element={<CommunityMap />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/client-dashboard" element={<ClientDashboard />} />
        <Route path="/complaint-success" element={<ComplaintSuccess />} />
        <Route path="/emergency" element={<EmergencyReport />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
}
