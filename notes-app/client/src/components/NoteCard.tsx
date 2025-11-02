import React from 'react';
import { Note } from '../types';

interface NoteCardProps {
    note: Note;
    onEdit?: (note: Note) => void;
    onDelete?: (id: string) => void;
}

const NoteCard: React.FC<NoteCardProps> = ({ note, onEdit, onDelete }) => {
    return (
        <div className="note-card">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <h3 style={{ margin: 0 }}>{note.title}</h3>
                            <div style={{ display: 'flex', gap: 8 }}>
                                <button onClick={() => onEdit && onEdit(note)} aria-label={`Edit ${note.title}`} title="Edit">✏️</button>
                                <button onClick={() => onDelete && onDelete(note.id)} aria-label={`Delete ${note.title}`} title="Delete">🗑️</button>
                            </div>
                        </div>
                        <p style={{ marginTop: 8 }}>{note.content}</p>
                        {note.pinned ? <div style={{ marginTop: 8, fontSize: 12, color: 'var(--muted)' }}>📌 Pinned</div> : null}
            <div className="note-card-actions">
                
            </div>
        </div>
    );
};

export default NoteCard;