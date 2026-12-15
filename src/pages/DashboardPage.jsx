import { useRef, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import Toast from "../components/Toast";
// Load profile information and handle dashboard actions.
export default function DashboardPage() {
  const { user, logout, saveProfile } = useAuth(),
    navigate = useNavigate(),
    [dark, setDark] = useState(false),
    [busy, setBusy] = useState(false),
    [notice, setNotice] = useState("");
  const file = useRef();
  const emailVerified = user.emailVerified ?? true;

  // Mark the demo email as verified without sending a real email.
  const verifyEmail = async () => {
    setBusy(true);
    try {
      await saveProfile({ emailVerified: true });
      setNotice("Email verification simulated successfully.");
    } catch {
      setNotice("Could not update the verification status.");
    } finally {
      setBusy(false);
    }
  };

  // Sign out and return to the login page.
  const exit = () => {
    logout();
    navigate("/login");
  };
  // Read an image and save it to the user profile.
  const upload = (e) => {
    const image = e.target.files?.[0];
    if (!image) return;
    if (!image.type.startsWith("image/")) {
      setNotice("Choose an image file.");
      return;
    }
    const reader = new FileReader();
    reader.onload = async () => {
      setBusy(true);
      try {
        await saveProfile({ avatar: reader.result });
        setNotice("Profile picture updated.");
      } catch {
        setNotice("Could not save the picture.");
      } finally {
        setBusy(false);
      }
    };
    reader.readAsDataURL(image);
  };
  // Dashboard layout with profile details and account controls.
  return (
    <main className={`dashboard-page ${dark ? "dark-mode" : ""}`}>
      <Toast
        message={notice}
        type={
          notice.startsWith("Could") || notice.startsWith("Choose")
            ? "error"
            : "success"
        }
        onClose={() => setNotice("")}
      />
      <header className="topbar">
        <div className="topbar-inner">
          <Link to="/dashboard" className="brand">
            <span className="brand-mark">a</span>
            <span>
              account<span className="brand-dot">.</span>
            </span>
          </Link>
          <div className="topbar-actions">
            <button className="quiet-button" onClick={() => setDark(!dark)}>
              {dark ? "☀ Light mode" : "◐ Dark mode"}
            </button>
            <button className="quiet-button logout-button" onClick={exit}>
              Sign out ↗
            </button>
          </div>
        </div>
      </header>
      <section className="dashboard-main">
        <div className="dashboard-heading">
          <div>
            <span className="eyebrow">YOUR DASHBOARD</span>
            <h1>
              Hi, {user.fullName.split(" ")[0]} <span className="wave">✦</span>
            </h1>
            <p>Here’s a little look at your account.</p>
          </div>
          <div className="heading-status">
            <div
              className={`status-pill ${emailVerified ? "" : "status-warning"}`}
            >
              <span />
              {emailVerified ? "Email verified" : "Email not verified"}
            </div>
            {!emailVerified && (
              <button
                className="verify-button"
                onClick={verifyEmail}
                disabled={busy}
              >
                {busy ? "Updating…" : "Simulate verification"}
              </button>
            )}
          </div>
        </div>
        <div className="profile-card">
          <div className="profile-top">
            <div className="avatar-wrap">
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt="Profile"
                  className="profile-avatar"
                />
              ) : (
                <div className="profile-avatar avatar-placeholder">
                  {user.fullName?.[0]?.toUpperCase() || "?"}
                </div>
              )}
              <button
                className="avatar-edit"
                onClick={() => file.current?.click()}
                aria-label="Upload profile picture"
              >
                ＋
              </button>
              <input
                ref={file}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={upload}
              />
            </div>
            <div className="profile-name">
              <h2>{user.fullName}</h2>
              <p>@{user.username}</p>
            </div>
            <button
              className="upload-button"
              onClick={() => file.current?.click()}
              disabled={busy}
            >
              {busy ? "Saving…" : "↑ Change photo"}
            </button>
          </div>
          <div className="card-divider" />
          <div className="details-heading">
            <h3>Profile details</h3>
            <span>Your account information</span>
          </div>
          <div className="details-grid">
            <Detail label="Full name" value={user.fullName} />
            <Detail label="Username" value={"@" + user.username} />
            <Detail label="Email address" value={user.email} />
            <Detail
              label="Member since"
              value={
                user.createdAt
                  ? new Date(user.createdAt).toLocaleDateString(undefined, {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })
                  : "Today"
              }
            />
          </div>
        </div>
        <div className="tip-card">
          <span className="tip-icon">✦</span>
          <div>
            <b>Make yourself at home</b>
            <p>You can change your profile picture any time from this page.</p>
          </div>
        </div>
        <p className="dashboard-note">
          Your account details are saved in the local demo database.
        </p>
      </section>
      <footer className="dashboard-footer">
        A small project for learning React authentication ·{" "}
        <button onClick={exit}>Sign out</button>
      </footer>
    </main>
  );
}
// Show one row of profile information.
function Detail({ label, value }) {
  return (
    <div className="detail-item">
      <span>{label}</span>
      <strong>{value || "—"}</strong>
    </div>
  );
}
