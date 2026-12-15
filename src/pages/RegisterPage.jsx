import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { validateField } from "../utils/validation";
import Toast from "../components/Toast";
import { Aside } from "./LoginPage";
// Form fields and the values shown beside them.
const fields = [
  ["fullName", "Full name", "Your name"],
  ["username", "Username", "Choose a username"],
  ["email", "Email address", "you@example.com"],
  ["password", "Password", "At least 6 characters"],
];
// Registration form state and validation.
export default function RegisterPage() {
  const { register, checkUsername } = useAuth(),
    navigate = useNavigate();
  const [v, setV] = useState({
      fullName: "",
      username: "",
      email: "",
      password: "",
    }),
    [t, setT] = useState({}),
    [show, setShow] = useState(false),
    [busy, setBusy] = useState(false),
    [notice, setNotice] = useState(""),
    [usernameStatus, setUsernameStatus] = useState("idle");
  const errs = Object.fromEntries(
    fields.map(([n]) => [n, validateField(n, v[n])]),
  );
  // Check username availability while the user types.
  useEffect(() => {
    if (errs.username || !v.username.trim()) {
      setUsernameStatus("idle");
      return;
    }

    let isCurrentCheck = true;
    setUsernameStatus("checking");
    const timer = setTimeout(async () => {
      try {
        const taken = await checkUsername(v.username);
        if (isCurrentCheck) {
          setUsernameStatus(taken ? "taken" : "available");
        }
      } catch {
        if (isCurrentCheck) setUsernameStatus("error");
      }
    }, 350);

    return () => {
      isCurrentCheck = false;
      clearTimeout(timer);
    };
  }, [checkUsername, errs.username, v.username]);

  const change = (e) => setV({ ...v, [e.target.name]: e.target.value });
  // Check the username, then create the new account.
  const submit = async (e) => {
    e.preventDefault();
    setT(Object.fromEntries(fields.map(([n]) => [n, true])));
    if (Object.values(errs).some(Boolean)) return;
    setBusy(true);
    try {
      if (await checkUsername(v.username))
        throw Error("That username is already taken.");
      await register(v);
      navigate("/dashboard");
    } catch (err) {
      setNotice(
        err.message || "Could not create your account. Is JSON Server running?",
      );
    } finally {
      setBusy(false);
    }
  };
  // Registration page layout.
  return (
    <main className="auth-layout register-layout">
      <Toast message={notice} type="error" onClose={() => setNotice("")} />
      <section className="auth-card register-card">
        <Link className="brand" to="/">
          <span className="brand-mark">a</span>
          <span>
            account<span className="brand-dot">.</span>
          </span>
        </Link>
        <div className="welcome">
          <span className="eyebrow">GET STARTED</span>
          <h1>Create your account</h1>
          <p>It only takes a minute to get set up.</p>
        </div>
        <form onSubmit={submit} noValidate>
          {fields.map(([name, label, placeholder]) => (
            <div className="field" key={name}>
              <label htmlFor={name}>{label}</label>
              <div className={name === "password" ? "password-wrap" : ""}>
                <input
                  id={name}
                  name={name}
                  type={
                    name === "email"
                      ? "email"
                      : name === "password"
                        ? show
                          ? "text"
                          : "password"
                        : "text"
                  }
                  value={v[name]}
                  onChange={change}
                  onBlur={() => setT({ ...t, [name]: true })}
                  className={
                    (t[name] || v[name]) &&
                    (errs[name] ||
                      (name === "username" && usernameStatus === "taken"))
                      ? "invalid"
                      : name === "username" && usernameStatus === "available"
                        ? "valid"
                        : v[name] && !errs[name]
                          ? "valid"
                          : ""
                  }
                  placeholder={placeholder}
                />
                {name === "password" && (
                  <button
                    type="button"
                    className="show-password"
                    onClick={() => setShow(!show)}
                  >
                    {show ? "Hide" : "Show"}
                  </button>
                )}
              </div>
              {(t[name] || v[name]) && errs[name] && (
                <small className="error-text">{errs[name]}</small>
              )}
              {name === "username" &&
                t[name] &&
                !errs[name] &&
                usernameStatus === "checking" && (
                  <small className="help-text">Checking username…</small>
                )}
              {name === "username" &&
                t[name] &&
                !errs[name] &&
                usernameStatus === "taken" && (
                  <small className="error-text">
                    This username is already taken.
                  </small>
                )}
              {name === "username" &&
                t[name] &&
                !errs[name] &&
                usernameStatus === "available" && (
                  <small className="success-text">Username is available.</small>
                )}
              {name === "username" &&
                (t[name] || v[name]) &&
                usernameStatus === "error" && (
                  <small className="help-text">
                    Could not check right now. We’ll check again when you
                    submit.
                  </small>
                )}
            </div>
          ))}
          <p className="terms-note">
            This is a learning project. Please do not use a real password.
          </p>
          <button className="primary-button" disabled={busy}>
            {busy ? "Creating account…" : "Create account"} <span>→</span>
          </button>
        </form>
        <p className="form-footer">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </section>
      <Aside
        title="One account for your own little corner."
        copy="Create a profile and explore how authentication works."
      />
    </main>
  );
}
