import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export const SectionHeading = ({ sub, title, linkText }) => {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2rem' }}>
      <div>
        <div style={{ color: 'var(--primary)', fontWeight: '600', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '0.5rem' }}>{sub}</div>
        <h2 style={{ fontSize: '2.5rem', fontWeight: '800', color: '#1e293b', margin: 0 }}>{title}</h2>
      </div>
      {linkText && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <a href="#" style={{ color: 'var(--primary)', fontWeight: '600', fontSize: '0.95rem' }}>{linkText}</a>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button style={{ width: '36px', height: '36px', borderRadius: '50%', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}><ArrowLeft size={16} /></button>
            <button style={{ width: '36px', height: '36px', borderRadius: '50%', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}><ArrowRight size={16} /></button>
          </div>
        </div>
      )}
    </div>
  );
};
