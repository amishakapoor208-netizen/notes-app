import { Router } from 'express';
import NotesController from '../controllers/notesController';

const router = Router();
const notesController = new NotesController();

router.get('/', notesController.getAllNotes.bind(notesController));
router.post('/', notesController.createNote.bind(notesController));
router.get('/:id', notesController.getNoteById.bind(notesController));
router.put('/:id', notesController.updateNote.bind(notesController));
router.delete('/:id', notesController.deleteNote.bind(notesController));

export default router;