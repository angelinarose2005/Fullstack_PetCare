
import React, { useState } from "react";

import Dashboard from "./pages/Dashboard";
import Pets from "./pages/Pets";
import Feeding from "./pages/Feeding";
import Vaccination from "./pages/Vaccination";
import Grooming from "./pages/Grooming";
import Medication from "./pages/Medication";
import VetVisit from "./pages/VetVisit";

function App() {
    const [activePage, setActivePage] = useState("Dashboard");

    const pages = {
        "Dashboard": <Dashboard />,
        "My Pets": <Pets />,
        "Feeding": <Feeding />,
        "Vaccination": <Vaccination />,
        "Grooming": <Grooming />,
        "Medication": <Medication />,
        "Vet Visits": <VetVisit />
    };

    const navItems = [
        "Dashboard",
        "My Pets",
        "Feeding",
        "Vaccination",
        "Grooming",
        "Medication",
        "Vet Visits"
    ];

    return (
        <div style={{
            minHeight: "100vh",
            background: "#fff5f8",
            fontFamily: "Arial"
        }}>
            <header style={{
                background: "white",
                padding: "20px 30px",
                borderBottom: "1px solid #f2dce6"
            }}>
                <h1 style={{
                    color: "#c05b85",
                    margin: 0,
                    fontSize: "28px"
                }}>
                    🐾 PetCare
                </h1>

                <p style={{
                    color: "#987080",
                    marginBottom: 0
                }}>
                    Your pet's health, happiness and care in one place
                </p>
            </header>

            <nav style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "10px",
                padding: "15px 25px",
                background: "#ffe5ef",
                position: "sticky",
                top: 0,
                zIndex: 100
            }}>
                {navItems.map(item => (
                    <button
                        key={item}
                        onClick={() => setActivePage(item)}
                        style={{
                            padding: "11px 18px",
                            border: "none",
                            borderRadius: "20px",
                            cursor: "pointer",
                            fontWeight: "bold",
                            background: activePage === item
                                ? "#c05b85"
                                : "white",
                            color: activePage === item
                                ? "white"
                                : "#a65c7c"
                        }}
                    >
                        {item}
                    </button>
                ))}
            </nav>

            <main>
                {pages[activePage]}
            </main>
        </div>
    );
}

export default App;
