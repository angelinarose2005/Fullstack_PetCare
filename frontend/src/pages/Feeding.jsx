
import React, { useEffect, useState } from "react";
import API from "../services/api";

function Feeding() {
    const [pets, setPets] = useState([]);
    const [feedings, setFeedings] = useState([]);
    const [form, setForm] = useState({
        pet: "",
        foodName: "",
        quantity: "",
        feedingTime: "",
        notes: ""
    });
    const [message, setMessage] = useState("");

    const loadData = async () => {
        try {
            const petsResponse = await API.get("/pets");
            const feedingResponse = await API.get("/feedings");

            setPets(petsResponse.data);
            setFeedings(feedingResponse.data);
        } catch (error) {
            setMessage("Could not load data. Please check the backend.");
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
            await API.post("/feedings", {
                ...form,
                feedingTime: new Date(form.feedingTime)
            });

            setMessage("Meal added successfully! 🍓🐾");
            setForm({
                pet: "",
                foodName: "",
                quantity: "",
                feedingTime: "",
                notes: ""
            });

            loadData();
        } catch (error) {
            setMessage(error.response?.data?.message || "Could not add feeding record.");
        }
    };

    const deleteFeeding = async (id) => {
        if (!window.confirm("Delete this feeding record?")) return;

        try {
            await API.delete(`/feedings/${id}`);
            setMessage("Feeding record deleted!");
            loadData();
        } catch (error) {
            setMessage("Could not delete feeding record.");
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
                    MEAL TIME, HAPPY PAWS
                </p>

                <h1 style={{
                    color: "#b65f86",
                    fontSize: "32px",
                    margin: "5px 0"
                }}>
                    🍓 Feeding Tracker
                </h1>

                <p style={{ color: "#987d8d" }}>
                    Every little tummy deserves a happy, healthy meal! 💗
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
                        Little meals, lots of love! 🥰
                    </h2>
                    <p style={{ color: "#896c82", margin: 0 }}>
                        Keep track of your companions' daily feeding history.
                    </p>
                </div>
                <div style={{ fontSize: "48px" }}>🥣🐶🐱</div>
            </div>

            {/* Feeding form */}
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
                    🥣 Add Feeding Record
                </h2>

                <p style={{
                    color: "#a68b9b",
                    fontSize: "13px",
                    marginBottom: "22px"
                }}>
                    Record a delicious meal for your furry friend.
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

                <label>Food Name</label>
                <input
                    name="foodName"
                    value={form.foodName}
                    onChange={handleChange}
                    placeholder="e.g. Dry food"
                    required
                    style={fieldStyle}
                />

                <label>Quantity</label>
                <input
                    name="quantity"
                    value={form.quantity}
                    onChange={handleChange}
                    placeholder="e.g. 100 grams"
                    required
                    style={fieldStyle}
                />

                <label>Feeding Date & Time</label>
                <input
                    type="datetime-local"
                    name="feedingTime"
                    value={form.feedingTime}
                    onChange={handleChange}
                    required
                    style={fieldStyle}
                />

                <label>Notes (optional)</label>
                <textarea
                    name="notes"
                    value={form.notes}
                    onChange={handleChange}
                    placeholder="Any additional details..."
                    rows="3"
                    style={fieldStyle}
                />

                <button type="submit" style={buttonStyle}>
                    💗 Add Feeding Record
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

            {/* Feeding history */}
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
                        🍽️ Feeding History
                    </h2>
                    <p style={{ color: "#a68b9b", fontSize: "13px" }}>
                        All your recorded meals in one place.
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
                    🐾 {feedings.length} Records
                </span>
            </div>

            {feedings.length === 0 ? (
                <div style={{
                    background: "white",
                    padding: "40px 20px",
                    textAlign: "center",
                    borderRadius: "22px",
                    boxShadow: "0 4px 15px #eedde6"
                }}>
                    <div style={{ fontSize: "50px" }}>🥛🐱</div>
                    <h3 style={{ color: "#b65f86" }}>
                        No meals recorded yet!
                    </h3>
                    <p style={{ color: "#a68b9b" }}>
                        Add your first feeding record above. 💕
                    </p>
                </div>
            ) : (
                <div style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
                    gap: "20px"
                }}>
                    {feedings.map((item, index) => (
                        <div key={item._id} style={{
                            background: "white",
                            borderRadius: "20px",
                            overflow: "hidden",
                            boxShadow: "0 5px 18px #eadde7",
                            border: "1px solid #f5e8ef"
                        }}>
                            <div style={{
                                background: ["#fff0f5", "#f2efff", "#fff5e9", "#eef8f3"][index % 4],
                                padding: "19px 22px"
                            }}>
                                <div style={{ fontSize: "30px" }}>🥣</div>
                                <h3 style={{
                                    color: "#a85f83",
                                    margin: "8px 0 4px"
                                }}>
                                    {item.pet?.name || "Pet"}'s Meal
                                </h3>
                                <p style={{
                                    color: "#987d8d",
                                    margin: 0,
                                    fontSize: "14px"
                                }}>
                                    {item.foodName}
                                </p>
                            </div>

                            <div style={{ padding: "20px" }}>
                                <p>🍓 <strong>Food:</strong> {item.foodName}</p>
                                <p>⚖️ <strong>Quantity:</strong> {item.quantity}</p>
                                <p>
                                    🕒 <strong>Feeding time:</strong><br />
                                    <span style={{ fontSize: "13px", color: "#987d8d" }}>
                                        {new Date(item.feedingTime).toLocaleString()}
                                    </span>
                                </p>

                                {item.notes && (
                                    <p>📝 <strong>Notes:</strong> {item.notes}</p>
                                )}

                                <button
                                    onClick={() => deleteFeeding(item._id)}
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
                Happy tummies, happy paws! 🐾💕
            </p>
        </div>
    );
}

export default Feeding;
