import { Link, useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    alert("Logged out");
    navigate("/login");
  };

  return (
    <div style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "15px 40px",
      backgroundColor: "#1f2328",
      color: "white",
      boxShadow: "0 2px 8px rgba(58, 49, 186, 0.15)",
      position: "sticky",
      top: 0,
      zIndex: 1000
    }}>

      {/* Logo */}
      <h2 style={{ margin: 0, fontWeight: "bold" }}>
        AI Hospital Finder
      </h2>

      {/* Menu */}
      <div style={{ display: "flex", gap: "25px", alignItems: "center" }}>

        <Link to="/" style={{color: "white", textDecoration:"none"}}>
          Home
        </Link>

        <Link to="/search" style={linkStyle}>
          Search
        </Link>

        <Link to="/appointments" style={linkStyle}>
          My Appointments
        </Link>

        {!token ? (
          <Link to="/login" style={linkStyle}>
            Login
          </Link>
        ) : (
          <button
            onClick={handleLogout}
            style={{
              background: "#e53935",
              color: "white",
              border: "none",
              padding: "8px 14px",
              borderRadius: "6px",
              cursor: "pointer"
            }}
          >
            Logout
          </button>
        )}

      </div>
    </div>
  );
}

const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontWeight: "500"
};

export default Navbar;