
import React, { useEffect, useState } from "react";
import API from "../services/api";

function Dashboard() {
    const [stats, setStats] = useState({
        pets: 0,
        feedings: 0,
        vaccinations: 0,
        grooming: 0,
        medications: 0,
        vetVisits: 0
    });

    const [reminders, setReminders] = useState([]);

    useEffect(() => {
        const loadDashboard = async () => {
            try {
                const [
                    pets,
                    feedings,
                    vaccinations,
                    grooming,
                    medications,
                    vetVisits
                ] = await Promise.all([
                    API.get("/pets"),
                    API.get("/feedings"),
                    API.get("/vaccinations"),
                    API.get("/grooming"),
                    API.get("/medications"),
                    API.get("/vet-visits")
                ]);

                setStats({
                    pets: pets.data.length,
                    feedings: feedings.data.length,
                    vaccinations: vaccinations.data.length,
                    grooming: grooming.data.length,
                    medications: medications.data.length,
                    vetVisits: vetVisits.data.length
                });

                const today = new Date();
                today.setHours(0, 0, 0, 0);

                const upcoming = [];

                vaccinations.data.forEach(item => {
                    if (item.nextDueDate) {
                        upcoming.push({
                            pet: item.pet?.name || "Unknown pet",
                            type: "Vaccination 💉",
                            date: item.nextDueDate
                        });
                    }
                });

                grooming.data.forEach(item => {
                    if (item.nextGroomingDate) {
                        upcoming.push({
                            pet: item.pet?.name || "Unknown pet",
                            type: "Grooming 🛁",
                            date: item.nextGroomingDate
                        });
                    }
                });

                medications.data.forEach(item => {
                    if (item.endDate) {
                        upcoming.push({
                            pet: item.pet?.name || "Unknown pet",
                            type: "Medication end date 💊",
                            date: item.endDate
                        });
                    }
                });

                const filtered = upcoming
                    .filter(item => new Date(item.date) >= today)
                    .sort((a, b) => new Date(a.date) - new Date(b.date));

                setReminders(filtered);

            } catch (error) {
                console.error("Dashboard loading error:", error);
            }
        };

        loadDashboard();
    }, []);

    const cards = [
        { title: "Total Pets", value: stats.pets, icon: "🐾", color: "#FCE4EC" },
        { title: "Feeding Records", value: stats.feedings, icon: "🍖", color: "#FFF0DC" },
        { title: "Vaccinations", value: stats.vaccinations, icon: "💉", color: "#EDE4FA" },
        { title: "Grooming Records", value: stats.grooming, icon: "🛁", color: "#DFF3F0" },
        { title: "Medications", value: stats.medications, icon: "💊", color: "#FCE9E1" },
        { title: "Vet Visits", value: stats.vetVisits, icon: "🩺", color: "#E8EAFE" }
    ];

    return (
        <div style={{
            padding: "30px",
            background: "#FFF8FA",
            minHeight: "100vh",
            fontFamily: "Arial, sans-serif"
        }}>

            {/* Welcome Banner */}
            <div style={{
                background: "linear-gradient(120deg, #F8DCE8, #FFF0E5, #E9DDF5)",
                padding: "35px",
                borderRadius: "24px",
                marginBottom: "30px",
                boxShadow: "0 5px 18px #EBD8E2"
            }}>
                <p style={{
                    color: "#A65378",
                    fontWeight: "bold",
                    letterSpacing: "2px"
                }}>
                    WELCOME TO YOUR HAPPY PLACE
                </p>

                <h1 style={{
                    color: "#A65378",
                    fontSize: "32px",
                    margin: "12px 0"
                }}>
                    Hello, Pet Parent! 🐾💕
                </h1>

                <p style={{
                    color: "#806474",
                    fontSize: "16px",
                    lineHeight: "1.6"
                }}>
                    Every little paw deserves lots of love.
                    Let's keep your furry friends happy and healthy!
                </p>

                <div style={{ fontSize: "35px", marginTop: "15px" }}>
                    🐶 🐱 🐾
                </div>
            </div>

            {/* Statistics */}
            <h2 style={{ color: "#B65D83", marginBottom: "20px" }}>
                Your PetCare Overview ✨
            </h2>

            <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
                gap: "20px"
            }}>
                {cards.map((card, index) => (
                    <div key={index} style={{
                        background: card.color,
                        padding: "24px",
                        borderRadius: "20px",
                        boxShadow: "0 4px 12px #EADCE3",
                        transition: "transform 0.2s",
                        textAlign: "center"
                    }}>
                        <div style={{ fontSize: "35px" }}>
                            {card.icon}
                        </div>

                        <h1 style={{
                            color: "#A65378",
                            fontSize: "32px",
                            margin: "12px 0"
                        }}>
                            {card.value}
                        </h1>

                        <p style={{
                            color: "#806474",
                            fontWeight: "bold",
                            margin: 0
                        }}>
                            {card.title}
                        </p>
                    </div>
                ))}
            </div>

            {/* Reminders */}
            <div style={{ marginTop: "40px" }}>
                <h2 style={{ color: "#B65D83" }}>
                    📅 Upcoming Care Reminders
                </h2>

                <p style={{ color: "#987C8A" }}>
                    Little reminders to keep your furry friends healthy! 💗
                </p>

                {reminders.length === 0 ? (
                    <div style={{
                        background: "#FCEAF1",
                        padding: "25px",
                        borderRadius: "18px",
                        textAlign: "center",
                        marginTop: "20px"
                    }}>
                        <div style={{ fontSize: "40px" }}>🐱</div>
                        <h3 style={{ color: "#B65D83" }}>
                            All caught up!
                        </h3>
                        <p style={{ color: "#806474" }}>
                            No upcoming reminders at the moment.
                        </p>
                    </div>
                ) : (
                    reminders.map((item, index) => (
                        <div key={index} style={{
                            background: "white",
                            padding: "20px",
                            margin: "15px 0",
                            borderRadius: "18px",
                            maxWidth: "550px",
                            borderLeft: "5px solid #D8799E",
                            boxShadow: "0 3px 12px #EADCE3"
                        }}>
                            <h3 style={{ color: "#B65D83" }}>
                                {item.type}
                            </h3>

                            <p style={{ color: "#806474" }}>
                                🐾 <b>Pet:</b> {item.pet}
                            </p>

                            <p style={{ color: "#806474" }}>
                                📆 <b>Due Date:</b>{" "}
                                {new Date(item.date).toLocaleDateString()}
                            </p>
                        </div>
                    ))
                )}
            </div>

            {/* Footer */}
            <div style={{
                textAlign: "center",
                marginTop: "50px",
                padding: "20px",
                color: "#B17A94"
            }}>
                Made with love for every little paw 🐾💕
            </div>

        </div>
    );
}

export default Dashboard;
