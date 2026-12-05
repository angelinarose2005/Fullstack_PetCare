
import React, { useEffect, useState } from "react";
import API from "../services/api";

function Grooming() {
    const [pets, setPets] = useState([]);
    const [groomings, setGroomings] = useState([]);
    const [message, setMessage] = useState("");

    const [form, setForm] = useState({
        pet: "",
        service: "",
        groomingDate: "",
        nextGroomingDate: "",
        cost: "",
        notes: ""
    });

    const loadData = async () => {
        try {
            const petsResponse = await API.get("/pets");
            const groomingResponse = await API.get("/grooming");

            setPets(petsResponse.data);
            setGroomings(groomingResponse.data);
        } catch (error) {
            setMessage("Could not load grooming records.");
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
            await API.post("/grooming", {
                ...form,
                cost: Number(form.cost) || 0,
                nextGroomingDate: form.nextGroomingDate || undefined
            });

            setMessage("Spa day recorded successfully! 🛁💕");

            setForm({
                pet: "",
                service: "",
                groomingDate: "",
                nextGroomingDate: "",
                cost: "",
                notes: ""
            });

            loadData();
        } catch (error) {
            setMessage(
                error.response?.data?.message || "Could not add grooming record."
            );
        }
    };

    const deleteGrooming = async (id) => {
        if (!window.confirm("Are you sure you want to delete this record?")) return;

        try {
            await API.delete(`/grooming/${id}`);
            setMessage("Grooming record deleted! 🐾");
            loadData();
        } catch (error) {
            setMessage("Could not delete grooming record.");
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
                    LITTLE SPA DAYS
                </p>

                <h1 style={{
                    color: "#b65f86",
                    fontSize: "32px",
                    margin: "5px 0"
                }}>
                    ✂️ Grooming Tracker
                </h1>

                <p style={{ color: "#987d8d" }}>
                    Because every furry friend deserves to look and feel fabulous! 💗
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
                        Fresh fur, happy paws! 🥰
                    </h2>
                    <p style={{ color: "#896c82", margin: 0 }}>
                        Keep all your pets' grooming appointments organised.
                    </p>
                </div>
                <div style={{ fontSize: "48px" }}>🛁🐩✨</div>
            </div>

            {/* Grooming form */}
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
                    🛁 Add Grooming Record
                </h2>

                <p style={{
                    color: "#a68b9b",
                    fontSize: "13px",
                    marginBottom: "22px"
                }}>
                    Record your companion's latest pampering session.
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

                <label>Grooming Service</label>
                <select
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    required
                    style={fieldStyle}
                >
                    <option value="">Choose service</option>
                    <option value="Bath">Bath</option>
                    <option value="Haircut">Haircut</option>
                    <option value="Nail Trimming">Nail Trimming</option>
                    <option value="Ear Cleaning">Ear Cleaning</option>
                    <option value="Full Grooming">Full Grooming</option>
                    <option value="Other">Other</option>
                </select>

                <label>Grooming Date</label>
                <input
                    type="date"
                    name="groomingDate"
                    value={form.groomingDate}
                    onChange={handleChange}
                    required
                    style={fieldStyle}
                />

                <label>Next Grooming Date</label>
                <input
                    type="date"
                    name="nextGroomingDate"
                    value={form.nextGroomingDate}
                    onChange={handleChange}
                    style={fieldStyle}
                />

                <label>Cost (₹)</label>
                <input
                    type="number"
                    name="cost"
                    value={form.cost}
                    onChange={handleChange}
                    placeholder="Enter cost"
                    min="0"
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
                    💗 Add Grooming Record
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

            {/* Grooming history */}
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
                        ✨ Grooming History
                    </h2>
                    <p style={{ color: "#a68b9b", fontSize: "13px" }}>
                        All your pets' spa sessions in one place.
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
                    🐾 {groomings.length} Records
                </span>
            </div>

            {groomings.length === 0 ? (
                <div style={{
                    background: "white",
                    padding: "40px 20px",
                    textAlign: "center",
                    borderRadius: "22px",
                    boxShadow: "0 4px 15px #eedde6"
                }}>
                    <div style={{ fontSize: "50px" }}>🛁🐩</div>
                    <h3 style={{ color: "#b65f86" }}>
                        No grooming records yet!
                    </h3>
                    <p style={{ color: "#a68b9b" }}>
                        Add your first little spa session above. 💕
                    </p>
                </div>
            ) : (
                <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                    gap: "20px"
                }}>
                    {groomings.map((item, index) => (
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
                                <div style={{ fontSize: "32px" }}>🛁</div>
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
                                    {item.service}
                                </p>
                            </div>

                            <div style={{ padding: "20px" }}>
                                <p>
                                    ✂️ <strong>Service:</strong> {item.service}
                                </p>

                                <p>
                                    📅 <strong>Grooming Date:</strong>{" "}
                                    {new Date(item.groomingDate).toLocaleDateString()}
                                </p>

                                <p>
                                    🗓️ <strong>Next Grooming:</strong>{" "}
                                    {item.nextGroomingDate
                                        ? new Date(item.nextGroomingDate).toLocaleDateString()
                                        : "Not specified"}
                                </p>

                                <p>💰 <strong>Cost:</strong> ₹{item.cost}</p>

                                {item.notes && (
                                    <p>📝 <strong>Notes:</strong> {item.notes}</p>
                                )}

                                <button
                                    onClick={() => deleteGrooming(item._id)}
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
                Freshly groomed and full of love! 🐾💕
            </p>
        </div>
    );
}

export default Grooming;
