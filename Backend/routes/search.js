import express from 'express';
import { searchLeads, CATEGORIES } from '../services/google.js';
import Lead from '../models/Lead.js';

const router = express.Router();

// GET /api/search/categories — returns full category list for the frontend dropdown
router.get('/categories', (req, res) => {
    res.json({ success: true, data: CATEGORIES });
});

// POST /api/search — run a live search
router.post('/', async (req, res) => {
    try {
        const { category, city, radius = 10 } = req.body;

        if (!category || !city) {
            return res.status(400).json({ error: 'Category and city are required' });
        }

        const radiusKm = Math.min(Math.max(parseInt(radius, 10) || 10, 1), 100); // clamp 1-100 km
        const results = await searchLeads(category, city, radiusKm);

        const savedLeads = [];
        for (const leadData of results) {
            try {
                const savedLead = await Lead.findOneAndUpdate(
                    { placeId: leadData.placeId },
                    { $set: leadData },
                    { new: true, upsert: true }
                );
                savedLeads.push(savedLead);
            } catch (err) {
                console.warn("⚠️ DB save failed, returning raw lead...", err.message);
                savedLeads.push(leadData);
            }
        }

        res.json({ success: true, count: savedLeads.length, data: savedLeads });

    } catch (error) {
        console.error('Search Route Error:', error.message);
        res.status(500).json({ error: error.message || 'Failed to search for businesses.' });
    }
});

export default router;
