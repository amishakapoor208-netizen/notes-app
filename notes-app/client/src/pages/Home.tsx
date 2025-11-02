import React from 'react';
import NoteCard from '../components/NoteCard';
import NoteEditor from '../components/NoteEditor';
import { useNotes } from '../context/NotesContext';
import './Home.css';

const Home: React.FC = () => {
    const { notes, deleteNote, dbConnected, dbError } = useNotes();

    const handleSave = () => {
        // local hook already persists; no-op or could show a toast
    };

    return (
        <div className="home-container">
            <h1>Your Notes</h1>
            {dbError ? (
                <div className="db-error" style={{ border: '1px solid #f87171', padding: 10, borderRadius: 8, background: '#fff7f7', color: '#7f1d1d', marginBottom: 12 }}>
                    {dbError}
                </div>
            ) : dbConnected ? (
                <div className="db-ok" style={{ border: '1px solid #34d399', padding: 8, borderRadius: 8, background: '#f0fdf4', color: '#064e3b', marginBottom: 12 }}>
                    Connected to database (server sync enabled)
                </div>
            ) : null}

            <NoteEditor onSave={handleSave} />
            <div className="notes-list">
                {notes.map((note) => (
                    <NoteCard key={note.id} note={note} onDelete={deleteNote} />
                ))}
            </div>
        </div>
    );
};

export default Home;