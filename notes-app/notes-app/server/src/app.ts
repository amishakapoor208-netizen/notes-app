import express from 'express';
import mongoose from 'mongoose';
import bodyParser from 'body-parser';
import { setRoutes } from './routes/notes';
import { connectDB } from './utils/db';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Connect to MongoDB
connectDB();

// Set up routes
setRoutes(app);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});