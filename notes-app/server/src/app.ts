import express from 'express';
import bodyParser from 'body-parser';
import { setRoutes } from './routes/notes';
import connectDB, { isDbConnected } from './utils/db';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Connect to MongoDB (non-fatal)
connectDB();

// Health route to expose DB status
app.get('/api/health', (req, res) => {
    try {
        const dbConnected = isDbConnected();
        res.json({ dbConnected });
    } catch (err) {
        res.status(500).json({ dbConnected: false });
    }
});

// Set up routes
setRoutes(app);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});