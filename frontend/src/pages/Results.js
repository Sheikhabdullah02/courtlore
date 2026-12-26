// Results page - shows completed match scores
import React, { useState, useEffect } from 'react';
import { matchesAPI } from '../services/api';
import './Results.css';

function Results() {
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchResults = async () => {
            try {
                const data = await matchesAPI.getCompletedMatches();
                setResults(data);
                setLoading(false);
            } catch (error) {
                console.log('Error loading results:', error);
                setLoading(false);
            }
        };
        
        fetchResults();
    }, []);

    if (loading) return <div className="loading">Loading results...</div>;

    return (
        <div className="results-page">
            <div className="page-header">
                <h1>🏆 Match Results</h1>
                <p>Recent completed games and scores</p>
            </div>

            <div className="results-list">
                {results.map(match => {
                    const homeWon = match.home_score > match.away_score;
                    
                    return (
                        <div key={match.id} className="result-card">
                            <div className="result-date">
                                {new Date(match.match_date + 'T00:00').toLocaleDateString('en-US', {
                                    weekday: 'long',
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric'
                                })}
                            </div>

                            <div className="result-teams">
                                <div className={`result-team ${homeWon ? 'winner' : 'loser'}`}>
                                    <span className="result-team-name">{match.home_team_name}</span>
                                    <span className="result-score">{match.home_score}</span>
                                    {homeWon && <span className="winner-badge">W</span>}
                                </div>

                                <div className="result-divider">
                                    <span>FINAL</span>
                                </div>

                                <div className={`result-team ${!homeWon ? 'winner' : 'loser'}`}>
                                    <span className="result-team-name">{match.away_team_name}</span>
                                    <span className="result-score">{match.away_score}</span>
                                    {!homeWon && <span className="winner-badge">W</span>}
                                </div>
                            </div>

                            <div className="result-venue">📍 {match.venue}</div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default Results;