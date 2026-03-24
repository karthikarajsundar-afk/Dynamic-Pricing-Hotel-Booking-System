import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [hotels, setHotels] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  async function loadHotels() {
    const res = await fetch("http://localhost:5000/hotels");
    setHotels(await res.json());
  }

  async function loadBookings() {
    if (!token) return;
    const res = await fetch("http://localhost:5000/bookings", {
      headers: { Authorization: "Bearer " + token }
    });
    setBookings(await res.json());
  }

  async function getPrice(id) {
    const res = await fetch("http://localhost:5000/price/" + id);
    const data = await res.json();
    setHotels(prev => prev.map(h => h._id === id ? { ...h, displayPrice: data.price } : h));
  }

  async function bookHotel(id) {
    if (!token) return navigate("/login");
    const res = await fetch("http://localhost:5000/book", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
      body: JSON.stringify({ hotelId: id })
    });
    const data = await res.json();
    if (!res.ok) return alert(data.message);
    alert("Booking confirmed! Rs." + data.price);
    loadHotels();
    loadBookings();
  }

  useEffect(() => { loadHotels(); loadBookings(); }, []);

  const locations = [...new Set(hotels.map(h => h.location))];
  const filtered = hotels.filter(h =>
    h.name.toLowerCase().includes(search.toLowerCase()) &&
    (location ? h.location === location : true)
  );

  return (
    <div style={{ maxWidth: "800px", margin: "30px auto", padding: "0 20px", fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", gap: "12px", marginBottom: "24px" }}>
        <input placeholder="Search hotels..." value={search} onChange={e => setSearch(e.target.value)}
          style={{ flex: 1, padding: "10px", borderRadius: "8px", border: "1px solid #ccc" }} />
        <select value={location} onChange={e => setLocation(e.target.value)}
          style={{ padding: "10px", borderRadius: "8px", border: "1px solid #ccc" }}>
          <option value="">All Locations</option>
          {locations.map(l => <option key={l} value={l}>{l}</option>)}
        </select>
      </div>
      <h2>Available Hotels</h2>
      {filtered.map(hotel => (
        <div key={hotel._id} style={{ border: "1px solid #ddd", borderRadius: "10px", padding: "20px", marginBottom: "16px", background: "#fff", boxShadow: "0 2px 6px rgba(0,0,0,0.08)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <h3 style={{ margin: "0 0 6px" }}>{hotel.name}</h3>
              <p style={{ margin: "0 0 4px", color: "#555" }}>{hotel.location}</p>
              <p style={{ margin: 0, color: hotel.roomsAvailable <= 3 ? "#e74c3c" : "#27ae60" }}>
                {hotel.roomsAvailable} rooms left {hotel.roomsAvailable <= 3 && "- High Demand"}
              </p>
            </div>
            <div style={{ textAlign: "right" }}>
              {hotel.displayPrice && <p style={{ fontSize: "20px", fontWeight: "bold", color: "#2980b9", margin: "0 0 8px" }}>Rs.{hotel.displayPrice}</p>}
              <button onClick={() => getPrice(hotel._id)} style={{ padding: "8px 16px", marginRight: "8px", borderRadius: "6px", border: "none", background: "#8e44ad", color: "#fff", cursor: "pointer" }}>Check Price</button>
              <button onClick={() => bookHotel(hotel._id)} disabled={hotel.roomsAvailable === 0}
                style={{ padding: "8px 16px", borderRadius: "6px", border: "none", background: hotel.roomsAvailable === 0 ? "#aaa" : "#27ae60", color: "#fff", cursor: "pointer" }}>
                {hotel.roomsAvailable === 0 ? "Sold Out" : "Book Now"}
              </button>
            </div>
          </div>
        </div>
      ))}
      {token && bookings.length > 0 && (
        <div>
          <h2 style={{ marginTop: "40px" }}>My Bookings</h2>
          {bookings.map(b => (
            <div key={b._id} style={{ border: "1px solid #ddd", borderRadius: "10px", padding: "16px", marginBottom: "12px", background: "#f0f9ff" }}>
              <p style={{ margin: "0 0 4px", fontWeight: "bold" }}>{b.hotelName}</p>
              <p style={{ margin: "0 0 4px", color: "#2980b9" }}>Rs.{b.price}</p>
              <p style={{ margin: 0, fontSize: "12px", color: "#888" }}>{new Date(b.bookedAt).toLocaleString()}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
