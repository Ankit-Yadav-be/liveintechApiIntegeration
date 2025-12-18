import { useState } from "react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "../css/IfscDashboard.css";

const IfscDashboard = () => {
  const [ifsc, setIfsc] = useState("");
  const [bankData, setBankData] = useState(null);
  const [error, setError] = useState("");
  const { logout } = useAuth();
  const navigate = useNavigate();

  const fetchBankData = async () => {
    setError("");
    setBankData(null);

    if (!ifsc) {
      setError("Please enter IFSC code");
      return;
    }

    try {
      const res = await api.get(`/ifsc/${ifsc}`);
      setBankData(res.data);
    } catch (err) {
      setError(err.response?.data?.message || "Bank data not found");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const goToPincodeDashboard = () => {
    navigate("/");
  };

  return (
    <div className="ifsc-container">
      <div className="ifsc-header">
        <h2>IFSC Code Search</h2>
        <div className="header-buttons">
          <button className="redirect-btn" onClick={goToPincodeDashboard}>
            Go to Pincode Dashboard
          </button>
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter IFSC code"
          value={ifsc}
          onChange={(e) => setIfsc(e.target.value.toUpperCase())}
        />
        <button onClick={fetchBankData}>Search</button>
      </div>

      {error && <p className="error-text">{error}</p>}

      {bankData && (
        <div className="results-grid">
          <div className="card">
            <h4>{bankData.BANK} - {bankData.BRANCH}</h4>
            <p className="location">{bankData.ADDRESS}</p>
            <p className="city">{bankData.CITY}, {bankData.DISTRICT}</p>
            <p className="state">{bankData.STATE}</p>
            <p className="ifsc-code"><strong>IFSC:</strong> {bankData.IFSC}</p>
            <p className="micr"><strong>MICR:</strong> {bankData.MICR}</p>
            <p className="services">
              <strong>Services:</strong> 
              {bankData.NEFT ? " NEFT," : ""}
              {bankData.RTGS ? " RTGS," : ""}
              {bankData.IMPS ? " IMPS," : ""}
              {bankData.UPI ? " UPI" : ""}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default IfscDashboard;
