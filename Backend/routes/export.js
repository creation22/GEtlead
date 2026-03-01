import express from 'express';
import { Parser } from 'json2csv';

const router = express.Router();

router.post('/csv', async (req, res) => {
    try {
        const { leads } = req.body;

        if (!leads || !Array.isArray(leads) || leads.length === 0) {
            return res.status(400).json({ error: 'No leads provided for export' });
        }

        const fields = ['name', 'address', 'phone', 'email', 'website', 'rating', 'city', 'type'];
        const json2csvParser = new Parser({ fields });
        const csv = json2csvParser.parse(leads);

        res.header('Content-Type', 'text/csv');
        res.attachment('leads.csv');
        return res.send(csv);

    } catch (error) {
        console.error('CSV Export error:', error);
        res.status(500).json({ error: 'Failed to export CSV' });
    }
});

export default router;
