import { useState, useEffect } from "react";
import API from "../services/api";

function MyAppointments() {

  const [appointments, setAppointments] = useState([]);

  const loadAppointments = async () => {
    try {
      const res = await API.get("/my-appointments");
      setAppointments(res.data);
    } catch (err) {
      console.error("Error loading appointments:", err);
    }
  };

  const cancelAppointment = async (id) => {
    try {
      await API.delete(`/cancel-appointment/${id}`);
      alert("Appointment cancelled");
      loadAppointments();
    } catch (err) {
      console.error("Cancel error:", err);
    }
  };

  useEffect(() => {
    loadAppointments();
  }, []);

  return (
    <div style={{
      maxWidth: "900px",
      margin: "auto",
      padding: "20px"
    }}>

      <h1 style={{ textAlign: "center", marginBottom: "30px" }}>
        My Appointments
      </h1>

      {appointments.length === 0 ? (
        <div style={{
          textAlign: "center",
          padding: "40px",
          background: "white",
          borderRadius: "10px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.08)"
        }}>
          <h3>No Appointments Found</h3>
          <p>Book an appointment from the search page.</p>
        </div>
      ) : (
        appointments.map((a) => (
          <div
            key={a.appointment_id}
            style={{
              border: "1px solid #eee",
              padding: "20px",
              marginBottom: "20px",
              borderRadius: "12px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
              backgroundColor: "white",
              transition: "0.2s"
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.boxShadow = "0 6px 18px rgba(0,0,0,0.15)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)")
            }
          >

            <h3 style={{ marginBottom: "10px" }}>{a.hospital}</h3>

            <p><b>Doctor:</b> {a.doctor}</p>

            <p>
              <b>Date & Time:</b>{" "}
              {new Date(a.slot_time).toLocaleString()}
            </p>

            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginTop: "15px"
            }}>

              <span style={{
                background: "#e8f5e9",
                color: "#2e7d32",
                padding: "5px 10px",
                borderRadius: "6px",
                fontSize: "12px",
                fontWeight: "bold"
              }}>
                Confirmed
              </span>

              <button
                onClick={() => cancelAppointment(a.appointment_id)}
                style={{
                  background: "#e53935",
                  color: "white",
                  border: "none",
                  padding: "8px 14px",
                  cursor: "pointer",
                  borderRadius: "6px",
                  boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
                }}
              >
                Cancel
              </button>

            </div>

          </div>
        ))
      )}

    </div>
  );
}

export default MyAppointments;