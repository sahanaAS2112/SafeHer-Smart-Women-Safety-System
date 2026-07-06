import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const EmergencyHistory = () => {
    const navigate = useNavigate();
    const [history, setHistory] = useState([]);

    useEffect(() => {
        const savedHistory = JSON.parse(localStorage.getItem('sos_history') || '[]');
        setHistory(savedHistory);
    }, []);

    return (
        <div style={{ backgroundColor: '#0b0e27', minHeight: '100vh', color: 'white', padding: '24px' }}>
            <div style={{ maxWidth: '500px', margin: '0 auto' }}>
                <button onClick={() => navigate('/dashboard')} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', marginBottom: '20px', display: 'flex', alignItems: 'center' }}>
                    <ArrowLeft size={20} /> Back to Dashboard
                </button>
                
                <h2 style={{ color: '#ff4081' }}>SOS History</h2>
                
                {history.length === 0 ? (
                    <p style={{ color: '#aaa' }}>No SOS records found.</p>
                ) : (
                    history.map((item, index) => (
                        <div key={index} style={{ backgroundColor: '#13123a', borderRadius: '12px', padding: '15px', marginBottom: '10px', border: '1px solid #333' }}>
                            <p style={{ margin: '0 0 5px 0', fontSize: '14px' }}><strong>Time:</strong> {item.time}</p>
                            <p style={{ margin: '0 0 5px 0', fontSize: '14px' }}><strong>Location:</strong> {item.lat.toFixed(4)}, {item.lng.toFixed(4)}</p>
                            <p style={{ margin: 0, fontSize: '14px', color: '#ff4081' }}><strong>Status:</strong> {item.status}</p>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default EmergencyHistory;