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
            <h3>{note.title}</h3>
            <p>{note.content}</p>
            <div className="note-card-actions">
                                <button onClick={() => onEdit && onEdit(note)} aria-label={`Edit ${note.title}`}>
                                    ✏️ Edit
                                </button>
                                <button onClick={() => onDelete && onDelete(note.id)} aria-label={`Delete ${note.title}`}>
                                    🗑️ Delete
                                </button>
            </div>
        </div>
    );
};

export default NoteCard;