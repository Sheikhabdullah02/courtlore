// Main server file - this is where everything starts
const path = require('path');
const express = require('express');
require('dotenv').config();

// Import our route files
const teamsRoutes = require('./routes/teams');
const playersRoutes = require('./routes/players');
const matchesRoutes = require('./routes/matches');

// Create the express app
const app = express();

// Routes - these handle different URLs
app.use('/api/teams', teamsRoutes);
app.use('/api/players', playersRoutes);
app.use('/api/matches', matchesRoutes);

// Everything else is the built React site. Unknown addresses get its first page, which picks the right view.
const site = path.join(__dirname, '../frontend/build');
app.use(express.static(site));
app.get(/^\/(?!api\/)/, (req, res) => res.sendFile('index.html', { root: site }));

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`Visit: http://localhost:${PORT}`);
});
