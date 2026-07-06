import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { io } from "socket.io-client";

function Admin() {
  const [alerts, setAlerts] = useState([]);

  const fetchAlerts = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/sos/all"
      );

      setAlerts(res.data);
    } catch (err) {
      console.log("ADMIN ERROR:", err);
    }
  };

  useEffect(() => {
    fetchAlerts();

    const socket = io("http://localhost:5000");

    socket.on("new-sos", (data) => {
      alert(data.message);
      fetchAlerts();
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  return (
    <div
      style={{
        padding: "30px",
        backgroundColor: "#f8f9fa",
        minHeight: "100vh",
        fontFamily: "Arial",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          color: "#ff4d88",
        }}
      >
        👮 SafeHer Admin Dashboard
      </h1>

      <div
        style={{
          background: "#fff",
          padding: "20px",
          borderRadius: "10px",
          marginTop: "20px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        }}
      >
        <h2>🚨 Active SOS Alerts: {alerts.length}</h2>
      </div>

      <div style={{ marginTop: "20px" }}>
        <Link to="/admin-map">
          <button
            style={{
              backgroundColor: "#ff4d88",
              color: "#fff",
              border: "none",
              padding: "12px 20px",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            🗺️ View Live SOS Map
          </button>
        </Link>
      </div>

      <div style={{ marginTop: "30px" }}>
        <h2>📋 SOS Alert List</h2>

        {alerts.length === 0 ? (
          <p>No SOS alerts found.</p>
        ) : (
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              backgroundColor: "#fff",
            }}
          >
            <thead>
              <tr>
                <th style={{ border: "1px solid #ddd", padding: "10px" }}>
                  Status
                </th>
                <th style={{ border: "1px solid #ddd", padding: "10px" }}>
                  Latitude
                </th>
                <th style={{ border: "1px solid #ddd", padding: "10px" }}>
                  Longitude
                </th>
                <th style={{ border: "1px solid #ddd", padding: "10px" }}>
                  Created Time
                </th>
              </tr>
            </thead>

            <tbody>
              {alerts.map((alert) => (
                <tr key={alert._id}>
                  <td style={{ border: "1px solid #ddd", padding: "10px" }}>
                    {alert.status}
                  </td>

                  <td style={{ border: "1px solid #ddd", padding: "10px" }}>
                    {alert.location?.lat}
                  </td>

                  <td style={{ border: "1px solid #ddd", padding: "10px" }}>
                    {alert.location?.lng}
                  </td>

                  <td style={{ border: "1px solid #ddd", padding: "10px" }}>
                    {new Date(alert.createdAt).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default Admin;