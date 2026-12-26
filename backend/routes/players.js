const express = require('express');
const router = express.Router();
const db = require('../db');

// GET all players with team info
router.get('/', (req, res) => {
    const { position } = req.query;
    
    let query = `
        SELECT 
            players.*,
            teams.team_name,
            teams.city,
            teams.conference
        FROM players
        LEFT JOIN teams ON players.team_id = teams.id
    `;
    
    let params = [];
    
    if (position && position !== 'all') {
        query += ' WHERE players.position = ?';
        params.push(position);
    }
    
    query += ' ORDER BY players.points_per_game DESC';
    
    db.query(query, params, (error, results) => {
        if (error) {
            console.log('Error getting players:', error);
            res.status(500).json({ error: 'Failed to get players' });
        } else {
            res.json(results);
        }
    });
});

// GET top scoring leaders
router.get('/leaders/scoring', (req, res) => {
    const query = `
        SELECT 
            players.*,
            teams.team_name
        FROM players
        LEFT JOIN teams ON players.team_id = teams.id
        ORDER BY players.points_per_game DESC
        LIMIT 5
    `;
    
    db.query(query, (error, results) => {
        if (error) {
            res.status(500).json({ error: 'Failed to get leaders' });
        } else {
            res.json(results);
        }
    });
});

// GET top assist leaders
router.get('/leaders/assists', (req, res) => {
    const query = `
        SELECT 
            players.*,
            teams.team_name
        FROM players
        LEFT JOIN teams ON players.team_id = teams.id
        ORDER BY players.assists_per_game DESC
        LIMIT 5
    `;
    
    db.query(query, (error, results) => {
        if (error) {
            res.status(500).json({ error: 'Failed to get leaders' });
        } else {
            res.json(results);
        }
    });
});

// GET top rebound leaders
router.get('/leaders/rebounds', (req, res) => {
    const query = `
        SELECT 
            players.*,
            teams.team_name
        FROM players
        LEFT JOIN teams ON players.team_id = teams.id
        ORDER BY players.rebounds_per_game DESC
        LIMIT 5
    `;
    
    db.query(query, (error, results) => {
        if (error) {
            res.status(500).json({ error: 'Failed to get leaders' });
        } else {
            res.json(results);
        }
    });
});

// GET players by team
router.get('/team/:teamId', (req, res) => {
    const teamId = req.params.teamId;
    const query = `
        SELECT 
            players.*,
            teams.team_name
        FROM players
        LEFT JOIN teams ON players.team_id = teams.id
        WHERE players.team_id = ?
        ORDER BY players.points_per_game DESC
    `;
    
    db.query(query, [teamId], (error, results) => {
        if (error) {
            res.status(500).json({ error: 'Failed to get players' });
        } else {
            res.json(results);
        }
    });
});

// GET one player by ID
router.get('/:id', (req, res) => {
    const playerId = req.params.id;
    const query = `
        SELECT 
            players.*,
            teams.team_name,
            teams.city
        FROM players
        LEFT JOIN teams ON players.team_id = teams.id
        WHERE players.id = ?
    `;
    
    db.query(query, [playerId], (error, results) => {
        if (error) {
            res.status(500).json({ error: 'Failed to get player' });
        } else if (results.length === 0) {
            res.status(404).json({ error: 'Player not found' });
        } else {
            res.json(results[0]);
        }
    });
});

module.exports = router;