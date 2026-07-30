import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  TrendingUp, Globe, ChevronDown, Microscope, 
  Users, Folder, Compass, Lightbulb, Handshake, 
  Search, ArrowUpRight, User 
} from 'lucide-react';
import logo from '../assets/logo.png';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center',
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      zIndex: 1000,
      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
      background: scrolled ? 'rgba(0, 45, 91, 0.95)' : 'rgba(0, 45, 91, 1)', 
      backdropFilter: 'blur(12px)',
      boxShadow: scrolled ? '0 10px 30px rgba(0,0,0,0.3)' : '0 1px 0px rgba(255,255,255,0.05)',
      borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
      borderBottomLeftRadius: '1rem',
      borderBottomRightRadius: '1rem'
    }}>
      <header style={{ 
        width: '100%', 
        maxWidth: '1400px',
        overflow: 'hidden',
        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
      }}>
        {/* Top Row */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          padding: scrolled ? '0 2rem' : '0.75rem 2rem', 
          borderBottom: scrolled ? '0px solid transparent' : '1px solid var(--border)',
          fontSize: '0.8rem',
          color: 'var(--text-muted)',
          fontWeight: '500',
          transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
          opacity: scrolled ? 0 : 1,
          maxHeight: scrolled ? '0px' : '60px',
          overflow: 'hidden'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', letterSpacing: '0.5px', color: '#cbd5e1' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981', boxShadow: '0 0 0 4px rgba(16, 185, 129, 0.2)' }}></div>
              RESEARCH & INNOVATION ECOSYSTEM
            </div>
            <div style={{ 
              display: 'flex', alignItems: 'center', gap: '0.5rem', 
              background: 'rgba(253, 184, 19, 0.1)', 
              color: '#FDB813', 
              padding: '0.25rem 0.75rem', 
              borderRadius: '100px',
              fontWeight: '600'
            }}>
              <TrendingUp size={14} /> 142 ACTIVE PROJECTS
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', color: '#cbd5e1' }}>
              <span style={{ cursor: 'pointer', hover: 'color: #FDB813' }}>Research Integrity</span>
              <div style={{ width: '1px', height: '12px', background: 'rgba(255,255,255,0.2)' }}></div>
              <span style={{ cursor: 'pointer', hover: 'color: #FDB813' }}>Funding Opportunities</span>
              <div style={{ width: '1px', height: '12px', background: 'rgba(255,255,255,0.2)' }}></div>
              <span style={{ cursor: 'pointer', hover: 'color: #FDB813' }}>Events</span>
              <div style={{ width: '1px', height: '12px', background: 'rgba(255,255,255,0.2)' }}></div>
              <span style={{ cursor: 'pointer', hover: 'color: #FDB813' }}>Contact Us</span>
              <div style={{ width: '1px', height: '12px', background: 'rgba(255,255,255,0.2)' }}></div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                <Globe size={16} /> EN <ChevronDown size={14} />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          padding: scrolled ? '1rem 2rem' : '1.5rem 2rem',
          transition: 'all 0.3s ease'
        }}>
          {/* Logo */}
          <div 
            onClick={() => navigate('/')}
            style={{ display: 'flex', alignItems: 'center', gap: '1rem', borderRight: '1px solid rgba(255,255,255,0.1)', paddingRight: '2rem', cursor: 'pointer' }}
          >
            <img src={logo} alt="Panimalar Engineering College Logo" style={{ width: '60px', height: '60px', objectFit: 'contain', borderRadius: '50%', background: 'white', padding: '2px' }} />
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '1.4rem', fontWeight: '800', fontFamily: 'serif', color: '#FDB813', lineHeight: '1' }}>PANIMALAR</span>
              <span style={{ fontSize: '0.85rem', fontWeight: '600', color: '#ffffff', letterSpacing: '1px' }}>ENGINEERING COLLEGE</span>
              <span style={{ fontSize: '0.65rem', fontWeight: '700', color: '#FDB813', letterSpacing: '2px', marginTop: '0.25rem' }}>RESEARCH & INNOVATION</span>
            </div>
          </div>

          {/* Navigation */}
          <nav style={{ display: 'flex', gap: '2rem' }}>
            {[
              { icon: Microscope, label: 'RESEARCH', active: false },
              { icon: Users, label: 'RESEARCHERS', active: false },
              { icon: Folder, label: 'PROJECTS', active: false },
              { icon: Compass, label: 'DISCOVER', active: true },
              { icon: Lightbulb, label: 'INNOVATION', active: false },
              { icon: Handshake, label: 'COMMUNITY', active: false },
            ].map((item, idx) => (
              <div key={idx} style={{ 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center', 
                gap: '0.5rem',
                cursor: 'pointer',
                position: 'relative'
              }}>
                {item.active && <div style={{ position: 'absolute', top: '-1.5rem', width: '20px', height: '2px', background: '#FDB813' }}></div>}
                <item.icon size={24} color={item.active ? '#FDB813' : '#cbd5e1'} />
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: '700', color: item.active ? '#FDB813' : '#ffffff' }}>{item.label}</span>
                  <ChevronDown size={12} color={item.active ? '#FDB813' : '#cbd5e1'} />
                </div>
              </div>
            ))}
          </nav>

          {/* Right Actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              border: '1px solid rgba(255,255,255,0.2)', 
              borderRadius: '2rem',
              padding: '0.5rem 1rem',
              gap: '0.75rem',
              width: '200px'
            }}>
              <Search size={18} color="#cbd5e1" />
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '0.8rem', color: '#cbd5e1' }}>Search</span>
                <span style={{ fontSize: '0.8rem', color: '#cbd5e1' }}>research...</span>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.1)', padding: '0.25rem 0.5rem', borderRadius: '4px', fontSize: '0.7rem', color: '#ffffff', fontWeight: '600' }}>
                Ctrl + K
              </div>
            </div>

            <button 
              onClick={() => navigate('/portals')}
              style={{ 
              background: '#FDB813', 
              color: '#002D5B', 
              border: 'none',
              borderRadius: '0.5rem',
              padding: '0.75rem 1.25rem',
              fontSize: '0.85rem',
              fontWeight: '700',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              cursor: 'pointer'
            }}>
              Research Portal <ArrowUpRight size={16} />
            </button>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem', cursor: 'pointer', marginLeft: '0.5rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#cbd5e1' }}>
                <User size={20} />
              </div>
              <ChevronDown size={14} color="#cbd5e1" />
            </div>
          </div>
        </div>
      </header>
    </div>
  );
};

export default Header;
