const mysql = require('mysql2');
require('dotenv').config();

// A pool reconnects by itself if the database restarts.
module.exports = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    dateStrings: true // keep match dates as plain dates, so time zones cannot shift them
});
