
import React, { useEffect, useState } from "react";
import API from "../services/api";

function Vaccination() {
    const [pets, setPets] = useState([]);
    const [vaccinations, setVaccinations] = useState([]);
    const [message, setMessage] = useState("");

    const [form, setForm] = useState({
        pet: "",
        vaccineName: "",
        vaccinationDate: "",
        nextDueDate: "",
        veterinarian: "",
        notes: ""
    });

    const loadData = async () => {
        try {
            const petsResponse = await API.get("/pets");
            const vaccinationResponse = await API.get("/vaccinations");

            setPets(petsResponse.data);
            setVaccinations(vaccinationResponse.data);
        } catch (error) {
            setMessage("Could not load vaccination records.");
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await API.post("/vaccinations", {
                ...form,
                nextDueDate: form.nextDueDate || undefined
            });

            setMessage("Vaccination record added successfully! 💗");

            setForm({
                pet: "",
                vaccineName: "",
                vaccinationDate: "",
                nextDueDate: "",
                veterinarian: "",
                notes: ""
            });

            loadData();
        } catch (error) {
            setMessage(
                error.response?.data?.message || "Could not add vaccination record."
            );
        }
    };

    const deleteVaccination = async (id) => {
        if (!window.confirm("Are you sure you want to delete this record?")) return;

        try {
            await API.delete(`/vaccinations/${id}`);
            setMessage("Vaccination record deleted! 🐾");
            loadData();
        } catch (error) {
            setMessage("Could not delete record.");
        }
    };

    const fieldStyle = {
        display: "block",
        width: "100%",
        padding: "13px 15px",
        margin: "8px 0 18px",
        border: "1px solid #f0dce7",
        borderRadius: "12px",
        boxSizing: "border-box",
        background: "#fffafd",
        fontSize: "14px",
        outlineColor: "#d99bb8"
    };

    const buttonStyle = {
        background: "#bd7195",
        color: "white",
        padding: "12px 21px",
        border: "none",
        borderRadius: "20px",
        cursor: "pointer",
        fontWeight: "bold"
    };

    const cardColors = [
        "#fff0f5",
        "#f2efff",
        "#fff5e9",
        "#eef8f3"
    ];

    return (
        <div style={{
            padding: "35px",
            background: "linear-gradient(135deg, #fff7fa, #fff9f4, #f8f5ff)",
            minHeight: "100vh",
            fontFamily: "Arial, sans-serif",
            color: "#765767"
        }}>

            {/* Heading */}
            <div style={{ marginBottom: "28px" }}>
                <p style={{
                    color: "#c17b9c",
                    fontWeight: "bold",
                    letterSpacing: "2px",
                    fontSize: "12px"
                }}>
                    HEALTHY PETS, HAPPY HEARTS
                </p>

                <h1 style={{
                    color: "#b65f86",
                    fontSize: "32px",
                    margin: "5px 0"
                }}>
                    💉 Vaccination Tracker
                </h1>

                <p style={{ color: "#987d8d" }}>
                    A little protection goes a long way! Keep your furry friends healthy. 💕
                </p>
            </div>

            {/* Banner */}
            <div style={{
                background: "linear-gradient(110deg, #f7dce9, #e9e1ff)",
                padding: "24px 28px",
                borderRadius: "22px",
                marginBottom: "30px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "12px",
                boxShadow: "0 5px 18px #ead9e8"
            }}>
                <div>
                    <h2 style={{ color: "#9f587b", margin: "0 0 8px" }}>
                        Protected paws are happy paws! 🥰
                    </h2>
                    <p style={{ color: "#896c82", margin: 0 }}>
                        Keep vaccination dates and vet details organised.
                    </p>
                </div>
                <div style={{ fontSize: "48px" }}>🐶💗🩺</div>
            </div>

            {/* Add vaccination form */}
            <form onSubmit={handleSubmit} style={{
                background: "white",
                padding: "28px",
                borderRadius: "22px",
                maxWidth: "600px",
                marginBottom: "38px",
                boxShadow: "0 5px 20px #eedde6",
                border: "1px solid #f8e8ef"
            }}>
                <h2 style={{ color: "#b65f86", marginTop: 0 }}>
                    🩺 Add Vaccination Record
                </h2>

                <p style={{
                    color: "#a68b9b",
                    fontSize: "13px",
                    marginBottom: "22px"
                }}>
                    Record your pet's vaccination details below.
                </p>

                <label>Select Pet</label>
                <select
                    name="pet"
                    value={form.pet}
                    onChange={handleChange}
                    required
                    style={fieldStyle}
                >
                    <option value="">Choose a pet</option>
                    {pets.map((pet) => (
                        <option key={pet._id} value={pet._id}>
                            {pet.name}
                        </option>
                    ))}
                </select>

                <label>Vaccine Name</label>
                <input
                    name="vaccineName"
                    value={form.vaccineName}
                    onChange={handleChange}
                    placeholder="e.g. Rabies"
                    required
                    style={fieldStyle}
                />

                <label>Vaccination Date</label>
                <input
                    type="date"
                    name="vaccinationDate"
                    value={form.vaccinationDate}
                    onChange={handleChange}
                    required
                    style={fieldStyle}
                />

                <label>Next Due Date</label>
                <input
                    type="date"
                    name="nextDueDate"
                    value={form.nextDueDate}
                    onChange={handleChange}
                    style={fieldStyle}
                />

                <label>Veterinarian Name</label>
                <input
                    name="veterinarian"
                    value={form.veterinarian}
                    onChange={handleChange}
                    placeholder="Enter veterinarian name"
                    style={fieldStyle}
                />

                <label>Notes</label>
                <textarea
                    name="notes"
                    value={form.notes}
                    onChange={handleChange}
                    placeholder="Additional details..."
                    rows="3"
                    style={fieldStyle}
                />

                <button type="submit" style={buttonStyle}>
                    💗 Add Vaccination
                </button>

                {message && (
                    <p style={{
                        color: "#b65f86",
                        fontWeight: "bold",
                        marginBottom: 0
                    }}>
                        {message}
                    </p>
                )}
            </form>

            {/* Vaccination history */}
            <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "10px",
                marginBottom: "20px"
            }}>
                <div>
                    <h2 style={{ color: "#b65f86", margin: 0 }}>
                        💉 Vaccination History
                    </h2>
                    <p style={{ color: "#a68b9b", fontSize: "13px" }}>
                        All your pets' vaccination records in one place.
                    </p>
                </div>

                <span style={{
                    background: "#f5e6f0",
                    color: "#a65f83",
                    padding: "10px 17px",
                    borderRadius: "20px",
                    fontWeight: "bold",
                    fontSize: "13px"
                }}>
                    🐾 {vaccinations.length} Records
                </span>
            </div>

            {vaccinations.length === 0 ? (
                <div style={{
                    background: "white",
                    padding: "40px 20px",
                    textAlign: "center",
                    borderRadius: "22px",
                    boxShadow: "0 4px 15px #eedde6"
                }}>
                    <div style={{ fontSize: "50px" }}>🐶🩺</div>
                    <h3 style={{ color: "#b65f86" }}>
                        No vaccination records yet!
                    </h3>
                    <p style={{ color: "#a68b9b" }}>
                        Add your first vaccination record above. 💕
                    </p>
                </div>
            ) : (
                <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                    gap: "20px"
                }}>
                    {vaccinations.map((item, index) => (
                        <div key={item._id} style={{
                            background: "white",
                            borderRadius: "20px",
                            overflow: "hidden",
                            boxShadow: "0 5px 18px #eadde7",
                            border: "1px solid #f5e8ef"
                        }}>
                            <div style={{
                                background: cardColors[index % cardColors.length],
                                padding: "20px 22px"
                            }}>
                                <div style={{ fontSize: "32px" }}>💉</div>
                                <h3 style={{
                                    color: "#a85f83",
                                    margin: "8px 0 4px"
                                }}>
                                    {item.pet?.name || "Pet"}
                                </h3>
                                <p style={{
                                    color: "#987d8d",
                                    margin: 0,
                                    fontSize: "14px"
                                }}>
                                    {item.vaccineName}
                                </p>
                            </div>

                            <div style={{ padding: "20px" }}>
                                <p>
                                    📅 <strong>Vaccination:</strong>{" "}
                                    {new Date(item.vaccinationDate).toLocaleDateString()}
                                </p>

                                <p>
                                    ⏰ <strong>Next Due:</strong>{" "}
                                    {item.nextDueDate
                                        ? new Date(item.nextDueDate).toLocaleDateString()
                                        : "Not specified"}
                                </p>

                                <p>
                                    🩺 <strong>Veterinarian:</strong>{" "}
                                    {item.veterinarian || "Not specified"}
                                </p>

                                {item.notes && (
                                    <p>📝 <strong>Notes:</strong> {item.notes}</p>
                                )}

                                <button
                                    onClick={() => deleteVaccination(item._id)}
                                    style={{
                                        ...buttonStyle,
                                        background: "#ffe4e9",
                                        color: "#c26b80",
                                        marginTop: "10px"
                                    }}
                                >
                                    🗑 Delete Record
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <p style={{
                textAlign: "center",
                marginTop: "45px",
                color: "#bc8ca5",
                fontSize: "13px"
            }}>
                Healthy hearts and happy paws! 🐾💕
            </p>
        </div>
    );
}

export default Vaccination;
