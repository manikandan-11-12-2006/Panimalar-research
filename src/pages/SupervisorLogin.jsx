import React from 'react';
import { 
  FileText, BookOpen, Clock, Download, 
  GraduationCap, UserCircle, User, KeyRound, 
  Mail, ArrowRight, ChevronRight 
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const SupervisorLogin = () => {
  const navigate = useNavigate();

  const formsList = [
    { name: 'Claim Form', icon: FileText, color: '#10b981' },
    { name: 'Synopsis/Thesis Status', icon: BookOpen, color: '#3b82f6' },
    { name: 'Minutes Confirmation', icon: Clock, color: '#f59e0b' },
    { name: 'Download Claim', icon: Download, color: '#ef4444' },
    { name: 'Proceedings of Viva-Voce', icon: GraduationCap, color: '#8b5cf6' },
    { name: 'Profile', icon: UserCircle, color: '#0ea5e9' },
  ];

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
      paddingTop: '120px', 
      paddingBottom: '4rem'
    }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 2rem' }}>
        
        {/* Breadcrumb */}
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: '0.5rem', 
          color: '#64748b', 
          fontSize: '0.85rem',
          fontWeight: '600',
          marginBottom: '2rem',
          letterSpacing: '0.5px'
        }}>
          <span style={{ cursor: 'pointer', hover: 'color: #002D5B' }} onClick={() => navigate('/portals')}>PORTALS</span>
          <ChevronRight size={14} />
          <span style={{ color: '#FDB813' }}>SUPERVISOR LOGIN</span>
        </div>

        {/* Main Content Layout */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '1fr 1fr', 
          gap: '4rem',
          alignItems: 'start'
        }}>
          
          {/* Left Column: Forms & Links */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            style={{ 
              background: 'white',
              borderRadius: '24px',
              padding: '3rem',
              boxShadow: '0 20px 40px rgba(0,0,0,0.04)',
              border: '1px solid rgba(255,255,255,0.5)'
            }}
          >
            <h2 style={{ 
              color: '#002D5B', 
              fontSize: '1.5rem', 
              fontWeight: '800',
              marginBottom: '2rem',
              borderBottom: '2px solid #f1f5f9',
              paddingBottom: '1rem'
            }}>
              List of Online Forms for Supervisor
            </h2>

            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(2, 1fr)', 
              gap: '1.5rem',
              marginBottom: '3rem'
            }}>
              {formsList.map((form, idx) => (
                <div key={idx} style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '1rem',
                  padding: '1rem',
                  borderRadius: '12px',
                  background: '#f8fafc',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  border: '1px solid transparent',
                }}
                className="form-item-card"
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'white';
                  e.currentTarget.style.borderColor = '#e2e8f0';
                  e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(0,0,0,0.05)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#f8fafc';
                  e.currentTarget.style.borderColor = 'transparent';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.transform = 'none';
                }}
                >
                  <div style={{ 
                    width: '40px', 
                    height: '40px', 
                    borderRadius: '10px', 
                    background: `${form.color}15`, 
                    color: form.color,
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center' 
                  }}>
                    <form.icon size={20} />
                  </div>
                  <span style={{ fontSize: '0.9rem', fontWeight: '600', color: '#475569' }}>{form.name}</span>
                </div>
              ))}
            </div>

            {/* Scholars Login Section */}
            <div style={{ 
              background: 'linear-gradient(135deg, #fff1f2 0%, #ffe4e6 100%)',
              borderRadius: '16px',
              padding: '1.5rem',
              border: '1px solid #fecdd3',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ 
                  width: '50px', height: '50px', borderRadius: '50%', background: 'white', 
                  display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#e11d48',
                  boxShadow: '0 4px 10px rgba(225, 29, 72, 0.1)'
                }}>
                  <User size={24} />
                </div>
                <div>
                  <h4 style={{ color: '#be123c', fontWeight: '800', margin: 0, fontSize: '1rem' }}>Scholars Login</h4>
                  <span style={{ color: '#f43f5e', fontSize: '0.85rem', fontWeight: '500' }}>Access scholar dashboard</span>
                </div>
              </div>
              <button style={{ 
                background: 'white', color: '#e11d48', border: '1px solid #fda4af', 
                padding: '0.5rem 1rem', borderRadius: '8px', fontWeight: '700', fontSize: '0.85rem',
                cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem',
                boxShadow: '0 2px 4px rgba(225, 29, 72, 0.05)'
              }}>
                Login <ArrowRight size={14} />
              </button>
            </div>
            
          </motion.div>

          {/* Right Column: Login Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div style={{ 
              background: '#002D5B',
              borderRadius: '24px',
              padding: '3.5rem 3rem',
              color: 'white',
              boxShadow: '0 25px 50px rgba(0, 45, 91, 0.2)',
              position: 'relative',
              overflow: 'hidden'
            }}>
              {/* Background abstract shape */}
              <div style={{ position: 'absolute', top: '-10%', right: '-10%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(253,184,19,0.1) 0%, transparent 70%)' }}></div>
              <div style={{ position: 'absolute', bottom: '-20%', left: '-10%', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(59,130,246,0.15) 0%, transparent 70%)' }}></div>

              <div style={{ position: 'relative', zIndex: 1 }}>
                <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
                  <div style={{ 
                    width: '70px', height: '70px', background: 'rgba(255,255,255,0.1)', 
                    borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    margin: '0 auto 1.5rem', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.2)'
                  }}>
                    <KeyRound size={32} color="#FDB813" />
                  </div>
                  <h2 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '0.5rem', letterSpacing: '0.5px' }}>Supervisor Login</h2>
                  <p style={{ color: '#cbd5e1', fontSize: '0.9rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                    <span style={{ color: '#FDB813' }}>*</span> If you are a registered user, use the same credentials.
                  </p>
                </div>

                <form onSubmit={(e) => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.85rem', fontWeight: '600', color: '#cbd5e1', marginLeft: '0.25rem' }}>Registered Email</label>
                    <div style={{ position: 'relative' }}>
                      <Mail size={20} color="#94a3b8" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
                      <input 
                        type="email" 
                        placeholder="Enter your email address"
                        style={{ 
                          width: '100%', padding: '1rem 1rem 1rem 3rem', borderRadius: '12px',
                          border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(0,0,0,0.2)',
                          color: 'white', outline: 'none', fontSize: '0.95rem',
                          transition: 'all 0.3s'
                        }}
                        onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                        onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                      />
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontSize: '0.85rem', fontWeight: '600', color: '#cbd5e1', marginLeft: '0.25rem' }}>Password</label>
                    <div style={{ position: 'relative' }}>
                      <KeyRound size={20} color="#94a3b8" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
                      <input 
                        type="password" 
                        placeholder="Enter your password"
                        style={{ 
                          width: '100%', padding: '1rem 1rem 1rem 3rem', borderRadius: '12px',
                          border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(0,0,0,0.2)',
                          color: 'white', outline: 'none', fontSize: '0.95rem',
                          transition: 'all 0.3s'
                        }}
                        onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
                        onBlur={(e) => e.target.style.borderColor = 'rgba(255,255,255,0.1)'}
                      />
                    </div>
                  </div>

                  <button style={{ 
                    marginTop: '1rem', width: '100%', padding: '1rem', borderRadius: '12px',
                    background: '#FDB813', color: '#002D5B', border: 'none',
                    fontWeight: '800', fontSize: '1rem', cursor: 'pointer',
                    boxShadow: '0 4px 15px rgba(253, 184, 19, 0.3)',
                    transition: 'transform 0.2s',
                    display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                  onMouseLeave={(e) => e.currentTarget.style.transform = 'none'}
                  >
                    Login securely <ArrowRight size={18} />
                  </button>

                  <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '1.5rem', fontSize: '0.85rem', color: '#94a3b8' }}>
                    <span style={{ cursor: 'pointer', hover: 'color: white' }}>Forgot password?</span>
                    <span>|</span>
                    <span 
                      onClick={() => navigate('/supervisor-registration')}
                      style={{ cursor: 'pointer', color: '#60a5fa', fontWeight: '600' }}
                    >
                      New Registration
                    </span>
                  </div>

                </form>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
};

export default SupervisorLogin;
