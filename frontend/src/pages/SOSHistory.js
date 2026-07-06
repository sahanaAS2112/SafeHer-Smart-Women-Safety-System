import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  AlertOctagon,
  Clock,
  MapPin,
  ShieldCheck,
  Phone,
  CheckCircle
} from 'lucide-react';

const SOSHistory = () => {
  const navigate = useNavigate();
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const activeLogs = localStorage.getItem('safeher_emergency_history');

    if (activeLogs) {
      setLogs(JSON.parse(activeLogs));
    } else {
      setLogs([]);
    }
  }, []);

  const clearHistory = () => {
    if (
      window.confirm(
        'Do you want to permanently wipe out the secure alert track logs?'
      )
    ) {
      localStorage.removeItem('safeher_emergency_history');
      setLogs([]);
    }
  };

  const markResolved = (id) => {
    const updatedLogs = logs.map((log) =>
      log.id === id
        ? { ...log, status: 'RESOLVED' }
        : log
    );

    setLogs(updatedLogs);

    localStorage.setItem(
      'safeher_emergency_history',
      JSON.stringify(updatedLogs)
    );
  };

  return (
    <div
      style={{
        backgroundColor: '#0b0e27',
        minHeight: '100vh',
        color: 'white',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        padding: '24px 16px',
        boxSizing: 'border-box'
      }}
    >
      <div
        style={{
          maxWidth: '500px',
          margin: '0 auto 24px auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px'
          }}
        >
          <button
            onClick={() => navigate('/dashboard')}
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '12px',
              padding: '10px',
              color: 'white',
              cursor: 'pointer'
            }}
          >
            <ArrowLeft size={18} />
          </button>

          <h3
            style={{
              margin: 0,
              fontSize: '18px',
              fontWeight: '800'
            }}
          >
            Emergency Broadcast Logs
          </h3>
        </div>

        {logs.length > 0 && (
          <button
            onClick={clearHistory}
            style={{
              background: 'none',
              border: 'none',
              color: '#ff1744',
              fontSize: '12px',
              fontWeight: '700',
              cursor: 'pointer'
            }}
          >
            Clear All
          </button>
        )}
      </div>

      <div
        style={{
          maxWidth: '500px',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '14px'
        }}
      >
        {logs.length === 0 ? (
          <div
            style={{
              textAlign: 'center',
              padding: '40px 20px',
              backgroundColor: '#13123a',
              borderRadius: '20px'
            }}
          >
            <ShieldCheck
              size={40}
              color="#4caf50"
              style={{ marginBottom: '12px' }}
            />

            <h4>Your Logs are Clean</h4>

            <p style={{ color: '#9aa0c4' }}>
              No emergency alerts recorded.
            </p>
          </div>
        ) : (
          logs.map((log) => (
            <div
              key={log.id}
              style={{
                backgroundColor: '#13123a',
                borderRadius: '16px',
                padding: '16px'
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '12px'
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    gap: '8px',
                    alignItems: 'center'
                  }}
                >
                  <AlertOctagon
                    size={18}
                    color="#ff1744"
                  />

                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: '800'
                    }}
                  >
                    SOS ALERT
                  </span>
                </div>

                <span
                  style={{
                    background:
                      log.status === 'RESOLVED'
                        ? '#1b5e20'
                        : '#7f0000',
                    padding: '5px 12px',
                    borderRadius: '20px',
                    fontSize: '11px',
                    fontWeight: '700'
                  }}
                >
                  {log.status}
                </span>
              </div>

              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px'
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    gap: '8px',
                    alignItems: 'center'
                  }}
                >
                  <Clock size={14} />
                  <span>{log.time}</span>
                </div>

                <div
                  style={{
                    display: 'flex',
                    gap: '8px',
                    alignItems: 'center'
                  }}
                >
                  <Phone size={14} color="#00e5ff" />
                  <span>
                    {log.phone || 'Not Available'}
                  </span>
                </div>

                <div
                  style={{
                    display: 'flex',
                    gap: '8px',
                    alignItems: 'center'
                  }}
                >
                  <MapPin size={14} color="#00e5ff" />

                  <span
                    style={{
                      fontFamily: 'monospace'
                    }}
                  >
                    {log.loc}
                  </span>
                </div>

                {log.lat && log.lng && (
                  <a
                    href={`https://www.google.com/maps?q=${log.lat},${log.lng}`}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      color: '#00e5ff',
                      fontSize: '12px'
                    }}
                  >
                    View Location on Map
                  </a>
                )}

                {log.status !== 'RESOLVED' && (
                  <button
                    onClick={() =>
                      markResolved(log.id)
                    }
                    style={{
                      marginTop: '10px',
                      background:
                        'linear-gradient(90deg,#00c853,#64dd17)',
                      border: 'none',
                      color: '#fff',
                      padding: '10px',
                      borderRadius: '10px',
                      cursor: 'pointer',
                      fontWeight: '700'
                    }}
                  >
                    <CheckCircle
                      size={15}
                      style={{
                        marginRight: '5px'
                      }}
                    />
                    Mark as Resolved
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default SOSHistory;