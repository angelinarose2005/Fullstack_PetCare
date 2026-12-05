
import React, { useEffect, useState } from "react";
import API from "../services/api";

function VetVisit() {
    const [pets, setPets] = useState([]);
    const [visits, setVisits] = useState([]);
    const [message, setMessage] = useState("");

    const [form, setForm] = useState({
        pet: "",
        vetName: "",
        visitDate: "",
        reason: "",
        treatment: "",
        cost: "",
        notes: ""
    });

    const loadData = async () => {
        try {
            const petResponse = await API.get("/pets");
            const visitResponse = await API.get("/vet-visits");

            setPets(petResponse.data);
            setVisits(visitResponse.data);
        } catch (error) {
            setMessage("Could not load veterinary visits.");
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const addVisit = async (e) => {
        e.preventDefault();

        try {
            await API.post("/vet-visits", {
                ...form,
                cost: Number(form.cost) || 0
            });

            setMessage("Vet visit added successfully! 💗");

            setForm({
                pet: "",
                vetName: "",
                visitDate: "",
                reason: "",
                treatment: "",
                cost: "",
                notes: ""
            });

            loadData();
        } catch (error) {
            setMessage("Could not add vet visit.");
        }
    };

    const deleteVisit = async (id) => {
        if (!window.confirm("Are you sure you want to delete this visit record?")) return;

        try {
            await API.delete(`/vet-visits/${id}`);
            setMessage("Vet visit record deleted! 🐾");
            loadData();
        } catch (error) {
            setMessage("Could not delete visit.");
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
                    YOUR PET'S HEALTH MATTERS
                </p>

                <h1 style={{
                    color: "#b65f86",
                    fontSize: "32px",
                    margin: "5px 0"
                }}>
                    🩺 Veterinary Visits
                </h1>

                <p style={{ color: "#987d8d" }}>
                    Keep all your furry friends' vet appointments in one place! 💗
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
                        Little paws deserve big care! 🥰
                    </h2>
                    <p style={{ color: "#896c82", margin: 0 }}>
                        Keep track of appointments, treatments and veterinary expenses.
                    </p>
                </div>
                <div style={{ fontSize: "48px" }}>🩺🐶🐱</div>
            </div>

            {/* Add visit form */}
            <form onSubmit={addVisit} style={{
                background: "white",
                padding: "28px",
                borderRadius: "22px",
                maxWidth: "600px",
                marginBottom: "38px",
                boxShadow: "0 5px 20px #eedde6",
                border: "1px solid #f8e8ef"
            }}>
                <h2 style={{ color: "#b65f86", marginTop: 0 }}>
                    🩺 Add Veterinary Visit
                </h2>

                <p style={{
                    color: "#a68b9b",
                    fontSize: "13px",
                    marginBottom: "22px"
                }}>
                    Record your pet's latest veterinary appointment.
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

                <label>Vet / Clinic Name</label>
                <input
                    name="vetName"
                    placeholder="Enter vet or clinic name"
                    value={form.vetName}
                    onChange={handleChange}
                    required
                    style={fieldStyle}
                />

                <label>Visit Date</label>
                <input
                    type="date"
                    name="visitDate"
                    value={form.visitDate}
                    onChange={handleChange}
                    required
                    style={fieldStyle}
                />

                <label>Reason for Visit</label>
                <input
                    name="reason"
                    placeholder="e.g. Routine check-up"
                    value={form.reason}
                    onChange={handleChange}
                    required
                    style={fieldStyle}
                />

                <label>Treatment / Diagnosis Notes</label>
                <textarea
                    name="treatment"
                    placeholder="Enter treatment or diagnosis details..."
                    value={form.treatment}
                    onChange={handleChange}
                    rows="3"
                    style={fieldStyle}
                />

                <label>Visit Cost (₹)</label>
                <input
                    type="number"
                    min="0"
                    name="cost"
                    placeholder="Enter visit cost"
                    value={form.cost}
                    onChange={handleChange}
                    style={fieldStyle}
                />

                <label>Additional Notes</label>
                <textarea
                    name="notes"
                    placeholder="Any additional details..."
                    value={form.notes}
                    onChange={handleChange}
                    rows="3"
                    style={fieldStyle}
                />

                <button type="submit" style={buttonStyle}>
                    💗 Add Vet Visit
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

            {/* Visit history */}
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
                        ✨ Veterinary Visit History
                    </h2>
                    <p style={{ color: "#a68b9b", fontSize: "13px" }}>
                        Your pets' appointment history, all organised.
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
                    🐾 {visits.length} Records
                </span>
            </div>

            {visits.length === 0 ? (
                <div style={{
                    background: "white",
                    padding: "40px 20px",
                    textAlign: "center",
                    borderRadius: "22px",
                    boxShadow: "0 4px 15px #eedde6"
                }}>
                    <div style={{ fontSize: "50px" }}>🩺🐾</div>
                    <h3 style={{ color: "#b65f86" }}>
                        No vet visits recorded yet!
                    </h3>
                    <p style={{ color: "#a68b9b" }}>
                        Your veterinary visit records will appear here. 💕
                    </p>
                </div>
            ) : (
                <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                    gap: "20px"
                }}>
                    {visits.map((visit, index) => (
                        <div key={visit._id} style={{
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
                                <div style={{ fontSize: "32px" }}>🩺</div>
                                <h3 style={{
                                    color: "#a85f83",
                                    margin: "8px 0 4px"
                                }}>
                                    {visit.vetName}
                                </h3>
                                <p style={{
                                    color: "#987d8d",
                                    margin: 0,
                                    fontSize: "14px"
                                }}>
                                    {visit.pet?.name || "Unknown Pet"}
                                </p>
                            </div>

                            <div style={{ padding: "20px" }}>
                                <p>
                                    🐾 <strong>Pet:</strong> {visit.pet?.name || "Unknown"}
                                </p>

                                <p>
                                    📅 <strong>Date:</strong>{" "}
                                    {visit.visitDate?.slice(0, 10)}
                                </p>

                                <p>
                                    💗 <strong>Reason:</strong> {visit.reason}
                                </p>

                                <p>
                                    💊 <strong>Treatment:</strong> {visit.treatment || "None"}
                                </p>

                                <p>
                                    💰 <strong>Cost:</strong> ₹{visit.cost}
                                </p>

                                <p>
                                    📝 <strong>Notes:</strong> {visit.notes || "None"}
                                </p>

                                <button
                                    onClick={() => deleteVisit(visit._id)}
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
                Caring for little paws, one visit at a time! 🐾💕
            </p>
        </div>
    );
}

export default VetVisit;
