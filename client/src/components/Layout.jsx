import React from "react";
import { useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import {
  MapPin,
  Menu,
  X,
  LogIn,
  LogOut,
  UserRound,
  MessageCircle,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
export default function Layout({ children }) {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const links = [
    ["Home", "/"],
    ["Report a Problem", "/report"],
    ["Track Complaint", "/track"],
    ["Community Map", "/map"],
    [" Dashboard", "/client-dashboard"],
    ["About", "/about"],
  ];
  return (
    <>
      <header className="topbar">
        <div className="nav-wrap">
          <Link to="/" className="brand">
            <span className="brand-mark">
              <MapPin size={21} />
            </span>
            <span>
              Namma <b>Area Fix</b>
              <small>Better neighbourhoods start here</small>
            </span>
          </Link>
          <button
            className="mobile-menu"
            onClick={() => setOpen(!open)}
            aria-label="Toggle navigation"
          >
            {open ? <X /> : <Menu />}
          </button>
          <nav className={open ? "nav-links open" : "nav-links"}>
            {links.map(([label, path]) => (
              <NavLink key={path} to={path} onClick={() => setOpen(false)}>
                {label}
              </NavLink>
            ))}
            {user?.role === "admin" && <NavLink to="/admin">Admin</NavLink>}
          </nav>
          <div className="nav-actions">
            {user ? (
              <>
                <span className="user-chip">
                  <UserRound size={15} />
                  {user.name?.split(" ")[0] || "Citizen"}
                </span>
                <button
                  className="btn btn-small btn-outline"
                  onClick={() => {
                    logout();
                    navigate("/");
                  }}
                >
                  <LogOut size={15} /> Sign out
                </button>
              </>
            ) : (
              <Link className="btn btn-small btn-primary" to="/login">
                <LogIn size={15} /> Login
              </Link>
            )}
          </div>
        </div>
      </header>
      <main>{children}</main>
      <footer className="footer">
        <div className="footer-inner">
          <div className="brand footer-brand">
            <span className="brand-mark">
              <MapPin />
            </span>
            <span>
              Namma <b>Area Fix</b>
              <small>Small actions. Better cities.</small>
            </span>
          </div>
          <p>
            Working together for cleaner, safer and more connected
            neighbourhoods.
          </p>
          <span>© {new Date().getFullYear()} Namma Area Fix</span>
        </div>
      </footer>
      <ChatWidget />
    </>
  );
}
function ChatWidget() {
  const [show, setShow] = useState(false);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hello! I’m your Namma Area Fix assistant. How can I help your neighbourhood today?",
    },
  ]);
  const send = async () => {
    if (!message.trim() || busy) return;
    const current = message;
    setMessage("");
    const next = [...messages, { role: "user", content: current }];
    setMessages(next);
    setBusy(true);
    try {
      const r = await fetch(
        `${import.meta.env.VITE_API_URL || "http://localhost:5000/api"}/chat`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: current, history: messages }),
        },
      );
      const d = await r.json();
      setMessages((v) => [
        ...v,
        {
          role: "assistant",
          content: d.reply || d.message || "Please try again.",
        },
      ]);
    } catch {
      setMessages((v) => [
        ...v,
        {
          role: "assistant",
          content:
            "I can’t reach the assistant right now. Please try again later.",
        },
      ]);
    } finally {
      setBusy(false);
    }
  };
  return (
    <>
      <button
        className="chat-launch"
        onClick={() => setShow(!show)}
        aria-label="Open AI assistant"
      >
        <MessageCircle />
        {!show && <i />}
      </button>
      {show && (
        <section className="chat-panel">
          <div className="chat-head">
            <div>
              <b>Area Fix Assistant</b>
              <small>
                <span className="live-dot" /> Here to help
              </small>
            </div>
            <button onClick={() => setShow(false)}>
              <X />
            </button>
          </div>
          <div className="chat-messages">
            {messages.map((m, i) => (
              <div key={i} className={`chat-bubble ${m.role}`}>
                {m.content}
              </div>
            ))}
            {busy && <div className="chat-bubble assistant">Thinking…</div>}
          </div>
          <form
            className="chat-input"
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
          >
            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask about reporting or tracking…"
            />
            <button className="btn btn-primary" disabled={busy}>
              Send
            </button>
          </form>
        </section>
      )}
    </>
  );
}
