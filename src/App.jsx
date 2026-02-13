import { useState, useEffect } from "react";
import { getBlueprint } from "./data/worldData";
import "./App.css";

function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [name, setName] = useState("");
    const [searchQuery, setSearchQuery] = useState("");
    const [tripData, setTripData] = useState(null);
    const [userCity, setUserCity] = useState("Texas, USA");
    const [showNotif, setShowNotif] = useState(false);

    useEffect(() => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition((pos) => {
                // FIXED: Changed from 'setUserLoc' to 'setUserCity' to match state
                setUserCity(`${pos.coords.latitude.toFixed(2)}, ${pos.coords.longitude.toFixed(2)}`);
            }, () => setUserCity("Gonzales, Texas"));
        }
    }, []);

    const handleAction = (query) => {
        const data = getBlueprint(query || searchQuery, userCity);
        setTripData(data);
    };

    if (!isLoggedIn) {
        return (
            <div className="auth-screen">
                <h1 className="logo-text" style={{ fontSize: '3rem' }}>PO RA TRIP</h1>
                <div className="auth-box">
                    <input className="premium-input" placeholder="Enter Name" onChange={(e) => setName(e.target.value)} />
                    <button className="glow-btn" onClick={() => name && setIsLoggedIn(true)}>GET STARTED</button>
                </div>
            </div>
        );
    }

    return (
        <div className="main-layout">
            <nav className="glass-nav">
                <div className="logo-text" onClick={() => setTripData(null)}>PO RA TRIP</div>
                <div className="nav-center">
                    <span className="nav-link" onClick={() => setTripData(null)}>Home</span>
                    <span className="nav-link">Explore</span>
                    <span className="nav-link">Messages</span>
                </div>
                <div className="nav-right">
                    <div className="notif-box" onClick={() => setShowNotif(!showNotif)}>
                        <span className="bell-icon">🔔</span>
                        <div className="red-dot"></div>
                        {showNotif && <div className="notif-menu">Welcome, {name}!</div>}
                    </div>
                    <div className="search-pill">
                        <input className="nav-search" placeholder="Where to?"
                            value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleAction()} />
                    </div>
                    <div className="profile-btn">{name[0]?.toUpperCase()}</div>
                </div>
            </nav>

            <main className="hero-content">
                {!tripData ? (
                    <>
                        <h1 className="big-title">Explore the <span className="orange-text">world</span> <span className="pink-text">— safely.</span></h1>
                        <p className="gps-text">📍 Current GPS: {userCity}</p>
                        <div className="main-btns">
                            <button className="btn-fill" onClick={() => handleAction("Himachal")}>Find Travelers</button>
                            <button className="btn-outline" onClick={() => handleAction("Himachal")}>Plan Trip</button>
                        </div>
                        <div className="vibe-grid">
                            <div className="vibe-item"><img src="https://cdn-icons-png.flaticon.com/512/3342/3342137.png" alt="" /><span>Share Story</span></div>
                            <div className="vibe-item"><img src="https://cdn-icons-png.flaticon.com/512/11820/11820363.png" alt="" /><span>Find Buddies</span></div>
                            <div className="vibe-item"><img src="https://cdn-icons-png.flaticon.com/512/1865/1865269.png" alt="" /><span>Check In</span></div>
                            <div className="vibe-item" onClick={() => handleAction("Himachal")}><img src="https://cdn-icons-png.flaticon.com/512/3652/3652191.png" alt="" /><span>Schedule Trip</span></div>
                        </div>
                    </>
                ) : (
                    <div className="blueprint-card">
                        <div className="bp-header">
                            <h2 className="grad-text">{tripData.title}</h2>
                            <button className="x-btn" onClick={() => setTripData(null)}>✕</button>
                        </div>
                        <div className="bp-scroll">
                            {tripData.steps.map((s, i) => (
                                <div key={i} className="step-card">
                                    <div className="step-top"><b>{s.day}</b> <span>{s.time}</span></div>
                                    <h3>{s.task}</h3>
                                    <p>💡 {s.advice}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}

export default App;