import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom";
import Home from "./home";
import Login from "./login";
import Signup from "./signup";

function Navbar() {
  const navigate = useNavigate();
  const name = localStorage.getItem("name");
  function logout() {
    localStorage.clear();
    navigate("/login");
  }
  return (
    <nav style={{ padding: "12px 24px", background: "#1a1a2e", color: "#fff", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <span style={{ fontSize: "20px", fontWeight: "bold" }}>HotelBook</span>
      <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
        <Link to="/" style={{ color: "#eee", textDecoration: "none" }}>Hotels</Link>
        {name ? (
          <>
            <span style={{ color: "#aaa" }}>Hi, {name}</span>
            <button onClick={logout} style={{ padding: "6px 14px", cursor: "pointer", borderRadius: "6px", border: "none", background: "#e74c3c", color: "#fff" }}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" style={{ color: "#eee", textDecoration: "none" }}>Login</Link>
            <Link to="/signup" style={{ color: "#fff", background: "#2980b9", padding: "6px 14px", borderRadius: "6px", textDecoration: "none" }}>Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
