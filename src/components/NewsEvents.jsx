import React from 'react';
import { 
  ArrowRight, ChevronRight, FileText, CalendarDays, Megaphone, 
  Calendar, MapPin, Clock, FlaskConical, GraduationCap, Banknote, 
  Send, List, MailOpen
} from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

export const NewsEvents = () => {
  return (
    <div className="news-container" style={{ margin: '6rem 0', fontFamily: '"Outfit", "Poppins", sans-serif' }}>
      
      {/* Global Header */}
      <ScrollReveal variant="fadeUp">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem', flexWrap: 'wrap', gap: '2rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#4338ca', fontSize: '0.85rem', fontWeight: '700', marginBottom: '0.75rem' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#4338ca', boxShadow: '0 0 0 4px rgba(67, 56, 202, 0.1)' }}></div>
              Stay Updated
            </div>
            <h2 style={{ fontSize: '2.5rem', fontWeight: '900', color: '#0f172a', marginBottom: '0.5rem', letterSpacing: '-1px' }}>
              News, Events & Announcements
            </h2>
            <p style={{ color: '#475569', fontSize: '1.05rem' }}>
              Discover what's happening in our research community.
            </p>
          </div>
          
          <button style={{ 
            display: 'flex', alignItems: 'center', gap: '0.5rem', 
            padding: '0.75rem 1.5rem', borderRadius: '100px', 
            background: 'white', color: '#2563eb', 
            border: '1px solid #bfdbfe', fontWeight: '600', fontSize: '0.9rem',
            boxShadow: '0 4px 10px rgba(0,0,0,0.02)', cursor: 'pointer'
          }}>
            Explore all updates <ArrowRight size={16} />
          </button>
        </div>
      </ScrollReveal>

      {/* 3-Column Grid */}
      <div className="news-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
        
        {/* ============================================================== */}
        {/* COLUMN 1: LATEST NEWS                                          */}
        {/* ============================================================== */}
        <ScrollReveal variant="fadeUp" delay={0.1} style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ background: 'white', borderRadius: '24px', padding: '1.5rem', boxShadow: '0 20px 40px rgba(0,0,0,0.04)', border: '1px solid #f1f5f9', display: 'flex', flexDirection: 'column', height: '100%' }}>
            
            {/* Col Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: '#eff6ff', color: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <FileText size={20} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#0f172a', lineHeight: '1.2' }}>Latest News</h3>
                  <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Highlights from our research community</div>
                </div>
              </div>
              <a href="#" style={{ fontSize: '0.8rem', color: '#2563eb', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>View all <ArrowRight size={14}/></a>
            </div>

            {/* News Items */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', flex: 1 }}>
              {[
                { img: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=400&h=200&fit=crop', date: 'May 28, 2024', title: 'Our research on AI in Healthcare published in Nature Medicine' },
                { img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=200&fit=crop', date: 'May 18, 2024', title: 'ABC Institute partners with MIT for joint research program' },
                { img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=200&fit=crop', date: 'May 10, 2024', title: 'Research team develops new solar cell with 25% efficiency' }
              ].map((item, idx) => (
                <div key={idx} style={{ display: 'flex', gap: '1rem' }}>
                  <img src={item.img} alt="news" style={{ width: '110px', height: '110px', borderRadius: '12px', objectFit: 'cover' }} />
                  <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <div style={{ fontSize: '0.75rem', color: '#64748b', marginBottom: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.35rem', fontWeight: '500' }}>
                      <Calendar size={12} /> {item.date}
                    </div>
                    <h4 style={{ fontSize: '0.95rem', fontWeight: '700', lineHeight: '1.3', color: '#0f172a', marginBottom: '0.5rem' }}>{item.title}</h4>
                    <a href="#" style={{ fontSize: '0.85rem', color: '#2563eb', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.25rem', marginTop: 'auto' }}>Read more <ArrowRight size={14} /></a>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom CTA */}
            <button style={{ marginTop: '2rem', width: '100%', padding: '1rem', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '12px', color: '#334155', fontWeight: '600', fontSize: '0.9rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', cursor: 'pointer' }}>
              <List size={16} /> Explore all news <ChevronRight size={16} />
            </button>
          </div>
        </ScrollReveal>


        {/* ============================================================== */}
        {/* COLUMN 2: UPCOMING EVENTS                                      */}
        {/* ============================================================== */}
        <ScrollReveal variant="fadeUp" delay={0.2} style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ background: 'white', borderRadius: '24px', padding: '1.5rem', boxShadow: '0 20px 40px rgba(0,0,0,0.04)', border: '1px solid #f1f5f9', display: 'flex', flexDirection: 'column', height: '100%' }}>
            
            {/* Col Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2.5rem' }}>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: '#f5f3ff', color: '#7c3aed', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <CalendarDays size={20} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#0f172a', lineHeight: '1.2' }}>Upcoming Events</h3>
                  <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Join our research community events</div>
                </div>
              </div>
              <a href="#" style={{ fontSize: '0.8rem', color: '#2563eb', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>View all <ArrowRight size={14}/></a>
            </div>

            {/* Timeline Events */}
            <div style={{ position: 'relative', flex: 1, paddingLeft: '1rem' }}>
              {/* The vertical line */}
              <div style={{ position: 'absolute', left: '1rem', top: '1rem', bottom: '2rem', width: '2px', background: '#e2e8f0' }}></div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                {[
                  { date: '24', month: 'MAY', title: 'Research Colloquium: AI for Social Good' },
                  { date: '31', month: 'MAY', title: 'Innovation Summit 2024' },
                  { date: '07', month: 'JUN', title: 'International Conference on Smart Systems' }
                ].map((item, idx) => (
                  <div key={idx} style={{ position: 'relative', display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
                    
                    {/* Timeline Dot */}
                    <div style={{ position: 'absolute', left: '-4px', width: '10px', height: '10px', borderRadius: '50%', background: '#7c3aed', border: '2px solid white' }}></div>
                    
                    {/* Date Box */}
                    <div style={{ marginLeft: '1.5rem', width: '55px', height: '65px', background: 'white', borderRadius: '10px', border: '1px solid #e2e8f0', boxShadow: '0 4px 10px rgba(0,0,0,0.02)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <div style={{ fontSize: '1.35rem', fontWeight: '900', color: '#7c3aed', lineHeight: '1' }}>{item.date}</div>
                      <div style={{ fontSize: '0.65rem', fontWeight: '800', color: '#64748b', marginTop: '0.15rem' }}>{item.month}</div>
                    </div>
                    
                    {/* Content */}
                    <div style={{ flex: 1 }}>
                      <h4 style={{ fontSize: '0.95rem', fontWeight: '700', lineHeight: '1.3', color: '#0f172a', marginBottom: '0.4rem' }}>{item.title}</h4>
                      <div style={{ fontSize: '0.75rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: '0.2rem' }}>
                        <MapPin size={12} /> Building Tomorrow, Today
                      </div>
                      <div style={{ fontSize: '0.75rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                        <Clock size={12} /> 10:00 AM - 12:00 PM
                      </div>
                    </div>
                    
                    {/* Right Arrow */}
                    <div style={{ width: '28px', height: '28px', borderRadius: '50%', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#7c3aed', cursor: 'pointer' }}>
                      <ChevronRight size={14} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom CTA Card */}
            <div style={{ marginTop: '2rem', padding: '1.25rem', background: '#faf5ff', borderRadius: '16px', border: '1px solid #f3e8ff', display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: '#7c3aed', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: '0 8px 16px rgba(124, 58, 237, 0.25)' }}>
                <CalendarDays size={20} />
              </div>
              <div style={{ flex: 1 }}>
                <h4 style={{ fontSize: '0.9rem', fontWeight: '800', color: '#5b21b6', marginBottom: '0.15rem' }}>Never miss an event</h4>
                <div style={{ fontSize: '0.75rem', color: '#7c3aed', lineHeight: '1.4', marginBottom: '0.75rem' }}>Sync events to your calendar and get reminders.</div>
                <button style={{ padding: '0.5rem 1rem', background: 'white', border: '1px solid #e9d5ff', borderRadius: '8px', color: '#7c3aed', fontWeight: '700', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer' }}>
                  <Calendar size={14} /> Sync Calendar
                </button>
              </div>
            </div>
          </div>
        </ScrollReveal>


        {/* ============================================================== */}
        {/* COLUMN 3: ANNOUNCEMENTS                                        */}
        {/* ============================================================== */}
        <ScrollReveal variant="fadeUp" delay={0.3} style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ background: 'white', borderRadius: '24px', padding: '1.5rem', boxShadow: '0 20px 40px rgba(0,0,0,0.04)', border: '1px solid #f1f5f9', display: 'flex', flexDirection: 'column', height: '100%' }}>
            
            {/* Col Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: '#ecfdf5', color: '#10b981', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Megaphone size={20} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: '800', color: '#0f172a', lineHeight: '1.2' }}>Announcements</h3>
                  <div style={{ fontSize: '0.75rem', color: '#64748b' }}>Important updates & opportunities</div>
                </div>
              </div>
              <a href="#" style={{ fontSize: '0.8rem', color: '#2563eb', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>View all <ArrowRight size={14}/></a>
            </div>

            {/* Announcement Items */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1 }}>
              {[
                { icon: FlaskConical, color: '#8b5cf6', title: 'Call for Research Proposals 2024', desc: 'Submit your innovative research proposals by June 30, 2024.' },
                { icon: GraduationCap, color: '#f43f5e', title: 'PhD Admissions Open', desc: 'Applications invited for PhD programs in all research areas.' },
                { icon: Banknote, color: '#10b981', title: 'Research Grant Opportunities', desc: 'Explore national and international funding opportunities.' }
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} style={{ background: 'white', borderRadius: '16px', padding: '1.25rem', border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.02)', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: `${item.color}15`, color: item.color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Icon size={20} strokeWidth={2} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <h4 style={{ fontSize: '0.9rem', fontWeight: '700', color: '#0f172a', marginBottom: '0.25rem' }}>{item.title}</h4>
                      <p style={{ fontSize: '0.75rem', color: '#64748b', lineHeight: '1.4' }}>{item.desc}</p>
                    </div>
                    <div style={{ width: '28px', height: '28px', borderRadius: '50%', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', color: item.color, cursor: 'pointer' }}>
                      <ChevronRight size={14} />
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Bottom CTA Card */}
            <div style={{ marginTop: '2rem', padding: '1.25rem', background: '#ecfdf5', borderRadius: '16px', border: '1px solid #d1fae5', display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: '#d1fae5', color: '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, position: 'relative' }}>
                <MailOpen size={28} />
                <div style={{ position: 'absolute', top: '-4px', right: '-4px', background: '#10b981', color: 'white', width: '20px', height: '20px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Megaphone size={10} />
                </div>
              </div>
              <div style={{ flex: 1 }}>
                <h4 style={{ fontSize: '0.9rem', fontWeight: '800', color: '#065f46', marginBottom: '0.15rem' }}>Have an announcement?</h4>
                <div style={{ fontSize: '0.75rem', color: '#059669', lineHeight: '1.4', marginBottom: '0.75rem' }}>Share your update with our research community.</div>
                <button style={{ width: '100%', padding: '0.65rem', background: '#10b981', border: 'none', borderRadius: '8px', color: 'white', fontWeight: '700', fontSize: '0.8rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem', cursor: 'pointer', boxShadow: '0 4px 10px rgba(16, 185, 129, 0.3)' }}>
                  <Send size={14} /> Submit Announcement
                </button>
              </div>
            </div>

          </div>
        </ScrollReveal>

      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @media (max-width: 1100px) {
          .news-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}} />
    </div>
  );
};
