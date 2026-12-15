import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { emailPattern } from "../utils/validation";
import Toast from "../components/Toast";
// Login form state and validation.
export default function LoginPage() {
  const { login, resetPassword } = useAuth();
  const navigate = useNavigate();
  const [v, setV] = useState({ email: "", password: "" }),
    [t, setT] = useState({}),
    [show, setShow] = useState(false),
    [remember, setRemember] = useState(true),
    [busy, setBusy] = useState(false),
    [notice, setNotice] = useState(""),
    [showReset, setShowReset] = useState(false),
    [resetEmail, setResetEmail] = useState(""),
    [resetPasswordValue, setResetPasswordValue] = useState(""),
    [resetBusy, setResetBusy] = useState(false);
  const errors = {
    email: !v.email
      ? "Email is required."
      : !emailPattern.test(v.email)
        ? "Enter a valid email."
        : "",
    password: !v.password ? "Password is required." : "",
  };
  const change = (e) => setV({ ...v, [e.target.name]: e.target.value });
  // Check the form, then ask AuthContext to sign in.
  const submit = async (e) => {
    e.preventDefault();
    setT({ email: true, password: true });
    if (Object.values(errors).some(Boolean)) return;
    setBusy(true);
    try {
      await login({ ...v, remember });
      navigate("/dashboard");
    } catch (err) {
      setNotice(err.message || "Could not sign in. Is JSON Server running?");
    } finally {
      setBusy(false);
    }
  };
  // Save a new password in the local demo database.
  const handlePasswordReset = async (e) => {
    e.preventDefault();
    if (!emailPattern.test(resetEmail)) {
      setNotice("Enter a valid email address for the reset.");
      return;
    }
    if (resetPasswordValue.length < 6) {
      setNotice("The new password needs at least 6 characters.");
      return;
    }

    setResetBusy(true);
    try {
      await resetPassword({ email: resetEmail, password: resetPasswordValue });
      setShowReset(false);
      setResetEmail("");
      setResetPasswordValue("");
      setNotice("Password reset complete. You can sign in now.");
    } catch (err) {
      setNotice(err.message || "Could not reset the password.");
    } finally {
      setResetBusy(false);
    }
  };

  // Login page layout.
  return (
    <main className="auth-layout">
      <Toast
        message={notice}
        type={notice.includes("complete") ? "success" : "error"}
        onClose={() => setNotice("")}
      />
      {showReset && (
        <div className="modal-backdrop">
          <section
            className="reset-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="reset-title"
          >
            <button
              className="modal-close"
              type="button"
              onClick={() => setShowReset(false)}
              aria-label="Close"
            >
              ×
            </button>
            <span className="eyebrow">PASSWORD HELP</span>
            <h2 id="reset-title">Reset your password</h2>
            <p>
              This demo changes the password in its local database. It does not
              send an email.
            </p>
            <form onSubmit={handlePasswordReset}>
              <div className="field">
                <label htmlFor="reset-email">Account email</label>
                <input
                  id="reset-email"
                  type="email"
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="new-password">New password</label>
                <input
                  id="new-password"
                  type="password"
                  value={resetPasswordValue}
                  onChange={(e) => setResetPasswordValue(e.target.value)}
                  placeholder="At least 6 characters"
                  minLength={6}
                  required
                />
              </div>
              <button className="primary-button" disabled={resetBusy}>
                {resetBusy ? "Saving…" : "Save new password"}
              </button>
            </form>
          </section>
        </div>
      )}
      <section className="auth-card">
        <Brand />
        <div className="welcome">
          <span className="eyebrow">WELCOME BACK</span>
          <h1>Sign in to your account</h1>
          <p>Enter your details below to continue.</p>
        </div>
        <form onSubmit={submit} noValidate>
          <Field
            label="Email address"
            name="email"
            type="email"
            value={v.email}
            onChange={change}
            blur={() => setT({ ...t, email: true })}
            error={(t.email || v.email) && errors.email}
            placeholder="you@example.com"
          />
          <div className="field">
            <div className="label-row">
              <label htmlFor="password">Password</label>
              <button
                type="button"
                className="text-button"
                onClick={() => setShowReset(true)}
              >
                Forgot password?
              </button>
            </div>
            <div className="password-wrap">
              <input
                id="password"
                name="password"
                type={show ? "text" : "password"}
                value={v.password}
                onChange={change}
                onBlur={() => setT({ ...t, password: true })}
                className={
                  t.password && errors.password
                    ? "invalid"
                    : t.password
                      ? "valid"
                      : ""
                }
                placeholder="Enter your password"
              />
              <button
                type="button"
                className="show-password"
                onClick={() => setShow(!show)}
              >
                {show ? "Hide" : "Show"}
              </button>
            </div>
            {t.password && errors.password && (
              <small className="error-text">{errors.password}</small>
            )}
          </div>
          <label className="check-row">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
            />{" "}
            Remember me
          </label>
          <button className="primary-button" disabled={busy}>
            {busy ? "Signing in…" : "Sign in"} <span>→</span>
          </button>
        </form>
        <p className="form-footer">
          New here? <Link to="/register">Create an account</Link>
        </p>
        <p className="demo-hint">Demo: john@example.com · password123</p>
      </section>
      <Aside
        title="A simpler way to keep your account in one place."
        copy="Sign in to see your profile and manage your account details."
      />
    </main>
  );
}
// Small reusable parts used by the login form.
function Brand() {
  return (
    <Link className="brand" to="/">
      <span className="brand-mark">a</span>
      <span>
        account<span className="brand-dot">.</span>
      </span>
    </Link>
  );
}
function Field({
  label,
  name,
  type,
  value,
  onChange,
  blur,
  error,
  placeholder,
}) {
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        onBlur={blur}
        className={error ? "invalid" : value ? "valid" : ""}
        placeholder={placeholder}
      />
      {error && <small className="error-text">{error}</small>}
    </div>
  );
}
// Decorative side panel shared with the register page.
export function Aside({ title, copy }) {
  return (
    <aside className="auth-aside">
      <div className="aside-art">
        <div className="art-orbit orbit-one" />
        <div className="art-orbit orbit-two" />
        <div className="art-star">✦</div>
        <div className="art-card">
          <div className="art-avatar">✦</div>
          <div>
            <b>Your space is ready</b>
            <small>A little corner just for you.</small>
          </div>
          <span className="art-check">✓</span>
        </div>
        <i className="art-dot dot-one" />
        <i className="art-dot dot-two" />
      </div>
      <div className="aside-copy">
        <span className="eyebrow">YOUR SPACE, YOUR WAY</span>
        <h2>{title}</h2>
        <p>{copy}</p>
      </div>
      <div className="aside-foot">
        A small project for learning React authentication
      </div>
    </aside>
  );
}
