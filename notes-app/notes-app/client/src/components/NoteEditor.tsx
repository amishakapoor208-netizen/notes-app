import React, { useEffect, useState } from 'react';
import { Note } from '../types';
import { createNote, updateNote } from '../services/api';

interface NoteEditorProps {
  note?: Note;
  onSave: () => void;
}

const NoteEditor: React.FC<NoteEditorProps> = ({ note, onSave }) => {
  const [title, setTitle] = useState<string>(note ? note.title : '');
  const [content, setContent] = useState<string>(note ? note.content : '');

  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setContent(note.content);
    }
  }, [note]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newNote = { title, content };

    if (note) {
      await updateNote(note._id, newNote);
    } else {
      await createNote(newNote);
    }

    onSave();
  };

  return (
    <form onSubmit={handleSubmit} className="note-editor">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Note Title"
        required
      />
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Note Content"
        required
      />
      <button type="submit">{note ? 'Update Note' : 'Create Note'}</button>
    </form>
  );
};

export default NoteEditor;