// Schedule page - shows upcoming matches
import React, { useState, useEffect } from 'react';
import { matchesAPI } from '../services/api';
import './Schedule.css';

function Schedule() {
    const [matches, setMatches] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMatches = async () => {
            try {
                const data = await matchesAPI.getUpcomingMatches();
                setMatches(data);
                setLoading(false);
            } catch (error) {
                console.log('Error loading schedule:', error);
                setLoading(false);
            }
        };
        
        fetchMatches();
    }, []);

    if (loading) return <div className="loading">Loading schedule...</div>;

    return (
        <div className="schedule-page">
            <div className="page-header">
                <h1>📅 Match Schedule</h1>
                <p>Upcoming basketball games</p>
            </div>

            {matches.length === 0 ? (
                <div className="no-matches">No upcoming matches scheduled</div>
            ) : (
                <div className="schedule-list">
                    {matches.map(match => (
                        <div key={match.id} className="schedule-card">
                            <div className="schedule-date">
                                <div className="date-day">
                                    {new Date(match.match_date + 'T00:00').toLocaleDateString('en-US', { weekday: 'short' })}
                                </div>
                                <div className="date-number">
                                    {new Date(match.match_date + 'T00:00').getDate()}
                                </div>
                                <div className="date-month">
                                    {new Date(match.match_date + 'T00:00').toLocaleDateString('en-US', { month: 'short' })}
                                </div>
                            </div>

                            <div className="schedule-match">
                                <div className="schedule-teams">
                                    <span className="home-team">{match.home_team_name}</span>
                                    <span className="vs-badge">VS</span>
                                    <span className="away-team">{match.away_team_name}</span>
                                </div>
                                <div className="schedule-details">
                                    <span>📍 {match.venue}</span>
                                    <span>🕐 {match.match_time}</span>
                                </div>
                            </div>

                            <div className="schedule-status">
                                <span className="status-upcoming">Upcoming</span>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Schedule;