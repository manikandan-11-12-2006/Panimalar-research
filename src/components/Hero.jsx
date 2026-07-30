import React from 'react';
import { ArrowRight, Play, ArrowDown, ChevronRight, ChevronDown, Search, Users, Briefcase, FileText, FlaskConical, Building2, Calendar } from 'lucide-react';
import heroVideo from '../assets/video.mp4';

const Hero = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '4rem', marginTop: '157px' }}>
      <div style={{ 
        width: '100%',
        position: 'relative',
        minHeight: '750px',
        display: 'flex',
        alignItems: 'flex-start',
        padding: '6rem 4rem 12rem 4rem',
        overflow: 'hidden'
      }}>
        
        {/* Background Video */}
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            zIndex: 0
          }}
        >
          <source src={heroVideo} type="video/mp4" />
        </video>

        {/* Dark Overlay to dim the video slightly */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'rgba(0,0,0,0.4)',
          zIndex: 0
        }}></div>

        {/* Gradient Overlay */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'linear-gradient(to right, rgba(240,248,255,0.95) 0%, rgba(240,248,255,0.85) 40%, rgba(255,255,255,0) 100%)',
          zIndex: 1
        }}></div>

        
        {/* Left Content */}
        <div style={{ maxWidth: '650px', position: 'relative', zIndex: 10 }}>
          <div style={{ 
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            color: 'var(--primary)', 
            fontSize: '0.75rem',
            fontWeight: '700',
            letterSpacing: '1px',
            marginBottom: '1.5rem',
            textTransform: 'uppercase'
          }}>
            <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--primary)' }}></div>
            RESEARCH THAT CREATES IMPACT
          </div>
          
          <h1 style={{ 
            fontSize: '4.5rem', 
            lineHeight: '1.1', 
            fontWeight: '800', 
            marginBottom: '1.5rem',
            color: '#0f172a',
            fontFamily: 'serif'
          }}>
            Engineering Ideas <br/>into Impact. <br/>
            <span style={{ 
              background: 'linear-gradient(to right, var(--secondary), var(--primary))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontFamily: 'sans-serif'
            }}>Shaping a Better<br/>Tomorrow.</span>
          </h1>
          
          <p style={{ 
            fontSize: '1.125rem', 
            color: '#475569', 
            marginBottom: '2.5rem',
            maxWidth: '550px',
            lineHeight: '1.6',
            fontWeight: '500'
          }}>
            A vibrant research ecosystem where curiosity meets innovation. Discover, collaborate, and drive change through world-class research and technology.
          </p>
          
          <div className="flex gap-4">
            <button className="btn btn-primary gap-2" style={{ padding: '0.875rem 1.75rem', fontSize: '1rem', borderRadius: '0.5rem' }}>
              Explore Research <ArrowRight size={18} />
            </button>
            <button className="btn btn-outline gap-2" style={{ border: 'none', background: 'white', color: '#0f172a', padding: '0.875rem 1.75rem', fontSize: '1rem', borderRadius: '0.5rem', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
              Meet Our Researchers <ArrowRight size={18} />
            </button>
          </div>
        </div>

        {/* Right Content Group */}
        <div style={{ 
          position: 'absolute', 
          right: '4rem', 
          top: '50%', 
          transform: 'translateY(-50%)',
          display: 'flex', 
          flexDirection: 'column', 
          gap: '2.5rem',
          zIndex: 10
        }}>
          {/* Stats */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'flex-end' }}>
            {[
              { label: 'ACTIVE PROJECTS', value: '142', link: 'View all projects' },
              { label: 'PUBLICATIONS', value: '1,250+', link: 'Explore publications' },
              { label: 'RESEARCHERS', value: '620+', link: 'Find experts' }
            ].map((stat, idx) => (
              <div key={idx} style={{ 
                background: 'rgba(15, 23, 42, 0.4)', 
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '1rem',
                padding: '1.25rem',
                width: '260px',
                color: 'white'
              }}>
                <div style={{ fontSize: '0.75rem', fontWeight: '600', color: 'rgba(255,255,255,0.7)', marginBottom: '0.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  {stat.label} <ArrowRight size={12} color="rgba(255,255,255,0.5)" />
                </div>
                <div style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '0.5rem', lineHeight: '1' }}>{stat.value}</div>
                <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  {stat.link} <ChevronRight size={14} />
                </div>
              </div>
            ))}
          </div>

          {/* Video Card */}
          <div style={{ 
            background: 'rgba(15, 23, 42, 0.7)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '1rem',
            padding: '2rem',
            width: '420px',
            color: 'white',
            display: 'flex',
            gap: '1.5rem',
            alignSelf: 'flex-end'
          }}>
            <div style={{ flex: 1 }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: '700', marginBottom: '0.5rem', lineHeight: '1.3' }}>INNOVATING TODAY<br/>TRANSFORMING TOMORROW</h3>
              <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.7)', marginBottom: '1.5rem', lineHeight: '1.5' }}>
                Pioneering research across disciplines to solve real-world challenges.
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', fontWeight: '600' }}>
                <div style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Play size={10} fill="currentColor" />
                </div>
                Watch our research in action
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <button style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'white', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Play size={20} fill="currentColor" style={{ marginLeft: '3px' }} />
              </button>
            </div>
          </div>
        </div>

        {/* Scroll Down */}
        <div style={{ position: 'absolute', right: '2rem', top: '50%', transform: 'translateY(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
          <div style={{ color: 'white', fontSize: '0.75rem', fontWeight: '600', writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}>Scroll Down</div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
             <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'white' }}></div>
             <div style={{ width: '2px', height: '2px', borderRadius: '50%', background: 'rgba(255,255,255,0.5)' }}></div>
             <div style={{ width: '2px', height: '2px', borderRadius: '50%', background: 'rgba(255,255,255,0.5)' }}></div>
             <div style={{ width: '2px', height: '2px', borderRadius: '50%', background: 'rgba(255,255,255,0.5)' }}></div>
             <div style={{ width: '2px', height: '2px', borderRadius: '50%', background: 'rgba(255,255,255,0.5)' }}></div>
             <ArrowDown size={14} color="white" style={{ marginTop: '0.5rem' }} />
          </div>
        </div>

      </div>

      {/* Floating Combined Search and Categories Bar */}
      <div style={{ 
        marginTop: '-100px',
        width: '90%', 
        maxWidth: '1200px',
        position: 'relative',
        background: 'white', 
        borderRadius: '1.5rem', 
        padding: '1.5rem 2rem', 
        boxShadow: '0 15px 40px rgba(0,0,0,0.08)',
        border: '1px solid var(--border)',
        zIndex: 20
      }}>
        {/* Search Input Row */}
        <div style={{ display: 'flex', alignItems: 'center', borderBottom: '1px solid var(--border)', paddingBottom: '1.5rem', marginBottom: '1.5rem' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '8px', background: 'rgba(59, 130, 246, 0.1)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: '1rem' }}>
            <div style={{ width: '16px', height: '16px', border: '2px solid currentColor', borderRadius: '50%', position: 'relative' }}>
               <div style={{ position: 'absolute', top: '-6px', right: '-6px', width: '6px', height: '6px', background: 'currentColor', borderRadius: '50%' }}></div>
               <div style={{ position: 'absolute', bottom: '-6px', left: '-6px', width: '6px', height: '6px', background: 'currentColor', borderRadius: '50%' }}></div>
            </div>
          </div>
          <input 
            type="text" 
            placeholder="Search researchers, projects, publications, labs, technologies..." 
            style={{ flex: 1, border: 'none', outline: 'none', fontSize: '1.1rem', color: '#0f172a' }}
          />
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontWeight: '600', color: '#1e293b' }}>
              All Categories <ChevronDown size={16} color="var(--text-muted)" />
            </div>
            <button style={{ 
              width: '56px', height: '56px', 
              borderRadius: '0.75rem', 
              background: 'linear-gradient(to right, #4f46e5, #8b5cf6)', 
              color: 'white', 
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 15px rgba(99, 102, 241, 0.3)'
            }}>
              <Search size={24} />
            </button>
          </div>
        </div>

        {/* Categories Row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0 1rem' }}>
          {[
            { icon: Users, label: 'Researchers', sub: 'Find experts' },
            { icon: Briefcase, label: 'Projects', sub: 'Explore projects' },
            { icon: FileText, label: 'Publications', sub: 'Search papers' },
            { icon: FlaskConical, label: 'Labs & Facilities', sub: 'Explore infrastructure' },
            { icon: Building2, label: 'Funding', sub: 'Find opportunities' },
            { icon: Calendar, label: 'Events', sub: 'View all events' },
          ].map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer' }}>
                <Icon size={24} color="var(--text-muted)" strokeWidth={1.5} />
                <div>
                  <div style={{ fontWeight: '700', fontSize: '0.95rem', color: '#0f172a' }}>{item.label}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{item.sub}</div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  );
};

export default Hero;
