import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { useNotes } from '../context/NotesContext';

const Header: React.FC = () => {
  const { toggleTheme, theme } = useTheme();
  const { searchTerm, setSearchTerm, exportNotes, clearNotes, setSelectedNote } = useNotes() as any;

  return (
    <header className="header">
      <div className="header-inner">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <h1 className="brand">Notes</h1>
          <input className="search" placeholder="Search notes..." aria-label="Search notes" value={searchTerm || ''} onChange={(e) => setSearchTerm && setSearchTerm(e.target.value)} />
        </div>
        <div className="header-actions">
          <button className="new-note" onClick={() => setSelectedNote && setSelectedNote(null)}>+ New</button>
          <button title="Export" onClick={() => exportNotes && exportNotes()} className="ghost">Export</button>
          <button title="Clear all" onClick={() => clearNotes && clearNotes()} className="ghost">Clear</button>
          <button onClick={toggleTheme} aria-label="Toggle theme" className="ghost">{theme === 'light' ? '🌙' : '☀️'}</button>
        </div>
      </div>
    </header>
  );
};

export default Header;