import React from 'react';
import { Users, Briefcase, FileText, FlaskConical, Building2, Globe } from 'lucide-react';

const categories = [
  { icon: Users, label: 'Researchers', sub: 'Find experts' },
  { icon: Briefcase, label: 'Projects', sub: 'Explore projects' },
  { icon: FileText, label: 'Publications', sub: 'Search papers' },
  { icon: FlaskConical, label: 'Labs & Facilities', sub: 'Explore infrastructure' },
  { icon: Building2, label: 'News & Events', sub: 'Discover updates' },
  { icon: Globe, label: 'Funding', sub: 'Find opportunities' },
];

const stats = [
  { 
    icon: Users, value: '620+', label: 'Researchers', sub: 'Experts driving innovation', 
    trend: '↑ 12%', color: '#3b82f6', // blue
    path: 'M0,25 C20,25 30,10 50,15 C70,20 80,5 100,10'
  },
  { 
    icon: Briefcase, value: '142+', label: 'Active Projects', sub: 'Innovating for a better future', 
    trend: '↑ 18%', color: '#a855f7', // purple
    path: 'M0,20 C20,20 40,30 60,10 C80,-5 90,20 100,15'
  },
  { 
    icon: FileText, value: '1,250+', label: 'Publications', sub: 'Spreading knowledge globally', 
    trend: '↑ 21%', color: '#14b8a6', // teal
    path: 'M0,15 C20,15 30,25 50,20 C70,15 80,5 100,10'
  },
  { 
    icon: FlaskConical, value: '38', label: 'Research Labs', sub: 'State-of-the-art infrastructure', 
    trend: '↑ 9%', color: '#f59e0b', // orange
    path: 'M0,25 C20,25 30,30 50,20 C70,10 80,25 100,15'
  },
  { 
    icon: Building2, value: '23', label: 'Industry Partners', sub: 'Building strong collaborations', 
    trend: '↑ 15%', color: '#4f46e5', // dark blue
    path: 'M0,30 C20,30 30,15 50,20 C70,25 80,5 100,10'
  },
  { 
    icon: Globe, value: '16', label: 'Countries', sub: 'Global reach, limitless impact', 
    trend: '↑ 11%', color: '#ec4899', // pink
    path: 'M0,20 C20,20 30,10 50,15 C70,20 80,5 100,10'
  },
];

export const CategoriesBar = () => {
  return (
    <div className="container" style={{ marginTop: '2rem', marginBottom: '3rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1.5rem', background: 'white', borderRadius: '1rem', boxShadow: '0 4px 20px rgba(0,0,0,0.03)' }}>
        {categories.map((item, index) => {
          const Icon = item.icon;
          return (
            <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: 'var(--background)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon size={20} />
              </div>
              <div>
                <div style={{ fontWeight: '600', fontSize: '0.95rem' }}>{item.label}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{item.sub}</div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export const StatsBar = () => {
  return (
    <div className="container" style={{ marginBottom: '5rem' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '1.5rem' }}>
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} style={{ 
              position: 'relative',
              background: 'white', 
              borderRadius: '24px', 
              boxShadow: '0 15px 35px rgba(0,0,0,0.04), 0 5px 15px rgba(0,0,0,0.02)',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              padding: '2.5rem 1.5rem 1.5rem 1.5rem',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-8px)';
              e.currentTarget.style.boxShadow = '0 25px 45px rgba(0,0,0,0.08), 0 10px 20px rgba(0,0,0,0.04)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 15px 35px rgba(0,0,0,0.04), 0 5px 15px rgba(0,0,0,0.02)';
            }}
            >
              {/* Top Left Accent SVG */}
              <svg width="80" height="40" style={{ position: 'absolute', top: 0, left: 0 }} viewBox="0 0 80 40" preserveAspectRatio="none">
                <path d="M0,0 L80,0 C50,0 40,40 0,40 Z" fill={stat.color} />
              </svg>

              {/* Decorative Dots */}
              <div style={{ position: 'absolute', top: '2.5rem', right: '1.5rem', display: 'grid', gridTemplateColumns: 'repeat(3, 4px)', gap: '4px' }}>
                {[...Array(9)].map((_, i) => (
                  <div key={i} style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'var(--border)' }}></div>
                ))}
              </div>

              {/* Neumorphic Icon */}
              <div style={{ 
                width: '64px', height: '64px', borderRadius: '50%', 
                background: 'white', color: stat.color, 
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto 1.5rem auto',
                boxShadow: `0 12px 25px -5px ${stat.color}40, inset 0 -3px 6px rgba(0,0,0,0.05), inset 0 3px 6px rgba(255,255,255,0.8)`
              }}>
                <Icon size={28} strokeWidth={2.5} />
              </div>

              {/* Text Content */}
              <div style={{ textAlign: 'center', flex: 1 }}>
                <div style={{ fontWeight: '800', fontSize: '2rem', color: stat.color, lineHeight: '1.2' }}>{stat.value}</div>
                <div style={{ fontWeight: '700', fontSize: '0.9rem', color: '#1e293b', marginTop: '0.5rem' }}>{stat.label}</div>
                <div style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '0.5rem', lineHeight: '1.4' }}>{stat.sub}</div>
              </div>

              {/* Trend */}
              <div style={{ marginTop: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.75rem' }}>
                  <span style={{ color: stat.color, fontWeight: '700' }}>{stat.trend}</span>
                  <span style={{ color: '#94a3b8' }}>vs last year</span>
                </div>
              </div>

            </div>
          )
        })}
      </div>
    </div>
  );
};
