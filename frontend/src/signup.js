import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Signup() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    const res = await fetch("http://localhost:5000/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });
    const data = await res.json();
    if (!res.ok) return setError(data.message);
    localStorage.setItem("token", data.token);
    localStorage.setItem("name", data.name);
    navigate("/");
  }

  const inp = { display: "block", width: "100%", marginBottom: "14px", padding: "10px", borderRadius: "8px", border: "1px solid #ccc", fontSize: "14px", boxSizing: "border-box" };

  return (
    <div style={{ maxWidth: "400px", margin: "80px auto", padding: "30px", border: "1px solid #ddd", borderRadius: "12px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", fontFamily: "sans-serif" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Create Account</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <input style={inp} type="text" placeholder="Full Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
        <input style={inp} type="email" placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required />
        <input style={inp} type="password" placeholder="Password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} required />
        <button type="submit" style={{ width: "100%", padding: "12px", background: "#27ae60", color: "#fff", border: "none", borderRadius: "8px", fontSize: "16px", cursor: "pointer" }}>Sign Up</button>
      </form>
      <p style={{ textAlign: "center", marginTop: "16px" }}>Have an account? <Link to="/login">Login</Link></p>
    </div>
  );
}
