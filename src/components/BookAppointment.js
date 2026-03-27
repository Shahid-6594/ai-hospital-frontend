import { useEffect, useState, useCallback } from "react";
import API from "../services/api";

function BookAppointment({ doctorId }) {

  const [slots, setSlots] = useState([]);

  const loadSlots = useCallback(async () => {
    try {
      const res = await API.get(`/doctor-slots/${doctorId}`);
      setSlots(res.data);
    } catch (err) {
      console.error(err);
    }
  }, [doctorId]);

  useEffect(() => {
    if (doctorId) {
      loadSlots();
    }
  }, [doctorId, loadSlots]);

  const bookSlot = async (slotId) => {
    try {
      await API.post(`/book-appointment?doctor_id=${doctorId}&slot_id=${slotId}`);
      alert("Appointment Booked Successfully!");
      loadSlots();
    } catch (err) {
      alert("Booking failed");
    }
  };

  return (
    <div style={{ marginTop: "10px" }}>
      <p><b>Available Slots:</b></p>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
        {slots.length === 0 ? (
          <p>No slots available</p>
        ) : (
          slots.map((s) => (
            <button
              key={s.slot_id}
              onClick={() => bookSlot(s.slot_id)}
              style={{
                padding: "8px 12px",
                borderRadius: "6px",
                border: "1px solid #1976d2",
                background: "white",
                cursor: "pointer"
              }}
            >
              {new Date(s.slot_time).toLocaleString()}
            </button>
          ))
        )}
      </div>
    </div>
  );
}

export default BookAppointment;