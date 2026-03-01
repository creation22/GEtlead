import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import connectDB from './db.js';

// Route imports
import searchRoutes from './routes/search.js';
import exportRoutes from './routes/export.js';

// Initialize env
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Global Middleware
app.use(cors()); // Allow frontend mapping
app.use(express.json()); // Allow REST JSON parsing

// Main Routes
app.use('/api/search', searchRoutes);
app.use('/api/export', exportRoutes);

// Database debug route (Helpful to verify Mongo connection working)
app.get('/api/leads', async (req, res) => {
    try {
        const { default: Lead } = await import('./models/Lead.js');
        const leads = await Lead.find().sort({ createdAt: -1 }).limit(10);
        res.json({
            success: true,
            count: leads.length,
            message: "Successfully loaded leads from MongoDB",
            data: leads
        });
    } catch (err) {
        console.error("Diagnostic Route Error:", err);
        res.status(500).send(err.message);
    }
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({ status: 'ok', message: 'API is running beautifully. ✅' });
});

// Start listening
app.listen(PORT, () => {
    console.log(`🚀 NodeJS server running successfully on http://127.0.0.1:${PORT}`);
});
