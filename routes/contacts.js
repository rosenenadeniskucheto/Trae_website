const express = require('express');

module.exports = function(getPool) {
    const router = express.Router();

    router.post('/', async (req, res) => {
        const { name, email, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({ message: 'All fields are required.' });
        }

        try {
            const pool = getPool();
            if (!pool) return res.status(503).json({ message: 'Database unavailable.' });

            const [result] = await pool.execute(
                'INSERT INTO contact_submissions (name, email, message) VALUES (?, ?, ?)',
                [name, email, message]
            );
            res.status(201).json({ message: 'Message received. Thank you!', submissionId: result.insertId });
        } catch (error) {
            console.error('Error saving contact submission:', error);
            res.status(500).json({ message: 'Internal Server Error' });
        }
    });

    return router;
};
