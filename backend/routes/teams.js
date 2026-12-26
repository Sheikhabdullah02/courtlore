const express = require('express');
const router = express.Router();
const db = require('../db');

// GET all teams - with optional conference filter
router.get('/', (req, res) => {
    const { conference } = req.query;
    
    let query = 'SELECT * FROM teams';
    let params = [];
    
    if (conference && conference !== 'all') {
        query += ' WHERE conference = ?';
        params.push(conference);
    }
    
    query += ' ORDER BY wins DESC';
    
    db.query(query, params, (error, results) => {
        if (error) {
            console.log('Error getting teams:', error);
            res.status(500).json({ error: 'Failed to get teams' });
        } else {
            res.json(results);
        }
    });
});

// GET one team by ID with players
router.get('/:id', (req, res) => {
    const teamId = req.params.id;
    const query = 'SELECT * FROM teams WHERE id = ?';
    
    db.query(query, [teamId], (error, results) => {
        if (error) {
            res.status(500).json({ error: 'Failed to get team' });
        } else if (results.length === 0) {
            res.status(404).json({ error: 'Team not found' });
        } else {
            res.json(results[0]);
        }
    });
});

// GET team statistics summary
router.get('/stats/summary', (req, res) => {
    const query = `
        SELECT 
            conference,
            COUNT(*) as total_teams,
            SUM(wins) as total_wins,
            SUM(losses) as total_losses,
            MAX(wins) as most_wins
        FROM teams
        GROUP BY conference
    `;
    
    db.query(query, (error, results) => {
        if (error) {
            res.status(500).json({ error: 'Failed to get stats' });
        } else {
            res.json(results);
        }
    });
});

module.exports = router;
