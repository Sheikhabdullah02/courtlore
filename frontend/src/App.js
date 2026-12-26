// Main App file - sets up routing between pages
import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Teams from './pages/Teams';
import Players from './pages/Players';
import Schedule from './pages/Schedule';
import Results from './pages/Results';
import './App.css';

function App() {
    const [offline, setOffline] = useState(false);

    useEffect(() => {
        const show = () => setOffline(true);
        window.addEventListener('api-error', show);
        return () => window.removeEventListener('api-error', show);
    }, []);

    return (
        <Router>
            <div className="App">
                {/* Navbar shows on every page */}
                <Navbar />
                
                {offline && <p role="alert" className="offline">Could not load the data. Check that the server and database are running, then refresh.</p>}

                {/* Main content area */}
                <main>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/teams" element={<Teams />} />
                        <Route path="/players" element={<Players />} />
                        <Route path="/schedule" element={<Schedule />} />
                        <Route path="/results" element={<Results />} />
                    </Routes>
                </main>

                {/* Footer */}
                <footer className="footer">
                    <p>🏀 Basketball Hub © 2025 | Built for Basketball Enthusiasts</p>
                </footer>
            </div>
        </Router>
    );
}

export default App;