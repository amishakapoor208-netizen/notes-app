import { Request, Response } from 'express';
import Note from '../models/Note';

class NotesController {
    async getAllNotes(req: Request, res: Response) {
        try {
            const notes = await Note.find();
            res.status(200).json(notes);
        } catch (error) {
            res.status(500).json({ message: 'Error fetching notes', error });
        }
    }

    async createNote(req: Request, res: Response) {
        const { title, content } = req.body;
        const newNote = new Note({ title, content });

        try {
            const savedNote = await newNote.save();
            res.status(201).json(savedNote);
        } catch (error) {
            res.status(500).json({ message: 'Error creating note', error });
        }
    }

    async updateNote(req: Request, res: Response) {
        const { id } = req.params;
        const { title, content } = req.body;

        try {
            const updatedNote = await Note.findByIdAndUpdate(id, { title, content }, { new: true });
            if (!updatedNote) {
                return res.status(404).json({ message: 'Note not found' });
            }
            res.status(200).json(updatedNote);
        } catch (error) {
            res.status(500).json({ message: 'Error updating note', error });
        }
    }

    async deleteNote(req: Request, res: Response) {
        const { id } = req.params;

        try {
            const deletedNote = await Note.findByIdAndDelete(id);
            if (!deletedNote) {
                return res.status(404).json({ message: 'Note not found' });
            }
            res.status(200).json({ message: 'Note deleted successfully' });
        } catch (error) {
            res.status(500).json({ message: 'Error deleting note', error });
        }
    }
}

export default new NotesController();