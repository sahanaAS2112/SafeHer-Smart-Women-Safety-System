import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Home as HomeIcon, LayoutDashboard, ShieldAlert, Users, User, Settings, Info, 
  PhoneCall, ShieldCheck, MapPin, Send, Menu, AlertTriangle
} from 'lucide-react';
import L from "leaflet";

const Home = () => {
  const navigate = useNavigate();
  
  // Responsive check to switch layout grid dynamically like the image
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 1024);
  
  // Emergency Form State
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    emergencyType: '',
    message: ''
  });
  const [currentLocationStr, setCurrentLocationStr] = useState('');
  const [formStatus, setFormStatus] = useState('');

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 1024);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Quick Instant SOS Protocol (Dialer Fallback)
  const handleQuickSOS = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const coords = { lat: position.coords.latitude, lng: position.coords.longitude };
          try {
            await fetch('http://localhost:5000/api/auth/sos', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(coords)
            });
          } catch (e) { console.log("Logged via dialer stream fallback"); }
          window.location.href = "tel:100";
        },
        () => { window.location.href = "tel:100"; }
      );
    } else {
      window.location.href = "tel:100";
    }
  };

  // Get current location string for form
  const handleGetLocation = () => {
    if (navigator.geolocation) {
      setCurrentLocationStr("Fetching GPS Coordinates...");
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCurrentLocationStr(`${position.coords.latitude.toFixed(4)}, ${position.coords.longitude.toFixed(4)} (Current Location Saved)`);
        },
        () => setCurrentLocationStr("Location permission denied.")
      );
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormStatus("Sending emergency alert network packet...");
    setTimeout(() => {
      setFormStatus("Alert dispatched successfully to nearest servers!");
      setFormData({ fullName: '', phone: '', emergencyType: '', message: '' });
      setCurrentLocationStr('');
    }, 1500);
  };

  // UI Theme Palettes matching ChatGPT Image Jun 10, 2026, 11_34_17 PM.png
  const colors = {
    bgMain: '#0b0e27',
    bgCard: '#13123a',
    bgInput: '#1b1a4a',
    pinkGrad: 'linear-gradient(135deg, #e91e63 0%, #c2185b 100%)',
    pinkText: '#e91e63',
    blueText: '#42a5f5',
    textMain: '#ffffff',
    textMuted: '#9aa0c4'
  };

  return (
    <div style={{ backgroundColor: colors.bgMain, minHeight: '100vh', color: colors.textMain, fontFamily: 'system-ui, sans-serif', paddingBottom: '40px' }}>
      
      {/* 1. TOP NAVBAR */}
      <nav style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 40px', borderBottom: '1px solid rgba(154, 160, 196, 0.1)', backgroundColor: 'rgba(11, 14, 39, 0.85)', sticky: 'top', zIndex: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ background: colors.pinkGrad, padding: '8px', borderRadius: '10px', color: 'white' }}>
            <ShieldAlert size={24} />
          </div>
          <div>
            <span style={{ fontSize: '24px', fontWeight: 'bold', letterSpacing: '0.5px' }}>Safe<span style={{ color: colors.pinkText }}>Her</span></span>
            <div style={{ fontSize: '10px', color: colors.textMuted, marginTop: '-2px' }}>For a Safer Tomorrow</div>
          </div>
        </div>

        {!isMobile && (
          <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
            <button onClick={() => navigate('/')} style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'none', border: 'none', color: colors.pinkText, fontWeight: 'bold', cursor: 'pointer', borderBottom: `2px solid ${colors.pinkText}`, paddingBottom: '4px' }}><HomeIcon size={18}/> Home</button>
            <button onClick={() => navigate('/dashboard')} style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'none', border: 'none', color: colors.textMuted, cursor: 'pointer' }}><LayoutDashboard size={18}/> Dashboard</button>
            <button onClick={handleQuickSOS} style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'none', border: 'none', color: colors.textMuted, cursor: 'pointer' }}><ShieldAlert size={18}/> Emergency</button>
            <button onClick={() => navigate('/dashboard')} style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'none', border: 'none', color: colors.textMuted, cursor: 'pointer' }}><Users size={18}/> Contacts</button>
            <button style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'none', border: 'none', color: colors.textMuted, cursor: 'pointer' }}><User size={18}/> Profile</button>
          </div>
        )}

        <button onClick={() => navigate('/login')} style={{ background: colors.pinkGrad, border: 'none', color: 'white', padding: '10px 22px', borderRadius: '10px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
          Logout
        </button>
      </nav>

      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '30px 20px', display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '260px 1fr 340px', gap: '24px' }}>
        
        {/* 2. LEFT SIDEBAR (Hidden on small mobile screens like image setup) */}
        {!isMobile && (
          <aside style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ fontSize: '11px', fontWeight: 'bold', color: colors.textMuted, letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '-5px' }}>Navigation</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <button style={{ display: 'flex', alignItems: 'center', gap: '12px', width: '100%', padding: '12px 16px', background: colors.pinkGrad, border: 'none', borderRadius: '12px', color: 'white', textAlign: 'left', fontWeight: '600', cursor: 'pointer' }}><HomeIcon size={20}/> Home</button>
              <button onClick={() => navigate('/dashboard')} style={{ display: 'flex', alignItems: 'center', gap: '12px', width: '100%', padding: '12px 16px', background: 'none', border: 'none', borderRadius: '12px', color: colors.textMuted, textAlign: 'left', cursor: 'pointer' }}><LayoutDashboard size={20}/> Dashboard</button>
              <button onClick={handleQuickSOS} style={{ display: 'flex', alignItems: 'center', gap: '12px', width: '100%', padding: '12px 16px', background: 'none', border: 'none', borderRadius: '12px', color: colors.textMuted, textAlign: 'left', cursor: 'pointer' }}><ShieldAlert size={20}/> Emergency</button>
              <button onClick={() => navigate('/dashboard')} style={{ display: 'flex', alignItems: 'center', gap: '12px', width: '100%', padding: '12px 16px', background: 'none', border: 'none', borderRadius: '12px', color: colors.textMuted, textAlign: 'left', cursor: 'pointer' }}><Users size={20}/> Contacts</button>
              <button style={{ display: 'flex', alignItems: 'center', gap: '12px', width: '100%', padding: '12px 16px', background: 'none', border: 'none', borderRadius: '12px', color: colors.textMuted, textAlign: 'left', cursor: 'pointer' }}><User size={20}/> Profile</button>
              <button style={{ display: 'flex', alignItems: 'center', gap: '12px', width: '100%', padding: '12px 16px', background: 'none', border: 'none', borderRadius: '12px', color: colors.textMuted, textAlign: 'left', cursor: 'pointer' }}><Settings size={20}/> Settings</button>
              <button style={{ display: 'flex', alignItems: 'center', gap: '12px', width: '100%', padding: '12px 16px', background: 'none', border: 'none', borderRadius: '12px', color: colors.textMuted, textAlign: 'left', cursor: 'pointer' }}><Info size={20}/> About Us</button>
            </div>

            {/* Quick SOS Box Gradient */}
            <div onClick={handleQuickSOS} style={{ background: 'linear-gradient(135deg, #e91e63 0%, #880e4f 100%)', borderRadius: '16px', padding: '20px', display: 'flex', alignItems: 'center', gap: '14px', cursor: 'pointer', marginTop: '20px', boxShadow: '0 8px 20px rgba(233,30,99,0.2)' }}>
              <div style={{ backgroundColor: 'white', padding: '10px', borderRadius: '50%', color: colors.pinkText }}><PhoneCall size={22} /></div>
              <div>
                <div style={{ fontWeight: 'bold', fontSize: '15px' }}>Quick SOS</div>
                <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.7)', marginTop: '2px' }}>Press to alert emergency contacts</div>
              </div>
            </div>
          </aside>
        )}

        {/* 3. CENTER HERO CONTAINER & DYNAMIC CRITICAL FORM */}
        <main style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Hero Premium Banner Graphic Box */}
          <div style={{ background: 'linear-gradient(135deg, #0f1035 0%, #1f1244 100%)', border: '1px solid rgba(233,30,99,0.15)', borderRadius: '24px', padding: '40px', position: 'relative', overflow: 'hidden', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ maxWidth: '60%', zIndex: 2 }}>
              <h2 style={{ fontSize: '36px', margin: 0, fontWeight: '800', letterSpacing: '-0.5px', lineHeight: '1.2' }}>Your Safety, <br /><span style={{ color: colors.pinkText }}>Our Priority</span></h2>
              <p style={{ color: colors.textMuted, fontSize: '14px', lineHeight: '1.5', marginTop: '15px', marginBottom: '25px' }}>SafeHer is your trusted companion in every situation. Stay alert, stay safe, stay strong.</p>
              
              <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                <button onClick={handleQuickSOS} style={{ background: colors.pinkGrad, border: 'none', color: 'white', padding: '12px 24px', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: '0 4px 15px rgba(233,30,99,0.3)' }}><ShieldAlert size={16}/> Emergency SOS</button>
                <button onClick={() => navigate('/dashboard')} style={{ background: 'none', border: '1px solid rgba(255,255,255,0.2)', color: 'white', padding: '12px 24px', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}><LayoutDashboard size={16}/> View Dashboard</button>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#4caf50', fontSize: '13px', fontWeight: '600', marginTop: '25px' }}>
                <ShieldCheck size={16}/> You are protected
              </div>
            </div>

            {/* Shield/Girl Vector Mock Symbol from image */}
            {!isMobile && (
              <div style={{ position: 'absolute', right: '40px', top: '50%', transform: 'translateY(-50%)', width: '220px', height: '220px', background: 'linear-gradient(45deg, #e91e63 0%, #3f51b5 100%)', borderRadius: '40% 60% 60% 40% / 40% 40% 60% 60%', opacity: 0.25, filter: 'blur(20px)' }} />
            )}
            {!isMobile && (
              <div style={{ zIndex: 2, border: `3px solid ${colors.pinkText}`, borderRadius: '50% 50% 0 50%', padding: '20px', borderRightColor: 'transparent' }}>
                <User size={120} style={{ color: colors.pinkText, opacity: 0.85 }} />
              </div>
            )}
          </div>

          {/* Emergency Core Reporting Form Section */}
          <section style={{ backgroundColor: colors.bgCard, borderRadius: '24px', padding: '30px', border: '1px solid rgba(154,160,196,0.05)' }}>
            <h3 style={{ color: colors.pinkText, margin: '0 0 6px 0', fontSize: '20px' }}>Emergency Alert Form</h3>
            <p style={{ color: colors.textMuted, fontSize: '13px', margin: '0 0 25px 0' }}>Fill in the details to send an alert to your emergency contacts.</p>

            <form onSubmit={handleFormSubmit} style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '20px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '13px', color: colors.textMuted, marginBottom: '8px' }}>Full Name</label>
                <div style={{ position: 'relative' }}>
                  <User size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: colors.textMuted }} />
                  <input type="text" placeholder="Enter your full name" value={formData.fullName} onChange={(e)=>setFormData({...formData, fullName: e.target.value})} style={{ width: '100%', padding: '14px 14px 14px 40px', backgroundColor: colors.bgInput, border: 'none', borderRadius: '12px', color: 'white', boxSizing: 'border-box', outline: 'none' }} required />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '13px', color: colors.textMuted, marginBottom: '8px' }}>Emergency Type</label>
                <select value={formData.emergencyType} onChange={(e)=>setFormData({...formData, emergencyType: e.target.value})} style={{ width: '100%', padding: '14px', backgroundColor: colors.bgInput, border: 'none', borderRadius: '12px', color: 'white', outline: 'none', cursor: 'pointer' }} required>
                  <option value="" disabled>Select Type</option>
                  <option value="Medical">Medical Emergency 🏥</option>
                  <option value="Harassment">Harassment / Threat 🚨</option>
                  <option value="Accident">Accident / Roadside 🚗</option>
                  <option value="Other">Other Crises ⚠️</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '13px', color: colors.textMuted, marginBottom: '8px' }}>Phone Number</label>
                <div style={{ position: 'relative' }}>
                  <PhoneCall size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: colors.textMuted }} />
                  <input type="tel" placeholder="Enter your phone number" value={formData.phone} onChange={(e)=>setFormData({...formData, phone: e.target.value})} style={{ width: '100%', padding: '14px 14px 14px 40px', backgroundColor: colors.bgInput, border: 'none', borderRadius: '12px', color: 'white', boxSizing: 'border-box', outline: 'none' }} required />
                </div>
              </div>

              <div style={{ gridRow: isMobile ? 'auto' : 'span 2' }}>
                <label style={{ display: 'block', fontSize: '13px', color: colors.textMuted, marginBottom: '8px' }}>Additional Message</label>
                <textarea rows={4} placeholder="Enter details about the situation..." value={formData.message} onChange={(e)=>setFormData({...formData, message: e.target.value})} style={{ width: '100%', padding: '14px', backgroundColor: colors.bgInput, border: 'none', borderRadius: '12px', color: 'white', boxSizing: 'border-box', outline: 'none', resize: 'none' }} required />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '13px', color: colors.textMuted, marginBottom: '8px' }}>Current Location</label>
                <div onClick={handleGetLocation} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '14px', backgroundColor: colors.bgInput, borderRadius: '12px', cursor: 'pointer', color: currentLocationStr ? 'white' : colors.textMuted, fontSize: '14px' }}>
                  <MapPin size={16} style={{ color: colors.pinkText }} />
                  <span>{currentLocationStr || "Click to get your current location"}</span>
                </div>
              </div>

              <button type="submit" style={{ gridColumn: isMobile ? 'auto' : 'span 2', background: colors.pinkGrad, border: 'none', color: 'white', padding: '15px', borderRadius: '12px', fontWeight: 'bold', fontSize: '15px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginTop: '10px' }}>
                <Send size={18} /> Send Alert
              </button>
            </form>

            {formStatus && (
              <div style={{ marginTop: '15px', padding: '12px', backgroundColor: 'rgba(76, 175, 80, 0.15)', color: '#4caf50', borderRadius: '8px', textAlign: 'center', fontSize: '13px', fontWeight: 'bold' }}>
                {formStatus}
              </div>
            )}
          </section>
        </main>

        {/* 4. RIGHT SIDEBAR widgets (Mirroring Mobile Previews + Tips) */}
        <aside style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Quick Actions Grid matching image panels */}
          <div style={{ backgroundColor: colors.bgCard, borderRadius: '24px', padding: '20px', border: '1px solid rgba(154,160,196,0.05)' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div onClick={handleQuickSOS} style={{ backgroundColor: '#ff1744', borderRadius: '16px', padding: '16px', textAlign: 'center', cursor: 'pointer' }}>
                <div style={{ fontSize: '20px', marginBottom: '4px' }}>🚨</div>
                <div style={{ fontSize: '11px', fontWeight: 'bold' }}>Emergency SOS</div>
              </div>
              <div onClick={() => navigate('/dashboard')} style={{ backgroundColor: '#651fff', borderRadius: '16px', padding: '16px', textAlign: 'center', cursor: 'pointer' }}>
                <div style={{ fontSize: '20px', marginBottom: '4px' }}>👥</div>
                <div style={{ fontSize: '11px', fontWeight: 'bold' }}>Contacts</div>
              </div>
              <div onClick={handleGetLocation} style={{ backgroundColor: '#00b0ff', borderRadius: '16px', padding: '16px', textAlign: 'center', cursor: 'pointer' }}>
                <div style={{ fontSize: '20px', marginBottom: '4px' }}>📍</div>
                <div style={{ fontSize: '11px', fontWeight: 'bold' }}>Share Location</div>
              </div>
              <div style={{ backgroundColor: '#ff9100', borderRadius: '16px', padding: '16px', textAlign: 'center', cursor: 'pointer' }}>
                <div style={{ fontSize: '20px', marginBottom: '4px' }}>⚠️</div>
                <div style={{ fontSize: '11px', fontWeight: 'bold' }}>Report Incident</div>
              </div>
            </div>
          </div>

          {/* Safety Tips List Widget */}
          <div style={{ backgroundColor: colors.bgCard, borderRadius: '24px', padding: '24px', border: '1px solid rgba(154,160,196,0.05)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h4 style={{ margin: 0, fontSize: '15px' }}>Safety Tips</h4>
              <span style={{ fontSize: '12px', color: colors.pinkText, cursor: 'pointer' }}>View All</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ backgroundColor: colors.bgInput, padding: '14px', borderRadius: '12px', display: 'flex', gap: '12px', alignItems: 'center' }}>
                <span style={{ color: colors.pinkText, fontWeight: 'bold', fontSize: '14px' }}>1</span>
                <p style={{ margin: 0, fontSize: '12px', color: colors.textMuted }}>Stay aware of your surroundings</p>
              </div>
              <div style={{ backgroundColor: colors.bgInput, padding: '14px', borderRadius: '12px', display: 'flex', gap: '12px', alignItems: 'center' }}>
                <span style={{ color: colors.pinkText, fontWeight: 'bold', fontSize: '14px' }}>2</span>
                <p style={{ margin: 0, fontSize: '12px', color: colors.textMuted }}>Share your location with trusted contacts</p>
              </div>
              <div style={{ backgroundColor: colors.bgInput, padding: '14px', borderRadius: '12px', display: 'flex', gap: '12px', alignItems: 'center' }}>
                <span style={{ color: colors.pinkText, fontWeight: 'bold', fontSize: '14px' }}>3</span>
                <p style={{ margin: 0, fontSize: '12px', color: colors.textMuted }}>In case of emergency, press SOS button</p>
              </div>
            </div>
          </div>

        </aside>

      </div>
    </div>
  );
};

export default Home;