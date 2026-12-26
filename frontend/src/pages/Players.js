import React, { useState, useEffect } from 'react';
import { playersAPI } from '../services/api';

function Players() {
    const [players, setPlayers] = useState([]);
    const [scoringLeaders, setScoringLeaders] = useState([]);
    const [assistLeaders, setAssistLeaders] = useState([]);
    const [reboundLeaders, setReboundLeaders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterPosition, setFilterPosition] = useState('all');
    const [activeLeader, setActiveLeader] = useState('scoring');

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [playersData, scoringData, assistData, reboundData] = await Promise.all([
                    playersAPI.getAllPlayers(),
                    playersAPI.getScoringLeaders(),
                    playersAPI.getAssistLeaders(),
                    playersAPI.getReboundLeaders()
                ]);
                setPlayers(playersData);
                setScoringLeaders(scoringData);
                setAssistLeaders(assistData);
                setReboundLeaders(reboundData);
                setLoading(false);
            } catch (error) {
                console.log('Error:', error);
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const filteredPlayers = players.filter(player => {
        const matchesSearch = player.player_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                             player.team_name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesPosition = filterPosition === 'all' || player.position === filterPosition;
        return matchesSearch && matchesPosition;
    });

    const getActiveLeaders = () => {
        if (activeLeader === 'scoring') return { data: scoringLeaders, stat: 'points_per_game', label: 'PPG' };
        if (activeLeader === 'assists') return { data: assistLeaders, stat: 'assists_per_game', label: 'APG' };
        return { data: reboundLeaders, stat: 'rebounds_per_game', label: 'RPG' };
    };

    const { data: leaderData, stat: leaderStat, label: leaderLabel } = getActiveLeaders();

    if (loading) return (
        <div style={{display:'flex', justifyContent:'center', alignItems:'center', height:'80vh', flexDirection:'column', gap:'20px'}}>
            <div style={{fontSize:'60px'}}>🏀</div>
            <div style={{fontSize:'24px', color:'#1a1a2e'}}>Loading Players...</div>
        </div>
    );

    return (
        <div style={{padding:'30px', maxWidth:'1300px', margin:'0 auto'}}>

            {/* Header */}
            <div style={{textAlign:'center', marginBottom:'40px'}}>
                <h1 style={{fontSize:'42px', color:'#1a1a2e', marginBottom:'10px'}}>🏃 Players</h1>
                <p style={{color:'#666', fontSize:'18px'}}>Browse all player profiles and statistics</p>
            </div>

            {/* Leaders Section */}
            <div style={{
                background:'#1a1a2e',
                borderRadius:'15px',
                padding:'25px',
                marginBottom:'40px'
            }}>
                <h2 style={{color:'#f5a623', fontSize:'22px', marginBottom:'20px', textAlign:'center'}}>
                    🏆 Statistical Leaders
                </h2>

                {/* Leader Type Buttons */}
                <div style={{display:'flex', justifyContent:'center', gap:'10px', marginBottom:'20px'}}>
                    {[
                        { key:'scoring', label:'🏀 Scoring' },
                        { key:'assists', label:'🎯 Assists' },
                        { key:'rebounds', label:'💪 Rebounds' }
                    ].map(btn => (
                        <button
                            key={btn.key}
                            onClick={() => setActiveLeader(btn.key)}
                            style={{
                                padding:'8px 20px',
                                borderRadius:'20px',
                                border:'none',
                                cursor:'pointer',
                                fontSize:'14px',
                                fontWeight:'bold',
                                backgroundColor: activeLeader === btn.key ? '#f5a623' : 'rgba(255,255,255,0.1)',
                                color: activeLeader === btn.key ? '#1a1a2e' : 'white',
                                transition:'all 0.3s'
                            }}
                        >
                            {btn.label}
                        </button>
                    ))}
                </div>

                {/* Leaders List */}
                <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(200px, 1fr))', gap:'12px'}}>
                    {leaderData.map((player, index) => (
                        <div key={player.id} style={{
                            background:'rgba(255,255,255,0.08)',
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
                                background: index === 0 ? '#f5a623' : index === 1 ? '#9e9e9e' : index === 2 ? '#cd7f32' : 'rgba(255,255,255,0.2)',
                                display:'flex',
                                alignItems:'center',
                                justifyContent:'center',
                                fontWeight:'bold',
                                color:'white',
                                flexShrink:'0'
                            }}>
                                {index + 1}
                            </div>
                            <div style={{flex:'1'}}>
                                <div style={{color:'white', fontWeight:'bold', fontSize:'14px'}}>{player.player_name}</div>
                                <div style={{color:'#aaa', fontSize:'12px'}}>{player.team_name}</div>
                            </div>
                            <div style={{color:'#f5a623', fontWeight:'bold', fontSize:'18px'}}>
                                {player[leaderStat]}
                                <span style={{fontSize:'10px', color:'#aaa'}}> {leaderLabel}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Filters */}
            <div style={{
                display:'flex',
                gap:'15px',
                marginBottom:'25px',
                flexWrap:'wrap',
                alignItems:'center',
                background:'white',
                padding:'20px',
                borderRadius:'10px',
                boxShadow:'0 2px 10px rgba(0,0,0,0.05)'
            }}>
                <input
                    type="text"
                    placeholder="🔍 Search player or team..."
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
                <select
                    value={filterPosition}
                    onChange={(e) => setFilterPosition(e.target.value)}
                    style={{
                        padding:'12px 20px',
                        fontSize:'15px',
                        border:'2px solid #eee',
                        borderRadius:'8px',
                        background:'white',
                        cursor:'pointer',
                        color:'#333'
                    }}
                >
                    <option value="all">All Positions</option>
                    <option value="Guard">Guard</option>
                    <option value="Forward">Forward</option>
                    <option value="Center">Center</option>
                </select>
                <div style={{color:'#888', fontSize:'14px'}}>
                    Showing <strong>{filteredPlayers.length}</strong> players
                </div>
            </div>

            {/* Players Table */}
            <div style={{
                overflowX:'auto',
                background:'white',
                borderRadius:'12px',
                boxShadow:'0 2px 10px rgba(0,0,0,0.05)'
            }}>
                <table style={{width:'100%', borderCollapse:'collapse'}}>
                    <thead>
                        <tr>
                            {['Rank','Player','Team','Conference','Position','Jersey','Points','Assists','Rebounds'].map(h => (
                                <th key={h} style={{
                                    backgroundColor:'#1a1a2e',
                                    color:'#f5a623',
                                    padding:'15px',
                                    textAlign:'left',
                                    fontSize:'13px',
                                    whiteSpace:'nowrap'
                                }}>{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {filteredPlayers.map((player, index) => (
                            <tr key={player.id} style={{
                                borderBottom:'1px solid #f0f0f0',
                                backgroundColor: index % 2 === 0 ? 'white' : '#fafafa',
                                transition:'background 0.2s'
                            }}>
                                <td style={{padding:'14px 15px', fontWeight:'bold', color:'#f5a623'}}>{index + 1}</td>
                                <td style={{padding:'14px 15px', fontWeight:'bold', color:'#1a1a2e'}}>
                                    🏃 {player.player_name}
                                </td>
                                <td style={{padding:'14px 15px', color:'#555'}}>{player.team_name}</td>
                                <td style={{padding:'14px 15px'}}>
                                    <span style={{
                                        padding:'3px 10px',
                                        borderRadius:'12px',
                                        fontSize:'11px',
                                        fontWeight:'bold',
                                        backgroundColor: player.conference === 'Eastern' ? '#e3f2fd' : '#fff3e0',
                                        color: player.conference === 'Eastern' ? '#1565c0' : '#e65100'
                                    }}>
                                        {player.conference}
                                    </span>
                                </td>
                                <td style={{padding:'14px 15px'}}>
                                    <span style={{
                                        padding:'4px 10px',
                                        borderRadius:'12px',
                                        fontSize:'12px',
                                        fontWeight:'bold',
                                        backgroundColor: player.position === 'Guard' ? '#e3f2fd' : player.position === 'Forward' ? '#e8f5e9' : '#fff3e0',
                                        color: player.position === 'Guard' ? '#1565c0' : player.position === 'Forward' ? '#2e7d32' : '#e65100'
                                    }}>
                                        {player.position}
                                    </span>
                                </td>
                                <td style={{padding:'14px 15px', color:'#555'}}>#{player.jersey_number}</td>
                                <td style={{padding:'14px 15px', fontWeight:'bold', color:'#c62828', fontSize:'16px'}}>{player.points_per_game}</td>
                                <td style={{padding:'14px 15px', fontWeight:'bold', color:'#1565c0', fontSize:'16px'}}>{player.assists_per_game}</td>
                                <td style={{padding:'14px 15px', fontWeight:'bold', color:'#2e7d32', fontSize:'16px'}}>{player.rebounds_per_game}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Players;