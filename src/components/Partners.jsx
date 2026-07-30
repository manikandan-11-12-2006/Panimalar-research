import React from 'react';
import { Shield } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

export const Partners = () => {

  // Extracting the logos into a component so we can duplicate them for the infinite loop
  const LogoSet = () => (
    <React.Fragment>
      {/* MIT */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#0f172a' }}>
        <div style={{ display: 'flex', gap: '2px', height: '24px' }}>
          <div style={{ width: '6px', background: '#0f172a' }}></div>
          <div style={{ width: '6px', background: '#0f172a' }}></div>
          <div style={{ width: '6px', background: '#0f172a' }}></div>
        </div>
        <span style={{ fontWeight: '900', fontSize: '1.6rem', letterSpacing: '-1px', lineHeight: '1' }}>MIT</span>
      </div>

      {/* Stanford */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#1e293b' }}>
        <div style={{ 
          width: '24px', height: '24px', borderRadius: '50%', background: '#f1f5f9', 
          color: '#64748b', display: 'flex', alignItems: 'center', justifyContent: 'center', 
          fontWeight: '900', fontFamily: 'serif', fontSize: '1rem', fontStyle: 'italic'
        }}>S</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', fontFamily: 'Georgia, serif' }}>
          <span style={{ fontWeight: '700', fontSize: '1.4rem' }}>Stanford</span> 
          <span style={{ fontWeight: '400', fontSize: '0.9rem', color: '#64748b' }}>University</span>
        </div>
      </div>

      {/* Berkeley */}
      <div style={{ display: 'flex', flexDirection: 'column', color: '#1e3a8a', fontFamily: 'Georgia, serif', justifyContent: 'center' }}>
        <span style={{ fontWeight: '700', fontSize: '1.4rem', lineHeight: '1' }}>Berkeley</span>
        <span style={{ fontSize: '0.4rem', letterSpacing: '1px', color: '#64748b', textTransform: 'uppercase', marginTop: '0.2rem' }}>University of California</span>
      </div>

      {/* ETH */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#0f172a' }}>
        <span style={{ fontWeight: '900', fontSize: '1.3rem', fontStyle: 'italic' }}>ETH</span>
        <span style={{ fontWeight: '400', fontSize: '1.3rem', letterSpacing: '-0.5px' }}>zürich</span>
      </div>

      {/* NUS */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#1e3a8a' }}>
        <Shield size={24} color="#f59e0b" fill="#fef3c7" strokeWidth={1.5} />
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontWeight: '800', fontSize: '1.2rem', lineHeight: '1' }}>NUS</span>
          <span style={{ fontSize: '0.4rem', color: '#64748b', maxWidth: '50px', lineHeight: '1.2', marginTop: '0.1rem' }}>National University of Singapore</span>
        </div>
      </div>

      {/* Fraunhofer */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#0f172a' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
          <div style={{ width: '14px', height: '6px', background: '#10b981', transform: 'skewX(-20deg)' }}></div>
          <div style={{ width: '14px', height: '6px', background: '#34d399', transform: 'skewX(-20deg)' }}></div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
           <span style={{ fontWeight: '700', fontSize: '1.2rem', lineHeight: '1' }}>Fraunhofer</span>
           <span style={{ fontSize: '0.6rem', color: '#64748b', alignSelf: 'flex-end', marginTop: '0.1rem' }}>Institute</span>
        </div>
      </div>

      {/* Google */}
      <div style={{ color: '#1e293b', fontWeight: '600', fontSize: '1.3rem', letterSpacing: '-0.5px', display: 'flex', alignItems: 'center' }}>
        Google
      </div>

      {/* Microsoft */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#1e293b', fontWeight: '600', fontSize: '1.3rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2px' }}>
           <div style={{ width: '8px', height: '8px', background: '#f97316' }}></div>
           <div style={{ width: '8px', height: '8px', background: '#84cc16' }}></div>
           <div style={{ width: '8px', height: '8px', background: '#0ea5e9' }}></div>
           <div style={{ width: '8px', height: '8px', background: '#eab308' }}></div>
        </div>
        Microsoft
      </div>
    </React.Fragment>
  );

  return (
    <div style={{ position: 'relative', margin: '4rem 0', fontFamily: '"Outfit", "Poppins", sans-serif', width: '100%' }}>
      
      {/* Main Card Container */}
      <ScrollReveal variant="fadeUp" delay={0.1}>
        <div style={{ 
          width: '100%',
          background: 'white', 
          borderRadius: '24px', 
          padding: '3rem 0', 
          boxShadow: '0 10px 40px rgba(0,0,0,0.04)',
          border: '1px solid #f1f5f9',
          position: 'relative'
        }}>
          
          {/* Floating Top-Left Tag */}
          <div style={{ 
            position: 'absolute', 
            top: '-16px', 
            left: '3rem', 
            background: 'white', 
            padding: '0.4rem 1.25rem', 
            borderRadius: '100px', 
            color: '#3730a3', 
            fontSize: '0.75rem', 
            fontWeight: '800', 
            letterSpacing: '1px', 
            textTransform: 'uppercase',
            boxShadow: '0 8px 20px rgba(0,0,0,0.06)',
            border: '1px solid #e0e7ff',
            zIndex: 10
          }}>
            Our Global Partners
          </div>

          {/* Marquee Wrapper (this contains the overflow: hidden so the tag above is not clipped) */}
          <div className="marquee-wrapper" style={{ position: 'relative', width: '100%', overflow: 'hidden' }}>
            
            {/* Left and Right Gradient Masks for smooth fade in/out */}
            <div style={{ position: 'absolute', top: 0, left: 0, bottom: 0, width: '150px', background: 'linear-gradient(to right, white, transparent)', zIndex: 2, pointerEvents: 'none' }}></div>
            <div style={{ position: 'absolute', top: 0, right: 0, bottom: 0, width: '150px', background: 'linear-gradient(to left, white, transparent)', zIndex: 2, pointerEvents: 'none' }}></div>

            {/* Scrolling Track */}
            <div className="marquee-track" style={{ display: 'flex', width: 'fit-content', animation: 'trainLoop 35s linear infinite' }}>
              
              {/* Set 1 */}
              <div style={{ display: 'flex', gap: '6rem', paddingRight: '6rem', alignItems: 'center' }}>
                <LogoSet />
              </div>
              
              {/* Set 2 (Exact Duplicate for seamless loop) */}
              <div style={{ display: 'flex', gap: '6rem', paddingRight: '6rem', alignItems: 'center' }}>
                <LogoSet />
              </div>
              
            </div>
          </div>

        </div>
      </ScrollReveal>

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes trainLoop {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .marquee-wrapper:hover .marquee-track {
          animation-play-state: paused;
        }
      `}} />
    </div>
  );
};
