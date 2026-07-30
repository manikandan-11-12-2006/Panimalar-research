import React from 'react';
import { 
  ArrowRight, Search, Filter, LayoutGrid, Compass, Share2, 
  Users, Brain, HeartPulse, Hexagon, Wifi, ShieldCheck, Cpu, Leaf,
  Folder, FileText, FlaskConical
} from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

const mapNodes = [
  { id: 1, label: 'Robotics', icon: Cpu, color: '#3b82f6', top: '15%', left: '35%' },
  { id: 2, label: 'Healthcare', icon: HeartPulse, color: '#06b6d4', top: '20%', left: '60%' },
  { id: 3, label: 'Materials', icon: Hexagon, color: '#8b5cf6', top: '45%', left: '80%' },
  { id: 4, label: 'IoT', icon: Wifi, color: '#ef4444', top: '70%', left: '72%' },
  { id: 5, label: 'Cyber Security', icon: ShieldCheck, color: '#14b8a6', top: '85%', left: '55%' },
  { id: 6, label: 'Advanced Computing', icon: Cpu, color: '#f97316', top: '80%', left: '30%' },
  { id: 7, label: 'Sustainable Energy', icon: Leaf, color: '#22c55e', top: '55%', left: '15%' },
];

export const InteractiveMap = () => {
  return (
    <div className="map-container" style={{ 
      background: 'white', 
      borderRadius: '24px', 
      border: '1px solid var(--border)',
      boxShadow: '0 20px 60px rgba(0,0,0,0.03)',
      display: 'flex',
      overflow: 'hidden',
      fontFamily: '"Outfit", "Poppins", sans-serif',
      position: 'relative',
      width: '100%'
    }}>
      
      {/* Left Column Content */}
      <ScrollReveal variant="fadeLeft" style={{ zIndex: 10 }}>
        <div className="map-left" style={{ padding: '3rem 2rem 3rem 3rem', flex: '0 0 320px', display: 'flex', flexDirection: 'column', height: '100%' }}>
          
          {/* Top Tag */}
          <div style={{ 
            display: 'flex', alignItems: 'center', gap: '0.5rem', 
            color: '#2563eb', background: 'rgba(37,99,235,0.1)', 
            padding: '0.5rem 1rem', borderRadius: '100px', 
            fontWeight: '800', fontSize: '0.75rem', letterSpacing: '1px', 
            textTransform: 'uppercase', marginBottom: '2rem', width: 'fit-content'
          }}>
            <Compass size={16} /> RESEARCH EXPLORER
          </div>
          
          {/* Main Title */}
          <h2 style={{ fontSize: '2.5rem', fontWeight: '900', lineHeight: '1.2', color: '#0f172a', marginBottom: '1.5rem', letterSpacing: '-1px' }}>
            Explore. Connect.<br/>Discover <span style={{ color: '#2563eb' }}>Possibilities.</span>
          </h2>
          
          {/* Description */}
          <p style={{ color: '#475569', fontSize: '1rem', marginBottom: '2.5rem', lineHeight: '1.6' }}>
            An interactive way to explore connections between research areas, people and projects across disciplines.
          </p>
          
          {/* Primary CTA */}
          <button style={{ 
            background: 'linear-gradient(to right, #2563eb, #6366f1)', 
            color: 'white', border: 'none', padding: '0.85rem 1.5rem', 
            borderRadius: '8px', fontSize: '1rem', fontWeight: '700',
            display: 'flex', alignItems: 'center', gap: '0.75rem',
            boxShadow: '0 8px 20px rgba(37,99,235,0.25)',
            cursor: 'pointer', marginBottom: '3rem', width: 'fit-content'
          }}>
            <Share2 size={18} /> Explore Interactive Map <ArrowRight size={18} />
          </button>

          {/* Uniting Ideas Block */}
          <div style={{ display: 'flex', gap: '1rem', marginTop: 'auto', background: '#f8fafc', padding: '1.5rem', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#8b5cf6', boxShadow: '0 4px 10px rgba(0,0,0,0.05)', flexShrink: 0 }}>
              <Users size={24} />
            </div>
            <div>
              <div style={{ fontWeight: '800', color: '#0f172a', marginBottom: '0.25rem' }}>Uniting ideas. Building impact.</div>
              <div style={{ fontSize: '0.85rem', color: '#64748b', lineHeight: '1.5' }}>Discover how research areas collaborate to solve real-world challenges.</div>
            </div>
          </div>

        </div>
      </ScrollReveal>
      
      {/* Center Visualization Area */}
      <ScrollReveal variant="scaleUp" delay={0.2} style={{ flex: 1, display: 'flex', position: 'relative' }}>
        <div className="map-center" style={{ flex: 1, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '600px', minWidth: '600px', width: '100%', background: '#fafbfc' }}>
          
          {/* SVG Connections */}
          <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 1 }}>
            {/* Orbital Rings */}
            <circle cx="50%" cy="50%" r="20%" fill="none" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4 4" />
            <circle cx="50%" cy="50%" r="35%" fill="none" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4 4" />
            
            {/* Radial Lines to Nodes */}
            {mapNodes.map((node) => (
              <g key={`line-${node.id}`}>
                <line x1="50%" y1="50%" x2={node.left} y2={node.top} stroke={node.color} strokeWidth="1.5" strokeOpacity="0.3" strokeDasharray="5 5" />
                {/* Connection point dots */}
                <circle cx={node.left} cy={node.top} r="4" fill={node.color} />
              </g>
            ))}
            {/* Extra random decorative nodes */}
            <circle cx="25%" cy="30%" r="3" fill="#3b82f6" opacity="0.4" />
            <circle cx="75%" cy="25%" r="5" fill="#8b5cf6" opacity="0.3" />
            <circle cx="30%" cy="70%" r="4" fill="#10b981" opacity="0.5" />
            <circle cx="70%" cy="80%" r="3" fill="#f43f5e" opacity="0.4" />
          </svg>

          {/* Orbiting Nodes */}
          {mapNodes.map((node) => (
            <div className="map-node" key={`node-${node.id}`} style={{
              position: 'absolute', top: node.top, left: node.left,
              transform: 'translate(-50%, -50%)', zIndex: 2,
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem',
              animation: `float ${3 + node.id * 0.5}s ease-in-out infinite alternate`
            }}>
              <div style={{
                width: '64px', height: '64px', borderRadius: '50%',
                background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: `0 8px 20px ${node.color}20`, border: `2px solid ${node.color}40`,
                color: node.color, cursor: 'pointer', transition: 'transform 0.2s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                <node.icon size={28} strokeWidth={1.5} />
              </div>
              <div className="map-node-label" style={{ fontSize: '0.75rem', fontWeight: '700', color: node.color, textAlign: 'center', background: 'white', padding: '0.25rem 0.5rem', borderRadius: '4px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
                {node.label}
              </div>
            </div>
          ))}

          {/* Core Node: AI & Data Science */}
          <div style={{
            position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
            width: '180px', height: '180px', borderRadius: '50%',
            background: 'linear-gradient(135deg, #1e40af, #3b82f6)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
            color: 'white', boxShadow: '0 0 60px rgba(37,99,235,0.4)',
            border: '4px solid rgba(255,255,255,0.2)', zIndex: 3, cursor: 'pointer',
            animation: 'pulseCore 4s ease-in-out infinite'
          }}>
            <Brain size={48} strokeWidth={1.5} />
            <div style={{ fontWeight: '800', fontSize: '1rem', textAlign: 'center', lineHeight: '1.2' }}>AI & <br/>Data Science</div>
          </div>

        </div>
      </ScrollReveal>
      
      {/* Right Content Panel (Stats Card) */}
      <ScrollReveal variant="fadeRight" delay={0.4} style={{ display: 'flex', zIndex: 10, alignSelf: 'center', margin: '3rem 5rem 3rem 0', flexShrink: 0 }}>
        <div className="map-right" style={{ 
          width: '280px', 
          background: 'white', 
          borderRadius: '20px', 
          padding: '2rem 1.5rem', 
          boxShadow: '0 20px 50px rgba(0,0,0,0.08)', 
          border: '1px solid var(--border)', 
          display: 'flex', 
          flexDirection: 'column', 
          height: 'fit-content'
        }}>
        
        <h4 style={{ color: '#2563eb', fontSize: '0.75rem', fontWeight: '800', marginBottom: '2rem', letterSpacing: '1px' }}>
          AI & DATA SCIENCE
        </h4>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem 1rem', marginBottom: 'auto' }}>
          {/* Stat 1 */}
          <div>
            <Folder size={24} color="#3b82f6" strokeWidth={1.5} style={{ marginBottom: '0.5rem' }} />
            <div style={{ fontSize: '1.75rem', fontWeight: '900', color: '#0f172a', lineHeight: '1' }}>48</div>
            <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: '600', marginTop: '0.25rem' }}>Projects</div>
          </div>
          {/* Stat 2 */}
          <div>
            <Users size={24} color="#3b82f6" strokeWidth={1.5} style={{ marginBottom: '0.5rem' }} />
            <div style={{ fontSize: '1.75rem', fontWeight: '900', color: '#0f172a', lineHeight: '1' }}>72</div>
            <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: '600', marginTop: '0.25rem' }}>Researchers</div>
          </div>
          {/* Stat 3 */}
          <div>
            <FileText size={24} color="#3b82f6" strokeWidth={1.5} style={{ marginBottom: '0.5rem' }} />
            <div style={{ fontSize: '1.75rem', fontWeight: '900', color: '#0f172a', lineHeight: '1' }}>320+</div>
            <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: '600', marginTop: '0.25rem' }}>Publications</div>
          </div>
          {/* Stat 4 */}
          <div>
            <FlaskConical size={24} color="#3b82f6" strokeWidth={1.5} style={{ marginBottom: '0.5rem' }} />
            <div style={{ fontSize: '1.75rem', fontWeight: '900', color: '#0f172a', lineHeight: '1' }}>8</div>
            <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: '600', marginTop: '0.25rem' }}>Labs</div>
          </div>
        </div>
        
        <div style={{ marginTop: '2rem', borderTop: '1px solid #e2e8f0', paddingTop: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer', color: '#0f172a' }}
             onMouseEnter={(e) => e.currentTarget.style.color = '#2563eb'}
             onMouseLeave={(e) => e.currentTarget.style.color = '#0f172a'}>
          <span style={{ fontSize: '0.85rem', fontWeight: '700' }}>Explore all research<br/>in this area</span>
          <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(37,99,235,0.1)', color: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ArrowRight size={16} />
          </div>
        </div>
      </div>
      </ScrollReveal>

      {/* Floating Vertical Controls */}
      <div className="map-controls" style={{ position: 'absolute', right: '1.5rem', top: '50%', transform: 'translateY(-50%)', display: 'flex', flexDirection: 'column', gap: '0.5rem', background: 'white', padding: '0.5rem', borderRadius: '100px', boxShadow: '0 10px 25px rgba(0,0,0,0.05)', border: '1px solid var(--border)', zIndex: 10 }}>
        <button style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'transparent', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b', cursor: 'pointer', transition: 'background 0.2s' }} onMouseEnter={e => e.currentTarget.style.background = '#f1f5f9'} onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
          <Search size={20} />
        </button>
        <button style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'transparent', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b', cursor: 'pointer', transition: 'background 0.2s' }} onMouseEnter={e => e.currentTarget.style.background = '#f1f5f9'} onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
          <Filter size={20} />
        </button>
        <button style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'transparent', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b', cursor: 'pointer', transition: 'background 0.2s' }} onMouseEnter={e => e.currentTarget.style.background = '#f1f5f9'} onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
          <LayoutGrid size={20} />
        </button>
      </div>

      {/* Inject Keyframe Animations & Media Queries */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes float {
          0% { transform: translate(-50%, -50%) translateY(0px); }
          100% { transform: translate(-50%, -50%) translateY(-15px); }
        }
        @keyframes pulseCore {
          0% { box-shadow: 0 0 60px rgba(37,99,235,0.4); }
          50% { box-shadow: 0 0 90px rgba(37,99,235,0.7); }
          100% { box-shadow: 0 0 60px rgba(37,99,235,0.4); }
        }
        @media (max-width: 1200px) {
          .map-container {
            flex-direction: column !important;
          }
          .map-left {
            flex: none !important;
            width: 100% !important;
            padding: 2rem !important;
            border-bottom: 1px solid #e2e8f0;
          }
          .map-center {
            min-height: 450px !important;
            min-width: 100% !important;
            width: 100% !important;
          }
          .map-right {
            position: static !important;
            width: 100% !important;
            margin: 0 !important;
            border-radius: 0 0 24px 24px !important;
            box-shadow: none !important;
            border: none !important;
            border-top: 1px solid #e2e8f0 !important;
            padding: 2rem !important;
          }
          .map-controls {
            display: none !important;
          }
          .map-node {
            transform: translate(-50%, -50%) scale(0.8) !important;
          }
          .map-node-label {
            font-size: 0.65rem !important;
          }
        }
      `}} />

    </div>
  );
};
