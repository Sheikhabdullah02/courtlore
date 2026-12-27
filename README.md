# Courtlore: a basketball league website in React and MySQL

A basketball league site. It shows teams and rosters, player averages, upcoming fixtures and past results, all read from a MySQL database.

![Player averages with scoring leaders and filters](screenshot.png)

## What it does

- **Home:** next games, scoring leaders, recent results and the standings.
- **Teams:** search by name or city, filter by conference, and click a team to see its players.
- **Players:** leaders in points, assists and rebounds, with search and a position filter.
- **Schedule and results:** dates, venues and final scores.

The server is Express and only reads from the database. It also serves the React site, so one program runs everything.

## Run it

You need Node.js 20 or newer and MySQL or MariaDB.

Create the database and its sample data:

```bash
mysql -u root -p < database/setup.sql
```

Copy the settings file, then put your database login in it:

```bash
cp backend/.env.example backend/.env
```

Build the site:

```bash
cd frontend && npm ci && npm run build
```

Start the server, then open http://localhost:5000:

```bash
cd backend && npm ci && npm start
```

## Limits

- The team and player names are real, but the records, scores and averages are sample data. Don't use them as statistics.
- "Upcoming" is a label stored with each match. The sample fixtures are from early 2025, so they are in the past.
- There is no page for adding or editing data. Change it in the database.
