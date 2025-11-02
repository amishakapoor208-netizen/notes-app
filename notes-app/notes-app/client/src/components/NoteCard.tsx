import React from 'react';

interface NoteCardProps {
    title: string;
    content: string;
    onEdit: () => void;
    onDelete: () => void;
}

const NoteCard: React.FC<NoteCardProps> = ({ title, content, onEdit, onDelete }) => {
    return (
        <div className="note-card">
            <h3>{title}</h3>
            <p>{content}</p>
            <div className="note-card-actions">
                <button onClick={onEdit}>Edit</button>
                <button onClick={onDelete}>Delete</button>
            </div>
        </div>
    );
};

export default NoteCard;