import React, { useState, useEffect } from "react";
import API from "../services/api";
import MapView from "../components/MapView";
import DoctorList from "../components/DoctorLis";

function Search() {

  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [topPicks, setTopPicks] = useState({
    best: null,
    cheapest: null,
    nearest: null
  });
  const [mapHospitals, setMapHospitals] = useState([]);
  const [userLat, setUserLat] = useState(null);
  const [userLon, setUserLon] = useState(null);

  // Get user location
  useEffect(() => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLat(position.coords.latitude);
        setUserLon(position.coords.longitude);
      },
      (error) => {
        alert("Please allow location access to find nearby hospitals.");
      }
    );
  }, []);

  const searchHospitals = async (searchQuery = query) => {

    if (userLat === null || userLon === null) {
      alert("Waiting for location...");
      return;
    }

    if (!searchQuery || searchQuery.trim() === "") {
      alert("Please enter a service");
      return;
    }

    try {
      setLoading(true);

      // Clear old results
      setResults([]);
      setMapHospitals([]);
      setTopPicks({ best: null, cheapest: null, nearest: null });

      const res = await API.post("/ai-search", {
        query: searchQuery,
        user_lat: userLat,
        user_lon: userLon
      });

      // If backend returned error object instead of array
      if (!Array.isArray(res.data)) {
        setResults([]);
        return;
      }

      // If no results
      if (res.data.length === 0) {
        setResults([]);
        return;
      }

      // Normal results
      setResults(res.data);
      setMapHospitals(res.data);

      // Top Picks
      const best = [...res.data].sort((a, b) => (b.rating || 0) - (a.rating || 0))[0];
      const cheapest = [...res.data].sort((a, b) => a.price - b.price)[0];
      const nearest = [...res.data].sort((a, b) => a.distance_km - b.distance_km)[0];

      setTopPicks({ best, cheapest, nearest });

    } catch (error) {
      console.error("Search error:", error);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: "1100px", margin: "auto", padding: "20px" }}>

      <h1 style={{ textAlign: "center" }}>AI Hospital Finder</h1>
      <p style={{ textAlign: "center", color: "gray" }}>
        Search hospitals, compare prices, and book appointments instantly
      </p>

      {/* Quick Search Buttons */}
      <div style={{ marginBottom: "20px", textAlign: "center" }}>
        {["blood test", "mri", "x ray", "ct scan"].map((item, index) => (
          <button
            key={index}
            onClick={() => {
              setQuery(item);
              searchHospitals(item);
            }}
            style={{
              marginRight: "10px",
              padding: "8px 14px",
              borderRadius: "20px",
              border: "1px solid #2ecc71",
              background: "white",
              cursor: "pointer"
            }}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Search Box */}
      <div style={{
        background: "white",
        padding: "25px",
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
        marginBottom: "25px",
        textAlign: "center"
      }}>
        <input
          type="text"
          placeholder="Search: blood test, MRI, x ray..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") searchHospitals();
          }}
          style={{
            padding: "12px",
            width: "60%",
            borderRadius: "8px",
            border: "1px solid #ccc",
            marginRight: "10px"
          }}
        />

        <button
          onClick={() => searchHospitals()}
          style={{
            padding: "12px 20px",
            background: "#2ecc71",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold"
          }}
        >
          Search
        </button>
      </div>

      {/* Top Picks */}
      {topPicks.best && (
        <div style={{ marginBottom: "30px" }}>
          <h2>Top Picks</h2>
          <div style={{ display: "flex", gap: "20px" }}>
            <div style={{ flex: 1, background: "#eafaf1", padding: "15px", borderRadius: "10px" }}>
              ⭐ Best Rated: {topPicks.best.hospital}
            </div>
            <div style={{ flex: 1, background: "#e8f4fd", padding: "15px", borderRadius: "10px" }}>
              💰 Cheapest: {topPicks.cheapest.hospital}
            </div>
            <div style={{ flex: 1, background: "#fff3e0", padding: "15px", borderRadius: "10px" }}>
              📍 Closest: {topPicks.nearest.hospital}
            </div>
          </div>
        </div>
      )}

      {/* Results */}
      <div>
        {loading ? (
          <div style={{ textAlign: "center", marginTop: "30px" }}>
            <div style={{
              border: "6px solid #f3f3f3",
              borderTop: "6px solid #2ecc71",
              borderRadius: "50%",
              width: "40px",
              height: "40px",
              margin: "auto",
              animation: "spin 1s linear infinite"
            }}></div>
            <p>Searching hospitals...</p>
          </div>
        ) : results.length === 0 ? (
          <div style={{ textAlign: "center", marginTop: "20px" }}>
            <h3>No hospitals found</h3>
            <p>Try: blood test, x ray, mri, ct scan</p>
          </div>
        ) : (
          results.map((r, i) => (
            <div key={i} style={{
              border: "1px solid #eee",
              padding: "20px",
              marginBottom: "20px",
              borderRadius: "12px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
              backgroundColor: "white"
            }}>
              <h3>{r.hospital}</h3>
              <p><b>Service:</b> {r.service}</p>
              <p><b>Price:</b> ₹{r.price}</p>
              <p><b>Rating:</b> ⭐ {r.rating ? r.rating.toFixed(1) : "No rating"}</p>
              <p><b>Distance:</b> {r.distance_km} km</p>

              <DoctorList hospitalId={r.hospital_id} />
            </div>
          ))
        )}
      </div>

      {/* Map */}
      <div style={{ marginTop: "40px" }}>
        <h2>Hospitals Near You</h2>
        <div style={{
          border: "2px solid #eee",
          borderRadius: "12px",
          padding: "10px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
          background: "white"
        }}>
          <MapView hospitals={mapHospitals} userLat={userLat} userLon={userLon} />
        </div>
      </div>

    </div>
  );
}

export default Search;