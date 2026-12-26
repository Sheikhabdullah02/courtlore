import React, { useState, useEffect } from 'react';
import { teamsAPI, playersAPI } from '../services/api';

function Teams() {
    const [teams, setTeams] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [conferenceFilter, setConferenceFilter] = useState('all');
    const [selectedTeam, setSelectedTeam] = useState(null);
    const [teamPlayers, setTeamPlayers] = useState([]);
    const [loadingPlayers, setLoadingPlayers] = useState(false);

    useEffect(() => {
        const fetchTeams = async () => {
            try {
                const data = await teamsAPI.getAllTeams();
                setTeams(data);
                setLoading(false);
            } catch (error) {
                console.log('Error:', error);
                setLoading(false);
            }
        };
        fetchTeams();
    }, []);

    const handleTeamClick = async (team) => {
        if (selectedTeam && selectedTeam.id === team.id) {
            setSelectedTeam(null);
            setTeamPlayers([]);
            return;
        }
        setSelectedTeam(team);
        setLoadingPlayers(true);
        try {
            const players = await playersAPI.getPlayersByTeam(team.id);
            setTeamPlayers(players);
        } catch (error) {
            console.log('Error loading players:', error);
        }
        setLoadingPlayers(false);
    };

    const filteredTeams = teams.filter(team => {
        const matchesSearch = team.team_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                             team.city.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesConference = conferenceFilter === 'all' || team.conference === conferenceFilter;
        return matchesSearch && matchesConference;
    });

    const easternTeams = filteredTeams.filter(t => t.conference === 'Eastern');
    const westernTeams = filteredTeams.filter(t => t.conference === 'Western');

    if (loading) return (
        <div style={{display:'flex', justifyContent:'center', alignItems:'center', height:'80vh', flexDirection:'column', gap:'20px'}}>
            <div style={{fontSize:'60px'}}>🏀</div>
            <div style={{fontSize:'24px', color:'#1a1a2e'}}>Loading Teams...</div>
        </div>
    );

    return (
        <div style={{padding:'30px', maxWidth:'1300px', margin:'0 auto'}}>

            {/* Header */}
            <div style={{textAlign:'center', marginBottom:'35px'}}>
                <h1 style={{fontSize:'42px', color:'#1a1a2e', marginBottom:'10px'}}>🏀 Teams</h1>
                <p style={{color:'#666', fontSize:'18px'}}>Explore all basketball teams, standings and rosters</p>
            </div>

            {/* Stats Cards */}
            <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(180px, 1fr))', gap:'15px', marginBottom:'35px'}}>
                {[
                    { label:'Total Teams', value: teams.length, color:'#1a1a2e', icon:'🏀' },
                    { label:'Eastern Teams', value: teams.filter(t => t.conference === 'Eastern').length, color:'#1565c0', icon:'🔵' },
                    { label:'Western Teams', value: teams.filter(t => t.conference === 'Western').length, color:'#e65100', icon:'🟠' },
                    { label:'Top Wins', value: teams.length > 0 ? Math.max(...teams.map(t => t.wins)) : 0, color:'#2e7d32', icon:'🏆' }
                ].map((card, i) => (
                    <div key={i} style={{
                        background:'white',
                        border:`3px solid ${card.color}`,
                        borderRadius:'12px',
                        padding:'20px',
                        textAlign:'center',
                        boxShadow:'0 2px 10px rgba(0,0,0,0.05)'
                    }}>
                        <div style={{fontSize:'30px', marginBottom:'8px'}}>{card.icon}</div>
                        <div style={{fontSize:'32px', fontWeight:'bold', color:card.color}}>{card.value}</div>
                        <div style={{fontSize:'14px', color:'#666'}}>{card.label}</div>
                    </div>
                ))}
            </div>

            {/* Search and Filter */}
            <div style={{
                display:'flex',
                gap:'15px',
                marginBottom:'30px',
                flexWrap:'wrap',
                background:'white',
                padding:'20px',
                borderRadius:'10px',
                boxShadow:'0 2px 10px rgba(0,0,0,0.05)'
            }}>
                <input
                    type="text"
                    placeholder="🔍 Search by team name or city..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{
                        flex:'1',
                        minWidth:'250px',
                        padding:'12px 20px',
                        fontSize:'15px',
                        border:'2px solid #eee',
                        borderRadius:'8px',
                        outline:'none'
                    }}
                />
                <div style={{display:'flex', gap:'10px'}}>
                    {['all', 'Eastern', 'Western'].map(conf => (
                        <button
                            key={conf}
                            onClick={() => setConferenceFilter(conf)}
                            style={{
                                padding:'10px 20px',
                                borderRadius:'8px',
                                border:'none',
                                cursor:'pointer',
                                fontWeight:'bold',
                                fontSize:'14px',
                                backgroundColor: conferenceFilter === conf ? '#1a1a2e' : '#f0f0f0',
                                color: conferenceFilter === conf ? '#f5a623' : '#555',
                                transition:'all 0.3s'
                            }}
                        >
                            {conf === 'all' ? 'All' : conf}
                        </button>
                    ))}
                </div>
            </div>

            {/* Click Info */}
            <p style={{color:'#888', fontSize:'14px', marginBottom:'20px', textAlign:'center'}}>
                💡 Click on any team card to view their roster
            </p>

            {/* Eastern Conference */}
            {(conferenceFilter === 'all' || conferenceFilter === 'Eastern') && (
                <div style={{marginBottom:'40px'}}>
                    <h2 style={{
                        fontSize:'24px',
                        color:'#1565c0',
                        marginBottom:'20px',
                        borderLeft:'5px solid #1565c0',
                        paddingLeft:'15px'
                    }}>
                        🔵 Eastern Conference
                    </h2>
                    <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(240px, 1fr))', gap:'20px'}}>
                        {easternTeams.map(team => (
                            <div key={team.id}>
                                <div
                                    onClick={() => handleTeamClick(team)}
                                    style={{
                                        background:'white',
                                        border: selectedTeam && selectedTeam.id === team.id ? '3px solid #f5a623' : '2px solid #eee',
                                        borderRadius:'12px',
                                        padding:'22px',
                                        textAlign:'center',
                                        cursor:'pointer',
                                        transition:'all 0.3s',
                                        boxShadow: selectedTeam && selectedTeam.id === team.id ? '0 5px 20px rgba(245,166,35,0.3)' : '0 2px 8px rgba(0,0,0,0.05)'
                                    }}
                                >
                                    <div style={{fontSize:'45px', marginBottom:'10px'}}>🏀</div>
                                    <h3 style={{fontSize:'20px', color:'#1a1a2e', marginBottom:'5px'}}>{team.team_name}</h3>
                                    <p style={{color:'#888', fontSize:'14px', marginBottom:'12px'}}>{team.city}</p>
                                    <div style={{display:'flex', justifyContent:'center', gap:'15px', fontSize:'20px', fontWeight:'bold', marginBottom:'10px'}}>
                                        <span style={{color:'green'}}>{team.wins}W</span>
                                        <span style={{color:'#ccc'}}>-</span>
                                        <span style={{color:'red'}}>{team.losses}L</span>
                                    </div>
                                    <div style={{
                                        background:'#f5f5f5',
                                        borderRadius:'8px',
                                        padding:'8px',
                                        fontSize:'14px',
                                        color:'#555'
                                    }}>
                                        Win Rate: <strong style={{color:'#1a1a2e'}}>
                                            {((team.wins / (team.wins + team.losses)) * 100).toFixed(1)}%
                                        </strong>
                                    </div>
                                </div>

                                {/* Team Roster Dropdown */}
                                {selectedTeam && selectedTeam.id === team.id && (
                                    <div style={{
                                        background:'#f9f9f9',
                                        border:'2px solid #f5a623',
                                        borderTop:'none',
                                        borderRadius:'0 0 12px 12px',
                                        padding:'15px'
                                    }}>
                                        <h4 style={{color:'#1a1a2e', marginBottom:'10px', fontSize:'15px'}}>
                                            📋 Team Roster
                                        </h4>
                                        {loadingPlayers ? (
                                            <div style={{textAlign:'center', padding:'10px', color:'#888'}}>Loading...</div>
                                        ) : (
                                            teamPlayers.map(player => (
                                                <div key={player.id} style={{
                                                    display:'flex',
                                                    justifyContent:'space-between',
                                                    padding:'8px 0',
                                                    borderBottom:'1px solid #eee',
                                                    fontSize:'13px'
                                                }}>
                                                    <span>#{player.jersey_number} {player.player_name}</span>
                                                    <span style={{color:'#888'}}>{player.position} | {player.points_per_game} PPG</span>
                                                </div>
                                            ))
                                        )}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Western Conference */}
            {(conferenceFilter === 'all' || conferenceFilter === 'Western') && (
                <div>
                    <h2 style={{
                        fontSize:'24px',
                        color:'#e65100',
                        marginBottom:'20px',
                        borderLeft:'5px solid #e65100',
                        paddingLeft:'15px'
                    }}>
                        🟠 Western Conference
                    </h2>
                    <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(240px, 1fr))', gap:'20px'}}>
                        {westernTeams.map(team => (
                            <div key={team.id}>
                                <div
                                    onClick={() => handleTeamClick(team)}
                                    style={{
                                        background:'white',
                                        border: selectedTeam && selectedTeam.id === team.id ? '3px solid #f5a623' : '2px solid #eee',
                                        borderRadius:'12px',
                                        padding:'22px',
                                        textAlign:'center',
                                        cursor:'pointer',
                                        transition:'all 0.3s',
                                        boxShadow: selectedTeam && selectedTeam.id === team.id ? '0 5px 20px rgba(245,166,35,0.3)' : '0 2px 8px rgba(0,0,0,0.05)'
                                    }}
                                >
                                    <div style={{fontSize:'45px', marginBottom:'10px'}}>🏀</div>
                                    <h3 style={{fontSize:'20px', color:'#1a1a2e', marginBottom:'5px'}}>{team.team_name}</h3>
                                    <p style={{color:'#888', fontSize:'14px', marginBottom:'12px'}}>{team.city}</p>
                                    <div style={{display:'flex', justifyContent:'center', gap:'15px', fontSize:'20px', fontWeight:'bold', marginBottom:'10px'}}>
                                        <span style={{color:'green'}}>{team.wins}W</span>
                                        <span style={{color:'#ccc'}}>-</span>
                                        <span style={{color:'red'}}>{team.losses}L</span>
                                    </div>
                                    <div style={{
                                        background:'#f5f5f5',
                                        borderRadius:'8px',
                                        padding:'8px',
                                        fontSize:'14px',
                                        color:'#555'
                                    }}>
                                        Win Rate: <strong style={{color:'#1a1a2e'}}>
                                            {((team.wins / (team.wins + team.losses)) * 100).toFixed(1)}%
                                        </strong>
                                    </div>
                                </div>

                                {selectedTeam && selectedTeam.id === team.id && (
                                    <div style={{
                                        background:'#f9f9f9',
                                        border:'2px solid #f5a623',
                                        borderTop:'none',
                                        borderRadius:'0 0 12px 12px',
                                        padding:'15px'
                                    }}>
                                        <h4 style={{color:'#1a1a2e', marginBottom:'10px', fontSize:'15px'}}>
                                            📋 Team Roster
                                        </h4>
                                        {loadingPlayers ? (
                                            <div style={{textAlign:'center', padding:'10px', color:'#888'}}>Loading...</div>
                                        ) : (
                                            teamPlayers.map(player => (
                                                <div key={player.id} style={{
                                                    display:'flex',
                                                    justifyContent:'space-between',
                                                    padding:'8px 0',
                                                    borderBottom:'1px solid #eee',
                                                    fontSize:'13px'
                                                }}>
                                                    <span>#{player.jersey_number} {player.player_name}</span>
                                                    <span style={{color:'#888'}}>{player.position} | {player.points_per_game} PPG</span>
                                                </div>
                                            ))
                                        )}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

export default Teams;