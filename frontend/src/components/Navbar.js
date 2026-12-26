import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function Navbar() {
    const location = useLocation();

    const links = [
        { path: '/', label: '🏠 Home' },
        { path: '/teams', label: '🏀 Teams' },
        { path: '/players', label: '🏃 Players' },
        { path: '/schedule', label: '📅 Schedule' },
        { path: '/results', label: '🏆 Results' }
    ];

    return (
        <nav style={{
            backgroundColor:'#1a1a2e',
            padding:'0 30px',
            display:'flex',
            justifyContent:'space-between',
            alignItems:'center',
            position:'sticky',
            top:'0',
            zIndex:'100',
            boxShadow:'0 2px 15px rgba(0,0,0,0.4)',
            minHeight:'65px',
            flexWrap:'wrap'
        }}>
            {/* Logo */}
            <Link to="/" style={{
                color:'#f5a623',
                textDecoration:'none',
                fontSize:'22px',
                fontWeight:'bold',
                letterSpacing:'1px'
            }}>
                🏀 Basketball Hub
            </Link>

            {/* Nav Links */}
            <ul style={{
                listStyle:'none',
                display:'flex',
                gap:'5px',
                flexWrap:'wrap',
                margin:'0',
                padding:'0'
            }}>
                {links.map(link => (
                    <li key={link.path}>
                        <Link
                            to={link.path}
                            style={{
                                color: location.pathname === link.path ? '#f5a623' : 'white',
                                textDecoration:'none',
                                fontSize:'14px',
                                fontWeight: location.pathname === link.path ? 'bold' : 'normal',
                                padding:'8px 14px',
                                borderRadius:'6px',
                                backgroundColor: location.pathname === link.path ? 'rgba(245,166,35,0.15)' : 'transparent',
                                borderBottom: location.pathname === link.path ? '2px solid #f5a623' : '2px solid transparent',
                                transition:'all 0.3s',
                                display:'block'
                            }}
                        >
                            {link.label}
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
}

export default Navbar;