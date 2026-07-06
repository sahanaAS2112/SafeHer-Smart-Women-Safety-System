import React, { useEffect, useState } from "react";
import axios from "axios";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";

function AdminMap() {
  const [sosList, setSosList] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const res = await axios.get("http://localhost:5000/api/sos/all", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      setSosList(res.data);
    };

    fetchData();
  }, []);

  return (
    <div>
      <h2 style={{ textAlign: "center" }}>🚨 Live SOS Map</h2>

      <MapContainer
        center={[10.96, 78.06]}
        zoom={6}
        style={{ height: "500px", width: "100%" }}
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

        {sosList.map((sos, index) => (
          <Marker
            key={index}
            position={[sos.location.lat, sos.location.lng]}
          >
            <Popup>
              🚨 SOS ALERT <br />
              User: {sos.userId?.name || "Unknown"}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

export default AdminMap;