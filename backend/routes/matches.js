// This file handles all match-related requests
const express = require('express');
const router = express.Router();
const db = require('../db');

// GET all matches
// URL: http://localhost:5000/api/matches
router.get('/', (req, res) => {
    const query = `
        SELECT 
            matches.*,
            home.team_name AS home_team_name,
            home.city AS home_city,
            away.team_name AS away_team_name,
            away.city AS away_city
        FROM matches
        LEFT JOIN teams AS home ON matches.home_team_id = home.id
        LEFT JOIN teams AS away ON matches.away_team_id = away.id
        ORDER BY matches.match_date DESC
    `;
    
    db.query(query, (error, results) => {
        if (error) {
            console.log('Error getting matches:', error);
            res.status(500).json({ error: 'Failed to get matches' });
        } else {
            res.json(results);
        }
    });
});

// GET upcoming matches only
// URL: http://localhost:5000/api/matches/upcoming
router.get('/upcoming', (req, res) => {
    const query = `
        SELECT 
            matches.*,
            home.team_name AS home_team_name,
            home.city AS home_city,
            away.team_name AS away_team_name,
            away.city AS away_city
        FROM matches
        LEFT JOIN teams AS home ON matches.home_team_id = home.id
        LEFT JOIN teams AS away ON matches.away_team_id = away.id
        WHERE matches.status = 'upcoming'
        ORDER BY matches.match_date ASC
    `;
    
    db.query(query, (error, results) => {
        if (error) {
            res.status(500).json({ error: 'Failed to get upcoming matches' });
        } else {
            res.json(results);
        }
    });
});

// GET completed matches only
// URL: http://localhost:5000/api/matches/completed
router.get('/completed', (req, res) => {
    const query = `
        SELECT 
            matches.*,
            home.team_name AS home_team_name,
            home.city AS home_city,
            away.team_name AS away_team_name,
            away.city AS away_city
        FROM matches
        LEFT JOIN teams AS home ON matches.home_team_id = home.id
        LEFT JOIN teams AS away ON matches.away_team_id = away.id
        WHERE matches.status = 'completed'
        ORDER BY matches.match_date DESC
    `;
    
    db.query(query, (error, results) => {
        if (error) {
            res.status(500).json({ error: 'Failed to get completed matches' });
        } else {
            res.json(results);
        }
    });
});

// Export the router
module.exports = router;