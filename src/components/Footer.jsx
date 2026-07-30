import React from 'react';
import { 
  FlaskConical, Users, Folder, Compass, Handshake, 
  GraduationCap, Building2, FileText, HeartHandshake, ChevronRight, 
  Mail, Phone, MapPin, Download, Send, Play
} from 'lucide-react';
import logo from '../assets/logo.png';
import { ScrollReveal } from './ScrollReveal';

export const Footer = () => {
  return (
    <footer style={{ fontFamily: '"Outfit", "Poppins", sans-serif', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
      
      {/* ========================================================= */}
      {/* TOP SECTION: Light Background */}
      {/* ========================================================= */}
      <div style={{ background: '#002D5B', padding: '5rem 2rem 3rem 2rem' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          
          <ScrollReveal variant="fadeUp" delay={0.1}>
            <div className="footer-grid" style={{ display: 'grid', gridTemplateColumns: '2.5fr 1fr 1fr 1fr 1fr 1fr 2.5fr', gap: '2rem' }}>
              
              {/* 1. Left Column (Info) */}
              <div style={{ paddingRight: '2rem' }}>
                {/* Logo */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                  <img src={logo} alt="Panimalar Logo" style={{ width: '56px', height: '56px', objectFit: 'contain', borderRadius: '50%', background: 'white', padding: '2px' }} />
                  <div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: '900', color: '#FDB813', lineHeight: '1.1' }}>PANIMALAR</h3>
                    <div style={{ fontSize: '0.8rem', color: '#cbd5e1', fontWeight: '600' }}>ENGINEERING COLLEGE</div>
                    <div style={{ fontSize: '0.75rem', color: '#2563eb', fontWeight: '700' }}>RESEARCH & INNOVATION</div>
                  </div>
                </div>
                
                <p style={{ color: '#cbd5e1', fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '2rem' }}>
                  Driving impactful research, fostering innovation and shaping a sustainable future through knowledge and collaboration.
                </p>

                {/* Stats */}
                <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '2.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Users size={18} color="#3b82f6" />
                    <div>
                      <div style={{ fontWeight: '800', color: '#FDB813', fontSize: '0.95rem', lineHeight: '1' }}>100+</div>
                      <div style={{ fontSize: '0.65rem', color: '#94a3b8', fontWeight: '600' }}>Researchers</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Folder size={18} color="#3b82f6" />
                    <div>
                      <div style={{ fontWeight: '800', color: '#FDB813', fontSize: '0.95rem', lineHeight: '1' }}>250+</div>
                      <div style={{ fontSize: '0.65rem', color: '#94a3b8', fontWeight: '600' }}>Projects</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <FileText size={18} color="#3b82f6" />
                    <div>
                      <div style={{ fontWeight: '800', color: '#FDB813', fontSize: '0.95rem', lineHeight: '1' }}>1200+</div>
                      <div style={{ fontSize: '0.65rem', color: '#94a3b8', fontWeight: '600' }}>Publications</div>
                    </div>
                  </div>
                </div>

                {/* Follow Us */}
                <div>
                  <h4 style={{ fontSize: '0.75rem', fontWeight: '800', color: '#FDB813', marginBottom: '1rem', textTransform: 'uppercase' }}>Follow Us</h4>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {[
                      { type: 'text', val: 'in' },
                      { type: 'text', val: 'X' },
                      { type: 'icon', val: Play },
                      { type: 'text', val: 'IG' },
                      { type: 'icon', val: Mail }
                    ].map((item, idx) => (
                      <a key={idx} href="#" style={{ width: '36px', height: '36px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)', background: '#003a70', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#cbd5e1', transition: 'all 0.2s', boxShadow: '0 2px 5px rgba(0,0,0,0.02)' }}>
                        {item.type === 'icon' ? <item.val size={16} /> : <span style={{ fontSize: '0.8rem', fontWeight: '800' }}>{item.val}</span>}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Middle Columns (2 to 6) */}
              {[
                { 
                  icon: FlaskConical, color: '#2563eb', title: 'RESEARCH', 
                  links: ['Research Areas', 'Research Centers', 'Publications', 'Journals & Conferences', 'Research Impact', 'Research Policy', 'Research Ethics'] 
                },
                { 
                  icon: Users, color: '#8b5cf6', title: 'PEOPLE', 
                  links: ['Researchers', 'Research Scholars', 'Students', 'Collaborators', 'Alumni', 'Adjunct Faculty'] 
                },
                { 
                  icon: Folder, color: '#10b981', title: 'PROJECTS', 
                  links: ['Ongoing Projects', 'Completed Projects', 'Sponsored Projects', 'Consultancy', 'Industry Projects', 'Create New Project'] 
                },
                { 
                  icon: Compass, color: '#f59e0b', title: 'DISCOVER', 
                  links: ['Innovation Hub', 'IPR & Patents', 'Startups', 'Technology Transfer', 'Incubation', 'Success Stories'] 
                },
                { 
                  icon: Handshake, color: '#f43f5e', title: 'COMMUNITY', 
                  links: ['News & Events', 'Workshops', 'Seminars', 'Collaborations', 'Outreach Programs', 'Gallery'] 
                },
              ].map((col, idx) => {
                const Icon = col.icon;
                return (
                  <div key={idx}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
                      <Icon size={22} color={col.color} strokeWidth={2.5} />
                      <h4 style={{ fontSize: '0.85rem', fontWeight: '800', color: '#FDB813' }}>{col.title}</h4>
                    </div>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', listStyle: 'none', padding: 0 }}>
                      {col.links.map((link, lidx) => (
                        <li key={lidx}>
                          <a href="#" style={{ color: '#cbd5e1', fontSize: '0.85rem', fontWeight: '500', textDecoration: 'none' }}>{link}</a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )
              })}

              {/* 7. Right Column (Cards) */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                
                {/* Subscribe Card */}
                <div style={{ background: '#003a70', borderRadius: '16px', padding: '1.5rem', border: '1px solid #e0e7ff', position: 'relative', overflow: 'hidden' }}>
                  <div style={{ position: 'absolute', top: '-10px', right: '-10px', opacity: 0.1, color: '#3b82f6' }}>
                    <Mail size={80} />
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', position: 'relative', zIndex: 1 }}>
                    <Mail size={18} color="#2563eb" />
                    <h4 style={{ fontSize: '0.85rem', fontWeight: '800', color: '#FDB813' }}>STAY UPDATED</h4>
                  </div>
                  <p style={{ color: '#cbd5e1', fontSize: '0.85rem', lineHeight: '1.5', marginBottom: '1.25rem', position: 'relative', zIndex: 1 }}>
                    Subscribe to our newsletter and get the latest research updates and events.
                  </p>
                  <div style={{ display: 'flex', gap: '0.5rem', position: 'relative', zIndex: 1 }}>
                    <input type="email" placeholder="Enter your email" style={{ flex: 1, padding: '0.75rem 1rem', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none', fontSize: '0.85rem' }} />
                    <button style={{ width: '42px', height: '42px', background: '#3b82f6', borderRadius: '8px', border: 'none', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 4px 10px rgba(59, 130, 246, 0.3)' }}>
                      <Send size={16} />
                    </button>
                  </div>
                </div>

                {/* Contact Card */}
                <div style={{ background: '#003a70', borderRadius: '16px', padding: '1.5rem', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 4px 15px rgba(0,0,0,0.02)' }}>
                  <h4 style={{ fontSize: '0.85rem', fontWeight: '800', color: '#FDB813', marginBottom: '1.25rem' }}>GET IN TOUCH</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                      <Phone size={16} color="#3b82f6" style={{ marginTop: '2px' }} />
                      <span style={{ fontSize: '0.85rem', color: '#cbd5e1', fontWeight: '500' }}>044 2649 1113 / 14</span>
                    </div>
                    <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                      <Mail size={16} color="#3b82f6" style={{ marginTop: '2px' }} />
                      <span style={{ fontSize: '0.85rem', color: '#cbd5e1', fontWeight: '500' }}>research@panimalar.ac.in</span>
                    </div>
                    <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                      <MapPin size={16} color="#3b82f6" style={{ marginTop: '2px', flexShrink: 0 }} />
                      <span style={{ fontSize: '0.85rem', color: '#cbd5e1', fontWeight: '500', lineHeight: '1.5' }}>
                        Panimalar Engineering College,<br/>
                        Bangalore Trunk Road, Varadharajapuram,<br/>
                        Poonamallee, Chennai – 600 123, India
                      </span>
                    </div>
                  </div>
                </div>

              </div>

            </div>
          </ScrollReveal>
        </div>
      </div>


      {/* ========================================================= */}
      {/* ACTION BAR: Horizontal Cards */}
      {/* ========================================================= */}
      <div style={{ background: '#002D5B', padding: '0 2rem 3rem 2rem' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <ScrollReveal variant="fadeUp" delay={0.2}>
            <div className="action-bar-grid" style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(4, 1fr)', 
              background: '#004282', 
              borderRadius: '20px', 
              border: '1px solid rgba(255,255,255,0.2)', 
              boxShadow: '0 10px 40px rgba(0, 66, 130, 0.4)', 
              padding: '1.25rem', 
              gap: '1.25rem',
              position: 'relative'
            }}>
              
              {[
                { icon: GraduationCap, color: '#0ea5e9', title: 'For Students', desc: 'Explore research opportunities' },
                { icon: Building2, color: '#2563eb', title: 'For Industry', desc: 'Collaborate & innovate' },
                { icon: FileText, color: '#8b5cf6', title: 'For Researchers', desc: 'Resources & support' },
                { icon: HeartHandshake, color: '#e11d48', title: 'For Society', desc: 'Impacting communities' }
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className="action-card-item" style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '1rem', 
                    padding: '1.25rem', 
                    borderRadius: '16px', 
                    background: 'rgba(255,255,255,0.08)', 
                    border: '1px solid rgba(255,255,255,0.15)', 
                    cursor: 'pointer', 
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)', 
                    position: 'relative',
                    backdropFilter: 'blur(10px)',
                    zIndex: 1
                  }}>
                    <div className="action-card-icon" style={{ 
                      width: '46px', 
                      height: '46px', 
                      borderRadius: '12px', 
                      background: 'rgba(255,255,255,0.95)', 
                      color: item.color, 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center', 
                      flexShrink: 0, 
                      boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                      transition: 'transform 0.3s ease'
                    }}>
                      <Icon size={22} strokeWidth={2.5} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <h4 style={{ fontSize: '0.95rem', fontWeight: '800', color: '#FDB813', marginBottom: '0.2rem', textShadow: '0 2px 4px rgba(0,0,0,0.2)' }}>{item.title}</h4>
                      <div style={{ fontSize: '0.8rem', color: '#e2e8f0', fontWeight: '500' }}>{item.desc}</div>
                    </div>
                    <ChevronRight size={18} color="#cbd5e1" style={{ transition: 'transform 0.3s ease' }} className="action-card-arrow" />
                  </div>
                )
              })}
              
            </div>
          </ScrollReveal>
        </div>
      </div>


      {/* ========================================================= */}
      {/* BOTTOM DARK BAR */}
      {/* ========================================================= */}
      <div style={{ background: 'linear-gradient(90deg, #0a0c20 0%, #19163d 100%)', padding: '1rem 2rem', color: '#cbd5e1', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ width: '180px', height: '60px', display: 'flex', alignItems: 'center' }}>
              <svg width="240" height="100" viewBox="0 0 240 100" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ opacity: 0.6, transform: 'scale(0.8)', transformOrigin: 'left center' }}>
                {/* Ground */}
                <line x1="10" y1="90" x2="230" y2="90" stroke="#cbd5e1" strokeWidth="1"/>

                {/* Pillars - Y from 50 to 90 */}
                <rect x="25" y="50" width="16" height="40" stroke="#cbd5e1" strokeWidth="1"/>
                <rect x="65" y="50" width="16" height="40" stroke="#cbd5e1" strokeWidth="1"/>
                <rect x="159" y="50" width="16" height="40" stroke="#cbd5e1" strokeWidth="1"/>
                <rect x="199" y="50" width="16" height="40" stroke="#cbd5e1" strokeWidth="1"/>

                {/* Arches */}
                {/* Left Arch */}
                <path d="M 41 90 V 62 A 12 12 0 0 1 65 62 V 90" stroke="#cbd5e1" strokeWidth="1" fill="none"/>
                
                {/* Right Arch */}
                <path d="M 175 90 V 62 A 12 12 0 0 1 199 62 V 90" stroke="#cbd5e1" strokeWidth="1" fill="none"/>
                
                {/* Center Arch */}
                <path d="M 81 90 V 75 A 39 39 0 0 1 159 75 V 90" stroke="#cbd5e1" strokeWidth="2" fill="none"/>
                <path d="M 85 90 V 75 A 35 35 0 0 1 155 75 V 90" stroke="#cbd5e1" strokeWidth="1" fill="none"/>

                {/* Main Horizontal Block */}
                <rect x="15" y="30" width="210" height="20" stroke="#cbd5e1" strokeWidth="1.5" fill="none"/>
                <line x1="30" y1="36" x2="210" y2="36" stroke="#cbd5e1" strokeWidth="0.5" strokeDasharray="3 2"/>
                <line x1="25" y1="44" x2="215" y2="44" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="6 3"/>

                {/* Triangular Pediment */}
                <path d="M 60 30 L 120 10 L 180 30 Z" stroke="#cbd5e1" strokeWidth="1.5" fill="none"/>
                <path d="M 75 26 L 120 16 L 165 26 Z" stroke="#cbd5e1" strokeWidth="0.5" fill="none"/>
                <circle cx="120" cy="22" r="3" stroke="#cbd5e1" strokeWidth="0.5" fill="none"/>

                {/* Left Cupola */}
                <rect x="25" y="24" width="16" height="6" stroke="#cbd5e1" strokeWidth="1" fill="none"/>
                <path d="M 23 24 C 23 10, 43 10, 43 24 Z" stroke="#cbd5e1" strokeWidth="1" fill="none"/>
                <line x1="33" y1="12" x2="33" y2="5" stroke="#cbd5e1" strokeWidth="1"/>

                {/* Right Cupola */}
                <rect x="199" y="24" width="16" height="6" stroke="#cbd5e1" strokeWidth="1" fill="none"/>
                <path d="M 197 24 C 197 10, 217 10, 217 24 Z" stroke="#cbd5e1" strokeWidth="1" fill="none"/>
                <line x1="207" y1="12" x2="207" y2="5" stroke="#cbd5e1" strokeWidth="1"/>

                {/* Center Emblem above Arch */}
                <circle cx="120" cy="40" r="8" stroke="#cbd5e1" strokeWidth="1" fill="#19163d"/>
                <circle cx="120" cy="40" r="4" stroke="#cbd5e1" strokeWidth="0.5" fill="none"/>

                {/* Gates in Center Arch */}
                <path d="M 85 90 V 80 A 35 35 0 0 1 155 80 V 90" stroke="#cbd5e1" strokeWidth="0.5" fill="none"/>
                <line x1="95" y1="90" x2="95" y2="65" stroke="#cbd5e1" strokeWidth="0.5"/>
                <line x1="105" y1="90" x2="105" y2="55" stroke="#cbd5e1" strokeWidth="0.5"/>
                <line x1="115" y1="90" x2="115" y2="50" stroke="#cbd5e1" strokeWidth="0.5"/>
                <line x1="125" y1="90" x2="125" y2="50" stroke="#cbd5e1" strokeWidth="0.5"/>
                <line x1="135" y1="90" x2="135" y2="55" stroke="#cbd5e1" strokeWidth="0.5"/>
                <line x1="145" y1="90" x2="145" y2="65" stroke="#cbd5e1" strokeWidth="0.5"/>
              </svg>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '0.85rem', fontWeight: '500', color: 'white' }}>© 2026 Panimalar Engineering College.</span>
                <span style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '0.2rem' }}>All Rights Reserved.</span>
              </div>
            </div>
          </div>

          <div className="footer-bottom-links" style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ width: '1px', height: '24px', background: 'rgba(255,255,255,0.15)', marginRight: '1rem' }}></div>
            
            {['Privacy Policy', 'Terms of Use', 'Sitemap', 'Accessibility'].map((link, idx) => (
              <React.Fragment key={idx}>
                <a href="#" style={{ color: '#e2e8f0', fontSize: '0.85rem', textDecoration: 'none', fontWeight: '400', padding: '0 1rem' }}>{link}</a>
                {idx < 3 && <div style={{ width: '1px', height: '14px', background: 'rgba(255,255,255,0.15)' }}></div>}
              </React.Fragment>
            ))}
            
            <div style={{ width: '1px', height: '24px', background: 'rgba(255,255,255,0.15)', margin: '0 1.5rem' }}></div>

            <button style={{ 
              padding: '0.6rem 1.2rem', 
              borderRadius: '6px', 
              border: '1px solid rgba(255,255,255,0.3)', 
              background: 'transparent', 
              color: 'white', 
              fontWeight: '400', 
              fontSize: '0.85rem', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '0.5rem', 
              cursor: 'pointer'
            }}>
              <Download size={14} /> Download Brochure
            </button>
          </div>
          
        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html: `
        .action-card-item:hover {
          background: rgba(255,255,255,0.15) !important;
          border-color: rgba(255,255,255,0.3) !important;
          transform: translateY(-4px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.2);
        }
        .action-card-item:hover .action-card-icon {
          transform: scale(1.1);
        }
        .action-card-item:hover .action-card-arrow {
          transform: translateX(4px);
          color: white !important;
        }
        @media (max-width: 1200px) {
          .footer-grid {
            grid-template-columns: repeat(3, 1fr) !important;
          }
          .action-bar-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
          }
          .action-bar-grid {
            grid-template-columns: 1fr !important;
          }
          .footer-bottom-links {
            flex-direction: column;
            align-items: flex-start !important;
            gap: 1rem !important;
          }
        }
      `}} />
    </footer>
  );
};
