import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, ShieldCheck, Lock } from "lucide-react"; // 'User' capitalized

const Login = () => {
  const [phone, setPhone] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // 10 digits mattum check panna mathiri chinna update
    if(phone.length >= 10) {
      localStorage.setItem('userPhone', phone);
      navigate('/dashboard');
    } else {
      alert("Please enter a valid 10-digit number");
    }
  };

  return (
    <div style={{ 
      backgroundColor: '#0b0e27', minHeight: '100vh', display: 'flex', 
      alignItems: 'center', justifyContent: 'center', padding: '20px', fontFamily: 'system-ui' 
    }}>
      <div style={{ 
        width: '100%', maxWidth: '400px', backgroundColor: '#13123a', 
        padding: '40px', borderRadius: '24px', border: '1px solid rgba(233,30,99,0.2)',
        boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
      }}>
        
        {/* Logo Section */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '30px' }}>
          <div style={{ 
            width: '80px', height: '80px', background: 'linear-gradient(135deg, #ff4081 0%, #e91e63 100%)', 
            borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center',
            marginBottom: '15px', boxShadow: '0 8px 20px rgba(233,30,99,0.3)'
          }}>
            <svg viewBox="0 0 24 24" width="45" height="45" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="rgba(255,255,255,0.1)"/>
              <circle cx="12" cy="9" r="3" />
              <path d="M12 14c-2.5 0-4.5 1.5-4.9 3.5" />
              <path d="M12 14c2.5 0 4.5 1.5 4.9 3.5" />
            </svg>
          </div>
          <h1 style={{ color: 'white', margin: '0', fontSize: '28px', fontWeight: '800' }}>SafeHer</h1>
          <p style={{ color: '#9aa0c4', fontSize: '14px', marginTop: '5px' }}>For a Safer Tomorrow</p>
        </div>

        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ position: 'relative' }}>
            <User style={{ position: 'absolute', left: '15px', top: '12px', color: '#9aa0c4' }} size={20} />
            <input 
              type="text" 
              placeholder="Enter Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              style={{ 
                width: '100%', padding: '12px 12px 12px 45px', borderRadius: '12px', 
                backgroundColor: '#0b0e27', border: '1px solid rgba(154,160,196,0.2)', 
                color: 'white', boxIsizing: 'border-box'
              }}
            />
          </div>
          
          <button type="submit" style={{ 
            width: '100%', padding: '14px', borderRadius: '12px', border: 'none',
            background: '#e91e63', color: 'white', fontWeight: '700', fontSize: '16px', cursor: 'pointer'
          }}>
            Login / Secure Access
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;