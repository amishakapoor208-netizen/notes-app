import React, { useEffect, useState } from 'react';
import { Note } from '../types';
import { useNotes } from '../context/NotesContext';

interface NoteEditorProps {
  note?: Note;
  onSave?: () => void;
}

const NoteEditor: React.FC<NoteEditorProps> = ({ note, onSave }) => {
  const { addNote, updateNote } = useNotes();
  const [isSubmitting, setIsSubmitting] = useState(false);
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
    if (isSubmitting) return;
    setIsSubmitting(true);
    const newNote: Partial<Note> = { title, content };

    if (note) {
      updateNote({ ...newNote, id: note.id });
    } else {
      addNote(newNote);
    }

    if (onSave) onSave();
    // small debounce to avoid double-submit from rapid clicks
    setTimeout(() => setIsSubmitting(false), 300);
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
      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Saving...' : note ? 'Update Note' : 'Create Note'}
      </button>
    </form>
  );
};

export default NoteEditor;