import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Register() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "",
    phone: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const registerUser = async () => {

    if (!form.name || !form.age || !form.gender || !form.phone || !form.email || !form.password) {
      alert("Please fill all fields");
      return;
    }

    try {
      const res = await API.post("/register", form);

      if (res.data.error) {
        alert(res.data.error);
        return;
      }

      alert("Registration successful! Please login.");

      // Redirect to login
      navigate("/login");

    } catch (err) {
      console.error(err);
      alert("Registration failed");
    }
  };

  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "90vh"
    }}>
      <div style={{
        width: "380px",
        background: "white",
        padding: "30px",
        borderRadius: "12px",
        boxShadow: "0 4px 15px rgba(0,0,0,0.1)"
      }}>
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
          Create Account
        </h2>

        <input name="name" placeholder="Full Name" onChange={handleChange} style={inputStyle} />
        <input name="age" placeholder="Age" type="number" onChange={handleChange} style={inputStyle} />
        
        <select name="gender" onChange={handleChange} style={inputStyle}>
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>

        <input name="phone" placeholder="Phone Number" onChange={handleChange} style={inputStyle} />
        <input name="email" placeholder="Email" type="email" onChange={handleChange} style={inputStyle} />
        <input name="password" placeholder="Password" type="password" onChange={handleChange} style={inputStyle} />

        <button onClick={registerUser} style={buttonStyle}>
          Register
        </button>

        <p style={{ marginTop: "15px", textAlign: "center" }}>
          Already have an account? <a href="/login">Login</a>
        </p>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginTop: "10px",
  borderRadius: "6px",
  border: "1px solid #ccc"
};

const buttonStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "15px",
  background: "#2ecc71",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "bold",
  fontSize: "15px"
};

export default Register;