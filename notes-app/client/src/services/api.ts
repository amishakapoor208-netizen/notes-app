import axios from 'axios';
import { Note } from '../types';

const API_URL = 'http://localhost:5000/api/notes';

export const fetchNotes = async (): Promise<Note[]> => {
    const response = await axios.get(API_URL);
    return response.data as Note[];
};

export const createNote = async (note: Partial<Note>): Promise<Note> => {
    const response = await axios.post(API_URL, note);
    return response.data as Note;
};

export const updateNote = async (id: string, updatedNote: Partial<Note>): Promise<Note> => {
    const response = await axios.put(`${API_URL}/${id}`, updatedNote);
    return response.data as Note;
};

export const deleteNote = async (id: string): Promise<void> => {
    await axios.delete(`${API_URL}/${id}`);
};

export const checkHealth = async (): Promise<{ dbConnected: boolean }> => {
    const resp = await axios.get('http://localhost:5000/api/health');
    return resp.data;
};