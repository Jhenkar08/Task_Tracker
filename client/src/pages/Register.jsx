import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { errMsg } from "../api.js";

export default function Register() {
  const { user, register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to="/dashboard" replace />;

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (!form.name || !form.email || !form.password) return setError("All fields are required");
    if (form.password.length < 6) return setError("Password must be at least 6 characters");
    if (form.password !== form.confirm) return setError("Passwords do not match");
    setBusy(true);
    try {
      await register(form.name, form.email, form.password);
      navigate("/dashboard");
    } catch (err) {
      setError(errMsg(err));
      setBusy(false);
    }
  };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={submit}>
        <div className="auth-logo">✔</div>
        <h1>Create account</h1>
        <p className="muted">Start tracking your tasks today</p>
        {error && <div className="alert">{error}</div>}
        <label>Name</label>
        <input name="name" value={form.name} onChange={change} placeholder="Your name" />
        <label>Email</label>
        <input type="email" name="email" value={form.email} onChange={change} placeholder="you@example.com" />
        <label>Password</label>
        <input type="password" name="password" value={form.password} onChange={change} placeholder="Min 6 characters" />
        <label>Confirm Password</label>
        <input type="password" name="confirm" value={form.confirm} onChange={change} placeholder="Repeat password" />
        <button className="btn btn-primary btn-block" disabled={busy}>
          {busy ? "Creating..." : "Register"}
        </button>
        <p className="auth-switch">
          Already registered? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
}
