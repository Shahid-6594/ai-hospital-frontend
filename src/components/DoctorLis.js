import { useState } from "react";
import API from "../services/api";
import BookAppointment from "./BookAppointment";

function DoctorList({ hospitalId }) {

  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [showDoctors, setShowDoctors] = useState(false);

  const loadDoctors = async () => {
    try {
      const res = await API.get(`/hospital-doctors/${hospitalId}`);
      setDoctors(res.data);
      setShowDoctors(true);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ marginTop: "15px" }}>

      <button
        onClick={loadDoctors}
        style={{
          padding: "8px 14px",
          background: "#1976d2",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          marginBottom: "10px"
        }}
      >
        View Doctors
      </button>

      {showDoctors && doctors.map((d) => (
        <div
          key={d.doctor_id}
          style={{
            border: "1px solid #eee",
            padding: "12px",
            marginBottom: "10px",
            borderRadius: "8px",
            background: "#fafafa"
          }}
        >
          <p style={{ margin: "0", fontWeight: "bold" }}>
            Dr. {d.name}
          </p>

          <p style={{ margin: "5px 0" }}>
            Experience: {d.experience} years
          </p>

          <p style={{ margin: "5px 0" }}>
            Fee: ₹{d.consultation_fee}
          </p>

          <button
            onClick={() => setSelectedDoctor(d.doctor_id)}
            style={{
              padding: "6px 12px",
              background: "#2ecc71",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer"
            }}
          >
            View Slots
          </button>

          {selectedDoctor === d.doctor_id && (
            <BookAppointment doctorId={d.doctor_id} />
          )}

        </div>
      ))}

    </div>
  );
}

export default DoctorList;