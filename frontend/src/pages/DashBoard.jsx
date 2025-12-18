import { useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "../css/DashBoard.css";

const Dashboard = () => {
  const [pincode, setPincode] = useState("");
  const [postOffices, setPostOffices] = useState([]);
  const [error, setError] = useState("");
  const { logout } = useAuth();
  const navigate = useNavigate();

  const fetchPincodeData = async () => {
    setError("");
    setPostOffices([]);

    if (pincode.length !== 6) {
      setError("Please enter a valid 6-digit pincode");
      return;
    }

    try {
      const res = await api.get(`/pincode/${pincode}`);
      setPostOffices(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "No data found");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const goToIfscPage = () => {
    navigate("/ifsc"); 
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h2>Pincode Search</h2>
        <div className="header-buttons">
          <button className="redirect-btn" onClick={goToIfscPage}>
            Go to IFSC Search
          </button>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter 6-digit pincode"
          value={pincode}
          onChange={(e) => setPincode(e.target.value)}
        />
        <button onClick={fetchPincodeData}>Search</button>
      </div>

      {error && <p className="error-text">{error}</p>}

      <div className="results-grid">
        {postOffices.map((po, index) => (
          <div key={index} className="card">
            <h4>{po.Name}</h4>
            <p className="location">{po.Block}, {po.District}</p>
            <p className="state">{po.State}</p>
            <span
              className={`status ${
                po.DeliveryStatus === "Delivery" ? "delivered" : "non-delivery"
              }`}
            >
              {po.DeliveryStatus}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
