
import React, { useEffect, useState } from "react";
import API from "../services/api";

function Medication() {
    const [pets, setPets] = useState([]);
    const [medications, setMedications] = useState([]);
    const [form, setForm] = useState({
        pet: "",
        medicineName: "",
        dosage: "",
        frequency: "Once daily",
        startDate: "",
        endDate: "",
        notes: ""
    });

    const [message, setMessage] = useState("");

    const loadData = async () => {
        try {
            const petsResponse = await API.get("/pets");
            const medicationResponse = await API.get("/medications");

            setPets(petsResponse.data);
            setMedications(medicationResponse.data);
        } catch (error) {
            setMessage("Could not load medication details.");
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const addMedication = async (e) => {
        e.preventDefault();

        try {
            await API.post("/medications", form);

            setMessage("Medication added successfully! 💗");
            setForm({
                pet: "",
                medicineName: "",
                dosage: "",
                frequency: "Once daily",
                startDate: "",
                endDate: "",
                notes: ""
            });

            loadData();
        } catch (error) {
            setMessage("Could not add medication.");
        }
    };

    const deleteMedication = async (id) => {
        if (!window.confirm("Are you sure you want to delete this record?")) return;

        try {
            await API.delete(`/medications/${id}`);
            setMessage("Medication record deleted! 🐾");
            loadData();
        } catch (error) {
            setMessage("Could not delete medication.");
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

            {/* Page heading */}
            <div style={{ marginBottom: "28px" }}>
                <p style={{
                    color: "#c17b9c",
                    fontWeight: "bold",
                    letterSpacing: "2px",
                    fontSize: "12px"
                }}>
                    HEALTH & WELLNESS
                </p>

                <h1 style={{
                    color: "#b65f86",
                    fontSize: "32px",
                    margin: "5px 0"
                }}>
                    💊 Medication Tracker
                </h1>

                <p style={{ color: "#987d8d" }}>
                    Keep your furry friends' medication records organised! 💗
                </p>
            </div>

            {/* Welcome banner */}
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
                        A little care goes a long way! 🥰
                    </h2>
                    <p style={{ color: "#896c82", margin: 0 }}>
                        Keep track of your pets' prescribed medication schedules.
                    </p>
                </div>
                <div style={{ fontSize: "48px" }}>💊🐾💕</div>
            </div>

            {/* Add medication form */}
            <form onSubmit={addMedication} style={{
                background: "white",
                padding: "28px",
                borderRadius: "22px",
                maxWidth: "600px",
                marginBottom: "38px",
                boxShadow: "0 5px 20px #eedde6",
                border: "1px solid #f8e8ef"
            }}>
                <h2 style={{ color: "#b65f86", marginTop: 0 }}>
                    💗 Add Medication Record
                </h2>

                <p style={{
                    color: "#a68b9b",
                    fontSize: "13px",
                    marginBottom: "22px"
                }}>
                    Enter the medication details prescribed for your pet.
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
                    {pets.map(pet => (
                        <option key={pet._id} value={pet._id}>
                            {pet.name}
                        </option>
                    ))}
                </select>

                <label>Medicine Name</label>
                <input
                    name="medicineName"
                    placeholder="Enter medicine name"
                    value={form.medicineName}
                    onChange={handleChange}
                    required
                    style={fieldStyle}
                />

                <label>Dosage</label>
                <input
                    name="dosage"
                    placeholder="e.g. 1 tablet"
                    value={form.dosage}
                    onChange={handleChange}
                    required
                    style={fieldStyle}
                />

                <label>Frequency</label>
                <select
                    name="frequency"
                    value={form.frequency}
                    onChange={handleChange}
                    style={fieldStyle}
                >
                    <option>Once daily</option>
                    <option>Twice daily</option>
                    <option>Three times daily</option>
                    <option>As prescribed</option>
                </select>

                <label>Start Date</label>
                <input
                    type="date"
                    name="startDate"
                    value={form.startDate}
                    onChange={handleChange}
                    required
                    style={fieldStyle}
                />

                <label>End Date</label>
                <input
                    type="date"
                    name="endDate"
                    value={form.endDate}
                    onChange={handleChange}
                    style={fieldStyle}
                />

                <label>Additional Notes</label>
                <textarea
                    name="notes"
                    placeholder="Add any additional details..."
                    value={form.notes}
                    onChange={handleChange}
                    rows="3"
                    style={fieldStyle}
                />

                <button type="submit" style={buttonStyle}>
                    💗 Add Medication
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

            {/* Medication history heading */}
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
                        ✨ Medication Records
                    </h2>
                    <p style={{ color: "#a68b9b", fontSize: "13px" }}>
                        All your pets' medication details in one place.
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
                    🐾 {medications.length} Records
                </span>
            </div>

            {medications.length === 0 ? (
                <div style={{
                    background: "white",
                    padding: "40px 20px",
                    textAlign: "center",
                    borderRadius: "22px",
                    boxShadow: "0 4px 15px #eedde6"
                }}>
                    <div style={{ fontSize: "50px" }}>💊🐾</div>
                    <h3 style={{ color: "#b65f86" }}>
                        No medication records yet!
                    </h3>
                    <p style={{ color: "#a68b9b" }}>
                        Your medication records will appear here. 💕
                    </p>
                </div>
            ) : (
                <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                    gap: "20px"
                }}>
                    {medications.map((med, index) => (
                        <div key={med._id} style={{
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
                                <div style={{ fontSize: "32px" }}>💊</div>
                                <h3 style={{
                                    color: "#a85f83",
                                    margin: "8px 0 4px"
                                }}>
                                    {med.medicineName}
                                </h3>
                                <p style={{
                                    color: "#987d8d",
                                    margin: 0,
                                    fontSize: "14px"
                                }}>
                                    For {med.pet?.name || "Unknown Pet"}
                                </p>
                            </div>

                            <div style={{ padding: "20px" }}>
                                <p>
                                    🐾 <strong>Pet:</strong> {med.pet?.name || "Unknown"}
                                </p>

                                <p>
                                    💗 <strong>Dosage:</strong> {med.dosage}
                                </p>

                                <p>
                                    ⏰ <strong>Frequency:</strong> {med.frequency}
                                </p>

                                <p>
                                    📅 <strong>Start Date:</strong>{" "}
                                    {med.startDate?.slice(0, 10)}
                                </p>

                                <p>
                                    🗓️ <strong>End Date:</strong>{" "}
                                    {med.endDate
                                        ? med.endDate.slice(0, 10)
                                        : "Not specified"}
                                </p>

                                <p>
                                    📝 <strong>Notes:</strong> {med.notes || "None"}
                                </p>

                                <button
                                    onClick={() => deleteMedication(med._id)}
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
                Healthy pets, happy hearts! 🐾💕
            </p>
        </div>
    );
}

export default Medication;
