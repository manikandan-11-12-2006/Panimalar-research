import React, { useState } from 'react';
import { ArrowRight, Brain, Cpu, HeartPulse, Leaf, ShieldCheck, Atom, Grid, FlaskConical, Users, Briefcase, FileText, Globe, Building2, ChevronLeft, ChevronRight } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

const domains = [
  { 
    id: '01', title: 'Artificial Intelligence & Data Science', 
    desc: 'Advancing intelligent systems through machine learning, analytics and data-driven discovery.', 
    projects: '48', researchers: '72',
    icon: Brain,
    color: '#3b82f6', // blue
    img: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=600' 
  },
  { 
    id: '02', title: 'Robotics & Autonomous Systems', 
    desc: 'Building intelligent machines that perceive, adapt and operate in the real world.', 
    projects: '27', researchers: '45',
    icon: Cpu,
    color: '#8b5cf6', // purple
    img: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=600' 
  },
  { 
    id: '03', title: 'Smart Healthcare & Bioengineering', 
    desc: 'Innovating technologies for better diagnostics, treatment and healthcare accessibility.', 
    projects: '32', researchers: '58',
    icon: HeartPulse,
    color: '#14b8a6', // teal
    img: 'https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&q=80&w=600' 
  },
  { 
    id: '04', title: 'Sustainable Engineering & Energy', 
    desc: 'Creating sustainable solutions for clean energy, climate resilience and a greener planet.', 
    projects: '27', researchers: '39',
    icon: Leaf,
    color: '#84cc16', // lime/green
    img: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&q=80&w=600' 
  },
  { 
    id: '05', title: 'Cybersecurity & Intelligent Systems', 
    desc: 'Securing digital futures with intelligent defense, privacy and resilient infrastructures.', 
    projects: '19', researchers: '34',
    icon: ShieldCheck,
    color: '#f59e0b', // orange
    img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=600' 
  },
  { 
    id: '06', title: 'Advanced Materials & Manufacturing', 
    desc: 'Designing next-gen materials and smart manufacturing technologies for tomorrow.', 
    projects: '24', researchers: '31',
    icon: Atom,
    color: '#d946ef', // fuchsia
    img: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=600' 
  }
];

const filters = [
  { id: 'all', label: 'All Domains', icon: Grid },
  { id: 'eng', label: 'Engineering & Technology', icon: Cpu },
  { id: 'health', label: 'Health & Life Sciences', icon: HeartPulse },
  { id: 'sus', label: 'Sustainable Future', icon: Leaf },
  { id: 'sys', label: 'Intelligent Systems', icon: Brain },
  { id: 'mat', label: 'Advanced Materials', icon: Atom },
];

