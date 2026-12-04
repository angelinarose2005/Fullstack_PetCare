
import React from "react";

function Dashboard() {
    return (
        <div style={{
            minHeight: "100vh",
            background: "#fff7f5",
            padding: "35px",
            fontFamily: "Arial, sans-serif"
        }}>

            <h1 style={{ color: "#bd7185" }}>
                🐾 PetCare
            </h1>

            <h2>Welcome to PetCare!</h2>
            <p>Your little companion's health, all in one place.</p>

            <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                gap: "20px",
                marginTop: "30px"
            }}>
                {[
                    ["🐶", "My Pets", "Manage pet profiles"],
                    ["🥣", "Feeding", "Track daily meals"],
                    ["💉", "Vaccinations", "Monitor vaccines"],
                    ["💊", "Medication", "Manage medicines"],
                    ["🛁", "Grooming", "Track grooming"],
                    ["🩺", "Vet Visits", "Medical history"]
                ].map((item, index) => (
                    <div key={index} style={{
                        background: "white",
                        padding: "25px",
                        borderRadius: "18px",
                        boxShadow: "0 4px 15px #e8d6d6",
                    }}>
                        <h1>{item[0]}</h1>
                        <h3>{item[1]}</h3>
                        <p style={{ color: "#888" }}>{item[2]}</p>
                    </div>
                ))}
            </div>

            <div style={{
                marginTop: "35px",
                padding: "25px",
                background: "white",
                borderRadius: "18px"
            }}>
                <h2>Upcoming Care Reminders</h2>
                <p>🐾 Your pet's care reminders will appear here.</p>
            </div>

        </div>
    );
}

export default Dashboard;