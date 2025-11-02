import React, { useEffect } from 'react';
import NoteCard from '../components/NoteCard';
import NoteEditor from '../components/NoteEditor';
import useLocalNotes from '../hooks/useLocalNotes';
import './Home.css';

const Home: React.FC = () => {
    const { notes, fetchNotes } = useLocalNotes();

    useEffect(() => {
        fetchNotes();
    }, [fetchNotes]);

    return (
        <div className="home-container">
            <h1>Your Notes</h1>
            <NoteEditor />
            <div className="notes-list">
                {notes.map(note => (
                    <NoteCard key={note.id} note={note} />
                ))}
            </div>
        </div>
    );
};

export default Home;