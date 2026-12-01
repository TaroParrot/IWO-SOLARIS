import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import AuthLayout from "../components/AuthLayout.jsx";
import PasswordInput from "../components/PasswordInput.jsx";

export default function Signup() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await signup(form.name, form.email, form.password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthLayout
      title="Create your account"
      intro="It takes less than a minute."
      footer={<>Already have an account? <Link to="/login">Login</Link></>}
    >
      <form onSubmit={handleSubmit} className="auth-form">
        <label>
          Name
          <input name="name" value={form.name} onChange={update} autoComplete="name" required />
        </label>
        <label>
          Email
          <input name="email" type="email" value={form.email} onChange={update} autoComplete="email" required />
        </label>
        <label>
          Password
          <PasswordInput name="password" value={form.password} onChange={update} autoComplete="new-password" minLength={8} required />
          <span className="field-hint">At least 8 characters</span>
        </label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button className="btn btn-solid btn-block" disabled={busy}>
          {busy ? "Creating account..." : "Create account"}
        </button>
      </form>
    </AuthLayout>
  );
}