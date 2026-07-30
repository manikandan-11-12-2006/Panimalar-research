import React from 'react';
import { ArrowRight, ArrowLeft, Sparkles, HeartPulse, Cpu, Leaf, ClipboardList, Users, FileText, TrendingUp } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

const innovations = [
  {
    id: '01',
    theme: '#3b82f6', // blue
    tag: 'AI & HEALTHCARE',
    tagIcon: HeartPulse,
    title: 'AI-powered Early Detection of Neurological Disorders',
    desc: 'A novel deep learning model for early diagnosis using advanced neuroimaging techniques.',
    author: 'Dr. Ananya Sharma',
    dept: 'Department of AI & Data Science',
    img: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=600&h=400&fit=crop',
    avatar: 'https://i.pravatar.cc/100?img=5',
    stats: { projects: 12, researchers: 28, publications: 18, citations: '2.4K' }
  },
  {
    id: '02',
    theme: '#8b5cf6', // purple
    tag: 'ROBOTICS',
    tagIcon: Cpu,
    title: 'Autonomous Robots for Hazardous Environments',
    desc: 'Developing robust robots for extreme and unpredictable conditions.',
    author: 'Dr. Rohan Verma',
    dept: 'Department of Robotics',
    img: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&h=400&fit=crop',
    avatar: 'https://i.pravatar.cc/100?img=11',
    stats: { projects: 15, researchers: 34, publications: 22, citations: '3.1K' }
  },
  {
    id: '03',
    theme: '#10b981', // green
    tag: 'SUSTAINABILITY',
    tagIcon: Leaf,
    title: 'Intelligent Systems for Urban Climate Resilience',
    desc: 'Data-driven models to build climate resilient and smart urban cities.',
    author: 'Dr. Neha Iyer',
    dept: 'Department of Civil Engineering',
    img: 'https://images.unsplash.com/photo-1449844908441-8829872d2607?w=600&h=400&fit=crop',
    avatar: 'https://i.pravatar.cc/100?img=9',
    stats: { projects: 10, researchers: 25, publications: 16, citations: '1.8K' }
  }
];

export const Innovations = () => {
  return (
    <div style={{ maxWidth: '1400px', margin: '0 auto', fontFamily: '"Outfit", "Poppins", sans-serif' }}>
      
      {/* Header Section */}
      <ScrollReveal variant="fadeLeft">
        <div style={{ marginBottom: '3rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#2563eb', fontSize: '0.8rem', fontWeight: '800', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '1rem' }}>
            <Sparkles size={16} /> FEATURED RESEARCH
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '2rem' }}>
            
            {/* Left Side: Title */}
            <div style={{ flex: 1, minWidth: '350px', maxWidth: '450px' }}>
              <h2 style={{ fontSize: '3.2rem', fontWeight: '900', color: '#0f172a', lineHeight: '1.15', letterSpacing: '-1.5px', margin: 0 }}>
                Innovations That <br/><span style={{ color: '#2563eb' }}>Drive Change</span>
              </h2>
            </div>

            {/* Middle: Description */}
            <div style={{ flex: 1, minWidth: '300px', color: '#475569', fontSize: '1rem', lineHeight: '1.6' }}>
              Explore breakthrough research and innovative solutions addressing real-world challenges and shaping a better tomorrow.
            </div>

            {/* Right Side: Controls */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <button style={{ 
                display: 'flex', alignItems: 'center', gap: '0.5rem',
                padding: '0.75rem 1.5rem', borderRadius: '100px',
                background: 'white', color: '#2563eb',
                border: '1px solid rgba(37,99,235,0.2)',
                fontWeight: '600', fontSize: '0.9rem',
                boxShadow: '0 4px 10px rgba(0,0,0,0.02)'
              }}>
                View all research <ArrowRight size={16} />
              </button>
              
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'white', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b', boxShadow: '0 2px 5px rgba(0,0,0,0.02)' }}>
                  <ArrowLeft size={20} />
                </button>
                <button style={{ width: '44px', height: '44px', borderRadius: '50%', background: '#2563eb', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', boxShadow: '0 4px 12px rgba(37,99,235,0.3)' }}>
                  <ArrowRight size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* Grid of Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
        {innovations.map((item, idx) => (
          <ScrollReveal key={idx} variant="fadeUp" delay={0.15 * idx} style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ 
              background: 'white',
              borderRadius: '24px',
              overflow: 'hidden',
              boxShadow: '0 12px 40px rgba(0,0,0,0.06)',
              display: 'flex',
              flexDirection: 'column',
              position: 'relative',
              borderBottom: `6px solid ${item.theme}`,
              height: '100%'
            }}>
              
              {/* Top Image Section */}
              <div style={{ height: '240px', position: 'relative' }}>
                <img src={item.img} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                
                {/* Number Badge (Top Left) */}
                <div style={{ 
                  position: 'absolute', top: 0, left: 0,
                  background: item.theme, color: 'white',
                  padding: '0.6rem 1.2rem', fontSize: '1rem', fontWeight: '800',
                  borderBottomRightRadius: '16px'
                }}>
                  {item.id}
                </div>

                {/* Category Badge (Bottom Left, overlapping image) */}
                <div style={{ 
                  position: 'absolute', bottom: '-16px', left: '1.5rem',
                  background: item.theme, color: 'white',
                  padding: '0.4rem 1.25rem', borderRadius: '100px',
                  display: 'flex', alignItems: 'center', gap: '0.5rem',
                  fontSize: '0.75rem', fontWeight: '700', letterSpacing: '0.5px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
                }}>
                  <item.tagIcon size={14} />
                  {item.tag}
                </div>
              </div>

              {/* Content Section */}
              <div style={{ padding: '2.5rem 1.5rem 1.5rem 1.5rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#0f172a', marginBottom: '0.75rem', lineHeight: '1.3' }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: '0.9rem', color: '#475569', marginBottom: '1.5rem', flex: 1, lineHeight: '1.6' }}>
                  {item.desc}
                </p>

                {/* Author Block */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <img src={item.avatar} alt={item.author} style={{ width: '44px', height: '44px', borderRadius: '50%', objectFit: 'cover' }} />
                    <div>
                      <div style={{ fontSize: '0.9rem', fontWeight: '700', color: '#0f172a' }}>{item.author}</div>
                      <div style={{ fontSize: '0.75rem', color: '#64748b' }}>{item.dept}</div>
                    </div>
                  </div>
                  <button style={{ width: '36px', height: '36px', borderRadius: '50%', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', color: item.theme }}>
                    <ArrowRight size={16} />
                  </button>
                </div>

                {/* Stats Footer */}
                <div style={{ 
                  borderTop: '1px solid #f1f5f9', paddingTop: '1.25rem',
                  display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.5rem'
                }}>
                  {[
                    { icon: ClipboardList, val: item.stats.projects, lbl: 'Projects' },
                    { icon: Users, val: item.stats.researchers, lbl: 'Researchers' },
                    { icon: FileText, val: item.stats.publications, lbl: 'Publications' },
                    { icon: TrendingUp, val: item.stats.citations, lbl: 'Citations' }
                  ].map((stat, i) => (
                    <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: item.theme, marginBottom: '0.25rem' }}>
                        <stat.icon size={14} />
                        <span style={{ fontSize: '1rem', fontWeight: '800', color: '#0f172a' }}>{stat.val}</span>
                      </div>
                      <div style={{ fontSize: '0.65rem', color: '#64748b', fontWeight: '500' }}>{stat.lbl}</div>
                    </div>
                  ))}
                </div>

              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
};
