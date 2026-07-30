import React from 'react';
import { Users, UsersRound, Building2, LogIn } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const Portals = () => {
  const navigate = useNavigate();
  
  const portals = [
    {
      title: 'SCHOLAR',
      icon: Users,
      color: '#dc2626', // Red
      gradient: 'linear-gradient(135deg, #ef4444 0%, #b91c1c 100%)',
      path: '#'
    },
    {
      title: 'SUPERVISOR',
      icon: UsersRound,
      color: '#16a34a', // Green
      gradient: 'linear-gradient(135deg, #22c55e 0%, #15803d 100%)',
      path: '/supervisor-login'
    },
    {
      title: 'INSTITUTE / HOD',
      icon: Building2,
      color: '#0d9488', // Teal
      gradient: 'linear-gradient(135deg, #14b8a6 0%, #0f766e 100%)',
      path: '#'
    }
  ];

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: '#f8fafc',
      paddingTop: '120px', // Account for fixed header
      paddingBottom: '4rem'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem' }}>
        
        {/* Header */}
        <div style={{ marginBottom: '3rem', borderBottom: '2px solid #e2e8f0', paddingBottom: '1rem' }}>
          <h1 style={{ 
            fontSize: '2.5rem', 
            fontWeight: '300', 
            color: '#334155',
            fontFamily: 'serif',
            letterSpacing: '2px'
          }}>
            PORTALS
          </h1>
        </div>

        {/* Cards Grid */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
          gap: '2.5rem',
          marginTop: '3rem'
        }}>
          {portals.map((portal, idx) => (
            <motion.div 
              key={idx}
              onClick={() => {
                if(portal.path !== '#') {
                  navigate(portal.path);
                }
              }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.15, duration: 0.5 }}
              style={{
                background: 'white',
                borderRadius: '12px',
                overflow: 'hidden',
                boxShadow: '0 10px 25px rgba(0,0,0,0.05)',
                display: 'flex',
                flexDirection: 'column',
                cursor: 'pointer',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease'
              }}
              whileHover={{
                transform: 'translateY(-8px)',
                boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
              }}
            >
              {/* Top Color Bar Header */}
              <div style={{ 
                background: portal.color, 
                padding: '1rem',
                textAlign: 'center',
                color: 'white',
                fontWeight: '700',
                fontSize: '1.1rem',
                letterSpacing: '1px'
              }}>
                {portal.title}
              </div>

              {/* Icon / Avatar Area */}
              <div style={{ 
                padding: '4rem 2rem', 
                display: 'flex', 
                justifyContent: 'center', 
                alignItems: 'center',
                background: '#ffffff'
              }}>
                <div style={{
                  width: '120px',
                  height: '120px',
                  borderRadius: '50%',
                  background: portal.color,
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  color: 'white',
                  boxShadow: `0 10px 20px ${portal.color}40`,
                  position: 'relative',
                  overflow: 'hidden'
                }}>
                  {/* Subtle inner gradient/shine */}
                  <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(135deg, rgba(255,255,255,0.3) 0%, transparent 100%)' }}></div>
                  <portal.icon size={50} style={{ position: 'relative', zIndex: 1 }} />
                </div>
              </div>

              {/* Bottom Login Action */}
              <div style={{ 
                background: '#f1f5f9', 
                padding: '1.25rem',
                textAlign: 'center',
                borderTop: '1px solid #e2e8f0',
                marginTop: 'auto'
              }}>
                <span style={{ 
                  color: '#002D5B', 
                  fontWeight: '700', 
                  fontSize: '0.9rem',
                  letterSpacing: '0.5px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem'
                }}>
                  CLICK HERE TO LOGIN <LogIn size={16} />
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Portals;
