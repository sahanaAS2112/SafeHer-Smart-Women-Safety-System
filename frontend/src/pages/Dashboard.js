import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import {
  LogOut,
  Navigation,
  MapPin,
  Mic,
  MicOff
} from "lucide-react";
import L from 'leaflet';

// Marker Icons
const liveGpsIcon = L.divIcon({
  className: 'live-gps-marker',
  html: `<div style="position: relative; width: 24px; height: 24px;"><div style="position: absolute; width: 100%; height: 100%; background-color: #00e5ff; border-radius: 50%; opacity: 0.4; animation: pulse 2s infinite;"></div><div style="position: absolute; top: 4px; left: 4px; width: 16px; height: 16px; background-color: #00e5ff; border: 3px solid white; border-radius: 50%; box-shadow: 0 0 10px rgba(0, 229, 255, 0.8);"></div></div><style>@keyframes pulse { 0% { transform: scale(0.5); opacity: 0.8; } 100% { transform: scale(2); opacity: 0; } }</style>`,
  iconSize: [24, 24], iconAnchor: [12, 12]
});

const flagIcon = L.divIcon({ 
    html: `<div style="color: #4caf50;"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg></div>`, 
    iconSize: [24, 24], iconAnchor: [4, 24] 
});

const getDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return (R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)))).toFixed(2);
};

function ChangeMapView({ center }) {
  const map = useMap();
  useEffect(() => { if (center) map.setView(center, 15); }, [center, map]);
  return null;
}

const Dashboard = () => {
  const navigate = useNavigate();
  const [sosAlertActive, setSosAlertActive] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef(null);
  
  const [currentCoords, setCurrentCoords] = useState({ lat: 13.0827, lng: 80.2707 }); 
  const [safePlaces, setSafePlaces] = useState([]);
  const [hazardZones, setHazardZones] = useState([]);
  const [emergencyPhone] = useState(localStorage.getItem('emergencyPhone') || '108');

  useEffect(() => {
    let lastX = 0, lastY = 0, lastZ = 0;
    const threshold = 15;

    const handleMotion = (event) => {
      const acc = event.accelerationIncludingGravity;
      if (!acc || !acc.x) return;
      const { x, y, z } = acc;
      const change = Math.abs(x + y + z - lastX - lastY - lastZ);
      if (change > threshold) triggerSOS();
      lastX = x; lastY = y; lastZ = z;
    };

    window.addEventListener('devicemotion', handleMotion);
    return () => window.removeEventListener('devicemotion', handleMotion);
  }, []);

  const toggleVoice = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) { alert("Browser doesn't support Voice SOS!"); return; }
    
    if (!isListening) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.onresult = (event) => {
        const transcript = event.results[event.results.length - 1][0].transcript.toLowerCase();
        if (transcript.includes('sos') || transcript.includes('help me')) triggerSOS();
      };
      recognitionRef.current.start();
      setIsListening(true);
    } else {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  };

  const triggerSOS = () => {
    setSosAlertActive(true);
    const newEntry = { id: Date.now(), time: new Date().toLocaleString(), lat: currentCoords.lat, lng: currentCoords.lng, status: "DANGER" };
    const existingHistory = JSON.parse(localStorage.getItem('safeher_emergency_history') || '[]');
    localStorage.setItem('safeher_emergency_history', JSON.stringify([...existingHistory, newEntry]));
    
    alert("SOS ALERT SENT!");
    window.location.href = `tel:${emergencyPhone}`;
  };

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        const { latitude, longitude } = pos.coords;
        setCurrentCoords({ lat: latitude, lng: longitude });
        setSafePlaces([
          { id: 'p1', name: "Safe Police Zone", lat: latitude + 0.003, lng: longitude + 0.002, icon: flagIcon },
          { id: 'h1', name: "Safe Hospital Zone", lat: latitude + 0.001, lng: longitude - 0.004, icon: flagIcon }
        ]);
        setHazardZones([{ id: 'z1', lat: latitude + 0.005, lng: longitude + 0.005, radius: 200 }]);
      });
    }
  }, []);

  return (
    <div style={{ backgroundColor: '#0b0e27', minHeight: '100vh', color: 'white', padding: '24px 16px' }}>
      <div style={{ maxWidth: '500px', margin: '0 auto 20px auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ margin: 0, color: '#ff4081' }}>SafeHer</h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <button onClick={toggleVoice} style={{ background: isListening ? '#ff1744' : '#1b1a4a', border: '1px solid #00e5ff', borderRadius: '50%', padding: '8px', cursor: 'pointer', color: 'white' }}>{isListening ? <Mic size={20} /> : <MicOff size={20} />}</button>
            <button onClick={() => navigate('/history')} style={{ background: '#1b1a4a', border: '1px solid #00e5ff', color: 'white', padding: '8px 12px', borderRadius: '8px', cursor: 'pointer' }}>History</button>
            <button onClick={() => { localStorage.clear(); navigate('/'); }} style={{ background: 'transparent', border: 'none', color: '#f44336', cursor: 'pointer' }}><LogOut size={20} /></button>
        </div>
      </div>

      <div style={{ maxWidth: '500px', margin: '0 auto 20px auto', backgroundColor: '#13123a', borderRadius: '16px', padding: '16px' }}>
        <h4 style={{ color: '#00e5ff', margin: '0 0 10px 0', display: 'flex', alignItems: 'center', gap: '8px' }}><MapPin size={16} /> Nearby Safe Havens</h4>
        {safePlaces.map((place) => (
          <div key={place.id} style={{ backgroundColor: '#1b1a4a', borderRadius: '12px', padding: '10px', marginBottom: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <p style={{ margin: 0, fontSize: '13px' }}>{place.name} ({getDistance(currentCoords.lat, currentCoords.lng, place.lat, place.lng)} km)</p>
            <button onClick={() => window.open(`https://www.google.com/maps/search/?api=1&query=${place.lat},${place.lng}`, '_blank')} style={{ background: '#0b0e27', border: '1px solid #00e5ff', borderRadius: '8px', padding: '6px 10px', color: '#00e5ff', cursor: 'pointer' }}><Navigation size={12} /></button>
          </div>
        ))}
      </div>

      <div style={{ maxWidth: '500px', margin: '0 auto 20px auto', height: '300px', borderRadius: '16px', overflow: 'hidden' }}>
        <MapContainer center={[currentCoords.lat, currentCoords.lng]} zoom={15} style={{ height: '100%', width: '100%' }}>
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          <Marker position={[currentCoords.lat, currentCoords.lng]} icon={liveGpsIcon} />
          {hazardZones.map(z => (<Circle key={z.id} center={[z.lat, z.lng]} radius={z.radius} color="red" fillColor="red" fillOpacity={0.3}><Popup>High Risk!</Popup></Circle>))}
          {safePlaces.map(p => <Marker key={p.id} position={[p.lat, p.lng]} icon={p.icon}><Popup>{p.name}</Popup></Marker>)}
          <ChangeMapView center={currentCoords} />
        </MapContainer>
      </div>

      <div style={{ textAlign: 'center', marginTop: '20px' }}>
        <button onClick={triggerSOS} style={{ padding: '20px 60px', fontSize: '24px', borderRadius: '50px', border: 'none', color: 'white', cursor: 'pointer', fontWeight: 'bold', background: sosAlertActive ? '#ff1744' : '#e91e63' }}>
            {sosAlertActive ? 'SOS ACTIVE' : 'SOS ALERT'}
        </button>
      </div>
    </div>
  );
};

export default Dashboard;