import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { matchesAPI, teamsAPI, playersAPI } from '../services/api';

function Home() {
    const [upcomingMatches, setUpcomingMatches] = useState([]);
    const [recentResults, setRecentResults] = useState([]);
    const [teams, setTeams] = useState([]);
    const [scoringLeaders, setScoringLeaders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [matchesData, resultsData, teamsData, leadersData] = await Promise.all([
                    matchesAPI.getUpcomingMatches(),
                    matchesAPI.getCompletedMatches(),
                    teamsAPI.getAllTeams(),
                    playersAPI.getScoringLeaders()
                ]);
                setUpcomingMatches(matchesData);
                setRecentResults(resultsData);
                setTeams(teamsData);
                setScoringLeaders(leadersData);
                setLoading(false);
            } catch (error) {
                console.log('Error:', error);
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) {
        return (
            <div style={{
                display:'flex',
                justifyContent:'center',
                alignItems:'center',
                height:'80vh',
                flexDirection:'column',
                gap:'20px'
            }}>
                <div style={{fontSize:'60px'}}>🏀</div>
                <div style={{fontSize:'24px', color:'#1a1a2e', fontWeight:'bold'}}>Loading Basketball Hub...</div>
            </div>
        );
    }

    return (
        <div>
            {/* Hero Banner */}
            <div style={{
                background:'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
                color:'white',
                textAlign:'center',
                padding:'90px 20px',
                position:'relative',
                overflow:'hidden'
            }}>
                <div style={{fontSize:'80px', marginBottom:'10px'}}>🏀</div>
                <h1 style={{
                    fontSize:'52px',
                    marginBottom:'15px',
                    color:'#f5a623',
                    textShadow:'2px 2px 4px rgba(0,0,0,0.3)'
                }}>
                    Basketball Hub
                </h1>
                <p style={{fontSize:'20px', marginBottom:'15px', color:'#cccccc', maxWidth:'600px', margin:'0 auto 30px'}}>
                    Your complete platform for basketball scores, teams, players and match schedules
                </p>
                <div style={{display:'flex', gap:'15px', justifyContent:'center', flexWrap:'wrap'}}>
                    <Link to="/schedule" style={{
                        padding:'14px 35px',
                        borderRadius:'30px',
                        textDecoration:'none',
                        fontSize:'16px',
                        fontWeight:'bold',
                        backgroundColor:'#f5a623',
                        color:'#1a1a2e',
                        transition:'all 0.3s'
                    }}>📅 View Schedule</Link>
                    <Link to="/teams" style={{
                        padding:'14px 35px',
                        borderRadius:'30px',
                        textDecoration:'none',
                        fontSize:'16px',
                        fontWeight:'bold',
                        backgroundColor:'transparent',
                        color:'white',
                        border:'2px solid white'
                    }}>🏀 Explore Teams</Link>
                    <Link to="/players" style={{
                        padding:'14px 35px',
                        borderRadius:'30px',
                        textDecoration:'none',
                        fontSize:'16px',
                        fontWeight:'bold',
                        backgroundColor:'transparent',
                        color:'white',
                        border:'2px solid #f5a623'
                    }}>🏃 View Players</Link>
                </div>
            </div>

            {/* Stats Bar */}
            <div style={{
                backgroundColor:'#f5a623',
                padding:'20px 30px',
                display:'flex',
                justifyContent:'center',
                gap:'60px',
                flexWrap:'wrap'
            }}>
                {[
                    { number: teams.length, label: 'Teams' },
                    { number: upcomingMatches.length, label: 'Upcoming Games' },
                    { number: recentResults.length, label: 'Games Played' },
                    { number: scoringLeaders.length > 0 ? scoringLeaders[0].player_name : '-', label: 'Top Scorer' }
                ].map((stat, i) => (
                    <div key={i} style={{textAlign:'center'}}>
                        <div style={{fontSize:'28px', fontWeight:'bold', color:'#1a1a2e'}}>{stat.number}</div>
                        <div style={{fontSize:'14px', color:'#1a1a2e', opacity:'0.8'}}>{stat.label}</div>
                    </div>
                ))}
            </div>

            {/* Main Content */}
            <div style={{padding:'40px 30px', maxWidth:'1300px', margin:'0 auto'}}>

                {/* Two Column Layout */}
                <div className="home-columns">

                    {/* Upcoming Matches */}
                    <div>
                        <h2 style={{
                            fontSize:'28px',
                            color:'#1a1a2e',
                            marginBottom:'20px',
                            borderLeft:'5px solid #f5a623',
                            paddingLeft:'15px'
                        }}>
                            📅 Upcoming Matches
                        </h2>
                        <div style={{display:'flex', flexDirection:'column', gap:'12px'}}>
                            {upcomingMatches.slice(0, 4).map(match => (
                                <div key={match.id} style={{
                                    background:'white',
                                    border:'2px solid #eeeeee',
                                    borderRadius:'10px',
                                    padding:'18px',
                                    display:'flex',
                                    alignItems:'center',
                                    gap:'15px',
                                    boxShadow:'0 2px 8px rgba(0,0,0,0.05)'
                                }}>
                                    <div style={{
                                        background:'#1a1a2e',
                                        color:'white',
                                        padding:'10px',
                                        borderRadius:'8px',
                                        textAlign:'center',
                                        minWidth:'55px'
                                    }}>
                                        <div style={{fontSize:'10px', color:'#f5a623'}}>
                                            {new Date(match.match_date + 'T00:00').toLocaleDateString('en-US', { weekday: 'short' })}
                                        </div>
                                        <div style={{fontSize:'22px', fontWeight:'bold', lineHeight:'1'}}>
                                            {new Date(match.match_date + 'T00:00').getDate()}
                                        </div>
                                        <div style={{fontSize:'10px', color:'#ccc'}}>
                                            {new Date(match.match_date + 'T00:00').toLocaleDateString('en-US', { month: 'short' })}
                                        </div>
                                    </div>
                                    <div style={{flex:'1'}}>
                                        <div style={{
                                            display:'flex',
                                            alignItems:'center',
                                            gap:'10px',
                                            fontSize:'17px',
                                            fontWeight:'bold',
                                            marginBottom:'5px'
                                        }}>
                                            <span>{match.home_team_name}</span>
                                            <span style={{
                                                background:'#f5a623',
                                                color:'white',
                                                padding:'2px 8px',
                                                borderRadius:'4px',
                                                fontSize:'11px'
                                            }}>VS</span>
                                            <span>{match.away_team_name}</span>
                                        </div>
                                        <div style={{color:'#888', fontSize:'13px'}}>
                                            📍 {match.venue} &nbsp;|&nbsp; 🕐 {match.match_time}
                                        </div>
                                    </div>
                                    <span style={{
                                        background:'#e8f5e9',
                                        color:'#2e7d32',
                                        padding:'5px 12px',
                                        borderRadius:'15px',
                                        fontSize:'12px',
                                        fontWeight:'bold'
                                    }}>Upcoming</span>
                                </div>
                            ))}
                        </div>
                        <Link to="/schedule" style={{
                            display:'inline-block',
                            marginTop:'15px',
                            color:'#f5a623',
                            textDecoration:'none',
                            fontWeight:'bold',
                            fontSize:'15px'
                        }}>View Full Schedule →</Link>
                    </div>

                    {/* Scoring Leaders */}
                    <div>
                        <h2 style={{
                            fontSize:'28px',
                            color:'#1a1a2e',
                            marginBottom:'20px',
                            borderLeft:'5px solid #f5a623',
                            paddingLeft:'15px'
                        }}>
                            🏆 Scoring Leaders
                        </h2>
                        <div style={{display:'flex', flexDirection:'column', gap:'10px'}}>
                            {scoringLeaders.map((player, index) => (
                                <div key={player.id} style={{
                                    background:'white',
                                    border:'2px solid #eeeeee',
                                    borderRadius:'10px',
                                    padding:'15px',
                                    display:'flex',
                                    alignItems:'center',
                                    gap:'12px'
                                }}>
                                    <div style={{
                                        width:'35px',
                                        height:'35px',
                                        borderRadius:'50%',
                                        background: index === 0 ? '#f5a623' : index === 1 ? '#9e9e9e' : index === 2 ? '#cd7f32' : '#1a1a2e',
                                        color:'white',
                                        display:'flex',
                                        alignItems:'center',
                                        justifyContent:'center',
                                        fontWeight:'bold',
                                        fontSize:'16px',
                                        flexShrink:'0'
                                    }}>
                                        {index + 1}
                                    </div>
                                    <div style={{flex:'1'}}>
                                        <div style={{fontWeight:'bold', color:'#1a1a2e', fontSize:'15px'}}>
                                            {player.player_name}
                                        </div>
                                        <div style={{color:'#888', fontSize:'12px'}}>{player.team_name}</div>
                                    </div>
                                    <div style={{
                                        fontSize:'22px',
                                        fontWeight:'bold',
                                        color:'#f5a623'
                                    }}>
                                        {player.points_per_game}
                                        <span style={{fontSize:'12px', color:'#888'}}> PPG</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <Link to="/players" style={{
                            display:'inline-block',
                            marginTop:'15px',
                            color:'#f5a623',
                            textDecoration:'none',
                            fontWeight:'bold',
                            fontSize:'15px'
                        }}>View All Players →</Link>
                    </div>
                </div>

                {/* Recent Results */}
                <div style={{marginBottom:'50px'}}>
                    <h2 style={{
                        fontSize:'28px',
                        color:'#1a1a2e',
                        marginBottom:'20px',
                        borderLeft:'5px solid #f5a623',
                        paddingLeft:'15px'
                    }}>
                        🏅 Recent Results
                    </h2>
                    <div style={{
                        display:'grid',
                        gridTemplateColumns:'repeat(auto-fill, minmax(280px, 1fr))',
                        gap:'15px'
                    }}>
                        {recentResults.slice(0, 4).map(match => {
                            const homeWon = match.home_score > match.away_score;
                            return (
                                <div key={match.id} style={{
                                    background:'white',
                                    border:'2px solid #eeeeee',
                                    borderRadius:'10px',
                                    padding:'18px',
                                    textAlign:'center'
                                }}>
                                    <div style={{color:'#888', fontSize:'12px', marginBottom:'12px'}}>
                                        {new Date(match.match_date + 'T00:00').toLocaleDateString('en-US', {
                                            month:'short', day:'numeric', year:'numeric'
                                        })}
                                    </div>
                                    <div style={{display:'flex', justifyContent:'space-around', alignItems:'center'}}>
                                        <div style={{textAlign:'center'}}>
                                            <div style={{
                                                fontWeight:'bold',
                                                fontSize:'15px',
                                                color: homeWon ? '#1a1a2e' : '#aaa'
                                            }}>
                                                {match.home_team_name}
                                            </div>
                                            <div style={{
                                                fontSize:'32px',
                                                fontWeight:'bold',
                                                color: homeWon ? '#2e7d32' : '#aaa'
                                            }}>
                                                {match.home_score}
                                            </div>
                                            {homeWon && <div style={{color:'green', fontSize:'12px', fontWeight:'bold'}}>WIN</div>}
                                        </div>
                                        <div style={{color:'#ccc', fontSize:'12px', fontWeight:'bold'}}>FINAL</div>
                                        <div style={{textAlign:'center'}}>
                                            <div style={{
                                                fontWeight:'bold',
                                                fontSize:'15px',
                                                color: !homeWon ? '#1a1a2e' : '#aaa'
                                            }}>
                                                {match.away_team_name}
                                            </div>
                                            <div style={{
                                                fontSize:'32px',
                                                fontWeight:'bold',
                                                color: !homeWon ? '#2e7d32' : '#aaa'
                                            }}>
                                                {match.away_score}
                                            </div>
                                            {!homeWon && <div style={{color:'green', fontSize:'12px', fontWeight:'bold'}}>WIN</div>}
                                        </div>
                                    </div>
                                    <div style={{color:'#aaa', fontSize:'12px', marginTop:'10px'}}>📍 {match.venue}</div>
                                </div>
                            );
                        })}
                    </div>
                    <Link to="/results" style={{
                        display:'inline-block',
                        marginTop:'15px',
                        color:'#f5a623',
                        textDecoration:'none',
                        fontWeight:'bold',
                        fontSize:'15px'
                    }}>View All Results →</Link>
                </div>

                {/* Team Standings */}
                <div>
                    <h2 style={{
                        fontSize:'28px',
                        color:'#1a1a2e',
                        marginBottom:'20px',
                        borderLeft:'5px solid #f5a623',
                        paddingLeft:'15px'
                    }}>
                        📊 Team Standings
                    </h2>
                    <div style={{overflowX:'auto'}}>
                        <table style={{width:'100%', borderCollapse:'collapse', background:'white', borderRadius:'10px', overflow:'hidden', boxShadow:'0 2px 10px rgba(0,0,0,0.05)'}}>
                            <thead>
                                <tr>
                                    {['Rank','Team','City','Conference','W','L','Win %'].map(h => (
                                        <th key={h} style={{
                                            backgroundColor:'#1a1a2e',
                                            color:'#f5a623',
                                            padding:'14px 16px',
                                            textAlign:'left',
                                            fontSize:'14px'
                                        }}>{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {teams.map((team, index) => (
                                    <tr key={team.id} style={{
                                        borderBottom:'1px solid #f0f0f0',
                                        backgroundColor: index % 2 === 0 ? 'white' : '#fafafa'
                                    }}>
                                        <td style={{padding:'12px 16px', fontWeight:'bold', color:'#f5a623'}}>{index + 1}</td>
                                        <td style={{padding:'12px 16px', fontWeight:'bold', color:'#1a1a2e'}}>🏀 {team.team_name}</td>
                                        <td style={{padding:'12px 16px', color:'#666'}}>{team.city}</td>
                                        <td style={{padding:'12px 16px'}}>
                                            <span style={{
                                                padding:'3px 10px',
                                                borderRadius:'12px',
                                                fontSize:'12px',
                                                fontWeight:'bold',
                                                backgroundColor: team.conference === 'Eastern' ? '#e3f2fd' : '#fff3e0',
                                                color: team.conference === 'Eastern' ? '#1565c0' : '#e65100'
                                            }}>
                                                {team.conference}
                                            </span>
                                        </td>
                                        <td style={{padding:'12px 16px', color:'green', fontWeight:'bold'}}>{team.wins}</td>
                                        <td style={{padding:'12px 16px', color:'red', fontWeight:'bold'}}>{team.losses}</td>
                                        <td style={{padding:'12px 16px', fontWeight:'bold', color:'#0f3460'}}>
                                            {((team.wins / (team.wins + team.losses)) * 100).toFixed(1)}%
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <Link to="/teams" style={{
                        display:'inline-block',
                        marginTop:'15px',
                        color:'#f5a623',
                        textDecoration:'none',
                        fontWeight:'bold',
                        fontSize:'15px'
                    }}>View All Teams →</Link>
                </div>
            </div>
        </div>
    );
}

export default Home;