export const ResearchDomains = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  return (
    <div style={{ position: 'relative', overflow: 'hidden', padding: '6rem 0', background: 'var(--background)' }}>
      
      {/* Background Decorative Grid/Dots */}
      <div style={{ position: 'absolute', top: '20%', left: '5%', opacity: 0.1, zIndex: 0 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 8px)', gap: '8px' }}>
          {[...Array(25)].map((_, i) => <div key={i} style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--primary)' }}></div>)}
        </div>
      </div>

      <div style={{ maxWidth: '1750px', margin: '0 auto', padding: '0 2rem', position: 'relative', zIndex: 10 }}>
        
        {/* Header Content */}
        <ScrollReveal variant="fadeUp">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <div style={{ fontSize: '0.9rem', fontWeight: '800', letterSpacing: '2px', color: '#64748b', textTransform: 'uppercase', marginBottom: '1.25rem', fontFamily: '"Outfit", "Poppins", sans-serif' }}>
              EXPLORE. DISCOVER. INNOVATE.
            </div>
            <h2 style={{ fontSize: '4rem', fontWeight: '900', color: '#0f172a', marginBottom: '1.25rem', letterSpacing: '-1.5px', fontFamily: '"Outfit", "Poppins", "Montserrat", sans-serif', lineHeight: '1.1' }}>
              Discover Our <span style={{ background: 'linear-gradient(to right, #2563eb, #9333ea, #ec4899)', WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent', color: 'transparent' }}>Research Domains</span>
            </h2>
            <div style={{ color: '#475569', fontSize: '1.15rem', lineHeight: '1.6', maxWidth: '700px', margin: '0 auto', fontFamily: '"Outfit", "Poppins", sans-serif' }}>
              <p style={{ fontWeight: '600', marginBottom: '0.25rem', color: '#334155' }}>Diverse research. Infinite possibilities.</p>
              <p>Explore the cutting-edge domains shaping the future through innovation and impact.</p>
            </div>
          </div>
        </ScrollReveal>

        {/* Filters */}
        <ScrollReveal variant="fadeUp" delay={0.1}>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
            {filters.map((f) => {
              const FilterIcon = f.icon;
              const isActive = activeFilter === f.id;
              return (
                <button 
                  key={f.id} 
                  onClick={() => setActiveFilter(f.id)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '0.5rem',
                    padding: '0.6rem 1.25rem', borderRadius: '100px',
                    background: isActive ? 'white' : 'transparent',
                    color: isActive ? 'var(--primary)' : '#475569',
                    border: isActive ? '1px solid rgba(59,130,246,0.2)' : '1px solid transparent',
                    boxShadow: isActive ? '0 4px 12px rgba(59,130,246,0.08)' : 'none',
                    fontWeight: '600', fontSize: '0.85rem',
                    transition: 'all 0.2s'
                  }}
                >
                  <FilterIcon size={16} />
                  {f.label}
                </button>
              )
            })}
          </div>
        </ScrollReveal>

        {/* Carousel Grid */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          
          <button style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'white', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b', flexShrink: 0, boxShadow: '0 4px 10px rgba(0,0,0,0.05)' }}>
            <ChevronLeft size={22} />
          </button>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '1.5rem', width: '100%' }}>
            {domains.map((domain, idx) => (
              <ScrollReveal key={idx} variant="fadeUp" delay={0.1 * idx} style={{ display: 'flex', flexDirection: 'column' }}>
                <div style={{ 
                  background: 'white', borderRadius: '24px', overflow: 'hidden', 
                  boxShadow: '0 10px 30px rgba(0,0,0,0.04)', display: 'flex', flexDirection: 'column',
                  position: 'relative', border: '1px solid rgba(0,0,0,0.02)',
                  transition: 'transform 0.3s ease', cursor: 'pointer', height: '100%'
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  {/* Top Image Area */}
                  <div style={{ height: '200px', position: 'relative' }}>
                    <img src={domain.img} alt={domain.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    {/* Gradient blend */}
                    <div style={{ 
                      position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                      background: `linear-gradient(to bottom, ${domain.color}cc 0%, ${domain.color}99 40%, white 100%)`
                    }}></div>
                    
                    {/* Number Badge */}
                    <div style={{ 
                      position: 'absolute', top: 0, left: 0, 
                      background: 'white', color: domain.color,
                      padding: '0.85rem 1.25rem', fontWeight: '800', fontSize: '1.1rem',
                      borderBottomRightRadius: '24px'
                    }}>
                      {domain.id}
                    </div>

                    {/* Icon Circle */}
                    <div style={{
                      position: 'absolute', bottom: '-24px', left: '1.25rem',
                      width: '48px', height: '48px', borderRadius: '50%', background: 'white',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: domain.color, boxShadow: '0 8px 20px rgba(0,0,0,0.08)'
                    }}>
                      <domain.icon size={22} strokeWidth={2.5} />
                    </div>
                  </div>

                  {/* Content Area */}
                  <div style={{ padding: '2.5rem 1.25rem 1.5rem 1.25rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: '800', marginBottom: '0.75rem', color: '#1e293b', lineHeight: '1.3' }}>{domain.title}</h3>
                    <p style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '1.5rem', flex: 1, lineHeight: '1.5' }}>{domain.desc}</p>
                    
                    {/* Projects/Researchers Meta */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.75rem', color: '#475569', fontWeight: '600', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                        <FileText size={14} color={domain.color} /> {domain.projects} Projects
                      </div>
                      <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#cbd5e1' }}></div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                        <Users size={14} color={domain.color} /> {domain.researchers} Researchers
                      </div>
                    </div>

                    <div style={{ fontSize: '0.85rem', fontWeight: '700', color: domain.color, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      Explore Domain <ArrowRight size={16} />
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <button style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'white', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b', flexShrink: 0, boxShadow: '0 4px 10px rgba(0,0,0,0.05)' }}>
            <ChevronRight size={22} />
          </button>
        </div>

        {/* Carousel Dots */}
        <ScrollReveal variant="fadeUp" delay={0.1}>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', margin: '2.5rem 0 4rem 0' }}>
            <div style={{ width: '24px', height: '8px', borderRadius: '4px', background: 'var(--primary)' }}></div>
            {[...Array(5)].map((_, i) => <div key={i} style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#cbd5e1' }}></div>)}
          </div>
        </ScrollReveal>

        {/* View All Button */}
        <ScrollReveal variant="fadeUp" delay={0.2}>
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '3rem' }}>
            <button style={{ 
              display: 'flex', alignItems: 'center', gap: '0.5rem',
              padding: '0.85rem 2.5rem', borderRadius: '100px',
              background: 'white', color: 'var(--primary)',
              border: '1px solid rgba(59,130,246,0.3)',
              fontWeight: '700', fontSize: '0.95rem',
              boxShadow: '0 4px 15px rgba(59,130,246,0.05)',
              transition: 'all 0.2s'
            }}>
              View All Research Domains <ArrowRight size={18} />
            </button>
          </div>
        </ScrollReveal>

      </div>
    </div>
  );
};
