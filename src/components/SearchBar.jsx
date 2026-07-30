import React from 'react';
import { Search, ChevronDown } from 'lucide-react';

const SearchBar = () => {
  return (
    <div style={{ 
      position: 'absolute', 
      bottom: '-30px', 
      left: '50%', 
      transform: 'translateX(-50%)', 
      width: '80%', 
      maxWidth: '900px',
      background: 'white', 
      borderRadius: '0.75rem', 
      padding: '1rem', 
      display: 'flex', 
      alignItems: 'center', 
      gap: '1rem',
      boxShadow: '0 10px 25px rgba(0,0,0,0.1)' 
    }}>
      <Search size={20} className="text-muted" style={{ marginLeft: '0.5rem' }} />
      <input 
        type="text" 
        placeholder="Search for researchers, projects, publications, labs and more..." 
        style={{ flex: 1, border: 'none', outline: 'none', fontSize: '1rem' }}
      />
      <div style={{ width: '1px', height: '24px', background: 'var(--border)' }}></div>
      <div className="flex items-center gap-2 cursor-pointer text-muted" style={{ padding: '0 1rem' }}>
        <span>All Categories</span>
        <ChevronDown size={16} />
      </div>
      <button style={{ 
        width: '40px', height: '40px', 
        borderRadius: '50%', 
        background: 'var(--secondary)', 
        color: 'white', 
        display: 'flex', alignItems: 'center', justifyContent: 'center' 
      }}>
        <Search size={18} />
      </button>
    </div>
  );
};

export default SearchBar;
