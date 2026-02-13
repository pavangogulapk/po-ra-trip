export const getBlueprint = (query, originCity = "Your Location") => {
    const worldDatabase = {
        "himachal": {
            title: "Himachal Pradesh: 10-Day Tactical Blueprint",
            steps: [
                { day: "Day 1", time: "20:00", task: `Depart from ${originCity}`, advice: "Board overnight Volvo. Book Gold Line for comfort." },
                { day: "Day 2", time: "09:00", task: "Arrive Manali", advice: "Check-in Old Manali. Visit Hadimba Temple." },
                { day: "Day 3", time: "05:00", task: "Atal Tunnel -> Sissu", advice: "MUST leave by 5 AM to beat the tunnel traffic." }
            ]
        }
    };

    const destination = query.toLowerCase();
    const key = Object.keys(worldDatabase).find(k => destination.includes(k));

    return worldDatabase[key] || {
        title: `${query.toUpperCase()} Explorer`,
        steps: [{ day: "Step 1", time: "Now", task: `Route: ${originCity} → ${query}`, advice: "Scanning for local hidden gems..." }]
    };
};