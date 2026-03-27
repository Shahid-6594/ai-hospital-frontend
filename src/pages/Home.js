import { useNavigate } from "react-router-dom";

function Home() {

  const navigate = useNavigate();

  return (
    <div>

      {/* Hero Section */}
      <div style={{
        background: "linear-gradient(120deg, #1976d2, #2ecc71)",
        color: "white",
        padding: "80px 20px",
        textAlign: "center"
      }}>
        <h1 style={{ fontSize: "42px", marginBottom: "10px" }}>
          AI Hospital Finder
        </h1>

        <p style={{ fontSize: "18px", marginBottom: "20px" }}>
          Find best hospitals, compare prices, and book appointments instantly
        </p>

        <button
          onClick={() => navigate("/search")}
          style={{
            padding: "14px 28px",
            fontSize: "16px",
            background: "white",
            color: "#1976d2",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold"
          }}
        >
          Search Hospitals
        </button>
      </div>


      {/* How it works */}
      <div style={{ padding: "50px 20px", textAlign: "center" }}>
        <h2>How It Works</h2>

        <div style={{
          display: "flex",
          justifyContent: "center",
          gap: "40px",
          marginTop: "30px",
          flexWrap: "wrap"
        }}>

          <div style={cardStyle}>
            <h3>🔍 Search</h3>
            <p>Search services like blood test, MRI, CT scan near you</p>
          </div>

          <div style={cardStyle}>
            <h3>🏥 Compare</h3>
            <p>Compare hospitals by price, rating and distance</p>
          </div>

          <div style={cardStyle}>
            <h3>📅 Book</h3>
            <p>Book doctor appointment instantly</p>
          </div>

        </div>
      </div>


      {/* Services */}
      <div style={{ padding: "50px 20px", background: "#f5f5f5", textAlign: "center" }}>
        <h2>Available Services</h2>

        <div style={{ marginTop: "20px" }}>
          {["Blood Test", "MRI Scan", "CT Scan", "X-Ray", "Ultrasound"].map((s, i) => (
            <span key={i} style={{
              padding: "10px 20px",
              margin: "10px",
              background: "white",
              borderRadius: "20px",
              display: "inline-block",
              boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
            }}>
              {s}
            </span>
          ))}
        </div>
      </div>


      {/* Call to Action */}
      <div style={{
        padding: "60px 20px",
        textAlign: "center"
      }}>
        <h2>Ready to Book Your Appointment?</h2>

        <button
          onClick={() => navigate("/search")}
          style={{
            marginTop: "20px",
            padding: "14px 28px",
            fontSize: "16px",
            background: "#2ecc71",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold"
          }}
        >
          Start Searching
        </button>
      </div>

    </div>
  );
}

const cardStyle = {
  width: "320px",
  background: "white",
  padding: "20px",
  borderRadius: "10px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
};

export default Home;